import { z } from "zod";

const titleSchema = z
  .string()
  .trim()
  .min(1, "Title is required.")
  .max(200, "Title must be at most 200 characters.");

const descriptionSchema = z
  .string()
  .trim()
  .max(5000, "Description is too long.")
  .optional()
  .transform((s) => (s && s.length > 0 ? s : null));

const ingredientItemSchema = z.object({
  name: z.string().trim().min(1),
  amount: z
    .string()
    .trim()
    .max(120)
    .optional()
    .transform((a) => (a && a.length > 0 ? a : undefined)),
});

const ingredientsBodySchema = z.object({
  items: z.array(ingredientItemSchema).min(1, "Add at least one ingredient with a name."),
});

const stepItemSchema = z.object({
  text: z.string().trim().min(1),
});

const stepsBodySchema = z.object({
  items: z.array(stepItemSchema).min(1, "Add at least one step."),
});

const tagsSchema = z
  .array(z.string().min(1).max(64))
  .max(24, "At most 24 tags.")
  .optional()
  .transform((arr) => (arr && arr.length > 0 ? arr : null));

function zodErrorMessage(err: z.ZodError): string {
  const first = err.issues[0];
  return first?.message ?? "Validation failed.";
}

function tagsFromString(raw: unknown): string[] {
  if (raw == null || typeof raw !== "string") return [];
  return raw
    .split(",")
    .map((t) => t.trim())
    .filter((t) => t.length > 0);
}

function parseJsonField(raw: unknown, label: string): { ok: true; value: unknown } | { ok: false; message: string } {
  if (typeof raw !== "string") {
    return { ok: false, message: `Invalid ${label} payload.` };
  }
  try {
    return { ok: true, value: JSON.parse(raw) as unknown };
  } catch {
    return { ok: false, message: `Invalid ${label} JSON.` };
  }
}

function preprocessIngredientRows(value: unknown): unknown {
  if (
    !value ||
    typeof value !== "object" ||
    !("items" in value) ||
    !Array.isArray((value as { items: unknown }).items)
  ) {
    return { items: [] };
  }
  const items = (value as { items: Array<{ name?: unknown; amount?: unknown }> }).items.map((i) => ({
    name: typeof i.name === "string" ? i.name : "",
    amount: typeof i.amount === "string" ? i.amount : undefined,
  }));
  return {
    items: items
      .map((i) => {
        const amt = i.amount?.trim();
        return {
          name: i.name.trim(),
          amount: amt && amt.length > 0 ? amt : undefined,
        };
      })
      .filter((i) => i.name.length > 0),
  };
}

function preprocessStepRows(value: unknown): unknown {
  if (
    !value ||
    typeof value !== "object" ||
    !("items" in value) ||
    !Array.isArray((value as { items: unknown }).items)
  ) {
    return { items: [] };
  }
  const items = (value as { items: Array<{ text?: unknown }> }).items.map((s) => ({
    text: typeof s.text === "string" ? s.text : "",
  }));
  return {
    items: items.map((s) => ({ text: s.text.trim() })).filter((s) => s.text.length > 0),
  };
}

export type CreateRecipeFormParsed = {
  title: string;
  description: string | null;
  image_url: string | null;
  tags: string[] | null;
  ingredients: z.infer<typeof ingredientsBodySchema>;
  steps: z.infer<typeof stepsBodySchema>;
};

export function parseCreateRecipeForm(formData: FormData):
  | { ok: true; data: CreateRecipeFormParsed }
  | { ok: false; error: string } {
  const titleResult = titleSchema.safeParse(formData.get("title"));
  if (!titleResult.success) {
    return { ok: false, error: zodErrorMessage(titleResult.error) };
  }

  const descResult = descriptionSchema.safeParse(formData.get("description") ?? "");
  if (!descResult.success) {
    return { ok: false, error: zodErrorMessage(descResult.error) };
  }

  const imageRaw = formData.get("image_url");
  const imageStr = typeof imageRaw === "string" ? imageRaw.trim() : "";
  if (imageStr.length > 0) {
    const img = z.string().url("Image URL must be a valid URL.").safeParse(imageStr);
    if (!img.success) {
      return { ok: false, error: zodErrorMessage(img.error) };
    }
  }

  const tagsResult = tagsSchema.safeParse(tagsFromString(formData.get("tags")));
  if (!tagsResult.success) {
    return { ok: false, error: zodErrorMessage(tagsResult.error) };
  }

  const ingParsed = parseJsonField(formData.get("ingredients_json"), "ingredients");
  if (!ingParsed.ok) {
    return { ok: false, error: ingParsed.message };
  }
  const ingResult = ingredientsBodySchema.safeParse(preprocessIngredientRows(ingParsed.value));
  if (!ingResult.success) {
    return { ok: false, error: zodErrorMessage(ingResult.error) };
  }

  const stepsParsed = parseJsonField(formData.get("steps_json"), "steps");
  if (!stepsParsed.ok) {
    return { ok: false, error: stepsParsed.message };
  }
  const stepsResult = stepsBodySchema.safeParse(preprocessStepRows(stepsParsed.value));
  if (!stepsResult.success) {
    return { ok: false, error: zodErrorMessage(stepsResult.error) };
  }

  return {
    ok: true,
    data: {
      title: titleResult.data,
      description: descResult.data ?? null,
      image_url: imageStr.length > 0 ? imageStr : null,
      tags: tagsResult.data ?? null,
      ingredients: ingResult.data,
      steps: stepsResult.data,
    },
  };
}

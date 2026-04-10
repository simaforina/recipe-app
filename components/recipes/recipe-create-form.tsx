"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useMemo, useState } from "react";
import {
  createRecipeAction,
  updateRecipeAction,
  type CreateRecipeState,
} from "@/app/recipes/actions";
import type { RecipeFormInitial, RecipeIngredients, RecipeSteps } from "@/lib/recipes/types";

const inputClass =
  "mt-1.5 w-full rounded-xl border border-[var(--recipehub-border)] bg-[var(--background)] px-3 py-2.5 text-[var(--foreground)] outline-none ring-2 ring-transparent transition-shadow focus:border-[var(--recipehub-primary)] focus:ring-blue-500/20";

const labelClass = "block text-sm font-medium text-slate-900 dark:text-slate-100";

const initialState: CreateRecipeState = {};

const MAX_TAGS = 24;

type IngredientRow = { id: string; name: string; amount: string };
type StepRow = { id: string; text: string };

function emptyIngredient(): IngredientRow {
  return { id: crypto.randomUUID(), name: "", amount: "" };
}

function emptyStep(): StepRow {
  return { id: crypto.randomUUID(), text: "" };
}

function ingredientRowsFromInitial(initial?: RecipeFormInitial): IngredientRow[] {
  if (!initial) {
    return [emptyIngredient(), emptyIngredient()];
  }
  const items = initial.ingredients.items;
  if (items.length === 0) {
    return [emptyIngredient()];
  }
  return items.map((i) => ({
    id: crypto.randomUUID(),
    name: i.name,
    amount: i.amount ?? "",
  }));
}

function stepRowsFromInitial(initial?: RecipeFormInitial): StepRow[] {
  if (!initial) {
    return [emptyStep(), emptyStep()];
  }
  const items = initial.steps.items;
  if (items.length === 0) {
    return [emptyStep()];
  }
  return items.map((s) => ({
    id: crypto.randomUUID(),
    text: s.text,
  }));
}

function initialTags(initial?: RecipeFormInitial): string[] {
  if (!initial?.tags?.length) return [];
  return initial.tags.filter((t) => t.length > 0);
}

function swap<T>(arr: T[], i: number, j: number): T[] {
  if (i < 0 || j < 0 || i >= arr.length || j >= arr.length) return arr;
  const copy = [...arr];
  [copy[i], copy[j]] = [copy[j], copy[i]];
  return copy;
}

export type RecipeCreateFormProps = {
  recipeId?: string;
  initial?: RecipeFormInitial;
};

export function RecipeCreateForm({ recipeId, initial }: RecipeCreateFormProps = {}) {
  const router = useRouter();
  const isEdit = Boolean(recipeId);
  const [state, formAction, pending] = useActionState(
    isEdit ? updateRecipeAction : createRecipeAction,
    initialState,
  );

  const [ingredients, setIngredients] = useState(() => ingredientRowsFromInitial(initial));
  const [steps, setSteps] = useState(() => stepRowsFromInitial(initial));
  const [tags, setTags] = useState<string[]>(() => initialTags(initial));
  const [tagInput, setTagInput] = useState("");

  const ingredientsPayload: RecipeIngredients = useMemo(
    () => ({
      items: ingredients.map((i) => ({
        name: i.name,
        amount: i.amount.trim() ? i.amount.trim() : undefined,
      })),
    }),
    [ingredients],
  );

  const stepsPayload: RecipeSteps = useMemo(
    () => ({
      items: steps.map((s) => ({ text: s.text })),
    }),
    [steps],
  );

  useEffect(() => {
    if (state.ok && state.id) {
      router.push(`/recipes/${state.id}`);
      router.refresh();
    }
  }, [state.ok, state.id, router]);

  function addIngredient() {
    setIngredients((prev) => [...prev, emptyIngredient()]);
  }

  function removeIngredient(index: number) {
    setIngredients((prev) => (prev.length <= 1 ? prev : prev.filter((_, i) => i !== index)));
  }

  function moveIngredient(index: number, dir: -1 | 1) {
    setIngredients((prev) => swap(prev, index, index + dir));
  }

  function setIngredient(index: number, field: "name" | "amount", value: string) {
    setIngredients((prev) =>
      prev.map((row, i) => (i === index ? { ...row, [field]: value } : row)),
    );
  }

  function addStep() {
    setSteps((prev) => [...prev, emptyStep()]);
  }

  function removeStep(index: number) {
    setSteps((prev) => (prev.length <= 1 ? prev : prev.filter((_, i) => i !== index)));
  }

  function moveStep(index: number, dir: -1 | 1) {
    setSteps((prev) => swap(prev, index, index + dir));
  }

  function setStepText(index: number, value: string) {
    setSteps((prev) =>
      prev.map((row, i) => (i === index ? { ...row, text: value } : row)),
    );
  }

  function commitTagToken(raw: string) {
    const t = raw.trim();
    if (!t) return;
    if (tags.length >= MAX_TAGS) return;
    const exists = tags.some((x) => x.toLowerCase() === t.toLowerCase());
    if (exists) return;
    setTags((prev) => [...prev, t]);
  }

  function removeTag(index: number) {
    setTags((prev) => prev.filter((_, i) => i !== index));
  }

  function onTagKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      commitTagToken(tagInput);
      setTagInput("");
      return;
    }
    if (e.key === "Backspace" && tagInput === "" && tags.length > 0) {
      removeTag(tags.length - 1);
    }
  }

  function onTagBlur() {
    if (tagInput.trim()) {
      commitTagToken(tagInput);
      setTagInput("");
    }
  }

  const cancelHref = isEdit && recipeId ? `/recipes/${recipeId}` : "/dashboard";

  return (
    <form action={formAction} className="flex max-w-2xl flex-col gap-8">
      {recipeId ? <input type="hidden" name="recipe_id" value={recipeId} /> : null}
      <input type="hidden" name="ingredients_json" value={JSON.stringify(ingredientsPayload)} />
      <input type="hidden" name="steps_json" value={JSON.stringify(stepsPayload)} />
      <input type="hidden" name="tags" value={tags.join(", ")} />

      <div>
        <label htmlFor="recipe-title" className={labelClass}>
          Title <span className="text-red-600">*</span>
        </label>
        <input
          id="recipe-title"
          name="title"
          type="text"
          required
          defaultValue={initial?.title ?? ""}
          placeholder="e.g. Weeknight tomato pasta"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="recipe-description" className={labelClass}>
          Description <span className="font-normal text-slate-500 dark:text-slate-400">(optional)</span>
        </label>
        <textarea
          id="recipe-description"
          name="description"
          rows={3}
          defaultValue={initial?.description ?? ""}
          placeholder="A short intro or serving suggestion…"
          className={inputClass}
        />
      </div>

      <fieldset className="space-y-4">
        <legend className={labelClass}>
          Ingredients <span className="text-red-600">*</span>
        </legend>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Add rows as needed. Amount is optional (e.g. &quot;2 cups&quot;, &quot;1 pinch&quot;).
        </p>
        <ul className="space-y-4">
          {ingredients.map((row, index) => (
            <li
              key={row.id}
              className="flex flex-col gap-2 rounded-2xl border border-[var(--recipehub-border)] bg-[var(--recipehub-card)] p-4 shadow-sm sm:flex-row sm:flex-wrap sm:items-end"
            >
              <div className="min-w-0 flex-1 sm:flex-[2]">
                <label className="text-xs text-slate-500 dark:text-slate-400" htmlFor={`ing-name-${index}`}>
                  Ingredient name
                </label>
                <input
                  id={`ing-name-${index}`}
                  type="text"
                  placeholder="e.g. Olive oil"
                  value={row.name}
                  onChange={(e) => setIngredient(index, "name", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="sm:w-40">
                <label className="text-xs text-slate-500 dark:text-slate-400" htmlFor={`ing-amt-${index}`}>
                  Amount <span className="text-slate-400 dark:text-slate-500">(optional)</span>
                </label>
                <input
                  id={`ing-amt-${index}`}
                  type="text"
                  placeholder="e.g. 1 cup"
                  value={row.amount}
                  onChange={(e) => setIngredient(index, "amount", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="flex flex-wrap gap-1 sm:pb-1">
                <button
                  type="button"
                  onClick={() => moveIngredient(index, -1)}
                  disabled={index === 0}
                  className="rounded-full border border-[var(--recipehub-border)] px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-40 dark:text-slate-400 dark:hover:bg-slate-800/80"
                  aria-label="Move ingredient up"
                >
                  Up
                </button>
                <button
                  type="button"
                  onClick={() => moveIngredient(index, 1)}
                  disabled={index === ingredients.length - 1}
                  className="rounded-full border border-[var(--recipehub-border)] px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-40 dark:text-slate-400 dark:hover:bg-slate-800/80"
                  aria-label="Move ingredient down"
                >
                  Down
                </button>
                <button
                  type="button"
                  onClick={() => removeIngredient(index)}
                  className="rounded-full border border-[var(--recipehub-border)] px-3 py-1.5 text-xs text-slate-600 transition-colors hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800/80"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={addIngredient}
          className="text-sm font-medium text-[var(--recipehub-primary)] hover:underline"
        >
          + Add ingredient
        </button>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className={labelClass}>
          Steps <span className="text-red-600">*</span>
        </legend>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Ordered instructions. Use Up / Down to change order.
        </p>
        <ol className="space-y-4">
          {steps.map((row, index) => (
            <li
              key={row.id}
              className="flex gap-3 rounded-2xl border border-[var(--recipehub-border)] bg-[var(--recipehub-card)] p-4 shadow-sm"
            >
              <span
                className="mt-8 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-200 text-sm font-semibold text-slate-800 dark:bg-slate-700 dark:text-slate-100"
                aria-hidden
              >
                {index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <label className="text-xs text-slate-500 dark:text-slate-400" htmlFor={`step-${index}`}>
                  Step {index + 1}
                </label>
                <textarea
                  id={`step-${index}`}
                  rows={3}
                  placeholder="Describe this step…"
                  value={row.text}
                  onChange={(e) => setStepText(index, e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="flex shrink-0 flex-col gap-1 self-start pt-7">
                <button
                  type="button"
                  onClick={() => moveStep(index, -1)}
                  disabled={index === 0}
                  className="rounded-full border border-[var(--recipehub-border)] px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-40 dark:text-slate-400 dark:hover:bg-slate-800/80"
                  aria-label="Move step up"
                >
                  Up
                </button>
                <button
                  type="button"
                  onClick={() => moveStep(index, 1)}
                  disabled={index === steps.length - 1}
                  className="rounded-full border border-[var(--recipehub-border)] px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-40 dark:text-slate-400 dark:hover:bg-slate-800/80"
                  aria-label="Move step down"
                >
                  Down
                </button>
                <button
                  type="button"
                  onClick={() => removeStep(index)}
                  className="rounded-full border border-[var(--recipehub-border)] px-2.5 py-1 text-xs text-slate-600 transition-colors hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800/80"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ol>
        <button
          type="button"
          onClick={addStep}
          className="text-sm font-medium text-[var(--recipehub-primary)] hover:underline"
        >
          + Add step
        </button>
      </fieldset>

      <div>
        <label htmlFor="recipe-image" className={labelClass}>
          Image URL <span className="font-normal text-slate-500 dark:text-slate-400">(optional)</span>
        </label>
        <input
          id="recipe-image"
          name="image_url"
          type="url"
          inputMode="url"
          defaultValue={initial?.image_url ?? ""}
          placeholder="https://…"
          className={inputClass}
        />
        <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
          Paste a direct image link (same idea as profile avatar). Supabase Storage upload can be wired here later.
        </p>
      </div>

      <div>
        <span className={labelClass}>
          Tags <span className="font-normal text-slate-500 dark:text-slate-400">(optional)</span>
        </span>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Type a tag and press <kbd className="rounded-md border border-slate-200 bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300">Enter</kbd> or{" "}
          <kbd className="rounded-md border border-slate-200 bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300">,</kbd> to add. Click × to remove.
        </p>
        {tags.length > 0 ? (
          <ul className="mt-2 flex flex-wrap gap-2" aria-label="Selected tags">
            {tags.map((tag, i) => (
              <li key={`${tag}-${i}`}>
                <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 py-1 pl-2.5 pr-1 text-sm text-slate-800 dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-100">
                  {tag}
                  <button
                    type="button"
                    onClick={() => removeTag(i)}
                    className="rounded-full px-1.5 py-0.5 text-base leading-none text-slate-500 transition-colors hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-slate-700"
                    aria-label={`Remove tag ${tag}`}
                  >
                    ×
                  </button>
                </span>
              </li>
            ))}
          </ul>
        ) : null}
        <input
          id="recipe-tags-input"
          type="text"
          value={tagInput}
          onChange={(e) => setTagInput(e.target.value)}
          onKeyDown={onTagKeyDown}
          onBlur={onTagBlur}
          disabled={tags.length >= MAX_TAGS}
          placeholder={tags.length >= MAX_TAGS ? "Max 24 tags" : "e.g. vegan — then Enter"}
          className={`${inputClass} ${tags.length >= MAX_TAGS ? "opacity-60" : ""}`}
          aria-label="Add tag"
        />
      </div>

      {state.error ? (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {state.error}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-[var(--recipehub-primary)] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/15 transition-colors hover:bg-[var(--recipehub-primary-hover)] disabled:opacity-60"
        >
          {pending ? "Saving…" : isEdit ? "Save changes" : "Create recipe"}
        </button>
        <Link
          href={cancelHref}
          className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}

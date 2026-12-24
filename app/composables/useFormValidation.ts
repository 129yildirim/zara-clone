import { reactive } from 'vue';

export type FieldRule<T> = (value: T) => string | true;

export function useFormValidation<TForm extends Record<string, string | boolean | number>>(
  initialErrors?: Partial<Record<keyof TForm, string>>,
) {
  const errors = reactive<Record<string, string>>({ ...(initialErrors as Record<string, string>) });

  function clearError(field: keyof TForm): void {
    delete errors[String(field)];
  }

  function clearAllErrors(): void {
    for (const key of Object.keys(errors)) {
      delete errors[key];
    }
  }

  function validateField<K extends keyof TForm>(
    field: K,
    value: TForm[K],
    rules: FieldRule<TForm[K]>[],
  ): boolean {
    for (const rule of rules) {
      const result = rule(value);
      if (result !== true) {
        errors[String(field)] = result;
        return false;
      }
    }
    delete errors[String(field)];
    return true;
  }

  function validateAll(
    form: TForm,
    schema: Partial<{ [K in keyof TForm]: FieldRule<TForm[K]>[] }>,
  ): boolean {
    clearAllErrors();
    let allValid = true;
    for (const key of Object.keys(schema) as (keyof TForm)[]) {
      const rules = schema[key];
      if (!rules) continue;
      const valid = validateField(key, form[key], rules);
      if (!valid) allValid = false;
    }
    return allValid;
  }

  return {
    errors,
    clearError,
    clearAllErrors,
    validateField,
    validateAll,
  };
}

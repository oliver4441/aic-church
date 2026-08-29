import { useState, useEffect, useCallback } from "react";

export type FormValue = string | number | boolean;

export interface FormErrors {
  [field: string]: string | undefined;
}

export interface FormTouched {
  [field: string]: boolean;
}

export interface UseFormOptions<T extends Record<string, FormValue>> {
  initialValues: T;
  validate?: (values: T) => FormErrors;
  onSubmit: (values: T) => void | Promise<void>;
}

export interface UseFormReturn<T extends Record<string, FormValue>> {
  values: T;
  errors: FormErrors;
  touched: FormTouched;
  isSubmitting: boolean;
  handleChange: (field: keyof T, value: FormValue) => void;
  handleBlur: (field: keyof T) => void;
  handleSubmit: (e: React.FormEvent) => void;
  reset: () => void;
  setFieldError: (field: keyof T, error: string) => void;
}

export function useForm<T extends Record<string, FormValue>>({
  initialValues,
  validate,
  onSubmit,
}: UseFormOptions<T>): UseFormReturn<T> {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<FormTouched>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const runValidation = useCallback(
    (currentValues: T, currentTouched: FormTouched) => {
      if (!validate) return;
      const newErrors = validate(currentValues);
      setErrors((prev) => {
        const merged = { ...prev };
        Object.keys(newErrors).forEach((key) => {
          if (currentTouched[key]) {
            merged[key] = newErrors[key];
          }
        });
        return merged;
      });
    },
    [validate]
  );

  useEffect(() => {
    const hasTouched = Object.values(touched).some(Boolean);
    if (hasTouched && validate) {
      runValidation(values, touched);
    }
  }, [values, touched, validate, runValidation]);

  const handleChange = useCallback((field: keyof T, value: FormValue) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }, []);

  const handleBlur = useCallback((field: keyof T) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }, []);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const allTouched: FormTouched = {};
      Object.keys(initialValues).forEach((key) => {
        allTouched[key] = true;
      });
      setTouched(allTouched);

      if (validate) {
        const validationErrors = validate(values);
        setErrors(validationErrors);
        const hasErrors = Object.values(validationErrors).some(
          (err) => err !== undefined
        );
        if (hasErrors) return;
      }

      setIsSubmitting(true);
      const result = onSubmit(values);
      if (result && typeof result.then === "function") {
        result.finally(() => setIsSubmitting(false));
      } else {
        setIsSubmitting(false);
      }
    },
    [values, validate, onSubmit, initialValues]
  );

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setIsSubmitting(false);
  }, [initialValues]);

  const setFieldError = useCallback((field: keyof T, error: string) => {
    setErrors((prev) => ({ ...prev, [field]: error }));
  }, []);

  return {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    reset,
    setFieldError,
  };
}

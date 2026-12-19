"use client";

const BASE_FIELD_CLASSES =
  "w-full rounded-lg border bg-white px-3.5 py-2 text-sm text-soil-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 transition-colors";

export function Input({
  id,
  label,
  type = "text",
  value,
  onChange,
  error,
  hint,
  required = false,
  className = "",
  ...rest
}) {
  const errorId = error ? `${id}-error` : undefined;
  const stateClasses = error
    ? "border-red-400 focus:border-red-500 focus:ring-red-200"
    : "border-soil-200 focus:border-brand-500 focus:ring-brand-200";

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-soil-800">
          {label}
          {required && <span className="ml-1 text-red-500" aria-hidden="true">*</span>}
        </label>
      )}
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={errorId}
        className={`${BASE_FIELD_CLASSES} ${stateClasses}`}
        {...rest}
      />
      {hint && !error && <p className="text-xs text-stone-500">{hint}</p>}
      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export function Textarea({
  id,
  label,
  value,
  onChange,
  error,
  hint,
  required = false,
  rows = 3,
  className = "",
  ...rest
}) {
  const errorId = error ? `${id}-error` : undefined;
  const stateClasses = error
    ? "border-red-400 focus:border-red-500 focus:ring-red-200"
    : "border-soil-200 focus:border-brand-500 focus:ring-brand-200";

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-soil-800">
          {label}
          {required && <span className="ml-1 text-red-500" aria-hidden="true">*</span>}
        </label>
      )}
      <textarea
        id={id}
        rows={rows}
        value={value}
        onChange={onChange}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={errorId}
        className={`${BASE_FIELD_CLASSES} ${stateClasses}`}
        {...rest}
      />
      {hint && !error && <p className="text-xs text-stone-500">{hint}</p>}
      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export function Select({
  id,
  label,
  value,
  onChange,
  options = [],
  error,
  required = false,
  className = "",
  ...rest
}) {
  const errorId = error ? `${id}-error` : undefined;
  const stateClasses = error
    ? "border-red-400 focus:border-red-500 focus:ring-red-200"
    : "border-soil-200 focus:border-brand-500 focus:ring-brand-200";

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-soil-800">
          {label}
          {required && <span className="ml-1 text-red-500" aria-hidden="true">*</span>}
        </label>
      )}
      <select
        id={id}
        value={value}
        onChange={onChange}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={errorId}
        className={`${BASE_FIELD_CLASSES} ${stateClasses}`}
        {...rest}
      >
        {options.map((opt) => {
          const optVal = typeof opt === "string" ? opt : opt.value;
          const optLabel = typeof opt === "string" ? opt : opt.label;
          return (
            <option key={optVal} value={optVal}>
              {optLabel}
            </option>
          );
        })}
      </select>
      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

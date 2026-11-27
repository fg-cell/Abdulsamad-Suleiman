import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Field({
  label,
  hint,
  children,
  className,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="admin-label">{label}</label>
      {children}
      {hint ? (
        <p className="mt-1.5 text-[10px] leading-5 text-muted/60">{hint}</p>
      ) : null}
    </div>
  );
}

export function TextField({
  value,
  onChange,
  placeholder,
  type = "text",
  className,
  required,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  className?: string;
  required?: boolean;
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      className={cn("admin-input", className)}
      required={required}
    />
  );
}

export function TextAreaField({
  value,
  onChange,
  placeholder,
  rows = 4,
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
  className?: string;
}) {
  return (
    <textarea
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      rows={rows}
      className={cn("admin-input resize-y", className)}
    />
  );
}

export function ListField({
  label,
  value,
  onChange,
  placeholder = "One item per line",
  rows = 4,
  hint,
}: {
  label: string;
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  rows?: number;
  hint?: string;
}) {
  return (
    <Field label={label} hint={hint}>
      <textarea
        value={value.join("\n")}
        onChange={(event) => onChange(event.target.value.split("\n"))}
        placeholder={placeholder}
        rows={rows}
        className="admin-input resize-y font-mono text-[11px] leading-6"
      />
    </Field>
  );
}

export function SelectField({
  label,
  value,
  onChange,
  options,
  className,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  className?: string;
}) {
  return (
    <div className={className}>
      <span className="admin-label">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="admin-input"
        aria-label={label}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

export function CheckboxField({
  label,
  checked,
  onChange,
  description,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  description?: string;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-background/40 p-3.5">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="mt-0.5 h-4 w-4 accent-accent"
      />
      <span>
        <span className="block text-sm text-foreground">{label}</span>
        {description ? (
          <span className="mt-0.5 block text-[11px] leading-5 text-muted">
            {description}
          </span>
        ) : null}
      </span>
    </label>
  );
}

export function SectionCard({
  title,
  description,
  children,
  action,
  className,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "rounded-2xl border border-line bg-surface/50 p-5 sm:p-6",
        className,
      )}
    >
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="font-display text-xl tracking-[-0.025em]">{title}</h2>
          {description ? (
            <p className="mt-1 max-w-2xl text-xs leading-6 text-muted">
              {description}
            </p>
          ) : null}
        </div>
        {action}
      </div>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

export function AddButton({
  children,
  onClick,
}: {
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-full border border-line bg-background/40 px-3.5 py-2 text-[11px] text-muted transition hover:border-accent/50 hover:text-foreground"
    >
      {children}
    </button>
  );
}

export function RemoveButton({
  children = "Remove",
  onClick,
}: {
  children?: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-full border border-red-500/25 bg-red-500/5 px-3 py-1.5 text-[10px] text-red-300/80 transition hover:border-red-500/50 hover:text-red-200"
    >
      {children}
    </button>
  );
}

export function EditorRow({
  index,
  title,
  children,
  action,
}: {
  index: number;
  title: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <details className="group rounded-xl border border-line bg-background/30 p-4">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
        <span className="flex min-w-0 items-center gap-3">
          <span className="font-mono text-[9px] text-accent">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="truncate text-sm text-foreground">{title}</span>
        </span>
        <span className="flex shrink-0 items-center gap-2">
          <span onClick={(event) => event.stopPropagation()}>{action}</span>
          <span className="text-muted transition group-open:rotate-45">+</span>
        </span>
      </summary>
      <div className="mt-4 space-y-4 border-t border-line/70 pt-4">{children}</div>
    </details>
  );
}
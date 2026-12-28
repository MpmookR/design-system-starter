interface OptionGroupProps<Value extends string> {
  legend: string
  name: string
  options: { value: Value; label: string }[]
  value: Value
  onChange: (value: Value) => void
}

/** A row of radio buttons for the demo's own settings. */
export function OptionGroup<Value extends string>({
  legend,
  name,
  options,
  value,
  onChange,
}: OptionGroupProps<Value>) {
  return (
    <fieldset>
      <legend className="mb-2 font-medium">{legend}</legend>
      {/* Spacing sits on a div: some browsers ignore it on a fieldset. */}
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option.value}
            className="flex min-h-11 cursor-pointer items-center gap-2 rounded-control border bg-surface px-4 py-2 has-checked:bg-selected has-focus-visible:focus-outline"
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
              className="size-5 shrink-0 accent-primary outline-none"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

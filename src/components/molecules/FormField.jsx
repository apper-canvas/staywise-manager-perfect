import React from "react";
import Label from "@/components/atoms/Label";
import Input from "@/components/atoms/Input";
import Select from "@/components/atoms/Select";

const FormField = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  error,
  required,
  placeholder,
  options,
  ...props
}) => {
  return (
    <div className="space-y-1.5">
      {label && (
        <Label htmlFor={name} required={required}>
          {label}
        </Label>
      )}
      {type === "select" ? (
        <Select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          error={error}
          {...props}
        >
          <option value="">{placeholder || "Select an option"}</option>
          {options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      ) : (
        <Input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          error={error}
          placeholder={placeholder}
          {...props}
        />
      )}
      {error && <p className="text-sm text-error mt-1">{error}</p>}
    </div>
  );
};

export default FormField;
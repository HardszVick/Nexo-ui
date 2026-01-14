import type { SelectHTMLAttributes } from "react";

type Option = {
  label: string;
  value: string | number;
  key: string | number;
};

type SelectProps = {
  options: Option[];
  props: SelectHTMLAttributes<HTMLSelectElement>;
};

const Select = ({ options, props }: SelectProps) => {
  return (
    <select {...props}>
      {options.map((option) => (
        <option key={option.key || option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default Select;

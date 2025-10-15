import React from "react";

const CustomInput = ({
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  options = [],
  checked,
  multiple = false,
  accept,
  label,
  rows = 4,
}) => {
  if (type === "select") {
    return (
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    );
  }

  if (type === "textarea") {
    return (
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
    );
  }

  if (type === "checkbox") {
    return (
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          name={name}
          value={value}
          checked={checked}
          onChange={onChange}
          className="w-4 h-4"
        />
        {label}
      </label>
    );
  }

  if (type === "file") {
    return (
      <input
        type="file"
        name={name}
        onChange={onChange}
        multiple={multiple}
        accept={accept}
        className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer"
      />
    );
  }

  return (
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full"
    />
  );
};

export default CustomInput;

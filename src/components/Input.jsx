import React from "react";

/**
 * A reusable input component with a label, supporting different input types.
 *
 * @component
 * @param {Object} props - Component props.
 * @param {string} props.label - Label text displayed above the input.
 * @param {string} [props.type="text"] - Type of the input (e.g., text, email, password).
 * @param {string|number} props.value - Current value of the input.
 * @param {function} props.onChange - Function to call when the input value changes.
 * @param {string} [props.placeholder] - Placeholder text for the input field.
 * @param {boolean} [props.required=false] - Whether the input is required.
 * @returns {JSX.Element} The rendered input component.
 */
const Input = ({ label, type = "text", value, onChange, placeholder, required = false }) => (
  <div className="mb-4">
    <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
    />
  </div>
);

export default Input;

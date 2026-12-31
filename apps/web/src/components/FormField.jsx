import React, { useId } from 'react';

const boxStyle = 'w-full px-4 py-3 rounded-xl border border-[#5A8DC0] bg-white text-[#042C53] text-base sm:text-sm placeholder:text-[#5B6472] focus:outline-none focus:border-[#185FA5] focus:ring-2 focus:ring-[#85B7EB]';

// One form field with its label. type is a normal input type, 'textarea' or 'select' (with options).
const FormField = ({ label, type = 'text', options = [], required = false, ...rest }) => {
  const id = useId();
  const field = { ...rest, id, required };

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-[#042C53] mb-1">
        {label}
        {required && ' *'}
      </label>
      {type === 'textarea' && <textarea rows={3} {...field} className={`${boxStyle} resize-none`} />}
      {type === 'select' && (
        <select defaultValue="" {...field} className={boxStyle}>
          <option value="">Select...</option>
          {options.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      )}
      {type !== 'textarea' && type !== 'select' && <input type={type} {...field} className={boxStyle} />}
    </div>
  );
};

export default FormField;

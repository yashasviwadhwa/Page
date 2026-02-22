
const FormInput = ({ label, error, touched, name, type = 'text', ...props }) => {
  const isError = touched && error;

  return (
    <div className="flex flex-col gap-1 w-full mt-4">
      <label htmlFor={name} className="text-sm font-medium text-slate-300 ml-1">
        {label}
      </label>
      
      <input
        id={name}
        name={name}
        type={type}
        className={`block w-full rounded-xl bg-[#0f172a] border-0 py-3 px-4 text-white ring-1 ring-inset transition-all focus:ring-2 focus:ring-indigo-500 outline-none placeholder:text-slate-600 
          ${isError ? 'ring-red-500' : 'ring-slate-700'}
        `}
        {...props}
      />

      {isError && (
        <span className="text-xs text-red-400 ml-1 mt-1 animate-pulse">
          {error}
        </span>
      )}
    </div>
  );
};

export default FormInput;
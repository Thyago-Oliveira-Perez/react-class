const Input = ({ type = "text", value, onChange, placeholder = "" }) => {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="border border-slate-300 outline-slate-400 px-4 py-2 rounded-md"
    />
  );
};

export default Input;

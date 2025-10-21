const Button = ({ onClick, children }) => {
  return (
    <button
      className="bg-slate-400 p-2 rounded-md text-white"
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;

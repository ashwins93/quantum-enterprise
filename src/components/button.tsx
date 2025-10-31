export const Button: React.FC<
  React.DetailedHTMLProps<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    HTMLButtonElement
  >
> = ({ disabled, children }) => {
  return (
    <button
      className="py-2 rounded-lg font-bold text-sm button-pulse transition-colors bg-sky-600 hover:bg-sky-700 text-white disabled:bg-gray-600 disabled:cursor-not-allowed shadow-md"
      disabled={disabled}
    >
      {children}
    </button>
  );
};

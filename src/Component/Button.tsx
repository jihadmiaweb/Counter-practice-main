
interface ButtonProps {
  children: React.ReactNode;
  type?: "danger"| "reset";
  onClick?: () => void;
}

const Button = ({children, type, onClick }: ButtonProps) => {
  let style = "";

  if (type === "danger") {
    style =
      "p-4 bg-red-500 rounded-full shadow-lg hover:bg-red-600 active:scale-95 transition transform";
  } else if (type === "reset") {
    style =
      "p-4 bg-yellow-500 rounded-full shadow-lg hover:bg-yellow-600 active:scale-95 transition transform";
  } else {
    style =
      "p-4 bg-gray-500 rounded-full shadow-lg hover:bg-gray-600 active:scale-95 transition transform";
  }
  return (
        <button
          onClick={onClick}
          className={style}
        >
          {children}
        </button>
  )
}

export default Button

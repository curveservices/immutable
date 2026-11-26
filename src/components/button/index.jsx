import { Link } from "react-router-dom";
import "./index.scss";

const Button = ({
  text,
  link,
  background,
  color,
  fontSize = 16,
  boxShadow,
  target,
  type = "button",
  value,
  onClick,
  className = "",
  rel,
}) => {
  const buttonStyle = {
    background,
    color,
    fontSize: `${fontSize}px`,
    boxShadow,
  };

  const buttonClass = `flat-btn ${className}`.trim();

  // External link
  if (link?.startsWith("http")) {
    return (
      <a
        href={link}
        className={buttonClass}
        style={buttonStyle}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : rel}
        aria-label={text}
      >
        {text}
      </a>
    );
  }

  // Internal React Router link
  if (link) {
    return (
      <Link
        to={link}
        className={buttonClass}
        style={buttonStyle}
        aria-label={text}
      >
        {text}
      </Link>
    );
  }

  // Standard button
  return (
    <button
      className={buttonClass}
      style={buttonStyle}
      onClick={onClick}
      type={type}
      value={value}
    >
      {text}
    </button>
  );
};

export default Button;

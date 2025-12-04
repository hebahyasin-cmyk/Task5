import "./Buttons.css";

export default function Button({
  variant = "primary",
  title = "default button title",
  onClickFun = () => {},
  icon = null,
  type="button"
}) {
  return (
    <>
      <button className={`btn ${variant}`} onClick={onClickFun} type={type}>
        <img src={icon} />
        <span>{title}</span>
      </button>
    </>
  );
}

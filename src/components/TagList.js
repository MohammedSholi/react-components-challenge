import MyButton from "./MyButton";
import "./TagList.css";
import logo from "../assets/photo.jpg";
export default function TagList() {
  const buttons = ["Click Me", "Button with Image", "Button 3"];
  const buttonElements = buttons.map((buttonText, index) => (
    <MyButton key={index}>
      {index === 1 ? (
        <>
          <p>Click Me</p>
          <img
            style={{ width: "40px", height: "30px" }}
            src={logo}
            alt="Description"
          />
        </>
      ) : (
        <p>{buttonText}</p>
      )}
    </MyButton>
  ));
  return <div className="tag-list">{buttonElements}</div>;
}

import MyButton from "./MyButton";
import "./TagList.css";
import logo from "../assets/photo.jpg";
export default function TagList() {
  return (
    <div className="tag-list">
      <div className="columns">
        <div className="column">
          <MyButton>
            <p>Click Me</p>
          </MyButton>
        </div>

        <div className="column">
          <MyButton>
            <p>Click Me</p>
            <img
              style={{ width: "40px", height: "30px" }}
              src={logo}
              alt="Description"
            />
          </MyButton>
        </div>
      </div>

      <div className="last">
        <MyButton>
          <p>Last Button</p>
          <img
            style={{ width: "40px", height: "40px" }}
            src={logo}
            alt="Description"
          />
        </MyButton>
      </div>
    </div>
  );
}

import MyButton from "./MyButton";
import "./TagList.css";

export default function TagList() {
  return (
    <div className="tag-list">
      <div className="columns">
        <div className="column">
          <MyButton />
          <MyButton />
          <MyButton />
          <MyButton />
          <MyButton />
        </div>

        <div className="column">
          <MyButton />
          <MyButton />
          <MyButton />
          <MyButton />
          <MyButton />
        </div>
      </div>

      <div className="last">
        <MyButton />
      </div>
    </div>
  );
}

import "./App.css";
import Header from "./components/Header";
import Post from "./components/Post";
import TagList from "./components/TagList";

function App() {
  return (
    <div>
      <Header />

      <div className="content-wrapper">
        <div className="content">
          <div className="posts">
            <Post />
            <Post />
            <Post />
            <Post />
            <Post />
          </div>

          <TagList />
        </div>
      </div>
    </div>
  );
}

export default App;

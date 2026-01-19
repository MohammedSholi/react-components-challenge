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
            <Post title="Post Title 1" body="This is the body of post 1."/>
            <Post title="Post Title 2" body="This is the body of post 2."/>
            <Post title="Post Title 3" body="This is the body of post 3."/>
            <Post title="Post Title 4" body="This is the body of post 4."/>
            <Post title="Post Title 5" body="This is the body of post 5."/>
          </div>

          <TagList />
        </div>
      </div>
    </div>
  );
}

export default App;

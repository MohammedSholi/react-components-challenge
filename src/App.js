import "./App.css";
import Header from "./components/Header";
import Post from "./components/Post";
import TagList from "./components/TagList";

function App() {
  const posts = [
    { title: "Post Title 1", body: "This is the body of post 1." },
    { title: "Post Title 2", body: "This is the body of post 2." },
    { title: "Post Title 3", body: "This is the body of post 3." },
    { title: "Post Title 4", body: "This is the body of post 4." },
    { title: "Post Title 5", body: "This is the body of post 5." },
  ];
  const postElements = posts.map((post, index) => (
    <Post key={index} title={post.title} body={post.body} />
  ));
  return (
    <div>
      <Header />

      <div className="content-wrapper">
        <div style={{width:"60%"}}>
          <div className="content">
            <div className="posts" style={{ flex: "0 0 70%" }}>
              {postElements}
            </div>
            <TagList style={{ flex: "0 0 30%" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

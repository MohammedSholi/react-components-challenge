export default function Post() {
  const postStyle = {
    border: "5px solid #017575",
    padding: "15px",
    margin: "20px auto",
    maxWidth: "600px",
  };
  const centerText = {
    textAlign: "center",
  };
  return (
    <div style={postStyle}>
      <h3 style={centerText}>This is the post Title</h3>
      <hr />
      <p style={centerText}>This is the post body</p>
    </div>
  );
}

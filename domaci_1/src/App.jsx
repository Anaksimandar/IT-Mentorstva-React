import "./App.css";

function App() {
  const date = new Date();
  const hours = date.getHours();
  const theme = hours > 16 ? "light" : "evening";
  const bgColor = theme === "light" ? "#000" : "#fff";
  const color = theme === "light" ? "#fff" : "#000";
  let name;

  return (
    <div
      style={{
        backgroundColor: bgColor,
        color: color,
        minHeight: "100vh",
      }}
      yhjkul
    >
      <h1>Welcome, {name}!</h1>
    </div>
  );
}

export default App;

import "./App.css";
import AizeListItem from "./components/AizeListItem";

function App() {
  return (
    <AizeListItem
      title="Test Title"
      description="Test Description"
      startIcon="tag"
      endAction={{ icon: "add", onClick: () => alert("Hello") }}
    />
  );
}

export default App;

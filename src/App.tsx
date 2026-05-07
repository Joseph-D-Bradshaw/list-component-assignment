import "./App.css";
import AizeCard from "./components/AizeCard";
import AizeList from "./components/AizeList";
import AizeListItem from "./components/AizeListItem";

function App() {
  return (
    <AizeCard title="My List" description="An interactive list component">
      <AizeList>
        <AizeListItem
          title="Meeting Notes"
          description="Draft notes from the sprint planning session and retrospectives"
          startIcon="document-blank"
          endAction={{
            icon: "add",
            onClick: () => alert("Edit Meeting Notes"),
            label: "Edit meeting notes",
          }}
        />
        <AizeListItem
          title="Design Review"
          description="Feedback on the new component library"
          startIcon="tag"
        />
        <AizeListItem
          title="Archive"
          startIcon="tag"
          endAction={{ icon: "add", onClick: () => alert("Archive clicked"), label: "Archive" }}
          disabled
        />
      </AizeList>
    </AizeCard>
  );
}

export default App;

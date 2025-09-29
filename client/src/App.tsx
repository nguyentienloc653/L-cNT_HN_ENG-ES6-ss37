import { Button } from "@mui/material";
import StudentList from "./components/StudentList";

function App() {
  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">🎓 Student Manager</h1>

      <div className="flex gap-4 mb-4">
        <Button variant="contained" color="primary">
          Add Student
        </Button>
      </div>

      <div className="mt-6">
        <StudentList />
      </div>
    </div>
  );
}

export default App;

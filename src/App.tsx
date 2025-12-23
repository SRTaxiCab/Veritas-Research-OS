import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import ProjectDashboard from "./pages/ProjectDashboard";

function App() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">
      <div className="text-lg font-semibold">Loading...</div>
    </div>}>
      <>
        <Routes>
          <Route path="/" element={<ProjectDashboard />} />
        </Routes>
      </>
    </Suspense>
  );
}

export default App;

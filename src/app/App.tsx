// import { RouterProvider } from "react-router";
// import { router } from "./routes";

// export default function App() {
//   return <RouterProvider router={router} />;
// }







import { Routes, Route } from "react-router-dom";

import { Layout } from "./components/Layout";

import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Collaborators } from "./pages/Collaborators";
import { CoursesPage } from "./pages/CoursesPage";
import { CourseDetail } from "./pages/CourseDetail";
import { NotFound } from "./pages/NotFound";



function App() {
  return (
    <Routes>
      {/* Layout wrapper for full website */}
      <Route element={<Layout />}>
        {/* Main website pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/collaborators" element={<Collaborators />} />

        {/* Courses system */}
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/courses/:courseId" element={<CourseDetail />} />
      </Route>

      {/* Fallback route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;




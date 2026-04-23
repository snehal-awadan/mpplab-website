import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Collaborators } from "./pages/Collaborators";
import { CoursesPage } from "./pages/CoursesPage";
import { CourseDetail } from "./pages/CourseDetail";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "collaborators", Component: Collaborators },
      { path: "courses", Component: CoursesPage },
      { path: "courses/:courseId", Component: CourseDetail },
      { path: "*", Component: NotFound },
    ],
  },
]);

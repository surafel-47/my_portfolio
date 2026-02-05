import RootLayout from "./Layouts/RootLayout";
import Home from "./pages/Home";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import ProjectsPage from "./pages/ProjectsPage";
import ProjectDetailView from "./pages/ProjectDetailView";
import NotFound from "./pages/404";

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<RootLayout />}>
        <Route path="" element={<Home />}></Route>
        <Route path="projects" element={<ProjectsPage />}></Route>
        <Route path="projects/:slug" element={<ProjectDetailView />}></Route>
        <Route path="*" element={<NotFound />}></Route>
      </Route>,
    ),
  );
  return <RouterProvider router={router} />;
}

export default App;

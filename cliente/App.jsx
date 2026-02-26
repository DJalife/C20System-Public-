import "./static/styles.css";
import Login from "./paginas/login";
import Jefe from "./paginas/Jefe";
import Profesor from "./paginas/Profesor";
import ElaboracionC20 from "./paginas/ElaboracionC20";
import MiC20 from "./paginas/MiC20";
import C20Pasadas from "./paginas/C20Pasadas";
import C20Academia from "./paginas/C20Academia";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

const router = createBrowserRouter([
  { path: "/", element: <Login /> },
  //Jefe
  { path: "/homeJ", element: <Jefe /> },
  { path: "/homeJ/C20Academia", element: <C20Academia /> },
  { path: "/homeJ/ElaborarC20", element: <ElaboracionC20 /> },
  { path: "/homeJ/MiC20", element: <MiC20 /> },
  { path: "/homeJ/C20Pasadas", element: <C20Pasadas /> },
  //Profesor
  { path: "/homeP", element: <Profesor /> },
  { path: "/homeP/MiC20", element: <MiC20 /> },
  { path: "/homeP/ElaborarC20", element: <ElaboracionC20 /> },
  { path: "/homeP/C20Pasadas", element: <C20Pasadas /> },
]);

export default function App() {
  return <RouterProvider router={router} />;
}

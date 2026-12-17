import React from "react";
import Home from "./components/Home";
import Team from "./components/Team";
import Constitution from "./components/Constitution";
import Speakers from "./components/Speakers";
import Schedule from "./components/Schedule";
import Alumni from "./components/Alumni";
import Events from "./components/Events";
import Sponsors from "./components/Sponsors";
import Hiring from "./components/Hiring";
import AboutUs from "./components/AboutUs";
import EventsEdspark2023 from "./components/EventsEdspark2023";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

export const routes = [
  {
    path: "/speakers",
    element: <Speakers />,
  },
  {
    path: "/team",
    element: <Team />,
  },
  {
    path: "/schedule",
    element: <Schedule />,
  },
  {
    path: "/constitution",
    element: <Constitution />,
  },
  {
    path: "/alumni",
    element: <Alumni />,
  },
  {
    path: "/events",
    element: <Events />,
  },
  {
    path: "/edspark2023",
    element: <EventsEdspark2023 />,
  },
  {
    path: "/sponsor",
    element: <Sponsors />,
  },
  {
    path: "/hiring",
    element: <Hiring />,
  },
  {
    path: "/about-us",
    element: <AboutUs />,
  },
  {
    path: "/",
    element: <Home />,
  },
];

const router = createBrowserRouter(routes);

export default function App() {
  return <RouterProvider router={router} />;
}

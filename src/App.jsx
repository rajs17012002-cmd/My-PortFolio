import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Homelayout from "./Layout/Homelayout";
import Mainpage from "./Component/Mainpage";
import Contact from "./Pages/Contact";
import Education from "./Pages/Education";
import Skill from "./Pages/Skill";
import Project from "./Pages/Project";
import Biodata from "./Pages/Biodata";

import { scrollAnimation } from "./utils/scrollAnimation";

function App() {
  useEffect(() => {
    scrollAnimation();
  }, []);

  return (
    <>
      <Routes>
        <Route path="/" element={<Homelayout />}>
          <Route index element={<Mainpage />} />
          <Route path="contact" element={<Contact />} />
          <Route path="education" element={<Education />} />
          <Route path="skill" element={<Skill />} />
          <Route path="project" element={<Project />} />
          <Route path="biodata" element={<Biodata />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;

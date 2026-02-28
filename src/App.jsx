import { Routes, Route } from "react-router-dom";
import About from "./About";
import About2 from "./About2";
import Events from "./Events";
import Max from "./Max";
import News from "./News";
import Services from "./Services";
import Special from "./Special";
import "./App.css";
import Services2 from "./Services2";
import Blog2 from "./Blog2";
import Contact2 from "./Contact2";


function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <div>
            <Max />
            <About />
            <Services />
            <Special />
            <Events />
            <News />
          </div>
        }
      />


      <Route path="/about" element={<About2 />} />
      <Route path="/pages" element={<Services2 />} />
      <Route path="/blog" element={<Blog2 />} />
      <Route path="/contact" element={<Contact2 />} />
    </Routes>
  );
}

export default App;

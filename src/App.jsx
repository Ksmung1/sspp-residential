// App.jsx
import { Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import MainLayout from "./layouts/MainLayout";

// Lazy imports for route-level code splitting
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Academic = lazy(() => import("./pages/Academic"));
const Performance = lazy(() => import("./pages/Performance"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Contact = lazy(() => import("./pages/Contact"));
const ManagementPDF = lazy(() => import("./pages/ManagementPDF"));

const App = () => {
  return (
    <Suspense fallback={<div className="loader">Loading...</div>}>
      <Routes>
        {/* Main layout for most pages */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="academic" element={<Academic />} />
          <Route path="management" element={<ManagementPDF />} />
          <Route path="performance" element={<Performance />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="contact" element={<Contact />} />
        </Route>

      </Routes>
    </Suspense>
  );
};

export default App;

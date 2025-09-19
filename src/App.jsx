import React, { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

/// Components
import Index from "./jsx/index";

/// Styles
import "./assets/vendor/swiper/css/swiper-bundle.min.css";
import "bootstrap-select/dist/css/bootstrap-select.min.css";
import "./assets/css/style.css";
import AdminLogin from "./pages/superadmin/login.page/AdminLogin";
import CenterLogin from "./pages/center/centerLogin/centerLogin";
import CreateSchool from "./pages/center/school/CreateSchool";
import CreateBatch from "./pages/center/batch/CreateBatch";
import BatchDetails from "./pages/center/batch/BatchDetails";

const SignUp = lazy(() => import("./jsx/pages/Registration"));
const Login = lazy(() => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(import("./jsx/pages/Login")), 500);
  });
});

// ✅ If Admin is a component, import it
// import Admin from "./jsx/pages/Admin"; 

function App() {
  return (
    <Suspense
      fallback={
        <div id="preloader">
          <div className="sk-three-bounce">
            <div className="sk-child sk-bounce1"></div>
            <div className="sk-child sk-bounce2"></div>
            <div className="sk-child sk-bounce3"></div>
          </div>
        </div>
      }
    >
      <Routes>
        {/* Admin routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/center/login" element={<CenterLogin />} />

        


        <Route path="/*" element={<Index />} />

        {/* Default route */}
        <Route path="/" element={<Index />} />
      </Routes>
    </Suspense>
  );
}

export default App;

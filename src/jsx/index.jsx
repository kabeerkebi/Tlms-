import React, { useContext } from "react";
import { Routes, Route, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

/// Css
import "./index.css";
import "./chart.css";
import "./step.css";

/// Layout
import Nav from "./layouts/nav";
import Nav2 from "./layouts/nav/index2";
import Footer from "./layouts/Footer";
import ScrollToTop from "./layouts/ScrollToTop";
import WalletBar from "./layouts/WalletBar";
/// Dashboard
import Home from "./components/Dashboard/Home";
import Finance from "./components/Dashboard/Finance";
import DashboardDark from "./components/Dashboard/DashboardDark";

//student
import Students from "./components/Student/Students";
import StudentDetails from "./components/Student/StudentDetails";
import AddNewStudent from "./components/Student/AddNewStudent";

//Teacher
import Teachers from "./components/Teacher/Teachers";
import TeachersDetail from "./components/Teacher/TeachersDetail";
import AddNewTeacher from "./components/Teacher/AddNewTeacher";
//Food
import Food from "./components/Food/Food";
import FoodDetails from "./components/Food/FoodDetails";

/// File Manager
import FileManager from "./components/FileManager/FileManager";
import User from "./components/FileManager/User";
import HomeCalendar from "./components/FileManager/HomeCalendar";
import Activity from "./components/FileManager/Activity";
import FileChat from "./components/FileManager/FileChat";

/// App
import AppProfile from "./components/AppsMenu/AppProfile/AppProfile";
import PostDetails from "./components/AppsMenu/AppProfile/PostDetails";
import EditProfile from "./components/AppsMenu/AppProfile/EditProfile";
import Compose from "./components/AppsMenu/Email/Compose/Compose";
import Inbox from "./components/AppsMenu/Email/Inbox/Inbox";
import Read from "./components/AppsMenu/Email/Read/Read";
import Calendar from "./components/AppsMenu/Calendar/Calendar";

/// Product List
import ProductGrid from "./components/AppsMenu/Shop/ProductGrid/ProductGrid";
import ProductList from "./components/AppsMenu/Shop/ProductList/ProductList";
import ProductDetail from "./components/AppsMenu/Shop/ProductGrid/ProductDetail";
import ProductOrder from "./components/AppsMenu/Shop/ProductOrder";
import Checkout from "./components/AppsMenu/Shop/Checkout/Checkout";
import Invoice from "./components/AppsMenu/Shop/Invoice/Invoice";
import Customers from "./components/AppsMenu/Shop/Customers/Customers";

/// Charts
import SparklineChart from "./components/charts/Sparkline";
import ChartJs from "./components/charts/Chartjs";
import RechartJs from "./components/charts/rechart";
import ApexChart from "./components/charts/apexcharts";

/// Bootstrap
import UiAlert from "./components/bootstrap/Alert";
import UiAccordion from "./components/bootstrap/Accordion";
import UiBadge from "./components/bootstrap/Badge";
import UiButton from "./components/bootstrap/Button";
import UiModal from "./components/bootstrap/Modal";
import UiButtonGroup from "./components/bootstrap/ButtonGroup";
import UiListGroup from "./components/bootstrap/ListGroup";
import UiCards from "./components/bootstrap/Cards";
import UiCarousel from "./components/bootstrap/Carousel";
import UiDropDown from "./components/bootstrap/DropDown";
import UiPopOver from "./components/bootstrap/PopOver";
import UiProgressBar from "./components/bootstrap/ProgressBar";
import UiTab from "./components/bootstrap/Tab";
import UiPagination from "./components/bootstrap/Pagination";
import UiGrid from "./components/bootstrap/Grid";
import UiTypography from "./components/bootstrap/Typography";

/// Plugins
import Select2 from "./components/PluginsMenu/Select2/Select2";
import MainNouiSlider from "./components/PluginsMenu/NouiSlider/MainNouiSlider";
import MainSweetAlert from "./components/PluginsMenu/SweetAlert/SweetAlert";
import Toastr from "./components/PluginsMenu/Toastr/Toastr";
import Lightgallery from "./components/PluginsMenu/Lightgallery/Lightgallery";

/// Widget
import Widget from "./pages/Widget";

/// Table
import SortingTable from "./components/table/SortingTable/SortingTable";
import FilteringTable from "./components/table/FilteringTable/FilteringTable";
import BootstrapTable from "./components/table/BootstrapTable";

/// Form
import Element from "./components/Forms/Element/Element";
import Wizard from "./components/Forms/Wizard/Wizard";
import CkEditor from "./components/Forms/CkEditor/CkEditor";
import Pickers from "./components/Forms/Pickers/Pickers";
import FormValidation from "./components/Forms/FormValidation/FormValidation";

/// Pages
import LockScreen from "./pages/LockScreen";
import Error400 from "./pages/Error400";
import Error403 from "./pages/Error403";
import Error404 from "./pages/Error404";
import Error500 from "./pages/Error500";
import Error503 from "./pages/Error503";
import { ThemeContext } from "../context/ThemeContext";
import CreateAssessmentCategory from "../pages/superadmin/assessmentsCategory/CreateAssessmentCategory";
import ViewAssessmentCategory from "../pages/superadmin/assessmentsCategory/ViewAssessmentCategory";
import CreateAssessmentItem from "../pages/superadmin/assessmentItems/CreateAssessmentItems";
import ViewAssessmentItems from "../pages/superadmin/assessmentItems/ViewAssessmentItems";
import CreateAssessmentAttachment from "./../pages/superadmin/assessmentAttachments/CreateAssessmentAttachments";
import ViewAssessmentAttachments from "./../pages/superadmin/assessmentAttachments/ViewAssessmentAttachments";
import CreateCenter from "../pages/superadmin/center/CreateCenter";
import ViewCenters from "../pages/superadmin/center/ViewCenter";
import CreateAdmin from "../pages/superadmin/admin/CreateAdmin";
import ViewAdmins from "../pages/superadmin/admin/ViewAdmin";
import CreateSchool from "../pages/center/school/CreateSchool";
import ViewSchools from "../pages/center/school/SchoolDetails";
import CreateBatch from "../pages/center/batch/CreateBatch";
import BatchDetails from "../pages/center/batch/BatchDetails";

import EditBatch from "../pages/center/batch/EditBatch";
import CreateTeacher from "../pages/center/teacher/CreateTeacher";
import TeacherDetails from "../pages/center/teacher/TeacherDetails";
import RecurringHistory from "../pages/center/teacher/RecurringHistory";
import StatusHistory from "../pages/center/teacher/StatusHistory";
import AddPayment from "../pages/center/teacher/AddPayment";
import ViewPayment from "../pages/center/teacher/ViewPayment";
import TeacherAdjustment from "../pages/center/teacher/TeacherAdjustment";
import ViewTeacherAdjustment from "../pages/center/teacher/ViewTeacherAdjustment";
import AdmissionDetails from "../pages/center/Admission/AdmissionDetails";
import CreateAdmission from "../pages/center/Admission/CreateAdmission";
import EditAdmission from "../pages/center/Admission/EditAdmission";

import Appoiment from "../pages/center/appoiment/Appoiment";
import EditAppointment from "../pages/center/appoiment/EditAppointment";
import AddAppointment from "../pages/center/appoiment/AddAppointment ";
import AsssesmentView from "../pages/center/Assesment/AsssesmentView";
import EditAssessment from "../pages/center/Assesment/EditAssesment";
import ExpenceReport from "../pages/center/Reports/ExpenceReport";
import StaffReports from "../pages/center/Reports/StaffReports";
import TeacherReports from "../pages/center/Reports/TeacherReports";
import ProfitsReport from "../pages/center/Reports/profitsReport";
import CourseFeeView from "../pages/center/coursefees/CourseFeeView";
import CourseFeeCreate from "../pages/center/coursefees/CourseFeeCreate";
import StudnetFeesCreate from "../pages/center/StudnetFees/StudnetFeesCreate";
import StudentFeeView from "../pages/center/StudnetFees/StudentFeeView";

const Markup = () => {
  return (
    <>
      <Routes>
        <Route element={<Layout1 />}>
          <Route path="/admin/dashboard" exact element={<Home />} />
          <Route
            path="/admin/dashboard-dark"
            exact
            element={<DashboardDark />}
          />
          <Route
            path="/admin/assessment/category/create"
            exact
            element={<CreateAssessmentCategory />}
          />
          <Route
            path="/admin/assessment/category/view"
            exact
            element={<ViewAssessmentCategory />}
          />
          <Route
            path="/admin/assessment/item/create"
            exact
            element={<CreateAssessmentItem />}
          />
          <Route
            path="/admin/assessment/item/view"
            exact
            element={<ViewAssessmentItems />}
          />
          <Route
            path="/admin/assessment/attachments/create"
            exact
            element={<CreateAssessmentAttachment />}
          />
          <Route
            path="/admin/assessment/attachments/view"
            exact
            element={<ViewAssessmentAttachments />}
          />
          <Route path="/admin/center/create" exact element={<CreateCenter />} />
          <Route path="/admin/center/view" exact element={<ViewCenters />} />
          <Route path="/admin/admin/create" exact element={<CreateAdmin />} />
          <Route path="/admin/admin/view" exact element={<ViewAdmins />} />

          <Route path="/center/school/add" exact element={<CreateSchool />} />
          <Route path="/center/school/view" exact element={<ViewSchools />} />
          <Route path="/center/batch/create" exact element={<CreateBatch />} />
          <Route path="/center/batch/view" exact element={<BatchDetails />} />

          <Route path="/center/school/add" exact element={<CreateSchool />} />
          <Route path="/center/school/view" exact element={<ViewSchools />} />
          <Route path="/center/batch/create" exact element={<CreateBatch />} />
          <Route path="/center/batch/view" exact element={<BatchDetails />} />
          <Route path="/center/batch/edit" exact element={<EditBatch />} />
          <Route
            path="/center/teacher/create"
            exact
            element={<CreateTeacher />}
          />
          <Route
            path="/center/teacher/view"
            exact
            element={<TeacherDetails />}
          />
          <Route
            path="/center/teacher/recurring/history"
            exact
            element={<RecurringHistory />}
          />
          <Route
            path="/center/teacher/status/history"
            exact
            element={<StatusHistory />}
          />
          <Route
            path="/center/teacher/payment/add"
            exact
            element={<AddPayment />}
          />
          <Route
            path="/center/teacher/payment/view"
            exact
            element={<ViewPayment />}
          />
          <Route
            path="/center/teacher/adjustment/add"
            exact
            element={<TeacherAdjustment />}
          />
          <Route
            path="/center/teacher/adjustment/View"
            exact
            element={<ViewTeacherAdjustment />}
          />
          <Route
            path="/center/admission/View"
            exact
            element={<AdmissionDetails />}
          />
          <Route
            path="/center/admission/create"
            exact
            element={<CreateAdmission />}
          />
          <Route
            path="/center/admission/edit"
            exact
            element={<EditAdmission />}
          />

          <Route path="/center/appoiment/view" exact element={<Appoiment />} />
          <Route
            path="/center/appoiment/edit"
            exact
            element={<EditAppointment />}
          />
          <Route
            path="/center/appoiment/add"
            exact
            element={<AddAppointment />}
          />

          <Route
            path="/center/Assesment/view"
            exact
            element={<AsssesmentView />}
          />
          <Route
            path="/center/Assesment/edit"
            exact
            element={<EditAssessment />}
          />

          <Route
            path="/center/report/expense"
            exact
            element={<ExpenceReport />}
          />
          <Route path="/center/report/staff" exact element={<StaffReports />} />
          <Route
            path="/center/report/teacher"
            exact
            element={<TeacherReports />}
          />
          <Route
            path="/center/report/profits"
            exact
            element={<ProfitsReport />}
          />

          <Route
            path="/center/coursefee/create"
            exact
            element={<CourseFeeCreate />}
          />
          <Route
            path="/center/coursefee/view"
            exact
            element={<CourseFeeView />}
          />

          <Route
            path="/center/studnetfee/create"
            exact
            element={<StudnetFeesCreate />}
          />
          <Route
            path="/center/studnetfee/view"
            exact
            element={<StudentFeeView />}
          />
        </Route>
      </Routes>
      <ScrollToTop />
    </>
  );
};

function Layout1() {
  const { sidebariconHover } = useContext(ThemeContext);
  const sideMenu = useSelector((state) => state.sideMenu);
  let windowsize = window.innerWidth;
  return (
    <div
      id="main-wrapper"
      className={` show  ${sidebariconHover ? "iconhover-toggle" : ""} ${
        sideMenu ? "menu-toggle" : ""
      }`}
    >
      <div className={`wallet-open  ${windowsize > 1199 ? "active" : ""}`}>
        <Nav2 />
        <div
          className="content-body"
          style={{ minHeight: window.screen.height + 20 }}
        >
          <div className="container-fluid">
            <Outlet />
          </div>
        </div>
        <Footer changeFooter="footer-outer" />
        <WalletBar />
      </div>
    </div>
  );
}
export default Markup;

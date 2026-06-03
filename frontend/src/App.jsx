import "bootstrap/dist/css/bootstrap.min.css";

import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./layout/Layout";
import AdminLayout from "./layout/AdminLayout";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import AdminCategoryPage from "./pages/admin/categories/AdminCategoryPage";
import AdminCategoryCreate from "./pages/admin/categories/AdminCategoryCreate";
import AdminCategoryDetails from "./pages/admin/categories/AdminCategoryDetails";
import AdminCategoryEdit from "./pages/admin/categories/AdminCategoryEdit";

import AdminOccupationPage from "./pages/admin/occupations/AdminOccupationPage";
import AdminOccupationCreate from "./pages/admin/occupations/AdminOccupationCreate";
import AdminOccupationDetails from "./pages/admin/occupations/AdminOccupationDetails";
import AdminOccupationEdit from "./pages/admin/occupations/AdminOccupationEdit";

import AdminCompanyPage from "./pages/admin/companies/AdminCompanyPage";
import AdminCompanyCreate from "./pages/admin/companies/AdminCompanyCreate";
import AdminCompanyDetails from "./pages/admin/companies/AdminCompanyDetails";
import AdminCompanyEdit from "./pages/admin/companies/AdminCompanyEdit";

import AdminLocationPage from "./pages/admin/locations/AdminLocationPage";
import AdminLocationCreate from "./pages/admin/locations/AdminLocationCreate";
import AdminLocationDetails from "./pages/admin/locations/AdminLocationDetails";
import AdminLocationEdit from "./pages/admin/locations/AdminLocationEdit";

import AdminApplicationPage from "./pages/admin/applications/AdminApplicationPage";
import AdminApplicationCreate from "./pages/admin/applications/AdminApplicationCreate";
import AdminApplicationDetails from "./pages/admin/applications/AdminApplicationDetails";
import AdminApplicationEdit from "./pages/admin/applications/AdminApplicationEdit";

import AdminFeedbackPage from "./pages/admin/feedbacks/AdminFeedbackPage";
import AdminFeedbackCreate from "./pages/admin/feedbacks/AdminFeedbackCreate";
import AdminFeedbackDetails from "./pages/admin/feedbacks/AdminFeedbackDetails";
import AdminFeedbackEdit from "./pages/admin/feedbacks/AdminFeedbackEdit";

import AdminUserPage from "./pages/admin/users/AdminUserPage";
import AdminUserCreate from "./pages/admin/users/AdminUserCreate";
import AdminUserDetails from "./pages/admin/users/AdminUserDetails";
import AdminUserEdit from "./pages/admin/users/AdminUserEdit";

import Home from "./pages/home/Home";
import JobDetailPage from "./pages/jobs/JobDetailPage";
import JobsPage from "./pages/jobs/JobsPage";
import AllJobsPage from "./pages/jobs/AllJobsPage";
import { AuthProvider } from "./components/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Unauthorized from "@/pages/errors/UnAuthorized";
import NotFound from "@/pages/errors/NotFound";
import AboutUs from "./pages/aboutUs/AboutUs";
import SavedJobs from "./pages/jobs/SavedJobs";
import JobApplicationForm from "./pages/jobs/JobApplicationForm";
import AppliedJobs from "./pages/jobs/AppliedJobs";

const App = () => {
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);
  return (
    <>
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="jobs" element={<JobsPage />} />
              <Route path="all-jobs" element={<AllJobsPage />} />
              <Route path="jobs/:id" element={<JobDetailPage />} />
              <Route path="about-us" element={<AboutUs />} />
              <Route element={<ProtectedRoute />}>
                <Route path="saved-jobs" element={<SavedJobs />} />
                <Route path="applied-jobs" element={<AppliedJobs />} />
                <Route path="jobs/:id/apply" element={<JobApplicationForm />} />
              </Route>
            </Route>
            {/* Admin Area */}
            <Route element={<ProtectedRoute requireRole="admin" />}>
              <Route path="admin" element={<AdminLayout />}>
                <Route index element={<AdminCategoryPage />} />
                <Route path="categories">
                  <Route index element={<AdminCategoryPage />} />
                  <Route path="create" element={<AdminCategoryCreate />} />
                  <Route path=":id" element={<AdminCategoryDetails />} />
                  <Route path=":id/edit" element={<AdminCategoryEdit />} />
                </Route>

                <Route path="jobs">
                  <Route index element={<AdminOccupationPage />} />
                  <Route path="create" element={<AdminOccupationCreate />} />
                  <Route path=":id" element={<AdminOccupationDetails />} />
                  <Route path=":id/edit" element={<AdminOccupationEdit />} />
                </Route>

                <Route path="companies">
                  <Route index element={<AdminCompanyPage />} />
                  <Route path="create" element={<AdminCompanyCreate />} />
                  <Route path=":id" element={<AdminCompanyDetails />} />
                  <Route path=":id/edit" element={<AdminCompanyEdit />} />
                </Route>

                <Route path="locations">
                  <Route index element={<AdminLocationPage />} />
                  <Route path="create" element={<AdminLocationCreate />} />
                  <Route path=":id" element={<AdminLocationDetails />} />
                  <Route path=":id/edit" element={<AdminLocationEdit />} />
                </Route>

                <Route path="applied-jobs">
                  <Route index element={<AdminApplicationPage />} />
                  <Route path="create" element={<AdminApplicationCreate />} />
                  <Route path=":id" element={<AdminApplicationDetails />} />
                  <Route path=":id/edit" element={<AdminApplicationEdit />} />
                </Route>

                <Route path="feedbacks">
                  <Route index element={<AdminFeedbackPage />} />
                  <Route path="create" element={<AdminFeedbackCreate />} />
                  <Route path=":id" element={<AdminFeedbackDetails />} />
                  <Route path=":id/edit" element={<AdminFeedbackEdit />} />
                </Route>

                <Route path="users">
                  <Route index element={<AdminUserPage />} />
                  <Route path="create" element={<AdminUserCreate />} />
                  <Route path=":id" element={<AdminUserDetails />} />
                  <Route path=":id/edit" element={<AdminUserEdit />} />
                </Route>
              </Route>
            </Route>
            <Route path="unauthorized" element={<Unauthorized />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </>
  );
};

export default App;

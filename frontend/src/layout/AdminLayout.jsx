import AdminHeader from "./components/AdminHeader";
import { Outlet } from "react-router-dom";
import { Container } from "react-bootstrap";

const AdminLayout = () => {
  return (
    <>
      <AdminHeader />
      <Container fluid>
        <Outlet />
      </Container>
    </>
  );
};

export default AdminLayout;

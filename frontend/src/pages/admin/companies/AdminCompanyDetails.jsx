import axiosClient from "../../../utils/axiosClient";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const AdminCompanyDetails = () => {
  const [company, setCompany] = useState({});

  const { id } = useParams();

  useEffect(() => {
    axiosClient
      .get(`admin/companies/${id}`)
      .then((res) => setCompany(res.data));
  }, [id]);

  return (
    <>
      <h1>Company Details</h1>

      <dl>
        <dt>ID:</dt>
        <dd>{company.id}</dd>

        <dt>Name:</dt>
        <dd>{company.name}</dd>

        <dt>Description:</dt>
        <dd>{company.description}</dd>

        <dt>Logo URL:</dt>
        <dd>{company.logo_url}</dd>

        <dt>Website:</dt>
        <dd>{company.website}</dd>

        <dt>Address:</dt>
        <dd>{company.address}</dd>
      </dl>
    </>
  );
};

export default AdminCompanyDetails;

import axiosClient from "../../../utils/axiosClient";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const AdminFeedbackDetails = () => {
  const [user, setUser] = useState({});

  const { id } = useParams();

  useEffect(() => {
    axiosClient.get(`admin/users/${id}`).then((res) => setUser(res.data));
  }, [id]);

  return (
    <>
      <Link to="../">back</Link>

      <h1>User Details</h1>

      <dl>
        <dt>Name:</dt>
        <dd>{user.name}</dd>

        <dt>Email:</dt>
        <dd>{user.email}</dd>
        <dt>Role:</dt>
        <dd>{user.role}</dd>
      </dl>
    </>
  );
};

export default AdminFeedbackDetails;

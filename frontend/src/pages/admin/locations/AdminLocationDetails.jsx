import axiosClient from "../../../utils/axiosClient";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const AdminLocationDetails = () => {
  const [location, setLocation] = useState({});

  const { id } = useParams();

  useEffect(() => {
    axiosClient
      .get(`admin/locations/${id}`)
      .then((res) => setLocation(res.data));
  }, [id]);

  return (
    <>
      <h1>Location Details</h1>

      <dl>
        <dt>ID:</dt>
        <dd>{location.id}</dd>

        <dt>Name:</dt>
        <dd>{location.name}</dd>

        <dt>Region:</dt>
        <dd>{location.region}</dd>
      </dl>
    </>
  );
};

export default AdminLocationDetails;

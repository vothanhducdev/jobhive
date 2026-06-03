import axiosClient from "../../../utils/axiosClient";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const AdminOccupationDetails = () => {
  const [occupation, setOccupation] = useState({});

  const { id } = useParams();

  useEffect(() => {
    axiosClient
      .get(`admin/occupations/${id}`)
      .then((res) => setOccupation(res.data));
  }, [id]);

  return (
    <>
      <h1>Occupation Details</h1>

      <dl>
        <dt>ID:</dt>
        <dd>{occupation.id}</dd>

        <dt>Title:</dt>
        <dd>{occupation.title}</dd>

        <dt>Company</dt>
        <dd>{occupation.company?.name}</dd>

        <dt>Category</dt>
        <dd>{occupation.category?.name}</dd>

        <dt>Location</dt>
        <dd>{occupation.location?.name}</dd>

        <dt>Description:</dt>
        <dd>{occupation.description}</dd>

        <dt>Skills:</dt>
        <dd>{occupation.skills}</dd>

        <dt>Salary:</dt>
        <dd>{occupation.salary}</dd>

        <dt>Perks:</dt>
        <dd>{occupation.perks}</dd>

        <dt>Experience Level:</dt>
        <dd>{occupation.experience_level}</dd>

        <dt>Job Type:</dt>
        <dd>{occupation.job_type}</dd>

        <dt>Job Option:</dt>
        <dd>{occupation.job_option}</dd>

        <dt>Deadline:</dt>
        <dd>{occupation.deadline}</dd>
      </dl>
    </>
  );
};

export default AdminOccupationDetails;

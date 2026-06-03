import axiosClient from "../../../utils/axiosClient";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const AdminCategoryDetails = () => {
  const [category, setCategory] = useState({});

  const { id } = useParams();

  useEffect(() => {
    axiosClient.get(`admin/categories/${id}`).then((res) => setCategory(res.data));
  }, [id]);

  return (
    <>
      <h1>Category Details</h1>

      <dl>
        <dt>Name:</dt>
        <dd>{category.name}</dd>

        <dt>Description:</dt>
        <dd>{category.description}</dd>
      </dl>
    </>
  );
};

export default AdminCategoryDetails;


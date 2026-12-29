import React from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import ContentUI from "../../../components/content-ui";
import ClientForm from "../client-form";
import { addClient } from "../../../redux/actions/clients/actions/client.actions";

function AddClientsView() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const error = useSelector(state => state.clients.error);

  const handleSubmit = async (values, { resetForm }) => {
    if (await dispatch(addClient(values))) resetForm();
  };

  return (
    <ContentUI title="Add client" error={error}>
      <ClientForm saveLabel="Add client" onSubmit={handleSubmit} onClose={() => navigate("/clients")} />
    </ContentUI>
  );
}

export default AddClientsView;

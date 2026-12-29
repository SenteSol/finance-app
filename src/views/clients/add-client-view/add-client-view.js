import React from "react";
import { useHistory } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import ContentUI from "../../../components/content-ui";
import ErrorMessage from "../../../components/error-message";
import ClientForm from "../client-form";
import { addClient } from "../../../redux/actions/clients/actions/client.actions";

const AddClientsView = () => {
  const history = useHistory();
  const dispatch = useDispatch();
  const error = useSelector(state => state.clients.error);

  const handleSubmit = async (values, { resetForm }) => {
    if (await dispatch(addClient(values))) resetForm();
  };

  return (
    <ContentUI>
      <ErrorMessage error={error} />
      <ClientForm onSubmit={handleSubmit} onClose={() => history.push("/clients")} />
    </ContentUI>
  );
};

export default AddClientsView;

import React, { useEffect } from "react";
import { useHistory } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import ContentUI from "../../../components/content-ui";
import ErrorMessage from "../../../components/error-message";
import ClientForm from "../client-form";
import { getClient, editClient } from "../../../redux/actions/clients/actions/client.actions";

const EditClientView = ({ match }) => {
  const { id } = match.params;
  const history = useHistory();
  const dispatch = useDispatch();
  const { client, error } = useSelector(state => state.clients);

  useEffect(() => {
    dispatch(getClient(id));
  }, [id]);

  const closePage = () => history.push("/clients");

  const handleSubmit = async values => {
    if (await dispatch(editClient(values, id))) closePage();
  };

  return (
    <ContentUI>
      <ErrorMessage error={error} />
      <ClientForm client={client} onSubmit={handleSubmit} onClose={closePage} />
    </ContentUI>
  );
};

export default EditClientView;

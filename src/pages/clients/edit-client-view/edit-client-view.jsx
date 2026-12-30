import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import ContentUI from "../../../layouts/content-ui";
import ClientForm from "../../../features/clients/client-form";
import { getClient, editClient } from "../../../features/clients/redux/client.actions";

function EditClientView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { client, error } = useSelector(state => state.clients);

  useEffect(() => {
    dispatch(getClient(id));
  }, [id]);

  const closePage = () => navigate("/clients");

  const handleSubmit = async values => {
    if (await dispatch(editClient(values, id))) closePage();
  };

  return (
    <ContentUI title="Edit client" error={error}>
      <ClientForm saveLabel="Save changes" client={client} onSubmit={handleSubmit} onClose={closePage} />
    </ContentUI>
  );
}

export default EditClientView;

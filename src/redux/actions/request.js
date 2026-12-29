const NO_RESPONSE = { message: "Could not reach the server, please try again" };

// Sends a request, dispatches its outcome and resolves to whether it succeeded
export const request = (send, onSuccess, onFailure) => async dispatch => {
  let response;
  try {
    response = await send();
  } catch (err) {
    dispatch(onFailure(err.response?.data ?? NO_RESPONSE));
    return false;
  }
  dispatch(onSuccess(response.data));
  return true;
};

const NO_RESPONSE = { message: "Could not reach the server, please try again" };

// What to tell the user about a failed request
export const errorFrom = err => err.response?.data ?? NO_RESPONSE;

// Sends a request, dispatches its outcome and resolves to whether it succeeded
export const request = (send, onSuccess, onFailure) => async dispatch => {
  let response;
  try {
    response = await send();
  } catch (err) {
    dispatch(onFailure(errorFrom(err)));
    return false;
  }
  dispatch(onSuccess(response.data));
  return true;
};

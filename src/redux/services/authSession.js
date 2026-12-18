import { clearClientData, updateClientData } from "../features/client";
import { userApi } from "./queries";

export async function establishAuthSession(accessToken, dispatch) {
  if (typeof accessToken !== "string" || !accessToken) {
    throw new Error("The authentication response did not include an access token.");
  }

  localStorage.setItem("Tkn", accessToken);

  try {
    const response = await dispatch(
      userApi.endpoints.getUserData.initiate(undefined, {
        forceRefetch: true,
      }),
    ).unwrap();

    if (!response?.user) {
      throw new Error("The user profile response was missing the user.");
    }

    dispatch(
      updateClientData({
        userData: response.user,
        isAuthChecked: true,
      }),
    );

    return response.user;
  } catch (error) {
    localStorage.removeItem("Tkn");
    dispatch(clearClientData());
    throw error;
  }
}

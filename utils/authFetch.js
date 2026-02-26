import { getToken, clearToken } from "../utils/handler";

const authFetch = async (route, method) => {
  const token = getToken();

  const response = await fetch(route, {
    method: `${method}`,
    headers: { Authorization: `Bearer ${token}` },
  });

  if (response.status == 200) {
    return response;
  } else {
    clearToken();
  }
};

export { authFetch };

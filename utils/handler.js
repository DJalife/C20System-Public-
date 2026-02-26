//For github readers, note that usuario here means user

const setToken = (token, username) => {
  localStorage.setItem("authorization", token);
  localStorage.setItem("usuario", username);
};

const getToken = () => {
  const token = localStorage.getItem("authorization");
  return token;
};

const getUser = () => {
  const usuario = localStorage.getItem("usuario");
  return usuario;
};

const clearToken = () => {
  localStorage.removeItem("authorization");
  localStorage.removeItem("usuario");
};

export { setToken, getToken, getUser, clearToken };

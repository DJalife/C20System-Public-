const jwt = require("jsonwebtoken");

//For github readers, the implementation of the authentication system wasn't complete

const Authentication = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ message: "Access denied" });
    return;
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.S_JWT);
    const { usuario, rol } = decoded;
    req.usuario = { usuario, rol };
    next();
  } catch (error) {
    res.status(401).json({ success: false, message: "Something went wrong" });
  }
  return;
};

module.exports = {
  Authentication,
};

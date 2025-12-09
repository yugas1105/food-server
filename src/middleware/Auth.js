import jwt from "jsonwebtoken";

const JWT_SECRET = "Secret Key"; // move to env var in production

const authenticate = async (req, res, next) => {
  try {
    let authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ message: "Access denied. 401 Unauthorized request" });
    }

    const token = authHeader.split(" ")[1]; // "Bearer <token>"
    if (!token || token === "null") {
      return res.status(401).json({ message: "Unauthorized request. Token value is missing" });
    }

    // Verify token synchronously inside try/catch
    let verifiedUser;
    try {
      // jwt.verify will throw on invalid/expired
      verifiedUser = jwt.verify(token, JWT_SECRET);
    } catch (err) {
      // If token expired, we can decode the payload (no verification) for cleanup
      if (err.name === "TokenExpiredError") {
        const payload = jwt.decode(token); // returns payload without verification
        const userId = payload?.userId;

        // call userLogout for cleanup without passing res so it won't send a response
        // Ensure userLogout handles missing res (see suggested change below)
        
        return res.status(401).json({ message: "Your session has expired. Please log in again." });
      }

      // Other verification errors (invalid token)
      return res.status(401).json({ message: "Invalid token" });
    }

    // Attach the verified payload to req.user and continue
    req.user = verifiedUser;
    return next();

  } catch (error) {
    // Final safety net
    console.error("Authentication middleware error:", error);
    if (!res.headersSent) {
      return res.status(500).json({ message: "Internal server error in auth middleware" });
    }
    // If headers already sent, just return (cannot send another response)
    return;
  }
};

export { authenticate };
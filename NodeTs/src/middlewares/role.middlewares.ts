import { NextFunction, Request, Response, RequestHandler } from "express";

type UserRole = "admin" | "guard" | "operator" | "coordinator";

interface AuthenticatedRequest extends Request {
  user: {
    role: UserRole;
  };
}

const authorizedRole = (...allowedRoles: UserRole[]) => {
  const middleware: RequestHandler = (req, res, next) => {
    const { user } = req as AuthenticatedRequest;

    if (!user || !allowedRoles.includes(user.role)) {
      res.status(403).json({ message: "Access Denied" });
      return;
    }

    next();
  };

  return middleware;
};

export default authorizedRole;

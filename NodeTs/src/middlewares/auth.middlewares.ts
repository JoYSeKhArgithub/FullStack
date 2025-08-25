import { User, UserModel } from "@/models/user.model";
import { ApiError } from "@/utils/ApiError";
import { asyncHandler } from "@/utils/asyncHandler";
import jwt, { JwtPayload } from 'jsonwebtoken';
import { DocumentType } from "@typegoose/typegoose";
import { Request,Response,NextFunction } from "express";

interface AuthenticatedRequest extends Request {
    user?: DocumentType<User>
}

export const verifyJWT = asyncHandler(async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
        const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ", "");

        if (!token) {
            throw new ApiError(401, "Unauthorized request");
        }

        const decodedToken = jwt.verify(token, process.env.ACCEESS_TOKEN!) as JwtPayload;

        const user = await UserModel.findById(decodedToken?._id);

        if (!user) {
            throw new ApiError(401, "Invalid Access token");
        }

        req.user = user;
        next(); 

    } catch (error: any) {
        throw new ApiError(401, error?.message || "Invalid Access Token");
    }
});

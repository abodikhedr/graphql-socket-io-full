import { JwtPayload } from "jsonwebtoken";
import { NextFunction, Request, Response } from "express";
import mongoose, { HydratedDocument, ObjectId } from "mongoose";
import { Iuser } from "../../DB/models/user.model.js";
export interface TokenPayLoad extends JwtPayload {
    id: ObjectId;
    email: string;
}
declare global {
    namespace Express {
        interface Request {
            decoded?: TokenPayLoad;
            user?: HydratedDocument<Iuser>;
        }
    }
}
export declare const fetch_and_decoded_user: (authorization: string) => Promise<{
    user: mongoose.Document<unknown, {}, Iuser, {}, mongoose.DefaultSchemaOptions> & Iuser & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    };
    decoded: TokenPayLoad;
} | {
    decoded?: never;
    user: mongoose.Document<unknown, {}, Iuser, {}, mongoose.DefaultSchemaOptions> & Iuser & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    };
}>;
export declare const authentication: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const authentication_gql: (authorization: string) => Promise<{
    user: mongoose.Document<unknown, {}, Iuser, {}, mongoose.DefaultSchemaOptions> & Iuser & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    };
    decoded: TokenPayLoad;
} | {
    decoded?: never;
    user: mongoose.Document<unknown, {}, Iuser, {}, mongoose.DefaultSchemaOptions> & Iuser & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    };
}>;
//# sourceMappingURL=authentication.d.ts.map
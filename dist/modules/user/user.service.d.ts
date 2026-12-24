import { NextFunction, Request, Response } from "express";
export declare class userService {
    constructor();
    private readonly _userRepo;
    private readonly _chatRepo;
    getProfile: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
    updataProfile: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
    follow: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
    unFollow: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
    searchUser: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
    sendFriendRequest: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
    acceptFriendRequest: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
    getUser: (args: any) => {
        id: number;
        name: string;
        age: number;
        gender: string;
    } | undefined;
    createUser: (args: any) => any;
}
declare const _default: userService;
export default _default;
//# sourceMappingURL=user.service.d.ts.map
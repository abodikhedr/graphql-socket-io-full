import { NextFunction, Request, Response } from "express";
import { Server, Socket } from "socket.io";
export declare class ChatService {
    constructor();
    private readonly _chatRepo;
    private readonly _userRepo;
    private readonly _redisRepo;
    private readonly _s3Repo;
    getChat: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
    getChatGroup: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
    createGroup: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
    hi: (data: any) => Promise<any>;
    join_Room: (roomId: string, socket: Socket, io: Server) => Promise<void>;
    sendMessage: (data: any, socket: Socket, io: Server) => Promise<void>;
    sendGroupMessage: (data: any, socket: Socket, io: Server) => Promise<void>;
}
declare const _default: ChatService;
export default _default;
//# sourceMappingURL=chat.service.d.ts.map
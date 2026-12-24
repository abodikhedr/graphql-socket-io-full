import { Server, Socket } from "socket.io";
declare class chatGateway {
    constructor();
    registerEvents: (socket: Socket, io: Server) => Promise<void>;
}
declare const _default: chatGateway;
export default _default;
//# sourceMappingURL=chat.gateway.d.ts.map
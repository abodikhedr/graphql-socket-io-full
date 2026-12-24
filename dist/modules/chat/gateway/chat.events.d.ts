import { Server, Socket } from "socket.io";
declare class chatEvents {
    constructor();
    hi: (socket: Socket, io: Server) => void;
    sendMessage: (socket: Socket, io: Server) => void;
    sendGroupMessage: (socket: Socket, io: Server) => void;
    join_room: (socket: Socket, io: Server) => void;
}
declare const _default: chatEvents;
export default _default;
//# sourceMappingURL=chat.events.d.ts.map
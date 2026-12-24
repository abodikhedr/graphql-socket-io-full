import { Server as httpServer } from "http";
declare class SocketGateway {
    constructor();
    init: (httpServer: httpServer) => Promise<void>;
}
declare const _default: SocketGateway;
export default _default;
//# sourceMappingURL=socket.gateway.d.ts.map
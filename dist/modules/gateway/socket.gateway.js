"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const socket_io_1 = require("socket.io");
const authentication_js_1 = require("../../common/middleware/authentication.js");
const connection_redis_js_1 = __importDefault(require("../../DB/connection.redis.js"));
const chat_gateway_js_1 = __importDefault(require("../chat/gateway/chat.gateway.js"));
class SocketGateway {
    constructor() { }
    init = async (httpServer) => {
        const io = new socket_io_1.Server(httpServer, {
            cors: {
                origin: "*"
            }
        });
        io.use(async (socket, next) => {
            try {
                const authorization = socket.handshake.auth.authorization || socket.handshake.headers.authorization;
                console.log(authorization);
                const result = await (0, authentication_js_1.fetch_and_decoded_user)(authorization);
                socket.data.user = result.user;
                next();
            }
            catch (error) {
                console.log(error);
            }
        });
        io.on("connection", async (socket) => {
            await connection_redis_js_1.default.addSocket({ userId: socket.data.user._id, SocketId: socket.id });
            await chat_gateway_js_1.default.registerEvents(socket, io);
            socket.on("disconnect", async () => {
                await connection_redis_js_1.default.removeSocket({ userId: socket.data.user._id, SocketId: socket.id });
            });
        });
    };
}
exports.default = new SocketGateway();
//# sourceMappingURL=socket.gateway.js.map
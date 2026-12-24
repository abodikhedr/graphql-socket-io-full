import { Server, Socket } from "socket.io";
import { fetch_and_decoded_user } from "../../common/middleware/authentication.js";
import  RedisService  from "../../DB/connection.redis.js";
import { Server as httpServer} from "http";
import chatGateway from "../chat/gateway/chat.gateway.js";




class SocketGateway{
    constructor(){}

    init=async (httpServer:httpServer)=>{
        const io = new Server(httpServer, {
        cors: {
            origin: "*"
        }
    })
    io.use(async (socket:Socket, next) => {
        try {
            const authorization = socket.handshake.auth.authorization || socket.handshake.headers.authorization
            console.log(authorization);
            const result = await fetch_and_decoded_user(authorization)
            socket.data.user = result.user
            next()

        } catch (error) {
            console.log(error);

        }
    })
    io.on("connection", async (socket:Socket) => {
        await RedisService.addSocket({ userId: socket.data.user._id, SocketId: socket.id })
        await chatGateway.registerEvents(socket,io)

        socket.on("disconnect", async () => {
            await RedisService.removeSocket({ userId: socket.data.user._id, SocketId: socket.id })

        })
    })
    }
}


export default new  SocketGateway()
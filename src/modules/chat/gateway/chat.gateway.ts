import { Server, Socket } from "socket.io"
import chatEvents from "./chat.events.js"



class chatGateway {

    constructor() { }

    registerEvents = async (socket: Socket,io:Server) => {
        chatEvents.hi(socket,io)
        chatEvents.sendMessage(socket,io)
        chatEvents.join_room(socket,io)
        chatEvents.sendGroupMessage(socket,io)



    }
}


export default new chatGateway()
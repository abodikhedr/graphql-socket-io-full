import { Server, Socket } from "socket.io"
import chatService from "../chat.service.js"
import { AppError } from "../../../common/utils/globalErrorHandling.js";



class chatEvents {

    constructor() { }


    hi = (socket: Socket, io: Server) => {
        socket.on("hi", async (data: any) => {
            console.log(chatService.hi(data));

        })
    }

    sendMessage = (socket: Socket, io: Server) => {
        socket.on("sendMessage", async (data: any) => {
            try {
                console.log(data);
                await chatService.sendMessage(data, socket, io)

            } catch (error) {
                console.log(error);
                socket.emit("error")

            }
        })
    }

    sendGroupMessage = (socket: Socket, io: Server) => {
        socket.on("sendGroupMessage", async (data: any) => {
            try {
                console.log(data);
                await chatService.sendGroupMessage(data, socket, io)

            } catch (error) {
                console.log(error);
                socket.emit("error")

            }
        })
    }

    join_room = (socket: Socket, io: Server) => {
        socket.on("join_room", async (data: any) => {
            try {
                const { roomId } = data
                await chatService.join_Room(roomId, socket, io)

            } catch (error) {


            }
        })

    }

}


export default new chatEvents()
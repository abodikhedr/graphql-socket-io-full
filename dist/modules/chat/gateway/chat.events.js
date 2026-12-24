"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const chat_service_js_1 = __importDefault(require("../chat.service.js"));
class chatEvents {
    constructor() { }
    hi = (socket, io) => {
        socket.on("hi", async (data) => {
            console.log(chat_service_js_1.default.hi(data));
        });
    };
    sendMessage = (socket, io) => {
        socket.on("sendMessage", async (data) => {
            try {
                console.log(data);
                await chat_service_js_1.default.sendMessage(data, socket, io);
            }
            catch (error) {
                console.log(error);
                socket.emit("error");
            }
        });
    };
    sendGroupMessage = (socket, io) => {
        socket.on("sendGroupMessage", async (data) => {
            try {
                console.log(data);
                await chat_service_js_1.default.sendGroupMessage(data, socket, io);
            }
            catch (error) {
                console.log(error);
                socket.emit("error");
            }
        });
    };
    join_room = (socket, io) => {
        socket.on("join_room", async (data) => {
            try {
                const { roomId } = data;
                await chat_service_js_1.default.join_Room(roomId, socket, io);
            }
            catch (error) {
            }
        });
    };
}
exports.default = new chatEvents();
//# sourceMappingURL=chat.events.js.map
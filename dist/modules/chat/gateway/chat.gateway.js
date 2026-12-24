"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const chat_events_js_1 = __importDefault(require("./chat.events.js"));
class chatGateway {
    constructor() { }
    registerEvents = async (socket, io) => {
        chat_events_js_1.default.hi(socket, io);
        chat_events_js_1.default.sendMessage(socket, io);
        chat_events_js_1.default.join_room(socket, io);
        chat_events_js_1.default.sendGroupMessage(socket, io);
    };
}
exports.default = new chatGateway();
//# sourceMappingURL=chat.gateway.js.map
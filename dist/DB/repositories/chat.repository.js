"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatRepository = void 0;
const db_repository_js_1 = require("./db.repository.js");
const chat_model_js_1 = __importDefault(require("../models/chat.model.js"));
class ChatRepository extends db_repository_js_1.DBRepository {
    model;
    constructor(model = chat_model_js_1.default) {
        super(model);
        this.model = model;
    }
}
exports.ChatRepository = ChatRepository;
//# sourceMappingURL=chat.repository.js.map
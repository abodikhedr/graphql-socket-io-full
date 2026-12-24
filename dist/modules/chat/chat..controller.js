"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.chatRouter = void 0;
const express_1 = require("express");
const authentication_js_1 = require("../../common/middleware/authentication.js");
const chat_service_js_1 = __importDefault(require("./chat.service.js"));
const multer_cloud_js_1 = require("../../common/middleware/multer.cloud.js");
exports.chatRouter = (0, express_1.Router)({ mergeParams: true });
exports.chatRouter.get("/", authentication_js_1.authentication, chat_service_js_1.default.getChat);
exports.chatRouter.get("/group/:groupId", authentication_js_1.authentication, chat_service_js_1.default.getChatGroup);
exports.chatRouter.post("/createGroup", (0, multer_cloud_js_1.multer_cloud)({}).single("attachment"), authentication_js_1.authentication, chat_service_js_1.default.createGroup);
//# sourceMappingURL=chat..controller.js.map
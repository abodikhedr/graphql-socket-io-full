"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatService = void 0;
const success_response_js_1 = require("../../common/utils/success.response.js");
const chat_repository_js_1 = require("../../DB/repositories/chat.repository.js");
const globalErrorHandling_js_1 = require("../../common/utils/globalErrorHandling.js");
const user_repository_js_1 = require("../../DB/repositories/user.repository.js");
const connection_redis_js_1 = require("../../DB/connection.redis.js");
const mongoose_1 = require("mongoose");
const crypto_1 = require("crypto");
const s3_service_js_1 = require("../../common/services/s3.service.js");
class ChatService {
    constructor() { }
    _chatRepo = new chat_repository_js_1.ChatRepository();
    _userRepo = new user_repository_js_1.UserRepository();
    _redisRepo = new connection_redis_js_1.RedisService();
    _s3Repo = new s3_service_js_1.S3Service;
    //===================== graphql =====================
    //===================== res api =====================
    getChat = (0, success_response_js_1.success_response)(async (req, res, next) => {
        const { userId } = req.params;
        const { page = 1, limit = 5 } = req.query;
        const chat = await this._chatRepo.findOne({
            filter: {
                participants: { $all: [userId, req.user?._id] },
                group: { $exists: false }
            },
            projection: {
                messages: {
                    $slice: [-(page * limit), limit]
                }
            },
            options: {
                populate: [
                    { path: "participants" }
                ]
            }
        });
        if (!chat) {
            throw new globalErrorHandling_js_1.AppError("chat not found", 400);
        }
        return {
            data: { chat }
        };
    });
    getChatGroup = (0, success_response_js_1.success_response)(async (req, res, next) => {
        const { groupId } = req.params;
        const { page = 1, limit = 5 } = req.query;
        const chat = await this._chatRepo.findOne({
            filter: {
                _id: groupId,
                participants: { $in: [req.user._id] },
                group: { $exists: true }
            },
            projection: {
                messages: {
                    $slice: [-(page * limit), limit]
                }
            },
            options: {
                populate: [
                    { path: "participants" },
                    { path: "messages.createdBy" }
                ]
            }
        });
        if (!chat) {
            throw new globalErrorHandling_js_1.AppError("chat not found", 404);
        }
        return {
            data: { chat }
        };
    });
    createGroup = (0, success_response_js_1.success_response)(async (req, res, next) => {
        const { group, participants } = req.body;
        const mappedUsers = [...new Set(participants)].map((user) => {
            return mongoose_1.Types.ObjectId.createFromHexString(user);
        });
        const users = await this._userRepo.find({
            filter: {
                _id: { $in: mappedUsers },
                friends: { $in: [req.user._id] }
            }
        });
        if (mappedUsers.length !== users.length) {
            throw new globalErrorHandling_js_1.AppError("some of the users may not exist");
        }
        let groupImage = '';
        let roomId = (0, crypto_1.randomUUID)();
        if (req.file) {
            groupImage = await this._s3Repo.uploadFile({
                file: req.file,
                path: `chat/roomId`,
            });
        }
        mappedUsers.push(req.user._id);
        const chat = await this._chatRepo.create({
            createdBy: req.user._id,
            groupImage,
            group,
            messages: [],
            participants: mappedUsers,
            roomId
        });
        return {};
    });
    //===================== socket io =====================
    hi = async (data) => {
        return data;
    };
    join_Room = async (roomId, socket, io) => {
        const chat = await this._chatRepo.findOne({
            filter: {
                roomId,
                group: { $exists: true },
                participants: { $in: [socket.data.user._id] }
            }
        });
        if (!chat) {
            throw new globalErrorHandling_js_1.AppError("chat not found");
        }
        socket.join(chat.roomId);
    };
    sendMessage = async (data, socket, io) => {
        const { sendTo, content } = data;
        const createdBy = socket.data.user._id;
        if (typeof content !== "string") {
            throw new globalErrorHandling_js_1.AppError("cant send empty messages");
        }
        const user = await this._userRepo.findById({ id: sendTo });
        if (!user) {
            throw new globalErrorHandling_js_1.AppError("user not found");
        }
        const chat = await this._chatRepo.findOneAndUpdate({
            filter: {
                participants: { $all: [sendTo, createdBy] },
                group: { $exists: false }
            },
            update: {
                $push: {
                    messages: {
                        content,
                        createdBy
                    }
                }
            }
        });
        if (!chat) {
            await this._chatRepo.create({
                createdBy,
                participants: [sendTo, createdBy],
                messages: [{
                        content,
                        createdBy
                    }]
            });
        }
        io.to(await this._redisRepo.getSockets(createdBy)).emit("successMessage", { content });
        io.to(await this._redisRepo.getSockets(sendTo)).emit("newMessage", { content, from: socket.data.user });
    };
    sendGroupMessage = async (data, socket, io) => {
        const { groupId, content } = data;
        const createdBy = socket.data.user._id;
        const group = await this._chatRepo.findOneAndUpdate({
            filter: {
                participants: { $in: [createdBy] },
                group: { $exists: true }
            },
            update: {
                $push: {
                    messages: {
                        content,
                        createdBy
                    }
                }
            }
        });
        if (!group) {
            throw new globalErrorHandling_js_1.AppError("group doesnt exist");
        }
        io.to(await this._redisRepo.getSockets(createdBy)).emit("successMessage", { content });
        io.to(group.roomId).emit("newMessage", { content, from: socket.data.user, groupId });
    };
}
exports.ChatService = ChatService;
exports.default = new ChatService();
//# sourceMappingURL=chat.service.js.map
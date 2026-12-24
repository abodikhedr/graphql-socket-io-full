import { NextFunction, Request, Response } from "express"
import { success_response } from "../../common/utils/success.response.js"
import { ChatRepository } from "../../DB/repositories/chat.repository.js"
import { AppError } from "../../common/utils/globalErrorHandling.js"
import { Server, Socket } from "socket.io"
import { UserRepository } from "../../DB/repositories/user.repository.js"
import { RedisService } from "../../DB/connection.redis.js"
import { string } from "zod"
import { Types } from "mongoose"
import { randomUUID } from "crypto"
import { S3Service } from "../../common/services/s3.service.js"
import id from "zod/v4/locales/id.js"

export class ChatService {
    constructor() { }

    private readonly _chatRepo = new ChatRepository()
    private readonly _userRepo = new UserRepository()
    private readonly _redisRepo = new RedisService()
    private readonly _s3Repo = new S3Service




    //===================== graphql =====================

    //===================== res api =====================
    getChat = success_response(async (req: Request, res: Response, next: NextFunction) => {
        const { userId } = req.params
        const { page = 1, limit = 5 } = req.query as unknown as { page?: number, limit?: number }
        const chat = await this._chatRepo.findOne({
            filter: {
                participants: { $all: [userId, req.user?._id] },
                group: { $exists: false }
            },
            projection: {
                messages: {
                    $slice: [-(page * limit), limit]
                }
            }
            ,
            options: {
                populate: [
                    { path: "participants" }
                ]
            }
        })
        if (!chat) {
            throw new AppError("chat not found", 400)
        }




        return {
            data: { chat }
        }


    })

    getChatGroup = success_response(async (req: Request, res: Response, next: NextFunction) => {
        const { groupId } = req.params
        const { page = 1, limit = 5 } = req.query as unknown as { page?: number, limit?: number }
        const chat = await this._chatRepo.findOne({
            filter: {
                _id: groupId,
                participants: { $in: [req.user!._id] },
                group: { $exists: true }
            },
            projection: {
                messages: {
                    $slice: [-(page * limit), limit]
                }
            }
            ,
            options: {
                populate: [
                    { path: "participants" },
                    { path: "messages.createdBy" }
                ]
            }
        })
        if (!chat) {
            throw new AppError("chat not found", 404)
        }




        return {
            data: { chat }
        }


    })

    createGroup = success_response(async (req: Request, res: Response, next: NextFunction) => {
        const { group, participants } = req.body

        const mappedUsers = [...new Set<string>(participants)].map((user: string) => {
            return Types.ObjectId.createFromHexString(user)
        }) as Types.ObjectId[]
        const users = await this._userRepo.find({
            filter: {
                _id: { $in: mappedUsers },
                friends: { $in: [req.user!._id] }
            }
        })

        if (mappedUsers.length !== users.length) {
            throw new AppError("some of the users may not exist")
        }

        let groupImage = ''
        let roomId = randomUUID()
        if (req.file) {
            groupImage = await this._s3Repo.uploadFile({
                file: req.file,
                path: `chat/roomId`,

            }) as string
        }
        mappedUsers.push(req.user!._id)

        const chat = await this._chatRepo.create({
            createdBy: req.user!._id,
            groupImage,
            group,
            messages: [],
            participants: mappedUsers,
            roomId

        })


        return {

        }

    })




    //===================== socket io =====================

    hi = async (data: any) => {
        return data
    }
    join_Room = async (roomId: string, socket: Socket, io: Server) => {
        const chat = await this._chatRepo.findOne({
            filter: {
                roomId,
                group: { $exists: true },
                participants: { $in: [socket.data.user._id] }
            }
        })
        if (!chat) {
            throw new AppError("chat not found")
        }

        socket.join(chat.roomId!)
    }

    sendMessage = async (data: any, socket: Socket, io: Server) => {
        const { sendTo, content } = data
        const createdBy = socket.data.user._id

        if (typeof content !== "string") {
            throw new AppError("cant send empty messages")
        }

        const user = await this._userRepo.findById({ id: sendTo })
        if (!user) {
            throw new AppError("user not found")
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
        })

        if (!chat) {
            await this._chatRepo.create({
                createdBy,
                participants: [sendTo, createdBy],
                messages: [{
                    content,
                    createdBy
                }]
            })
        }

        io.to(await this._redisRepo.getSockets(createdBy)).emit("successMessage", { content })
        io.to(await this._redisRepo.getSockets(sendTo)).emit("newMessage", { content, from: socket.data.user })


    }


    sendGroupMessage = async (data: any, socket: Socket, io: Server) => {
        const { groupId, content } = data
        const createdBy = socket.data.user._id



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
        })

        if (!group) {
            throw new AppError("group doesnt exist")
        }

        io.to(await this._redisRepo.getSockets(createdBy)).emit("successMessage", { content })
        io.to(group.roomId!).emit("newMessage", { content, from: socket.data.user, groupId })


    }
}



export default new ChatService()
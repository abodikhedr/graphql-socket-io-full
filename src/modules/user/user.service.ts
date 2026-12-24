import { NextFunction, Request, Response } from "express";
import { UserRepository } from "../../DB/repositories/user.repository.js";
import { AuthService } from "../auth/auth.service.js";
import { success_response } from "../../common/utils/success.response.js";
import { genderEnum } from "../../common/enum/user.enum.js";
import mongoose, { ObjectId, Types } from "mongoose";
import { AppError } from "../../common/utils/globalErrorHandling.js";
import { users } from "./graphql/user.fields.js";
import { Iuser } from "../../DB/models/user.model.js";
import { unknown } from "zod";
import { ChatRepository } from "../../DB/repositories/chat.repository.js";



export class userService {
    constructor() { }
    private readonly _userRepo = new UserRepository()
    private readonly _chatRepo = new ChatRepository()



    getProfile = success_response(async (req: Request, res: Response, next: NextFunction) => {
        const user = await this._userRepo.findOne({
            filter:{
                _id:req.user?._id
            },
            options:{
                populate:[
                    {path:"friends"}
                ]
            }
        })


        const groups=await this._chatRepo.find({
            filter:{
                participants:{$in:[req.user!._id]},
                group:{$exists:true}
            }
        })
        return {

            statusCode: 200,
            message: "user fetched successfully",
            data: {user:user,groups}
        }
    })

    updataProfile = success_response(async (req: Request, res: Response, next: NextFunction) => {
        const { fName, lName, gender, phone } = req.body

        let updateQuery: {
            fName?: string,
            lName?: string,
            gender?: genderEnum,
            phone?: string,

        } = {}

        if (fName !== undefined) {
            updateQuery.fName = fName
        }
        if (lName !== undefined) {
            updateQuery.lName = lName
        }
        if (gender !== undefined) {
            updateQuery.gender = gender
        }
        if (phone !== undefined) {
            updateQuery.phone = phone
        }
        if (!req.user?._id) {
            throw new AppError("error");

        }
        this._userRepo.findByIdAndUpdate({
            id: req.user._id as unknown as mongoose.Schema.Types.ObjectId,
            update: updateQuery,
            options: {}
        })

        return {

            statusCode: 200,
            message: "done",
            data: updateQuery
        }
    })

    follow = success_response(async (req: Request, res: Response, next: NextFunction) => {
        const user = req.user
        const { id } = req.query
        const other_user = await this._userRepo.findById({
            id: id as unknown as mongoose.Schema.Types.ObjectId,
        })
        if (!other_user) {
            throw new AppError("user doesnt exist")
        }
        if (other_user._id.equals(user?._id)) {
            throw new AppError("you cant follow yourself");

        }
        if (user?.following?.some((id) => id.equals(other_user._id))) {
            throw new AppError("user already followed")
        }
        user?.following?.push(other_user._id)
        other_user.followers?.push(user?._id!)
        user?.save()
        other_user.save()
        return {

            statusCode: 200,
            message: `you followed ${other_user.fName} ${other_user.lName} successfully`
        }
    })

    unFollow = success_response(async (req: Request, res: Response, next: NextFunction) => {
        const user = req.user
        const { id } = req.query
        let other_user = await this._userRepo.findById({
            id: id as unknown as mongoose.Schema.Types.ObjectId,
        })
        if (!other_user) {
            throw new AppError("user doesnt exist")
        }
        if (!user) {
            throw new AppError("user not found")
        }

        user.following = (user?.following?.filter((id) => {
            return !id.equals(other_user._id)
        }))!
        other_user.followers = (other_user?.followers?.filter((id) => {
            return !id.equals(user._id)
        }))!
        await user.save()
        await other_user.save()

        return {

            statusCode: 200,
            message: `you unfollowed ${other_user.fName} ${other_user.lName} successfully`
        }
    })

    searchUser = success_response(async (req: Request, res: Response, next: NextFunction) => {
        const { id } = req.params

        const user = await this._userRepo.findById({ id: id as unknown as mongoose.Schema.Types.ObjectId })
        if (user == undefined) {
            throw new AppError("user not found");
        }
        const userOpj = user?.toObject ? user.toObject() : { ...req.user }
        const { password, __v, isDeleted, isConfirmed, provider, phone, ...userData } = userOpj

        return { statusCode: 200, message: "user found", data: userData }
    })


    sendFriendRequest = success_response(async (req: Request, res: Response, next: NextFunction) => {
        const id = req.params.id
        const user = req.user
        console.log(id);

        if (user?._id.toString() == id) {
            throw new AppError("You can't add yourself", 400)
        }

        const friend = await this._userRepo.findByIdAndUpdate({
            id: id as unknown as mongoose.Schema.Types.ObjectId,
            update: {
                $addToSet: { pending: user?._id }
            }
        })
        if (!friend) {
            throw new AppError("friend not found")
        }
        return {
            message: "sent a friend request wait for your friend to accept",
            data:friend
        }
    })

    acceptFriendRequest = success_response(async (req: Request, res: Response, next: NextFunction) => {
        const id = Types.ObjectId.createFromHexString(req.params.id as string)
        const user = req.user
        let pendingFriends = req.user?.pending

        const hasRequest = pendingFriends?.some((friend) => {
            return friend._id.toString() == id.toString()
        })
        console.log(hasRequest,id);
        

        if (hasRequest==false || hasRequest==undefined) {
            throw new AppError("no friend request found", 404)
        }

        const friend = await this._userRepo.findByIdAndUpdate({
            id: id as unknown as mongoose.Schema.Types.ObjectId,
            update: {
                $addToSet: { friends: user?._id }
            }
        })


        if (!friend) {
            throw new AppError("friend not found")
        }

        user?.friends.push(id)
        if (user?.pending) {
            user.pending = user.pending.filter((friend) => {
                return friend._id.toString() != id.toString()
            })
        }

        await user?.save()

        return {
            message: "friend request accepted"
        }
    })



    //=============graphql===================

    getUser = (args: any) => {
        const { id } = args
        const user = users.find((user) => user.id == id)
        return user
    }

    createUser = (args: any) => {
        let user = users.find((user) => { return user.id == args.id })
        if (user) {
            throw new AppError("user already exits")
        }
        users.push(args)
        return args
    }
}

export default new userService()
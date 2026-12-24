"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userService = void 0;
const user_repository_js_1 = require("../../DB/repositories/user.repository.js");
const success_response_js_1 = require("../../common/utils/success.response.js");
const mongoose_1 = require("mongoose");
const globalErrorHandling_js_1 = require("../../common/utils/globalErrorHandling.js");
const user_fields_js_1 = require("./graphql/user.fields.js");
const chat_repository_js_1 = require("../../DB/repositories/chat.repository.js");
class userService {
    constructor() { }
    _userRepo = new user_repository_js_1.UserRepository();
    _chatRepo = new chat_repository_js_1.ChatRepository();
    getProfile = (0, success_response_js_1.success_response)(async (req, res, next) => {
        const user = await this._userRepo.findOne({
            filter: {
                _id: req.user?._id
            },
            options: {
                populate: [
                    { path: "friends" }
                ]
            }
        });
        const groups = await this._chatRepo.find({
            filter: {
                participants: { $in: [req.user._id] },
                group: { $exists: true }
            }
        });
        return {
            statusCode: 200,
            message: "user fetched successfully",
            data: { user: user, groups }
        };
    });
    updataProfile = (0, success_response_js_1.success_response)(async (req, res, next) => {
        const { fName, lName, gender, phone } = req.body;
        let updateQuery = {};
        if (fName !== undefined) {
            updateQuery.fName = fName;
        }
        if (lName !== undefined) {
            updateQuery.lName = lName;
        }
        if (gender !== undefined) {
            updateQuery.gender = gender;
        }
        if (phone !== undefined) {
            updateQuery.phone = phone;
        }
        if (!req.user?._id) {
            throw new globalErrorHandling_js_1.AppError("error");
        }
        this._userRepo.findByIdAndUpdate({
            id: req.user._id,
            update: updateQuery,
            options: {}
        });
        return {
            statusCode: 200,
            message: "done",
            data: updateQuery
        };
    });
    follow = (0, success_response_js_1.success_response)(async (req, res, next) => {
        const user = req.user;
        const { id } = req.query;
        const other_user = await this._userRepo.findById({
            id: id,
        });
        if (!other_user) {
            throw new globalErrorHandling_js_1.AppError("user doesnt exist");
        }
        if (other_user._id.equals(user?._id)) {
            throw new globalErrorHandling_js_1.AppError("you cant follow yourself");
        }
        if (user?.following?.some((id) => id.equals(other_user._id))) {
            throw new globalErrorHandling_js_1.AppError("user already followed");
        }
        user?.following?.push(other_user._id);
        other_user.followers?.push(user?._id);
        user?.save();
        other_user.save();
        return {
            statusCode: 200,
            message: `you followed ${other_user.fName} ${other_user.lName} successfully`
        };
    });
    unFollow = (0, success_response_js_1.success_response)(async (req, res, next) => {
        const user = req.user;
        const { id } = req.query;
        let other_user = await this._userRepo.findById({
            id: id,
        });
        if (!other_user) {
            throw new globalErrorHandling_js_1.AppError("user doesnt exist");
        }
        if (!user) {
            throw new globalErrorHandling_js_1.AppError("user not found");
        }
        user.following = (user?.following?.filter((id) => {
            return !id.equals(other_user._id);
        }));
        other_user.followers = (other_user?.followers?.filter((id) => {
            return !id.equals(user._id);
        }));
        await user.save();
        await other_user.save();
        return {
            statusCode: 200,
            message: `you unfollowed ${other_user.fName} ${other_user.lName} successfully`
        };
    });
    searchUser = (0, success_response_js_1.success_response)(async (req, res, next) => {
        const { id } = req.params;
        const user = await this._userRepo.findById({ id: id });
        if (user == undefined) {
            throw new globalErrorHandling_js_1.AppError("user not found");
        }
        const userOpj = user?.toObject ? user.toObject() : { ...req.user };
        const { password, __v, isDeleted, isConfirmed, provider, phone, ...userData } = userOpj;
        return { statusCode: 200, message: "user found", data: userData };
    });
    sendFriendRequest = (0, success_response_js_1.success_response)(async (req, res, next) => {
        const id = req.params.id;
        const user = req.user;
        console.log(id);
        if (user?._id.toString() == id) {
            throw new globalErrorHandling_js_1.AppError("You can't add yourself", 400);
        }
        const friend = await this._userRepo.findByIdAndUpdate({
            id: id,
            update: {
                $addToSet: { pending: user?._id }
            }
        });
        if (!friend) {
            throw new globalErrorHandling_js_1.AppError("friend not found");
        }
        return {
            message: "sent a friend request wait for your friend to accept",
            data: friend
        };
    });
    acceptFriendRequest = (0, success_response_js_1.success_response)(async (req, res, next) => {
        const id = mongoose_1.Types.ObjectId.createFromHexString(req.params.id);
        const user = req.user;
        let pendingFriends = req.user?.pending;
        const hasRequest = pendingFriends?.some((friend) => {
            return friend._id.toString() == id.toString();
        });
        console.log(hasRequest, id);
        if (hasRequest == false || hasRequest == undefined) {
            throw new globalErrorHandling_js_1.AppError("no friend request found", 404);
        }
        const friend = await this._userRepo.findByIdAndUpdate({
            id: id,
            update: {
                $addToSet: { friends: user?._id }
            }
        });
        if (!friend) {
            throw new globalErrorHandling_js_1.AppError("friend not found");
        }
        user?.friends.push(id);
        if (user?.pending) {
            user.pending = user.pending.filter((friend) => {
                return friend._id.toString() != id.toString();
            });
        }
        await user?.save();
        return {
            message: "friend request accepted"
        };
    });
    //=============graphql===================
    getUser = (args) => {
        const { id } = args;
        const user = user_fields_js_1.users.find((user) => user.id == id);
        return user;
    };
    createUser = (args) => {
        let user = user_fields_js_1.users.find((user) => { return user.id == args.id; });
        if (user) {
            throw new globalErrorHandling_js_1.AppError("user already exits");
        }
        user_fields_js_1.users.push(args);
        return args;
    };
}
exports.userService = userService;
exports.default = new userService();
//# sourceMappingURL=user.service.js.map
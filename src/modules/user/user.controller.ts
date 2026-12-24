import { Router } from "express";
import { validation } from "../../common/middleware/validatiov.js";
import { authentication } from "../../common/middleware/authentication.js";
import  US from "./user.service.js";
import { acceptUserSchema, addUserSchema, followSchema, getProfileSchema, searchUserSchema, unFollowSchema, updateProfileSchema } from "./user.validation.js";
import { chatRouter } from "../chat/chat..controller.js";



export const userRouter=Router()

userRouter.use("/:userId/chat",chatRouter)

userRouter.get("/profile",validation(getProfileSchema),authentication,US.getProfile)
userRouter.patch("/update_profile",validation(updateProfileSchema),authentication,US.updataProfile)
userRouter.put("/follow",validation(followSchema),authentication,US.follow)
userRouter.put("/unfollow",validation(unFollowSchema),authentication,US.unFollow)
userRouter.get("/search_user/:id",validation(searchUserSchema),US.searchUser)
userRouter.post("/addUser/:id",validation(addUserSchema),authentication,US.sendFriendRequest)
userRouter.post("/acceptUser/:id",validation(acceptUserSchema),authentication,US.acceptFriendRequest)








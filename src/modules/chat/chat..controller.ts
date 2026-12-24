import { Router } from "express";
import { validation } from "../../common/middleware/validatiov.js";
import { authentication } from "../../common/middleware/authentication.js";
import  CS from "./chat.service.js";
import { multer_cloud } from "../../common/middleware/multer.cloud.js";


export const chatRouter=Router({mergeParams:true})

chatRouter.get("/",authentication,CS.getChat)
chatRouter.get("/group/:groupId",authentication,CS.getChatGroup)

chatRouter.post("/createGroup",multer_cloud({}).single("attachment"),authentication,CS.createGroup)








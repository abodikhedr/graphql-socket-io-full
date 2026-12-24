import express, { type NextFunction, type Request, type Response } from "express"
import helmet from "helmet"
import cors from "cors"
import rateLimit from "express-rate-limit"
import { PORT } from "./config/config.service.js"
import { AppError, GlobalErrorHandler } from "./common/utils/globalErrorHandling.js"
import connectionDB from "./DB/connectionDB.js"
import { authRouter } from "./modules/auth/auth.controller.js"
import RedisService from "./DB/connection.redis.js"
import { userRouter } from "./modules/user/user.controller.js"
import { S3Service } from "./common/services/s3.service.js"
import { pipeline } from "stream/promises"
import { success_response } from "./common/utils/success.response.js"
import postRouter from "./modules/post/post.controller.js"
import commentRouter from "./modules/comment/comment.controller.js"
import { GraphQLEnumType, GraphQLInt, GraphQLList, GraphQLNonNull, GraphQLObjectType, GraphQLSchema, GraphQLString } from "graphql"
import { createHandler } from 'graphql-http/lib/use/express';
import { schema_gql } from "./modules/graphql/graphql.fields.js"
import { Server } from "socket.io"
import { fetch_and_decoded_user } from "./common/middleware/authentication.js"
import socketGateway from "./modules/gateway/socket.gateway.js"
import { chatRouter } from "./modules/chat/chat..controller.js"


const app = express()
const port = PORT
const limiter = rateLimit({
    windowMs: 60 * 5 * 1000,
    limit: 30,
    skipSuccessfulRequests: true,
    message: {
        success: false,
        message: "too many requests"
    }
})
const bootstrap = async () => {


    app.use(express.json(), helmet(), cors(), limiter)


    await connectionDB()
    await RedisService.redisConnection()
    app.get("/", (req: Request, res: Response, next: NextFunction) => {
        res.status(200).json({ message: "hello" })
    })



    app.use("/graphql", createHandler({ schema: schema_gql }))

    app.use("/auth", authRouter)
    app.use("/user", userRouter)
    app.use("/post", postRouter)
    app.use("/comment", commentRouter)
    app.use("/chat", chatRouter)


    app.get("/upload/signedUrl/*path", success_response(async (req: Request, res: Response, next: NextFunction) => {
        const { path } = req.params as { path: string[] }
        const key = path.join("/")

        const url = await new S3Service().getSignedUrl({ Key: key })
        console.log(url);

        return { data: url }
    }))

    app.get("/upload/*path", async (req: Request, res: Response, next: NextFunction) => {
        const { path } = req.params as { path: string[] }
        const key = path.join("/")

        const result = await new S3Service().getFile(key)
        const stream = result.Body as NodeJS.ReadableStream

        res.header("Content-type", result.ContentType)
        res.setHeader("Cross-Origin-Resource-Policy", "cross-origin")
        await pipeline(stream, res)

    })

    app.get("/upload", success_response(async (req: Request, res: Response, next: NextFunction) => {
        const { folderName } = req.query as { folderName: string }
        const { Contents } = await new S3Service().getFiles(folderName)
        const data = Contents?.map((file) => {
            return { key: file.Key }
        })
        return ({ data })
    }))

    app.get("/delete", success_response(async (req: Request, res: Response, next: NextFunction) => {
        const key = req.query.key as string
        const data = await new S3Service().deleteFile(key)
        return ({ data })
    }))

    app.get("/deleteFolder", success_response(async (req: Request, res: Response, next: NextFunction) => {
        const folderName = req.query.folderName as string
        const data = await new S3Service().deleteFolder(folderName)
        return ({ data })
    }))

    app.use("{/*demo}", (req: Request, res: Response, next: NextFunction) => {
        throw new AppError(`url:${req.originalUrl} with method:${req.method} not found`, 404);
    })
    app.use(GlobalErrorHandler);
    const httpServer = app.listen(port, () => {
        console.log(`app working on port:${port}`);

    })

    await socketGateway.init(httpServer)
    
}


export default bootstrap
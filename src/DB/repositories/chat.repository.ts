import { Model } from "mongoose"
import { DBRepository } from "./db.repository.js"
import chatModel, { Ichat } from "../models/chat.model.js"


export class ChatRepository extends DBRepository<Ichat> {
    constructor(public readonly model: Model<Ichat> = chatModel) {
        super(model)
    }
}
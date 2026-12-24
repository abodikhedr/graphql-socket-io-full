import { Model } from "mongoose";
import { DBRepository } from "./db.repository.js";
import { Ichat } from "../models/chat.model.js";
export declare class ChatRepository extends DBRepository<Ichat> {
    readonly model: Model<Ichat>;
    constructor(model?: Model<Ichat>);
}
//# sourceMappingURL=chat.repository.d.ts.map
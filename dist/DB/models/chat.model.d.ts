import mongoose, { Types } from "mongoose";
export interface IMessage {
    createdBy: Types.ObjectId;
    content: string;
}
export interface Ichat {
    messages: IMessage[];
    createdBy: Types.ObjectId;
    participants: Types.ObjectId[];
    group?: string;
    groupImage?: string;
    roomId?: string;
}
declare const chatModel: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<Ichat, {}, {}, {}, mongoose.Document<unknown, {}, Ichat, {}, mongoose.DefaultSchemaOptions> & Ichat & {
    _id: Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, Ichat & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
export default chatModel;
//# sourceMappingURL=chat.model.d.ts.map
import mongoose, {  Types } from "mongoose"

export interface IMessage{
    createdBy:Types.ObjectId,
    content:string
}
export interface Ichat {
    //ovo
    messages:IMessage[],
    createdBy:Types.ObjectId,
    participants:Types.ObjectId[]

    //ovm
    group?:string,
    groupImage?:string,
    roomId?:string 
}
const messageSchema = new mongoose.Schema<IMessage>({
    content:{type:String,required:true},
    createdBy:{type:Types.ObjectId,ref:"User",required:true}
}, {
    timestamps: true,
    strictQuery: true
}
)
const chatSchema = new mongoose.Schema<Ichat>({
    messages:[messageSchema],
    createdBy:{type:Types.ObjectId,ref:"User",required:true},
    participants:[{type:Types.ObjectId,ref:"User",required:true}],
    group:String,
    groupImage:String,
    roomId:String
}, {
    timestamps: true,
    strictQuery: true
}
)

const chatModel = mongoose.models.Chat || mongoose.model<Ichat>("Chat", chatSchema)


export default chatModel
import { AppError } from "../../../common/utils/globalErrorHandling.js"
import userService from "../user.service.js"
import { CreateUserArgs, getUserArgs } from "./user.args.js"
import { userType } from "./user.type.js"

export const users = [
    { id: 1, name: "ahmed", age: 23, gender: "male" },
    { id: 2, name: "abodi", age: 20, gender: "male" },
    { id: 3, name: "medo", age: 45, gender: "male" },

]


class UserFields {
    constructor() { }


    query = () => {
        return {
            getUser: {
                type: userType,
                args: getUserArgs,
                description: "this is a method to get used",
                resolve(parent: any, args: any) {
                    return userService.getUser(args)
                }
            },
        }
    }

    mutation = () => {
        return {
            createUser: {
                type: userType,
                args: CreateUserArgs,
                resolve: (parent: any, args: any) => {
                    return userService.createUser(args)
                }
            }
        }


    }
}


export default new UserFields
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.users = void 0;
const user_service_js_1 = __importDefault(require("../user.service.js"));
const user_args_js_1 = require("./user.args.js");
const user_type_js_1 = require("./user.type.js");
exports.users = [
    { id: 1, name: "ahmed", age: 23, gender: "male" },
    { id: 2, name: "abodi", age: 20, gender: "male" },
    { id: 3, name: "medo", age: 45, gender: "male" },
];
class UserFields {
    constructor() { }
    query = () => {
        return {
            getUser: {
                type: user_type_js_1.userType,
                args: user_args_js_1.getUserArgs,
                description: "this is a method to get used",
                resolve(parent, args) {
                    return user_service_js_1.default.getUser(args);
                }
            },
        };
    };
    mutation = () => {
        return {
            createUser: {
                type: user_type_js_1.userType,
                args: user_args_js_1.CreateUserArgs,
                resolve: (parent, args) => {
                    return user_service_js_1.default.createUser(args);
                }
            }
        };
    };
}
exports.default = new UserFields;
//# sourceMappingURL=user.fields.js.map
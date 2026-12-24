"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserArgs = exports.CreateUserArgs = void 0;
const graphql_1 = require("graphql");
exports.CreateUserArgs = {
    id: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLInt) },
    age: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLInt) },
    name: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLString) },
    gender: {
        type: new graphql_1.GraphQLNonNull(new graphql_1.GraphQLEnumType({
            name: "gender",
            values: {
                male: { value: "male" },
                female: { value: "female" }
            }
        }))
    },
};
exports.getUserArgs = {
    id: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLInt) }
};
//# sourceMappingURL=user.args.js.map
import { GraphQLObjectType, GraphQLSchema } from "graphql"
import { CreateUserArgs, getUserArgs } from "../user/graphql/user.args.js"
import userFields from "../user/graphql/user.fields.js"




export const schema_gql= new GraphQLSchema({
        query: new GraphQLObjectType({
            name: "query",
            description: "awawa",
            fields: {
                ...userFields.query()
            }
        }),
        mutation: new GraphQLObjectType({
            name: "mutation",
            fields: {
                ...userFields.mutation()
            }
        })
    }) 
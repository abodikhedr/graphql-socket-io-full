import { GraphQLEnumType, GraphQLInt, GraphQLNonNull, GraphQLString } from "graphql"




export const CreateUserArgs = {
    id: { type: new GraphQLNonNull(GraphQLInt) },
    age: { type: new GraphQLNonNull(GraphQLInt) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    gender: {
        type: new GraphQLNonNull(new GraphQLEnumType({
            name: "gender",
            values: {
                male: { value: "male" },
                female: { value: "female" }
            }
        }))
    },
}



export const getUserArgs= {
                        id: { type: new GraphQLNonNull(GraphQLInt) }
                    }
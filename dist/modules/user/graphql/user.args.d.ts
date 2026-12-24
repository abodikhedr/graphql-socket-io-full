import { GraphQLEnumType, GraphQLNonNull } from "graphql";
export declare const CreateUserArgs: {
    id: {
        type: GraphQLNonNull<import("graphql").GraphQLScalarType<number, number>>;
    };
    age: {
        type: GraphQLNonNull<import("graphql").GraphQLScalarType<number, number>>;
    };
    name: {
        type: GraphQLNonNull<import("graphql").GraphQLScalarType<string, string>>;
    };
    gender: {
        type: GraphQLNonNull<GraphQLEnumType>;
    };
};
export declare const getUserArgs: {
    id: {
        type: GraphQLNonNull<import("graphql").GraphQLScalarType<number, number>>;
    };
};
//# sourceMappingURL=user.args.d.ts.map
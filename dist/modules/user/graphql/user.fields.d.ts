export declare const users: {
    id: number;
    name: string;
    age: number;
    gender: string;
}[];
declare class UserFields {
    constructor();
    query: () => {
        getUser: {
            type: import("graphql").GraphQLObjectType<any, any, any>;
            args: {
                id: {
                    type: import("graphql").GraphQLNonNull<import("graphql").GraphQLScalarType<number, number>>;
                };
            };
            description: string;
            resolve(parent: any, args: any): {
                id: number;
                name: string;
                age: number;
                gender: string;
            } | undefined;
        };
    };
    mutation: () => {
        createUser: {
            type: import("graphql").GraphQLObjectType<any, any, any>;
            args: {
                id: {
                    type: import("graphql").GraphQLNonNull<import("graphql").GraphQLScalarType<number, number>>;
                };
                age: {
                    type: import("graphql").GraphQLNonNull<import("graphql").GraphQLScalarType<number, number>>;
                };
                name: {
                    type: import("graphql").GraphQLNonNull<import("graphql").GraphQLScalarType<string, string>>;
                };
                gender: {
                    type: import("graphql").GraphQLNonNull<import("graphql").GraphQLEnumType>;
                };
            };
            resolve: (parent: any, args: any) => any;
        };
    };
}
declare const _default: UserFields;
export default _default;
//# sourceMappingURL=user.fields.d.ts.map
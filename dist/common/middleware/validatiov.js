"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validation_gql = exports.validation = void 0;
const globalErrorHandling_js_1 = require("../utils/globalErrorHandling.js");
const graphql_1 = require("graphql");
const validation = (schema) => {
    return async (req, res, next) => {
        const resultError = [];
        for (const key of Object.keys(schema)) {
            if (req.file) {
                req.body.attachment = req.file;
            }
            if (req.files) {
                req.body.attachments = req.files;
            }
            if (!schema[key])
                continue;
            const result = schema[key].safeParse(req[key]);
            if (!result.success) {
                resultError.push(result.error.message);
            }
        }
        if (resultError.length > 0) {
            throw new globalErrorHandling_js_1.AppError(JSON.parse(resultError.join(", ")), 400);
        }
        next();
    };
};
exports.validation = validation;
const validation_gql = (schema, data) => {
    const result = schema.safeParse(data);
    if (result.error) {
        throw new graphql_1.GraphQLError("validation error", {
            extensions: {
                message: JSON.parse(result.error.message)
            }
        });
    }
    return true;
};
exports.validation_gql = validation_gql;
//# sourceMappingURL=validatiov.js.map
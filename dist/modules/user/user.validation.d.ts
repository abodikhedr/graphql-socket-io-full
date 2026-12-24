import z from "zod";
import { genderEnum } from "../../common/enum/user.enum.js";
export declare const getProfileSchema: {
    headers: z.ZodObject<{
        authorization: z.ZodString;
    }, z.core.$loose>;
};
export declare const updateProfileSchema: {
    headers: z.ZodObject<{
        authorization: z.ZodString;
    }, z.core.$loose>;
    body: z.ZodObject<{
        fName: z.ZodOptional<z.ZodString>;
        lName: z.ZodOptional<z.ZodString>;
        gender: z.ZodOptional<z.ZodEnum<{
            [genderEnum.female]: genderEnum.female;
            [genderEnum.male]: genderEnum.male;
        }>>;
        phone: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
};
export declare const followSchema: {
    headers: z.ZodObject<{
        authorization: z.ZodString;
    }, z.core.$loose>;
    query: z.ZodObject<{
        id: z.ZodString;
    }, z.core.$strict>;
};
export declare const unFollowSchema: {
    headers: z.ZodObject<{
        authorization: z.ZodString;
    }, z.core.$loose>;
    query: z.ZodObject<{
        id: z.ZodString;
    }, z.core.$strict>;
};
export declare const searchUserSchema: {
    params: z.ZodObject<{
        id: z.ZodString;
    }, z.core.$strict>;
};
export declare const addUserSchema: {
    params: z.ZodObject<{
        id: z.ZodString;
    }, z.core.$strict>;
};
export declare const acceptUserSchema: {
    params: z.ZodObject<{
        id: z.ZodString;
    }, z.core.$strict>;
};
//# sourceMappingURL=user.validation.d.ts.map
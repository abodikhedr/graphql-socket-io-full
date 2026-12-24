import * as z from "zod";
import { genderEnum } from "../../common/enum/user.enum.js";
export declare const signUpSchema: {
    body: z.ZodObject<{
        fName: z.ZodString;
        lName: z.ZodString;
        email: z.ZodEmail;
        password: z.ZodString;
        cPassword: z.ZodString;
        gender: z.ZodEnum<{
            [genderEnum.female]: genderEnum.female;
            [genderEnum.male]: genderEnum.male;
        }>;
        phone: z.ZodString;
        attachment: z.ZodOptional<z.ZodObject<{
            fieldname: z.ZodString;
            originalname: z.ZodString;
            encoding: z.ZodString;
            mimetype: z.ZodString;
            destination: z.ZodOptional<z.ZodString>;
            filename: z.ZodOptional<z.ZodString>;
            path: z.ZodOptional<z.ZodString>;
            buffer: z.ZodOptional<z.ZodInstanceOf<Buffer<ArrayBufferLike>>>;
            size: z.ZodNumber;
        }, z.core.$strict>>;
    }, z.core.$strict>;
};
export declare const signInSchema: {
    body: z.ZodObject<{
        email: z.ZodEmail;
        password: z.ZodString;
    }, z.core.$strict>;
};
export declare const resendOtpSchema: {
    body: z.ZodObject<{
        email: z.ZodEmail;
    }, z.core.$strict>;
};
export declare const forgetPasswordSchema: {
    body: z.ZodObject<{
        email: z.ZodEmail;
    }, z.core.$strict>;
};
export declare const confirmPasswordOtpSchema: {
    body: z.ZodObject<{
        email: z.ZodEmail;
        otp: z.ZodString;
        newpass: z.ZodString;
    }, z.core.$strict>;
};
export declare const refreshTokenSchema: {
    headers: z.ZodObject<{
        authorization: z.ZodString;
    }, z.core.$loose>;
};
export declare const confirmOtpSchema: {
    body: z.ZodObject<{
        email: z.ZodEmail;
        otp: z.ZodString;
    }, z.core.$strip>;
};
//# sourceMappingURL=auth.validation.d.ts.map
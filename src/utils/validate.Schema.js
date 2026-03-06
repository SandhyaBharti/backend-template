import { sendResponse } from "./response";

export const validate = (schema) => {
    return (req, res, next) => {
        const result = schema.safeParse(req.body);
        if(!result.success) {
            return sendResponse(res, { message: result.error.message });
            return res.status(400).json(result.error.errors);
        }
        next();
    }
}

/*
const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6)
})

validate(loginSchema)
*/
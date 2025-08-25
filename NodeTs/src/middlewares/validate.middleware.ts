import { ZodSchema } from "zod";

const validate = (schema:ZodSchema) => async (req:any,res:any,next:any)=>{
    try {
        const parseBody = await schema.parseAsync(req.body);
        req.body = parseBody;
        next();
    } catch (error: any) {
        console.log(error)
        const message = error.errors[0].message
        res.status(400).json({
        message: message
       }) 
    }
}

export default validate;
import { expressjwt } from "express-jwt";

export const requireAuth = expressjwt({
    secret: ()=>process.env.JWT_SECRET,
    algorithm: ['HS256'],
});

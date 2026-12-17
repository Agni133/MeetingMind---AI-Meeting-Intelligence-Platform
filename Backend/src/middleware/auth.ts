import { getAuth } from "@clerk/express";
import type { NextFunction, Request, Response } from "express";

export interface AuthContext {
    userId: string;
    sessionId: string;
}

//  NOW delare goballly 

declare global {

    namespace Express {
        interface Request {
            authContext?: AuthContext

        }

    }

}


//  accessing clerk middleware here 
export const requireClerkAuth = (req: Request, res: Response, next: NextFunction): void => {
    try {
        const auth = getAuth(req);

        if (!auth.userId || !auth.sessionId) {
            res.status(401).json({
                success: false, error: {
                    code: "unauthorized",
                    message: "Authentication required. Please provide a valid session tokken"

                },
            });
            return;
        }

        req.authContext = {
            userId: auth.userId,
            sessionId: auth.sessionId
        }
        next();
    }
    catch (error: unknown) {
        next(error);
    }
};

export const getAuthContext = (req: Request): AuthContext => {

    if (!req.authContext) {
        throw new Error("Authcontext is missing on request ,ensure requireclerkauth middleware is mounted");
    }

    return req.authContext;
}
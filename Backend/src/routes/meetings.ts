import { Router } from "express";
import type { Request, Response, NextFunction } from "express";
import { prisma } from "../prisma.js";
import { requireClerkAuth, getAuthContext } from "../middleware/auth.js";

const router = Router();

// for protected route used in clerk 
router.use(requireClerkAuth);

router.get("/", async (req: Request, res: Response, next: NextFunction) => {

    try {

        const { userId } = getAuthContext(req);





    } catch (error) {

        next(error);

    }

});

export default router;
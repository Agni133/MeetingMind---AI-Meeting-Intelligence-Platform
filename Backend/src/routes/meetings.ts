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

    const meeting = await prisma.meeting.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      include: {
        insight: true,
        _count: {
          select: { actionItems: true, transcriptSegments: true },

        },

      },

    });
    // 
    res.status(200).json({
      success: true,
      data: meeting
    });

  } catch (error) {

    next(error);

  }

});

export default router;
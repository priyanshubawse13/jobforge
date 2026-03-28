import { Router, Response } from "express";
import Application from "../models/Application";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();

router.get("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId;
    const [totalApps, statusCounts, recentApps, weeklyApps] = await Promise.all([
      Application.countDocuments({ userId }),
      Application.aggregate([{ $match: { userId: userId as any } }, { $group: { _id: "$status", count: { $sum: 1 } } }]),
      Application.find({ userId }).populate("jobId", "title company location").sort({ createdAt: -1 }).limit(10).lean(),
      Application.aggregate([
        { $match: { userId: userId as any } },
        { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } }, count: { $sum: 1 } } },
        { $sort: { _id: -1 } },
        { $limit: 30 },
      ]),
    ]);

    const pipeline: Record<string, number> = { saved: 0, applied: 0, screening: 0, interview: 0, offer: 0, rejected: 0, withdrawn: 0 };
    statusCounts.forEach((s: any) => { pipeline[s._id] = s.count; });
    const active = pipeline.applied + pipeline.screening + pipeline.interview;
    const responseRate = totalApps > 0 ? ((active + pipeline.offer) / totalApps) * 100 : 0;

    res.json({ totalApplications: totalApps, pipeline, responseRate: Math.round(responseRate * 10) / 10, recentApplications: recentApps, weeklyActivity: weeklyApps });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch analytics" });
  }
});

export default router;

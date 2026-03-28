import { Router, Response } from "express";
import Job from "../models/Job";
import Application from "../models/Application";
import User from "../models/User";
import axios from "axios";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();

router.post("/run", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    if (!user) return res.status(404).json({ error: "User not found" });

    const threshold = user.preferences?.autoApplyThreshold || 70;
    const jobs = await Job.find({ isActive: true, sponsorship: user.preferences?.sponsorship ? true : { $in: [true, false] } }).lean();

    // Get match scores
    const engineUrl = process.env.MATCHING_ENGINE_URL || "http://localhost:8000";
    let scores: Record<string, number> = {};
    try {
      const resp = await axios.post(`${engineUrl}/batch-match`, {
        profile: { skills: user.skills, experience: user.experience, education: user.education },
        jobs: jobs.map(j => ({ id: j._id, title: j.title, description: j.description, requirements: j.requirements, techStack: j.techStack })),
      });
      scores = resp.data.scores || {};
    } catch { return res.status(500).json({ error: "Matching engine unavailable" }); }

    // Filter jobs above threshold that user hasn't already applied to
    const existingApps = await Application.find({ userId: req.userId }).select("jobId");
    const appliedJobIds = new Set(existingApps.map(a => a.jobId.toString()));

    const qualifyingJobs = jobs.filter(j => {
      const score = scores[j._id.toString()] || 0;
      return score >= threshold && !appliedJobIds.has(j._id.toString());
    });

    // Create applications
    const applications = [];
    for (const job of qualifyingJobs) {
      const app = new Application({
        userId: req.userId,
        jobId: job._id,
        status: "applied",
        matchScore: scores[job._id.toString()] || 0,
        autoApplied: true,
        notes: `Auto-applied (${scores[job._id.toString()]}% match)`,
      });
      await app.save();
      applications.push(app);
    }

    res.json({
      message: `Auto-applied to ${applications.length} jobs (threshold: ${threshold}%)`,
      applied: applications.length,
      threshold,
      totalScanned: jobs.length,
    });
  } catch (error) {
    res.status(500).json({ error: "Auto-apply failed" });
  }
});

router.get("/preview", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    if (!user) return res.status(404).json({ error: "User not found" });

    const threshold = user.preferences?.autoApplyThreshold || 70;
    const jobs = await Job.find({ isActive: true, sponsorship: user.preferences?.sponsorship ? true : { $in: [true, false] } }).lean();

    const engineUrl = process.env.MATCHING_ENGINE_URL || "http://localhost:8000";
    let scores: Record<string, number> = {};
    try {
      const resp = await axios.post(`${engineUrl}/batch-match`, {
        profile: { skills: user.skills, experience: user.experience, education: user.education },
        jobs: jobs.map(j => ({ id: j._id, title: j.title, description: j.description, requirements: j.requirements, techStack: j.techStack })),
      });
      scores = resp.data.scores || {};
    } catch { return res.status(500).json({ error: "Matching engine unavailable" }); }

    const existingApps = await Application.find({ userId: req.userId }).select("jobId");
    const appliedJobIds = new Set(existingApps.map(a => a.jobId.toString()));

    const preview = jobs.filter(j => {
      const score = scores[j._id.toString()] || 0;
      return score >= threshold && !appliedJobIds.has(j._id.toString());
    }).map(j => ({ ...j, matchScore: scores[j._id.toString()] || 0 }));

    res.json({ jobs: preview, threshold, totalScanned: jobs.length });
  } catch (error) {
    res.status(500).json({ error: "Preview failed" });
  }
});

export default router;

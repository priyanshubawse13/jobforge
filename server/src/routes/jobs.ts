import { Router, Response } from "express";
import Job from "../models/Job";
import { authenticate, AuthRequest } from "../middleware/auth";
import User from "../models/User";
import axios from "axios";

const router = Router();

router.get("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { page = "1", limit = "20", search, location, remote, sponsorship, experience, tech, minSalary, maxSalary, sort = "newest" } = req.query;
    const filter: any = { isActive: true };
    if (search) filter.$text = { $search: search as string };
    if (location) filter.location = { $regex: location as string, $options: "i" };
    if (remote === "true") filter.remote = true;
    if (sponsorship === "true") filter.sponsorship = true;
    if (experience) filter.experienceLevel = experience;
    if (tech) {
      const arr = (tech as string).split(",").map(t => t.trim().toLowerCase());
      filter.techStack = { $in: arr };
    }
    if (minSalary) filter["salary.min"] = { $gte: parseInt(minSalary as string) };

    const sortMap: any = { newest: { postedAt: -1 }, salary: { "salary.max": -1 }, company: { company: 1 } };
    const sortObj = sortMap[sort as string] || { postedAt: -1 };

    const pageNum = parseInt(page as string);
    const limitNum = Math.min(parseInt(limit as string), 50);
    const total = await Job.countDocuments(filter);
    const jobs = await Job.find(filter).sort(sortObj).skip((pageNum - 1) * limitNum).limit(limitNum).lean();

    // Get match scores from Python engine
    const user = await User.findById(req.userId).select("skills experience education");
    let jobsWithScores = jobs;
    if (user) {
      try {
        const engineUrl = process.env.MATCHING_ENGINE_URL || "http://localhost:8000";
        const resp = await axios.post(`${engineUrl}/batch-match`, {
          profile: { skills: user.skills, experience: user.experience, education: user.education },
          jobs: jobs.map(j => ({ id: j._id, title: j.title, description: j.description, requirements: j.requirements, techStack: j.techStack })),
        });
        const scores = resp.data.scores || {};
        jobsWithScores = jobs.map(j => ({ ...j, matchScore: scores[j._id.toString()] || 0 }));
      } catch {}
    }

    res.json({ jobs: jobsWithScores, pagination: { page: pageNum, limit: limitNum, total, pages: Math.ceil(total / limitNum) } });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch jobs" });
  }
});

router.get("/:id", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ error: "Job not found" });
    res.json(job);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch job" });
  }
});

export default router;

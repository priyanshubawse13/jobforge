import { Router, Response } from "express";
import axios from "axios";
import User from "../models/User";
import Job from "../models/Job";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();

router.post("/tailor", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { jobId } = req.body;
    const user = await User.findById(req.userId).select("-password");
    const job = await Job.findById(jobId);
    if (!user || !job) return res.status(404).json({ error: "User or job not found" });

    const engineUrl = process.env.MATCHING_ENGINE_URL || "http://localhost:8000";
    const resp = await axios.post(`${engineUrl}/tailor`, {
      profile: { name: user.name, email: user.email, phone: user.phone, skills: user.skills, experience: user.experience, education: user.education, projects: user.resumeSections?.projects, summary: user.resumeSections?.summary },
      job: { title: job.title, company: job.company, description: job.description, requirements: job.requirements, techStack: job.techStack },
    });
    res.json(resp.data);
  } catch (error) {
    res.status(500).json({ error: "Failed to tailor resume" });
  }
});

router.post("/generate-pdf", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    if (!user) return res.status(404).json({ error: "User not found" });
    const engineUrl = process.env.MATCHING_ENGINE_URL || "http://localhost:8000";
    const resp = await axios.post(`${engineUrl}/generate-pdf`, {
      profile: { name: user.name, email: user.email, phone: user.phone, skills: user.skills, experience: user.experience, education: user.education, projects: user.resumeSections?.projects, summary: user.resumeSections?.summary },
      jobContext: req.body.jobContext || null,
    }, { responseType: "arraybuffer" });
    res.set({ "Content-Type": "application/pdf", "Content-Disposition": "attachment; filename=resume.pdf" });
    res.send(Buffer.from(resp.data));
  } catch (error) {
    res.status(500).json({ error: "Failed to generate PDF" });
  }
});

export default router;

import { Router, Response } from "express";
import Application from "../models/Application";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();

router.get("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { status } = req.query;
    const filter: any = { userId: req.userId };
    if (status) filter.status = status;
    const apps = await Application.find(filter).populate("jobId").sort({ updatedAt: -1 });
    res.json(apps);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch applications" });
  }
});

router.post("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { jobId, notes, status = "saved" } = req.body;
    const existing = await Application.findOne({ userId: req.userId, jobId });
    if (existing) return res.status(400).json({ error: "Already tracked" });
    const app = new Application({ userId: req.userId, jobId, notes: notes || "", status });
    await app.save();
    const populated = await app.populate("jobId");
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ error: "Failed to create application" });
  }
});

router.put("/:id", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { status, notes, interviewDate, followUpDate } = req.body;
    const updates: any = {};
    if (status) updates.status = status;
    if (notes !== undefined) updates.notes = notes;
    if (interviewDate) updates.interviewDate = interviewDate;
    if (followUpDate) updates.followUpDate = followUpDate;
    const app = await Application.findOneAndUpdate({ _id: req.params.id, userId: req.userId }, updates, { new: true }).populate("jobId");
    if (!app) return res.status(404).json({ error: "Application not found" });
    res.json(app);
  } catch (error) {
    res.status(500).json({ error: "Failed to update application" });
  }
});

router.delete("/:id", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const app = await Application.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!app) return res.status(404).json({ error: "Application not found" });
    res.json({ message: "Deleted" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete application" });
  }
});

export default router;

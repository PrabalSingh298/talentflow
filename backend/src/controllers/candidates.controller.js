import Candidate from "../models/Candidate.js";
import Job from "../models/Job.js";

function toClientCandidate(candidateDoc) {
  if (!candidateDoc) return null;

  return {
    id: String(candidateDoc._id),
    name: candidateDoc.fullName,
    email: candidateDoc.email,
    stage: candidateDoc.currentStage,
    jobId: candidateDoc.job ? String(candidateDoc.job) : null,
    timeline: (candidateDoc.timeline || []).map((event) => ({
      stage: event.stage,
      timestamp: event.changedAt,
    })),
    createdAt: candidateDoc.createdAt,
    updatedAt: candidateDoc.updatedAt,
  };
}

export async function listCandidates(req, res) {
  const { search = "", stage = "" } = req.query;

  const query = {};
  if (search) {
    query.$or = [
      { fullName: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
    ];
  }
  if (stage) {
    query.currentStage = stage;
  }

  const candidates = await Candidate.find(query).sort({ createdAt: -1 }).lean();
  res.status(200).json(candidates.map(toClientCandidate));
}

export async function createCandidate(req, res) {
  const payload = req.body || {};
  const initialStage = payload.stage || "applied";

  let resolvedJobId = null;
  if (payload.jobId) {
    const jobExists = await Job.findById(payload.jobId).lean();
    if (jobExists) {
      resolvedJobId = payload.jobId;
    }
  }

  const candidate = await Candidate.create({
    fullName: payload.name,
    email: payload.email,
    currentStage: initialStage,
    job: resolvedJobId,
    timeline: [{ stage: initialStage, changedAt: new Date() }],
  });

  res.status(201).json(toClientCandidate(candidate.toObject()));
}

export async function getCandidateById(req, res) {
  const candidate = await Candidate.findById(req.params.id).lean();
  if (!candidate) {
    return res.status(404).json({ message: "Candidate not found" });
  }
  return res.status(200).json(toClientCandidate(candidate));
}

export async function getCandidateTimeline(req, res) {
  const candidate = await Candidate.findById(req.params.id).lean();
  if (!candidate) {
    return res.status(404).json({ message: "Candidate not found" });
  }
  return res.status(200).json(
    (candidate.timeline || []).map((event) => ({
      stage: event.stage,
      timestamp: event.changedAt,
    }))
  );
}

export async function updateCandidateStage(req, res) {
  const candidate = await Candidate.findById(req.params.id);
  if (!candidate) {
    return res.status(404).json({ message: "Candidate not found" });
  }

  const nextStage = req.body.stage;
  if (!nextStage) {
    return res.status(400).json({ message: "Stage is required" });
  }

  candidate.currentStage = nextStage;
  candidate.timeline.push({ stage: nextStage, changedAt: new Date() });
  await candidate.save();

  return res.status(200).json(toClientCandidate(candidate.toObject()));
}

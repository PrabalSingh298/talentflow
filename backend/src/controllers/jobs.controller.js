import Job from "../models/Job.js";

function toClientJob(jobDoc) {
  if (!jobDoc) return null;

  return {
    id: String(jobDoc._id),
    title: jobDoc.title,
    slug: jobDoc.slug,
    description: jobDoc.description,
    status: jobDoc.status,
    tags: jobDoc.tags || [],
    order: jobDoc.order ?? 0,
    createdAt: jobDoc.createdAt,
    updatedAt: jobDoc.updatedAt,
  };
}

export async function listJobs(req, res) {
  const {
    search = "",
    status = "",
    sort = "",
    page = "1",
    pageSize = "10",
  } = req.query;

  const parsedPage = Math.max(parseInt(page, 10) || 1, 1);
  const parsedPageSize = Math.max(parseInt(pageSize, 10) || 10, 1);

  const query = {};
  if (search) {
    query.title = { $regex: search, $options: "i" };
  }
  if (status) {
    query.status = status;
  }

  const sortQuery = {};
  if (sort === "title") {
    sortQuery.title = 1;
  } else {
    sortQuery.order = 1;
    sortQuery.createdAt = -1;
  }

  const totalCount = await Job.countDocuments(query);
  const jobs = await Job.find(query)
    .sort(sortQuery)
    .skip((parsedPage - 1) * parsedPageSize)
    .limit(parsedPageSize)
    .lean();

  res.status(200).json({
    data: jobs.map(toClientJob),
    totalCount,
    page: parsedPage,
    pageSize: parsedPageSize,
  });
}

export async function createJob(req, res) {
  const payload = req.body || {};
  const hasOrder = Number.isFinite(payload.order);

  let order = payload.order;
  if (!hasOrder) {
    const count = await Job.countDocuments();
    order = count + 1;
  }

  const job = await Job.create({
    title: payload.title,
    slug: payload.slug,
    description: payload.description,
    status: payload.status || "active",
    tags: Array.isArray(payload.tags) ? payload.tags : [],
    order,
  });

  res.status(201).json(toClientJob(job.toObject()));
}

export async function getJobById(req, res) {
  const job = await Job.findById(req.params.id).lean();
  if (!job) {
    return res.status(404).json({ message: "Job not found" });
  }
  return res.status(200).json(toClientJob(job));
}

export async function updateJob(req, res) {
  const updated = await Job.findByIdAndUpdate(
    req.params.id,
    {
      title: req.body.title,
      slug: req.body.slug,
      description: req.body.description,
      status: req.body.status,
      tags: Array.isArray(req.body.tags) ? req.body.tags : [],
      ...(Number.isFinite(req.body.order) ? { order: req.body.order } : {}),
    },
    { new: true, runValidators: true }
  ).lean();

  if (!updated) {
    return res.status(404).json({ message: "Job not found" });
  }

  return res.status(200).json(toClientJob(updated));
}

export async function deleteJob(req, res) {
  const deleted = await Job.findByIdAndDelete(req.params.id).lean();
  if (!deleted) {
    return res.status(404).json({ message: "Job not found" });
  }
  return res.status(200).json({ success: true });
}

export async function reorderJob(req, res) {
  const { fromOrder, toOrder } = req.body;
  const jobId = req.params.id;

  const movedJob = await Job.findById(jobId).lean();
  if (!movedJob) {
    return res.status(404).json({ message: "Job not found" });
  }

  if (!Number.isFinite(fromOrder) || !Number.isFinite(toOrder)) {
    return res.status(400).json({ message: "Invalid reorder payload" });
  }

  if (fromOrder < toOrder) {
    await Job.updateMany(
      { order: { $gt: fromOrder, $lte: toOrder } },
      { $inc: { order: -1 } }
    );
  } else if (fromOrder > toOrder) {
    await Job.updateMany(
      { order: { $lt: fromOrder, $gte: toOrder } },
      { $inc: { order: 1 } }
    );
  } else {
    const jobs = await Job.find().sort({ order: 1, createdAt: 1 }).lean();
    return res.status(200).json(jobs.map(toClientJob));
  }

  await Job.findByIdAndUpdate(jobId, { order: toOrder });

  const jobs = await Job.find().sort({ order: 1, createdAt: 1 }).lean();
  return res.status(200).json(jobs.map(toClientJob));
}

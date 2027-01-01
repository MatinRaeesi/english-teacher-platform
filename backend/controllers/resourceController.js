const Resource = require("../models/Resource");
const { translateText } = require("../services/translateService");
const { convertToWebp } = require("../utils/imageHelper");
const fs = require("fs");
const path = require("path");

const generateSlug = (text) => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
};

const getUniqueSlug = async (baseSlug) => {
  let slug = baseSlug || "resource";
  let counter = 1;
  while (await Resource.findOne({ slug })) {
    slug = `${baseSlug}-${counter}`;
    counter++;
  }
  return slug;
};

// GET /api/resources

const getResources = async (req, res) => {
  try {
    const resources = await Resource.find()
      .select(
        "title titleEn slug image shortDescription shortDescriptionEn createdBy createdAt audioFiles"
      )
      .sort({ createdAt: -1 });

    return res.json(resources);
  } catch (error) {
    console.error("Get resources error:", error);

    return res.status(500).json({
      message: "دریافت منابع ناموفق بود",
    });
  }
};


// GET /api/resources/:slug
const getResourceBySlug = async (req, res) => {
  const resource = await Resource.findOne({ slug: req.params.slug }).populate(
    "createdBy",
    "fullName avatarUrl"
  );
  if (!resource) {
    return res.status(404).json({ message: "منبع مورد نظر پیدا نشد" });
  }
  res.json(resource);
};

// POST /api/resources
const createResource = async (req, res) => {
  try {
    const { title, shortDescription, bookDescription, teachingMethod } = req.body;

    if (!title || !shortDescription) {
      return res.status(400).json({ message: "عنوان و توضیح کوتاه الزامی است" });
    }

    const [titleEn, shortDescriptionEn, bookDescriptionEn, teachingMethodEn] =
      await Promise.all([
        translateText(title),
        translateText(shortDescription),
        translateText(bookDescription || ""),
        translateText(teachingMethod || ""),
      ]);

    const baseSlug = generateSlug(titleEn || title);
    const slug = await getUniqueSlug(baseSlug);

    const imagePath = req.file ? await convertToWebp(req.file) : undefined;

    const resource = await Resource.create({
      title,
      titleEn,
      slug,
      image: imagePath,
      shortDescription,
      shortDescriptionEn,
      bookDescription,
      bookDescriptionEn,
      teachingMethod,
      teachingMethodEn,
      createdBy: req.user._id,
    });

    res.status(201).json(resource);
  } catch (err) {
    res.status(500).json({ message: "خطا در ساخت منبع آموزشی", error: err.message });
  }
};

// PATCH /api/resources/:id
const updateResource = async (req, res) => {
  const resource = await Resource.findById(req.params.id);
  if (!resource) {
    return res.status(404).json({ message: "منبع مورد نظر پیدا نشد" });
  }

  if (req.user.role === "teacher" && String(resource.createdBy) !== String(req.user._id)) {
    return res.status(403).json({ message: "اجازه ویرایش این منبع را ندارید" });
  }

  const { title, shortDescription, bookDescription, teachingMethod } = req.body;

  if (title && title !== resource.title) {
    resource.title = title;
    resource.titleEn = await translateText(title);
  }
  if (shortDescription && shortDescription !== resource.shortDescription) {
    resource.shortDescription = shortDescription;
    resource.shortDescriptionEn = await translateText(shortDescription);
  }
  if (bookDescription !== undefined && bookDescription !== resource.bookDescription) {
    resource.bookDescription = bookDescription;
    resource.bookDescriptionEn = await translateText(bookDescription);
  }
  if (teachingMethod !== undefined && teachingMethod !== resource.teachingMethod) {
    resource.teachingMethod = teachingMethod;
    resource.teachingMethodEn = await translateText(teachingMethod);
  }
  if (req.file) {
    resource.image = await convertToWebp(req.file);
  }

  await resource.save();
  res.json(resource);
};

// DELETE /api/resources/:id
const deleteResource = async (req, res) => {
  const resource = await Resource.findById(req.params.id);
  if (!resource) {
    return res.status(404).json({ message: "منبع مورد نظر پیدا نشد" });
  }

  if (req.user.role === "teacher" && String(resource.createdBy) !== String(req.user._id)) {
    return res.status(403).json({ message: "اجازه حذف این منبع را ندارید" });
  }

  const audioDir = path.join(__dirname, "..", "uploads", "audio");

for (const audio of resource.audioFiles || []) {
  const filename = path.basename(audio.filename);
  const filePath = path.join(audioDir, filename);

  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
}

  await resource.deleteOne();
  res.json({ message: "منبع آموزشی حذف شد" });
};

module.exports = {
  getResources,
  getResourceBySlug,
  createResource,
  updateResource,
  deleteResource,
};
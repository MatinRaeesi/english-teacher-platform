const Settings = require("../models/Settings");

const getOrCreateSettings = async () => {
  let settings = await Settings.findOne();
  if (!settings) {
    settings = await Settings.create({});
  }
  return settings;
};

// GET /api/settings (عمومی — بدون نیاز به لاگین)
const getSettings = async (req, res) => {
  try {
    const settings = await getOrCreateSettings();
    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PATCH /api/settings (فقط ادمین)
const updateSettings = async (req, res) => {
  try {
    const settings = await getOrCreateSettings();
    const { maintenanceMode, contactInfo, socialLinks } = req.body;

    if (maintenanceMode !== undefined) settings.maintenanceMode = maintenanceMode;
    if (contactInfo) settings.contactInfo = { ...settings.contactInfo.toObject(), ...contactInfo };
    if (socialLinks) settings.socialLinks = socialLinks;

    await settings.save();
    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getSettings, updateSettings };
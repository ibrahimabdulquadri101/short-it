import Url from "../models/url.model.js";

const generateShortCode = () => Math.random().toString(36).substring(2, 8);

export const shortUrl = async (req, res, next) => {
  try {
    const { longUrl } = req.body;
    if (!longUrl) {
      return res.status(400).json({ error: "longUrl is required" });
    }

    let shortCode;
    let exists = true;
    while (exists) {
      shortCode = generateShortCode();
      exists = await Url.findOne({ shortCode });
    }

    const shortUrl = `https://shortly.com/${shortCode}`;

    const url = await Url.create({
      longUrl,
      shortUrl,
      shortCode,
      clicks: 0,
    });

    res.status(201).json(url);
  } catch (error) {
    next(error);
  }
};

export const redirectUrl = async (req, res, next) => {
  try {
    const { shortCode } = req.params;
    const url = await Url.findOne({ shortCode });

    if (!url) {
      return res.status(404).json({ error: "Short URL not found" });
    }

    url.clicks += 1;
    await url.save();

    res.redirect(url.longUrl);
  } catch (error) {
    next(error);
  }
};

export const checkClicks = async (req, res, next) => {
  try {
    const { shortCode } = req.params;
    const url = await Url.findOne({ shortCode });

    if (!url) {
      return res
        .status(404)
        .json({ success: false, error: "Short URL not found" });
    }

    res.status(200).json({
      success: true,
      clicks: url.clicks,
    });
  } catch (error) {
    next(error);
  }
};

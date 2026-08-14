const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select("-password");

      if (!req.user) {
        res.status(401);
        throw new Error("کاربر یافت نشد");
      }

      if (req.user.isDeactivated) {
        res.status(403);
        throw new Error("حساب کاربری شما غیرفعال شده است");
      }

      if ((decoded.version ?? 0) !== (req.user.tokenVersion ?? 0)) {
        res.status(401);
        throw new Error("نشست شما منقضی شده — لطفاً دوباره وارد شوید");
      }

      next();
    } catch (error) {
      res.status(401).json({ message: error.message || "توکن نامعتبر است" });
    }
  } else {
    res.status(401).json({ message: "دسترسی غیرمجاز - توکن ارسال نشده" });
  }
};

const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      res.status(403);
      throw new Error("شما اجازه دسترسی به این بخش را ندارید");
    }
    next();
  };
};

module.exports = { protect, authorizeRoles };
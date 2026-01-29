const express = require("express");
const router = express.Router();
const upload = require("../../utils/upload");
const carController = require("../../controllers/user/car.controller");
/* ================= SUB ROUTES ================= */

// Auth routes
router.use("/", require("./carRegisterAuth.routes"));

// Car register routes
router.use("/", require("./carRegister.routes"));

router.post(
  "/",
  upload.single("car_image"),
  carController.getAllCars
);

router.use("/bookings", require("./carRegister.booking.routes"));

module.exports = router;


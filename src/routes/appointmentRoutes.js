// src/routes/appointmentRoutes.js
const express = require("express");
const router = express.Router();
const {
  getDepartments,
  getDoctorsByDepartment,
  getAvailableSlots,
  bookAppointment,
  getHospitalAppointments
} = require("../controllers/appointmentController");

const { isLoggedIn } = require("../middleware/authMiddleware");

// Public: get departments for a hospital
router.get("/departments/:hospitalId", getDepartments);

// Public: get doctors by department (search optional) query: ?hospitalId=HOSP01&department=Cardiology&search=John
router.get("/doctors", getDoctorsByDepartment);

// Public: get available slots for a doctor on a date ?doctorId=...&date=YYYY-MM-DD
router.get("/available-slots", getAvailableSlots);

// Protected: book appointment (receptionist or patient) - requires token
router.post("/book", isLoggedIn, bookAppointment);

// Protected: list all appointments for a hospital (after login)
router.get("/hospital/:hospitalId", isLoggedIn, getHospitalAppointments);

module.exports = router;

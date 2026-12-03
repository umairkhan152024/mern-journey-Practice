// ============================================
// FILE: models/Appointment.js
// PURPOSE: Mongoose schema for a patient appointment.
// Used by app/api/appointments/route.js to save and read bookings.
// `mongoose.models.Appointment ||` stops Next.js from re-creating
// the model on hot reload (which would throw an error).
// ============================================

import mongoose from "mongoose";

const AppointmentSchema = new mongoose.Schema({
  patientName: { type: String, required: true },
  phone: { type: String, required: true },
  service: { type: String },
  status: { type: String, default: "pending" },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Appointment ||
  mongoose.model("Appointment", AppointmentSchema);

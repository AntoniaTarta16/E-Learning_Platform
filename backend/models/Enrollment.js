import mongoose from 'mongoose';

const enrollmentSchema = new mongoose.Schema({
    idCourse: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    idUser: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    firstName: { type: String, required: true },
    secondName: { type: String, required: true },
    phone: { type: String, required: true },
    enrolledAt: { type: Date, default: Date.now },
    finalPrice: { type: Number, required: true }
});

export default mongoose.model('Enrollment', enrollmentSchema);
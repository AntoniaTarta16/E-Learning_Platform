import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema({
    idProfessor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    description: { type: String, required: false},
    category: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    sessions: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0 },
    openSlots: { type: Number, required: true, min: 1},
    languages: { type: [String], required: true },
    newPrice: { type: Number, required: false, min: 0 },
    discountValidUntil: { type: Date, required: false }
});

export default mongoose.model('Course', courseSchema);

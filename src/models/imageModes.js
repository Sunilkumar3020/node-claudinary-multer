import mongoose from "mongoose";

const imageSchema = new mongoose.Schema({
    url: { type: String, required: true },
    filename: { type: String }
}, { timestamps: true })

const Image = mongoose.model('Image', imageSchema);

export default Image;
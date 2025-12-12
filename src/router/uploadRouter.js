import express from "express";
import { uploadCloudinary, uploadLocal } from "../controller/uploadController.js";
import upload from "../middleware/multer.js";
import cloudinaryUpload from "../middleware/cloudinaryMulter.js";

const router = express.Router()

router.post('/', upload.single('image'), uploadLocal);
router.post('/cloudinary', cloudinaryUpload.single('image'), uploadCloudinary)

export default router;
import { CloudinaryStorage } from "multer-storage-cloudinary";
import multer from "multer";
import cloudinary from "../config/cloudinary.js";

const cloudinaryStorage = new CloudinaryStorage({
    cloudinary,
    params: {
        folder: 'uploads',
        allowed_formats: ['jpg', 'png', "webp"]
    }
})

const cloudinaryUpload = multer({ storage: cloudinaryStorage });
export default cloudinaryUpload;
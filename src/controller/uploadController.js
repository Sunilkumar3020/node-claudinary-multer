import Image from "../models/imageModes.js";

// local upload controller

export const uploadLocal = async (req, res) => {
    try {
        console.log(req.files)
        const newImg = await Image.create({
            url: `/uploads/${req.file.filename}`,
            filename: req.file.filename
        });
        res.json({ success: true, data: newImg })
    } catch (error) {
        res.status(500).json({ status: fail, message: error.message })
    }
}

// Cloudinary upload controller

export const uploadCloudinary = async (req, res) => {
    try {
        console.log(req.files)
        const newImg = await Image.create({
            url: req.file.path,
            filename: req.file.filename
        })
        res.json({ status: success, data: newImg })
    } catch (error) {
        res.status(500).json({ status: fail, message: error.message })
    }
}
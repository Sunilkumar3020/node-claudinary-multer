import multer from "multer";
import path from "path";

// local storage setup

const storage = multer.diskStorage({

    destination(req, file, cb) {
        cb(null, 'src/uploads')
    },
    filename(req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname));
    }
})

// file filter

const fileFilter = (req, file, cb) => {

    if (file.mimetype.startsWith('image')) cb(null, true);

    else return cb(new Error('Only image files allowed'), false)

}

const upload = multer({ storage, fileFilter })

export default upload;
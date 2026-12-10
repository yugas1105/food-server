// import multer from 'multer'
// import path from 'path'

// let imageStorage = multer.diskStorage({
//     destination: (req, file, next) => {
//         next(null, "Uploadimages")
//     },
//     filename: (req, file, next) => {
//         next(null, `${Date.now()}${path.extname(file.originalname)}`)
//     }
// })

// export const upload = multer({ storage: imageStorage })


import multer from "multer";

const storage = multer.memoryStorage();

export const upload = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5 MB
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith("image/")) {
            cb(null, true);
        } else {
            cb(new Error("Only image files are allowed!"), false);
        }
    }
});

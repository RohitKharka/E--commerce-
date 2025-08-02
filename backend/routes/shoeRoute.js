import express from 'express';
import { addshoe, listshoe, removeshoe } from '../controllers/shoeController.js';
import multer from 'multer';
const shoeRouter = express.Router();

//Image Storage Engine (Saving Image to uploads folder & rename it)

const storage = multer.diskStorage({
    destination: 'uploads',
    filename: (req, file, cb) => {
        return cb(null,`${Date.now()}${file.originalname}`);
    }
})

const upload = multer({ storage: storage})

shoeRouter.get("/list",listshoe);
shoeRouter.post("/add",upload.single('image'),addshoe);
shoeRouter.post("/remove",removeshoe);

export default shoeRouter;
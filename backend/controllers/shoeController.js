import shoeModel from "../models/shoeModel.js";
import fs from 'fs'

// all shoe list
const listshoe = async (req, res) => {
    try {
        const shoes = await shoeModel.find({})
        res.json({ success: true, data: shoes })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" })
    }

}

// add shoe
const addshoe = async (req, res) => {

    try {
        let image_filename = `${req.file.filename}`

        const shoe = new shoeModel({
            name: req.body.name,
            description: req.body.description,
            price: req.body.price,
            category:req.body.category,
            image: image_filename,
        })

        await shoe.save();
        res.json({ success: true, message: "shoe Added" })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" })
    }
}

// delete shoe
const removeshoe = async (req, res) => {
    try {

        const shoe = await shoeModel.findById(req.body.id);
        fs.unlink(`uploads/${shoe.image}`, () => { })

        await shoeModel.findByIdAndDelete(req.body.id)
        res.json({ success: true, message: "shoe Removed" })

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" })
    }

}

export { listshoe, addshoe, removeshoe }
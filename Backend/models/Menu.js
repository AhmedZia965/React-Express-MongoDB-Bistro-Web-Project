
import mongoose from "mongoose";

const menuSchema = new mongoose.Schema({
    name: {
        EN: {
            type: String,
            required: true
        },
        AR: {
            type: String,
            required: true
        }
    },

    description: {
        EN: {
            type: String,
            required: true
        },
        AR: {
            type: String,
            required: true
        }
    },

    price: {
        type: Number,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    image: {
        type: String,
        default: ""
    },

    available: {
        type: Boolean,
        default: true
    }
});

const Menu = mongoose.model("Menu", menuSchema);

export default Menu;

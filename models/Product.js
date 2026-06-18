const mongoose = require("mongoose");

const ProductSchema = mongoose.Schema(
  {
    productName: {
      type: String,
      minLength: 5,
      maxLength: 60,
      required: [true, "Product name is required."],
    },
    imageUrl: {
      type: String,
    },
    price: {
      type: Number,
      required: [true, "Price is required."],
      validate: {
        validator: (value) => {
          return value > 0;
        },
        message: "Price must not be below or same as 0",
      },
    },
    stock: {
      type: Number,
      required: [true, "Stock is required"],
      validate: {
        validator: (value) => {
          return value >= 0;
        },
        message: "Stock must not be negative",
      },
    },
    uom: {
      type: String,
      required: [true, "Unit of Measurement must be filled"],
    },
    isActive: {
      type: Boolean,
      enum: [true, false],
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("products", ProductSchema);

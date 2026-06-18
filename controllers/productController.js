const Product = require("../models/Product");

exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    return res.status(200).json({
      message: "Products successfully get",
      products: products,
    });
  } catch (err) {
    return res.status(500).json({
      message: "Server error, try again later.",
      error: err.message,
    });
  }
};

exports.createProduct = async (req, res) => {
  try {
    const { productName, imageUrl, price, stock, uom } = req.body;
    const newProduct = await new Product({
      productName,
      imageUrl,
      price,
      stock,
      uom,
    });

    await newProduct.save();

    return res.status(201).json({
      message: "Product successfully created",
      product: newProduct,
    });
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({
        message: "Client error",
        error: err.message,
      });
    }
    return res.status(500).json({
      message: "Server error, try again later.",
      error: err.message,
    });
  }
};

exports.editProductById = async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params._id,
      req.body,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!updatedProduct) {
      return res.status(404).json({
        message: `Product with the ID of: ${req.params._id} doesn't exist`,
      });
    }

    return res.status(200).json({
      message: "Product successfully updated.",
      product: updatedProduct,
    });
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({
        message: "Client error",
        error: err.message,
      });
    }

    return res.status(500).json({
      message: "Server error, try again later.",
      error: err.message,
    });
  }
};

exports.triggerActivationById = async (req, res) => {
  try {
    const product = await Product.findById(req.params._id);

    if (!product) {
      return res.status(404).json({
        message: `Product with the ID of: ${req.params._id} doesn't exist`,
      });
    }

    product.isActive = !product.isActive;
    await product.save();

    return res.status(200).json({
      message: "Product activation successfully triggered",
      product: product,
    });
  } catch (err) {
    return res.status(500).json({
      message: "Server error, try again later.",
      error: err.message,
    });
  }
};

exports.deleteProductById = async (req, res) => {
  try {
    const deletedProduct = await Product.deleteOne({ _id: req.params._id });

    if (!deletedProduct) {
      return res.status(404).json({
        message: `Product with the ID of: ${req.params._id} doesn't exist`,
      });
    }

    return res.status(200).json({
      message: "Product successfully deleted.",
    });
  } catch (err) {
    return res.status(500).json({
      message: "Server error, please try again later",
      error: err.message,
    });
  }
};

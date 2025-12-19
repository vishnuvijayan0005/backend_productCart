import mongoose from "mongoose";
import cartproducts from "../model/cartproductSchema.js";
import Product from "../model/productSchema.js";

export const postProd = async (productData) => {
  try {
    const newProd = await Product.create(productData);

    return {
      message: "success",
      success: true,
      data: newProd,
    };
  } catch (error) {
    console.error("Product add failed:", error.message);
    throw error;
  }
};

export const getProd = async () => {
  try {
    const prod = await Product.find({ isDeleted: false });

    return {
      success: true,
      data: prod,
    };
  } catch (error) {
    console.error(" Product fetch failed:", error.message);
    return {
      success: false,
      message: "Failed to fetch products",
    };
  }
};

export const getbyid = async (productid) => {
  try {
    const prod = await Product.findById(productid);

    if (!prod) {
      return {
        success: false,
        message: "Product not found",
      };
    }

    return {
      success: true,
      message: "Product fetched successfully",
      data: prod,
    };
  } catch (error) {
    return {
      success: false,
      message: "Server error",
    };
  }
};

export const deleteprod = async (productid) => {
  try {
    const updatedProd = await Product.findByIdAndUpdate(
      productid,
      { $set: { isDeleted: true } },
      { new: true }
    );

    if (updatedProd) {
      return { message: " product updated", success: true };
    }
  } catch (error) {
    console.log(error);
  }
};
export const updateprod = async (productid, updateData) => {
  try {
    const updatedProd = await Product.findByIdAndUpdate(
      productid,
      { $set: updateData },
      { new: true }
    );

    if (!updatedProd) {
      return {
        success: false,
        message: "Product not found",
      };
    }

    return {
      success: true,
      message: "Product updated successfully",
      data: updatedProd,
    };
  } catch (error) {
    console.error("Update failed:", error.message);
    throw error;
  }
};
export const cartadd = async (productId, userId) => {
  const query = {
    productId: new mongoose.Types.ObjectId(productId),
    userId: new mongoose.Types.ObjectId(userId),
  };

  const existingCartItem = await cartproducts.findOne(query);

  if (existingCartItem && existingCartItem.isDeleted === false) {
    return {
      success: false,
      message: "Already in the cart",
    };
  }

 
  if (existingCartItem && existingCartItem.isDeleted === true) {
    existingCartItem.isDeleted = false;
    existingCartItem.quantity = 1; 
    await existingCartItem.save();

    return {
      success: true,
      message: "Product added to cart",
      data: existingCartItem,
    };
  }

  const cartprod = await cartproducts.create({
    productId,
    userId,
    quantity: 1,
    isDeleted: false,
  });

  return {
    success: true,
    message: "Product added to cart",
    data: cartprod,
  };
};

export const getcartItem = async (userId) => {

    
  const cartitems = await cartproducts.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
        isDeleted: false,
      },
    },

    {
      $lookup: {
        from: "products", // MongoDB collection name
        localField: "productId", // field in cartproducts
        foreignField: "_id", // field in products
        as: "result", // output array field
      },
    },

    { $unwind: "$result" },
        {
      $project: {
    
        result: 1,
      },
    },
  ]);
 

  return {
    success: true,
    message: "product fetched",
    data: cartitems,
  };
};


export const deletecartproduct = async (productId, userId) => {
  const result = await cartproducts.findOneAndUpdate(
    {
      productId: new mongoose.Types.ObjectId(productId),
      userId: new mongoose.Types.ObjectId(userId),
      isDeleted: false,
    },
    {
      isDeleted: true,
        quantity: 1,
    },
    { new: true }
  );

  if (!result) {
    return {
      success: false,
      message: "Cart product not found",
    };
  }

  return {
    success: true,
    message: "Cart product deleted successfully",
  };
};

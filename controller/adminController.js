import { postProd, getProd, getbyid, deleteprod, updateprod, cartadd, getcartItem, deletecartproduct } from "../helpers/adminHelper.js";
import { uploadToCloudinary } from "../middleware/upload.js";

// Get all products
export const getProduct = async (req, res) => {
    try {
        const result = await getProd();
        if (result.success) {
            res.status(200).json({ message: "Products fetched successfully", data: result.data });
        } else {
            res.status(500).json({ message: result.message || "An unknown error occurred", data: [] });
        }
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch products", error: error.message });
    }
};

// Add new product
export const addProduct = async (req, res) => {
    try {
        const { title, description, price } = req.body;

        let imageUrl = null;
        if (req.file) {
            const uploadResult = await uploadToCloudinary(req.file.buffer, `${Date.now()}-${req.file.originalname}`);
            imageUrl = uploadResult.secure_url;
        }

        const result = await postProd({ title, description, price, image: imageUrl });

        res.status(201).json({
            success: true,
            message: "Product added successfully",
            data: result.data,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Product creation failed", error: error.message });
    }
};

// Get product by ID
export const getproductbyID = async (req, res) => {
    try {
        const productid = req.params.id;
        const result = await getbyid(productid);

        if (!result.success) {
            return res.status(404).json({ success: false, message: result.message });
        }

        res.status(200).json({ success: true, message: result.message, data: result.data });
    } catch (error) {
        res.status(500).json({ success: false, message: "Failed to fetch product", error: error.message });
    }
};

// Delete product
export const deleteproduct = async (req, res) => {
    try {
        const productid = req.params.id;
        const result = await deleteprod(productid);

        if (result.success) {
            res.status(200).json({ message: result.message });
        } else {
            res.status(404).json({ message: result.message });
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Product deletion failed", error: error.message });
    }
};

// Update product
export const updateproducts = async (req, res) => {
    try {
        const productid = req.params.id;
        const updateData = {
            title: req.body.title,
            description: req.body.description,
            price: req.body.price,
            isDeleted: req.body.isDeleted,
        };

        if (req.file) {
            const uploadResult = await uploadToCloudinary(req.file.buffer, `${Date.now()}-${req.file.originalname}`);
            updateData.image = uploadResult.secure_url;
        }

        const result = await updateprod(productid, updateData);

        if (result.success) {
            res.status(200).json(result);
        } else {
            res.status(404).json(result);
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Product update failed", error: error.message });
    }
};

export const addcart =async(req,res)=>{
    const productid = req.params.id;
    const userid=req.user.id;
    
    
    const result = await cartadd(productid,userid)

    
    if(result.success){
        res.status(200).json(result)
    }
    else{
        res.status(500).json({message:"product not added to cart"})
    }
    
}
export const getCartProduct =async(req,res)=>{

const userId=req.user.id;
const result =await getcartItem(userId)
if(result.success){
    res.status(200).json(result)
    
    
}
else(res.status(500).json({message:'no product found in the cart'}))
}
export const cartproductdelete=async(req,res)=>{
    const userId =req.user.id;
    const productId= req.params.id;
    const result =await deletecartproduct(productId,userId)
    if (!result.success) {
res.status(200).json(result)        
    }
    else
{
    res.status(200).json(result)        

}
}
import express from 'express';
const router = express.Router();
import { protect } from '../middleware/auth.js';

import { addProduct, getProduct,deleteproduct ,updateproducts, getproductbyID} from '../controller/adminController.js';
import { upload } from '../middleware/upload.js';

router.get('/', protect,getProduct);

router.get('/product/:id',getproductbyID)

router.post('/product',protect,  upload.single("image"),addProduct);

router.delete('/deleteproduct/:id',deleteproduct)

router.put(
  "/update/:id",
  upload.single("image"),
  updateproducts
);


export default router;

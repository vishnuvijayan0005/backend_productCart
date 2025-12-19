import express from 'express';
const router = express.Router();

import { getProduct,getCartProduct ,getproductbyID,addcart,cartproductdelete} from '../controller/adminController.js';
import { userregistration,userlogin } from '../controller/authController.js';
import { protect } from '../middleware/auth.js'; 
/* GET users listing. */

router.get('/', (req, res) => {
  res.json({ message: "welcome" });
});

router.get('/products', getProduct);
router.get('/products/:id',getproductbyID)
router.post('/login/user',userregistration)
router.post('/login',userlogin)
router.get('/profile',protect ,(req,res)=>{
  res.json("welcome to profile")
})
router.post('/cart/:id',protect,addcart)
router.get('/cartproducts',protect,getCartProduct)
router.delete('/cartdelete/:id',protect,cartproductdelete)
export default router;

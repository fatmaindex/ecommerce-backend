const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const authMiddleware = require('../middlewares/authMiddleware'); 

router.use(authMiddleware);

router.post('/', cartController.addToCart);
router.get('/', cartController.getCart);
router.delete('/:productId', cartController.removeFromCart);
router.delete('/', cartController.clearCart);
router.post('/merge', authMiddleware, cartController.handleMerge);

module.exports = router;
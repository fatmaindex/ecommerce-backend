const cartService = require('../services/cartService');

// exports.addToCart = async (req, res) => {
//     try {
//         const { productId, quantity } = req.body;
//         const cart = await cartService.addItem(req.user.id, productId, quantity);
//         res.status(200).json(cart);
//     } catch (error) {
//         res.status(error.message === 'Product not found' ? 404 : 500).json({ message: error.message });
//     }
// };


// cartController.js
exports.addToCart = async (req, res) => {
    try {
        const { productId, quantity } = req.body;
        const userId = req.user.id; 

        await cartService.addItem(userId, productId, quantity);
        const updatedCart = await cartService.getUserCart(userId);
        res.status(200).json(updatedCart); 
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getCart = async (req, res) => {
    try {
        const cart = await cartService.getUserCart(req.user.id);
        res.status(200).json(cart);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.removeFromCart = async (req, res) => {
    try {
        const cart = await cartService.removeItem(req.user.id, req.params.productId);
        res.status(200).json(cart);
    } catch (error) {
        res.status(error.message === 'Cart not found' ? 404 : 500).json({ message: error.message });
    }
};

exports.clearCart = async (req, res) => {
    try {
        await cartService.emptyCart(req.user.id);
        res.status(200).json({ message: 'Cart cleared successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
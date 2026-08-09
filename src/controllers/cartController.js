const cartService = require('../services/cartService');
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
// cart.controller.js
exports.handleMerge = async (req, res) => {
    try {
        const { items: guestItems } = req.body;
        const userId = req.user.id; // جاية من الـ middleware (صح كدة)

        if (!guestItems || !Array.isArray(guestItems)) {
            return res.status(400).json({ message: "No items to merge" });
        }

        // بننادي السيرفس ونستنى النتيجة
        await cartService.mergeUserCart(userId, guestItems);
        
        // بعد الدمج، بنرجع السلة كاملة عشان الـ UI يتحدث
        const updatedCart = await cartService.getUserCart(userId);
        res.status(200).json(updatedCart);

    } catch (error) {
        console.error("Merge Error:", error);
        res.status(500).json({ message: "Internal Server Error during merge" });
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
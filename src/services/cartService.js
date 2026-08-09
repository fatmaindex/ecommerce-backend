const Cart = require('../models/cart');
const Product = require('../models/product');

class CartService {
    // add item to cart
    async addItem(userId, productId, quantity) {
        try {
            const pId = Number(productId);
            const product = await Product.findOne({ id: pId });
            if (!product) throw new Error('Product not found');
            let cart = await Cart.findOne({ userId });

            if (cart) {
                const cartItem = cart.items.find(p => Number(p.productId) === pId);
                if (cartItem) {
                    cartItem.quantity += Number(quantity);
                } else {
                    cart.items.push({ productId: pId, quantity: Number(quantity), price: product.price });
                }
            } else {
                cart = new Cart({
                    userId: String(userId),
                    items: [{ productId: pId, quantity: Number(quantity), price: product.price }]
                });
            }
            return await cart.save();
        } catch (err) {
            console.error("DATABASE ERROR:", err);
            throw err;
        }
    }

    // get the user's cart
    async getUserCart(userId) {
        const cart = await Cart.findOne({ userId });
        if (!cart) return { items: [], totalPrice: 0 };

        const itemsWithDetails = await Promise.all(cart.items.map(async (item) => {
            const product = await Product.findOne({ id: item.productId });
            return {
                product: product || { title: "Unknown", image: "" },
                quantity: item.quantity,
                price: item.price,
                subTotal: item.price * item.quantity
            };
        }));

        return {
            _id: cart._id,
            userId: cart.userId,
            items: itemsWithDetails,
            totalPrice: cart.totalPrice
        };
    }

// داخل mergeUserCart في السيرفس
async mergeUserCart(userId, guestItems) {
    let cart = await Cart.findOne({ userId });
    if (!cart) cart = new Cart({ userId, items: [] });

    guestItems.forEach(guestItem => {
        const gProductId = guestItem.product ? guestItem.product.id : guestItem.productId;
        const existingItem = cart.items.find(item => item.productId.toString() === gProductId.toString());

        if (existingItem) {
            existingItem.quantity += Number(guestItem.quantity);
        } else {
            cart.items.push({
                productId: Number(gProductId),
                quantity: Number(guestItem.quantity),
                price: Number(guestItem.price)
            });
        }
    });

    return await cart.save();
}

    // delete one product from cart
    async removeItem(userId, productId) {
        const cart = await Cart.findOne({ userId });
        if (!cart) throw new Error('Cart not found');

        cart.items = cart.items.filter(item => Number(item.productId) !== Number(productId));
        return await cart.save();
    }
    // clear the cart
    async emptyCart(userId) {
        const cart = await Cart.findOne({ userId });
        if (cart) {
            cart.items = [];
            return await cart.save();
        }
    }
}

module.exports = new CartService();
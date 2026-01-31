const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    items: [
        {
            productId: { type: Number, required: true },
            quantity: { type: Number, required: true, min: 1, default: 1 },
            price: { type: Number, required: true }
        }
    ],
    totalPrice: { type: Number, default: 0 }
}, { timestamps: true });

// التعديل هنا: شيلنا كلمة next خالص واستخدمنا طريقة الـ Synchronous calculation
cartSchema.pre('save', function() {
    if (this.items) {
        this.totalPrice = this.items.reduce((total, item) => {
            return total + (item.price * item.quantity);
        }, 0);
    }
    // مفيش next() هنا خلاص
});

module.exports = mongoose.model('Cart', cartSchema);
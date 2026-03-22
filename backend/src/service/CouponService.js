const Coupon = require("../model/Coupon");
const Cart = require("../model/cart");

class CouponService {
  async createCoupon(data) {
    const coupon = new Coupon(data);
    return await coupon.save();
  }

  async getAllCoupons() {
    return await Coupon.find().sort({ createdAt: -1 });
  }

  async deleteCoupon(id) {
    return await Coupon.findByIdAndDelete(id);
  }

  async applyCoupon(code, orderValue, userId, apply) {
    const coupon = await Coupon.findOne({ code, isActive: true });
    if (!coupon) throw new Error("Invalid or inactive coupon");
    if (orderValue < coupon.minimumOrderValue) {
      throw new Error(
        `Minimum order value is Rs ${coupon.minimumOrderValue / 100}`,
      );
    }

    const cart = await Cart.findOne({ user: userId });
    if (!cart) throw new Error("Cart not found");

    if (apply) {
      const discount = Math.floor(
        (cart.totalSellingPrice * coupon.discountPercentage) / 100,
      );
      cart.couponCode = code;
      cart.couponPrice = discount;
      cart.totalSellingPrice = cart.totalSellingPrice - discount;
    } else {
      cart.couponCode = null;
      cart.couponPrice = 0;
      // restore original price
      cart.totalSellingPrice = cart.totalSellingPrice + cart.couponPrice;
    }

    return await cart.save();
  }
}

module.exports = new CouponService();

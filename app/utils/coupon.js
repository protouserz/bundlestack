export function formatCouponValue(coupon) {
  return coupon.discountType === "percentage"
    ? `${coupon.discountValue}% off`
    : `$${coupon.discountValue.toFixed(2)} off`;
}

exports.calculateCommission = (price, commissionPercent = 0.1) => {
  const adminCut = price * commissionPercent;
  const vendorCut = price - adminCut;
  return { adminCut, vendorCut };
};

exports.calculateTotal = (items) => {
  return items.reduce((total, item) => total + item.price * (item.quantity || 1), 0);
};

import Order from "../models/ordermodel.js";

export const getOrdersByUser = async (req, res) => {
  try {
    const { userId } = req.body;

    const orders = await Order.find({ userId: userId });

    const orderList = orders.map((order) => {
      return {
        orderId: order._id,
        orderNumber: order.orderNumber,
        customerName: order.fullName,
        address: order.address,
        orderDate: order.createdAt,

        food: order.products.map((item) => {
          return {
            foodName: item.foodName,
            quantity: item.quantity,
          };
        }),
        totalPrice: order.totalPrice,
      };
    });

    return res.status(200).json({
      message: "Orders fetched successfully",
      totalOrders: orderList.length,
      data: orderList,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

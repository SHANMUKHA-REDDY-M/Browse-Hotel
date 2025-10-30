// backend/controllers/paymentController.js
import { processPayment } from "../utils/paymentGatewayMock.js";
import { generateInvoice } from "../utils/pdfGenerator.js";

export const payNow = async (req, res) => {
  const { bookingId, amount, method } = req.body;
  try {
    const paymentResult = await processPayment({ bookingId, amount, method });
    if (paymentResult.status === "success") {
      await generateInvoice(bookingId, amount);
    }
    res.status(200).json(paymentResult);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

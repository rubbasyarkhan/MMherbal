const { onDocumentCreated } = require("firebase-functions/v2/firestore");
const { setGlobalOptions } = require("firebase-functions/v2");
const admin = require("firebase-admin");
const nodemailer = require("nodemailer");

admin.initializeApp();

// Set global options
setGlobalOptions({ region: "us-central1" });

// Configure Nodemailer Transporter
// TODO: Configure your email service (e.g., Gmail using App Password, or SendGrid)
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "your-email@gmail.com",
        pass: "your-app-password",
    },
});

exports.onOrderCreate = onDocumentCreated("orders/{orderId}", async (event) => {
    const snapshot = event.data;
    if (!snapshot) {
        console.log("No data associated with the event");
        return;
    }

    const order = snapshot.data();
    const orderId = event.params.orderId;

    const mailOptions = {
        from: '"MM Herbal" <your-email@gmail.com>',
        to: "admin-email@example.com", // Admin email
        subject: `New Order Received - ${orderId}`,
        html: `
      <h2>New Order Received!</h2>
      <p><strong>Order ID:</strong> ${orderId}</p>
      <p><strong>Customer Name:</strong> ${order.customer.name}</p>
      <p><strong>Phone:</strong> ${order.customer.phone}</p>
      <p><strong>Address:</strong> ${order.customer.address}</p>
      <p><strong>Total Amount:</strong> ₹${order.total}</p>
      <p><strong>Payment Method:</strong> ${order.paymentMethod}</p>
      
      <h3>Items:</h3>
      <ul>
        ${order.items
                .map(
                    (item) =>
                        `<li>${item.name} - Qty: ${item.quantity} - ₹${item.price * item.quantity}</li>`
                )
                .join("")}
      </ul>
    `,
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Order email sent for order ${orderId}`);

        // Optionally update order status (if you want to track email sent status)
        // await snapshot.ref.update({ emailSent: true });

    } catch (error) {
        console.error("Error sending email:", error);
    }
});

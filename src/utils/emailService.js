import emailjs from '@emailjs/browser';

/**
 * Sends an order confirmation email to the admin.
 * @param {Object} orderData - The order details.
 * @returns {Promise} - The EmailJS send promise.
 */
export const sendOrderEmail = async (orderData) => {
    const { customer, items, total } = orderData;

    // Format items for the email template
    const itemsList = items.map(item => `${item.name} (Qty: ${item.quantity}) - ₹${item.price * item.quantity}`).join('\n');

    const templateParams = {
        customer_name: customer.name,
        customer_phone: customer.phone,
        customer_address: customer.address,
        order_items: itemsList,
        order_total: `₹${total}`,
        to_email: 'rubbasyarkhan007@gmail.com'
    };

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
        console.warn('EmailJS credentials missing. Email not sent.');
        return Promise.reject('EmailJS credentials missing');
    }

    try {
        const response = await emailjs.send(serviceId, templateId, templateParams, publicKey);
        console.log('Email sent successfully!', response.status, response.text);
        return response;
    } catch (error) {
        console.error('Failed to send email:', error);
        throw error;
    }
};

package com.payment;

public class Main {
    public static void main(String[] args) {
        UserBean user = new UserBean();
        user.setUsername("Rakshith B M");
        user.setEmail("john@example.com");

        PaymentBean payment = new PaymentBean();
        payment.setPaymentMethod("Credit Card");
        payment.setAmount(100.00);

        TransactionBean transaction = new TransactionBean();
        transaction.setTransactionId("TRX" + System.currentTimeMillis());

        PaymentGateway gateway = new PaymentGateway();
        boolean paymentSuccess = gateway.processPayment(user, payment, transaction);

        NotificationBean notification = new NotificationBean();
        notification.setRecipient(user.getEmail());
        if (paymentSuccess) {
            notification.setMessage("Payment of $" + payment.getAmount() + " processed successfully.");
        } else {
            notification.setMessage("Payment of $" + payment.getAmount() + " failed. Please try again.");
        }
        notification.sendNotification();

        System.out.println("Transaction " + transaction.getTransactionId() + " status: " + transaction.getStatus());
    }
}

package com.payment;

public class PaymentGateway {
    public boolean processPayment(UserBean user, PaymentBean payment, TransactionBean transaction) {
        boolean isSuccessful = Math.random() < 0.8;

        if (isSuccessful) {
            transaction.setStatus("SUCCESS");
        } else {
            transaction.setStatus("FAILED");
        }

        return isSuccessful;
    }
}

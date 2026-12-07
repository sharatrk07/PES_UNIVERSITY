package com.payment;

import java.io.Serializable;

public class NotificationBean implements Serializable {
    private String message;
    private String recipient;

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getRecipient() {
        return recipient;
    }

    public void setRecipient(String recipient) {
        this.recipient = recipient;
    }

    public void sendNotification() {
        System.out.println("Sending notification to " + recipient + ": " + message);
    }
}

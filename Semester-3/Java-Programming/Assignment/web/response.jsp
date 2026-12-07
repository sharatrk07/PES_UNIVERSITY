<%@page contentType="text/html" pageEncoding="UTF-8"%>
<%@ page import="java.util.*" %>
<%@ page import="com.payment.*" %>

<jsp:useBean id="user" class="com.payment.UserBean" scope="request"/>
<jsp:useBean id="payment" class="com.payment.PaymentBean" scope="request"/>
<jsp:useBean id="transaction" class="com.payment.TransactionBean" scope="request"/>
<jsp:useBean id="notification" class="com.payment.NotificationBean" scope="request"/>

<jsp:setProperty name="user" property="username" param="username"/>
<jsp:setProperty name="user" property="email" param="email"/>
<jsp:setProperty name="payment" property="paymentMethod" param="paymentMethod"/>
<jsp:setProperty name="payment" property="amount" param="amount"/>

<!DOCTYPE html>
<html>
    <head>
        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
        <title>Payment Response</title>
        <style>
            body {
                font-family: Arial, sans-serif;
                margin: 20px;
            }
            table {
                border-collapse: collapse;
                width: 50%;
                margin-top: 20px;
            }
            td {
                padding: 10px;
                border: 1px solid #ddd;
            }
            .success {
                color: green;
            }
            .failure {
                color: red;
            }
            a {
                display: inline-block;
                margin-top: 20px;
                padding: 10px 20px;
                background-color: #4CAF50;
                color: white;
                text-decoration: none;
                border-radius: 4px;
            }
        </style>
    </head>
    <body>
        <%
            PaymentGateway gateway = new PaymentGateway();
            transaction.setTransactionId("TRX" + System.currentTimeMillis());
            boolean success = gateway.processPayment(user, payment, transaction);
            
            notification.setRecipient(user.getEmail());
            if(success) {
                notification.setMessage("Payment of $" + payment.getAmount() + " processed successfully.");
            } else {
                notification.setMessage("Payment of $" + payment.getAmount() + " failed. Please try again.");
            }
            notification.sendNotification();
        %>
        
        <h1>Transaction Result</h1>
        <table>
            <tr>
                <td><strong>Transaction ID:</strong></td>
                <td><%= transaction.getTransactionId() %></td>
            </tr>
            <tr>
                <td><strong>Status:</strong></td>
                <td class="<%= success ? "success" : "failure" %>">
                    <%= transaction.getStatus() %>
                </td>
            </tr>
            <tr>
                <td><strong>Username:</strong></td>
                <td><%= user.getUsername() %></td>
            </tr>
            <tr>
                <td><strong>Email:</strong></td>
                <td><%= user.getEmail() %></td>
            </tr>
            <tr>
                <td><strong>Amount:</strong></td>
                <td>$<%= payment.getAmount() %></td>
            </tr>
            <tr>
                <td><strong>Payment Method:</strong></td>
                <td><%= payment.getPaymentMethod() %></td>
            </tr>
        </table>
        <br>
        <a href="index.jsp">Make Another Payment</a>
    </body>
</html>

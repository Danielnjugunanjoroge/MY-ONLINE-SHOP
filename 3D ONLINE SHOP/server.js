// server.js
const express = require("express");
const nodemailer = require("nodemailer");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post("/send-receipt", async (req, res) => {
  const { email, adminEmail, method, amount, items, receiptNumber, timestamp } = req.body;

  // Configure email service (Gmail example)
  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "youradminemail@gmail.com",  // 👈 change this to your Gmail
      pass: "your-app-password"          // 👈 use Gmail App Password, not your real password
    }
  });

  // Build receipt HTML
  let itemsHTML = items.map(item => `
    <tr>
      <td><img src="${item.image}" width="80"></td>
      <td>${item.name}</td>
      <td>Ksh ${item.price}</td>
    </tr>
  `).join("");

  let htmlContent = `
    <h2>3D TRADERS LIMITED Receipt</h2>
    <p><strong>Receipt No:</strong> ${receiptNumber}</p>
    <p><strong>Date:</strong> ${timestamp}</p>
    <p><strong>Payment Method:</strong> ${method}</p>
    <p><strong>Amount Paid:</strong> Ksh ${amount}</p>
    <table border="1" cellpadding="5">
      <tr><th>Image</th><th>Product</th><th>Price</th></tr>
      ${itemsHTML}
    </table>
    <br>
    <p>Thank you for shopping with 3D TRADERS LIMITED!</p>
  `;

  const mailOptions = {
    from: "3D TRADERS LIMITED <youradminemail@gmail.com>",
    to: [email, adminEmail],
    subject: "Payment Receipt - 3D TRADERS LIMITED",
    html: htmlContent
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).send("Receipt sent successfully!");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error sending receipt.");
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));

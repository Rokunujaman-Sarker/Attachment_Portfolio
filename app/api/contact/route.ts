import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { GoogleSpreadsheet } from "google-spreadsheet";
import { JWT } from "google-auth-library";
import { contactData } from "@/lib/data/contact-data";

export async function POST(req: Request) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const smtpHost = process.env.MAIL_HOST || process.env.SMTP_HOST;
    const smtpPort = process.env.MAIL_PORT || process.env.SMTP_PORT || 587;
    const emailUser = process.env.MAIL_USERNAME || process.env.EMAIL_USER;
    const emailPass = process.env.MAIL_PASSWORD || process.env.EMAIL_PASS;
    const toAddress = process.env.MAIL_TO_ADDRESS || contactData.email;
    const fromName = process.env.MAIL_FORM_NAME || name;

    // 1. Send Email
    if (smtpHost && emailUser && emailPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: Number(smtpPort),
          secure: Number(smtpPort) === 465, // true for 465, false for other ports
          auth: {
            user: emailUser,
            pass: emailPass,
          },
        });

        const mailOptions = {
          from: `"${fromName} - ${name}" <${emailUser}>`,
          to: toAddress,
          replyTo: email,
          subject: `New Contact Form Submission: ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
        };

        await transporter.sendMail(mailOptions);
      } catch (emailError) {
        console.error("Error sending email:", emailError);

        // Continue even if email fails, so we can still try to save to Google Sheets
      }
    }

    // 2. Save to Google Sheets
    if (process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL && process.env.GOOGLE_PRIVATE_KEY && process.env.GOOGLE_SHEET_ID) {
      try {
        const serviceAccountAuth = new JWT({
          email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
          key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
          scopes: ["https://www.googleapis.com/auth/spreadsheets"],
        });

        const doc = new GoogleSpreadsheet(process.env.GOOGLE_SHEET_ID, serviceAccountAuth);

        await doc.loadInfo(); 
        const sheet = doc.sheetsByIndex[0]; // Gets the first tab
        
        // Append row
        await sheet.addRow({
          Date: new Date().toISOString(),
          Name: name,
          Email: email,
          Subject: subject,
          Message: message,
        });
      } catch (sheetError) {
        console.error("Error saving to Google Sheets:", sheetError);
        throw new Error("Failed to save to Google Sheets.");
      }
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error: any) {
    console.error("Error in contact API:", error);
    
return NextResponse.json(
      { error: error.message || "Failed to process request." },
      { status: 500 }
    );
  }
}

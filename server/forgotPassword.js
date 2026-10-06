import crypto from "crypto";
import pool from "./db.js";
import { Resend } from "resend";

export async function forgotPassword(req, res) {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);

    const { email } = req.body;


    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Please enter your email address.",
      });
    }

    // Find the user
    const result = await pool.query(
      "SELECT id, name, email FROM users WHERE email = $1",
      [email]
    );

    /*
      We return the same message whether the email exists or not.
      This prevents people from discovering which emails have accounts.
    */
    if (result.rows.length === 0) {
      return res.json({
        success: true,
        message:
          "If an account exists with this email, a reset link has been sent.",
      });
    }

    const user = result.rows[0];

    // Generate secure random token
    const rawToken = crypto.randomBytes(32).toString("hex");

    // Store a hash of the token in Neon
    const hashedToken = crypto
      .createHash("sha256")
      .update(rawToken)
      .digest("hex");

    // Token expires after 15 minutes
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

    // Remove old tokens for this user
    await pool.query(
      "DELETE FROM password_reset_tokens WHERE user_id = $1",
      [user.id]
    );

    // Save new token
    await pool.query(
      `INSERT INTO password_reset_tokens
       (user_id, token, expires_at)
       VALUES ($1, $2, $3)`,
      [user.id, hashedToken, expiresAt]
    );

    // Reset page URL
    const resetUrl =
      `http://localhost:5173/reset-password?token=${rawToken}`;

    // Send email
    await resend.emails.send({
      from: "Brand Surge <noreply@prasadshreenidhi11@gmail.com.au>",
      to: [user.email],
      subject: "Reset your Brand Surge password",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
          <h2>Reset your Brand Surge password</h2>

          <p>Hi ${user.name},</p>

          <p>
            We received a request to reset your Brand Surge password.
          </p>

          <p>
            Click the button below to create a new password.
          </p>

          <a
            href="${resetUrl}"
            style="
              display: inline-block;
              padding: 14px 24px;
              background: #000000;
              color: #ffffff;
              text-decoration: none;
              border-radius: 6px;
              font-weight: bold;
            "
          >
            Reset Password
          </a>

          <p style="margin-top: 24px;">
            This link will expire in 15 minutes.
          </p>

          <p>
            If you didn't request this, you can safely ignore this email.
          </p>
        </div>
      `,
    });

    res.json({
      success: true,
      message:
        "If an account exists with this email, a reset link has been sent.",
    });
  } catch (error) {
    console.error("Forgot password error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again.",
    });
  }
}
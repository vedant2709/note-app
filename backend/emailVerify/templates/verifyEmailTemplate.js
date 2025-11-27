export const verifyEmailTemplate = (token, email) => {
  const verifyURL = `${process.env.CLIENT_URL}/verify-email?token=${token}&email=${email}`;

  return `
  <div style="
      background-color: #f5f6fa;
      padding: 40px;
      font-family: 'Segoe UI', Tahoma, sans-serif;
    ">
    <div style="
        max-width: 600px;
        margin: auto;
        background: #ffffff;
        border-radius: 10px;
        padding: 40px 30px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.08);
      ">
      
      <!-- Header -->
      <h1 style="
          color: #4f46e5;
          font-weight: 700;
          font-size: 26px;
          margin-bottom: 10px;
          text-align: center;
        ">
        Verify Your Email
      </h1>

      <p style="
          font-size: 15px;
          color: #555;
          margin-top: 0;
          text-align: center;
        ">
        Thank you for signing up! Click the button below to verify your email address.
      </p>

      <!-- Button -->
      <div style="text-align: center; margin: 35px 0;">
        <a href="${verifyURL}" style="
            background-color: #4f46e5;
            color: white;
            padding: 14px 28px;
            text-decoration: none;
            font-size: 15px;
            border-radius: 8px;
            display: inline-block;
            font-weight: 600;
          ">
          Verify Email
        </a>
      </div>

      <!-- Divider -->
      <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 30px 0;" />

      <!-- If Button not Working -->
      <p style="font-size: 14px; color: #666;">
        If the button above does not work, copy and paste the link below into your browser:
      </p>
      <p style="
          word-break: break-all;
          background: #f3f4f6;
          padding: 12px;
          border-radius: 6px;
          font-size: 13px;
          color: #4b5563;
        ">
        ${verifyURL}
      </p>

      <!-- Footer -->
      <p style="
          font-size: 12px;
          color: #9ca3af;
          text-align: center;
          margin-top: 40px;
        ">
        © ${new Date().getFullYear()} Your Company Name. All rights reserved.
      </p>

    </div>
  </div>
  `;
};

export const getEmailTemplate = (
  emailType: "VERIFY" | "RESET",
  actionLink: string,
) => {
  const subject =
    emailType === "VERIFY" ? "Verify Your Email" : "Reset Your Password";

  const heading =
    emailType === "VERIFY" ? "🎉 Verify Your Email" : "🔒 Reset Your Password";

  const description =
    emailType === "VERIFY"
      ? "Thank you for signing up! Please verify your email address by clicking the button below."
      : "We received a request to reset your password. Click the button below to create a new password.";

  const buttonText = emailType === "VERIFY" ? "Verify Email" : "Reset Password";

  const buttonColor = emailType === "VERIFY" ? "#2563eb" : "#dc2626";

  return `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${subject}</title>
</head>

<body style="margin:0;padding:0;background:#f4f4f4;font-family:Arial,sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 0;">
<tr>
<td align="center">

<table width="600" cellpadding="0" cellspacing="0"
style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 8px 20px rgba(0,0,0,.08);">

<tr>
<td style="background:${buttonColor};padding:30px;text-align:center;">
<h1 style="margin:0;color:white;font-size:28px;">
${heading}
</h1>
</td>
</tr>

<tr>
<td style="padding:40px;">

<p style="font-size:16px;color:#555;line-height:1.8;margin-top:0;">
${description}
</p>

<div style="text-align:center;margin:40px 0;">
<a
href="${actionLink}"
style="
background:${buttonColor};
color:white;
padding:15px 35px;
display:inline-block;
text-decoration:none;
border-radius:8px;
font-size:16px;
font-weight:bold;
">
${buttonText}
</a>
</div>

<p style="font-size:14px;color:#666;">
If the button doesn't work, copy and paste the following link into your browser:
</p>

<p style="
font-size:14px;
color:${buttonColor};
word-break:break-all;
background:#f8f8f8;
padding:12px;
border-radius:6px;
">
${actionLink}
</p>

<hr style="margin:35px 0;border:none;border-top:1px solid #e5e5e5;">

<p style="font-size:14px;color:#777;">
⏰ This link will expire in <strong>1 hour</strong>.
</p>

<p style="font-size:14px;color:#777;">
If you didn't request this email, you can safely ignore it.
</p>

</td>
</tr>

<tr>
<td style="background:#fafafa;padding:20px;text-align:center;">

<h3 style="margin:0;color:#333;">Ahmad Naveed</h3>

<p style="margin:8px 0 0;color:#888;font-size:13px;">
© ${new Date().getFullYear()} Ahmad Naveed. All rights reserved.
</p>

</td>
</tr>

</table>

</td>
</tr>
</table>

</body>
</html>
`;
};

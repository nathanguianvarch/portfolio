const escape = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/**
 * Dark, on-brand notification for a contact-form message. Mail clients ignore
 * most CSS, so this is table layout with inline styles and hex colours only
 * (the palette mirrors the dark theme in globals.css).
 */
export function contactEmailHtml({
  name,
  email,
  message,
}: {
  name: string;
  email: string;
  message: string;
}) {
  const font =
    "-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,Helvetica,Arial,sans-serif";

  return `<!doctype html>
<html lang="en" style="color-scheme:dark;supported-color-schemes:dark;">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <meta name="color-scheme" content="dark" />
  </head>
  <body style="margin:0;padding:0;background:#0a0a0a;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0a0a0a;">
      <tr>
        <td align="center" style="padding:40px 16px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;font-family:${font};">
            <tr>
              <td style="padding:0 4px 20px;font-size:12px;letter-spacing:0.14em;text-transform:uppercase;color:#d9542b;font-weight:600;">
                New message &middot; Portfolio
              </td>
            </tr>
            <tr>
              <td style="background:#161616;border:1px solid #262626;border-radius:20px;padding:28px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="font-size:20px;font-weight:600;color:#fafafa;padding-bottom:4px;">${escape(name)}</td>
                  </tr>
                  <tr>
                    <td style="font-size:14px;padding-bottom:24px;">
                      <a href="mailto:${escape(email)}" style="color:#d9542b;text-decoration:none;">${escape(email)}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="border-top:1px solid #262626;padding-top:24px;font-size:15px;line-height:1.65;color:#e4e4e4;white-space:pre-wrap;">${escape(message)}</td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:24px 0 0;" align="left">
                <a href="mailto:${escape(email)}?subject=${encodeURIComponent(`Re: Portfolio: ${name}`)}" style="display:inline-block;background:#fafafa;color:#0a0a0a;font-size:14px;font-weight:600;text-decoration:none;padding:12px 22px;border-radius:999px;">Reply to ${escape(name.split(" ")[0])}</a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

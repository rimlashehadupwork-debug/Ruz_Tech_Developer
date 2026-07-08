import { Resend } from 'resend';
import { z } from 'zod';

const resend = new Resend(process.env.RESEND_API_KEY);

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  projectType: z.enum(['website', 'webapp', 'mobile', 'desktop']),
  budget: z.enum(['5k-10k', '10k-25k', '25k-50k', '50k+']),
  message: z.string().min(10, 'Please provide more details about your project'),
  timeline: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export async function sendProjectEmail(data: ContactFormData) {
  const validated = contactSchema.parse(data);

  const { name, email, projectType, budget, message, timeline } = validated;

  const { data: emailData, error } = await resend.emails.send({
    from: `RuzTechDeveloper <${process.env.FROM_EMAIL}>`,
    to: [process.env.TO_EMAIL!],
    reply_to: email,
    subject: `New Project Inquiry: ${projectType.toUpperCase()} from ${name}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: 'Segoe UI', sans-serif; background: #0a0a0f; color: #fff; }
          .container { max-width: 600px; margin: 0 auto; padding: 40px; }
          .header { background: linear-gradient(135deg, #00f0ff, #b829dd); padding: 30px; border-radius: 16px 16px 0 0; }
          .content { background: #12121a; padding: 30px; border-radius: 0 0 16px 16px; }
          .field { margin-bottom: 20px; padding: 15px; background: rgba(255,255,255,0.05); border-radius: 8px; }
          .label { color: #00f0ff; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; }
          .value { font-size: 16px; margin-top: 5px; }
          .badge { display: inline-block; padding: 4px 12px; background: #00f0ff; color: #000; border-radius: 20px; font-size: 12px; font-weight: bold; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0; font-size: 28px;">New Project Inquiry</h1>
            <p style="margin: 10px 0 0 0; opacity: 0.9;">RuzTechDeveloper</p>
          </div>
          <div class="content">
            <div style="text-align: center; margin-bottom: 30px;">
              <span class="badge">${projectType.toUpperCase()}</span>
              <span class="badge" style="background: #b829dd; margin-left: 10px;">${budget}</span>
            </div>

            <div class="field">
              <div class="label">Client Name</div>
              <div class="value">${name}</div>
            </div>

            <div class="field">
              <div class="label">Email</div>
              <div class="value">${email}</div>
            </div>

            <div class="field">
              <div class="label">Budget Range</div>
              <div class="value">${budget}</div>
            </div>

            ${timeline ? `
            <div class="field">
              <div class="label">Timeline</div>
              <div class="value">${timeline}</div>
            </div>
            ` : ''}

            <div class="field">
              <div class="label">Project Details</div>
              <div class="value" style="line-height: 1.6;">${message.replace(/\n/g, '<br>')}</div>
            </div>

            <div style="margin-top: 30px; padding: 20px; background: rgba(0,240,255,0.1); border-radius: 8px; text-align: center;">
              <p style="margin: 0; color: #00f0ff;">Reply to this email to contact the client directly</p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `,
  });

  if (error) {
    throw new Error(`Failed to send email: ${error.message}`);
  }

  // Send confirmation to client
  await resend.emails.send({
    from: `RuzTechDeveloper <${process.env.FROM_EMAIL}>`,
    to: [email],
    subject: 'We received your project inquiry!',
    html: `
      <div style="font-family: 'Segoe UI', sans-serif; background: #0a0a0f; color: #fff; padding: 40px; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #00f0ff;">Hello ${name}!</h1>
        <p>Thank you for reaching out to RuzTechDeveloper. We've received your ${projectType} project inquiry and our team will review it within 24 hours.</p>
        <p style="color: #a0a0b0;">We'll be in touch soon!</p>
        <div style="margin-top: 30px; padding: 20px; background: rgba(255,255,255,0.05); border-radius: 8px;">
          <p style="margin: 0; font-size: 14px;">Your project details:</p>
          <p style="margin: 5px 0 0 0; color: #00f0ff;">${message.substring(0, 100)}...</p>
        </div>
      </div>
    `,
  });

  return emailData;
}
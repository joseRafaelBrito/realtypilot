import { MailService } from '@sendgrid/mail';

const mailService = new MailService();

const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY || process.env.SENDGRID_KEY || '';
const FROM_EMAIL = process.env.FROM_EMAIL || 'noreply@propflow.com';

if (SENDGRID_API_KEY) {
  mailService.setApiKey(SENDGRID_API_KEY);
}

interface EmailParams {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export async function sendEmail(params: EmailParams): Promise<boolean> {
  if (!SENDGRID_API_KEY) {
    console.log('SendGrid not configured, would send email:', params.subject, 'to:', params.to);
    return true; // Return true for demo purposes when API key not configured
  }

  try {
    await mailService.send({
      to: params.to,
      from: FROM_EMAIL,
      subject: params.subject,
      html: params.html,
      text: params.text,
    });
    console.log('Email sent successfully to:', params.to);
    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    return false;
  }
}

export function generateWelcomeEmail(leadName: string, propertyType: string): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Welcome to PropFlow</title>
    </head>
    <body style="margin: 0; padding: 0; font-family: 'Inter', Arial, sans-serif; background-color: #f8fafc;">
        <table cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; margin: 0 auto; background-color: #ffffff;">
            <tr>
                <td style="padding: 40px 30px; text-align: center; background: linear-gradient(135deg, #10b981 0%, #059669 100%);">
                    <h1 style="color: #ffffff; font-size: 28px; margin: 0; font-weight: 700;">
                        🏡 Welcome to PropFlow
                    </h1>
                    <p style="color: #f0fdf4; margin: 10px 0 0 0; font-size: 16px;">
                        Your Property Journey Starts Here
                    </p>
                </td>
            </tr>
            <tr>
                <td style="padding: 40px 30px;">
                    <h2 style="color: #1f2937; font-size: 24px; margin: 0 0 20px 0;">
                        Thank you, ${leadName}!
                    </h2>
                    <p style="color: #6b7280; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
                        We've received your inquiry about ${propertyType === 'buy' ? 'purchasing' : 'renting'} a property. 
                        Our expert agents will review your requirements and get back to you within 24 hours with 
                        personalized property recommendations.
                    </p>
                    
                    <div style="background-color: #f0fdf4; padding: 20px; border-radius: 8px; margin: 20px 0;">
                        <h3 style="color: #059669; font-size: 18px; margin: 0 0 10px 0;">What happens next?</h3>
                        <ul style="color: #374151; margin: 0; padding-left: 20px;">
                            <li style="margin-bottom: 8px;">Our AI system is already matching you with suitable properties</li>
                            <li style="margin-bottom: 8px;">You'll receive a personalized email within 24 hours</li>
                            <li style="margin-bottom: 8px;">A dedicated agent will contact you to schedule viewings</li>
                        </ul>
                    </div>
                    
                    <div style="text-align: center; margin: 30px 0;">
                        <a href="#" style="background-color: #10b981; color: #ffffff; padding: 15px 30px; text-decoration: none; border-radius: 8px; font-weight: 600; display: inline-block;">
                            Browse Featured Properties
                        </a>
                    </div>
                    
                    <p style="color: #9ca3af; font-size: 14px; text-align: center; margin: 20px 0 0 0;">
                        Questions? Reply to this email or call us at (555) 123-4567
                    </p>
                </td>
            </tr>
            <tr>
                <td style="padding: 20px 30px; text-align: center; background-color: #f9fafb; border-top: 1px solid #e5e7eb;">
                    <p style="color: #6b7280; font-size: 12px; margin: 0;">
                        © 2024 PropFlow. All rights reserved.
                    </p>
                </td>
            </tr>
        </table>
    </body>
    </html>
  `;
}

export function generateAgentNotificationEmail(leadName: string, leadEmail: string, propertyType: string, budget: string, location: string): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Lead Alert - PropFlow</title>
    </head>
    <body style="margin: 0; padding: 0; font-family: 'Inter', Arial, sans-serif; background-color: #f8fafc;">
        <table cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; margin: 0 auto; background-color: #ffffff;">
            <tr>
                <td style="padding: 40px 30px; text-align: center; background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%);">
                    <h1 style="color: #ffffff; font-size: 28px; margin: 0; font-weight: 700;">
                        🚨 New Lead Alert
                    </h1>
                    <p style="color: #fecaca; margin: 10px 0 0 0; font-size: 16px;">
                        A new prospect is interested in your services
                    </p>
                </td>
            </tr>
            <tr>
                <td style="padding: 40px 30px;">
                    <h2 style="color: #1f2937; font-size: 24px; margin: 0 0 20px 0;">
                        Lead Details
                    </h2>
                    
                    <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
                        <table width="100%" style="border-collapse: collapse;">
                            <tr>
                                <td style="padding: 8px 0; color: #6b7280; font-weight: 600;">Name:</td>
                                <td style="padding: 8px 0; color: #1f2937;">${leadName}</td>
                            </tr>
                            <tr>
                                <td style="padding: 8px 0; color: #6b7280; font-weight: 600;">Email:</td>
                                <td style="padding: 8px 0; color: #1f2937;">${leadEmail}</td>
                            </tr>
                            <tr>
                                <td style="padding: 8px 0; color: #6b7280; font-weight: 600;">Property Type:</td>
                                <td style="padding: 8px 0; color: #1f2937;">${propertyType === 'buy' ? 'Purchase' : 'Rental'}</td>
                            </tr>
                            <tr>
                                <td style="padding: 8px 0; color: #6b7280; font-weight: 600;">Budget:</td>
                                <td style="padding: 8px 0; color: #1f2937;">${budget || 'Not specified'}</td>
                            </tr>
                            <tr>
                                <td style="padding: 8px 0; color: #6b7280; font-weight: 600;">Location:</td>
                                <td style="padding: 8px 0; color: #1f2937;">${location || 'Not specified'}</td>
                            </tr>
                        </table>
                    </div>
                    
                    <div style="text-align: center; margin: 30px 0;">
                        <a href="#" style="background-color: #10b981; color: #ffffff; padding: 15px 30px; text-decoration: none; border-radius: 8px; font-weight: 600; display: inline-block;">
                            View in Dashboard
                        </a>
                    </div>
                    
                    <p style="color: #6b7280; font-size: 14px; text-align: center; margin: 20px 0 0 0;">
                        Respond quickly to increase your conversion rate!
                    </p>
                </td>
            </tr>
        </table>
    </body>
    </html>
  `;
}

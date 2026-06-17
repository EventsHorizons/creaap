import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);

  constructor(private config: ConfigService) {}

  async sendPasswordReset(to: string, resetUrl: string) {
    const subject = 'Restablece tu contraseña en Creaap';
    const html = `
      <p>Hola,</p>
      <p>Recibimos una solicitud para restablecer la contraseña de tu cuenta Creaap.</p>
      <p><a href="${resetUrl}">Restablecer contraseña</a></p>
      <p>Si no solicitaste este cambio, ignora este mensaje. El enlace caduca en 1 hora.</p>
    `;
    const text = `Restablece tu contraseña en Creaap: ${resetUrl}`;

    await this.send({ to, subject, html, text });
  }

  private async send(options: SendEmailOptions) {
    const apiKey = this.config.get<string>('RESEND_API_KEY');
    const from = this.config.get('EMAIL_FROM', 'Creaap <noreply@creaap.app>');

    if (!apiKey) {
      if (this.config.get('NODE_ENV') !== 'production') {
        this.logger.log(`[dev] Email to ${options.to}: ${options.subject}`);
        return;
      }
      this.logger.warn('RESEND_API_KEY not configured; email not sent');
      return;
    }

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [options.to],
        subject: options.subject,
        html: options.html,
        text: options.text,
      }),
    });

    if (!res.ok) {
      const body = await res.text().catch(() => '');
      this.logger.error(`Resend error ${res.status}: ${body}`);
      throw new Error('Failed to send email');
    }
  }
}

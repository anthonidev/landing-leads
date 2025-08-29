export interface NewLeadNotificationData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
  project: string;
  createdAt: Date;
}

export const getNewLeadNotificationTemplate = (
  data: NewLeadNotificationData,
): string => {
  return `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Nuevo Lead Registrado</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #f5f5f5;
            line-height: 1.6;
        }
        .container {
            max-width: 600px;
            margin: 20px auto;
            background-color: #ffffff;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            overflow: hidden;
        }
        .header {
            background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%);
            color: white;
            padding: 30px 20px;
            text-align: center;
        }
        .header h1 {
            font-size: 28px;
            margin-bottom: 10px;
            font-weight: 600;
        }
        .header p {
            font-size: 16px;
            opacity: 0.9;
        }
        .content {
            padding: 30px 25px;
        }
        .lead-info {
            background-color: #f8f9fa;
            border-left: 4px solid #3498db;
            padding: 20px;
            margin: 20px 0;
            border-radius: 0 6px 6px 0;
        }
        .info-row {
            display: flex;
            margin-bottom: 12px;
            align-items: flex-start;
        }
        .info-row:last-child {
            margin-bottom: 0;
        }
        .label {
            font-weight: 600;
            color: #2c3e50;
            min-width: 120px;
            flex-shrink: 0;
        }
        .value {
            color: #34495e;
            word-break: break-word;
        }
        .project-badge {
            display: inline-block;
            background-color: #e74c3c;
            color: white;
            padding: 4px 12px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .message-box {
            background-color: #ffffff;
            border: 1px solid #e9ecef;
            border-radius: 6px;
            padding: 15px;
            margin-top: 8px;
            font-style: italic;
            color: #6c757d;
        }
        .footer {
            background-color: #f8f9fa;
            padding: 20px 25px;
            border-top: 1px solid #e9ecef;
            text-align: center;
            color: #6c757d;
            font-size: 14px;
        }
        .timestamp {
            color: #95a5a6;
            font-size: 12px;
            margin-top: 10px;
        }
        .cta-section {
            text-align: center;
            margin: 25px 0;
        }
        .cta-button {
            display: inline-block;
            background-color: #27ae60;
            color: white;
            text-decoration: none;
            padding: 12px 25px;
            border-radius: 5px;
            font-weight: 600;
            transition: background-color 0.3s;
        }
        .cta-button:hover {
            background-color: #229954;
        }
        @media (max-width: 600px) {
            .container {
                margin: 10px;
                border-radius: 0;
            }
            .content {
                padding: 20px 15px;
            }
            .info-row {
                flex-direction: column;
            }
            .label {
                min-width: auto;
                margin-bottom: 4px;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🏡 Nuevo Lead Registrado</h1>
            <p>Se ha registrado un nuevo prospecto en la plataforma</p>
        </div>

        <div class="content">
            <p>Hola equipo de desarrollo,</p>
            <p style="margin: 15px 0;">Se ha registrado un nuevo lead en el sistema con la siguiente información:</p>

            <div class="lead-info">
                <div class="info-row">
                    <span class="label">👤 Nombre:</span>
                    <span class="value">${data.firstName} ${data.lastName}</span>
                </div>
                <div class="info-row">
                    <span class="label">📧 Email:</span>
                    <span class="value"><a href="mailto:${data.email}" style="color: #3498db; text-decoration: none;">${data.email}</a></span>
                </div>
                <div class="info-row">
                    <span class="label">📱 Teléfono:</span>
                    <span class="value"><a href="tel:${data.phone}" style="color: #3498db; text-decoration: none;">${data.phone}</a></span>
                </div>
                <div class="info-row">
                    <span class="label">🏢 Proyecto:</span>
                    <span class="value"><span class="project-badge">${data.project}</span></span>
                </div>
                <div class="info-row">
                    <span class="label">💬 Mensaje:</span>
                    <div class="value">
                        <div class="message-box">
                            ${data.message || 'Sin mensaje adicional'}
                        </div>
                    </div>
                </div>
            </div>

            <div class="cta-section">
                <p style="margin-bottom: 15px; color: #7f8c8d;">Es recomendable contactar al prospecto lo antes posible</p>
                <a href="mailto:${data.email}" class="cta-button">✉️ Contactar Lead</a>
            </div>

            <div class="timestamp">
                📅 Registrado el: ${data.createdAt.toLocaleString('es-ES', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                  timeZone: 'America/Bogota',
                })}
            </div>
        </div>

        <div class="footer">
            <p><strong>Inmobiliaria Huertas</strong></p>
            <p>Sistema de Gestión de Leads</p>
            <p style="font-size: 12px; margin-top: 10px; opacity: 0.7;">
                Este es un mensaje automático del sistema. Por favor no responder a este email.
            </p>
        </div>
    </div>
</body>
</html>
  `.trim();
};

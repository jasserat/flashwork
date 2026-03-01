import { TAccount } from "@repo/db";

export const StatusAccountTemplate = ({ name, status, reason }: TAccount & { reason?: string }) => `
<!DOCTYPE html>
<html>
    <head>
        <style>
            body {
                font-family: Arial, sans-serif;
                background-color: #f4f4f4;
                margin: 0;
                padding: 0;
            }
            .email-container {
                max-width: 600px;
                margin: 20px auto;
                background-color: #ffffff;
                padding: 20px;
                border-radius: 8px;
                box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
            }
            .header {
                text-align: center;
                background-color: #ADEBD5;
                padding: 20px;
                border-top-left-radius: 8px;
                border-top-right-radius: 8px;
                color: #ffffff;
            }
            .header img {
                max-width: 150px;
                margin-bottom: 10px;
            }
            .content {
                padding: 20px;
            }
            .content p {
                line-height: 1.6;
                color: #333333;
            }
            .content .highlight {
                background-color: #f0f8ff;
                padding: 10px;
                border-radius: 4px;
                margin: 10px 0;
            }
            .footer {
                text-align: center;
                padding: 20px;
                background-color: #f9f9f9;
                border-bottom-left-radius: 8px;
                border-bottom-right-radius: 8px;
                color: #666666;
            }
        </style>
    </head>
    <body>
        <table
            class="email-container"
            align="center"
            cellpadding="0"
            cellspacing="0"
            style="
                width: 100%;
                max-width: 600px;
                background-color: #ffffff;
                border-radius: 8px;
                box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
            "
        >
            <tr>
                <td
                    class="header"
                    style="
                        background-color: #ADEBD5;
                        padding: 20px;
                        text-align: center;
                        color: #ffffff;
                        border-top-left-radius: 8px;
                        border-top-right-radius: 8px;
                    "
                >
                    <img
                        src="cid:logo"
                        alt="Logo de SYSTÉME DE CLASSEMENT"
                        style="max-width: 150px; margin-bottom: 10px"
                    />
                    <h1 style="margin: 0">Mettre à jour de votre compte</h1>
                </td>
            </tr>
            <tr>
                <td class="content" style="padding: 20px">
                    <p>Bonjour, ${name}</p>
                    ${message({ status, reason })}
                    <p>Cordialement,<br />L'équipe de SYSTÉME DE CLASSEMENT</p>
                </td>
            </tr>
            <tr>
                <td
                    class="footer"
                    style="
                        padding: 20px;
                        text-align: center;
                        background-color: #f9f9f9;
                        color: #666666;
                        border-bottom-left-radius: 8px;
                        border-bottom-right-radius: 8px;
                    "
                >
                    <p style="margin: 0">&copy; 2024 SYSTÉME DE CLASSEMENT. Tous droits réservés.</p>
                </td>
            </tr>
        </table>
    </body>
</html>

`;

const pending = `
<p>Votre compte est actuellement en <strong>attente</strong>. Cela signifie que votre compte a été temporairement suspendu. Nous examinons actuellement votre compte et déciderons bientôt s'il peut être réactivé ou s'il sera bloqué.</p>
<p>Nous vous remercions de votre patience et vous tiendrons informé de toute mise à jour.</p>`;
const available = `
<p>Nous sommes heureux de vous informer que votre compte est maintenant <strong>disponible</strong>. Vous pouvez désormais accéder à toutes les fonctionnalités de notre site web sans aucune restriction.</p>
<p>Si vous avez des questions ou des préoccupations, n'hésitez pas à nous contacter.</p>`;
const blocked = (reason?: string) => `
    <p>Nous regrettons de vous informer que votre compte a été <strong>bloqué</strong>. Cette décision a été prise en raison de ${reason}.</p>
    <p>Si vous pensez qu'il s'agit d'une erreur ou si vous souhaitez plus d'informations, veuillez nous contacter.</p>
`;
const message = ({ reason, status }: { status: TAccount["status"]; reason?: string }) => {
    switch (status) {
        case "AVAILABLE":
            return available;
        case "PENDING":
            return pending;
        case "BLOCKED":
            return blocked(reason);
    }
};

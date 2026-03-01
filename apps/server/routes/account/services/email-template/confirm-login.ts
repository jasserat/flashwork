interface IConfirmLoginTemplate {
     code: string;
     url: string;
     name: string;
}
export const confirmLoginTemplate = ({ ...props }: IConfirmLoginTemplate) => `
<!DOCTYPE html>
<html lang="fr">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Email de Confirmation</title>
        <style>
            body {
                font-family: Arial, sans-serif;
                background-color: #f4f4f4;
                margin: 0;
                padding: 0;
            }
            table {
                width: 100%;
                max-width: 600px;
                margin: 0 auto;
                background-color: #ffffff;
                padding: 20px;
                border-radius: 8px;
                box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
            }
            .header {
                text-align: center;
                padding-bottom: 20px;
            }
            .header h1 {
                color: #333333;
                margin: 0;
            }
            .content {
                font-size: 16px;
                line-height: 1.5;
                color: #333333;
            }
            .content p {
                margin: 10px 0;
            }
            .code {
                display: inline-block;
                background-color: #e0e0e0;
                padding: 10px;
                font-size: 20px;
                letter-spacing: 2px;
                margin: 20px 0;
                text-align: center;
                border-radius: 4px;
            }
            .button {
                display: inline-block;
                padding: 10px 20px;
                background-color: #4caf50;
                color: #ffffff;
                text-decoration: none;
                border-radius: 4px;
                text-align: center;
                margin-top: 20px;
            }
            .footer {
                text-align: center;
                font-size: 14px;
                color: #777777;
                padding-top: 20px;
            }
        </style>
    </head>
    <body>
        <table>
            <tr class="header">
                <td>
                    <h1>Confirmation Requise</h1>
                </td>
            </tr>
            <tr class="content">
                <td>
                    <p>Bonjour ${props.name},</p>
                    <p>
                        Merci pour votre récente tentative de connexion à votre compte. Pour renforcer la sécurité de votre compte, nous vous invitons à entrer le code de vérification à usage unique suivant :
                    </p>
                    <p class="code">${props.code}</p>

                </td>
            </tr>
            <tr class="content">
                <td>
                    <p>Sécurité renforcée par The Web is Mine</p>
                    <p>
                        Chez The Web is Mine (<a href="https://thewebismine.ca/">https://thewebismine.ca/</a>), nous nous engageons à protéger vos informations personnelles avec les plus hauts standards de sécurité. Nos systèmes sont équipés des dernières technologies de chiffrement et de protection contre les cybermenaces, garantissant ainsi que vos données restent en sécurité.
                    </p>
                    <p>
                        Si vous n'avez pas tenté de vous connecter, veuillez ignorer cet e-mail et aucune action ne sera requise de votre part.
                    </p>
                    <p>Merci beaucoup pour votre confiance !</p>
                </td>
            </tr>
            <tr class="footer">
                <td>
                    <p>Cordialement,</p>
                    <p>L'équipe de sécurité</p>
                    <p>The Web is Mine</p>
                </td>
            </tr>
        </table>
    </body>
</html>

`;
// <p>Veuillez cliquer sur le bouton ci-dessous et entrer ce code pour confirmer votre identité :</p>
// <p><a class="button" href="${props.url}" target="_blank">Confirmer Maintenant</a></p>

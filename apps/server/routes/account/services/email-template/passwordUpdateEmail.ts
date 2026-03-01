interface IPasswordUpdateMailTemplate {
    code: string;
    email: string;
}

export const passwordUpdateMailTemplate = ({ code, email }: IPasswordUpdateMailTemplate) => `
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Réinitialisation de mot de passe</title>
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
                <h1>Réinitialisation de mot de passe</h1>
            </td>
        </tr>
        <tr class="content">
            <td>
                <p>Bonjour,</p>
                <p>Une demande de réinitialisation de mot de passe a été effectuée pour l'adresse suivante : <strong>${email}</strong>.</p>
                <p>Veuillez entrer le code de vérification suivant pour poursuivre :</p>
                <p class="code">${code}</p>
                <p>Si vous n'avez pas fait cette demande, vous pouvez ignorer cet email.</p>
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

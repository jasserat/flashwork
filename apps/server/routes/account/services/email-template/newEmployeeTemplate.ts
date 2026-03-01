interface INewEmployeeTemplate {
    name: string;
    email: string;
    enterprise: string;
    url: string;
}

export const newEmployeeTemplate = ({ name, email, enterprise, url }: INewEmployeeTemplate) => `
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8" />
    <title>Nouveau Employé Ajouté</title>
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
            margin: auto;
            background-color: #ffffff;
            padding: 20px;
            border-radius: 8px;
        }
        h1 {
            color: #333;
            text-align: center;
        }
        .info {
            font-size: 16px;
            color: #333;
        }
        .info p {
            margin: 10px 0;
        }
        .button {
            display: inline-block;
            background-color: #4caf50;
            color: white;
            padding: 10px 20px;
            margin-top: 20px;
            text-decoration: none;
            border-radius: 5px;
        }
        .footer {
            text-align: center;
            font-size: 14px;
            color: #777;
            padding-top: 20px;
        }
    </style>
</head>
<body>
    <table>
        <tr><td><h1>🎉 Nouveau Employé Ajouté</h1></td></tr>
        <tr>
            <td class="info">
                <p>Un nouvel employé a été ajouté à l'entreprise <strong>${enterprise}</strong>.</p>
                <p><strong>Nom :</strong> ${name}</p>
                <p><strong>Email :</strong> ${email}</p>
                <p>Vous pouvez consulter son profil ou lui assigner des tâches en cliquant ci-dessous.</p>
                <a href="${url}" class="button" target="_blank">Voir le profil</a>
            </td>
        </tr>
        <tr><td class="footer">Notification automatique de Flashwork</td></tr>
    </table>
</body>
</html>
`;

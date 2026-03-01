interface IHourlyRateChangeTemplate {
    name: string;
    email: string;
    oldRate: string;
    newRate: string;

    url: string;
}

export const hourlyRateChangeTemplate = ({
    name,
    email,
    oldRate,
    newRate,

    url,
}: IHourlyRateChangeTemplate) => `
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8" />
    <title>Modification du Taux Horaire</title>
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
        .badge {
            background-color: #eeeeee;
            padding: 8px 12px;
            border-radius: 5px;
            font-weight: bold;
            display: inline-block;
            margin: 5px 0;
        }
        .button {
            display: inline-block;
            background-color: #2196f3;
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
        <tr>
            <td><h1>⚠️ Taux Horaire Modifié</h1></td>
        </tr>
        <tr>
            <td class="info">
                <p>Le taux horaire de <strong>${name}</strong> (<a href="mailto:${email}">${email}</a>) a été modifié.</p>
                <p>Ancien taux : <span class="badge">${oldRate} CAD</span></p>
                <p>Nouveau taux : <span class="badge">${newRate} CAD</span></p>
                <p>Consultez le profil pour plus de détails :</p>
                <a href="${url}" class="button" target="_blank">Voir le profil</a>
            </td>
        </tr>
        <tr>
            <td class="footer">Notification automatique de Flashwork</td>
        </tr>
    </table>
</body>
</html>
`;

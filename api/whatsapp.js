export default function handler(req, res) {
  const phone = '237691862447';
  const defaultText = "Bonjour Global Softworks Innovation ! Je fais suite à l'e-mail que vous m'avez envoyé.";
  const text = req.query.text || defaultText;

  const encodedText = encodeURIComponent(text);
  const appUrl = `whatsapp://send?phone=${phone}&text=${encodedText}`;
  const webUrl = `https://wa.me/${phone}?text=${encodedText}`;

  // Page pont intelligente : déclenche l'app native sur smartphone et propose le repli web
  const html = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Redirection vers WhatsApp — Global Softworks Innovation</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      background: #0B2A6B;
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100vh;
      margin: 0;
      padding: 20px;
      text-align: center;
      box-sizing: border-box;
    }
    .card {
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.15);
      backdrop-filter: blur(10px);
      border-radius: 24px;
      padding: 32px 24px;
      max-width: 420px;
      width: 100%;
      box-shadow: 0 20px 40px rgba(0,0,0,0.3);
    }
    .spinner {
      width: 48px;
      height: 48px;
      border: 4px solid rgba(255, 255, 255, 0.2);
      border-top-color: #25D366;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 20px;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    h2 {
      margin: 0 0 10px;
      font-size: 20px;
      font-weight: 800;
    }
    p {
      color: #94a3b8;
      font-size: 14px;
      line-height: 1.5;
      margin: 0 0 24px;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      background: #25D366;
      color: #ffffff;
      font-weight: bold;
      text-decoration: none;
      padding: 14px 28px;
      border-radius: 50px;
      font-size: 14px;
      box-shadow: 0 4px 15px rgba(37, 211, 102, 0.4);
      transition: transform 0.2s;
    }
    .btn:active {
      transform: scale(0.97);
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="spinner"></div>
    <h2>Ouverture de WhatsApp...</h2>
    <p>Nous vous redirigeons directement vers la discussion avec notre équipe technique.</p>
    <a id="waBtn" href="${appUrl}" class="btn">
      Ouvrir WhatsApp maintenant
    </a>
  </div>

  <script>
    // 1. Tente d'ouvrir directement l'application native sur le téléphone
    window.location.href = "${appUrl}";

    // 2. Si après 1.5s l'app ne s'est pas ouverte (ex: ordinateur ou app absente), bascule sur wa.me
    setTimeout(function() {
      var btn = document.getElementById('waBtn');
      if (btn) {
        btn.href = "${webUrl}";
      }
      window.location.href = "${webUrl}";
    }, 1500);
  </script>
</body>
</html>`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  return res.status(200).send(html);
}

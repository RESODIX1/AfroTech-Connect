import express from "express";
import { createServer as createViteServer } from "vite";
import { Resend } from "resend";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes FIRST
  app.post("/api/checkout", async (req, res) => {
    try {
      const { email, name, total, items } = req.body;
      
      if (!process.env.RESEND_API_KEY) {
        // Fallback or error if no API key
        console.warn("RESEND_API_KEY is not set. Simulating email send.");
        return res.json({ success: true, simulated: true });
      }

      const resend = new Resend(process.env.RESEND_API_KEY);
      
      const itemsList = items.map((item: any) => 
        `- ${item.name} (x${item.quantity}) : ${item.price}`
      ).join('\n');

      const { data, error } = await resend.emails.send({
        from: 'Acme <onboarding@resend.dev>', // Resend test email
        to: [email],
        subject: 'Confirmation de votre commande',
        html: `
          <h1>Merci pour votre commande, ${name} !</h1>
          <p>Votre paiement de <strong>${total.toLocaleString('fr-FR')} FCFA</strong> a été validé avec succès.</p>
          <h2>Détails de la commande :</h2>
          <pre>${itemsList}</pre>
          <p>À très bientôt sur notre boutique !</p>
        `,
      });

      if (error) {
        console.error("Resend error:", error);
        // Ne pas bloquer la commande si l'email échoue (ex: restriction de domaine non vérifié sur Resend)
        return res.json({ success: true, emailError: error.message });
      }

      res.json({ success: true, data });
    } catch (err: any) {
      console.error("Checkout error:", err);
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    app.use(express.static("dist"));
    app.get("*", (req, res) => {
      res.sendFile("dist/index.html", { root: "." });
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

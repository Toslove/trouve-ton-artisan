import express from "express";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const isProduction = process.env.NODE_ENV === "production";

const distPath = fileURLToPath(
  new URL("../dist/", import.meta.url)
);

const artisans = JSON.parse(
  readFileSync(
    new URL("../src/data/artisans.json", import.meta.url),
    "utf8"
  )
);

app.disable("x-powered-by");

if (isProduction) {
  app.set("trust proxy", 1);
}

app.use(express.json({ limit: "10kb" }));

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: "Trop de tentatives. Veuillez réessayer plus tard."
  }
});

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "127.0.0.1",
  port: Number(process.env.SMTP_PORT || 1025),
  secure: process.env.SMTP_SECURE === "true",
  requireTLS: isProduction && process.env.SMTP_SECURE !== "true",
  connectionTimeout: 10000,
  greetingTimeout: 10000,
  socketTimeout: 15000,

  ...(process.env.SMTP_USER && process.env.SMTP_PASS
    ? {
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS
        }
      }
    : {})
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok"
  });
});

app.post("/api/contact", contactLimiter, async (req, res) => {
  const { artisanId, name, subject, message } = req.body || {};

  const artisan = artisans.find(
    (item) => String(item.id) === String(artisanId)
  );

  if (!artisan) {
    return res.status(404).json({
      message: "Artisan introuvable."
    });
  }

  if (
    typeof name !== "string" ||
    typeof subject !== "string" ||
    typeof message !== "string"
  ) {
    return res.status(400).json({
      message: "Données invalides."
    });
  }

  if (
    !name.trim() ||
    !subject.trim() ||
    !message.trim() ||
    name.length > 100 ||
    subject.length > 150 ||
    message.length > 2000 ||
    /[\r\n]/.test(subject)
  ) {
    return res.status(400).json({
      message: "Veuillez vérifier les champs du formulaire."
    });
  }

  if (
    !process.env.SMTP_HOST ||
    !process.env.SMTP_PORT ||
    !process.env.MAIL_FROM ||
    !process.env.MAIL_TO
  ) {
    return res.status(503).json({
      message: "Le service de messagerie est temporairement indisponible."
    });
  }

  try {
    await transporter.sendMail({
      from: process.env.MAIL_FROM,
      to: process.env.MAIL_TO,
      subject: `Contact artisan : ${subject.trim()}`,
      text: [
        `Artisan : ${artisan.name}`,
        `Destinataire prévu : ${artisan.email}`,
        `Nom : ${name.trim()}`,
        `Objet : ${subject.trim()}`,
        "",
        message.trim()
      ].join("\n")
    });

    return res.status(200).json({
      message: "Votre message a bien été envoyé."
    });
  } catch (error) {
    console.error("Erreur SMTP :", error.message);

    return res.status(500).json({
      message: "Impossible d'envoyer le message actuellement."
    });
  }
});

// Gestion des routes API inconnues
app.use("/api", (req, res) => {
  res.status(404).json({
    message: "Route API introuvable."
  });
});

// Distribution des fichiers React compilés
app.use(express.static(distPath));

// Gestion des routes React après actualisation
app.get("/{*splat}", (req, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});

const HOST = isProduction ? "0.0.0.0" : "127.0.0.1";

app.listen(PORT, HOST, () => {
  console.log(`Serveur disponible sur http://${HOST}:${PORT}`);
});
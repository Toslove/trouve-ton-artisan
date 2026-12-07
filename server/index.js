import express from "express";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import { readFileSync } from "node:fs";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

const artisans = JSON.parse(
  readFileSync(
    new URL("../src/data/artisans.json", import.meta.url),
    "utf8"
  )
);

app.disable("x-powered-by");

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
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false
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

app.listen(PORT, "127.0.0.1", () => {
  console.log(`Serveur disponible sur http://localhost:${PORT}`);
});
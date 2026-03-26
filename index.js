import express from "express";
import admin from "firebase-admin";

const app = express();
app.use(express.json());

admin.initializeApp({
  credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT))
});

app.post("/send-push", async (req, res) => {
  try {
    const tokens = req.body.tokens;

    const response = await admin.messaging().sendEachForMulticast({
      tokens,
      notification: {
        title: "Controle Solidário",
        body: "Pequenos gestos, grandes sorrisos."
      }
    });

    res.send(response);

  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.listen(3000, () => console.log("Rodando 🚀"));

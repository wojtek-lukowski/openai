import admin from "firebase-admin";
// import serviceAccount from "./serviceAccountKey.json" with { type: 'json' }; //local

const serviceAccount = JSON.parse(process.env.SERVICE_ACCOUNT); //deployment

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

export default db;

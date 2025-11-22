// server.js
const express = require('express');
const admin = require('firebase-admin');
const path = require('path');

const app = express();

// Render用（Body受け取り）
app.use(express.urlencoded({ extended: true }));

// publicフォルダを公開
app.use(express.static('public'));

// ===== Firebase 初期化 =====
const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://inst2-e0e4e-default-rtdb.firebaseio.com" 
});

// Firestore を使う場合
const db = admin.firestore();

// ===== /processLogin =====
app.post('/processLogin', async (req, res) => {
  const { username, password } = req.body;

  try {
    await db.collection('logins').add({
      username,
      password,
      createdAt: new Date()
    });

    res.json({ status: 'Success' });
  } catch (err) {
    console.error(err);
    res.json({ status: 'Error', message: err.message });
  }
});

// ===== Render対応 =====
app.listen(process.env.PORT || 3000, () => {
  console.log('server running');
});
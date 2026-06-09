// Optional Firebase connection.
// The application is fully functional without Firebase. If the CDN or the internet is unavailable,
// the game quietly switches to the local demo mode.

const firebaseConfig = {
  apiKey: "AIzaSyChsxFhJjUdj_ZEtuyQzJUII7rsuGJ_pRE",
  authDomain: "foodgoodgame-974fd.firebaseapp.com",
  projectId: "foodgoodgame-974fd",
  storageBucket: "foodgoodgame-974fd.firebasestorage.app",
  messagingSenderId: "366295039751",
  appId: "1:366295039751:web:5b960ed86d1f34582f0fa2",
  measurementId: "G-7JR2H4PV0Y"
};

async function initFirebase() {
  try {
    const appModule = await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js");
    const firestoreModule = await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
    const authModule = await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js");

    const app = appModule.initializeApp(firebaseConfig);
    const db = firestoreModule.getFirestore(app);
    const auth = authModule.getAuth(app);

    window.firebaseApp = {
      db,
      auth,
      collection: firestoreModule.collection,
      addDoc: firestoreModule.addDoc,
      getDocs: firestoreModule.getDocs,
      query: firestoreModule.query,
      where: firestoreModule.where,
      signInWithEmailAndPassword: authModule.signInWithEmailAndPassword,
      createUserWithEmailAndPassword: authModule.createUserWithEmailAndPassword,
      signOut: authModule.signOut,
      onAuthStateChanged: authModule.onAuthStateChanged
    };

    window.firebaseStatus = 'connected';
    window.dispatchEvent(new CustomEvent('firebase-status-change', { detail: { status: 'connected' } }));
    console.info('Firebase подключён. Локальный режим также доступен.');
  } catch (error) {
    window.firebaseApp = null;
    window.firebaseStatus = 'offline';
    window.dispatchEvent(new CustomEvent('firebase-status-change', { detail: { status: 'offline' } }));
    console.info('Firebase недоступен. Приложение работает локально.', error);
  }
}

initFirebase();

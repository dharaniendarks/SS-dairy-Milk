// ================= FIREBASE IMPORTS =================
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/9.15.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/9.15.0/firebase-firestore.js";

// ================= FIREBASE CONFIG =================
const firebaseConfig = {
  apiKey: "AIzaSyAVlCXQ8qvPGITLElUaes_5pagzAc8OlWI",
  authDomain: "ss-dairy-milk.firebaseapp.com",
  projectId: "ss-dairy-milk",
  storageBucket: "ss-dairy-milk.appspot.com",
  messagingSenderId: "533258080379",
  appId: "1:533258080379:web:df8e5243b1ae8d4d5ed2de"
};

// ================= INITIALIZE =================
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// ================= ELEMENTS =================
const loginBtn = document.getElementById("btn-login");
const profileMenu = document.getElementById("nav-profile");
const displayName = document.getElementById("display-name");

// ================= AUTH STATE =================
onAuthStateChanged(auth, async (user) => {
  if (!user) {
    // 🔓 USER LOGGED OUT
    loginBtn.classList.remove("hidden");
    profileMenu.classList.add("hidden");
    displayName.textContent = "Member";
    return;
  }

  // 🔐 USER LOGGED IN
  loginBtn.classList.add("hidden");
  profileMenu.classList.remove("hidden");

  try {
    // Fetch user data from Firestore
    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {
      const userData = userSnap.data();

      // ✅ SHOW NAME
      displayName.textContent = userData.Name || "Member";

      // (Optional) Role usage
      console.log("User Role:", userData.Role || "User");
    } else {
      displayName.textContent = "Member";
    }

  } catch (error) {
    console.error("Error loading user data:", error);
    displayName.textContent = "Member";
  }
});

// ================= LOGIN BUTTON =================
loginBtn?.addEventListener("click", () => {
  window.location.href = "user_authentication.html";
});

// ================= LOGOUT (PROFILE CLICK) =================
profileMenu?.addEventListener("click", async () => {
  try {
    await signOut(auth);
    localStorage.clear(); // optional cleanup
    window.location.href = "user_authentication.html";
  } catch (error) {
    console.error("Logout failed:", error);
  }
});

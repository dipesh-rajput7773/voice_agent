# Voice Agent (AI Receptionist Live Demo)

A premium, interactive AI Receptionist web application that integrates seamlessly with Vapi Voice Agents. Designed with elegant aesthetics, responsive glassmorphism styles, and animated interaction states.

To prevent keys from being exposed in public version control, the application uses a **Vercel Serverless Function** to securely retrieve credentials on the backend.

---

## 🛠️ Project Structure

```text
├── api/
│   └── config.js        # Vercel Serverless Function to fetch credentials securely
├── .env.example         # Template for environment configuration
├── .gitignore           # File to ignore credentials/secrets in git
├── index.html           # Main user interface and client side application
└── README.md            # Project documentation and setup guide
```

---

## 🚀 Setup & Local Development

### 1. Configure Credentials

Create a `.env` file in the root directory and add your credentials:

```bash
VAPI_PUBLIC_KEY="your_vapi_public_key_here"
ASSISTANT_ID="your_assistant_id_here"
```

### 2. Local Testing

Since this project uses Serverless Functions in `/api/config.js`, we recommend using the **Vercel CLI** to run both the frontend and the serverless functions locally:

1. Install Vercel CLI globally (if you haven't already):
   ```bash
   npm install -g vercel
   ```
2. Start the local development server:
   ```bash
   vercel dev
   ```
   This will automatically spin up the frontend on `http://localhost:3000` (or similar) and serve the serverless functions properly while loading variables from your `.env` file.

---

## ☁️ Deployment to Vercel

When deploying this project to Vercel, you do **not** need any build command or custom framework settings. It works out-of-the-box as a static page with serverless backend APIs.

### Steps to Deploy:

1. **Push code to GitHub:**
   Commit all files (Git automatically ignores `.env` files thanks to `.gitignore`).
2. **Import to Vercel:**
   Go to the Vercel Dashboard, select "New Project", and import your `voice_agent` repository.
3. **Configure Environment Variables:**
   Under **Settings → Environment Variables** in Vercel, add the following two key-value pairs:
   - `VAPI_PUBLIC_KEY` = *Your Vapi Public Key*
   - `ASSISTANT_ID` = *Your Vapi Assistant ID*
4. **Deploy!** 🚀
   Once deployed, Vercel will automatically host the application. The front-end will fetch the keys dynamically from the environment securely.

---

## ⚡ Key Features

- **Micro-Animations:** Fluid pulsing animations while connecting and during active calls.
- **Dynamic Transcript:** Real-time speech-to-text transcript shown on the interface.
- **Responsive Layout:** Exquisite, premium styling utilizing HSL tailored colors and Outfit typography.
- **Secure Architecture:** Clean separation of concerns with Vercel serverless configurations.

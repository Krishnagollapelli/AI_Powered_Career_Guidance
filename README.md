# AI Career Guidance & Mentorship Platform 🚀

An AI-powered career navigator designed to guide users from confusion to clarity. The platform evaluates users' backgrounds, identifies skill gaps, constructs interactive step-by-step learning roadmaps, and offers context-aware AI mentorship.

---

## 🌟 Key Features

1. **AI-Powered Assessments**
   - Evaluates your skills, learning style, and goals.
   - Determines your career mindset (Growth, Analytical, etc.) to tailor the mentoring experience.

2. **Interactive Career Roadmaps**
   - Custom phase-by-phase learning paths for 5 major domains:
     - **Software Engineering**
     - **Healthcare & Medicine**
     - **Business & Commerce**
     - **Creative Arts & Design**
     - **Science & Research**
   - Clickable phases listing specific skills to develop, key milestones, and recommended learning resources.

3. **Skill Gap Analysis**
   - Compares your current experience level and graduation status against modern industry trends to highlight exactly what you need to study.

4. **24/7 AI Mentor Chatbot**
   - Context-aware chatbot that knows your domain, current learning phase, and achievements to offer personalized motivation and guidance.

---

## 🛠️ Technology Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Styling**: [TailwindCSS](https://tailwindcss.com/) & [Lucide Icons](https://lucide.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **AI Engine**: [Groq API](https://groq.com/) (using the ultra-fast `llama-3.3-70b-versatile` model)
- **Database / Auth**: [Firebase](https://firebase.google.com/) (ready for auth and cloud firestore)

---

## ⚙️ Environment Configuration

The application uses environment variables for AI and Firebase services. Create a `.env.local` or `.env` file at the root of your project:

```env
# Groq AI Key (Required)
GROQ_API_KEY=your_groq_api_key_here

# Firebase configuration (Required if using Firebase features)
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain_here
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_firebase_project_id_here
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket_here
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id_here
NEXT_PUBLIC_FIREBASE_APP_ID=your_firebase_app_id_here
```
> Refer to [.env.example](file:///K:/Downloads/AI_Career_Guidance-main/.env.example) for a quick copy-paste template.

---

## 💻 How to Run Locally

1. **Clone the repository** (or navigate to the project directory)
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Start the development server**:
   ```bash
   npm run dev
   ```
4. **Open in browser**:
   Go to [http://localhost:3000](http://localhost:3000)

---

## ☁️ Deploying to Vercel

This project is fully compatible with Vercel deployment:

1. Push your code to a GitHub, GitLab, or Bitbucket repository.
2. Import the project into the [Vercel Dashboard](https://vercel.com).
3. Under **Environment Variables**, add:
   - `GROQ_API_KEY` (with your Groq token)
   - Add your Firebase variables (if active).
4. Click **Deploy**. Vercel will build and serve the application globally.

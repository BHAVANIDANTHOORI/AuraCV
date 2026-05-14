# AuraCV - Smart AI Resume Builder

A premium, production-ready full-stack Resume and Cover Letter builder. This repository currently contains the **fully functional frontend UI**, ready to be deployed instantly, with advanced mock AI interactions and local storage persistence.

## Features (Frontend Complete)
- **Live Resume Builder**: Multi-step, accordion-style form with live PDF preview.
- **ATS Analyzer**: Drag & drop PDF uploading with client-side text extraction (PDF.js) and match scoring.
- **Cover Letter AI**: Mock AI integration to generate cover letters from Job Descriptions.
- **Omnipresent AI Chat**: Slide-out assistant panel accessible anywhere in the app.
- **Premium UI/UX**: Notion-style design, Dark Mode toggle, skeleton loaders, empty states, and toast notifications.
- **Stateful Mock Backend**: Uses `localStorage` to simulate a real database for persistent sessions and saved resumes.

## Tech Stack
- **Frontend**: HTML5, CSS3 (Variables, Flex/Grid), Vanilla JavaScript
- **Backend (Router)**: Python Flask (Serves templates)
- **Libraries**: `html2pdf.js`, `pdf.js`, FontAwesome

## Local Development (Running the App)

1. **Install Python**: Ensure you have Python 3.8+ installed.
2. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```
3. **Run the Flask Server**:
   ```bash
   python app.py
   ```
4. **View**: Open your browser to `http://127.0.0.1:5000`

## Deployment Instructions

Since this phase is focused purely on a static/frontend experience served via Flask, you can deploy it easily to any platform that supports Python, such as **Render**, **Heroku**, or **Vercel**.

### Deploying to Render
1. Create a new "Web Service" on [Render.com](https://render.com/).
2. Connect your GitHub repository.
3. **Build Command**: `pip install -r requirements.txt`
4. **Start Command**: `gunicorn app:app`
5. Render will give you a live URL. The local storage mocks will work perfectly in the browser for all your visitors!

## Next Steps (Backend Integration)
The next major phase of this project will involve:
- Connecting to **Supabase** for real PostgreSQL database storage and secure User Authentication.
- Creating secure Python endpoints to communicate with the **Google Gemini API** or **OpenAI API** to replace the mock frontend logic with actual Generative AI.

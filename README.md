# Prashanth Billa: AI Engineer Portfolio

My personal portfolio, with interactive demos of my generative AI and multi-agent projects.

**Live site: [prashanth-billa.vercel.app](https://prashanth-billa.vercel.app/)**

[![Home page of the portfolio](docs/preview.jpg)](https://prashanth-billa.vercel.app/)

## What you can try

- **Ask my resume:** type a question and see the closest passages from my resume, with a map of the matches. It is TF-IDF keyword search running in the browser. It finds passages and does not generate answers.
- **ClaimGuard AI demo:** pick one of seven sample insurance claims and watch the agents check it. These are saved results from the real app, run on synthetic claims.
- **Ticket flow:** a simplified animation of how a support ticket moves through guardrails, retrieval and resolution steps.

## Featured projects

| Project | What it does | Links |
|---|---|---|
| **ClaimGuard AI** | LangGraph agents that validate medical insurance claims and detect fraud | [Live app](https://claimguard-ai-lyun.onrender.com), [Code](https://github.com/billaprashanth/ClaimGuard-AI) |
| **AI Interview Coach** | Three AI interviewers that question a resume and give a hire or no-hire report | [Code](https://github.com/billaprashanth/ai-interview-coach) |
| **Code Authorship Detection** | Separates AI-generated code from human-written code | [Code](https://github.com/billaprashanth/GenAI-Code-Authorship-Project) |
| **AI Personal Health Assistant** | FastAPI and React app with an ML symptom checker | [Code](https://github.com/billaprashanth/ai-personal-health-assistant) |
| **Image Super-Resolution** | TensorFlow GAN served through a Flask web app | [Code](https://github.com/billaprashanth/image-super-resolution-GAN) |

## Built with

HTML, CSS and plain JavaScript, with Canvas for the animated graphics. There are no frameworks, libraries or build step. The site works on phones and respects the reduced-motion setting. It is hosted on Vercel.

## Run it locally

```bash
git clone https://github.com/billaprashanth/Prashanth_Portfolio.git
cd Prashanth_Portfolio
python -m http.server 8000
```

Then open http://localhost:8000.

## Files

```
index.html                   Page content
style.css                    Design and layout
main.js                      Animations, resume search and claim demo
claims.js                    Saved ClaimGuard AI results
Prashanth_Billa_Resume.pdf   Resume linked from the site
fonts/, img/                 Typeface and images
docs/                        README screenshot
package.json                 Sets the Node.js version for Vercel
```

To change what the resume search knows, edit the `DOCS` list in `main.js`.

## Deployment

Vercel deploys every push to `main` automatically.

## Contact

- [Contact section of the site](https://prashanth-billa.vercel.app/#contact)
- [LinkedIn](https://www.linkedin.com/in/prashanth-billa-566020348)
- [GitHub](https://github.com/billaprashanth)

The typeface is Anek Latin by Ek Type, under the SIL Open Font License.

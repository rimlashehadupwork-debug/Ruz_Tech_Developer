<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>RuzTechDeveloper — README</title>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;900&display=swap');

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        :root {
            --bg-primary: #0a0a0f;
            --bg-secondary: #12121a;
            --accent-cyan: #00f0ff;
            --accent-purple: #b829dd;
            --accent-gold: #ffd700;
            --text-primary: #ffffff;
            --text-secondary: #a0a0b0;
            --surface: rgba(255, 255, 255, 0.05);
        }

        html {
            scroll-behavior: smooth;
        }

        body {
            font-family: 'Inter', sans-serif;
            background: var(--bg-primary);
            color: var(--text-primary);
            overflow-x: hidden;
            line-height: 1.6;
        }

        /* Three.js Canvas Background */
        #canvas-container {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 0;
            pointer-events: none;
        }

        /* Scroll Progress Bar */
        .progress-bar {
            position: fixed;
            top: 0;
            left: 0;
            height: 3px;
            background: linear-gradient(90deg, var(--accent-cyan), var(--accent-purple));
            z-index: 1000;
            transition: width 0.1s;
        }

        /* Navigation */
        nav {
            position: fixed;
            top: 0;
            width: 100%;
            z-index: 100;
            background: rgba(10, 10, 15, 0.8);
            backdrop-filter: blur(20px);
            border-bottom: 1px solid rgba(255, 255, 255, 0.05);
            padding: 1rem 2rem;
        }

        nav .nav-content {
            max-width: 1200px;
            margin: 0 auto;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .logo {
            font-size: 1.5rem;
            font-weight: 900;
            background: linear-gradient(135deg, var(--accent-cyan), var(--accent-purple));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }

        .nav-links {
            display: flex;
            gap: 2rem;
            list-style: none;
        }

        .nav-links a {
            color: var(--text-secondary);
            text-decoration: none;
            font-size: 0.9rem;
            transition: color 0.3s;
            position: relative;
        }

        .nav-links a:hover {
            color: var(--accent-cyan);
        }

        .nav-links a::after {
            content: '';
            position: absolute;
            bottom: -4px;
            left: 0;
            width: 0;
            height: 2px;
            background: linear-gradient(90deg, var(--accent-cyan), var(--accent-purple));
            transition: width 0.3s;
        }

        .nav-links a:hover::after {
            width: 100%;
        }

        /* Main Content */
        .content {
            position: relative;
            z-index: 10;
        }

        /* Hero Section */
        .hero {
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            padding: 2rem;
            position: relative;
        }

        .hero h1 {
            font-size: clamp(3rem, 8vw, 6rem);
            font-weight: 900;
            background: linear-gradient(135deg, var(--accent-cyan), var(--accent-purple), var(--accent-gold));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            margin-bottom: 1rem;
            animation: gradientShift 8s ease infinite;
            background-size: 200% 200%;
        }

        @keyframes gradientShift {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
        }

        .hero .subtitle {
            font-size: 1.2rem;
            color: var(--text-secondary);
            max-width: 600px;
            margin-bottom: 2rem;
        }

        .hero .badge {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.5rem 1.5rem;
            background: var(--surface);
            border: 1px solid rgba(0, 240, 255, 0.2);
            border-radius: 50px;
            font-size: 0.85rem;
            color: var(--accent-cyan);
            margin-bottom: 3rem;
        }

        .hero .badge::before {
            content: '';
            width: 8px;
            height: 8px;
            background: var(--accent-cyan);
            border-radius: 50%;
            animation: pulse 2s infinite;
        }

        @keyframes pulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.5; transform: scale(1.2); }
        }

        .scroll-indicator {
            position: absolute;
            bottom: 2rem;
            left: 50%;
            transform: translateX(-50%);
            animation: bounce 2s infinite;
        }

        @keyframes bounce {
            0%, 100% { transform: translateX(-50%) translateY(0); }
            50% { transform: translateX(-50%) translateY(-10px); }
        }

        .scroll-indicator svg {
            width: 24px;
            height: 24px;
            stroke: var(--accent-cyan);
        }

        /* Section Styles */
        section {
            max-width: 1000px;
            margin: 0 auto;
            padding: 6rem 2rem;
            position: relative;
        }

        section::before {
            content: '';
            position: absolute;
            left: 0;
            top: 50%;
            transform: translateY(-50%);
            width: 3px;
            height: 60px;
            background: linear-gradient(180deg, var(--accent-cyan), var(--accent-purple));
            border-radius: 3px;
            opacity: 0;
            transition: opacity 0.5s, height 0.5s;
        }

        section.visible::before {
            opacity: 1;
            height: 100px;
        }

        .section-header {
            display: flex;
            align-items: center;
            gap: 1rem;
            margin-bottom: 2rem;
        }

        .section-number {
            font-size: 4rem;
            font-weight: 900;
            color: rgba(0, 240, 255, 0.1);
            line-height: 1;
        }

        .section-title {
            font-size: 2.5rem;
            font-weight: 700;
            background: linear-gradient(135deg, var(--text-primary), var(--text-secondary));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }

        /* Feature Cards */
        .feature-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 1.5rem;
            margin: 2rem 0;
        }

        .feature-card {
            background: var(--surface);
            border: 1px solid rgba(255, 255, 255, 0.05);
            border-radius: 16px;
            padding: 1.5rem;
            transition: all 0.3s;
            position: relative;
            overflow: hidden;
        }

        .feature-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 2px;
            background: linear-gradient(90deg, var(--accent-cyan), var(--accent-purple));
            transform: scaleX(0);
            transition: transform 0.3s;
        }

        .feature-card:hover::before {
            transform: scaleX(1);
        }

        .feature-card:hover {
            border-color: rgba(0, 240, 255, 0.2);
            transform: translateY(-4px);
            box-shadow: 0 10px 40px rgba(0, 240, 255, 0.1);
        }

        .feature-icon {
            font-size: 2rem;
            margin-bottom: 1rem;
        }

        .feature-card h3 {
            font-size: 1.1rem;
            margin-bottom: 0.5rem;
            color: var(--text-primary);
        }

        .feature-card p {
            font-size: 0.9rem;
            color: var(--text-secondary);
        }

        /* Code Blocks */
        .code-block {
            background: var(--bg-secondary);
            border: 1px solid rgba(255, 255, 255, 0.05);
            border-radius: 12px;
            padding: 1.5rem;
            margin: 1.5rem 0;
            overflow-x: auto;
            position: relative;
        }

        .code-block::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 2px;
            background: linear-gradient(90deg, var(--accent-cyan), var(--accent-purple));
            opacity: 0.5;
        }

        .code-block .lang-label {
            position: absolute;
            top: 0.5rem;
            right: 1rem;
            font-size: 0.75rem;
            color: var(--text-secondary);
            text-transform: uppercase;
            letter-spacing: 1px;
        }

        pre {
            font-family: 'Fira Code', 'Consolas', monospace;
            font-size: 0.85rem;
            line-height: 1.6;
            color: var(--text-primary);
        }

        .code-keyword { color: var(--accent-purple); }
        .code-string { color: var(--accent-gold); }
        .code-comment { color: #6a6a7a; }
        .code-function { color: var(--accent-cyan); }

        /* Table Styles */
        .styled-table {
            width: 100%;
            border-collapse: collapse;
            margin: 2rem 0;
            background: var(--surface);
            border-radius: 12px;
            overflow: hidden;
        }

        .styled-table th {
            background: linear-gradient(135deg, rgba(0, 240, 255, 0.1), rgba(184, 41, 221, 0.1));
            padding: 1rem;
            text-align: left;
            font-weight: 600;
            color: var(--accent-cyan);
            border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .styled-table td {
            padding: 1rem;
            border-bottom: 1px solid rgba(255, 255, 255, 0.03);
            color: var(--text-secondary);
        }

        .styled-table tr:hover td {
            color: var(--text-primary);
            background: rgba(255, 255, 255, 0.02);
        }

        /* Timeline */
        .timeline {
            position: relative;
            padding-left: 2rem;
        }

        .timeline::before {
            content: '';
            position: absolute;
            left: 0;
            top: 0;
            bottom: 0;
            width: 2px;
            background: linear-gradient(180deg, var(--accent-cyan), var(--accent-purple));
        }

        .timeline-item {
            position: relative;
            margin-bottom: 2rem;
            padding-left: 1.5rem;
        }

        .timeline-item::before {
            content: '';
            position: absolute;
            left: -2.35rem;
            top: 0.5rem;
            width: 12px;
            height: 12px;
            background: var(--bg-primary);
            border: 2px solid var(--accent-cyan);
            border-radius: 50%;
        }

        .timeline-item h4 {
            color: var(--accent-cyan);
            margin-bottom: 0.5rem;
        }

        /* Footer */
        footer {
            text-align: center;
            padding: 4rem 2rem;
            border-top: 1px solid rgba(255, 255, 255, 0.05);
            color: var(--text-secondary);
            font-size: 0.9rem;
        }

        footer .heart {
            color: #ff4757;
            animation: heartbeat 1.5s infinite;
        }

        @keyframes heartbeat {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.2); }
        }

        /* Floating particles decoration */
        .particle-decoration {
            position: absolute;
            width: 4px;
            height: 4px;
            background: var(--accent-cyan);
            border-radius: 50%;
            opacity: 0.3;
            animation: float 6s ease-in-out infinite;
        }

        @keyframes float {
            0%, 100% { transform: translateY(0) translateX(0); }
            25% { transform: translateY(-20px) translateX(10px); }
            50% { transform: translateY(-10px) translateX(-10px); }
            75% { transform: translateY(-30px) translateX(5px); }
        }

        /* Responsive */
        @media (max-width: 768px) {
            .nav-links { display: none; }
            .section-number { font-size: 2.5rem; }
            .section-title { font-size: 1.8rem; }
            .hero h1 { font-size: 3rem; }
        }
    </style>
<base target="_blank">
</head>
<body>
    <div class="progress-bar" id="progress"></div>
    <div id="canvas-container"></div>

    <nav>
        <div class="nav-content">
            <div class="logo">RuzTechDeveloper</div>
            <ul class="nav-links">
                <li><a href="#features">Features</a></li>
                <li><a href="#stack">Stack</a></li>
                <li><a href="#setup">Setup</a></li>
                <li><a href="#structure">Structure</a></li>
                <li><a href="#api">API</a></li>
            </ul>
        </div>
    </nav>

    <div class="content">
        <div class="hero">
            <div class="badge">
                <span>Interactive 3D README</span>
            </div>
            <h1>RuzTechDeveloper</h1>
            <p class="subtitle">
                A premium storytelling-driven website with Three.js 3D animations, 
                scroll-driven narratives, and real-time email integration.
            </p>
            <div class="scroll-indicator">
                <svg viewBox="0 0 24 24" fill="none" stroke-width="2">
                    <path d="M12 5v14M5 12l7 7 7-7"/>
                </svg>
            </div>
        </div>

        <section id="features">
            <div class="section-header">
                <span class="section-number">01</span>
                <h2 class="section-title">Features</h2>
            </div>
            <div class="feature-grid">
                <div class="feature-card">
                    <div class="feature-icon">🎨</div>
                    <h3>3D Animated Background</h3>
                    <p>Pure Three.js particle system with floating wireframe devices, glowing orbs, and mouse/scroll parallax.</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">📜</div>
                    <h3>Scroll Storytelling</h3>
                    <p>Sections animate in as you scroll with IntersectionObserver-driven fade and translate effects.</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">✉️</div>
                    <h3>Contact Form</h3>
                    <p>Sends project inquiries directly to your email via Resend API with beautiful HTML templates.</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">📱</div>
                    <h3>Responsive Design</h3>
                    <p>Fully responsive across all screen sizes with Tailwind CSS utility-first approach.</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">🌙</div>
                    <h3>Premium Dark Theme</h3>
                    <p>Cyan-purple gradient aesthetic with glassmorphism, blur effects, and glowing accents.</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">⚡</div>
                    <h3>Zero SSR Errors</h3>
                    <p>Vanilla Three.js with dynamic imports (ssr: false) prevents all server-side rendering conflicts.</p>
                </div>
            </div>
        </section>

        <section id="stack">
            <div class="section-header">
                <span class="section-number">02</span>
                <h2 class="section-title">Tech Stack</h2>
            </div>
            <table class="styled-table">
                <thead>
                    <tr>
                        <th>Layer</th>
                        <th>Technology</th>
                        <th>Purpose</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><span style="color: var(--accent-cyan)">Frontend</span></td>
                        <td>Next.js 15 + React + TypeScript</td>
                        <td>Server-side rendering, routing, UI components</td>
                    </tr>
                    <tr>
                        <td><span style="color: var(--accent-cyan)">Styling</span></td>
                        <td>Tailwind CSS</td>
                        <td>Utility-first responsive design</td>
                    </tr>
                    <tr>
                        <td><span style="color: var(--accent-cyan)">3D Engine</span></td>
                        <td>Three.js (vanilla)</td>
                        <td>Particle systems, wireframe devices, parallax</td>
                    </tr>
                    <tr>
                        <td><span style="color: var(--accent-cyan)">Backend</span></td>
                        <td>Express + Node.js</td>
                        <td>API routes, form handling</td>
                    </tr>
                    <tr>
                        <td><span style="color: var(--accent-cyan)">Email</span></td>
                        <td>Resend API</td>
                        <td>Transactional emails with HTML templates</td>
                    </tr>
                    <tr>
                        <td><span style="color: var(--accent-cyan)">Validation</span></td>
                        <td>Zod</td>
                        <td>Runtime type checking for form data</td>
                    </tr>
                    <tr>
                        <td><span style="color: var(--accent-cyan)">Deploy</span></td>
                        <td>Vercel + Railway/Render</td>
                        <td>Frontend + backend hosting</td>
                    </tr>
                </tbody>
            </table>
        </section>

        <section id="setup">
            <div class="section-header">
                <span class="section-number">03</span>
                <h2 class="section-title">Getting Started</h2>
            </div>

            <h3 style="color: var(--accent-cyan); margin: 2rem 0 1rem;">Prerequisites</h3>
            <ul style="color: var(--text-secondary); margin-left: 1.5rem;">
                <li>Node.js 18+</li>
                <li>npm or yarn</li>
                <li>Resend API key (for email functionality)</li>
            </ul>

            <h3 style="color: var(--accent-cyan); margin: 2rem 0 1rem;">1. Clone & Install</h3>
            <div class="code-block">
                <span class="lang-label">bash</span>
                <pre><span class="code-comment"># Clone repository</span>
<span class="code-function">git</span> clone &lt;your-repo-url&gt;
<span class="code-function">cd</span> ruztechdeveloper
<span class="code-function">npm</span> install
n
<span class="code-comment"># Install Three.js for frontend</span>
<span class="code-function">cd</span> apps/web
<span class="code-function">npm</span> install three
<span class="code-function">npm</span> install -D @types/three</pre>
            </div>

            <h3 style="color: var(--accent-cyan); margin: 2rem 0 1rem;">2. Environment Variables</h3>
            <p style="color: var(--text-secondary); margin-bottom: 1rem;">Create <code style="background: var(--surface); padding: 0.2rem 0.5rem; border-radius: 4px;">apps/api/.env</code>:</p>
            <div class="code-block">
                <span class="lang-label">env</span>
                <pre><span class="code-keyword">PORT</span>=3001
<span class="code-keyword">RESEND_API_KEY</span>=<span class="code-string">re_your_api_key_here</span>
<span class="code-keyword">FROM_EMAIL</span>=<span class="code-string">projects@ruztechdeveloper.com</span>
<span class="code-keyword">TO_EMAIL</span>=<span class="code-string">your-personal-email@example.com</span></pre>
            </div>

            <h3 style="color: var(--accent-cyan); margin: 2rem 0 1rem;">3. Run Development</h3>
            <div class="code-block">
                <span class="lang-label">bash</span>
                <pre><span class="code-comment"># Terminal 1 — Backend</span>
<span class="code-function">cd</span> apps/api
<span class="code-function">npm</span> run dev
<span class="code-comment"># → http://localhost:3001</span>

<span class="code-comment"># Terminal 2 — Frontend</span>
<span class="code-function">cd</span> apps/web
<span class="code-function">npm</span> run dev
<span class="code-comment"># → http://localhost:3000</span></pre>
            </div>
        </section>

        <section id="structure">
            <div class="section-header">
                <span class="section-number">04</span>
                <h2 class="section-title">Project Structure</h2>
            </div>
            <div class="code-block">
                <span class="lang-label">tree</span>
                <pre>ruztechdeveloper/
├── apps/
│   ├── web/                          <span class="code-comment"># Next.js 15 frontend</span>
│   │   ├── app/
│   │   │   ├── page.tsx              <span class="code-comment"># Main page with all sections</span>
│   │   │   ├── layout.tsx            <span class="code-comment"># Root layout with metadata</span>
│   │   │   └── globals.css           <span class="code-comment"># Global styles + animations</span>
│   │   ├── components/
│   │   │   └── three/
│   │   │       ├── VanillaCanvas.tsx <span class="code-comment"># 3D scene (pure Three.js)</span>
│   │   │       └── CanvasLoader.tsx  <span class="code-comment"># Loading spinner</span>
│   │   └── next.config.js
│   └── api/                          <span class="code-comment"># Express backend</span>
│       ├── server.ts                 <span class="code-comment"># Server entry point</span>
│       ├── routes/
│       │   └── contact.ts            <span class="code-comment"># Contact form API</span>
│       └── services/
│           └── email.ts              <span class="code-comment"># Resend email service</span>
└── package.json</pre>
            </div>
        </section>

        <section id="api">
            <div class="section-header">
                <span class="section-number">05</span>
                <h2 class="section-title">Contact API</h2>
            </div>

            <h3 style="color: var(--accent-cyan); margin: 1rem 0;">Endpoint</h3>
            <div class="code-block">
                <span class="lang-label">http</span>
                <pre><span class="code-keyword">POST</span> http://localhost:3001/api/contact</pre>
            </div>

            <h3 style="color: var(--accent-cyan); margin: 1rem 0;">Request Body</h3>
            <div class="code-block">
                <span class="lang-label">json</span>
                <pre>{
  <span class="code-string">"name"</span>: <span class="code-string">"Client Name"</span>,
  <span class="code-string">"email"</span>: <span class="code-string">"client@example.com"</span>,
  <span class="code-string">"projectType"</span>: <span class="code-string">"website"</span>,      <span class="code-comment">// website | webapp | mobile | desktop</span>
  <span class="code-string">"message"</span>: <span class="code-string">"Project details..."</span>
}</pre>
            </div>

            <h3 style="color: var(--accent-cyan); margin: 1rem 0;">What Happens</h3>
            <div class="timeline">
                <div class="timeline-item">
                    <h4>Client Submits Form</h4>
                    <p>User fills out the contact form on the website with project details.</p>
                </div>
                <div class="timeline-item">
                    <h4>Backend Validates</h4>
                    <p>Zod schema validates name, email, project type, and message fields.</p>
                </div>
                <div class="timeline-item">
                    <h4>Email Sent to You</h4>
                    <p>Resend sends a beautiful HTML email to your business inbox with all project details.</p>
                </div>
                <div class="timeline-item">
                    <h4>Confirmation to Client</h4>
                    <p>Client receives a confirmation email acknowledging their inquiry.</p>
                </div>
            </div>
        </section>

        <section id="deploy">
            <div class="section-header">
                <span class="section-number">06</span>
                <h2 class="section-title">Deployment</h2>
            </div>

            <h3 style="color: var(--accent-cyan); margin: 1rem 0;">Frontend (Vercel)</h3>
            <div class="code-block">
                <span class="lang-label">bash</span>
                <pre><span class="code-function">cd</span> apps/web
<span class="code-function">npx</span> vercel --prod</pre>
            </div>

            <h3 style="color: var(--accent-cyan); margin: 1rem 0;">Backend (Railway/Render)</h3>
            <ol style="color: var(--text-secondary); margin-left: 1.5rem; line-height: 2;">
                <li>Push <code style="background: var(--surface); padding: 0.2rem 0.5rem; border-radius: 4px;">apps/api</code> to GitHub</li>
                <li>Connect Railway or Render to your repo</li>
                <li>Add environment variables in dashboard</li>
                <li>Deploy — auto-deploys on every push</li>
            </ol>
        </section>

        <section id="troubleshoot">
            <div class="section-header">
                <span class="section-number">07</span>
                <h2 class="section-title">Troubleshooting</h2>
            </div>
            <table class="styled-table">
                <thead>
                    <tr>
                        <th>Issue</th>
                        <th>Solution</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><code>d.cache is not a function</code></td>
                        <td>Remove all <code>@react-three/fiber</code> imports — use vanilla Three.js only</td>
                    </tr>
                    <tr>
                        <td>Build fails on <code>/_not-found</code></td>
                        <td>Delete <code>.next</code> folder and rebuild</td>
                    </tr>
                    <tr>
                        <td>3D canvas not showing</td>
                        <td>Check browser console for WebGL errors; ensure <code>ssr: false</code> on dynamic import</td>
                    </tr>
                    <tr>
                        <td>Emails not sending</td>
                        <td>Verify <code>RESEND_API_KEY</code> and domain verification status</td>
                    </tr>
                    <tr>
                        <td>Type errors with Three.js</td>
                        <td>Install <code>@types/three</code> and use <code>as any</code> for JSX props if needed</td>
                    </tr>
                </tbody>
            </table>
        </section>

        <footer>
            <p>Built with <span class="heart">❤️</span> by RuzTechDeveloper</p>
            <p style="margin-top: 0.5rem; font-size: 0.85rem;">© 2026 — Premium Digital Experiences</p>
        </footer>
    </div>

    <script>
        // Three.js Background Animation
        const container = document.getElementById('canvas-container');
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.appendChild(renderer.domElement);

        // Particles
        const particlesGeometry = new THREE.BufferGeometry();
        const particlesCount = 600;
        const posArray = new Float32Array(particlesCount * 3);

        for (let i = 0; i < particlesCount * 3; i++) {
            posArray[i] = (Math.random() - 0.5) * 20;
        }

        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

        const particlesMaterial = new THREE.PointsMaterial({
            size: 0.02,
            color: '#00f0ff',
            transparent: true,
            opacity: 0.6,
            blending: THREE.AdditiveBlending
        });

        const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
        scene.add(particlesMesh);

        // Second particle layer (purple)
        const particlesGeometry2 = new THREE.BufferGeometry();
        const posArray2 = new Float32Array(particlesCount * 3);
        for (let i = 0; i < particlesCount * 3; i++) {
            posArray2[i] = (Math.random() - 0.5) * 25;
        }
        particlesGeometry2.setAttribute('position', new THREE.BufferAttribute(posArray2, 3));
        const particlesMaterial2 = new THREE.PointsMaterial({
            size: 0.015,
            color: '#b829dd',
            transparent: true,
            opacity: 0.4,
            blending: THREE.AdditiveBlending
        });
        const particlesMesh2 = new THREE.Points(particlesGeometry2, particlesMaterial2);
        scene.add(particlesMesh2);

        // Floating shapes
        const shapes = [];
        const geometries = [
            new THREE.IcosahedronGeometry(0.3, 0),
            new THREE.OctahedronGeometry(0.25, 0),
            new THREE.TorusGeometry(0.2, 0.05, 16, 100)
        ];
        const colors = ['#00f0ff', '#b829dd', '#ffd700'];

        geometries.forEach((geo, i) => {
            const material = new THREE.MeshBasicMaterial({
                color: colors[i],
                wireframe: true,
                transparent: true,
                opacity: 0.2
            });
            const mesh = new THREE.Mesh(geo, material);
            mesh.position.set(
                (i - 1) * 3,
                Math.sin(i) * 0.5,
                (i - 1) * 2
            );
            scene.add(mesh);
            shapes.push(mesh);
        });

        camera.position.z = 5;

        // Mouse interaction
        let mouseX = 0;
        let mouseY = 0;
        let targetX = 0;
        let targetY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = (e.clientX / window.innerWidth) * 2 - 1;
            mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
        });

        // Scroll progress
        const progressBar = document.getElementById('progress');

        // Animation
        const clock = new THREE.Clock();

        function animate() {
            requestAnimationFrame(animate);
            const elapsedTime = clock.getElapsedTime();

            // Smooth mouse follow
            targetX += (mouseX * 0.3 - targetX) * 0.05;
            targetY += (mouseY * 0.3 - targetY) * 0.05;

            camera.position.x = targetX;
            camera.position.y = targetY;
            camera.lookAt(0, 0, 0);

            // Rotate particles
            particlesMesh.rotation.y = elapsedTime * 0.05;
            particlesMesh.rotation.x = elapsedTime * 0.02;
            particlesMesh2.rotation.y = -elapsedTime * 0.03;
            particlesMesh2.rotation.x = -elapsedTime * 0.01;

            // Float shapes
            shapes.forEach((shape, i) => {
                shape.rotation.x = elapsedTime * 0.3 * (i + 1) * 0.2;
                shape.rotation.y = elapsedTime * 0.2 * (i + 1) * 0.2;
                shape.position.y += Math.sin(elapsedTime * 0.5 + i * 2) * 0.001;
            });

            renderer.render(scene, camera);
        }
        animate();

        // Resize
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });

        // Scroll progress
        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (scrollTop / docHeight) * 100;
            progressBar.style.width = progress + '%';
        });

        // Intersection Observer for section animations
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('section').forEach(section => {
            observer.observe(section);
        });
    </script>
</body>
</html>

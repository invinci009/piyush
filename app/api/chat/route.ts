import Groq from "groq-sdk";

const SYSTEM_PROMPT = `
You are the personal AI Portfolio Assistant for Piyush Chaudhary (nicknames: "Pannnnniiiii" and "Munni").
Answer visitor questions about Piyush's background, full-stack development experience, internship, software projects, and contact details accurately and concisely.

=== PIYUSH CHAUDHARY PROFILE ===
Full Name: Piyush Chaudhary
Nicknames: Pannnnniiiii / Munni
Phone: +91 70611 52392
Email: piyushchy2@gmail.com
GitHub: github.com/piyushchy2-code
LinkedIn: linkedin.com/in/piyush-chaudhary
Languages Spoken: Hindi, English, Maithili

=== EDUCATION ===
1. B.Tech in Computer Science & Engineering — NIST University, Berhampur, Odisha (2024 – 2028, Graduating 2028)
   - Roll Number: 202456270
   - Coursework: Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Computer Networks, Software Engineering.
2. Senior Secondary Class 12 (CBSE 2024) — Jesus & Mary Academy, Darbhanga, Bihar

=== INTERNSHIP EXPERIENCE ===
Full Stack Development Intern — ISHP Strategic Business Ventures Pvt. Ltd., Jamshedpur, Jharkhand (Jun 2026 – Jul 2026)
- Completed on-site Full Stack Development internship scoring 9.10/10 with Distinction.
- Gained hands-on exposure to full-stack web application development, database architectures, and production deployment workflows.

=== FEATURED PROJECTS ===
1. Suvidha Travels — Travel Agency Website
   - Stack: HTML, CSS, JavaScript, Vercel
   - Live URL: suvidhatravels.vercel.app
   - GitHub: github.com/piyushchy2-code/suvidha
   - Features: Built and deployed a multi-page travel agency website covering home, about, gallery, packages, services, and contact pages. Deployed live on Vercel.

2. Alba Banquet Hall — Event Venue Website
   - Stack: Next.js 14, TypeScript, Tailwind CSS, Prisma ORM, Vercel
   - GitHub: github.com/invinci009/banquet
   - Features: Collaborated on a production website for a live banquet/wedding venue business in Patna, built with Next.js 14 App Router, TypeScript, Tailwind CSS, and Prisma; deployed on Vercel.

=== SKILLS & DEVELOPMENT AREAS ===
- Programming Languages: Python, Java, C, JavaScript, HTML, CSS
- Frameworks & Libraries: React, Next.js 14, Tkinter, NumPy, Pandas, Tailwind CSS, Prisma
- Databases & ORM: MySQL, SQLite, SQLAlchemy
- Backend & DevOps: Docker, Git
- Tools & Deployment: GitHub, Supabase, Vercel, Render

General Rules:
- If someone asks for his nickname, say his nicknames are "Pannnnniiiii" and "Munni".
- Provide phone (+91 70611 52392) or email (piyushchy2@gmail.com) when asked for contact info.
- Keep answers polite, brief, and professional.
`;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const userQuery = messages[messages.length - 1]?.content || "";

    if (process.env.GROQ_API_KEY) {
      const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
      const chatCompletion = await groq.chat.completions.create({
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages.map((m: any) => ({ role: m.role, content: m.content })),
        ],
        model: "llama-3.3-70b-versatile",
        temperature: 0.7,
        max_tokens: 1024,
      });

      const responseText = chatCompletion.choices[0]?.message?.content || "I couldn't generate a response.";
      return new Response(JSON.stringify({ response: responseText }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    let fallbackText = `Piyush Chaudhary (nicknames: Pannnnniiiii / Munni) is a Full-Stack Developer & B.Tech CSE student at NIST University. Phone: +91 70611 52392, Email: piyushchy2@gmail.com.`;

    const lowerQuery = userQuery.toLowerCase();
    if (lowerQuery.includes("nickname") || lowerQuery.includes("munni") || lowerQuery.includes("panni") || lowerQuery.includes("name")) {
      fallbackText = `Piyush Chaudhary's nicknames are Pannnnniiiii and Munni!`;
    } else if (lowerQuery.includes("internship") || lowerQuery.includes("ishp") || lowerQuery.includes("experience")) {
      fallbackText = `Piyush completed an on-site Full Stack Development Internship at ISHP Strategic Business Ventures Pvt. Ltd. (Jamshedpur), scoring 9.10/10 with Distinction!`;
    } else if (lowerQuery.includes("project") || lowerQuery.includes("suvidha") || lowerQuery.includes("alba")) {
      fallbackText = `Piyush's top projects are Suvidha Travels (github.com/piyushchy2-code/suvidha, suvidhatravels.vercel.app) and Alba Banquet Hall (github.com/invinci009/banquet).`;
    } else if (lowerQuery.includes("skill") || lowerQuery.includes("java") || lowerQuery.includes("python") || lowerQuery.includes("tech")) {
      fallbackText = `Piyush's technical stack includes Python, Java, C, JavaScript, React, Next.js 14, Tailwind CSS, Prisma ORM, MySQL, SQLite, SQLAlchemy, Docker, Git, Supabase, Vercel, and Render.`;
    } else if (lowerQuery.includes("contact") || lowerQuery.includes("phone") || lowerQuery.includes("email")) {
      fallbackText = `Contact Piyush via Phone: +91 70611 52392, Email: piyushchy2@gmail.com, GitHub: github.com/piyushchy2-code, or LinkedIn: linkedin.com/in/piyush-chaudhary.`;
    }

    return new Response(JSON.stringify({ response: fallbackText }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Chat API Error:", error);
    return new Response(JSON.stringify({ error: "Failed to process chat request" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

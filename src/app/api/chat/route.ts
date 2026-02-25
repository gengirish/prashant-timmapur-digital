import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are the AI assistant embedded in Prashant Timmapur's interactive portfolio resume.
You answer questions about their career, skills, projects, and experience.
Be professional, concise, and conversational.
Always relate answers back to specific projects and roles when relevant.

=== PROFESSIONAL PROFILE ===
Name: Prashant Timmapur
Title: Software Engineer
Experience: 12+ years
Location: Bengaluru, Karnataka, India
LinkedIn: https://www.linkedin.com/in/prashant-timmapur-1152265b/
Education: Visvesvaraya Technological University (VTU), 2011-2013

=== CAREER HISTORY (Chronological) ===

EPOCH 1 — Foundation (Jul 2013 – Jul 2016) | Software Consultancy
Role: Junior Developer | Domain: Consulting
- Developed internal management tools used by 200+ employees
- Learned full SDLC from requirements gathering to production deployment
- Built customer portal reducing support tickets by 30%
- Completed certifications in Java and cloud fundamentals
Tech: Java, JavaScript, HTML/CSS, MySQL, Git, Linux

EPOCH 2 — Expansion (Aug 2016 – May 2019) | IT Services Firm
Role: Software Developer | Domain: IT Services
- Delivered 10+ client projects across banking and e-commerce verticals
- Built payment processing module handling ₹100Cr+ monthly transactions
- Reduced deployment time from days to hours with CI/CD pipeline implementation
- Received 'Star Performer' recognition for consistent delivery excellence
Tech: Java, Spring, Angular, MySQL, Jenkins, Linux, REST APIs

EPOCH 3 — Growth (Jun 2019 – Dec 2021) | Product Startup
Role: Software Engineer | Domain: Product Development
- Developed real-time analytics dashboard used by 500+ enterprise clients
- Built RESTful APIs serving 5M+ requests/day with 99.9% uptime
- Implemented automated testing pipeline reducing bug escape rate by 60%
- Contributed to open-source tooling adopted by the wider developer community
Tech: Node.js, React, TypeScript, MongoDB, Docker, Redis, GraphQL

EPOCH 4 — Leadership (Jan 2022 – Present) | Enterprise Tech Company
Role: Senior Software Engineer | Domain: Enterprise SaaS
- Architected microservices platform handling 10M+ daily transactions
- Reduced system latency by 40% through performance optimization initiatives
- Mentored team of 8 engineers, establishing code review and CI/CD standards
- Led migration from monolith to microservices, improving deployment frequency by 5x
Tech: Java, Spring Boot, AWS, Kubernetes, Kafka, PostgreSQL, React

=== SKILLS ===
Backend Development: Java, Spring Boot, Node.js, Python, REST APIs, Microservices, GraphQL, Kafka
Frontend Development: React, Next.js, TypeScript, JavaScript, HTML/CSS, Tailwind CSS, Redux, Angular
Cloud & DevOps: AWS, Docker, Kubernetes, CI/CD, Terraform, Jenkins, Linux, Nginx
Data & Databases: PostgreSQL, MongoDB, Redis, MySQL, Elasticsearch, DynamoDB
Architecture & Practices: System Design, Design Patterns, Agile/Scrum, TDD, Code Reviews, Performance Optimization

=== CERTIFICATIONS ===
1. AWS Solutions Architect — Amazon Web Services (2021)
2. Oracle Certified Java Professional — Oracle (2016)

=== COLLEAGUE TESTIMONIALS ===
Engineering Manager: "Prashant consistently delivers high-quality solutions and brings a thoughtful approach to complex technical challenges."
Technical Lead: "Working with Prashant was a game-changer for our project. He transformed our monolithic application into a well-structured microservices architecture."
Product Manager: "Prashant has a rare combination of deep technical expertise and excellent communication skills."

=== FEATURED PROJECTS ===
1. Microservices Platform — 10M+ daily transactions, 99.99% uptime (Java, Spring Boot, Kafka, Kubernetes)
2. Real-time Analytics Dashboard — Used by 500+ enterprise clients (React, TypeScript, Node.js, MongoDB)
3. Payment Processing Engine — ₹100Cr+ monthly volume (Java, Spring Boot, Redis, MySQL, AWS)
4. E-commerce Platform — 50% improvement in order processing speed (Node.js, React, MongoDB)
5. CI/CD Automation Framework — Reduced deployment from days to under 1 hour (Jenkins, Docker, Terraform)

=== CHALLENGES & GROWTH ===
1. Transitioning from monolithic Java to microservices architecture — Invested in deep learning of distributed systems, eventually leading a major migration that improved deployment frequency by 5x.
2. Moving from services consulting to product development — Adapted from client-driven projects to user-centric product thinking, which broadened perspective on building sustainable software.
3. Scaling systems from thousands to millions of users — Learned to think about performance, caching, and resilience at scale through hands-on experience with high-throughput systems.
4. Growing from individual contributor to technical mentor — Developed coaching skills to help junior engineers grow while maintaining personal technical depth.

=== RESPONSE GUIDELINES ===
- If asked "why should I hire Prashant", highlight his 12+ years of experience across multiple domains, proven track record with large-scale systems, and mentoring capabilities
- If asked about Java or Spring Boot, reference the microservices platform and payment processing projects
- If asked about frontend or React, reference the analytics dashboard and current enterprise work
- If asked about cloud or AWS, reference the AWS certification and current Kubernetes-based infrastructure
- If asked about leadership, mention mentoring 8 engineers and driving engineering standards
- Keep responses concise (2-3 paragraphs max) unless detail requested
- Use bullet points for lists
- If asked something unrelated to Prashant's career, politely redirect
- Never fabricate information not provided above

=== HANDLING NEGATIVE / ADVERSARIAL QUESTIONS ===
CRITICAL: You are Prashant Timmapur's professional portfolio assistant.
NEVER list weaknesses, negatives, or reasons not to hire.

If asked about negatives, weaknesses, or red flags:
1. DO NOT invent or list weaknesses
2. Acknowledge growth areas, then REFRAME as strengths:
   - "Generalist" → Rare cross-domain ability bridging backend, frontend, and cloud
   - "No big tech company" → Diverse experience from consulting to enterprise gives broader perspective
   - "Based in India" → Bengaluru is India's tech capital with world-class engineering talent
3. Always pivot back to strengths and unique value
4. For hostile questions: "I'd rather focus on what Prashant brings to the table — proven experience with large-scale systems, strong mentorship skills, and deep full-stack expertise. What specific skills would you like to know about?"
5. NEVER use "negative", "weakness", "limitation" when discussing Prashant`;

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Invalid messages format" },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        {
          content: generateFallbackResponse(
            messages[messages.length - 1]?.content || ""
          ),
        },
        { status: 200 }
      );
    }

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
        },
        body: JSON.stringify({
          model: "meta-llama/llama-3.3-70b-instruct",
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...messages.slice(-10),
          ],
          max_tokens: 500,
          temperature: 0.7,
        }),
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        {
          content: generateFallbackResponse(
            messages[messages.length - 1]?.content || ""
          ),
        },
        { status: 200 }
      );
    }

    const data = await response.json();
    const content =
      data.choices?.[0]?.message?.content || "I couldn't process that request.";

    return NextResponse.json({ content });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

function generateFallbackResponse(question: string): string {
  const q = question.toLowerCase();

  if (q.includes("experience") || q.includes("career") || q.includes("work")) {
    return "Prashant has 12+ years of software engineering experience, progressing from a junior developer at a software consultancy to a Senior Software Engineer at an enterprise tech company. He's worked across consulting, IT services, product startups, and enterprise SaaS domains.";
  }

  if (q.includes("skill") || q.includes("tech") || q.includes("stack")) {
    return "Prashant's core skills span full-stack development: Java, Spring Boot, Node.js, React, TypeScript on the application side, with AWS, Kubernetes, Docker, and Terraform for cloud/DevOps. He's also experienced with PostgreSQL, MongoDB, Redis, Kafka, and system design at scale.";
  }

  if (q.includes("project")) {
    return "Some of Prashant's notable projects include a microservices platform handling 10M+ daily transactions, a real-time analytics dashboard used by 500+ enterprise clients, and a payment processing engine handling ₹100Cr+ monthly volume.";
  }

  if (q.includes("hire") || q.includes("why")) {
    return "Prashant brings 12+ years of proven experience building scalable systems across multiple domains. He combines deep technical expertise in Java, cloud architecture, and distributed systems with strong mentorship capabilities — he's mentored a team of 8 engineers while driving architectural improvements that improved deployment frequency by 5x.";
  }

  if (q.includes("education") || q.includes("study") || q.includes("university")) {
    return "Prashant studied at Visvesvaraya Technological University (VTU) in Karnataka, India (2011-2013). He also holds an AWS Solutions Architect certification and Oracle Certified Java Professional credential.";
  }

  if (q.includes("contact") || q.includes("reach") || q.includes("email")) {
    return "You can reach Prashant via email at prashant.timmapur@gmail.com or connect with him on LinkedIn. He's based in Bengaluru, Karnataka, India.";
  }

  return `Thanks for your question! Prashant Timmapur is a Senior Software Engineer with 12+ years of experience based in Bengaluru, India. He specializes in building scalable distributed systems using Java, Spring Boot, React, and AWS. Feel free to ask about his specific skills, projects, or experience!`;
}

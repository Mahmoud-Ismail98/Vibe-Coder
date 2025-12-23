import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { idea } = await req.json();

    if (!idea || idea.trim().length < 3) {
      return NextResponse.json(
        { error: 'Please provide a more descriptive idea.' },
        { status: 400 }
      );
    }

    // Heuristic-based prompt improvement logic
    // In a real-world scenario, this might call an LLM API
    const improvedPrompt = improvePrompt(idea);

    // Simulate network delay for "vibe"
    await new Promise((resolve) => setTimeout(resolve, 1500));

    return NextResponse.json({ improvedPrompt });
  } catch (error) {
    console.error('Improvement error:', error);
    return NextResponse.json(
      { error: 'Failed to improve the prompt. Please try again.' },
      { status: 500 }
    );
  }
}

function improvePrompt(idea: string): string {
  const templates = [
    (i: string) => `Create a modern, high-converting landing page for "${i}". The design should be minimalist yet impactful, featuring a dark mode aesthetic with vibrant accent colors. Include sections for a hero with a clear CTA, social proof, key features with custom icons, and a contact form. Use Next.js, Tailwind CSS, and Framer Motion for smooth interactions.`,
    (i: string) => `Design a premium web experience for "${i}". Focus on storytelling and user engagement. Use a sophisticated color palette (deep navy and gold), elegant typography, and high-quality imagery. The layout should include an interactive product showcase, a detailed "About" section, and a responsive navigation bar. Built with React and styled-components.`,
    (i: string) => `Build a sleek, lightning-fast web application for "${i}". Prioritize performance and accessibility. The UI should be clean and intuitive, using a grid-based layout. Include a real-time dashboard, user authentication flow, and a comprehensive documentation page. Technical stack: TypeScript, Vite, and Shadcn UI.`,
  ];

  // Pick a template based on the length of the idea to simulate "intelligence"
  const index = idea.length % templates.length;
  return templates[index](idea);
}

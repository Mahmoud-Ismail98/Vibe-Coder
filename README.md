# 🎨 Vibe Coder

Vibe Coder is a stunning, interactive landing page hero section designed to help users refine their rough website ideas into professional, detailed prompts. 

Built with a focus on premium aesthetics and smooth user experience, it demonstrates how a simple "vibe" can be transformed into a structured vision.

## ✨ Features

- **Premium UI**: Dark mode aesthetic with animated mesh gradients and glassmorphism.
- **Interactive Flow**: Users can input a rough idea and receive an "improved" version instantly.
- **Smooth Animations**: Powered by [Framer Motion](https://www.framer.com/motion/) for a fluid, high-end feel.
- **Copy to Clipboard**: One-click copying of the refined prompt.
- **Responsive Design**: Fully optimized for all screen sizes.

## 🛠️ Tech Stack

- **Frontend**: [Next.js 15](https://nextjs.org/) (App Router), [React 19](https://react.dev/), [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Backend**: Next.js API Routes

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v18 or later) installed.

### Installation

1. Clone the repository (or extract the ZIP file).
2. Navigate to the project directory:
   ```bash
   cd task
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```

### Running Locally

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

### Building for Production

To create an optimized production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run start
```

## 📝 How it Works

1. **User Input**: The user enters a brief description of a website idea (e.g., "A coffee shop with a dark theme").
2. **Improvement Logic**: The frontend sends the idea to a backend API route (`/api/improve`).
3. **Prompt Engineering**: The API applies a structured template to the idea, adding details about design style, technical stack, and key features.
4. **Result**: The improved prompt is displayed in a sleek glass container, ready to be used in a website builder or LLM.


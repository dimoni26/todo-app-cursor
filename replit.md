# My v0 Project - Todo App

## Overview
A Next.js 16 todo application with React 19, TypeScript, and Tailwind CSS.

## Project Architecture
- **Framework**: Next.js 16 with App Router
- **UI**: React 19 with Radix UI components
- **Styling**: Tailwind CSS 4
- **Language**: TypeScript

## Project Structure
```
src/
├── app/           # Next.js App Router pages
├── components/    # React components
│   ├── ui/        # Reusable UI components (button, input)
│   └── *.tsx      # Feature components (todo-form, todo-list, etc.)
├── lib/           # Utility functions
types/             # TypeScript types
public/            # Static assets
```

## Running the Project
The development server runs on port 5000:
```bash
npm run dev
```

## Recent Changes
- December 10, 2025: Initial Replit environment setup
  - Configured Next.js to run on port 5000 with host 0.0.0.0
  - Added allowedDevOrigins for Replit proxy compatibility

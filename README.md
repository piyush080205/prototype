# EcoTrack  - Institutional Sustainability Platform

EcoTrack is a web application designed to help educational and other institutions track, manage, and report on their sustainability metrics. It provides a comprehensive dashboard, data entry forms, AI-powered insights, and reporting capabilities to support environmental, social, and governance (ESG) initiatives.

## ✨ Features

- **Interactive Dashboard**: Get an at-a-glance overview of key sustainability metrics, including a composite score, campus level, and monthly consumption data.
- **Monthly Data Entry**: Easily submit monthly data for energy consumption, water usage, waste generation, and transportation. Includes smart warnings for significant deviations from previous months.
- **AI-Powered Insights**: Leverage generative AI to analyze sustainability data and produce actionable insights, helping to identify trends and areas for improvement.
- **Trends Analysis**: Visualize consumption data over time with interactive charts to better understand long-term patterns.
- **Reports & Certificates**: Generate and download official ESG and CSR reports, and view verifiable sustainability certificates.
- **Modern UI**: A clean and responsive user interface built with the latest web technologies.

## 🛠️ Tech Stack

This project is built with a modern, performant, and scalable tech stack:

- **Framework**: [Next.js](https://nextjs.org/) (with App Router)
- **UI Library**: [React](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [ShadCN/UI](https://ui.shadcn.com/)
- **Generative AI**: [Genkit](https://firebase.google.com/docs/genkit)
- **Charts**: [Recharts](https://recharts.org/) & ShadCN Chart components

## 🚀 Getting Started

To get the application running locally, follow these steps:

1.  **Install Dependencies**:
    Open a terminal in the project's root directory and run the following command to install all the necessary packages.
    ```bash
    npm install
    ```

2.  **Run the Development Server**:
    Once the dependencies are installed, start the Next.js development server.
    ```bash
    npm run dev
    ```

This will start the application, and you can view it by navigating to `http://localhost:9002` in your web browser.

## Pages

- **Login**: `src/app/page.tsx`
- **Dashboard**: `src/app/dashboard/page.tsx`
- **Data Entry**: `src/app/dashboard/data-entry/page.tsx`
- **Trends & Insights**: `src/app/dashboard/trends-insights/page.tsx`
- **Reports**: `src/app/dashboard/reports/page.tsx`

The main layout for the authenticated part of the app is in `src/app/dashboard/layout.tsx`.

# 🚀 Google Open Source Portfolio Showcase

A modern, responsive React application showcasing Google's major open-source projects. Built with **React**, **Vite**, and **Tailwind CSS**, featuring a clean "X-style" aesthetic, real-time search, and a robust test suite.

![Project Preview](public/preview.png)

## ✨ Features

- **⚡ Fast & Responsive:** Built on Vite for instant loading and hot reloading.
- **🎨 Modern UI:** Clean, minimalist design inspired by X.com (formerly Twitter) using the Inter font family.
- **🔍 Real-Time Search & Filtering:** Instantly filter projects by name, category, or technology tags.
- **📱 Mobile Optimized:** Fully responsive grid layout that adapts to any screen size.
- **🧪 Integrated Testing:** Comprehensive test suite using **Vitest** and **React Testing Library**.
- **🛡️ Robust Error Handling:** Smart icon system that gracefully degrades if assets are missing.
- **✨ Custom SVG Icons:** Zero-dependency icon system for lightning-fast rendering.

## 🛠️ Tech Stack

- **Framework:** React 18
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Testing:** Vitest, React Testing Library
- **Icons:** Custom Inline SVGs (No external icon libraries required)
- **Font:** Inter (Google Fonts)

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm (v7 or higher)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/portfolio-showcase.git
    cd portfolio-showcase
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the development server:**
    ```bash
    npm run dev
    ```
    Open `http://localhost:5173` in your browser.

## 🧪 Running Tests

This project includes a comprehensive integration test suite that covers data integrity, rendering, search logic, and user interactions.

To run the tests:

```bash
npm run test
This will execute the Vitest runner in watch mode.

📁 Project Structure
text
portfolio-showcase/
├── src/
│   ├── assets/          # Custom SVG Icon definitions
│   ├── components/      # Reusable UI components (ProjectCard, Header, etc.)
│   ├── hooks/           # Custom React hooks (useProjects)
│   ├── App.jsx          # Main application logic
│   ├── App.test.jsx     # All-in-one integration test suite
│   ├── main.jsx         # Application entry point
│   └── GOOGLE_PROJECTS_DATA.js # Static data source
├── public/              # Static assets
├── index.html           # HTML entry point (Font links)
├── tailwind.config.js   # Tailwind configuration
└── vite.config.js       # Vite configuration
⚠️ Known Limitations
Data Persistence: New projects added via the "Submit Project" form are stored in the browser's localStorage. Clearing your browser cache will reset the data to the default list.

Image Uploads: The current form accepts Image URLs but does not support file uploads to a server (as this is a frontend-only demo).

Browser Support: Optimized for modern browsers (Chrome, Firefox, Safari, Edge). IE11 is not supported.

🤝 Contributing
Fork the repository.

Create a feature branch (git checkout -b feature/AmazingFeature).

Commit your changes (git commit -m 'Add some AmazingFeature').

Push to the branch (git push origin feature/AmazingFeature).

Open a Pull Request.

📄 License
Distributed under the MIT License. See LICENSE for more information.
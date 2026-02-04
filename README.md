# 🖥️ Terminal CRM

A retro-styled CRM (Customer Relationship Management) system with a nostalgic CRT terminal aesthetic.

```
  ██████╗██████╗ ███╗   ███╗
 ██╔════╝██╔══██╗████╗ ████║
 ██║     ██████╔╝██╔████╔██║
 ██║     ██╔══██╗██║╚██╔╝██║
 ╚██████╗██║  ██║██║ ╚═╝ ██║
  ╚═════╝╚═╝  ╚═╝╚═╝     ╚═╝
```

## ✨ Features

- **Dashboard** - Overview of contacts, tasks, and system stats
- **Contacts Management** - Full CRUD operations with search and filtering
- **Task Management** - Todo list with priorities and contact linking
- **Retro Terminal UI** - CRT scanlines, ASCII art, and monospace typography
- **Persistent Storage** - Data saved to localStorage

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/mattsegura/todo-crm.git

# Navigate to project directory
cd todo-crm

# Install dependencies
npm install

# Start development server
npm start
```

The app will be available at `http://localhost:3000`

## 🛠️ Tech Stack

- **React 19** - UI framework
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Context API** - State management
- **localStorage** - Data persistence

## 📁 Project Structure

```
src/
├── components/
│   ├── Forms/        # Input, Select, Button, TextArea
│   ├── Layout/       # Sidebar, TopBar, Layout
│   └── Terminal/     # ASCII headers, CRT effects
├── context/
│   └── AppContext.js # Global state management
├── hooks/
│   └── useLocalStorage.js
├── pages/
│   ├── Dashboard/
│   ├── Contacts/
│   ├── Tasks/
│   └── Settings/
└── utils/
    └── helpers.js    # Utility functions
```

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+K` | Open search |
| `Ctrl+N` | New item |
| `Ctrl+S` | Save |
| `Escape` | Close/Cancel |

## 🎨 Themes

The app supports multiple retro-inspired themes:
- **Terminal** - Classic green-on-black
- **Matrix** - Green rain aesthetic
- **Amber** - Vintage amber CRT
- **Blue Screen** - Retro blue terminal
- **Cyberpunk** - Neon pink/cyan

## 📝 Scripts

```bash
npm start    # Start development server
npm build    # Build for production
npm test     # Run tests
```

## 🗺️ Roadmap

- [x] Phase 1: Foundation & Contacts
- [ ] Phase 2: Deals Pipeline & Activities
- [ ] Phase 3: Reports & Analytics

## 📄 License

MIT License - feel free to use this project for learning or building your own CRM!

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

<p align="center">
  <sub>Built with ❤️ and lots of ██████</sub>
</p>

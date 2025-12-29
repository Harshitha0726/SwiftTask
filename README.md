
# SwiftTask Pro 🚀

A high-performance, polished task management application built in 30 minutes.

### 🛠 Tech Stack
- **React 18 + TypeScript**: For type-safe, component-driven UI.
- **Tailwind CSS**: For rapid, consistent, and responsive styling.
- **localStorage**: For instant, no-setup persistence.
- **State-based Routing**: For smooth view transitions without URL flicker.

### 🏃‍♂️ Quick Start
1. Ensure you have Node.js installed.
2. Run `npm install` (though in this environment, dependencies are pre-configured).
3. Run `npm run start` or `npm dev`.
4. Open `http://localhost:3000`.

### 📂 Project Structure
```
/
├── components/         # UI Components (TaskCard, TaskForm, etc.)
├── store.ts            # LocalStorage persistence logic
├── types.ts            # Type definitions and Enums
├── App.tsx             # Main application & routing logic
├── index.tsx           # React entry point
└── index.html          # HTML entry point
```

### 🎨 Design Choices
- **Colors**: Primary `Indigo-600` for actions, `Slate` for layout stability, and semantic colors (`Rose`, `Amber`, `Emerald`) for priority levels.
- **Typography**: `Inter` for clarity and modern feel.
- **Accessibility**: Semantic HTML, clear focus states, and high-contrast text.
- **Micro-interactions**: Subtle scale effects on buttons, smooth fade-in animations for new views.

### 📋 Acceptance Checklist
- [x] CRUD actions separated into views.
- [x] Modern & Polished UI/UX.
- [x] Fully responsive (Mobile/Tablet/Desktop).
- [x] End-to-end CRUD functionality with localStorage.
- [x] Form validation (Title required).
- [x] Sorting & Basic Filtering.
- [x] Delete confirmation view.

### ⏭ Backlog (Deferred Items)
1. **Drag and Drop**: Reorder tasks manually (20 min).
2. **User Profiles**: Multiple task lists for different projects (40 min).
3. **PWA Support**: Offline capability via service workers (30 min).
4. **Dark Mode**: Toggle for low-light environments (15 min).

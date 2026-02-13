Technical Specification: Daggerheart Card Creator

1. Project Overview

A web-based design tool for creating Daggerheart cards. The system must support hierarchical organization, live DOM editing, localized image manipulation, and specialized exports (PNG, XML, PDF).

2. Technical Stack

Framework: React (Vite)

Styling: Tailwind CSS

State Management: Zustand with persist middleware

Storage: Dexie.js (IndexedDB wrapper)

Editor: Tiptap (sanitized HTML output)

Export: html-to-image (PNG), jsPDF (PDF)

3. Data Models

3.1 Project Schema

interface ProjectState {
  folders: Folder[];
  currentCardId: string | null;
}

interface Folder {
  id: string;
  name: string;
  decks: Deck[];
}

interface Deck {
  id: string;
  name: string;
  description: string;
  cards: DaggerheartCard[];
}

interface DaggerheartCard {
  id: string;
  template: 'Domain' | 'Ancestry' | 'Class' | 'Feature' | 'Community';
  title: string;
  body: string; // Sanitized HTML from Tiptap
  author: string;
  credits: string;
  image: {
    src: string; // Base64 or Blob URL
    x: number;   // Relative to center
    y: number;
    scale: number;
  };
}


4. Component Requirements

4.1 Card Canvas (63.5mm x 88.9mm)

Use contenteditable or Tiptap inline for text fields.

Constraints: Maintain fixed aspect ratio.

CSS: Use overflow-hidden for the image container and mix-blend-mode for template textures.

4.2 Image Controller

Input: File upload -> Base64.

Interaction:

onMouseDown / onMouseMove: Update image.x and image.y.

Slider: Update image.scale.

Logic: Store coordinates in absolute pixels relative to the frame center.

4.3 Sidebar (Library Explorer)

Implement a nested tree structure.

Actions: Create/Delete Folder, Create/Delete Deck, Duplicate Card.

5. Export Logic

5.1 XML (Local Backup)

Serialize the ProjectState or a single Deck into XML.

Encapsulate body text in <![CDATA[ ... ]]>.

5.2 PDF (Home Print)

Page size: A4 or Letter.

Grid: 3x3 layout.

Logic: Iteratively render DaggerheartCard components to hidden DOM nodes, capture via html-to-image, and insert into jsPDF.

6. Development Roadmap (Agent Instructions)

Phase 1: Setup Vite + Tailwind + Zustand. Define the base DaggerheartCard object.

Phase 2: Build the Card Canvas component with Tiptap integration for the body text.

Phase 3: Implement Dexie.js for persistent local storage of images and card sets.

Phase 4: Develop the jsPDF grid logic for 9-card sheets.

Phase 5 (Future): Integrate Firebase Auth and Google Drive API.
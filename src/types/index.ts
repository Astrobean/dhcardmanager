export interface ProjectState {
    folders: Folder[];
    currentCardId: string | null;
}

export interface Folder {
    id: string;
    name: string;
    decks: Deck[];
}

export interface Deck {
    id: string;
    name: string;
    description: string;
    cards: DaggerheartCard[];
}

export interface DaggerheartCard {
    id: string;
    template: 'Domain' | 'Ancestry' | 'Class' | 'Community' | 'Equipment' | 'Transformation';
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

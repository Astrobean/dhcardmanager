import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { dexieStorage } from '../db/storage'
import type { ProjectState, DaggerheartCard } from '../types'

interface ProjectActions {
    addFolder: (name: string) => void;
    deleteFolder: (id: string) => void;
    addDeck: (folderId: string, name: string, description: string) => void;
    deleteDeck: (folderId: string, deckId: string) => void;
    addCard: (folderId: string, deckId: string, card: Omit<DaggerheartCard, 'id'>) => void;
    updateCard: (folderId: string, deckId: string, cardId: string, updates: Partial<DaggerheartCard>) => void;
    deleteCard: (folderId: string, deckId: string, cardId: string) => void;
    setCurrentCardId: (id: string | null) => void;
}

// Simple ID generator if uuid is not available or for simplicity
const generateId = () => Math.random().toString(36).substring(2, 9);

export const useProjectStore = create<ProjectState & ProjectActions>()(
    persist(
        (set) => ({
            folders: [],
            currentCardId: null,

            addFolder: (name) => set((state) => ({
                folders: [...state.folders, { id: generateId(), name, decks: [] }]
            })),

            deleteFolder: (id) => set((state) => ({
                folders: state.folders.filter((f) => f.id !== id)
            })),

            addDeck: (folderId, name, description) => set((state) => ({
                folders: state.folders.map((f) =>
                    f.id === folderId
                        ? { ...f, decks: [...f.decks, { id: generateId(), name, description, cards: [] }] }
                        : f
                )
            })),

            deleteDeck: (folderId, deckId) => set((state) => ({
                folders: state.folders.map((f) =>
                    f.id === folderId
                        ? { ...f, decks: f.decks.filter((d) => d.id !== deckId) }
                        : f
                )
            })),

            addCard: (folderId, deckId, card) => set((state) => ({
                folders: state.folders.map((f) =>
                    f.id === folderId
                        ? {
                            ...f,
                            decks: f.decks.map((d) =>
                                d.id === deckId
                                    ? { ...d, cards: [...d.cards, { ...card, id: generateId() }] }
                                    : d
                            )
                        }
                        : f
                )
            })),

            updateCard: (folderId, deckId, cardId, updates) => set((state) => ({
                folders: state.folders.map((f) =>
                    f.id === folderId
                        ? {
                            ...f,
                            decks: f.decks.map((d) =>
                                d.id === deckId
                                    ? {
                                        ...d,
                                        cards: d.cards.map((c) =>
                                            c.id === cardId ? { ...c, ...updates } : c
                                        )
                                    }
                                    : d
                            )
                        }
                        : f
                )
            })),

            deleteCard: (folderId, deckId, cardId) => set((state) => ({
                folders: state.folders.map((f) =>
                    f.id === folderId
                        ? {
                            ...f,
                            decks: f.decks.map((d) =>
                                d.id === deckId
                                    ? { ...d, cards: d.cards.filter((c) => c.id !== cardId) }
                                    : d
                            )
                        }
                        : f
                )
            })),

            setCurrentCardId: (id) => set({ currentCardId: id }),
        }),
        {
            name: 'daggerheart-storage',
            storage: createJSONStorage(() => dexieStorage),
        }
    )
)

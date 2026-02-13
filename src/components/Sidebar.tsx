import { useProjectStore } from '../store/useProjectStore'
import { Folder as FolderIcon, Trash2, Plus, Layout } from 'lucide-react'
import { useState } from 'react'

export function Sidebar() {
    const { folders, addFolder, deleteFolder, addDeck, deleteDeck } = useProjectStore()
    const [newFolderName, setNewFolderName] = useState('')

    const handleCreateFolder = () => {
        if (newFolderName.trim()) {
            addFolder(newFolderName)
            setNewFolderName('')
        }
    }

    return (
        <div className="w-64 bg-slate-900 text-slate-100 h-screen flex flex-col border-r border-slate-800">
            <div className="p-4 border-b border-slate-800">
                <h1 className="text-xl font-bold mb-4">DH Card Creator</h1>
                <div className="flex gap-2">
                    <input
                        className="bg-slate-800 text-sm p-2 rounded flex-1 border border-slate-700 focus:border-blue-500 outline-none"
                        placeholder="New Folder"
                        value={newFolderName}
                        onChange={(e) => setNewFolderName(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleCreateFolder()}
                    />
                    <button
                        onClick={handleCreateFolder}
                        className="p-2 bg-blue-600 hover:bg-blue-700 rounded transition-colors"
                    >
                        <Plus size={16} />
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2">
                {folders.map(folder => (
                    <div key={folder.id} className="mb-4">
                        <div className="flex items-center justify-between group px-2 py-1 hover:bg-slate-800 rounded">
                            <div className="flex items-center gap-2 font-medium">
                                <FolderIcon size={16} className="text-blue-400" />
                                {folder.name}
                            </div>
                            <button
                                onClick={() => deleteFolder(folder.id)}
                                className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-red-400"
                            >
                                <Trash2 size={14} />
                            </button>
                        </div>

                        <div className="ml-4 mt-1 border-l-2 border-slate-800 pl-2">
                            <button
                                onClick={() => addDeck(folder.id, 'New Deck', '')}
                                className="flex items-center gap-2 text-sm text-slate-400 hover:text-blue-300 w-full text-left py-1"
                            >
                                <Plus size={12} /> Add Deck
                            </button>

                            {folder.decks.map(deck => (
                                <div key={deck.id} className="mt-1">
                                    <div className="flex items-center justify-between group/deck px-2 py-1 hover:bg-slate-800 rounded text-sm">
                                        <div className="flex items-center gap-2">
                                            <Layout size={14} className="text-purple-400" />
                                            {deck.name}
                                        </div>
                                        <button
                                            onClick={() => deleteDeck(folder.id, deck.id)}
                                            className="opacity-0 group-hover/deck:opacity-100 text-slate-500 hover:text-red-400"
                                        >
                                            <Trash2 size={12} />
                                        </button>
                                    </div>

                                    {/* Cards would go here, maybe listing them or just selecting the deck */}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

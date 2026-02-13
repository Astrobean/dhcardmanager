import { Upload } from 'lucide-react'
import type { DaggerheartCard } from '../types'

interface ImageControllerProps {
    image: DaggerheartCard['image'];
    onUpdate: (updates: Partial<DaggerheartCard['image']>) => void;
}

export function ImageController({ image, onUpdate }: ImageControllerProps) {
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            const reader = new FileReader()
            reader.onload = (e) => {
                const result = e.target?.result as string
                onUpdate({ src: result })
            }
            reader.readAsDataURL(file)
        }
    }

    return (
        <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
            <h3 className="font-semibold mb-3 text-sm text-gray-700">Image Controls</h3>

            {!image.src ? (
                <div className="border-2 border-dashed border-gray-300 rounded p-6 text-center hover:bg-gray-50 transition-colors cursor-pointer relative">
                    <input
                        type="file"
                        accept="image/*"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        onChange={handleFileChange}
                    />
                    <Upload className="mx-auto text-gray-400 mb-2" />
                    <p className="text-sm text-gray-500">Upload Art</p>
                </div>
            ) : (
                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <div className="w-16 h-16 bg-gray-100 rounded border overflow-hidden">
                            <img src={image.src} className="w-full h-full object-cover" />
                        </div>
                        <button
                            onClick={() => onUpdate({ src: '' })}
                            className="text-sm text-red-500 hover:text-red-700 px-2 py-1 rounded hover:bg-red-50"
                        >
                            Remove
                        </button>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-medium text-gray-500">Scale</label>
                        <input
                            type="range"
                            min="0.1"
                            max="3"
                            step="0.05"
                            value={image.scale}
                            onChange={(e) => onUpdate({ scale: parseFloat(e.target.value) })}
                            className="w-full"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-medium text-gray-500">X Position</label>
                        <input
                            type="range"
                            min="-200"
                            max="200"
                            value={image.x}
                            onChange={(e) => onUpdate({ x: parseFloat(e.target.value) })}
                            className="w-full"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-medium text-gray-500">Y Position</label>
                        <input
                            type="range"
                            min="-200"
                            max="200"
                            value={image.y}
                            onChange={(e) => onUpdate({ y: parseFloat(e.target.value) })}
                            className="w-full"
                        />
                    </div>
                </div>
            )}
        </div>
    )
}

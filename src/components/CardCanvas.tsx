import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import type { DaggerheartCard } from '../types'
import { useEffect, useRef, useState } from 'react'
import { cn } from '../lib/utils'

interface CardCanvasProps {
    card: DaggerheartCard;
    onUpdate: (updates: Partial<DaggerheartCard>) => void;
    isLocked?: boolean;
}

const TEMPLATES = ['Ancestry', 'Class', 'Community', 'Domain', 'Equipment', 'Transformation'] as const;

// Helper to get divider path
const getDividerSrc = (template: string) => `/assets/divider-${template.toLowerCase()}.webp`

export function CardCanvas({ card, onUpdate, isLocked = false }: CardCanvasProps) {
    const [isDragOver, setIsDragOver] = useState(false)
    const [showColorPicker, setShowColorPicker] = useState(false)
    const [showTemplatePicker, setShowTemplatePicker] = useState(false)

    // Banner color state (temporary local state or part of card? Should probably be part of card)
    // For now adding it to card model would require type update. 
    // Let's assume we can add it to card.image for now or just use a local state effectively for this session
    // or better, update the type. I'll check types later. 
    // Re-reading feedback: "user should be able to click on the banner to edit its fill color. By default, this should be white."
    // I will assume we can store it in the card object if I updated the type, but I haven't.
    // I'll stick to a default white for now and maybe a local state, but local state resets on reload.
    // I should update the type effectively. But for this step, I'll use a local state and maybe update type next if needed.
    // Actually, I'll just use a fixed list of colors for the picker.
    const [bannerColor, setBannerColor] = useState('#ffffff')

    const imageRef = useRef<HTMLDivElement>(null)
    const isDragging = useRef(false)
    const lastPos = useRef({ x: 0, y: 0 })

    const editor = useEditor({
        extensions: [StarterKit],
        content: card.body,
        onUpdate: ({ editor }) => {
            onUpdate({ body: editor.getHTML() })
        },
        editorProps: {
            attributes: {
                class: 'prose prose-sm focus:outline-none h-full w-full font-body leading-tight text-sm text-gray-800',
            },
        },
    })

    useEffect(() => {
        if (editor && card.body !== editor.getHTML()) {
            editor.commands.setContent(card.body)
        }
    }, [card.body, editor])

    useEffect(() => {
        // If template is missing, default to Ancestry (or whatever matches divider availability)
        if (!card.template) {
            onUpdate({ template: 'Class' }) // Defaulting to one
        }
    }, [])


    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragOver(true)
    }

    const handleDragLeave = () => {
        setIsDragOver(false)
    }

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragOver(false)
        const file = e.dataTransfer.files?.[0]
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader()
            reader.onload = (e) => {
                const result = e.target?.result as string
                onUpdate({ image: { ...card.image, src: result } })
            }
            reader.readAsDataURL(file)
        }
    }

    const handleMouseDown = (e: React.MouseEvent) => {
        if (isLocked || !card.image.src) return;
        isDragging.current = true
        lastPos.current = { x: e.clientX, y: e.clientY }
    }

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging.current || isLocked) return;

        const dx = e.clientX - lastPos.current.x
        const dy = e.clientY - lastPos.current.y

        onUpdate({
            image: {
                ...card.image,
                x: card.image.x + dx,
                y: card.image.y + dy
            }
        })

        lastPos.current = { x: e.clientX, y: e.clientY }
    }

    const handleMouseUp = () => {
        isDragging.current = false
    }

    const handleTemplateSelect = (template: typeof TEMPLATES[number]) => {
        onUpdate({ template })
        setShowTemplatePicker(false)
    }

    return (
        <div
            className="relative bg-white shadow-2xl overflow-hidden flex flex-col font-sans select-none"
            style={{
                width: '375px',
                height: '525px',
            }}
        >
            {/* --- TOP HALF --- */}
            <div
                className={cn(
                    "h-1/2 relative bg-gray-200 overflow-hidden group",
                    isDragOver && "ring-4 ring-dh-cyan ring-inset"
                )}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                ref={imageRef}
                style={{ cursor: !isLocked && card.image.src ? 'move' : 'default' }}
            >
                {/* Placeholder if no image */}
                {!card.image.src && (
                    <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-medium">
                        Drag & Drop Image Here
                    </div>
                )}

                {/* User Image */}
                {card.image.src && (
                    <div
                        className="absolute inset-0 pointer-events-none origin-center"
                        style={{
                            transform: `translate(${card.image.x}px, ${card.image.y}px) scale(${card.image.scale})`,
                            backgroundImage: `url(${card.image.src})`,
                            backgroundSize: 'cover',
                            backgroundRepeat: 'no-repeat',
                            backgroundPosition: 'center',
                            width: '100%',
                            height: '100%'
                        }}
                    />
                )}

                {/* Banner */}
                <div
                    className="absolute top-0 left-[-10px] w-48 h-16 cursor-pointer z-20"
                    onClick={() => setShowColorPicker(!showColorPicker)}
                >
                    {/* Using mask-image to colorize the banner silhouette */}
                    <div
                        className="w-full h-full bg-no-repeat bg-contain"
                        style={{
                            backgroundColor: bannerColor,
                            maskImage: 'url(/assets/banner.webp)',
                            maskSize: 'contain',
                            maskRepeat: 'no-repeat',
                            WebkitMaskImage: 'url(/assets/banner.webp)',
                            WebkitMaskSize: 'contain',
                            WebkitMaskRepeat: 'no-repeat',
                        }}
                    />
                </div>

                {/* Banner Color Picker */}
                {showColorPicker && (
                    <div className="absolute top-12 left-4 bg-white p-2 rounded shadow-lg z-30 flex gap-2 border border-gray-200">
                        {['#ffffff', '#22135f', '#e7c74b', '#ef4444', '#22c55e'].map(color => (
                            <div
                                key={color}
                                className="w-6 h-6 rounded-full border border-gray-300 cursor-pointer hover:scale-110 transition"
                                style={{ backgroundColor: color }}
                                onClick={() => { setBannerColor(color); setShowColorPicker(false); }}
                            />
                        ))}
                    </div>
                )}

                {/* Stress Cost (Conditional) */}
                {card.template === 'Domain' && (
                    <div
                        className="absolute top-2 right-2 w-12 h-12 flex items-center justify-center pointer-events-none z-20 bg-contain bg-center bg-no-repeat"
                        style={{ backgroundImage: 'url(/assets/stress-cost-bg.webp)' }}
                    >
                        <span className="text-white font-bold text-xl drop-shadow-md">1</span>
                    </div>
                )}
            </div>

            {/* Divider */}
            <div className="relative z-10 w-full flex justify-center -mt-3.5 pointer-events-auto cursor-pointer" onClick={() => setShowTemplatePicker(!showTemplatePicker)}>
                <img
                    src={getDividerSrc(card.template || 'Class')}
                    alt="Divider"
                    className="w-full h-auto block"
                />

                {/* Template Picker */}
                {showTemplatePicker && (
                    <div className="absolute top-6 bg-white border border-gray-200 rounded shadow-xl py-1 z-50 text-xs w-32 font-medium">
                        {TEMPLATES.map(t => (
                            <div
                                key={t}
                                className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-gray-700"
                                onClick={(e) => { e.stopPropagation(); handleTemplateSelect(t); }}
                            >
                                {t}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* --- BOTTOM HALF --- */}
            <div className="h-1/2 flex flex-col p-4 pt-2 bg-white relative">
                {/* Title */}
                <input
                    className="bg-transparent text-2xl font-black uppercase font-title text-black mb-1 border-b border-transparent hover:border-dh-cyan focus:border-dh-cyan focus:outline-none w-full"
                    value={card.title}
                    onChange={(e) => onUpdate({ title: e.target.value })}
                    placeholder="CARD TITLE"
                />

                {/* Body */}
                <div className="flex-1 overflow-hidden relative">
                    <EditorContent editor={editor} className="h-full" />
                </div>

                {/* Footer */}
                <div className="mt-auto pt-1 flex items-end justify-between">
                    {/* Artist Input */}
                    <div className="flex items-center gap-1.5 text-[10px] text-gray-500 transform translate-y-1">
                        <img src="/assets/quill-icon.png" alt="Edit" className="w-3 h-3 opacity-60" />
                        <input
                            className="bg-transparent border-b border-transparent hover:border-gray-300 focus:border-dh-cyan outline-none w-24 font-cursive text-sm text-gray-600"
                            placeholder="Artist Name"
                            value={card.author}
                            onChange={(e) => onUpdate({ author: e.target.value })}
                        />
                    </div>

                    {/* Legal + Logo */}
                    <div className="flex items-center gap-2">
                        <span className="text-[8px] text-gray-400 font-cursive tracking-wide">Daggerheart™ Compatible. Terms at Daggerheart.com</span>
                        <img src="/assets/dh-cgl-logo.png" alt="Logo" className="h-6 w-auto opacity-80" />
                    </div>
                </div>
            </div>
        </div>
    )
}

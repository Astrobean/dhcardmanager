import { Lock, ZoomIn, ZoomOut, Move } from 'lucide-react'

interface EditorControlsProps {
    scale: number;
    onScaleChange: (scale: number) => void;
    isLocked: boolean;
    onLockChange: (locked: boolean) => void;
}

export function EditorControls({ scale, onScaleChange, isLocked, onLockChange }: EditorControlsProps) {
    return (
        <div className="flex flex-col gap-4 bg-white p-2 rounded shadow-lg border border-gray-200">
            <button
                onClick={() => onLockChange(!isLocked)}
                className={`p-2 rounded transition-colors ${!isLocked ? 'bg-dh-cyan text-dh-dark-purple' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                title={isLocked ? "Unlock to Move" : "Lock Image"}
            >
                {/* 
                  Feedback: "Change the icon of the lock button to something that indicates movement, like a plus made up of four arrows."
                  Interpretation: When Unlocked (Move Mode), show the Move icon to indicate "Movement is active". 
                  When Locked, show Lock icon to indicate "Movement is locked".
                */}
                {!isLocked ? <Move size={20} /> : <Lock size={20} />}
            </button>

            <div className="h-px bg-gray-200 w-full my-1" />

            <div className="flex flex-col items-center gap-2">
                <ZoomIn size={16} className="text-gray-400" />
                {/* Vertical Slider */}
                <input
                    type="range"
                    min="0.5"
                    max="1.5"
                    step="0.05"
                    value={scale}
                    onChange={(e) => onScaleChange(parseFloat(e.target.value))}
                    className="h-24 w-1 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-vertical"
                    style={{ writingMode: 'vertical-lr', direction: 'rtl' }}
                />
                <ZoomOut size={16} className="text-gray-400" />
            </div>
        </div>
    )
}

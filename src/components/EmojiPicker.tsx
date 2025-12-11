import React, { useState, useRef, useEffect } from "react";
import EmojiPickerReact from "emoji-picker-react";
import type { EmojiClickData } from "emoji-picker-react";
import { Smile } from "lucide-react";

interface EmojiPickerProps {
  onEmojiSelect: (emoji: string) => void;
  currentEmoji?: string;
}

const EmojiPicker: React.FC<EmojiPickerProps> = ({
  onEmojiSelect,
  currentEmoji,
}) => {
  const [showPicker, setShowPicker] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        pickerRef.current &&
        !pickerRef.current.contains(event.target as Node)
      ) {
        setShowPicker(false);
      }
    };

    if (showPicker) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showPicker]);

  const handleEmojiClick = (emojiData: EmojiClickData) => {
    onEmojiSelect(emojiData.emoji);
    setShowPicker(false);
  };

  return (
    <div className="relative" ref={pickerRef}>
      <button
        type="button"
        onClick={() => setShowPicker(!showPicker)}
        className="w-30 h-10 border-2 border-dashed border-gray-300 rounded-lg bg-white flex flex-col items-center justify-center flex-shrink-0 hover:bg-gray-50 transition-colors"
      >
        {currentEmoji ? (
          <span className="text-xl">{currentEmoji}</span>
        ) : (
          <>
            <div className="flex item-center justify-center gap-2">
              <Smile className="w-5 h-5 text-gray-400" />
              <span className="text-[10px] text-gray-600 mt-1">Add Emoji</span>
            </div>
          </>
        )}
      </button>

      {showPicker && (
        <div className="absolute z-50 top-full left-0 mt-2">
          <EmojiPickerReact onEmojiClick={handleEmojiClick} />
        </div>
      )}
    </div>
  );
};

export default EmojiPicker;

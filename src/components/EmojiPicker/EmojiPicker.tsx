import EmojiPickerReact, { type EmojiClickData } from "emoji-picker-react";
import { useState } from "react";
import { Button, Popover } from "@heroui/react";
import { FaceSmile } from "@gravity-ui/icons";

interface EmojiPickerProps {
  onEmojiSelect: (emoji: string) => void;
}

function EmojiPicker({ onEmojiSelect }: EmojiPickerProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleEmojiClick = (emojiData: EmojiClickData) => {
    onEmojiSelect(emojiData.emoji);
    setIsOpen(false);
  };

  return (
    <Popover isOpen={isOpen} onOpenChange={setIsOpen}>
      <Button
        isIconOnly
        variant="ghost"
        aria-label="Choose emoji"
        onPress={() => setIsOpen(!isOpen)}
      >
        <FaceSmile className="size-5 text-gray-500" />
      </Button>

      <Popover.Content>
        <EmojiPickerReact
          onEmojiClick={handleEmojiClick}
          width={320}
          height={400}
          lazyLoadEmojis
        />
      </Popover.Content>
    </Popover>
  );
}

export default EmojiPicker;
import { useRef, useState } from "react";

import { Camera } from "@gravity-ui/icons";

interface AvatarUploaderProps {
  initialImage?: string;
  onImageChange?: (file: File) => void;
}

function AvatarUploader({ initialImage, onImageChange }: AvatarUploaderProps) {
  const [preview, setPreview] = useState(initialImage || "");
  const inputRef = useRef<HTMLInputElement>(null);
  

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) return;

    const imageUrl = URL.createObjectURL(file);
    setPreview(imageUrl);
    onImageChange?.(file);

    e.target.value = "";
  };

  return (
    <div className="relative h-36 w-36 shrink-0">
      {/* Avatar */}
      <div className="group relative h-full w-full overflow-hidden rounded-full border-4 border-white bg-slate-200 shadow-lg">
        {preview ? (
          <img
            src={preview}
            alt="Profile"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center">
            <Camera className="size-8 text-slate-500" />
          </div>
        )}

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="absolute inset-0 flex cursor-pointer flex-col items-center justify-center gap-2 bg-blue-950/50 text-white opacity-0 transition-all duration-300 group-hover:opacity-100 focus-visible:opacity-100"
        >
          <Camera className="size-6" />
          <span className="text-xs font-semibold">Upload Photo</span>
        </button>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        className="hidden"
      />
    </div>
  );
}

export default AvatarUploader;

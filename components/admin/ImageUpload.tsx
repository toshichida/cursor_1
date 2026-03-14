"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";

interface ImageUploadProps {
  value?: string;
  onChange: (value: string) => void;
}

export function ImageUpload({ value, onChange }: ImageUploadProps) {
  const [preview, setPreview] = useState(value || "");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setPreview(result);
      onChange(result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div>
      <Label>画像</Label>
      <div className="mt-2 flex gap-4">
        {preview && (
          <img
            src={preview}
            alt="プレビュー"
            className="w-24 h-24 object-cover rounded border"
          />
        )}
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="text-sm"
        />
      </div>
      {value && !value.startsWith("data:") && (
        <p className="text-xs text-gray-500 mt-1">
          現在の画像URLを使用中。変更するには新しいファイルを選択してください。
        </p>
      )}
    </div>
  );
}

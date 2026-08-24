'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { UploadCloud, X, Image as ImageIcon, Plus } from 'lucide-react';

interface ImageUploadInputProps {
  label: string;
  value: string; // Base64 data URL or image path
  onChange: (base64: string) => void;
  helperText?: string;
}

export const ImageUploadInput: React.FC<ImageUploadInputProps> = ({
  label,
  value,
  onChange,
  helperText = 'Upload an image from your device (JPG, PNG, WebP)',
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload a valid image file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  return (
    <div className="space-y-1.5">
      <label className="block text-stone-300 text-xs font-semibold">{label}</label>

      {value ? (
        <div className="relative h-40 w-full rounded-2xl overflow-hidden bg-black border border-white/20 group">
          <Image src={value} alt="Uploaded preview" fill className="object-cover" />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-3.5 py-1.5 rounded-full bg-white/90 text-[#1b4332] text-xs font-bold uppercase tracking-wider hover:bg-white shadow-lg cursor-pointer"
            >
              Change Photo
            </button>
            <button
              type="button"
              onClick={() => onChange('')}
              className="p-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white shadow-lg cursor-pointer"
              title="Remove photo"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => fileInputRef.current?.click()}
          className={`h-36 w-full rounded-2xl border-2 border-dashed flex flex-col items-center justify-center p-4 text-center cursor-pointer transition-all ${
            isDragging
              ? 'border-emerald-400 bg-emerald-950/30'
              : 'border-white/20 bg-white/[0.03] hover:border-emerald-400/60 hover:bg-white/[0.06]'
          }`}
        >
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-emerald-400 mb-2">
            <UploadCloud className="w-5 h-5" />
          </div>
          <span className="text-xs font-semibold text-white">
            Click to upload photo from your device
          </span>
          <span className="text-[10px] text-stone-400 mt-0.5">{helperText}</span>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={(e) => {
          if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
          }
        }}
        className="hidden"
      />
    </div>
  );
};

interface MultiImageUploadInputProps {
  label: string;
  images: string[];
  onChange: (images: string[]) => void;
}

export const MultiImageUploadInput: React.FC<MultiImageUploadInputProps> = ({
  label,
  images,
  onChange,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFiles = (fileList: FileList) => {
    const readers: Promise<string>[] = [];

    Array.from(fileList).forEach((file) => {
      if (file.type.startsWith('image/')) {
        const p = new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onload = () => {
            if (typeof reader.result === 'string') resolve(reader.result);
          };
          reader.readAsDataURL(file);
        });
        readers.push(p);
      }
    });

    Promise.all(readers).then((newBase64s) => {
      onChange([...images, ...newBase64s]);
    });
  };

  const handleRemove = (index: number) => {
    const updated = images.filter((_, i) => i !== index);
    onChange(updated);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-stone-300 text-xs font-semibold">{label}</label>
        <span className="text-[10px] font-mono text-emerald-300">
          {images.length} photos in gallery
        </span>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
        {images.map((img, idx) => (
          <div
            key={idx}
            className="relative h-20 rounded-xl overflow-hidden bg-black border border-white/20 group"
          >
            <Image src={img} alt="Gallery" fill className="object-cover" />
            <button
              type="button"
              onClick={() => handleRemove(idx)}
              className="absolute top-1 right-1 p-1 bg-black/70 hover:bg-rose-600 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="h-20 rounded-xl border-2 border-dashed border-white/20 hover:border-emerald-400/60 bg-white/[0.03] hover:bg-white/[0.06] flex flex-col items-center justify-center text-stone-400 hover:text-white transition cursor-pointer"
        >
          <Plus className="w-5 h-5 text-emerald-400" />
          <span className="text-[10px] font-semibold mt-1">Add Photos</span>
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*"
        onChange={(e) => {
          if (e.target.files) handleFiles(e.target.files);
        }}
        className="hidden"
      />
    </div>
  );
};

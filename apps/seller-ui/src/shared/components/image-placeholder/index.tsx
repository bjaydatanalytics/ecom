
import { Pencil, WandSparkles, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import Image from "next/image";

const ImagePlaceHolder = ({
  size,
  small,
  onImageChange,
  pictureUploadingLoader,
  onRemove,
  defaultImage = null,
  index = null,
  setSelectedImage,
  setOpenImageModal,
  images,
}: {
  size: string;
  small?: boolean;
  pictureUploadingLoader: boolean;
  onImageChange: (file: File | null, index: number) => void;
  onRemove?: (index: number) => void;
  defaultImage?: string | null;
  setSelectedImage: (e:string) => void;
  images: any;
  setOpenImageModal: (openImageModal: boolean) => void;
  index?: any;
}) => {
  const [imagePreview, setImagePreview] = useState<string | null>(defaultImage);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Optional safety: prevent huge images (recommended)
    if (file.size > 5 * 1024 * 1024) {
      alert("Image too large. Max 5MB allowed.");
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    setImagePreview(previewUrl);
    onImageChange(file, index!);
  };

  // ✅ CRITICAL FIX: Clean blob URLs to prevent browser freezing
  useEffect(() => {
    return () => {
      if (imagePreview && imagePreview.startsWith("blob:")) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  return (
    <div
      className={`relative ${
        small ? "h-[180px]" : "h-[450px]"
      } w-full cursor-pointer bg-[#1e1e1e] border border-gray-600 rounded-lg flex flex-col justify-center items-center`}
    >
      <input
        type="file"
        accept="image/*"
        className="hidden"
        id={`image-upload-${index}`}
        onChange={handleFileChange}
      />

      {imagePreview ? (
        <>
          {/* Remove Button */}
          <button
            type="button"
            disabled={pictureUploadingLoader}
            onClick={() => onRemove?.(index!)}
            className="absolute top-3 right-3 p-2 !rounded bg-red-600 shadow-lg"
          >
            <X size={16} />
          </button>

          {/* Magic Edit Button */}
          <button
            disabled={pictureUploadingLoader}
            className="absolute top-3 right-[70px] p-2 !rounded bg-blue-500 shadow-lg cursor-pointer"
            onClick={() => { 
              setOpenImageModal(true);
              const image = images?.[index];
              if (typeof image === "string") {
                setSelectedImage(image);
              } else if (image && typeof image === "object" && "file_url" in image) {
                setSelectedImage(image.file_url as string);
              } else if (imagePreview) {
                setSelectedImage(imagePreview);
              }
            }}
          >
            <WandSparkles size={16} />
          </button>
        </>
      ) : (
        <label
          htmlFor={`image-upload-${index}`}
          className="absolute top-3 right-3 p-2 !rounded bg-slate-700 shadow-lg cursor-pointer"
        >
          <Pencil size={16} />
        </label>
      )}

      {imagePreview ? (
        <Image
          width={400}
          height={300}
          src={imagePreview}
          alt="uploaded"
          className="w-full h-full object-cover rounded-lg"
          unoptimized // prevents Next.js blob warnings
        />
      ) : (
        <>
          <p
            className={`text-gray-400 ${
              small ? "text-xl" : "text-4xl"
            } font-semibold`}
          >
            {size}
          </p>
          <p
            className={`text-gray-500 ${
              small ? "text-sm" : "text-lg"
            } pt-2 text-center`}
          >
            please choose an image <br />
            according to the expected ratio
          </p>
        </>
      )}
    </div>
  );
};

export default ImagePlaceHolder;

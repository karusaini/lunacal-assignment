"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const GalleryWidget: React.FC = () => {
  const [images, setImages] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleAddImage = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    const newImages = Array.from(files).map((file) =>
      URL.createObjectURL(file)
    );
    setImages((prev) => [...prev, ...newImages]);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < images.length - 1 ? prev + 1 : prev));
  };

  return (
    <div className="bg-[#303439] shadow-lg rounded-xl p-6 w-full">
      {/* Header Row: Gallery Title + Buttons */}
      <div className="flex items-center justify-between mb-6">
        {/* Gallery Title */}
        <div
          className="w-[149px] h-[62px] rounded-[20px] bg-[#171717] shadow-inner flex items-center justify-center"
          style={{ boxShadow: "inset 0px 4px 10px 2px #00000040" }}
        >
          <span
            className="text-white text-[20px] font-medium"
            style={{ lineHeight: "100%" }}
          >
            Gallery
          </span>
        </div>

        {/* Buttons: Add Image + Arrows */}
        <div className="flex items-center gap-3">
          <input
            type="file"
            id="image-upload"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleAddImage}
          />

          <Button
            size="sm"
            className="
              bg-[#303439] text-white font-semibold px-5 py-6 rounded-full
              shadow-lg shadow-black/50 transition transform
              hover:shadow-2xl active:scale-95 cursor-pointer
            "
            onClick={() => document.getElementById("image-upload")?.click()}
          >
            + ADD IMAGE
          </Button>

          <Button
            size="icon"
            onClick={handlePrev}
            disabled={images.length === 0 || currentIndex === 0}
            className={`
              group w-[45px] h-[45px] flex items-center justify-center rounded-full
              bg-gray-900 hover:bg-black shadow-lg hover:shadow-2xl cursor-pointer
              ${
                images.length === 0 || currentIndex === 0
                  ? "bg-gray-900 cursor-not-allowed shadow-none hover:bg-gray-900"
                  : ""
              }
            `}
          >
            <ArrowLeft
              className="w-[14px] h-[14px] text-[#6F787C] group-hover:text-[#A0A8AC] transition-colors"
              strokeWidth={2}
            />
          </Button>

          <Button
            size="icon"
            onClick={handleNext}
            disabled={images.length === 0 || currentIndex === images.length - 1}
            className={`
              group w-[45px] h-[45px] flex items-center justify-center rounded-full
              bg-gray-900 hover:bg-black shadow-lg hover:shadow-2xl cursor-pointer
              ${
                images.length === 0 || currentIndex === images.length - 1
                  ? "bg-gray-900 cursor-not-allowed shadow-none hover:bg-gray-900"
                  : ""
              }
            `}
          >
            <ArrowRight
              className="w-[14px] h-[14px] text-[#6F787C] group-hover:text-[#A0A8AC] transition-colors"
              strokeWidth={2}
            />
          </Button>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-3 gap-6 justify-center">
        <AnimatePresence>
          {images.map((img, idx) => (
            <motion.div
              key={img}
              layout
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 10 }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 15,
              }}
              className="relative overflow-hidden rounded-[24px] shadow-xl"
              style={{ width: "190px", height: "179px" }}
              whileHover={{
                scale: 1.05,
                rotate: 1,
                boxShadow: "0px 8px 25px rgba(163,173,178,0.25)",
                transition: { duration: 0.3, ease: "easeOut" },
              }}
            >
              {/* Image */}
              <motion.img
                src={img}
                alt={`img-${idx}`}
                className="
                  h-full w-full object-cover rounded-[24px]
                  grayscale-50%
                "
                whileHover={{
                  filter: "grayscale(0%) brightness(1.06)",
                  transition: { duration: 0.4 },
                }}
              />

              {/* Overlay */}
              <motion.div
                className="absolute inset-0 bg-[#00000033] rounded-[24px]"
                initial={{ opacity: 0.3 }}
                whileHover={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default GalleryWidget;

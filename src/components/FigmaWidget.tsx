"use client";
import React from "react";
import Image from "next/image";

interface FigmaWidgetProps {
  className?: string;
}

const FigmaWidget: React.FC<FigmaWidgetProps> = ({ className }) => {
  return (
    <div
      className={`flex flex-col items-center opacity-100 ${className}`}
      style={{ width: 24, height: 159.68, gap: 105 }}
    >
      {/* Gradient square */}
      <div
        className="w-6 h-6 rounded-sm"
        style={{
          background:
            "linear-gradient(327.89deg, #4A4E54 -1.73%, #A3ADBA 89.26%)",
        }}
      />

      {/* PNG rectangle */}
      <Image
        src="/images/sample-rectangle.png"
        alt="Rectangle"
        width={24}
        height={31}
        className="rounded-[2.33px]"
      />
    </div>
  );
};

export default FigmaWidget;

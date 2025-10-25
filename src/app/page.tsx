import TabWidget from "@/components/TabWidget";
import GalleryWidget from "@/components/GalleryWidget";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col lg:flex-row bg-black">
      {/* Left panel empty */}
      <div className="hidden lg:block lg:w-1/2 bg-black" />

      {/* Right panel */}
      <div className="w-full lg:w-1/2 flex flex-col items-center p-4 lg:p-8">
        {/* TabWidget */}
        <div className="w-full max-w-[650px]">
          <TabWidget />
        </div>
        {/* Gap between TabWidget and GalleryWidget */}
        <div className="h-6" /> {/* 24px gap */}
        {/* GalleryWidget */}
        <div className="w-full max-w-[650px]">
          <GalleryWidget />
        </div>
      </div>
    </div>
  );
}

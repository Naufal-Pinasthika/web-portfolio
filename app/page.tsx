import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col lg:flex-row px-4 sm:px-8 md:px-12 lg:px-20 xl:px-48">
      {/* Image container */}
      <div className="h-1/2 lg:h-full lg:w-1/2 relative">
        <Image src="/#" alt="" fill className="object-contain">

        </Image>
      </div>
      {/* Text container */}
      <div className="h-1/2 lg:h-full lg:w-1/2 flex flex-col gap-8 items-center justify-center">
        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-bold">
          Welcome to my portfolio!
        </h1>
        {/* Description */}
        <p className="md:text-xl">
          Computer Science student at Institut Teknologi Bandung
          Interested in cybersecurity, software engineering, and IT related! 
        </p>
        <div className="w-full flex gap-4">
          <button className="p-4 rounded-lg ring-black bg-black text-white">View my projects</button>
          <button className="p-4 rounded-lg ring-black">Contact me</button>          
        </div>
      </div>
    </div>
  );
}

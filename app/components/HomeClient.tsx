"use client";

import { useState } from "react";
import Navbar from "./Navbar";

type ContentBlock = {
  headline?: string;
  text: string;
};

type MenuItem = {
  _id: string;
  name: string;
  img: string;
  description: {
    paragraph: string;
    content: ContentBlock[];
  };
};

type HomeClientProps = {
  menuItems: MenuItem[];
};

export default function HomeClient({ menuItems }: HomeClientProps) {
  // activeItem holder navnet (lowercase) på det menupunkt brugeren har klikket på i Navbar
  const [activeItem, setActiveItem] = useState<string | null>(null);

  // Find det fulde menuItem-objekt der matcher activeItem, så vi kan vise dets indhold
  const activeMenuItem = menuItems.find(
    (item) => item.name.toLowerCase() === activeItem,
  );

  return (
    <main className="flex-1 flex items-center justify-center p-6 ">
      <Navbar
        items={menuItems.map((item) => ({ id: item.name.toLowerCase(), name: item.name }))}
        activeItem={activeItem}
        onSelect={setActiveItem}
      />

      {/* Modal/popup: vises kun når der er valgt et menupunkt */}
      {activeItem && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70">
          <div className="bg-black border border-white p-6">
            {/* Luk-knap nulstiller activeItem, så modalen forsvinder */}
            <button onClick={() => setActiveItem(null)}>Luk</button>

            {activeMenuItem && (
              <div>
                <h2>{activeMenuItem.description.paragraph}</h2>

                {/* Render hver tekstblok fra beskrivelsens content-liste */}
                {activeMenuItem.description.content.map((block, index) => (
                  <p key={index}>{block.text}</p>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Intro-video vist på forsiden */}
      <div className="w-full max-w-5xl rounded-lg border border-s-olive-200 overflow-hidden p-3 ">
        <video
          src="/images/intro.mp4"
          autoPlay
          muted
          playsInline
          className="w-full h-auto"
        ></video>
      </div>
    </main>
  );
}

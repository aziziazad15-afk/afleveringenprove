"use client"; //Fordi vi bruger useState og onclick

/* det her er "hjernen" på forsiden: den holder styr på hvad brugeren har klikket på,  */

import { useState } from "react";
import Navbar from "./Navbar";

/* MongoDB/API'et sender. headline?: med ? betyder feltet er valgfrit (kan mangle). content: ContentBlock[] betyder "en liste af ContentBlock-objekter." */
type ContentBlock = {
  headline?: string;
  text: string;
};

/* Her modtager HomeClient en liste af MenuItem */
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
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 p-4">
          <div className="w-[90vw] max-w-5xl max-h-[80vh] overflow-y-auto bg-black border border-white p-6">
            {/* Luk-knap nulstiller activeItem, så modalen forsvinder */}
            <div className="flex justify-end"> 
            <button onClick={() => setActiveItem(null)}>X</button>
            </div>
            {activeMenuItem && (
              <div className="flex flex-col md:flex-row gap-4 mt-2">
                {/* Billedet der hører til dette menupunkt (fra menuItems-dataen) */}
                <img
                  src={`/images/${activeMenuItem.img}`}
                  alt={activeMenuItem.name}
                  className="w-full md:w-1/2 h-auto object-cover"
                />

                <div>
                  <h2 className="text-headline-sub md:text-headline-sub-lg font-bold text-menu-active-bg">
                    {activeMenuItem.description.paragraph}
                  </h2>

                  {/* Render hver tekstblok fra beskrivelsens content-liste */}
                  {activeMenuItem.description.content.map((block, index) => (
                    <p key={index} className="text-body mt-2">
                      {block.text}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      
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

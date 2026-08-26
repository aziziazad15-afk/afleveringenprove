'use client' // Her bruger jeg use client fordi onclick og vi bruger use client fordi på cllients hjemmeside kommer de til at bruge klikke knappen

/* NavItem og NavbarProps er bare opskrifter for data-formen */
type NavItem = {
  id: string // Har id tekst
  name: string // Har name tekst
}
/* Dette komponent Modtager 3 ting udefra  */
type NavbarProps = {
  items: NavItem[] // Modtager NavItem
  activeItem: string | null // Tekst eller intet
  onSelect: (item: string) => void // Denne tjeker TypeScript for at se om den bruger tingene rigtigt. Hvis HomeClient glemmer at give Navbar denne onSelect vil hjemmesiden crash
}

/* HomeClient udfylder items, activeItem, onSelect (sender data ned til Navbar).  */
const Navbar = ({ items, activeItem, onSelect }: NavbarProps) => { //
  const defaultStyle = 'p-2 rounded-md bg-menu-bg text-menu-fg hover:bg-menu-hover-bg hover:text-menu-hover-fg'

  const activeStyle = 'p-2 rounded-md bg-menu-active-bg text-menu-active-fg'
  
  return (
    <nav className="fixed top-0 left-0 z-10 w-full bg-menu-bg px-8 py-4">
      <ul className="flex flex-wrap gap-8 text-menu md:text-menu-lg">
        {items.map((item) => ( /* går igennem items-listen et element ad gangen. Laver hele liste af <li> */ /* item er lille funktion for dette ene item lav den i html */
          <li key={item.id}>{/* uden key fejl */}
            <button
              onClick={() => onSelect(item.id)}/* når klikkes kalder den onSelect og finde item.id  */
              className={activeItem === item.id ? activeStyle : defaultStyle}> {/* ? skifter kun mellem activeStyle og defaultStyle baseret på om knappen er den valgte */}
              {item.name}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar

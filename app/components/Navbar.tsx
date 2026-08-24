'use client'

type NavItem = {
  id: string
  name: string
}

type NavbarProps = {
  items: NavItem[]
  activeItem: string | null
  onSelect: (item: string) => void
}

const Navbar = ({ items, activeItem, onSelect }: NavbarProps) => {

  const defaultStyle = 'p-2 rounded-md bg-menu-bg text-menu-fg hover:bg-menu-hover-bg hover:text-menu-hover-fg'

  const activeStyle = 'p-2 rounded-md bg-menu-active-bg text-menu-active-fg'

  return (
    <nav className="fixed ml-15 flex justify-around py-5">
      <p>Aktiv: {activeItem}</p>

      <ul className="flex gap-15 text-xl ">
        {items.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => onSelect(item.id)}
              className={activeItem === item.id ? activeStyle : defaultStyle}>
              {item.name}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar

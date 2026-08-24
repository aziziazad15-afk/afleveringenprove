import HomeClient from "./components/HomeClient"

export default async function Home() {
  const response = await fetch("http://localhost:4000/api/menu")
  const menuItems = await response.json()

  return <HomeClient menuItems={menuItems} />
}

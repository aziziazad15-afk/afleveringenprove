import HomeClient from "./components/HomeClient"

export default async function Home() {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/menu`)
  const menuItems = await response.json()

  return <HomeClient menuItems={menuItems} />
}

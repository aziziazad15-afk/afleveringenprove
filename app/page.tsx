import HomeClient from "./components/HomeClient"//Henter HomeClent og bruger den nedenunder 

/* page.tsx viser ikke noget den henter bare data fra back-end og den sprøger MongoDB og data sendes tilbage */

//Her vores hjemmeside og async er funktionen må bruge await og de skal vente på data udenfra 
const page = async () => {
  /* Sender en GET-request til min backend og den siger await vent på serviern har svart response */
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/menu`)
  const menuItems = await response.json() //Her siger den await vent på response sender koden tilbage i json sprog

  return <HomeClient menuItems={menuItems} /> //Her sender vi alt det data vi har hentet til HomeClient 
}

export default page

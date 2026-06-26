import Navbar from "./Navbar"

function Layout({children}: {children: any}) {
  return (
    <>
        <Navbar />
        {children}
    </>
  )
}

export default Layout
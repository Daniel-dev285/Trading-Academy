import Logo from "@/components/ui/logo"

function HomeNav() {
  return (
    <nav className="fixed w-full top-0 z-50 bg-background backdrop-blur-md shadow-sm border-b border-border">
      <div className="flex justify-between items-center h-14 pr-5 pl-5 md:pr-16 md:pl-16">
        <Logo />
      </div>
    </nav>
  )
}

export default HomeNav

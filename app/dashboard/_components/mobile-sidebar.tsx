import { Menu } from "lucide-react"

import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetTitle,
    SheetDescription
} from "@/components/ui/sheet"
import Sidebar from "./sidebar"

function MobileSidebar() {
  return (
    <Sheet>
        <SheetTrigger className="md:hidden hover:opacity-75 transition">
            <Menu />
        </SheetTrigger>
        <SheetContent side="left" className="p-0 bg-sidebar">
            <SheetTitle className="sr-only">menu</SheetTitle>
            <SheetDescription className="sr-only">this is the navigation menu</SheetDescription>
            <Sidebar />
        </SheetContent>
    </Sheet>
  )
}

export default MobileSidebar

import Logo from "../../../components/ui/logo"
import SidebarLinks from "./sidebar-links"


function Sidebar() {
    return (
        <div className="h-full border-r border-sidebar-border flex flex-col p-3 md:p-2 overflow-y-auto bg-sidebar shadow-sm">
            <div className="py-3 mb-3">
                <Logo />
            </div>
            <div className="flex flex-col w-full gap-2.5">
                <SidebarLinks />
            </div>
        </div>
    )
}

export default Sidebar

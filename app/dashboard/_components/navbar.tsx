import MobileSidebar from "./mobile-sidebar"
import { UserButton } from "@clerk/nextjs";
import { SkeletonProfile } from "@/components/ui/skeletons";

function Navbar() {
  return (
    <div className="flex h-full items-center justify-between p-6 border-b border-sidebar-border bg-sidebar">
      <div className="flex items-center">
        <MobileSidebar />
      </div>
      <div className="flex items-center">
        <UserButton
          afterSwitchSessionUrl="/"
          fallback={<SkeletonProfile />} 
          />
      </div>
    </div>
  )
}

export default Navbar

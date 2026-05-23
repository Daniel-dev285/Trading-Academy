import Image from "next/image"
import { sora } from "@/components/ui/fonts"

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <Image
        height={28}
        width={28}
        alt="logo"
        src="/logo.svg"
      />
      <h1 className={`${sora.className} font-bold`}>TradeMentor</h1>
    </div>

  )
}

export default Logo

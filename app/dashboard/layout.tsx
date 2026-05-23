import Navbar from './_components/navbar'
import Sidebar from './_components/sidebar'

function Layout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="h-screen flex flex-col md:flex-row md:overflow-hidden">
      <div className="hidden md:flex flex-col w-64">
        <Sidebar />
      </div>
      <div className='grow md:overflow-y-auto'>
        <div className='w-full h-14'>
          <Navbar />
        </div>
        <div className='p-3'>
          {children}
        </div>
        
      </div>
    </div>
  )
}

export default Layout

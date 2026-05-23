import HomeNav from "./_components/navbar"

function Layout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <>
            <header>
                <HomeNav />
            </header>
            <main>
                {children}
            </main>
        </>
    )
}

export default Layout

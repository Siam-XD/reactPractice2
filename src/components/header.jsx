import Nav from "./nav"

const Header = () => {
    return (
        <header className="bg-indigo-950 flex justify-between text-white py-5 px-4">
            <h1 className="font-semibold text-lg"> Welcome to my website!</h1>
            <Nav />
        </header>
    )
}

export default Header
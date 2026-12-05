import { Link } from "react-router-dom";

function Nav() {
    return (
        <nav className="flex justify-between items-center px-8 md:px-16 py-6 border-b border-[#C9C3B5]">
        <Link to="/" className="font-serif text-xl tracking-wide">
          CySec Labs
        </Link>
        </nav>
    )
}
export default Nav;
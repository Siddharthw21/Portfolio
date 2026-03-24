import React from "react";
function Navbar() {

    return (
        <>
        <nav className="bg-black text-[#a78bfa] p-5 justify-end items-center gap-3 flex sticky z-1 top-0 ">
            <ul className="gap-6 flex">
                <li> <a href="/" className="hover:text-white">Home</a></li>
                <li> <a href="/" className="hover:text-white">Projects</a></li>
                <li> <a href="/" className="hover:text-white">Skills</a></li>
                <li> <a href="/" className="hover:text-white">Contact</a></li>
                <li> <a href="/" className="hover:text-white">About</a></li>
            </ul>
        </nav>
        </>
    )

}
export default Navbar;
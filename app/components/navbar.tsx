"use client"

import Link from "next/link";
import { useState } from "react";
import Image from 'next/image'
import NavLink from "./navlink";

const links = [
    {url: "/", title: "Home"},
    {url: "/about", title: "About"},
    {url: "/portfolio", title: "Portfolio"},
    {url: "/contact", title: "Contact"},
];

const Navbar = () => {
    const [open,setOpen] = useState(false);
	return (
		<div className='h-full flex items-center justify-between px-4 sm:px-8 md:px-12 lg:px-20 xl:px-48 text-xl'>
            {/* Navbar Links */}
            <div className="hidden md:flex gap-4 w-1/3">
                {links.map((link) => (
                    <NavLink link={link} key={link.title}/>
                ))}
            </div>
            {/* Logo */}
            <div className="md:hidden lg:flex w-1/3 xl:justify-center">
                <Link href="/" className="text-sm bg-black rounded-md p-1 font-semibold flex items-center justify-center">
                <span className="text-white mr-1"> Naufal</span>
                <span className="w-18 h-8 rounded bg-white text-black ml-0.5 flex items-center justify-center">Pinasthika</span>
                </Link>
            </div>
            {/* Links to socials (Linkedin, Github, etc.) */}
            <div className="hiiden md:flex gap-4 w-1/3">
                <Link href="https://github.com/Naufal-Pinasthika">
                    <Image src="/github.png" alt="" width={24} height={24}>
                    </Image>
                </Link>
                <Link href="https://www.linkedin.com/in/anindya-naufal-pinasthika-080446296/">
                    <Image src="/linkedin.png" alt="" width={24} height={24}>
                    </Image>
                </Link>                
            </div>
            {/* Menu */}
            <div className="md:hidden">
                <button 
                    className="w-10 h-8 flex flex-col justify-between z-50 relative"
                    onClick={(() => setOpen(!open))}>
                    <div className="w-10 h-1 bg-black rounded"></div>
                    <div className="w-10 h-1 bg-black rounded"></div>
                    <div className="w-10 h-1 bg-black rounded"></div>
                </button>
                {/* Menu List */}
                { open && 
                    <div className="absolute top-0 left-0 w-screen h-screen bg-black text-white flex flex-col items-center justify-center gap-8 text-4xl">
                        {links.map(link =>(
                            <Link href={link.url} key={link.title}>{link.title}</Link>
                        ))}
                    </div>
                }
            </div>
		</div>
	)
}

export default Navbar; 
import Link from "next/link";
import React from "react";

const Header = () => {
  return (
    <header className="py-6 px-4 md:px-[10%] flex items-center justify-between bg-custom">
      <h1 className="font-bold text-xl">Logo</h1>

      <nav>
        <ul className="flex gap-6 text-[18px]">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/test">Test</Link>
          </li>
          <li>
            <Link href="/test-2">Test</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;

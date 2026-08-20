import React, { useEffect, useRef, useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("Home");

  const navRef = useRef(null);
  const [selectorStyle, setSelectorStyle] = useState({
    left: 0,
    width: 0,
  });

  const navItems = [
    { name: "Home", href: "#" },
    { name: "Properties", href: "#properties" },
    { name: "About Us", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  // Move the selector whenever active item changes
  const updateSelector = () => {
    if (!navRef.current) return;

    const activeItem = navRef.current.querySelector(
      `[data-nav="${active}"]`
    );

    if (!activeItem) return;

    setSelectorStyle({
      left: activeItem.offsetLeft,
      width: activeItem.offsetWidth,
    });
  };

  useEffect(() => {
    updateSelector();

    window.addEventListener("resize", updateSelector);

    return () => {
      window.removeEventListener("resize", updateSelector);
    };
  }, [active]);

  const handleNavClick = (item) => {
    setActive(item.name);
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200/60 bg-[#F8F7F4]/90 backdrop-blur-lg">
      
     
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">

      
        <a href="#" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900">
            <span className="text-lg font-bold text-[#C9A227]">
              R
            </span>
          </div>

          <span className="text-xl font-bold tracking-tight text-slate-900">
            RealEstate
          </span>
        </a>

        
        <div
          ref={navRef}
          className="relative hidden items-center gap-2 md:flex"
        >

         
          <span
            className="absolute top-0 h-full rounded-xl bg-slate-900 transition-all duration-500 ease-[cubic-bezier(0.68,-0.55,0.265,1.55)]"
            style={{
              left: `${selectorStyle.left}px`,
              width: `${selectorStyle.width}px`,
            }}
          />

          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              data-nav={item.name}
              onClick={() => handleNavClick(item)}
              className={`relative z-10 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-300 ${
                active === item.name
                  ? "text-white"
                  : "text-slate-700 hover:text-[#C9A227]"
              }`}
            >
              {item.name}
            </a>
          ))}
        </div>

       
        <div className="hidden md:block">
          <a
            href="#contact"
            className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition duration-300 hover:bg-[#C9A227] hover:text-slate-900"
          >
            Get Started
          </a>
        </div>

        
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-slate-300 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          <span
            className={`h-0.5 w-6 bg-slate-900 transition-all duration-300 ${
              isOpen
                ? "translate-y-2 rotate-45"
                : ""
            }`}
          />

          <span
            className={`h-0.5 w-6 bg-slate-900 transition-all duration-300 ${
              isOpen
                ? "opacity-0"
                : "opacity-100"
            }`}
          />

          <span
            className={`h-0.5 w-6 bg-slate-900 transition-all duration-300 ${
              isOpen
                ? "-translate-y-2 -rotate-45"
                : ""
            }`}
          />
        </button>
      </div>

      <div
        className={`overflow-hidden border-t border-slate-200 bg-[#F8F7F4] px-6 transition-all duration-300 md:hidden ${
          isOpen
            ? "max-h-96 py-5 opacity-100"
            : "max-h-0 py-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-2">

          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => handleNavClick(item)}
              className={`rounded-lg px-4 py-3 text-sm font-medium transition-all duration-300 ${
                active === item.name
                  ? "bg-slate-900 text-white"
                  : "text-slate-700 hover:bg-slate-100 hover:text-[#C9A227]"
              }`}
            >
              {item.name}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="mt-2 rounded-lg bg-slate-900 px-5 py-3 text-center text-sm font-medium text-white transition duration-300 hover:bg-[#C9A227] hover:text-slate-900"
          >
            Get Started
          </a>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
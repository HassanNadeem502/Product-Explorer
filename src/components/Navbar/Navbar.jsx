import { Link } from "react-router-dom";

function Navbar() {
    return (
        <div>
            <header class="w-full" data-purpose="main-header">

<nav className="bg-[#050b18] text-white px-6 py-4 flex items-center justify-between shadow-md" data-purpose="navigation-bar">

<div className="flex-1" data-purpose="logo-container">
<span className="text-xl font-bold tracking-tight">Product Explorer</span>
</div>

<div className="flex-1 flex justify-center" data-purpose="central-links">
<Link
  className="text-white font-medium nav-link-active hover:text-gray-300 transition-colors"
  data-purpose="home-link"
  to="/"
>
  Home
</Link>
</div>

<div className="flex-1 flex justify-end" data-purpose="header-actions">

<button aria-label="Shopping Cart" className="p-1 hover:text-gray-300 transition-colors" data-purpose="cart-button" type="button">
<svg className="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" viewbox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
<path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" stroke-linecap="round" stroke-linejoin="round"></path>
</svg>
</button>
</div>

</nav>
</header>
        </div>
    )
}

export default Navbar

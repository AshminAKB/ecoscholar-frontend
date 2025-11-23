import { Link, useLocation } from "react-router-dom";
import { HiOutlineHeart, HiOutlineShoppingCart } from "react-icons/hi2";
import { HiOutlineUser } from "react-icons/hi";
import { HiMiniBars3CenterLeft } from "react-icons/hi2";
import { Book, GraduationCap, Library } from "lucide-react";
import { MdSell as Sell } from "react-icons/md";
import { motion, AnimatePresence, useAnimation } from "framer-motion";
import { RiDashboardLine } from "react-icons/ri";
import { FiShoppingBag } from "react-icons/fi";
import { BsCart3 } from "react-icons/bs";
import { MdPayment } from "react-icons/md";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";

import avatarImg from "../assets/avatar.png"
import navlogo from "../assets/navlogo.png"
import { useState, useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { useAuth } from "../context/AuthContext";

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, TextPlugin);

const navigation = [
    {name: "Dashboard", href:"/user-dashboard", icon: <RiDashboardLine className="size-5" />},
    {name: "Orders", href:"/orders", icon: <FiShoppingBag className="size-5" />},
    {name: "Cart Page", href:"/cart", icon: <BsCart3 className="size-5" />},
    {name: "Check Out", href:"/checkout", icon: <MdPayment className="size-5" />},
    {name: "Wishlist", href:"/wishlist", icon: <HiOutlineHeart className="size-5 text-red-500" />},
]

const menuItems = [
    {label: "Collections", href:"/all-items", icon: <Book className="w-5 h-5" />},
    {label: "Sell", href:"/Sell", icon: <Sell className="w-5 h-5" />},
    {label: "Study Materials", href:"/studymaterials", icon: <GraduationCap className="w-5 h-5" />},
    {label: "Library", href:"/library", icon: <Library className="w-5 h-5" />},
]

// Variants for menu item animations
const menuItemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: (index) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: index * 0.1,
            duration: 0.3,
            ease: "easeOut"
        }
    }),
    hover: {
        scale: 1.05,
        y: -3,
        color: "#22c55e",
        boxShadow: "0 2px 10px rgba(34, 197, 94, 0.3)",
        transition: {
            type: "spring",
            stiffness: 300,
            damping: 10
        }
    },
    tap: {
        scale: 0.95
    }
};

// Cart button variants
const cartButtonVariants = {
    initial: { scale: 1 },
    hover: {
        scale: 1.08,
        backgroundColor: "#16a34a",
        boxShadow: "0 4px 12px rgba(34, 197, 94, 0.4)",
        transition: {
            type: "spring",
            stiffness: 400,
            damping: 10
        }
    },
    tap: { scale: 0.95 },
    pulse: {
        scale: [1, 1.1, 1],
        boxShadow: [
            "0 0 0 rgba(34, 197, 94, 0)", 
            "0 0 20px rgba(34, 197, 94, 0.7)", 
            "0 0 0 rgba(34, 197, 94, 0)"
        ],
        transition: {
            duration: 0.4,
            repeat: 2,
            repeatType: "reverse",
            ease: "easeInOut"
        }
    }
};

// Shimmer effect for logo
const shimmer = {
    hidden: { 
        backgroundPosition: "200% 0",
        opacity: 0.7
    },
    visible: {
        backgroundPosition: "-200% 0",
        opacity: 1,
        transition: {
            repeat: Infinity,
            duration: 3,
            ease: "linear"
        }
    }
};

const Navbar = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false)
    const [isOpen, setIsOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)
    const [isVisible, setIsVisible] = useState(true)
    const [prevScrollPos, setPrevScrollPos] = useState(0)
    const cartItems = useSelector(state => state.cart.cartItems);
    const wishlistItems = useSelector(state => state.wishlist.wishlistItems);
    const {currentUser, logout} = useAuth()
    const location = useLocation();
    const isHomePage = location.pathname === '/' || location.pathname === '/home';
    
    // Refs for GSAP animations
    const navbarRef = useRef(null);
    const logoRef = useRef(null);
    const menuRef = useRef(null);
    const cartRef = useRef(null);
    const avatarRef = useRef(null);
    const shimmerRef = useRef(null);
    const dropdownRef = useRef(null);
    
    // Framer Motion controls
    const cartControls = useAnimation();
    const logoControls = useAnimation();
    
    // Handle click outside dropdown
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target) && 
                avatarRef.current && !avatarRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);
    
    const handleLogOut = () => {
        logout()
    }

    const handleNavigation = (href) => {
        window.location.href = href;
        setIsOpen(false);
        window.scrollTo(0, 0);
    }

    // Initialize GSAP animations
    useEffect(() => {
        // Create a timeline for navbar entrance
        const tl = gsap.timeline({ defaults: { ease: "power3.out" }});
        
        // Animate navbar elements on first load
        tl.fromTo(navbarRef.current, 
            { y: -100, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8 }
        )
        .fromTo(logoRef.current,
            { scale: 0.8, opacity: 0, rotation: -10 },
            { scale: 1, opacity: 1, rotation: 0, duration: 0.5, ease: "back.out(1.7)" },
            "-=0.5"
        )
        .fromTo(menuRef.current?.children || [],
            { y: -20, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.1, duration: 0.3 },
            "-=0.3"
        )
        .fromTo([cartRef.current, avatarRef.current],
            { scale: 0.8, opacity: 0 },
            { scale: 1, opacity: 1, stagger: 0.1, duration: 0.3 },
            "-=0.2"
        );
        
        // Start logo shimmer animation
        logoControls.start("visible");
        
        // Create a ScrollTrigger for navbar background effect with enhanced animation
        if (isHomePage) {
            ScrollTrigger.create({
                start: "top top",
                end: "10% top",
                onUpdate: (self) => {
                    const progress = self.progress;
                    gsap.to(navbarRef.current, {
                        backgroundColor: `rgba(0, 0, 0, ${Math.min(0.95, progress * 1.5)})`,
                        backdropFilter: `blur(${progress * 8}px)`,
                        boxShadow: progress > 0.5 
                            ? `0 4px 20px rgba(0, 0, 0, 0.2), 0 0 ${progress * 30}px rgba(34, 197, 94, ${progress * 0.15})` 
                            : 'none',
                        duration: 0.1
                    });
                    
                    // Scale menu items based on scroll
                    gsap.to(menuRef.current?.children || [], {
                        scale: 1 - (progress * 0.05),
                        duration: 0.1
                    });
                }
            });
        }
        
        // Setup hover effects for menu items using GSAP
        if (menuRef.current) {
            Array.from(menuRef.current.children).forEach(child => {
                child.addEventListener('mouseenter', () => {
                    gsap.to(child, {
                        y: -3,
                        duration: 0.2,
                        ease: "power1.out"
                    });
                });
                
                child.addEventListener('mouseleave', () => {
                    gsap.to(child, {
                        y: 0,
                        duration: 0.2,
                        ease: "power1.in"
                    });
                });
            });
        }
        
        return () => {
            // Cleanup event listeners
            if (menuRef.current) {
                Array.from(menuRef.current.children).forEach(child => {
                    child.removeEventListener('mouseenter', () => {});
                    child.removeEventListener('mouseleave', () => {});
                });
            }
        };
    }, [isHomePage, logoControls]);
    
    // Effect to pulse cart when items are added with enhanced animation
    useEffect(() => {
        if (cartItems.length > 0) {
            cartControls.start("pulse");
            
            // Add a subtle bounce effect to cart
            gsap.to(cartRef.current, {
                y: [-5, 0], 
                duration: 0.3, 
                ease: "elastic.out(1, 0.3)"
            });
        }
    }, [cartItems.length, cartControls]);

    // Enhanced scroll event listener
    useEffect(() => {
        const handleScroll = () => {
            const currentScrollPos = window.scrollY;
            
            // Determine if we're scrolling up or down
            const isScrollingDown = currentScrollPos > prevScrollPos;
            
            // Update visibility based on scroll direction and position
            setIsVisible(!isScrollingDown || currentScrollPos < 10);
            setIsScrolled(currentScrollPos > 0);
            
            setPrevScrollPos(currentScrollPos);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [prevScrollPos]);

    const token = localStorage.getItem('token');
  
    return (
        <nav 
            ref={navbarRef}
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${
            isHomePage 
                ? isScrolled 
                    ? 'bg-black/95 backdrop-blur-md shadow-md' 
                    : 'bg-transparent'
                : 'bg-black/95 shadow-md'
            } ${!isVisible ? '-translate-y-full' : 'translate-y-0'}`}
        >
            <header className="max-w-screen-2xl mx-auto px-4 py-3 md:py-4">
                <div className={`flex justify-between items-center bg-transparent ${isOpen ? 'bg-black/95' : 'text-gray-800'}`}>
                    {/* left side with enhanced logo */}
                    <div className="flex items-center relative">
                        <motion.div
                            className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-green-300/30 to-transparent bg-[length:200%_100%]"
                            initial="hidden"
                            animate={logoControls}
                            variants={shimmer}
                        />
                        {/* Animated EcoScholar Text */}
                        <div className="flex items-center">
                            <motion.div 
                                className="relative cursor-pointer flex items-end"
                                onClick={() => window.location.href = '/'}
                                whileHover={{ 
                                    scale: 1.05,
                                    transition: { 
                                        type: "spring", 
                                        stiffness: 300, 
                                        damping: 10 
                                    }
                                }}
                                whileTap={{ scale: 0.95 }}
                            >
                                {/* Eco Text with animation */}
                                <motion.span 
                                    className="text-2xl md:text-3xl font-bold text-emerald-500"
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ 
                                        opacity: 1, 
                                        y: 0,
                                        textShadow: ["0 0 0px rgba(16, 185, 129, 0)", "0 0 10px rgba(16, 185, 129, 0.5)", "0 0 0px rgba(16, 185, 129, 0)"],
                                    }}
                                    transition={{ 
                                        duration: 0.5,
                                        textShadow: {
                                            duration: 2,
                                            repeat: Infinity,
                                            repeatType: "loop"
                                        }
                                    }}
                                >
                                    Eco
                                </motion.span>
                                {/* Scholar Text with different animation */}
                                <motion.span 
                                    className="text-2xl md:text-3xl font-bold text-sky-400"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ 
                                        opacity: 1, 
                                        y: 0,
                                        textShadow: ["0 0 0px rgba(56, 189, 248, 0)", "0 0 10px rgba(56, 189, 248, 0.5)", "0 0 0px rgba(56, 189, 248, 0)"],
                                    }}
                                    transition={{ 
                                        duration: 0.5,
                                        delay: 0.2,
                                        textShadow: {
                                            duration: 2,
                                            repeat: Infinity,
                                            repeatType: "loop",
                                            delay: 1
                                        }
                                    }}
                                >
                                    Scholar
                                </motion.span>
                            </motion.div>
                        </div>
                    </div>
                    <div className="flex items-center md:gap-16 gap-2">
                        {/* Theme Menu - Hidden on mobile */}
                        <div ref={menuRef} className="hidden md:flex items-center gap-8">
                            {menuItems.map((item, index) => {
                                // Skip wishlist item if there are no items in it and it's a wishlist menu item
                                if (item.isWishlist && wishlistItems.length === 0) {
                                    return null;
                                }
                                
                                return (
                                    <motion.button
                                        key={item.label}
                                        custom={index}
                                        initial="hidden"
                                        animate="visible"
                                        whileHover="hover"
                                        whileTap="tap"
                                        variants={menuItemVariants}
                                        onClick={() => handleNavigation(item.href)}
                                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-bold transition-all duration-200 backdrop-blur-sm ${item.className || ''} ${isOpen ? 'text-gray-200 hover:text-green-500 hover:bg-gray-800' : 'text-gray-200 hover:text-green-500 hover:bg-gray-100/5'}`}
                                    >
                                        <motion.div 
                                            whileHover={{ 
                                                rotate: [0, -10, 10, -5, 0],
                                                scale: 1.2,
                                                color: "#22c55e",
                                                transition: { duration: 0.5 }
                                            }}
                                            className="relative"
                                        >
                                            {/* Add glow effect to icons */}
                                            <motion.div
                                                className="absolute inset-0 bg-green-500 rounded-full filter blur-md opacity-0"
                                                whileHover={{ opacity: 0.4, scale: 1.4 }}
                                            />
                                        {item.icon}
                                        </motion.div>
                                        <span className="relative">
                                        {item.label}
                                            <motion.div 
                                                className="absolute bottom-0 left-0 h-0.5 w-0 bg-green-500"
                                                whileHover={{ width: "100%" }}
                                                transition={{ duration: 0.2 }}
                                            />
                                        </span>
                                        {item.isWishlist && wishlistItems.length > 0 && (
                                            <span className="ml-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                                                {wishlistItems.length}
                                            </span>
                                        )}
                                    </motion.button>
                                );
                            })}
                        </div>
                    </div>

                    {/* right side */}
                    <div className="relative flex items-center space-x-2 md:space-x-3">
                        <div ref={avatarRef} className="relative">
                            {
                                currentUser ? <>
                                <motion.button 
                                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                    className="focus:outline-none rounded-full"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                >
                                    <motion.img 
                                        src={avatarImg} 
                                        alt="" 
                                        className={`size-7 rounded-full ${currentUser ? '' : ''}`}
                                        initial={{ rotate: 0 }}
                                        animate={isDropdownOpen ? { rotate: 360, scale: 1.1 } : { rotate: 0 }}
                                        transition={{ duration: 0.5, ease: "easeInOut" }}
                                    />
                                </motion.button>
                                {/* show dropdowns */}
                                <AnimatePresence>
                                {
                                    isDropdownOpen && (
                                        <motion.div 
                                            ref={dropdownRef}
                                            className="absolute right-0 mt-2 w-48 bg-gray-900 shadow-lg rounded-md z-40 border border-gray-700 overflow-hidden"
                                            initial={{ opacity: 0, y: -10, height: 0 }}
                                            animate={{ opacity: 1, y: 0, height: 'auto' }}
                                            exit={{ opacity: 0, y: -10, height: 0 }}
                                            transition={{ 
                                                duration: 0.2,
                                                ease: "easeOut"
                                            }}
                                        >
                                            <ul className="py-1">
                                                {
                                                    navigation.map((item, index) => (
                                                        // Only show wishlist item in the dropdown if there are wishlist items
                                                        (item.name !== "Wishlist" || (item.name === "Wishlist" && wishlistItems.length > 0)) && (
                                                            <motion.li 
                                                                key={item.name} 
                                                                onClick={() => setIsDropdownOpen(false)}
                                                                initial={{ opacity: 0, x: -20 }}
                                                                animate={{ opacity: 1, x: 0 }}
                                                                transition={{ delay: index * 0.05 }}
                                                            >
                                                                <Link to={item.href} 
                                                                    className="block px-4 py-3 text-sm bg-black/95 hover:bg-gray-800 hover:text-green-500 flex items-center gap-2 transition-colors"
                                                                    onClick={() => {
                                                                        window.scrollTo(0, 0);
                                                                    }}
                                                                >
                                                                    <motion.div
                                                                        whileHover={{ 
                                                                            rotate: [0, -10, 10, -5, 0],
                                                                            transition: { duration: 0.5 }
                                                                        }}
                                                                >
                                                                    {item.icon}
                                                                    </motion.div>
                                                                    {item.name}
                                                                </Link>
                                                            </motion.li>
                                                        )
                                                    ))
                                                }
                                                <motion.li
                                                    initial={{ opacity: 0, x: -20 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: navigation.length * 0.05 }}
                                                >
                                                    <button
                                                    onClick={handleLogOut}
                                                    className="block w-full text-left px-4 py-3 text-sm text-gray-200 hover:bg-gray-800 hover:text-green-500 transition-colors">
                                                        Logout
                                                    </button>
                                                </motion.li>
                                            </ul>
                                        </motion.div>
                                    )
                                }
                                </AnimatePresence>
                                </> : token ? <Link to="/dashboard" className='border-b-2 border-white-500 text-green-500'>Dashboard</Link> : (
                                    <motion.div
                                        whileHover={{ scale: 1.15 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                    <Link to="/login" className="p-2"> 
                                            <HiOutlineUser className={`size-6 ${isOpen ? 'text-gray-200 hover:text-green-500' : 'text-gray-200 hover:text-green-500'}`} />
                                    </Link>
                                    </motion.div>
                                )
                            }
                        </div>
                        
                        {/* Only show wishlist icon when there are items in it - with enhanced animation */}
                        {wishlistItems.length > 0 && (
                            <Link to="/wishlist" className="block p-2 relative">
                                <motion.div
                                    initial={{ scale: 1 }}
                                    whileHover={{ 
                                        scale: 1.15,
                                        rotate: [0, -10, 10, -10, 0],
                                        transition: { duration: 0.5 }
                                    }}
                                    animate={{ 
                                        scale: [1, 1.2, 1],
                                        filter: ["brightness(1)", "brightness(1.3)", "brightness(1)"],
                                        color: ["#ef4444", "#f87171", "#ef4444"]
                                    }}
                                    transition={{ 
                                        duration: 1.5,
                                        repeat: Infinity,
                                        repeatType: "loop"
                                    }}
                                    className="relative"
                                >
                                    {/* Enhanced pulsing effect behind heart */}
                                    <motion.div
                                        initial={{ opacity: 0.3, scale: 1 }}
                                        animate={{ 
                                            opacity: [0.3, 0, 0.3],
                                            scale: [1, 1.5, 1]
                                        }}
                                        transition={{ 
                                            duration: 1.5,
                                            repeat: Infinity,
                                            repeatType: "loop"
                                        }}
                                        className="absolute inset-0 bg-red-200 rounded-full -z-10"
                                    ></motion.div>
                                    
                                    <HiOutlineHeart className={`size-6 text-red-500 drop-shadow-glow`} />
                                    <motion.span 
                                        className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center shadow-lg shadow-red-300"
                                        initial={{ scale: 0 }}
                                        animate={{ scale: [0, 1.2, 1] }}
                                        transition={{ duration: 0.3, ease: "backOut" }}
                                    >
                                        {wishlistItems.length}
                                    </motion.span>
                                </motion.div>
                            </Link>
                        )}

                        {/* Enhanced cart button */}
                        <motion.div
                            ref={cartRef}
                            variants={cartButtonVariants}
                            initial="initial"
                            animate={cartControls}
                            whileHover="hover"
                            whileTap="tap"
                            className="relative"
                        >
                        <Link to="/cart" className="bg-green-600 hover:bg-green-700 p-2 sm:px-6 flex items-center rounded-md text-white transition-colors">
                                <motion.div
                                    whileHover={{ 
                                        rotate: [0, -10, 10, -5, 0],
                                        scale: 1.2,
                                        transition: { duration: 0.5 }
                                    }}
                                    className="relative"
                                >
                                    {/* Add glow effect to cart icon */}
                                    <motion.div
                                        className="absolute inset-0 bg-white rounded-full filter blur-md opacity-0"
                                        whileHover={{ opacity: 0.4, scale: 1.4 }}
                                        transition={{ duration: 0.2 }}
                                    />
                            <HiOutlineShoppingCart className='size-5' />
                                </motion.div>
                                {
                                    cartItems.length > 0 ? (
                                        <motion.span 
                                            className="text-sm font-semibold sm:ml-1"
                                            initial={{ scale: 0.8 }}
                                            animate={{ 
                                                scale: [0.8, 1.2, 1],
                                                transition: { duration: 0.3 }
                                            }}
                                            key={cartItems.length}
                                        >
                                            {cartItems.length}
                                        </motion.span>
                                    ) : (
                                        <span className="text-sm font-semibold sm:ml-1">0</span>
                                    )
                            }
                        </Link>
                            {cartItems.length > 0 && (
                                <>
                                    {/* Enhanced notification dot */}
                                    <motion.div
                                        className="absolute -top-1 -right-1 w-2 h-2 bg-white rounded-full"
                                        initial={{ scale: 0 }}
                                        animate={{ 
                                            scale: [0, 1, 0],
                                            opacity: [0, 1, 0],
                                        }}
                                        transition={{ 
                                            duration: 1.5,
                                            repeat: Infinity,
                                            repeatType: "loop"
                                        }}
                                    />
                                    {/* Add outer glow */}
                                    <motion.div
                                        className="absolute -top-1 -right-1 w-2 h-2 rounded-full"
                                        initial={{ scale: 1 }}
                                        animate={{ 
                                            scale: [1, 2.5, 1],
                                            opacity: [0.7, 0, 0.7],
                                            boxShadow: [
                                                "0 0 5px rgba(255, 255, 255, 0.5)",
                                                "0 0 10px rgba(255, 255, 255, 0.8)",
                                                "0 0 5px rgba(255, 255, 255, 0.5)"
                                            ]
                                        }}
                                        transition={{ 
                                            duration: 2,
                                            repeat: Infinity,
                                            repeatType: "loop"
                                        }}
                                    />
                                </>
                            )}
                        </motion.div>

                        {/* Mobile Menu Button - Enhanced */}
                        <motion.button 
                            onClick={() => setIsOpen(!isOpen)}
                            className="md:hidden relative p-2.5 rounded-lg focus:outline-none overflow-hidden group"
                            aria-label="Toggle mobile menu"
                            whileHover={{ 
                                scale: 1.1,
                            }}
                            whileTap={{ 
                                scale: 0.9,
                                transition: { duration: 0.1 }
                            }}
                        >
                            {/* Background effect with enhanced hover colors */}
                            <motion.div 
                                className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100"
                                initial={{ background: "radial-gradient(circle, rgba(34, 197, 94, 0) 0%, rgba(34, 197, 94, 0) 100%)" }}
                                animate={isOpen 
                                    ? { 
                                        background: "radial-gradient(circle, rgba(16, 185, 129, 0.25) 0%, rgba(5, 150, 105, 0.15) 70%)",
                                        boxShadow: "0 0 15px rgba(16, 185, 129, 0.6)"
                                    } 
                                    : {
                                        background: "radial-gradient(circle, rgba(34, 197, 94, 0) 0%, rgba(34, 197, 94, 0) 100%)",
                                        boxShadow: "none"
                                    }
                                }
                                whileHover={{
                                    background: "radial-gradient(circle, rgba(56, 189, 248, 0.2) 0%, rgba(14, 165, 233, 0.15) 50%, rgba(59, 130, 246, 0.1) 100%)",
                                    boxShadow: "0 0 12px rgba(56, 189, 248, 0.4)"
                                }}
                                transition={{ duration: 0.3 }}
                            />

                            {/* Hamburger icon with animated bars and new colors */}
                            <div className="relative w-6 h-5 flex flex-col justify-between items-center">
                                <motion.span 
                                    className={`w-full h-0.5 rounded-full block transition-all transform origin-left ${
                                        isOpen 
                                        ? 'bg-emerald-400' 
                                        : 'bg-gray-200 group-hover:bg-sky-400'
                                    }`}
                                    initial={false}
                                    animate={isOpen 
                                        ? { rotate: 45, y: -2, width: "100%" } 
                                        : { rotate: 0, y: 0, width: "100%" }
                                    }
                                    transition={{ duration: 0.3, ease: "anticipate" }}
                                />
                                <motion.span 
                                    className={`h-0.5 rounded-full block transition-all ${
                                        isOpen 
                                        ? 'bg-emerald-400' 
                                        : 'bg-gray-200 group-hover:bg-sky-400'
                                    }`}
                                    initial={false}
                                    animate={isOpen 
                                        ? { width: 0, opacity: 0, x: 20 } 
                                        : { width: "75%", opacity: 1, x: 0 }
                                    }
                                    transition={{ duration: 0.3 }}
                                />
                                <motion.span 
                                    className={`w-full h-0.5 rounded-full block transition-all transform origin-left ${
                                        isOpen 
                                        ? 'bg-emerald-400' 
                                        : 'bg-gray-200 group-hover:bg-sky-400'
                                    }`}
                                    initial={false}
                                    animate={isOpen 
                                        ? { rotate: -45, y: 2, width: "100%" } 
                                        : { rotate: 0, y: 0, width: "100%" }
                                    }
                                    transition={{ duration: 0.3, ease: "anticipate" }}
                                />
                            </div>

                            {/* Enhanced pulse effect when opening/closing with color transition */}
                            {isOpen && (
                                <motion.div 
                                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-emerald-500 to-sky-500 opacity-0"
                                    initial={{ scale: 0.5, opacity: 0 }}
                                    animate={{ 
                                        scale: [0.5, 1.5],
                                        opacity: [0.4, 0],
                                    }}
                                    transition={{ duration: 0.5 }}
                                    key={isOpen ? "open" : "closed"}
                                />
                            )}
                        </motion.button>
                    </div>
                </div>

                {/* Mobile Menu - Enhanced */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0, backdropFilter: "blur(0px)" }}
                            animate={{ 
                                opacity: 1, 
                                height: 'auto', 
                                backdropFilter: "blur(10px)"
                            }}
                            exit={{ 
                                opacity: 0, 
                                height: 0,
                                backdropFilter: "blur(0px)",
                                transition: { 
                                    height: { delay: 0.2 },
                                    backdropFilter: { duration: 0.3 }
                                }
                            }}
                            transition={{ duration: 0.3 }}
                            className="md:hidden overflow-hidden rounded-b-2xl bg-black/70"
                        >
                            <motion.div 
                                initial={{ y: -20 }}
                                animate={{ y: 0 }}
                                exit={{ y: -20 }}
                                className="px-2 py-4 space-y-2 relative"
                            >
                                {/* Animated background gradient - updated colors */}
                                <motion.div 
                                    className="absolute inset-0 bg-gradient-to-b from-emerald-900/10 via-sky-900/5 to-transparent rounded-b-2xl"
                                    initial={{ opacity: 0 }}
                                    animate={{ 
                                        opacity: [0, 0.3, 0.1],
                                        y: [0, 10, 0]
                                    }}
                                    transition={{ 
                                        repeat: Infinity,
                                        duration: 4,
                                        repeatType: "reverse" 
                                    }}
                                />
                                
                                {menuItems.map((item, index) => (
                                    <motion.button
                                        key={item.label}
                                        initial={{ x: -40, opacity: 0 }}
                                        animate={{ 
                                            x: 0, 
                                            opacity: 1,
                                            transition: { 
                                                delay: index * 0.08,
                                                type: "spring",
                                                stiffness: 200,
                                                damping: 20
                                            }
                                        }}
                                        exit={{ 
                                            x: -20, 
                                            opacity: 0,
                                            transition: { 
                                                delay: (menuItems.length - index) * 0.05,
                                                duration: 0.2
                                            }
                                        }}
                                        whileHover={{ 
                                            x: 5, 
                                            backgroundColor: "rgba(31, 41, 55, 0.8)",
                                            color: "#0ea5e9",
                                            scale: 1.02,
                                            transition: { 
                                                type: "spring", 
                                                stiffness: 400, 
                                                damping: 10 
                                            }
                                        }}
                                        onClick={() => handleNavigation(item.href)}
                                        className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-gray-200 hover:text-sky-400 hover:bg-gray-800/80 active:bg-gray-800 transition-all duration-200 font-bold text-left relative overflow-hidden"
                                    >
                                        {/* Hover effect with updated gradient */}
                                        <motion.div
                                            className="absolute inset-0 bg-gradient-to-r from-sky-500/10 to-blue-600/5 opacity-0"
                                            whileHover={{ opacity: 1 }}
                                        />
                                        
                                        <motion.div
                                            className="relative z-10"
                                            whileHover={{ 
                                                rotate: [0, -10, 10, -5, 0],
                                                scale: 1.2,
                                                transition: { duration: 0.5 }
                                            }}
                                        >
                                            {/* Add glow effect to icons with updated color */}
                                            <motion.div
                                                className="absolute inset-0 bg-sky-500 rounded-full filter blur-md opacity-0"
                                                whileHover={{ opacity: 0.4, scale: 1.4 }}
                                            />
                                            {item.icon}
                                        </motion.div>
                                        <motion.div className="relative z-10 flex-1">
                                            <motion.span 
                                                className="font-bold capitalize block"
                                                initial={{ x: -5, opacity: 0 }}
                                                animate={{ 
                                                    x: 0, 
                                                    opacity: 1,
                                                    transition: { 
                                                        delay: index * 0.08 + 0.1,
                                                        duration: 0.3
                                                    }
                                                }}
                                            >
                                                {item.label}
                                            </motion.span>
                                            {/* Animated underline with updated color */}
                                            <motion.div 
                                                className="h-[1px] bg-sky-500/50 w-0"
                                                initial={{ width: 0 }}
                                                animate={{ 
                                                    width: "100%",
                                                    transition: { 
                                                        delay: index * 0.08 + 0.2,
                                                        duration: 0.4,
                                                        ease: "easeOut"
                                                    }
                                                }}
                                                exit={{ width: 0, transition: { duration: 0.1 } }}
                                            />
                                        </motion.div>
                                    </motion.button>
                                ))}

                                {/* Only show wishlist for mobile when there are items */}
                                {wishlistItems.length > 0 && (
                                    <motion.button
                                        initial={{ x: -40, opacity: 0 }}
                                        animate={{ 
                                            x: 0, 
                                            opacity: 1,
                                            transition: { 
                                                delay: menuItems.length * 0.08,
                                                type: "spring",
                                                stiffness: 200,
                                                damping: 20
                                            }
                                        }}
                                        exit={{ 
                                            x: -20, 
                                            opacity: 0,
                                            transition: { 
                                                delay: 0.05,
                                                duration: 0.2
                                            }
                                        }}
                                        whileHover={{ 
                                            x: 5, 
                                            backgroundColor: "rgba(31, 41, 55, 0.8)",
                                            scale: 1.02,
                                            transition: { 
                                                type: "spring", 
                                                stiffness: 400, 
                                                damping: 10 
                                            }
                                        }}
                                        onClick={() => handleNavigation('/wishlist')}
                                        className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-gray-200 hover:text-red-400 hover:bg-gray-800/80 active:bg-gray-800 transition-all duration-200 font-bold text-left relative overflow-hidden"
                                    >
                                        {/* Hover effect with updated gradient */}
                                        <motion.div
                                            className="absolute inset-0 bg-gradient-to-r from-red-500/20 via-pink-500/15 to-red-600/10 opacity-0"
                                            whileHover={{ opacity: 1 }}
                                        />
                                        
                                        <div className="relative z-10">
                                            <motion.div
                                                initial={{ scale: 1 }}
                                                animate={{ 
                                                    scale: [1, 1.2, 1],
                                                    filter: ["brightness(1)", "brightness(1.3)", "brightness(1)"],
                                                    color: ["#ef4444", "#f87171", "#ef4444"]
                                                }}
                                                transition={{ 
                                                    duration: 1.5,
                                                    repeat: Infinity,
                                                    repeatType: "loop"
                                                }}
                                                className="relative"
                                            >
                                                {/* Pulsing effect behind heart */}
                                                <motion.div
                                                    initial={{ opacity: 0.3, scale: 1 }}
                                                    animate={{ 
                                                        opacity: [0.3, 0, 0.3],
                                                        scale: [1, 1.5, 1],
                                                        boxShadow: [
                                                            "0 0 0px rgba(239, 68, 68, 0.2)",
                                                            "0 0 20px rgba(239, 68, 68, 0.6)",
                                                            "0 0 0px rgba(239, 68, 68, 0.2)"
                                                        ]
                                                    }}
                                                    transition={{ 
                                                        duration: 1.5,
                                                        repeat: Infinity,
                                                        repeatType: "loop"
                                                    }}
                                                    className="absolute inset-0 bg-red-200 rounded-full -z-10"
                                                ></motion.div>
                                                <HiOutlineHeart className="size-5 text-red-500" />
                                            </motion.div>
                                        </div>
                                        <div className="flex items-center z-10">
                                            <motion.span 
                                                className="font-bold capitalize text-red-500"
                                                initial={{ x: -5, opacity: 0 }}
                                                animate={{ 
                                                    x: 0, 
                                                    opacity: 1,
                                                    transition: { 
                                                        delay: menuItems.length * 0.08 + 0.1,
                                                        duration: 0.3
                                                    }
                                                }}
                                            >
                                                Wishlist
                                            </motion.span>
                                            <motion.span 
                                                className="ml-2 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center shadow-md"
                                                initial={{ scale: 0 }}
                                                animate={{ 
                                                    scale: [0, 1.2, 1],
                                                    transition: { 
                                                        delay: menuItems.length * 0.08 + 0.2,
                                                        duration: 0.3,
                                                        ease: "backOut"
                                                    }
                                                }}
                                            >
                                                {wishlistItems.length}
                                            </motion.span>
                                            
                                            {/* Animated underline */}
                                            <motion.div 
                                                className="h-[1px] bg-red-500/50 w-0 absolute bottom-0 left-4 right-4"
                                                initial={{ width: 0 }}
                                                animate={{ 
                                                    width: "calc(100% - 2rem)",
                                                    transition: { 
                                                        delay: menuItems.length * 0.08 + 0.3,
                                                        duration: 0.4,
                                                        ease: "easeOut"
                                                    }
                                                }}
                                                exit={{ width: 0, transition: { duration: 0.1 } }}
                                            />
                                        </div>
                                    </motion.button>
                                )}
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>
        </nav>
    )
}

export default Navbar;

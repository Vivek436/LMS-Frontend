'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BookOpen, Users, GraduationCap, ClipboardList, Home, Layers, FileText, TrendingUp, BookMarked, LogOut, User, Menu, X, BarChart3, ChevronDown } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

const adminNavItems = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/courses', label: 'Courses', icon: BookOpen },
    { href: '/students', label: 'Students', icon: Users },
    { href: '/instructors', label: 'Instructors', icon: GraduationCap },
    { href: '/enrollments', label: 'Enrollments', icon: ClipboardList },
    { href: '/sections', label: 'Sections', icon: Layers },
    { href: '/lessons', label: 'Lessons', icon: BookMarked },
    { href: '/resources', label: 'Resources', icon: FileText },
    { href: '/progress', label: 'Progress', icon: TrendingUp },
]

const studentNavItems = [
    { href: '/learn', label: 'My Learning', icon: BookOpen },
    { href: '/learn/dashboard', label: 'Dashboard', icon: BarChart3 },
    { href: '/learn/browse', label: 'Browse Courses', icon: Layers },
]

const instructorNavItems = [
    { href: '/instructor', label: 'Dashboard', icon: Home },
    { href: '/courses', label: 'My Courses', icon: BookOpen },
    { href: '/courses/new', label: 'Create Course', icon: Layers },
    { href: '/sections', label: 'Sections', icon: Layers },
    { href: '/lessons', label: 'Lessons', icon: BookMarked },
    { href: '/enrollments', label: 'My Students', icon: Users },
]

export function Navbar() {
    const pathname = usePathname()
    const { user, logout, isLoading } = useAuth()
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [userDropdownOpen, setUserDropdownOpen] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null)

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setUserDropdownOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [])

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }
        return () => {
            document.body.style.overflow = 'unset'
        }
    }, [mobileMenuOpen])

    // Don't show navbar on login/register pages
    if (pathname === '/login' || pathname === '/register') {
        return null
    }

    const navItems = user?.role === 'admin'
        ? adminNavItems
        : user?.role === 'instructor'
            ? instructorNavItems
            : studentNavItems

    const closeMobileMenu = () => setMobileMenuOpen(false)

    return (
        <nav className="bg-white shadow-lg sticky top-0 z-50 border-b border-gray-100">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 lg:h-20">
                    {/* Logo */}
                    <Link
                        href="/"
                        className="flex items-center gap-2.5 group transition-all duration-300 hover:scale-105"
                    >
                        <div className="relative">
                            <div className="absolute inset-0 bg-primary-500 rounded-xl blur-lg opacity-20 group-hover:opacity-30 transition-opacity"></div>
                            <BookOpen className="w-6 h-6 sm:w-7 sm:h-7 text-primary-600 relative" />
                        </div>
                        <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
                            LearnHub
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-2">
                        <div className="flex gap-1">
                            {navItems.map((item) => {
                                const Icon = item.icon
                                const isActive = pathname === item.href

                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium
                                            ${isActive
                                                ? 'text-primary-700 bg-primary-50'
                                                : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
                                            }`}
                                    >
                                        <Icon className={`w-4 h-4 transition-transform duration-200 ${isActive ? 'scale-110' : ''}`} />
                                        {item.label}
                                        {isActive && (
                                            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-primary-600 rounded-full"></div>
                                        )}
                                    </Link>
                                )
                            })}
                        </div>

                        {!isLoading && user && (
                            <div className="relative ml-4" ref={dropdownRef}>
                                <button
                                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                                    className="flex items-center gap-3 pl-4 border-l border-gray-200 hover:bg-gray-50 rounded-xl px-3 py-2 transition-all duration-200 group"
                                >
                                    <div className="relative">
                                        <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white font-semibold text-sm shadow-md">
                                            {user.firstName[0]}{user.lastName[0]}
                                        </div>
                                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                                    </div>
                                    <div className="hidden xl:flex flex-col items-start">
                                        <span className="text-sm font-semibold text-gray-800">
                                            {user.firstName} {user.lastName}
                                        </span>
                                        <span className="text-xs text-gray-500 capitalize">{user.role}</span>
                                    </div>
                                    <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${userDropdownOpen ? 'rotate-180' : ''}`} />
                                </button>

                                {/* User Dropdown */}
                                {userDropdownOpen && (
                                    <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 animate-slide-down">
                                        <div className="px-4 py-3 border-b border-gray-100">
                                            <p className="text-sm font-semibold text-gray-800">{user.firstName} {user.lastName}</p>
                                            <p className="text-xs text-gray-500">{user.email}</p>
                                        </div>
                                        <Link
                                            href={
                                                user.role === 'admin' ? '/admin/profile' :
                                                    user.role === 'instructor' ? '/instructor/profile' :
                                                        '/learn/profile'
                                            }
                                            onClick={() => setUserDropdownOpen(false)}
                                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                        >
                                            <User className="w-4 h-4 text-gray-500" />
                                            My Profile
                                        </Link>
                                        <div className="border-t border-gray-100 my-1"></div>
                                        <button
                                            onClick={() => {
                                                logout();
                                                setUserDropdownOpen(false);
                                            }}
                                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors w-full"
                                        >
                                            <LogOut className="w-4 h-4" />
                                            Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}

                        {!isLoading && !user && (
                            <Link
                                href="/login"
                                className="ml-4 flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-xl hover:from-primary-700 hover:to-primary-800 transition-all duration-200 shadow-md hover:shadow-lg text-sm font-medium"
                            >
                                <User className="w-4 h-4" />
                                Login
                            </Link>
                        )}
                    </div>

                    {/* Mobile Menu Button & User Info */}
                    <div className="flex lg:hidden items-center gap-3">
                        {!isLoading && user && (
                            <div className="flex items-center gap-2">
                                <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white font-semibold text-xs shadow-md">
                                    {user.firstName[0]}{user.lastName[0]}
                                </div>
                                <span className="text-sm font-medium text-gray-700 hidden xs:inline max-w-[120px] truncate">
                                    {user.firstName}
                                </span>
                            </div>
                        )}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="p-2.5 text-gray-600 hover:bg-gray-100 rounded-xl transition-all duration-200"
                            aria-label="Toggle menu"
                        >
                            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Overlay */}
                {mobileMenuOpen && (
                    <>
                        <div
                            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                            onClick={closeMobileMenu}
                        ></div>
                        <div className="lg:hidden fixed left-0 right-0 top-16 bottom-0 bg-white z-40 flex flex-col animate-slide-right">
                            <div className="flex-1 overflow-y-auto py-4">
                                <div className="flex flex-col space-y-1 px-4">
                                    {navItems.map((item) => {
                                        const Icon = item.icon
                                        const isActive = pathname === item.href

                                        return (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                onClick={closeMobileMenu}
                                                className={`flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 text-base
                                                    ${isActive
                                                        ? 'bg-primary-50 text-primary-700 font-semibold'
                                                        : 'text-gray-600 hover:bg-gray-50'
                                                    }`}
                                            >
                                                <Icon className={`w-5 h-5 transition-transform duration-200 ${isActive ? 'scale-110' : ''}`} />
                                                {item.label}
                                                {isActive && (
                                                    <div className="ml-auto w-1 h-6 bg-primary-600 rounded-full"></div>
                                                )}
                                            </Link>
                                        )
                                    })}

                                    {!isLoading && user && (
                                        <>
                                            <div className="border-t border-gray-100 my-4"></div>

                                            {/* User Info in Mobile Menu */}
                                            <div className="px-4 py-3 mb-2 bg-gray-50 rounded-xl">
                                                <p className="text-sm font-semibold text-gray-800">{user.firstName} {user.lastName}</p>
                                                <p className="text-xs text-gray-500 mt-0.5">{user.email}</p>
                                                <p className="text-xs text-primary-600 mt-1 capitalize font-medium">{user.role}</p>
                                            </div>

                                            <Link
                                                href={
                                                    user.role === 'admin' ? '/admin/profile' :
                                                        user.role === 'instructor' ? '/instructor/profile' :
                                                            '/learn/profile'
                                                }
                                                onClick={closeMobileMenu}
                                                className="flex items-center gap-3 px-4 py-3.5 text-gray-600 hover:bg-gray-50 rounded-xl transition-all duration-200"
                                            >
                                                <User className="w-5 h-5" />
                                                My Profile
                                            </Link>
                                            <button
                                                onClick={() => {
                                                    logout()
                                                    closeMobileMenu()
                                                }}
                                                className="flex items-center gap-3 px-4 py-3.5 text-red-600 hover:bg-red-50 rounded-xl transition-all duration-200"
                                            >
                                                <LogOut className="w-5 h-5" />
                                                Logout
                                            </button>
                                        </>
                                    )}

                                    {!isLoading && !user && (
                                        <Link
                                            href="/login"
                                            onClick={closeMobileMenu}
                                            className="flex items-center justify-center gap-3 px-4 py-3.5 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-xl hover:from-primary-700 hover:to-primary-800 transition-all duration-200 font-medium mt-4"
                                        >
                                            <User className="w-5 h-5" />
                                            Login
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </nav>
    )
}
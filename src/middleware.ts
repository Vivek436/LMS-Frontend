import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// ─── Public routes (no login needed) ─────────────────────────────────────────
const PUBLIC_ROUTES = ['/', '/login', '/register'];

// ─── Completely open to all logged-in users (any role can view) ───────────────
// Course detail page (/courses/[id]) is viewable by anyone logged in
// Browse page is student-only but handled below

// ─── Role-based route prefixes ────────────────────────────────────────────────
const ADMIN_ONLY = [
    '/admin',
    '/instructors',       // manage instructors (admin panel)
    '/students/new',      // admin creates students
    '/enrollments/new',   // admin creates enrollments
    '/progress',          // admin progress tracking
];

const INSTRUCTOR_AND_ADMIN = [
    '/courses/new',
    '/sections',
    '/lessons',
    '/enrollments',
    '/students',
    '/resources',
];

const INSTRUCTOR_ONLY = [
    '/instructor',        // instructor dashboard
];

const STUDENT_ONLY = [
    '/learn',
];

// ─── Helper ───────────────────────────────────────────────────────────────────
function getRole(request: NextRequest): string | null {
    // Token is stored as cookie (set on login)
    const token = request.cookies.get('token')?.value;
    if (!token) return null;

    try {
        // JWT payload is base64 — decode middle part
        const payload = token.split('.')[1];
        const decoded = JSON.parse(Buffer.from(payload, 'base64').toString('utf-8'));
        return decoded.role || null;
    } catch {
        return null;
    }
}

function isLoggedIn(request: NextRequest): boolean {
    return !!request.cookies.get('token')?.value;
}

// ─── Middleware ───────────────────────────────────────────────────────────────
export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Allow public assets and API routes through
    if (
        pathname.startsWith('/_next') ||
        pathname.startsWith('/api') ||
        pathname.startsWith('/favicon') ||
        pathname.startsWith('/rtk-demo') ||
        pathname.startsWith('/select-demo') ||
        pathname.includes('.')
    ) {
        return NextResponse.next();
    }

    // Allow public pages
    if (PUBLIC_ROUTES.some(r => r === '/' ? pathname === '/' : pathname === r || pathname.startsWith(r + '/'))) {
        // If already logged in and on login/register, redirect to dashboard
        if (isLoggedIn(request) && (pathname === '/login' || pathname === '/register' || pathname.startsWith('/login/') || pathname.startsWith('/register/'))) {
            const role = getRole(request);
            if (role === 'admin') return NextResponse.redirect(new URL('/admin', request.url));
            if (role === 'instructor') return NextResponse.redirect(new URL('/instructor', request.url));
            return NextResponse.redirect(new URL('/learn', request.url));
        }
        return NextResponse.next();
    }

    // Not logged in → redirect to login
    if (!isLoggedIn(request)) {
        const loginUrl = new URL('/login', request.url);
        loginUrl.searchParams.set('redirect', pathname);
        return NextResponse.redirect(loginUrl);
    }

    const role = getRole(request);

    // Admin-only routes
    if (ADMIN_ONLY.some(r => pathname === r || pathname.startsWith(r + '/'))) {
        if (role !== 'admin') {
            return redirectByRole(role, request);
        }
    }

    // Instructor dashboard — only instructors
    if (INSTRUCTOR_ONLY.some(r => pathname === r || pathname.startsWith(r + '/'))) {
        if (role !== 'instructor') {
            return redirectByRole(role, request);
        }
    }

    // Student-only routes
    if (STUDENT_ONLY.some(r => pathname === r || pathname.startsWith(r + '/'))) {
        if (role !== 'student') {
            return redirectByRole(role, request);
        }
    }

    // Instructor + Admin routes (not students)
    if (INSTRUCTOR_AND_ADMIN.some(r => pathname === r || pathname.startsWith(r + '/'))) {
        if (role !== 'admin' && role !== 'instructor') {
            return redirectByRole(role, request);
        }
    }

    return NextResponse.next();
}

function redirectByRole(role: string | null, request: NextRequest) {
    if (role === 'admin') return NextResponse.redirect(new URL('/admin', request.url));
    if (role === 'instructor') return NextResponse.redirect(new URL('/instructor', request.url));
    if (role === 'student') return NextResponse.redirect(new URL('/learn', request.url));
    return NextResponse.redirect(new URL('/login', request.url));
}

export const config = {
    matcher: [
        /*
         * Match all routes except:
         * - _next/static (static files)
         * - _next/image (image optimization)
         * - favicon.ico
         */
        '/((?!_next/static|_next/image|favicon.ico).*)',
    ],
};

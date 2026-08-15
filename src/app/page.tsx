'use client';

import { useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { BookOpen, Users, GraduationCap, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
    const { user, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && user) {
            if (user.role === 'admin') {
                router.push('/admin');
            } else if (user.role === 'instructor') {
                router.push('/instructor');
            } else {
                router.push('/learn');
            }
        }
    }, [user, isLoading, router]);

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white">
            <div className="container mx-auto px-4 py-16">
                {/* Hero Section */}
                <div className="text-center mb-16">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <BookOpen className="w-16 h-16 text-primary-600" />
                        <h1 className="text-5xl font-bold text-gray-900">LMS Platform</h1>
                    </div>
                    <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                        A comprehensive Learning Management System for creating, managing, and delivering online courses.
                    </p>
                    <div className="flex items-center justify-center gap-4">
                        <Link href="/login">
                            <Button size="lg">
                                Get Started
                            </Button>
                        </Link>
                        <Link href="/register">
                            <Button variant="secondary" size="lg">
                                Sign Up
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                    <Card>
                        <CardContent className="p-6 text-center">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <BookOpen className="w-6 h-6 text-blue-600" />
                            </div>
                            <h3 className="text-lg font-bold mb-2">Course Management</h3>
                            <p className="text-gray-600 text-sm">
                                Create and organize courses with sections, lessons, and resources
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-6 text-center">
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <Users className="w-6 h-6 text-green-600" />
                            </div>
                            <h3 className="text-lg font-bold mb-2">Student Portal</h3>
                            <p className="text-gray-600 text-sm">
                                Dedicated learning space for students to access courses and track progress
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-6 text-center">
                            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <GraduationCap className="w-6 h-6 text-purple-600" />
                            </div>
                            <h3 className="text-lg font-bold mb-2">Instructor Tools</h3>
                            <p className="text-gray-600 text-sm">
                                Powerful tools for instructors to create engaging content
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-6 text-center">
                            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <TrendingUp className="w-6 h-6 text-orange-600" />
                            </div>
                            <h3 className="text-lg font-bold mb-2">Progress Tracking</h3>
                            <p className="text-gray-600 text-sm">
                                Monitor student progress and completion rates in real-time
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* CTA Section */}
                <Card className="bg-primary-600 text-white">
                    <CardContent className="p-12 text-center">
                        <h2 className="text-3xl font-bold mb-4">Ready to Start Learning?</h2>
                        <p className="text-lg mb-8 opacity-90">
                            Join thousands of students already learning on our platform
                        </p>
                        <Link href="/register">
                            <Button size="lg" variant="secondary" className="bg-white text-primary-600 hover:bg-gray-100">
                                Create Free Account
                            </Button>
                        </Link>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

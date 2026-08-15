'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useGetStudentsQuery, useGetCoursesQuery, useGetEnrollmentsQuery } from '@/store/api'
import { Student, StudentStatus } from '@/types'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { useAuth } from '@/contexts/AuthContext'
import { Plus, Search, Mail, Phone } from 'lucide-react'
import { useMemo } from 'react'

export default function StudentsPage() {
    return (
        // Instructors can see their enrolled students; admins see all
        <ProtectedRoute allowedRoles={['admin', 'instructor']}>
            <StudentsPageContent />
        </ProtectedRoute>
    );
}

function StudentsPageContent() {
    const { user } = useAuth();
    const isInstructor = user?.role === 'instructor';
    const [page, setPage] = useState(1)
    const [search, setSearch] = useState('')
    const [status, setStatus] = useState('')

    // Admin: get all students. Instructor: only see students via enrollments filter
    const { data, isLoading, error } = useGetStudentsQuery({
        page,
        limit: 10,
        ...(search && { search }),
        ...(status && { status }),
        role: 'student', // always filter to students only
    })

    // For instructors: get their courses, then filter enrolled student IDs
    const { data: coursesData } = useGetCoursesQuery(
        isInstructor ? { instructorId: user?._id } : {},
        { skip: !isInstructor }
    )
    const { data: enrollmentsData } = useGetEnrollmentsQuery(
        {},
        { skip: !isInstructor }
    )

    const instructorStudentIds = useMemo(() => {
        if (!isInstructor) return null;
        const courses = coursesData?.data?.data || [];
        const courseIds = courses.map((c: any) => c._id);
        const enrollments = enrollmentsData?.data?.data?.data || enrollmentsData?.data?.data || [];
        const filtered = enrollments.filter((e: any) => {
            const cid = e.courseId?._id || e.courseId;
            return courseIds.includes(cid);
        });
        return new Set(filtered.map((e: any) => e.studentId?._id || e.studentId));
    }, [isInstructor, coursesData, enrollmentsData])

    // Show loading or error AFTER all hooks are called
    if (isLoading) return <LoadingSpinner />
    if (error) return <div className="text-red-500">Error loading students</div>

    // Extract and filter data
    const allStudents: Student[] = data?.data?.data || [];
    const students = isInstructor && instructorStudentIds
        ? allStudents.filter(s => instructorStudentIds.has(s._id))
        : allStudents;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">{isInstructor ? 'My Students' : 'Students'}</h1>
                {!isInstructor && (
                    <Link href="/students/new" className="btn btn-primary flex items-center gap-2">
                        <Plus className="w-4 h-4" />
                        Add Student
                    </Link>
                )}
            </div>

            {/* Filters */}
            <div className="card">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="relative col-span-2">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by name or email..."
                            className="input pl-10"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <select
                        className="input"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    >
                        <option value="">All Status</option>
                        <option value={StudentStatus.ACTIVE}>Active</option>
                        <option value={StudentStatus.INACTIVE}>Inactive</option>
                        <option value={StudentStatus.SUSPENDED}>Suspended</option>
                    </select>
                </div>
            </div>

            {/* Students Table */}
            <div className="card overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b">
                            <th className="text-left py-3 px-4">Name</th>
                            <th className="text-left py-3 px-4">Contact</th>
                            <th className="text-left py-3 px-4">Location</th>
                            <th className="text-left py-3 px-4">Courses</th>
                            <th className="text-left py-3 px-4">Status</th>
                            <th className="text-left py-3 px-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map((student: Student) => (
                            <tr key={student._id} className="border-b hover:bg-gray-50">
                                <td className="py-3 px-4">
                                    <div>
                                        <div className="font-medium">{student.firstName} {student.lastName}</div>
                                        <div className="text-sm text-gray-500">ID: {student._id.slice(-6)}</div>
                                    </div>
                                </td>
                                <td className="py-3 px-4">
                                    <div className="space-y-1 text-sm">
                                        <div className="flex items-center gap-2">
                                            <Mail className="w-3 h-3 text-gray-400" />
                                            {student.email}
                                        </div>
                                        {student.phone && (
                                            <div className="flex items-center gap-2">
                                                <Phone className="w-3 h-3 text-gray-400" />
                                                {student.phone}
                                            </div>
                                        )}
                                    </div>
                                </td>
                                <td className="py-3 px-4 text-sm">
                                    {student.city && student.state ? `${student.city}, ${student.state}` : '-'}
                                </td>
                                <td className="py-3 px-4">
                                    <div className="text-sm">
                                        <div>{student.totalCoursesEnrolled} enrolled</div>
                                        <div className="text-gray-500">{student.totalCoursesCompleted} completed</div>
                                    </div>
                                </td>
                                <td className="py-3 px-4">
                                    <StatusBadge status={student.status} />
                                </td>
                                <td className="py-3 px-4">
                                    <Link
                                        href={`/students/${student._id}`}
                                        className="text-primary-600 hover:underline text-sm"
                                    >
                                        View Details
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {data?.data?.meta && (
                <div className="flex justify-center gap-2">
                    <button
                        onClick={() => setPage(p => Math.max(1, p - 1))}
                        disabled={page === 1}
                        className="btn btn-secondary disabled:opacity-50"
                    >
                        Previous
                    </button>
                    <span className="px-4 py-2">
                        Page {page} of {data.data.meta.totalPages}
                    </span>
                    <button
                        onClick={() => setPage(p => p + 1)}
                        disabled={page >= data.data.meta.totalPages}
                        className="btn btn-secondary disabled:opacity-50"
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    )
}

function StatusBadge({ status }: { status: StudentStatus }) {
    const colors = {
        [StudentStatus.ACTIVE]: 'bg-green-100 text-green-800',
        [StudentStatus.INACTIVE]: 'bg-gray-100 text-gray-800',
        [StudentStatus.SUSPENDED]: 'bg-red-100 text-red-800',
    }

    return (
        <span className={`px-2 py-1 rounded text-xs font-medium ${colors[status]}`}>
            {status}
        </span>
    )
}

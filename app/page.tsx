import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function Home() {
  const supabase = await createClient()
  
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (user) {
    redirect('/dashboard')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100">
      <div className="text-center space-y-8 p-8">
        <div className="space-y-4">
          <h1 className="text-5xl font-bold text-gray-900">
            Welcome to Supabase Auth
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A complete authentication flow built with Next.js and Supabase. Sign up or login to get started.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/signup"
            className="bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition-colors font-medium text-lg shadow-lg"
          >
            Get Started
          </Link>
          <Link
            href="/login"
            className="bg-white text-purple-600 px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors font-medium text-lg border-2 border-purple-600 shadow-lg"
          >
            Login
          </Link>
        </div>

        <div className="mt-12 bg-white bg-opacity-80 backdrop-blur-sm rounded-lg p-6 max-w-2xl mx-auto shadow-lg">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Features</h2>
          <ul className="text-left space-y-2 text-gray-700">
            <li className="flex items-center gap-2">
              <span className="text-green-600">✓</span>
              Email and password authentication
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-600">✓</span>
              Protected routes with middleware
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-600">✓</span>
              Secure session management
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-600">✓</span>
              Modern UI with Tailwind CSS
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

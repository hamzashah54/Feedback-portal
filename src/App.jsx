import StudentFeedback from "./components/student-feedback"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-800 to-cyan-600">
      <div className="container mx-auto py-8 px-4">
        <StudentFeedback />
      </div>
    </div>
  )
}
import { useState } from "react"
import FeedbackList from "./feedback-list"

export default function StudentFeedback() {
  const [feedback, setFeedback] = useState({
    name: "",
    email: "",
    course: "",
    Department: "",
    semester: "",
    Instructor: "",
    rating: "",
    feedBackText: "",
  })

  const [allFeedbacks, setAllFeedbacks] = useState([])
  const [submitted, setSubmitted] = useState(false)
  const [selectedFilter, setSelectedFilter] = useState("all")
  const [editingIndex, setEditingIndex] = useState(-1)

  const ratingEmojis = ["😡", "😐", "🙂", "😃", "🤩"]

  const handleChange = (e) => {
    const { name, value } = e.target
    setFeedback((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSelectChange = (name, value) => {
    setFeedback((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (editingIndex >= 0) {
      const updatedFeedbacks = [...allFeedbacks]
      updatedFeedbacks[editingIndex] = feedback
      setAllFeedbacks(updatedFeedbacks)
      setEditingIndex(-1)
    } else {
      setAllFeedbacks((prev) => [...prev, feedback])
    }

    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)

    setFeedback({
      name: "",
      email: "",
      course: "",
      Department: "",
      semester: "",
      Instructor: "",
      rating: "",
      feedBackText: "",
    })
  }

  const handleEdit = (index) => {
    setFeedback(allFeedbacks[index])
    setEditingIndex(index)
  }

  const handleDelete = (index) => {
    if (confirm("Are you sure you want to delete this feedback?")) {
      setAllFeedbacks((prev) => prev.filter((_, i) => i !== index))
    }
  }

  const filteredFeedbacks = allFeedbacks.filter((fb) => {
    if (selectedFilter === "all") return true
    if (selectedFilter === "4plus") return Number.parseInt(fb.rating) >= 4
    if (selectedFilter === "5only") return Number.parseInt(fb.rating) === 5
    return true
  })

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold text-white">Student Feedback System</h1>
        <p className="text-gray-200">Share your course experience and help improve education quality</p>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-900 bg-opacity-80 text-white border border-gray-600 border-opacity-50 backdrop-blur-sm">
            Total Feedbacks: {allFeedbacks.length}
          </span>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-emerald-600 bg-opacity-80 text-white border border-emerald-500 border-opacity-50 backdrop-blur-sm">
            Showing: {filteredFeedbacks.length}
          </span>
        </div>

        <select
          value={selectedFilter}
          onChange={(e) => setSelectedFilter(e.target.value)}
          className="w-48 px-3 py-2 border border-white border-opacity-20 rounded-md shadow-sm bg-white bg-opacity-10 backdrop-blur-sm text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
        >
          <option value="all" className="text-gray-900 bg-white">
            Show all feedback
          </option>
          <option value="4plus" className="text-gray-900 bg-white">
            Show 4+ stars only
          </option>
          <option value="5only" className="text-gray-900 bg-white">
            Show 5 stars only
          </option>
        </select>
      </div>

      {submitted && (
        <div className="bg-emerald-500 bg-opacity-20 border border-emerald-400 border-opacity-30 rounded-lg p-4 backdrop-blur-sm">
          <p className="text-emerald-100 font-medium">
            ✅ Feedback {editingIndex >= 0 ? "updated" : "submitted"} successfully!
          </p>
        </div>
      )}

      <div className="bg-white bg-opacity-95 backdrop-blur-sm rounded-lg shadow-2xl border border-white border-opacity-20">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            {editingIndex >= 0 ? "Edit Feedback" : "Submit New Feedback"}
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            {editingIndex >= 0
              ? "Update your feedback details below"
              : "Please fill out all fields to submit your feedback"}
          </p>
        </div>
        <div className="px-6 py-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={feedback.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={feedback.email}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="course" className="block text-sm font-medium text-gray-700">
                  Course Name
                </label>
                <input
                  type="text"
                  name="course"
                  placeholder="Enter course name"
                  value={feedback.course}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="Department" className="block text-sm font-medium text-gray-700">
                  Department
                </label>
                <select
                  value={feedback.Department}
                  onChange={(e) => handleSelectChange("Department", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                >
                  <option value="">Select your department</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Software Engineering">Software Engineering</option>
                  <option value="Artificial Intelligence">Artificial Intelligence</option>
                  <option value="Data Science">Data Science</option>
                  <option value="Cyber Security">Cyber Security</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="semester" className="block text-sm font-medium text-gray-700">
                  Semester
                </label>
                <select
                  value={feedback.semester}
                  onChange={(e) => handleSelectChange("semester", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                >
                  <option value="">Select your semester</option>
                  <option value="One">One</option>
                  <option value="Two">Two</option>
                  <option value="Three">Three</option>
                  <option value="Four">Four</option>
                  <option value="Five">Five</option>
                  <option value="Six">Six</option>
                  <option value="Seven">Seven</option>
                  <option value="Eight">Eight</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="Instructor" className="block text-sm font-medium text-gray-700">
                  Instructor Name
                </label>
                <input
                  type="text"
                  name="Instructor"
                  placeholder="Enter instructor name"
                  value={feedback.Instructor}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700">Rate Your Experience</label>
              <div className="flex gap-2">
                {ratingEmojis.map((emoji, index) => {
                  const ratingValue = (index + 1).toString()
                  return (
                    <label
                      key={index}
                      className={`cursor-pointer p-3 rounded-lg border-2 transition-all duration-200 hover:scale-110 hover:shadow-lg ${
                        feedback.rating === ratingValue
                          ? "border-emerald-500 bg-emerald-50 shadow-md transform scale-105"
                          : "border-gray-300 hover:border-emerald-300 bg-white shadow-sm"
                      }`}
                    >
                      <input
                        type="radio"
                        name="rating"
                        value={ratingValue}
                        checked={feedback.rating === ratingValue}
                        onChange={handleChange}
                        className="sr-only"
                        required
                      />
                      <span className="text-2xl block" style={{ color: "initial" }}>
                        {emoji}
                      </span>
                      <span className="block text-xs text-center mt-1 text-gray-700 font-medium">{ratingValue}</span>
                    </label>
                  )
                })}
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="feedBackText" className="block text-sm font-medium text-gray-700">
                Your Feedback
              </label>
              <textarea
                name="feedBackText"
                placeholder="Share your detailed feedback about the course, instructor, and overall experience..."
                value={feedback.feedBackText}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors resize-none"
              />
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white px-4 py-2 rounded-md hover:from-emerald-700 hover:to-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                {editingIndex >= 0 ? "Update Feedback" : "Submit Feedback"}
              </button>
              {editingIndex >= 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingIndex(-1)
                    setFeedback({
                      name: "",
                      email: "",
                      course: "",
                      Department: "",
                      semester: "",
                      Instructor: "",
                      rating: "",
                      feedBackText: "",
                    })
                  }}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-colors duration-200"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Feedback History</h2>
        {filteredFeedbacks.length === 0 ? (
          <div className="bg-white bg-opacity-95 backdrop-blur-sm rounded-lg shadow-2xl border border-white border-opacity-20 p-8">
            <p className="text-center text-gray-500">
              {allFeedbacks.length === 0 ? "No feedback submitted yet." : "No feedback matches the current filter."}
            </p>
          </div>
        ) : (
          <FeedbackList
            feedbacks={filteredFeedbacks}
            onEdit={handleEdit}
            onDelete={handleDelete}
            allFeedbacks={allFeedbacks}
          />
        )}
      </div>
    </div>
  )
}

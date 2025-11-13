export default function Card() {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 m-4 max-w-sm w-full text-center transform transition hover:scale-105">
      <img
        src="https://media.hswstatic.com/eyJidWNrZXQiOiJjb250ZW50Lmhzd3N0YXRpYy5jb20iLCJrZXkiOiJnaWZcL2dldHR5aW1hZ2VzLTkwNjAyOTMzOC5qcGciLCJlZGl0cyI6eyJyZXNpemUiOnsid2lkdGgiOiIxMjAwIn19fQ=="
        alt="Card image"
        className="w-full h-48 object-cover rounded-md mb-4"
      />
      <h2 className="text-2xl font-semibold mb-2 text-gray-800">Card Title</h2>
      <p className="text-gray-600 mb-4">
        This is a sample card description styled with Tailwind CSS and using your image.
      </p>
      <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition">
        Learn More
      </button>
    </div>
  )
}

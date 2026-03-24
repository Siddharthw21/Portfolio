function ProjectCard({ img, title, desc }) {
    return (
        <>
            <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">

                {/* Image */}
                <img
                    src={img}
                    alt={title}
                    className="w-full h-48 object-cover"
                />

                {/* Content */}
                <div className="p-5">
                    <h2 className="text-xl font-semibold text-gray-800 mb-2">
                        {title}
                    </h2>

                    <p className="text-gray-600 text-sm mb-4">
                        {desc}
                    </p>

                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                        View Project
                    </button>
                </div>
            </div>

        </>
    )
}
export default ProjectCard;
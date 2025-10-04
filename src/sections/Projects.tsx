export default function Projects() {
    return (
        <section
            id="projects"
            className="min-h-screen px-5 md:px-0 py-5 text-gray-950 dark:text-white"
        >
            <div className="max-w-[70vw] lg:max-w-[60vw] mx-auto flex flex-col gap-5">

                <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-500 dark:text-gray-300 mb-6">
                        WORK EXPERIENCE
                    </h2>
                    <div className="flex flex-col gap-6">
                        <div className="border border-gray-300 dark:border-gray-600 rounded-lg p-5 shadow-sm dark:shadow-gray-700 hover:shadow-lg transition-shadow duration-300">
                            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                                Freelancer
                            </h3>
                            <p className="text-2xl font-bold mt-1">Full-Stack Developer</p>
                            <span className="text-xs text-gray-500 dark:text-gray-400 mt-1 inline-block bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded-full">
                                SEP 2025 - Present
                            </span>
                        </div>

                        <div className="border border-gray-300 dark:border-gray-600 rounded-lg p-5 shadow-sm dark:shadow-gray-700 hover:shadow-lg transition-shadow duration-300">
                            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                                Smartimate Tech Solutions Pvt Ltd
                            </h3>
                            <p className="text-2xl font-bold mt-1">Frontend Developer</p>
                            <span className="text-xs text-gray-500 dark:text-gray-400 mt-1 inline-block bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded-full">
                                APR 2025 - SEP 2025
                            </span>
                        </div>
                    </div>
                </div>
                <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-500 dark:text-gray-300 mb-6">
                        PROJECTS
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-6">
                        <div className="flex flex-col border border-gray-300 dark:border-gray-600 rounded-lg p-5 shadow-sm dark:shadow-gray-700 hover:shadow-lg transition-all duration-300 h-full">
                            <img
                                src="todo.svg"
                                alt="To-Do App"
                                className="w-full h-32 object-contain mb-3"
                            />
                            <ul className="flex flex-wrap gap-1 mb-3 mx-auto">
                                <li className="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded text-xs">
                                    React
                                </li>
                                <li className="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded text-xs">
                                    Node
                                </li>
                                <li className="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded text-xs">
                                    MongoDB
                                </li>
                                <li className="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded text-xs">
                                    Express
                                </li>
                            </ul>
                            <h3 className="text-lg font-semibold mb-2">To-Do App</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                                A simple full-stack To-Do application to manage tasks.
                            </p>
                            <div className="flex justify-between gap-2 mt-auto">
                                <a
                                    href="#"
                                    className="w-1/2 text-center bg-blue-500 hover:bg-blue-600 text-white rounded px-2 py-1 text-sm"
                                >
                                    Visit
                                </a>
                                <a
                                    href="#"
                                    className="w-1/2 text-center border border-gray-500 dark:border-gray-400 rounded px-2 py-1 text-sm hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                                >
                                    Source
                                </a>
                            </div>
                        </div>
                        <div className="flex flex-col border border-gray-300 dark:border-gray-600 rounded-lg p-5 shadow-sm dark:shadow-gray-700 hover:shadow-lg transition-all duration-300 h-full">
                            <div className="flex flex-col items-center justify-center h-full text-gray-500 dark:text-gray-400">
                                <p className="text-lg text-center">Coming Soon</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}

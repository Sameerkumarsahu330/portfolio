export default function Contact() {
    return (
        <section id="contact" className="px-5 py-10 text-gray-950 dark:text-white flex flex-col items-center">
            <h2 className="text-center text-2xl md:text-3xl font-bold text-gray-500 dark:text-gray-300 mb-8">Get In Touch</h2>
            <form className="flex flex-col items-center w-full max-w-2xl border border-gray-300 dark:border-gray-600 shadow-sm dark:shadow-gray-700 hover:shadow-lg transition-all duration-300 rounded-lg p-6 gap-6 bg-gray-50 dark:bg-gray-900">

                <div className="flex flex-col w-full">
                    <label htmlFor="name" className="mb-1 text-gray-700 dark:text-gray-300">Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Your Name"
                        className="border border-gray-300 dark:border-gray-600 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                        required
                    />
                </div>

                <div className="flex flex-col w-full">
                    <label htmlFor="email" className="mb-1 text-gray-700 dark:text-gray-300">Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Your Email"
                        className="border border-gray-300 dark:border-gray-600 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                        required
                    />
                </div>

                <div className="flex flex-col w-full">
                    <label htmlFor="message" className="mb-1 text-gray-700 dark:text-gray-300">Message</label>
                    <textarea
                        id="message"
                        name="message"
                        rows={5}
                        placeholder="Your Message"
                        className="border border-gray-300 dark:border-gray-600 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 resize-none"
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="w-1/2 bg-blue-500 hover:bg-blue-600 text-white rounded px-4 py-2 font-medium transition-colors duration-300"
                >
                    SUBMIT
                </button>
            </form>
        </section>
    )
}
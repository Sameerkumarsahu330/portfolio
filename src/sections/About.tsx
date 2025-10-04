import { FaReact } from "react-icons/fa";
import { SiAngular, SiAuth0, SiBootstrap, SiCss3, SiExpress, SiGit, SiGithub, SiHtml5, SiJavascript, SiMattermost, SiMongodb, SiMysql, SiNgrx, SiNodedotjs, SiPhp, SiRedux, SiTailwindcss, SiTypescript } from "react-icons/si";

export default function About() {
    return (
        <section id="about" className="min-h-screen px-5 md:p-0 text-gray-950 dark:text-white">
            <div className="h-20 md:h-32 flex flex-col md:mx-auto w-[90vw] lg:w-[70vw] xl:w-[60vw] items-start justify-center">
                <h2 className="text-xl text-gray-500 dark:text-gray-300 font-medium">MY STACK</h2>
            </div>
            <div className="flex flex-col items-start md:mx-auto w-[90vw] lg:w-[70vw] xl:w-[60vw] justify-center gap-10 md:gap-14">
                <div className="flex flex-col md:flex-row gap-2 md:gap-60">
                    <h4 className="text-3xl md:w-20 lg:w-60 font-medium tracking-widest" data-aos="zoom-in-up" data-aos-duration="1500">FRONTEND</h4>
                    <div className="grid grid-cols-5 sm:grid-cols-3 md:grid-cols-5 gap-5 justify-items-center" data-aos="zoom-in-up" data-aos-duration="1500">
                        <div className="flex flex-col items-center">
                            <SiHtml5 className="text-5xl text-[#E34F26] dark:text-[#F06529] hover:scale-110 transition-transform duration-300" title="HTML5" />
                            <span className="text-sm mt-1">HTML5</span>
                        </div>

                        <div className="flex flex-col items-center">
                            <SiCss3 className="text-5xl text-[#1572B6] dark:text-[#2965F1] hover:scale-110 transition-transform duration-300" title="CSS" />
                            <span className="text-sm mt-1">CSS</span>
                        </div>

                        <div className="flex flex-col items-center">
                            <SiJavascript className="text-5xl text-[#F7DF1E] dark:text-[#F7DF1E] hover:scale-110 transition-transform duration-300" title="JavaScript" />
                            <span className="text-sm mt-1">JavaScript</span>
                        </div>

                        <div className="flex flex-col items-center">
                            <SiTypescript className="text-5xl text-[#3178C6] dark:text-[#3178C6] hover:scale-110 transition-transform duration-300" title="TypeScript" />
                            <span className="text-sm mt-1">TypeScript</span>
                        </div>

                        <div className="flex flex-col items-center">
                            <FaReact className="text-5xl text-[#61DAFB] dark:text-[#61DAFB] hover:scale-110 transition-transform duration-300" title="React.js" />
                            <span className="text-sm mt-1">React.js</span>
                        </div>

                        <div className="flex flex-col items-center">
                            <SiRedux className="text-5xl text-[#764ABC] dark:text-[#764ABC] hover:scale-110 transition-transform duration-300" title="Redux" />
                            <span className="text-sm mt-1">Redux</span>
                        </div>

                        <div className="flex flex-col items-center">
                            <SiAngular className="text-5xl text-[#DD0031] dark:text-[#C3002F] hover:scale-110 transition-transform duration-300" title="Angular" />
                            <span className="text-sm mt-1">Angular</span>
                        </div>

                        <div className="flex flex-col items-center">
                            <SiNgrx className="text-5xl text-[#BA2BD2] dark:text-[#BA2BD2] hover:scale-110 transition-transform duration-300" title="NgRX" />
                            <span className="text-sm mt-1">NgRX</span>
                        </div>

                        <div className="flex flex-col items-center">
                            <SiBootstrap className="text-5xl text-[#7952B3] dark:text-[#7952B3] hover:scale-110 transition-transform duration-300" title="BootStrap" />
                            <span className="text-sm mt-1">BootStrap</span>
                        </div>

                        <div className="flex flex-col items-center">
                            <SiTailwindcss className="text-5xl text-[#06B6D4] dark:text-[#06B6D4] hover:scale-110 transition-transform duration-300" title="TailwindCSS" />
                            <span className="text-sm mt-1">TailwindCSS</span>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col md:flex-row gap-2 md:gap-60">
                    <h4 className="text-3xl md:w-20 lg:w-60 font-medium tracking-widest" data-aos="zoom-in-up" data-aos-duration="1500">BACKEND</h4>
                    <div className="grid grid-cols-5 sm:grid-cols-3 md:grid-cols-5 gap-5 justify-items-center" data-aos="zoom-in-up" data-aos-duration="1500">
                        <div className="flex flex-col items-center">
                            <SiNodedotjs className="text-5xl text-[#339933] dark:text-[#68A063] hover:scale-110 transition-transform duration-300" title="Node.js" />
                            <span className="text-sm mt-1">Node.js</span>
                        </div>
                        
                        <div className="flex flex-col items-center">
                            <SiExpress className="text-5xl dark:text-white hover:scale-110 transition-transform duration-300" title="Express.js" />
                            <span className="text-sm mt-1">Express.js</span>
                        </div>

                        <div className="flex flex-col items-center">
                            <SiPhp className="text-5xl text-[#777BB4] hover:scale-110 transition-transform duration-300" title="PHP" />
                            <span className="text-sm mt-1">PHP</span>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col md:flex-row gap-2 md:gap-60">
                    <h4 className="text-3xl md:w-20 lg:w-60 font-medium tracking-widest" data-aos="zoom-in-up" data-aos-duration="1500">DATABASE</h4>
                    <div className="grid grid-cols-5 sm:grid-cols-3 md:grid-cols-5 gap-5 justify-items-center" data-aos="zoom-in-up" data-aos-duration="1500">
                        <div className="flex flex-col items-center">
                            <SiMysql className="text-5xl text-[#4479A1] hover:scale-110 transition-transform duration-300" title="MySQL" />
                            <span className="text-sm mt-1">MySQL</span>
                        </div>

                        <div className="flex flex-col items-center">
                            <SiMongodb className="text-5xl text-[#47A248] hover:scale-110 transition-transform duration-300" title="MongoDB" />
                            <span className="text-sm mt-1">MongoDB</span>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col md:flex-row gap-2 md:gap-60">
                    <h4 className="text-3xl md:w-20 lg:w-60 font-medium tracking-widest" data-aos="zoom-in-up" data-aos-duration="1500">TOOLS</h4>
                    <div className="grid grid-cols-5 sm:grid-cols-3 md:grid-cols-5 gap-5 justify-items-center" data-aos="zoom-in-up" data-aos-duration="1500">
                        <div className="flex flex-col items-center">
                            <SiGit className="text-5xl text-[#F05032] hover:scale-110 transition-transform duration-300" title="Git" />
                            <span className="text-sm mt-1">Git</span>
                        </div>

                        <div className="flex flex-col items-center">
                            <SiGithub className="text-5xl text-[#181717] dark:text-[#f5f5f5] hover:scale-110 transition-transform duration-300" title="GitHub" />
                            <span className="text-sm mt-1">GitHub</span>
                        </div>
                        
                        <div className="flex flex-col items-center">
                            <SiMattermost className="text-5xl text-[#0072C6] hover:scale-110 transition-transform duration-300" title="Mattermost" />
                            <span className="text-sm mt-1">Mattermost</span>
                        </div>

                        <div className="flex flex-col items-center">
                            <SiAuth0 className="text-5xl text-[#EB5424] hover:scale-110 transition-transform duration-300" title="Auth0" />
                            <span className="text-sm mt-1">Auth0</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Terminal, Coffee } from 'lucide-react';

export default function App() {
    const [mousePos, setMousePos] = useState({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
    const [typedText, setTypedText] = useState('');

    const fullText = "yerassyl@ubc:~$ cat about.txt";

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePos({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    useEffect(() => {
        let i = 0;
        const timer = setInterval(() => {
            if (i < fullText.length) {
                setTypedText(fullText.slice(0, i + 1));
                i++;
            } else {
                clearInterval(timer);
            }
        }, 80);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="min-h-screen bg-black text-white relative overflow-hidden">
            {/* Cursor follower */}
            <div
                className="fixed w-6 h-6 border-2 border-white rounded-full pointer-events-none z-50"
                style={{
                    transform: `translate(${mousePos.x - 12}px, ${mousePos.y - 12}px)`,
                    transition: 'transform 0.1s ease-out'
                }}
            />
            <div className="max-w-4xl mx-auto px-6 py-20">
                {/* Hero */}
                <section className="min-h-screen flex flex-col justify-center">
                    <div className="mb-8">
                        <Terminal className="w-8 h-8 mb-4 animate-pulse" />
                        <h1 className="text-6xl md:text-8xl font-bold mb-4 hover:tracking-wider transition-all duration-300">
                            Yerassyl Abilkassym
                        </h1>
                        <p className="text-2xl text-gray-400 mb-8">
                            building stuff that works_
                        </p>
                    </div>

                    <div className="space-y-2 font-mono text-sm mb-12">
                        <p className="text-gray-500">{typedText}<span className="animate-pulse">|</span></p>
                        {typedText === fullText && (
                            <div className="animate-fadeIn">
                                <p className="text-gray-300">Live in Vancouver, Canada</p>
                                <p className="text-gray-300">Computer Vision Engineer @ UBC Subbots</p>
                                <p className="text-gray-300">ML Researcher | UBC Full-ride Scholar</p>
                                <p className="text-gray-300">Started making websites at 12 with React</p>
                            </div>
                        )}
                    </div>

                    <div className="flex gap-6">
                        <SocialLink href="mailto:yerassyl.abylkassym@gmail.com" icon={<Mail size={20} />} label="Email" />
                        <SocialLink href="https://github.com/EraOfCoding" icon={<Github size={20} />} label="GitHub" />
                        <SocialLink href="https://www.linkedin.com/in/yerassyl-abilkassym-806058219/" icon={<Linkedin size={20} />} label="LinkedIn" />
                    </div>
                </section>

                {/* Experience */}
                <section className="mb-32">
                    <h2 className="text-4xl font-bold mb-12 flex items-center gap-3">
                        <span className="text-gray-600">//</span> experience
                    </h2>

                    <div className="space-y-12">
                        <ExperienceItem
                            year="2025"
                            title="Computer Vision Engineer"
                            company="UBC Subbots"
                            description="Building autonomous underwater navigation system with YOLOv11 and ROS 2. Real-time object detection from Intel RealSense depth sensors. Docker environments for the team."
                        />

                        <ExperienceItem
                            year="2023-25"
                            title="Research Assistant"
                            company="Institute of Smart Systems and AI"
                            description="Created first Kazakh spelling correction model. Fine-tuned mT5 on 200M synthetic tokens. Cleaned data for KAZ-LLM training."
                        />

                        <ExperienceItem
                            year="2023"
                            title="nFactorial Incubator Finalist"
                            company="Top 21/100"
                            description="Built Starchat AI - iOS app for celestial object detection. GPT-3.5 integration, SwiftUI migration, FastAPI backend. 100+ downloads in week one."
                        />
                    </div>
                </section>

                {/* Projects */}
                <section className="mb-32">
                    <h2 className="text-4xl font-bold mb-12 flex items-center gap-3">
                        <span className="text-gray-600">//</span> projects
                    </h2>

                    <div className="grid md:grid-cols-2 gap-6">
                        <ProjectCard
                            title="Underwater Robot Vision"
                            tech="YOLOv11 • ROS 2 • Docker"
                            description="Autonomous navigation system for underwater vehicles"
                            source="https://www.subbots.ca/"
                        />
                        <ProjectCard
                            title="Hacker News Search"
                            tech="React • FastAPI • Pinecone"
                            description="RAG System for Hackernews post search"
                            source="https://hn-search-front.onrender.com/"
                        />
                        <ProjectCard
                            title="Kazakh NLP Model"
                            tech="PyTorch • mT5 • LLAMA"
                            description="First spelling correction model for Kazakh language"
                            source="https://issai.nu.edu.kz/kazllm/"
                        />
                        <ProjectCard
                            title="Starchat AI"
                            tech="SwiftUI & UIKit • GPT-3.5 • FastAPI"
                            description="Celestial object detection and chat app"
                        />
                    </div>
                </section>

                {/* Stats */}
                <section className="mb-32">
                    <h2 className="text-4xl font-bold mb-12 flex items-center gap-3">
                        <span className="text-gray-600">//</span> achievements
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <StatCard number="1/27" label="UBC Scholars Worldwide" />
                        <StatCard number="1st" label="FIRST Global Robotics Rank" />
                        <StatCard number="1st" label="National AI Olympiad" />
                        <StatCard number="Top 49" label="CERN Competition" />
                    </div>
                </section>

                {/* Tech Stack */}
                <section className="mb-32">
                    <h2 className="text-4xl font-bold mb-12 flex items-center gap-3">
                        <span className="text-gray-600">//</span> tech
                    </h2>

                    <div className="flex flex-wrap gap-3">
                        {[
                            'Python', 'PyTorch', 'Docker', 'ROS 2', 'FastAPI',
                            'Ultralytics YOLO', 'OpenCV', 'Swift', 'React',
                            'HuggingFace', 'Ubuntu', 'Node.js'
                        ].map((tech, i) => (
                            <span
                                key={tech}
                                className="px-4 py-2 border border-white/20 hover:border-white hover:bg-white hover:text-black transition-all duration-300 cursor-pointer"
                                style={{ animationDelay: `${i * 50}ms` }}
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </section>

                {/* Contact */}
                <section className="mb-20">
                    <h2 className="text-4xl font-bold mb-12 flex items-center gap-3">
                        <span className="text-gray-600">//</span> let's talk
                    </h2>

                    <p className="text-xl text-gray-400 mb-8 max-w-2xl">
                        Interested in building cool stuff? Hit me up.
                    </p>

                    <a
                        href="mailto:yerassyl.abylkassym@gmail.com"
                        className="inline-block px-8 py-4 border-2 border-white hover:bg-white hover:text-black transition-all duration-300 font-mono"
                    >
                        yerassyl.abylkassym@gmail.com
                    </a>
                </section>

                {/* Footer */}
                <footer className="py-8 border-t border-white/10 text-center text-gray-600 font-mono text-sm">
                    <p>built with react • fueled by coffee <Coffee size={14} className="inline" /> • made in Kazakhstan</p>
                </footer>
            </div>

            <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
        </div>
    );
}

function SocialLink({ href, icon, label }) {
    return (
        <a
            href={href}
            className="group flex items-center gap-2 text-gray-400 hover:text-white transition-all duration-300"
        >
            <div className="p-2 border border-white/20 group-hover:border-white group-hover:rotate-12 transition-all duration-300">
                {icon}
            </div>
            <span className="font-mono text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {label}
            </span>
        </a>
    );
}

function ExperienceItem({ year, title, company, description }) {
    return (
        <div className="group relative pl-8 border-l-2 border-white/10 hover:border-white transition-all duration-300">
            <div className="absolute -left-2 top-0 w-3 h-3 bg-black border-2 border-white/20 rounded-full group-hover:border-white group-hover:scale-150 transition-all duration-300" />
            <div className="font-mono text-sm text-gray-600 mb-2">{year}</div>
            <h3 className="text-2xl font-bold mb-1 group-hover:tracking-wide transition-all duration-300">{title}</h3>
            <div className="text-gray-400 mb-3">{company}</div>
            <p className="text-gray-500 leading-relaxed">{description}</p>
        </div>
    );
}

function ProjectCard({ title, tech, description, source }) {
    return (
        <div className="group border border-white/20 p-6 hover:border-white hover:translate-x-2 hover:-translate-y-2 transition-all duration-300"
            onClick={() => { if (source) window.location.href = source }}>
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <div className="font-mono text-xs text-gray-600 mb-3">{tech}</div>
            <p className="text-gray-400 text-sm">{description}</p>
        </div >
    );
}

function StatCard({ number, label }) {
    return (
        <div className="group border border-white/20 p-6 hover:bg-white hover:text-black transition-all duration-300 cursor-default">
            <div className="text-3xl font-bold mb-2 group-hover:scale-110 transition-transform duration-300">{number}</div>
            <div className="text-xs text-gray-400 group-hover:text-black">{label}</div>
        </div>
    );
}
import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Award } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const experienceData = [
    {
        title: "Front-end Developer Intern",
        entity: "Makjus Technologies",
        duration: "2 months - 2025",
        description: "Frontend Development Intern with experience working on company projects involving HTML, CSS, JavaScript and React.js. Developed user-friendly interfaces and gained real-world exposure to software development.",
        type: "work"
    },
    {
        title: "Web Development Intern",
        entity: "Test Yantra Software Solutions",
        duration: "1 month - 2025",
        description: "Built a functional web project using HTML, CSS, JavaScript and React Native gaining hands-on experience in front-end development and software project implementation.",
        type: "work"
    },
    {
        title: "Customer Support Intern",
        entity: "Sutherland Global Services",
        duration: "1 month - 2025",
        description: "Assisted customers by resolving issues through clear communication and technical support. Gained experience in client interaction and teamwork in a corporate environment.",
        type: "work"
    },
    {
        title: "Embedded & IOT Intern",
        entity: "Infomatronics",
        duration: "15 days - 2024",
        description: "Focused on Embedded Systems and IoT. Gained hands-on experience in working with microcontrollers, sensors, and basic hardware interfacing.",
        type: "work"
    }
];

const educationData = [
    {
        title: "Computer Science and Business Systems",
        entity: "Panimalar Engineering College",
        duration: "2023 - 2027",
        description: "CGPA: 8.43/10. Active in paper presentations (Live alive, Music Website via Firebase)",
        type: "edu"
    },
    {
        title: "HSC",
        entity: "Sri Vishwa Vidhyalaya",
        duration: "2023",
        description: "Percentage: 83%",
        type: "edu"
    },
    {
        title: "SSLC",
        entity: "Sri Vishwa Vidhyalaya",
        duration: "2021",
        description: "Percentage: All Pass",
        type: "edu"
    }
];

const Experience = () => {
    return (
        <section id="experience" className="py-32 relative overflow-hidden bg-black border-t border-white/5">
            <div className="container mx-auto px-6 lg:px-12 relative z-10">

                <div className="flex flex-col md:flex-row items-end justify-between mb-20 pb-8 border-b border-white/10 gap-8">
                    <div>
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="text-[10px] font-bold text-white/50 uppercase tracking-[0.3em] mb-4 flex items-center gap-4"
                        >
                            <span className="w-8 h-[1px] bg-white/20"></span>
                            Background
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none"
                        >
                            Journey
                        </motion.h2>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-16">
                    {/* Experience Column */}
                    <div className="w-full lg:w-1/2">
                        <div className="flex items-center gap-4 mb-12">
                            <Briefcase className="text-primary" size={28} />
                            <h3 className="text-2xl font-black uppercase text-white tracking-widest">Experience</h3>
                        </div>

                        <div className="flex flex-col gap-[1px] bg-white/10 border border-white/10">
                            {experienceData.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{ delay: index * 0.1, duration: 0.6 }}
                                >
                                    <Card className="bg-black transition-all duration-500 cursor-none relative overflow-hidden group flex flex-col justify-center border border-transparent rounded-none shadow-none neon-border p-8">
                                        <CardContent className="p-0 flex flex-col justify-between relative z-10">
                                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                                                <h4 className="text-xl font-bold uppercase tracking-tight text-white group-hover:text-primary transition-colors">
                                                    {item.title}
                                                </h4>
                                                <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold bg-white/5 px-3 py-1 rounded-full whitespace-nowrap">
                                                    {item.duration}
                                                </span>
                                            </div>
                                            <p className="text-primary/70 text-sm font-bold uppercase tracking-widest mb-4">
                                                {item.entity}
                                            </p>
                                            <p className="text-gray-400 text-sm leading-relaxed font-medium group-hover:text-gray-300 transition-colors">
                                                {item.description}
                                            </p>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Education Column */}
                    <div className="w-full lg:w-1/2">
                        <div className="flex items-center gap-4 mb-12">
                            <GraduationCap className="text-secondary" size={28} />
                            <h3 className="text-2xl font-black uppercase text-white tracking-widest">Education</h3>
                        </div>

                        <div className="flex flex-col gap-[1px] bg-white/10 border border-white/10">
                            {educationData.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{ delay: index * 0.1, duration: 0.6 }}
                                >
                                    <Card className="bg-black transition-all duration-500 cursor-none relative overflow-hidden group flex flex-col justify-center border border-transparent rounded-none shadow-none neon-border p-8">
                                        <CardContent className="p-0 flex flex-col justify-between relative z-10">
                                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                                                <h4 className="text-xl font-bold uppercase tracking-tight text-white group-hover:text-secondary transition-colors">
                                                    {item.title}
                                                </h4>
                                                <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold bg-white/5 px-3 py-1 rounded-full whitespace-nowrap">
                                                    {item.duration}
                                                </span>
                                            </div>
                                            <p className="text-secondary/70 text-sm font-bold uppercase tracking-widest mb-4">
                                                {item.entity}
                                            </p>
                                            <p className="text-gray-400 text-sm leading-relaxed font-medium group-hover:text-gray-300 transition-colors">
                                                {item.description}
                                            </p>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>

                        {/* Achievements Mini-Section inside Education */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="mt-12 bg-black border border-white/10 p-8 neon-border group relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-all">
                                <Award size={100} />
                            </div>
                            <h4 className="text-lg font-black text-white uppercase tracking-widest mb-4 flex items-center gap-3">
                                <Award className="text-yellow-500" size={20} />
                                Achievements
                            </h4>
                            <ul className="text-gray-400 text-sm space-y-3 font-medium list-disc ml-5 relative z-10">
                                <li>Presented a paper at 8th international conference on the topic "Live alive"</li>
                                <li>Created a music website using Firebase & React.js</li>
                                <li>Presented a poster at 7th international conference on "Technologies Impact" and won a prize</li>
                            </ul>
                        </motion.div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Experience;

'use client';

import { useState } from 'react';
import { Eye } from 'lucide-react';

const Skills = () => {
    const [selectedSkill, setSelectedSkill] = useState(null);

    const skills = [
        {
            id: 1,
            title: "Strength Training",
            shortDescription: "Build muscle and improve overall strength.",
            fullDescription: "Strength training focuses on improving muscle strength and endurance through resistance exercises. This includes weightlifting, bodyweight exercises, and functional movements tailored to individual fitness levels.",
            image: "/images/strenghttraining.jpeg",
            certifications: ["Certified Strength Coach", "NASM-CPT"],
            features: [
                "Personalized Strength Programs",
                "Progressive Overload Techniques",
                "Injury Prevention Strategies",
                "Functional Movement Training"
            ]
        },
        {
            id: 2,
            title: "Cardio Fitness",
            shortDescription: "Improve heart health and endurance.",
            fullDescription: "Cardio fitness programs are designed to enhance cardiovascular health, stamina, and overall energy levels. Activities include running, cycling, HIIT, and other aerobic exercises.",
            image: "/images/cardiofitness.jpeg",
            certifications: ["ACE Certified Personal Trainer"],
            features: [
                "HIIT Workouts",
                "Endurance Training",
                "Heart Rate Monitoring",
                "Fat-Burning Programs"
            ]
        },
        {
            id: 3,
            title: "Flexibility & Mobility",
            shortDescription: "Enhance range of motion and prevent injuries.",
            fullDescription: "Flexibility and mobility training focuses on improving joint range of motion, reducing stiffness, and preventing injuries. This includes stretching routines, yoga, and foam rolling techniques.",
            image: "/images/flexiblitymobility.jpeg",
            certifications: ["Yoga Instructor Certification"],
            features: [
                "Dynamic Stretching",
                "Yoga Sessions",
                "Foam Rolling Techniques",
                "Posture Correction"
            ]
        },
        {
            id: 4,
            title: "Nutrition Coaching",
            shortDescription: "Personalized meal plans for fitness goals.",
            fullDescription: "Nutrition coaching provides tailored meal plans and guidance to help clients achieve their fitness goals, whether it's weight loss, muscle gain, or overall health improvement.",
            image: "https://images.unsplash.com/photo-1543353071-873f17a7a088?w=600&h=400&fit=crop",
            certifications: ["Certified Nutrition Specialist"],
            features: [
                "Custom Meal Plans",
                "Macronutrient Tracking",
                "Healthy Recipes",
                "Supplement Guidance"
            ]
        }
    ];

    const openModal = (skill) => {
        setSelectedSkill(skill);
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        setSelectedSkill(null);
        document.body.style.overflow = 'unset';
    };

    return (
        <section id="skills" className="py-20 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        <span className="gradient-text">Skills & Expertise</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Explore the skills and certifications that I bring to help you achieve your fitness goals.
                    </p>
                    <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto mt-6"></div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skills.map((skill) => (
                        <div
                            key={skill.id}
                            className="group bg-gray-800 rounded-xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300 border border-gray-700 hover:border-blue-500/50"
                        >
                            {/* Skill Image */}
                            <div className="relative h-48 overflow-hidden">
                                <div
                                    className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-300"
                                    style={{ backgroundImage: `url(${skill.image})` }}
                                ></div>
                                <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors duration-300"></div>

                                {/* Overlay on hover */}
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <button
                                        onClick={() => openModal(skill)}
                                        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center"
                                    >
                                        <Eye size={16} className="mr-2" />
                                        View Details
                                    </button>
                                </div>
                            </div>

                            {/* Skill Info */}
                            <div className="p-6">
                                <h3 className="text-xl font-semibold mb-3 text-blue-400 group-hover:text-blue-300 transition-colors">
                                    {skill.title}
                                </h3>
                                <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                                    {skill.shortDescription}
                                </p>

                                {/* Certifications */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {skill.certifications.map((cert, index) => (
                                        <span
                                            key={index}
                                            className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded text-xs font-medium"
                                        >
                                            {cert}
                                        </span>
                                    ))}
                                </div>

                                <button
                                    onClick={() => openModal(skill)}
                                    className="text-blue-400 hover:text-blue-300 transition-colors text-sm font-medium"
                                >
                                    Learn More →
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Modal */}
                {selectedSkill && (
                    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                        <div className="bg-gray-800 rounded-xl max-w-4xl max-h-[90vh] overflow-y-auto border border-gray-700">
                            {/* Modal Header */}
                            <div className="sticky top-0 bg-gray-800 border-b border-gray-700 p-6 flex justify-between items-center">
                                <h3 className="text-2xl font-bold gradient-text">{selectedSkill.title}</h3>
                                <button
                                    onClick={closeModal}
                                    className="text-gray-400 hover:text-white transition-colors text-2xl"
                                >
                                    ×
                                </button>
                            </div>

                            {/* Modal Content */}
                            <div className="p-6">
                                <div className="grid lg:grid-cols-2 gap-8">
                                    {/* Skill Image */}
                                    <div>
                                        <div
                                            className="w-full h-64 bg-cover bg-center rounded-lg mb-4"
                                            style={{ backgroundImage: `url(${selectedSkill.image})` }}
                                        ></div>

                                        {/* Certifications */}
                                        <div className="mb-6">
                                            <h4 className="text-lg font-semibold mb-3 text-blue-400">Certifications</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {selectedSkill.certifications.map((cert, index) => (
                                                    <span
                                                        key={index}
                                                        className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-lg text-sm"
                                                    >
                                                        {cert}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Skill Details */}
                                    <div>
                                        <div className="mb-6">
                                            <h4 className="text-lg font-semibold mb-3 text-blue-400">About This Skill</h4>
                                            <p className="text-gray-300 leading-relaxed">{selectedSkill.fullDescription}</p>
                                        </div>

                                        <div>
                                            <h4 className="text-lg font-semibold mb-3 text-blue-400">Key Features</h4>
                                            <ul className="space-y-2">
                                                {selectedSkill.features.map((feature, index) => (
                                                    <li key={index} className="flex items-center text-gray-300">
                                                        <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                                                        {feature}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Skills;

"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
    Pizza,
    Truck,
    ShieldCheck,
    Heart,
    ArrowRight,
} from "lucide-react";
import Link from "next/link";

const features = [
    {
        icon: Pizza,
        title: "Fresh Ingredients",
        description:
            "We use fresh and high-quality ingredients to make every pizza delicious.",
        color: "bg-red-100 text-red-600",
    },
    {
        icon: Truck,
        title: "Fast Delivery",
        description:
            "Get your favorite pizza delivered hot and fresh right to your doorstep.",
        color: "bg-orange-100 text-orange-600",
    },
    {
        icon: ShieldCheck,
        title: "Quality Guaranteed",
        description:
            "We maintain the highest quality standards in every bite you enjoy.",
        color: "bg-green-100 text-green-600",
    },
    {
        icon: Heart,
        title: "Made with Love",
        description:
            "Every pizza is prepared with passion, care, and love for our customers.",
        color: "bg-pink-100 text-pink-600",
    },
];

const ExtraSection = () => {
    const shouldReduceMotion = useReducedMotion();

    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: shouldReduceMotion ? 0 : 0.15,
            },
        },
    };

    const cardVariants = {
        hidden: {
            opacity: shouldReduceMotion ? 1 : 0,
            y: shouldReduceMotion ? 0 : 35,
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut" as const,
            },
        },
    };

    return (
        <section className="relative overflow-hidden py-8 sm:py-10 lg:py-12">

            {/* Background Decorations */}
            <div className="absolute -left-20 top-20 h-64 w-64 rounded-full bg-red-100/50 blur-3xl" />
            <div className="absolute -right-20 bottom-10 h-64 w-64 rounded-full bg-orange-100/60 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="mx-auto mb-14 max-w-2xl text-center"
                >
                    <span className="inline-flex items-center gap-2 rounded-full bg-red-100 px-5 py-2 text-sm font-bold text-red-600">
                        <Heart size={16} />
                        Why Choose Us?
                    </span>

                    <h2 className="mt-3 text-3xl font-extrabold text-gray-900 sm:text-4xl lg:text-5xl">
                        Why Choose{" "}
                        <span className="text-red-600">PizzaHub?</span>
                    </h2>

                    <p className="mt-2 text-sm leading-7 text-gray-600 sm:text-base">
                        We believe great pizza starts with great ingredients,
                        excellent service, and a passion for making you happy.
                    </p>
                </motion.div>

                {/* Feature Cards */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
                >
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <motion.div
                                key={feature.title}
                                variants={cardVariants}
                                whileHover={
                                    shouldReduceMotion
                                        ? {}
                                        : {
                                            y: -8,
                                            transition: { duration: 0.25 },
                                        }
                                }
                                className="group rounded-2xl border border-red-100 bg-white p-7 text-center shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-red-100/70"
                            >
                                {/* Icon */}
                                <div
                                    className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ${feature.color} transition-transform duration-300 group-hover:scale-110`}
                                >
                                    <Icon size={32} strokeWidth={1.8} />
                                </div>

                                {/* Content */}
                                <h3 className="mt-6 text-xl font-bold text-gray-900">
                                    {feature.title}
                                </h3>

                                <p className="mt-3 min-h-18 text-sm leading-6 text-gray-500">
                                    {feature.description}
                                </p>

                                {/* Bottom Icon */}
                                <div className="mt-4 flex justify-center">
                                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-red-50 text-red-600 transition-all duration-300 group-hover:bg-red-600 group-hover:text-white">
                                        <ArrowRight size={17} />
                                    </span>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mt-10 text-center"
                >
                    <p className="text-gray-600">
                        Ready for your favorite pizza?
                    </p>

                    <Link href={'/restaurants'}>
                        <button className="mt-3 inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-2 font-semibold text-white shadow-lg shadow-red-200 transition-all duration-300 hover:bg-red-700 hover:shadow-xl">
                            Order Now
                            <ArrowRight size={18} />
                        </button>
                    </Link>
                </motion.div>

            </div>
        </section>
    );
};

export default ExtraSection;

"use client";
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Pizza, MessageCircleHeart, Lightbulb } from "lucide-react";


const cards = [
    {
        icon: Pizza,
        title: "Popular Pizza Combos",
        description: "Explore our most loved and delicious pizza combinations.",
        color: "bg-red-100 text-red-600",
    },
    {
        icon: MessageCircleHeart,
        title: "What Our Customers Say",
        description: "Discover what our happy customers say about PizzaHub.",
        color: "bg-orange-100 text-orange-600",
    },
    {
        icon: Lightbulb,
        title: "Pizza Lovers' Tips",
        description: "Discover simple tips to make every pizza experience better.",
        color: "bg-yellow-100 text-yellow-600",
    },
];

const HowItWorks = () => {
    const reduceMotion = useReducedMotion();

    return (
        <section className="px-4 py-8 sm:py-12">
            <div className="mx-auto max-w-7xl">

                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-12 text-center"
                >
                    <p className="text-sm font-bold uppercase tracking-widest text-red-600">
                        Simple & Delicious
                    </p>

                    <h2 className="mt-3 text-3xl font-extrabold text-gray-900 sm:text-4xl">
                        How <span className="text-red-600">PizzaHub</span> Works
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500">
                        Everything you need to enjoy a perfect pizza experience.
                    </p>
                </motion.div>

                {/* Three Cards */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={{
                        hidden: {},
                        visible: {
                            transition: { staggerChildren: reduceMotion ? 0 : 0.15 },
                        },
                    }}
                    className="grid grid-cols-1 gap-6 px-6 md:grid-cols-3"
                >
                    {cards.map((card) => {
                        const Icon = card.icon;

                        return (
                            <motion.div
                                key={card.title}
                                variants={{
                                    hidden: {
                                        opacity: reduceMotion ? 1 : 0,
                                        y: reduceMotion ? 0 : 30,
                                    },
                                    visible: {
                                        opacity: 1,
                                        y: 0,
                                        transition: { duration: 0.6 },
                                    },
                                }}
                                whileHover={reduceMotion ? {} : { y: -7 }}
                                className="group rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-red-100/60"
                            >
                                <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ${card.color} transition-transform duration-300 group-hover:scale-110`}>
                                    <Icon size={32} strokeWidth={1.8} />
                                </div>

                                <h3 className="mt-6 text-xl font-bold text-gray-900">
                                    {card.title}
                                </h3>

                                <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-gray-500">
                                    {card.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </motion.div>

            </div>
        </section>
    );
};

export default HowItWorks;

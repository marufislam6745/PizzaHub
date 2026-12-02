
"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, MapPin, Star } from "lucide-react";
import Link from "next/link";
import { IPizza } from "@/type";
import FilterCategory from "./FilterCategory";
;

const SortbyData = ({ item }: { item: IPizza[] }) => {
    const [sort, setSort] = useState("");

    const sortedItems = [...item].sort((a, b) => {
        const priceA = Number(
            String(a.price).replace(/[^0-9.]/g, "")
        );

        const priceB = Number(
            String(b.price).replace(/[^0-9.]/g, "")
        );

        if (sort === "low-to-high") {
            return priceA - priceB;
        }

        if (sort === "high-to-low") {
            return priceB - priceA;
        }

        return 0;
    });

    return (
        <section className="w-full px-3 py-5 sm:px-6 lg:px-10">
            <div className="max-w-7xl mx-auto mb-4">
                {/* Sort Section */}
                <div className="mb-6 flex justify-end">
                    <FilterCategory totalItems={item.length}></FilterCategory>

                    <div className="flex items-center gap-2">
                        <label
                            htmlFor="sort"
                            className="whitespace-nowrap text-sm font-semibold text-gray-700"
                        >
                            Sort by:
                        </label>

                        <select
                            id="sort"
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                            className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-red-500"
                        >
                            <option value="">Default</option>
                            <option value="high-to-low">
                                Price: High to Low
                            </option>
                            <option value="low-to-high">
                                Price: Low to High
                            </option>
                        </select>
                    </div>
                </div>

                {/* Pizza Cards */}
                {sortedItems.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {sortedItems.map((pizza) => (
                            <div
                                key={pizza._id}
                                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                            >
                                {/* Image */}
                                <div className="relative h-56 overflow-hidden">
                                    <Image
                                        src={pizza.image}
                                        alt={pizza.title}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                    />

                                    <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-2 text-xs font-semibold text-orange-500 shadow-sm">
                                        {pizza.category}
                                    </span>

                                    <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-white px-3 py-1.5 shadow-sm">
                                        <Star
                                            size={14}
                                            className="fill-yellow-400 text-yellow-400"
                                        />
                                        <span className="text-sm font-bold text-gray-800">
                                            {pizza.rating}
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-5">
                                    <div className="mb-3 flex items-start justify-between gap-3">
                                        <h3 className="text-xl font-bold text-gray-900 transition-colors group-hover:text-orange-500">
                                            {pizza.title}
                                        </h3>

                                        <span className="whitespace-nowrap text-xl font-bold text-orange-500">
                                            {pizza.price}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between gap-3 border-t border-gray-100 pt-4">
                                        <div className="min-w-0">
                                            <h4 className="truncate font-semibold text-gray-800">
                                                {pizza.restaurantName}
                                            </h4>

                                            <p className="mt-1 flex items-center gap-1 text-sm text-gray-400">
                                                <MapPin
                                                    size={14}
                                                    className="shrink-0 text-orange-500"
                                                />
                                                <span className="truncate">
                                                    {pizza.location}
                                                </span>
                                            </p>
                                        </div>

                                        <span className="whitespace-nowrap rounded-lg bg-orange-50 px-3 py-2 text-xs font-medium text-orange-600">
                                            {pizza.size}
                                        </span>
                                    </div>

                                    {/* Button */}
                                    <Link
                                        href={`/restaurants/${pizza._id}`}
                                        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-3 font-semibold text-white transition-colors hover:bg-red-700"
                                    >
                                        View Details
                                        <ArrowUpRight size={18} />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="rounded-xl p-10 text-center">
                        <h3 className="text-2xl font-semibold">
                            No Pizza Found
                        </h3>
                        <p className="mt-2 text-sm text-gray-500">
                            Try changing your filters or search keywords.
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default SortbyData;

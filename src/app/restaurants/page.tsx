
import Footer from '../../components/Footer';
import SortbyData from '../../components/SortbyData';
import { getActivePizza } from '@/lib/action/item';
import { IPizza } from '@/type';
import Image from 'next/image';
import React from 'react';

const RestaurantMenuPage = async ({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) => {

    const search = await searchParams;
    const urlSearch = new URLSearchParams(search as Record<string, string>).toString();

    const item: IPizza[] = await getActivePizza(urlSearch)


    return (
        <div>
            <div className='max-w-7xl mx-auto mt-6'>
                {/* Full Width Banner Image */}
                <div className="relative h-37 w-full overflow-hidden rounded-2xl sm:h-75 md:h-75 lg:h-86">
                    <Image
                        src="/banner2.jpg"
                        alt="PizzaHub Banner"
                        fill
                        priority
                        sizes="90vw"
                        className="object-cover object-center"
                    />
                </div>


                <div >
                    {/* Search */}
                    <form
                        action="/restaurants"
                        method="GET"
                        className="mb-8 flex gap-3 rounded-xl pt-5"
                    >
                        <input
                            type="text"
                            name="search"
                            defaultValue={typeof search.search === "string" ? search.search : ""}
                            placeholder="Search by pizza, keywords..."
                            className="min-w-0 flex-1 rounded-lg border border-orange-400 bg-white px-4 py-3 text-sm text-black outline-none placeholder:text-gray-500"
                        />

                        <button
                            type="submit"
                            className="rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-600"
                        >
                            Search pizza
                        </button>
                    </form>
                </div>
            </div>
            <SortbyData item={item}></SortbyData>
            <Footer></Footer>
        </div>
    );
};

export default RestaurantMenuPage;
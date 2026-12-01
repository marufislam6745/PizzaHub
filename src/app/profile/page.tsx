'use client'
import { authClient } from '@/lib/auth-client';
import React from 'react';
import Image from "next/image";
import { LogOut, Pencil, Mail, ShieldCheck, UserRound } from "lucide-react";


const ProfilePage = () => {
    const { data: session } = authClient.useSession()
    console.log(session?.user)
    return (
        // <div>
        //     <div className='flex items-center justify-between'>
        //         <div className='flex items-center justify-center gap-4'>
        //             <div>
        //                 {session?.user.image}
        //             </div>
        //             <div>
        //                 <h2>{session?.user.name}</h2>
        //                 <p>{session?.user.email}</p>
        //                 <p>{(session?.user as { role?: string })?.role}</p>
        //             </div>
        //         </div>
        //         <div>
        //             <button>Log Out</button>
        //             <button>Edit profile</button>
        //         </div>
        //     </div>
        // </div>
        <div className="w-full px-2 sm:px-4 lg:px-6 pt-4 pb-10">
            <div className="max-w-6xl mx-auto rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">

                {/* Welcome Section */}
                <div className="rounded-xl bg-linear-to-r from-red-50 to-orange-50 mb-5 p-5 sm:p-6">
                    <h3 className="text-lg font-bold text-gray-900">
                        Welcome to PizzaHub! 🍕
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">
                        Manage your profile, explore delicious pizzas and enjoy
                        your favorite meals with PizzaHub.
                    </p>
                </div>

                {/* Profile Header */}
                <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

                    {/* User Information */}
                    <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">

                        {/* Profile Image */}
                        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-4 border-red-100 bg-red-50">
                            {session?.user.image ? (
                                <Image
                                    src={session.user.image}
                                    alt="Profile"
                                    fill
                                    sizes="96px"
                                    className="object-cover"
                                />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center">
                                    <UserRound size={40} className="text-red-500" />
                                </div>
                            )}
                        </div>

                        {/* User Details */}
                        <div className="text-center sm:text-left">
                            <h2 className="text-2xl font-bold text-gray-900">
                                {session?.user.name || "User Name"}
                            </h2>

                            <p className="mt-1 flex flex-wrap items-center justify-center gap-2 text-sm text-gray-500 sm:justify-start">
                                <Mail size={15} />
                                {session?.user.email}
                            </p>

                            <div className="mt-3 flex justify-center sm:justify-start">
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-4 py-1.5 text-xs font-semibold capitalize text-red-600">
                                    <ShieldCheck size={15} />
                                    {(session?.user as { role?: string })?.role}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex w-full flex-col gap-3 sm:flex-row md:w-auto">

                        <button
                            className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:border-red-500 hover:text-red-600"
                        >
                            <LogOut size={17} />
                            Log Out
                        </button>

                        <button
                            className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
                        >
                            <Pencil size={17} />
                            Edit Profile
                        </button>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
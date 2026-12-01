'use client'
import { authClient } from '@/lib/auth-client';
import React, { useState } from 'react';
import Image from "next/image";
import { LogOut, Pencil, Mail, ShieldCheck, UserRound, CalendarDays, UsersRound, User, Camera, X } from "lucide-react";
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';


const ProfilePage = () => {
    const router = useRouter()
    const { data: session } = authClient.useSession()

    // Profile Image States
    const [image, setImage] = useState<File | null>(null);
    const [preview, setPreview] = useState("");
    const [isOpen, setIsOpen] = useState(false);


    //Select Profile Image
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            toast.error("Please select a valid image");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            toast.error("Image size must be less than 5MB");
            return;
        }

        setImage(file);
        setPreview(URL.createObjectURL(file));
    };

    // Remove Selected Image
    const removeImage = () => {
        if (preview) {
            URL.revokeObjectURL(preview);
        }

        setImage(null);
        setPreview("");
    };

    // Upload Image to ImgBB
    const uploadImage = async (): Promise<string> => {
        if (!image) return "";

        const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;

        if (!apiKey) {
            throw new Error("ImgBB API key is missing");
        }

        const formData = new FormData();
        formData.append("image", image);

        const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`,
            {
                method: "POST",
                body: formData,
            }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(
                result.error?.message || "Image upload failed"
            );
        }

        return result.data.url;
    };

    const handleUpdateprofile = async (e: React.FormEvent<HTMLFormElement>) => {

        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        const user = Object.fromEntries(formData.entries())
        //console.log(userData)
        let imageUrl = "";
        try {
            if (image) {
                imageUrl = await uploadImage();
            }

            await authClient.updateUser({
                ...user,
                image: imageUrl || undefined,
            })
            toast.success('Data update Successfully')
            setIsOpen(false)
        }
        catch (error) {
            console.error(error);
            toast.error(error instanceof Error
                ? error.message
                : "Something went wrong!"
            );
        }
    }

    const handleLogout = async () => {
        await authClient.signOut()
        router.push('/')
    }

    return (
        <div className="w-full px-2 sm:px-4 lg:px-6 py-4 ">
            <div className="max-w-6xl mx-auto rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">

                {/* Welcome Section */}
                <div className="rounded-xl bg-linear-to-r from-red-50 to-orange-50 mb-5 p-5 sm:p-6">
                    <h3 className="text-2xl font-bold text-gray-900">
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
                        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full bg-red-50">
                            {session?.user.image ? (
                                <Image
                                    src={session?.user.image}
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
                            onClick={handleLogout}
                            className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:border-red-500 hover:text-red-600"
                        >
                            <LogOut size={17} />
                            Log Out
                        </button>

                        <button
                            onClick={() => setIsOpen(true)}
                            className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
                        >
                            <Pencil size={17} />
                            Edit Profile
                        </button>

                    </div>
                </div>

                <div className="my-6 flex items-center gap-3 border-b border-gray-100 pb-5">
                    <div className="rounded-xl bg-red-50 p-3 text-red-600">
                        <UserRound size={25} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 sm:text-2xl">
                        Profile Information
                    </h3>
                </div>

                {/* Information */}
                <div className="space-y-4">

                    {/* Full Name */}
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-[220px_minmax(0,1fr)] sm:items-center sm:gap-4">
                        <div className="flex items-center gap-3 text-gray-700">
                            <UsersRound size={20} className="shrink-0 text-gray-600" />
                            <span className="font-medium">Full Name</span>
                        </div>
                        <p className="warp-break-words text-gray-900 sm:pl-0">
                            {session?.user.name || "Not provided"}
                        </p>
                    </div>

                    {/* Email */}
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-[220px_minmax(0,1fr)] sm:items-center sm:gap-4">
                        <div className="flex items-center gap-3 text-gray-700">
                            <Mail size={21} className="shrink-0 text-gray-600" />
                            <span className="font-medium">Email Address</span>
                        </div>
                        <p className="break-all text-gray-900">
                            {session?.user.email || "Not provided"}
                        </p>
                    </div>

                    {/* Role */}
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-[220px_minmax(0,1fr)] sm:items-center sm:gap-4">
                        <div className="flex items-center gap-3 text-gray-700">
                            <ShieldCheck size={21} className="shrink-0 text-gray-600" />
                            <span className="font-medium">Role</span>
                        </div>
                        <div>
                            <span className="inline-flex rounded-full bg-red-50 px-4 py-1.5 text-sm font-semibold capitalize text-red-600">
                                {(session?.user as { role?: string })?.role || "Customer"}
                            </span>
                        </div>
                    </div>

                    {/* Member Since */}
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-[220px_minmax(0,1fr)] sm:items-center sm:gap-4">
                        <div className="flex items-center gap-3 text-gray-700">
                            <CalendarDays size={21} className="shrink-0 text-gray-600" />
                            <span className="font-medium">Member Since</span>
                        </div>
                        <p className="flex flex-wrap items-center gap-2 text-gray-900">
                            <CalendarDays size={17} className="text-gray-500" />
                            {session?.user.createdAt
                                ? new Date(session.user.createdAt).toLocaleDateString(
                                    "en-US",
                                    {
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                    }
                                )
                                : "Not available"}
                        </p>
                    </div>
                </div>

                {/*Update user Information */}
                {isOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
                        <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 relative animate-in fade-in zoom-in duration-200">
                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-xl font-bold"
                            >
                                ✕
                            </button>

                            <h2 className='font-bold text-lg mb-2'>Your Information</h2>
                            <form onSubmit={handleUpdateprofile} className="space-y-5">

                                <div className="flex flex-col items-center mb-6">

                                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                                        Profile Picture
                                    </label>

                                    <div className="relative">

                                        <div className="w-28 h-28 rounded-full border-4 border-red-100 bg-red-50 flex items-center justify-center overflow-hidden">

                                            {preview ? (
                                                <Image
                                                    src={preview}
                                                    alt="Profile Preview"
                                                    width={300} height={300}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <User
                                                    size={48}
                                                    className="text-red-300"
                                                />
                                            )}

                                        </div>

                                        <label
                                            htmlFor="profileImage"
                                            className="absolute bottom-0 right-0 w-9 h-9 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center cursor-pointer shadow-lg transition"
                                        >
                                            <Camera size={18} />
                                        </label>

                                        {preview && (
                                            <button
                                                type="button"
                                                onClick={removeImage}
                                                className="absolute -top-1 -right-1 w-7 h-7 bg-gray-800 text-white rounded-full flex items-center justify-center hover:bg-red-600"
                                            >
                                                <X size={15} />
                                            </button>
                                        )}

                                    </div>

                                    <input
                                        id="profileImage"
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="hidden"
                                    />
                                </div>
                                {/* Name */}
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="mb-2 block text-base font-medium text-[#202b23]"
                                    >
                                        Name
                                    </label>
                                    <input
                                        name="name"
                                        type="text"
                                        placeholder="name"
                                        required
                                        autoComplete="name"
                                        className="h-12.5 w-full rounded-[11px] border border-[#dce6de] bg-white px-4 text-base text-[#202b23] outline-none transition placeholder:text-[#28342b] focus:border-green-600 focus:ring-2 focus:ring-green-100"
                                    />
                                </div>
                                <button
                                    type='submit'
                                    className='h-12 w-full rounded-[11px] bg-red-600 text-base font-bold text-white shadow-[0_4px_5px_rgba(0,0,0,0.22)] transition hover:bg-[#067638] active:translate-y-0.5'
                                >
                                    Update
                                </button>
                            </form>
                        </div>
                    </div>
                )}
                {/* <div className='bg-gray-100 p-3 rounded-2xl mt-5'>

                </div> */}
            </div>
        </div>
    );
};

export default ProfilePage;
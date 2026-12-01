
"use client";

import { useState } from "react";
import Link from "next/link";
import { User, Mail, LockKeyhole, Eye, EyeOff, BadgeCheck, Camera, X } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Image from "next/image";



export default function SignupPage() {
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [role, setRole] = useState("customer");
    const router = useRouter()

    // Profile Image States
    const [image, setImage] = useState<File | null>(null);
    const [preview, setPreview] = useState("");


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


    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {

        e.preventDefault();
        const formData = new FormData(e.currentTarget)
        const userdata = Object.fromEntries(formData.entries()) as { name: string, email: string, password: string, role: string, image: string }
        //console.log(userdata)
        let imageUrl = "";

        if (image) {
            imageUrl = await uploadImage();
        }

        const { data, error } = await authClient.signUp.email({
            ...userdata,
            image: imageUrl || undefined,
            callbackURL: "/"
        })
        if (data) {
            toast.success('Account create successfully')
            router.push('/')
        }
        if (error) {
            toast.error(error.message || 'Something error!')
        }

        // Password validation
        if (password.length < 6) {
            setError("Password must be at least 6 characters long.");
            return;
        }

        if (!/[A-Z]/.test(password)) {
            setError("At least one uppercase letter (A-Z) is required.");
            return;
        }

        if (!/[a-z]/.test(password)) {
            setError("At least one lowercase letter (a-z) is required.");
            return;
        }

        // All conditions passed
        setError("");

    };

    const handleGooglebtn = async () => {
        await authClient.signIn.social({
            provider: "google"
        })
    }

    return (
        <div className="min-h-screen bg-red-50 flex items-center justify-center px-4 py-10">

            <div className="w-full max-w-md bg-red-50 rounded-2xl p-6 sm:p-8 shadow-2xl">

                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Create Your Account
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Join PizzaHub and enjoy delicious pizzas
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* Profile Image Upload */}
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

                        <p className="text-xs text-gray-400 mt-3">
                            Upload your profile photo (Optional)
                        </p>

                    </div>

                    {/* Full Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Full Name
                        </label>

                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />

                            <input
                                type="text"
                                name="name"
                                placeholder="Enter your full name"
                                required
                                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email Address
                        </label>

                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                required
                                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
                            />
                        </div>
                    </div>

                    {/* Role*/}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Select Your Role
                        </label>

                        <div className="relative">
                            <BadgeCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                            <select
                                name="role"
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
                                required
                            >
                                <option value="customer">Customer</option>
                                <option value="vendor">Vendor</option>
                            </select>
                        </div>
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Password
                        </label>

                        <div className="relative">
                            <LockKeyhole
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                size={20}
                            />

                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    setError("");
                                }}
                                required
                                className="w-full pl-12 pr-12 py-3 border border-gray-300 rounded-xl outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-red-600"
                            >
                                {showPassword ? (
                                    <EyeOff size={20} />
                                ) : (
                                    <Eye size={20} />
                                )}
                            </button>
                        </div>

                        {error && (
                            <p className="text-red-600 text-sm mt-2">
                                {error}
                            </p>
                        )}
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-xl transition duration-300"
                    >
                        Create Account
                    </button>

                </form>

                {/* Divider */}
                <div className="flex items-center gap-4 my-6">
                    <div className="flex-1 h-px bg-gray-200" />
                    <span className="text-sm text-gray-400">OR</span>
                    <div className="flex-1 h-px bg-gray-200" />
                </div>

                {/* Google */}
                <button
                    type="button"
                    onClick={handleGooglebtn}
                    className="flex items-center justify-center gap-3 w-full border border-gray-300 hover:bg-gray-50 py-3 rounded-xl font-medium text-gray-700 transition"
                >
                    <FcGoogle size={24} />    Continue with Google
                </button>

                {/* Sign In */}
                <p className="text-center text-sm text-gray-600 mt-7">
                    Already have an account?{" "}
                    <Link
                        href="/login"
                        className="text-red-600 font-semibold hover:underline"
                    >
                        Sign In
                    </Link>
                </p>

            </div>
        </div>
    );
}




// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import {
//     User,
//     Mail,
//     LockKeyhole,
//     Eye,
//     EyeOff,
//     BadgeCheck,
//     Camera,
//     X,
// } from "lucide-react";
// import { FcGoogle } from "react-icons/fc";
// import { authClient } from "@/lib/auth-client";
// import { useRouter } from "next/navigation";
// import toast from "react-hot-toast";
// import Image from "next/image";

// export default function SignupPage() {
//     const [password, setPassword] = useState("");
//     const [error, setError] = useState("");
//     const [showPassword, setShowPassword] = useState(false);
//     const [role, setRole] = useState("customer");

//     // Profile Image States
//     const [image, setImage] = useState<File | null>(null);
//     const [preview, setPreview] = useState("");
//     const [loading, setLoading] = useState(false);

//     const router = useRouter();

//     // Select Profile Image
//     const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//         const file = e.target.files?.[0];

//         if (!file) return;

//         if (!file.type.startsWith("image/")) {
//             toast.error("Please select a valid image");
//             return;
//         }

//         if (file.size > 5 * 1024 * 1024) {
//             toast.error("Image size must be less than 5MB");
//             return;
//         }

//         setImage(file);
//         setPreview(URL.createObjectURL(file));
//     };

//     // Remove Selected Image
//     const removeImage = () => {
//         if (preview) {
//             URL.revokeObjectURL(preview);
//         }

//         setImage(null);
//         setPreview("");
//     };

//     // Upload Image to ImgBB
//     const uploadImage = async (): Promise<string> => {
//         if (!image) return "";

//         const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;

//         if (!apiKey) {
//             throw new Error("ImgBB API key is missing");
//         }

//         const formData = new FormData();
//         formData.append("image", image);

//         const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`,
//             {
//                 method: "POST",
//                 body: formData,
//             }
//         );

//         const result = await response.json();

//         if (!response.ok || !result.success) {
//             throw new Error(
//                 result.error?.message || "Image upload failed"
//             );
//         }

//         return result.data.url;
//     };

//     // Signup Handler
//     const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//         e.preventDefault();

//         // Password Validation
//         if (password.length < 6) {
//             setError("Password must be at least 6 characters long.");
//             return;
//         }

//         if (!/[A-Z]/.test(password)) {
//             setError("At least one uppercase letter (A-Z) is required.");
//             return;
//         }

//         if (!/[a-z]/.test(password)) {
//             setError("At least one lowercase letter (a-z) is required.");
//             return;
//         }

//         setError("");
//         setLoading(true);

//         try {
//             const formData = new FormData(e.currentTarget);

//             // Upload profile image first
//             let imageUrl = "";

//             if (image) {
//                 imageUrl = await uploadImage();
//             }

//             // Create User Account
//             const { data, error } = await authClient.signUp.email({
//                 name: formData.get("name") as string,
//                 email: formData.get("email") as string,
//                 password,
//                 role,
//                 image: imageUrl || undefined,
//                 callbackURL: "/",
//             });

//             if (error) {
//                 toast.error(error.message || "Something went wrong!");
//                 return;
//             }

//             if (data) {
//                 toast.success("Account created successfully!");
//                 router.push("/");
//             }
//         } catch (err) {
//             console.error(err);
//             toast.error(
//                 err instanceof Error
//                     ? err.message
//                     : "Something went wrong!"
//             );
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="min-h-screen bg-red-50 flex items-center justify-center px-4 py-10">

//             <div className="w-full max-w-md bg-white rounded-2xl p-6 sm:p-8 shadow-2xl">

//                 {/* Header */}
//                 <div className="text-center mb-7">
//                     <h1 className="text-3xl font-bold text-gray-900">
//                         Create Your Account
//                     </h1>

//                     <p className="text-gray-500 mt-2">
//                         Join PizzaHub and enjoy delicious pizzas
//                     </p>
//                 </div>

//                 <form onSubmit={handleSubmit} className="space-y-4">

//                     {/* Profile Image Upload */}
//                     <div className="flex flex-col items-center mb-6">

//                         <label className="block text-sm font-semibold text-gray-700 mb-3">
//                             Profile Picture
//                         </label>

//                         <div className="relative">

//                             <div className="w-28 h-28 rounded-full border-4 border-red-100 bg-red-50 flex items-center justify-center overflow-hidden">

//                                 {preview ? (
//                                     <Image
//                                         src={preview}
//                                         alt="Profile Preview"
//                                         className="w-full h-full object-cover"
//                                     />
//                                 ) : (
//                                     <User
//                                         size={48}
//                                         className="text-red-300"
//                                     />
//                                 )}

//                             </div>

//                             <label
//                                 htmlFor="profileImage"
//                                 className="absolute bottom-0 right-0 w-9 h-9 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center cursor-pointer shadow-lg transition"
//                             >
//                                 <Camera size={18} />
//                             </label>

//                             {preview && (
//                                 <button
//                                     type="button"
//                                     onClick={removeImage}
//                                     className="absolute -top-1 -right-1 w-7 h-7 bg-gray-800 text-white rounded-full flex items-center justify-center hover:bg-red-600"
//                                 >
//                                     <X size={15} />
//                                 </button>
//                             )}

//                         </div>

//                         <input
//                             id="profileImage"
//                             type="file"
//                             accept="image/*"
//                             onChange={handleImageChange}
//                             className="hidden"
//                         />

//                         <p className="text-xs text-gray-400 mt-3">
//                             Upload your profile photo (Optional)
//                         </p>

//                     </div>

//                     {/* Full Name */}
//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-2">
//                             Full Name
//                         </label>

//                         <div className="relative">
//                             <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />

//                             <input
//                                 type="text"
//                                 name="name"
//                                 placeholder="Enter your full name"
//                                 required
//                                 className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
//                             />
//                         </div>
//                     </div>

//                     {/* Email */}
//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-2">
//                             Email Address
//                         </label>

//                         <div className="relative">
//                             <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />

//                             <input
//                                 type="email"
//                                 name="email"
//                                 placeholder="Enter your email"
//                                 required
//                                 className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
//                             />
//                         </div>
//                     </div>

//                     {/* Role */}
//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-2">
//                             Select Your Role
//                         </label>

//                         <div className="relative">
//                             <BadgeCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />

//                             <select
//                                 name="role"
//                                 value={role}
//                                 onChange={(e) => setRole(e.target.value)}
//                                 className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
//                                 required
//                             >
//                                 <option value="customer">Customer</option>
//                                 <option value="vendor">Vendor</option>
//                             </select>
//                         </div>
//                     </div>

//                     {/* Password */}
//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-2">
//                             Password
//                         </label>

//                         <div className="relative">
//                             <LockKeyhole
//                                 className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
//                                 size={20}
//                             />

//                             <input
//                                 type={showPassword ? "text" : "password"}
//                                 name="password"
//                                 placeholder="Enter your password"
//                                 value={password}
//                                 onChange={(e) => {
//                                     setPassword(e.target.value);
//                                     setError("");
//                                 }}
//                                 required
//                                 className="w-full pl-12 pr-12 py-3 border border-gray-300 rounded-xl outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
//                             />

//                             <button
//                                 type="button"
//                                 onClick={() => setShowPassword(!showPassword)}
//                                 className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-red-600"
//                             >
//                                 {showPassword ? (
//                                     <EyeOff size={20} />
//                                 ) : (
//                                     <Eye size={20} />
//                                 )}
//                             </button>
//                         </div>

//                         {error && (
//                             <p className="text-red-600 text-sm mt-2">
//                                 {error}
//                             </p>
//                         )}
//                     </div>

//                     {/* Submit */}
//                     <button
//                         type="submit"
//                         disabled={loading}
//                         className="w-full bg-red-600 hover:bg-red-700 disabled:bg-red-400 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition duration-300"
//                     >
//                         {loading
//                             ? "Creating Account..."
//                             : "Create Account"}
//                     </button>

//                 </form>

//                 {/* Divider */}
//                 <div className="flex items-center gap-4 my-6">
//                     <div className="flex-1 h-px bg-gray-200" />
//                     <span className="text-sm text-gray-400">OR</span>
//                     <div className="flex-1 h-px bg-gray-200" />
//                 </div>

//                 {/* Google */}
//                 <button
//                     type="button"
//                     className="flex items-center justify-center gap-3 w-full border border-gray-300 hover:bg-gray-50 py-3 rounded-xl font-medium text-gray-700 transition"
//                 >
//                     <FcGoogle size={24} />
//                     Continue with Google
//                 </button>

//                 {/* Sign In */}
//                 <p className="text-center text-sm text-gray-600 mt-7">
//                     Already have an account?{" "}
//                     <Link
//                         href="/login"
//                         className="text-red-600 font-semibold hover:underline"
//                     >
//                         Sign In
//                     </Link>
//                 </p>

//             </div>
//         </div>
//     );
// }

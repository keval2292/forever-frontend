import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, User, Package, Pencil } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// ✅ Zod schema for form validation
const profileSchema = z.object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().email("Invalid email address"),
    mobile: z.string().regex(/^[\d\-\+\(\)\s]{7,}$/, "Invalid mobile number"),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

// ✅ Mock API calls (replace with real ones)
const fetchUserProfile = async () => {
    await new Promise((r) => setTimeout(r, 800));
    return {
        firstName: "John",
        lastName: "Doe",
        email: "john.doe@example.com",
        mobile: "+1 (555) 123-4567",
        avatar: "https://i.pravatar.cc/150?u=john",
    };
};

const fetchUserOrders = async () => {
    await new Promise((r) => setTimeout(r, 600));
    return [
        { id: "ORD-1001", date: "2023-10-05", total: "$129.99", status: "delivered" },
        { id: "ORD-1002", date: "2023-09-28", total: "$89.50", status: "shipped" },
        { id: "ORD-1003", date: "2023-09-15", total: "$45.00", status: "processing" },
        { id: "ORD-1004", date: "2023-08-30", total: "$200.00", status: "cancelled" },
    ];
};

const updateProfile = async (data: ProfileFormValues) => {
    await new Promise((r) => setTimeout(r, 1000));
    console.log("Profile updated:", data);
};

const ProfilePage: React.FC = () => {
    const queryClient = useQueryClient();
    const [isEditing, setIsEditing] = React.useState(false);

    // ✅ Fetch data using React Query
    const { data: profile, isLoading: profileLoading } = useQuery({
        queryKey: ["profile"],
        queryFn: fetchUserProfile,
    });

    const { data: orders, isLoading: ordersLoading } = useQuery({
        queryKey: ["orders"],
        queryFn: fetchUserOrders,
    });

    const mutation = useMutation({
        mutationFn: updateProfile,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["profile"] });
            setIsEditing(false);
        },
    });

    // ✅ Form setup
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<ProfileFormValues>({
        resolver: zodResolver(profileSchema),
        defaultValues: profile,
    });

    React.useEffect(() => {
        if (profile) reset(profile);
    }, [profile, reset]);

    const onSubmit = (data: ProfileFormValues) => mutation.mutate(data);

    // ✅ Status badge styles
    const getStatusVariant = (status: string) => {
        switch (status) {
            case "delivered":
                return "bg-green-100 text-green-700 border-green-200";
            case "shipped":
                return "bg-yellow-100 text-yellow-700 border-yellow-200";
            case "processing":
                return "bg-blue-100 text-blue-700 border-blue-200";
            case "cancelled":
                return "bg-red-100 text-red-700 border-red-200";
            default:
                return "bg-gray-100 text-gray-700 border-gray-200";
        }
    };

    return (
        <div className="container mx-auto px-4 py-10">
            {/* Header */}
            <header className="mb-4">
                <h3 className="flex items-center text-2xl font-semibold">
                    <span className="text-gray-400 font-normal">Your&nbsp;</span>
                    <span className="text-black font-bold">PROFILE</span>
                    <span className="flex-1 ml-2 border-t border-black"></span>
                </h3>
            </header>

            {/* Edit Button Below Title */}
            {!isEditing && (
                <div className="mb-6 flex justify-end">
                    <Button
                        onClick={() => setIsEditing(true)}
                        disabled={profileLoading}
                        className="h-10 w-10 rounded-full flex items-center justify-center bg-black hover:bg-gray-800 transition"
                    >
                        <Pencil className="h-5 w-5 text-white" />
                    </Button>
                </div>

            )}

            {/* Profile Section */}
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="p-2 md:p-4"
            >
                <div className="flex flex-col gap-6 md:flex-row md:items-start">
                    {/* Avatar */}
                    <div className="flex flex-col items-center gap-3">
                        <Avatar className="h-28 w-28 ring-2 ring-gray-200 md:h-32 md:w-32">
                            <AvatarImage src={profile?.avatar} alt={`${profile?.firstName} ${profile?.lastName}`} />
                            <AvatarFallback>
                                <User className="h-12 w-12 text-gray-500" />
                            </AvatarFallback>
                        </Avatar>

                        {isEditing && (
                            <Input
                                type="file"
                                accept="image/*"
                                className="text-sm cursor-pointer"
                            />
                        )}
                    </div>

                    {/* Profile Details / Form */}
                    <div className="flex-grow">
                        {!isEditing ? (
                            // 📌 Show profile info creatively when NOT editing
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                <div>
                                    <p className="text-gray-500 text-sm">First Name</p>
                                    <p className="text-xl font-bold">{profile?.firstName}</p>
                                </div>
                                <div>
                                    <p className="text-gray-500 text-sm">Last Name</p>
                                    <p className="text-xl font-bold">{profile?.lastName}</p>
                                </div>
                                <div>
                                    <p className="text-gray-500 text-sm">Email</p>
                                    <p className="text-xl font-bold">{profile?.email}</p>
                                </div>
                                <div>
                                    <p className="text-gray-500 text-sm">Mobile</p>
                                    <p className="text-xl font-bold">{profile?.mobile}</p>
                                </div>
                            </div>
                        ) : (
                            // 📌 Show input fields when editing
                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">First Name</label>
                                        <Input
                                            {...register("firstName")}
                                            placeholder="Enter first name"
                                            disabled={profileLoading || isSubmitting}
                                            className={errors.firstName ? "border-red-300 focus-visible:ring-red-500" : ""}
                                        />
                                        {errors.firstName && <p className="text-xs text-red-500">{errors.firstName.message}</p>}
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Last Name</label>
                                        <Input
                                            {...register("lastName")}
                                            placeholder="Enter last name"
                                            disabled={profileLoading || isSubmitting}
                                            className={errors.lastName ? "border-red-300 focus-visible:ring-red-500" : ""}
                                        />
                                        {errors.lastName && <p className="text-xs text-red-500">{errors.lastName.message}</p>}
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Email</label>
                                        <Input
                                            type="email"
                                            {...register("email")}
                                            placeholder="you@example.com"
                                            disabled={profileLoading || isSubmitting}
                                            className={errors.email ? "border-red-300 focus-visible:ring-red-500" : ""}
                                        />
                                        {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Mobile</label>
                                        <Input
                                            {...register("mobile")}
                                            placeholder="+1 (555) 123-4567"
                                            disabled={profileLoading || isSubmitting}
                                            className={errors.mobile ? "border-red-300 focus-visible:ring-red-500" : ""}
                                        />
                                        {errors.mobile && <p className="text-xs text-red-500">{errors.mobile.message}</p>}
                                    </div>
                                </div>

                                {/* Save & Cancel Buttons */}
                                <div className="flex flex-col sm:flex-row gap-3 mt-4">
                                    <Button
                                        type="submit"
                                        disabled={isSubmitting || profileLoading}
                                        className="w-full sm:w-auto bg-black hover:bg-gray-800 transition flex items-center gap-2"
                                    >
                                        {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Save Changes"}
                                    </Button>

                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => {
                                            reset(profile);
                                            setIsEditing(false);
                                        }}
                                        className="w-full sm:w-auto border-gray-300 text-gray-700 hover:bg-gray-100 transition"
                                    >
                                        Cancel
                                    </Button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </motion.div>

            {/* Orders Section */}
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="mt-10"
            >
                <header className="mb-8">
                    <h3 className="flex items-center text-2xl font-semibold">
                        <span className="text-gray-400 font-normal">Your&nbsp;</span>
                        <span className="text-black font-bold">ORDERS</span>
                        <span className="flex-1 ml-2 border-t border-black"></span>
                    </h3>
                </header>

                {ordersLoading ? (
                    <div className="flex flex-col items-center py-10 text-gray-500">
                        <Loader2 className="h-8 w-8 animate-spin" />
                        <span className="mt-2 text-sm">Loading orders...</span>
                    </div>
                ) : orders && orders.length > 0 ? (
                    <motion.div
                        initial="hidden"
                        animate="show"
                        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
                        className="space-y-4"
                    >
                        <AnimatePresence>
                            {orders.map((order) => (
                                <motion.div
                                    key={order.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.3 }}
                                    className="flex flex-col sm:flex-row justify-between gap-4 border-b pb-4 last:border-b-0"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="rounded-full bg-gray-100 p-2">
                                            <Package className="h-5 w-5 text-gray-600" />
                                        </div>
                                        <div>
                                            <p className="font-medium">{order.id}</p>
                                            <p className="text-sm text-gray-500">Ordered on {order.date}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <p className="font-semibold">{order.total}</p>
                                        <span className={`px-3 py-1 rounded-full text-xs border ${getStatusVariant(order.status)}`}>
                                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                        </span>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                ) : (
                    <p className="py-8 text-center text-gray-500">No orders found.</p>
                )}
            </motion.div>
        </div>
    );
};

export default ProfilePage;

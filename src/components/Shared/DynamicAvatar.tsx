import React from "react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface DynamicAvatarProps {
    name?: string;
    role?: string;
    imageUrl?: string | null;
    className?: string;
    size?: "sm" | "md" | "lg";
}

const DynamicAvatar: React.FC<DynamicAvatarProps> = ({
    name,
    role,
    imageUrl,
    className,
    size = "md",
}) => {
    const getInitials = (userName?: string) => {
        if (!userName) return "";
        const parts = userName.split(" ");
        if (parts.length >= 2) {
            return (parts[0][0] + parts[1][0]).toUpperCase();
        }
        return userName.slice(0, 2).toUpperCase();
    };

    const getRoleAbbreviation = (userRole?: string) => {
        if (!userRole) return "U";
        switch (userRole.toUpperCase()) {
            case "SUPER_ADMIN":
                return "SA";
            case "ADMIN":
                return "A";
            case "SHELTER_ADMIN":
                return "SA";
            case "MANAGER":
                return "M";
            case "VETERINARIAN":
                return "V";
            case "DRIVER":
                return "D";
            default:
                return userRole[0].toUpperCase();
        }
    };

    const initials = name ? getInitials(name) : getRoleAbbreviation(role);

    const sizeClasses = {
        sm: "size-8 text-xs",
        md: "size-12 text-sm",
        lg: "size-16 text-lg",
    };

    return (
        <Avatar className={cn(sizeClasses[size], "border border-white/20 shadow-sm", className)}>
            {imageUrl && <AvatarImage src={imageUrl} alt={name || "User Avatar"} className="object-cover" />}
            <AvatarFallback className={cn(
                "font-bold text-white uppercase antialiased",
                role?.toUpperCase() === "SUPER_ADMIN" ? "bg-gradient-to-br from-purple-600 to-indigo-700" :
                    role?.toUpperCase() === "ADMIN" ? "bg-gradient-to-br from-indigo-500 to-blue-600" :
                        role?.toUpperCase() === "DRIVER" ? "bg-gradient-to-br from-emerald-500 to-teal-600" :
                            role?.toUpperCase() === "VETERINARIAN" ? "bg-gradient-to-br from-amber-500 to-orange-600" :
                                "bg-gradient-to-br from-blue-500 to-cyan-600"
            )}>
                {initials}
            </AvatarFallback>
        </Avatar>
    );
};

export default DynamicAvatar;

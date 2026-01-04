import Skeleton from "./skliton";

export const ProfileInformationSkeleton = () => {
  return (
    <section className="bg-white rounded-lg border border-[#CED4DA] p-4 sm:p-6 mb-6">
      <Skeleton className="h-5 w-48 mb-6" />

      {/* Image Skeleton */}
      <div className="flex items-center gap-4 mb-6">
        <Skeleton className="w-24 h-24 rounded-lg" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-8 w-32" />
          <Skeleton className="h-3 w-48" />
        </div>
      </div>

      {/* Form Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>

      <Skeleton className="h-10 w-full mb-4" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>

      <Skeleton className="h-24 w-full mb-6" />

      {/* Buttons */}
      <div className="flex gap-3 pt-4 border-t">
        <Skeleton className="h-9 w-24" />
        <Skeleton className="h-9 w-32" />
      </div>
    </section>
  );
};

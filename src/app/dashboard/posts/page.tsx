import { AllPostsSection } from "@/app/dashboard/posts/sections/AllPostsSection";

export default function DashboardAllPostsPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6">
        <h1 className="font-d text-2xl font-bold tracking-tight text-tx sm:text-3xl">
          All Posts
        </h1>
        <p className="mt-1 text-sm text-mut">
          View and moderate all community posts.
        </p>
      </div>
      <AllPostsSection />
    </div>
  );
}

import { MyPostsSection } from "@/app/dashboard/my-posts/sections/MyPostsSection";

export default function DashboardMyPostsPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6">
        <h1 className="font-d text-2xl font-bold tracking-tight text-tx sm:text-3xl">
          My Posts
        </h1>
        <p className="mt-1 text-sm text-mut">
          Write, edit, and track the status of your articles.
        </p>
      </div>
      <MyPostsSection />
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { MoreVertical, Pencil, Trash2 } from "lucide-react";
import { PostFormModal } from "@/app/dashboard/my-posts/sections/components/PostFormModal";
import { useDeletePost } from "@/hooks/queries/usePosts";
import { useSession } from "@/lib/auth-client";
import type { PostItem } from "@/types/post.types";

interface PostOwnerEditButtonProps {
  post: PostItem;
}

export function PostOwnerEditButton({ post }: PostOwnerEditButtonProps) {
  const router = useRouter();
  const { data: session } = useSession();
  const deleteMutation = useDeletePost();

  const [menuOpen, setMenuOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
        setConfirmDelete(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  const isOwner = Boolean(
    session?.user?.id && session.user.id === post.authorId,
  );

  if (!isOwner) return null;

  const handleDelete = async () => {
    await deleteMutation.mutateAsync(post.id);
    setMenuOpen(false);
    router.push("/");
  };

  return (
    <>
      <div ref={menuRef} className="relative">
        <button
          type="button"
          onClick={() => {
            setMenuOpen((prev) => !prev);
            setConfirmDelete(false);
          }}
          aria-label="Post actions"
          className="grid h-8 w-8 place-items-center text-mut transition-colors hover:text-cy cursor-pointer"
        >
          <MoreVertical size={15} />
        </button>

        {menuOpen ? (
          <div className="absolute right-0 z-30 mt-2 w-44 overflow-hidden rounded-2xl border border-white/10 bg-[#06101a] p-1.5 shadow-2xl">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setEditOpen(true);
              }}
              className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-medium text-tx transition-colors hover:bg-white/6 hover:text-cy cursor-pointer"
            >
              <Pencil size={13} />
              <span>Edit</span>
            </button>

            {confirmDelete ? (
              <div className="mt-1 flex items-center gap-1 px-1.5 pb-1">
                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={deleteMutation.isPending}
                  className="flex-1 rounded-lg bg-red-500/90 px-2.5 py-1.5 text-[11px] font-medium text-white hover:bg-red-500 cursor-pointer"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="rounded-lg border border-white/10 px-2 py-1.5 text-[11px] text-mut hover:text-tx cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-medium text-red-400 transition-colors hover:bg-red-500/10 cursor-pointer"
              >
                <Trash2 size={13} />
                <span>Delete</span>
              </button>
            )}
          </div>
        ) : null}
      </div>

      <PostFormModal
        open={editOpen}
        post={post}
        onClose={() => {
          setEditOpen(false);
          router.refresh();
        }}
      />
    </>
  );
}

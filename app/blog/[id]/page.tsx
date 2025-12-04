"use client";

import { blogPosts } from "../../data/blogs";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { id } = await params;
  const post = blogPosts.find((p) => p.id === parseInt(id));

  if (!post) {
    return (
      <div className="max-w-4xl mx-auto py-20 px-6 text-center">
        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-4">
          Blog Post Not Found
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mb-8">
          Sorry, the post you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          href="/blog"
          className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
        >
          ← Back to Blog
        </Link>
      </div>
    );
  }

  const relatedPosts = blogPosts
    .filter((p) => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto py-12 px-4 md:px-6"
    >
      {/* Hero Image */}
      <div className="relative h-96 w-full rounded-2xl overflow-hidden mb-8">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover"
        />
      </div>

      {/* Meta Info */}
      <div className="flex flex-wrap items-center gap-4 mb-8">
        <span className="bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-300 px-3 py-1 rounded-full text-sm font-semibold">
          {post.category}
        </span>
        <span className="text-slate-600 dark:text-slate-400">{post.date}</span>
        <span className="text-slate-600 dark:text-slate-400">•</span>
        <span className="text-slate-600 dark:text-slate-400">
          {post.readTime}
        </span>
        <span className="text-slate-600 dark:text-slate-400">•</span>
        <span className="text-slate-600 dark:text-slate-400">
          By {post.author}
        </span>
      </div>

      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-slate-100 mb-8">
        {post.title}
      </h1>

      {/* Content */}
      <div className="prose dark:prose-invert max-w-none mb-12">
        <div className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
          {post.content}
        </div>
      </div>

      {/* Share & Navigation */}
      <div className="border-t border-b border-slate-200 dark:border-slate-700 py-8 mb-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-slate-600 dark:text-slate-400 font-semibold mb-3">
              Share this post:
            </p>
            <div className="flex gap-3">
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition">
                Facebook
              </button>
              <button className="bg-blue-400 hover:bg-blue-500 text-white px-4 py-2 rounded-lg transition">
                Twitter
              </button>
              <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition">
                Copy Link
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-8">
            Related Posts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPosts.map((relatedPost) => (
              <Link
                key={relatedPost.id}
                href={`/blog/${relatedPost.id}`}
              >
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg hover:shadow-2xl transition-all overflow-hidden cursor-pointer">
                  <div className="relative h-40 w-full">
                    <Image
                      src={relatedPost.image}
                      alt={relatedPost.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-slate-800 dark:text-slate-100 line-clamp-2 hover:text-indigo-600">
                      {relatedPost.title}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                      {relatedPost.date}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Back Button */}
      <Link
        href="/blog"
        className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline inline-flex items-center gap-2"
      >
        ← Back to Blog
      </Link>
    </motion.div>
  );
}
'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight, BookOpen, Clock, User } from 'lucide-react';
import { MOCK_BLOGS } from '@/data/mockData';

export const BlogSection: React.FC = () => {
  const featuredBlog = MOCK_BLOGS[0];
  const sideBlogs = MOCK_BLOGS.slice(1);

  return (
    <section id="blog" className="py-24 bg-[#FAF8F5] text-[#1A2621] relative border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-[0.3em] text-[#966B2F] font-bold">
            Stories From The Canopy
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0F291E] tracking-tight">
            Blog & Travel Tips
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 font-light">
            Insights on regenerative architecture, botanical wellness therapies, and hidden rainforest adventures.
          </p>
        </div>

        {/* Blog Layout (Featured on left + 2-3 side items on right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Main Featured Article (Left) */}
          <div className="lg:col-span-7 bg-white rounded-3xl overflow-hidden shadow-xl border border-stone-200/80 flex flex-col justify-between group">
            <div className="relative h-72 sm:h-96 w-full overflow-hidden">
              <Image
                src={featuredBlog.image}
                alt={featuredBlog.title}
                fill
                className="object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute top-4 left-4 bg-[#0A1A12]/80 backdrop-blur-md text-[#D4AF37] px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider">
                {featuredBlog.category}
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-4 text-xs text-stone-400">
                <span>{featuredBlog.date}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {featuredBlog.readTime}
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F291E] group-hover:text-[#966B2F] transition leading-snug">
                {featuredBlog.title}
              </h3>

              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed line-clamp-3 font-light">
                {featuredBlog.excerpt}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                <div className="flex items-center gap-2.5">
                  <div className="relative w-8 h-8 rounded-full overflow-hidden">
                    <Image
                      src={featuredBlog.author.avatar}
                      alt={featuredBlog.author.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-stone-800 block">{featuredBlog.author.name}</span>
                    <span className="text-[10px] text-stone-500">{featuredBlog.author.role}</span>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#966B2F] group-hover:text-[#0F291E] transition">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>

          {/* Side Articles Column (Right) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            {sideBlogs.map((blog) => (
              <div
                key={blog.id}
                className="group bg-white rounded-2xl p-4 sm:p-5 shadow-md hover:shadow-xl border border-stone-200/80 transition duration-300 flex flex-col sm:flex-row gap-4 items-center"
              >
                <div className="relative h-36 sm:h-32 w-full sm:w-36 rounded-xl overflow-hidden flex-shrink-0">
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    className="object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="space-y-2 flex-grow">
                  <div className="flex items-center gap-2 text-[10px] uppercase font-bold text-[#966B2F]">
                    <span>{blog.category}</span>
                    <span className="text-stone-300">•</span>
                    <span className="text-stone-400 font-normal">{blog.readTime}</span>
                  </div>
                  <h4 className="font-serif text-sm sm:text-base font-bold text-[#0F291E] group-hover:text-[#966B2F] transition line-clamp-2">
                    {blog.title}
                  </h4>
                  <p className="text-[11px] text-stone-500 line-clamp-2">
                    {blog.excerpt}
                  </p>
                </div>
              </div>
            ))}

            {/* Newsletter Mini Card */}
            <div className="bg-[#122A1F] text-white p-6 rounded-2xl border border-[#C5A880]/30 space-y-2">
              <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
                <BookOpen className="w-4 h-4" />
                <span>Greenland Seasonal Digest</span>
              </div>
              <h5 className="font-serif text-base font-bold">Receive the quarterly printed gazette</h5>
              <p className="text-xs text-stone-300 font-light">
                Filled with botanical field notes, rainforest photography, and guest reflections.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

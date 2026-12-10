import React from 'react';
import Link from 'next/link';
import GinjaLogo from './GinjaLogo';
import GinjaText from './GinjaText';
import { MessageCircle } from 'lucide-react';
import { trackDownloadPageClick } from '../../lib/analytics';

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-color)] bg-[var(--surface-strong)] px-4 py-10 sm:px-6 sm:py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 sm:gap-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <div>
            <div className="flex items-center gap-2">
              <GinjaLogo size="sm" />
              <span className="text-base font-semibold">
                <GinjaText />
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              Clear your head. Plan your day. Feel lighter.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm font-medium text-[var(--text-secondary)]">
              <a
                href="https://instagram.com/ginja_app"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#ED8522]"
              >
                Instagram: @ginja_app
              </a>
              <a
                href="https://tiktok.com/@ginja.app"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#ED8522]"
              >
                TikTok: @ginja.app
              </a>
              <a
                href="https://x.com/ginja_app"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#ED8522]"
              >
                X: @ginja_app
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-sm font-medium text-[var(--text-secondary)]">
            <a href="#why-ginja" className="hover:text-[#ED8522]">Why Ginja</a>
            <a href="#features" className="hover:text-[#ED8522]">Features</a>
            <a href="#ginja-space" className="hover:text-[#ED8522]">Ginja Space</a>
            <Link href="/blog" className="hover:text-[#ED8522]">Blog</Link>
            <Link href="/download" onClick={() => trackDownloadPageClick('footer_nav')} className="hover:text-[#ED8522]">Download</Link>
            <Link
              href="/feedback"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#ED8522]/35 bg-[#FFF1E8] px-3 py-1 font-semibold text-[#A26335] transition-colors hover:border-[#ED8522] hover:text-[#C94B16] dark:bg-[#4A3325] dark:text-[#F1BE90]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Share feedback
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-[var(--border-color)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Ginja App. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/privacy" className="hover:text-[#ED8522]">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#ED8522]">Terms of Service</Link>
            <Link href="/support" className="hover:text-[#ED8522]">Support</Link>
            <Link href="/feedback" className="hover:text-[#ED8522]">Feedback</Link>
            <Link href="/about" className="hover:text-[#ED8522]">About</Link>
            <Link href="/blog" className="hover:text-[#ED8522]">Blog</Link>
            <Link href="/account-deletion" className="hover:text-[#ED8522]">Account Deletion</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

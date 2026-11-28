"use client";

import Link from "next/link";

import { useState } from "react";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="bg-background text-foreground">
      {/* Breadcrumb */}
      <div className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-3 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-brand">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">My Account</span>
        </div>
      </div>

      <section className="mx-auto max-w-md px-4 py-20">
        <div className="text-center">
          <h1 className="font-serif text-4xl font-semibold">Customer Login</h1>
          <p className="mt-2 text-sm text-muted-foreground">Sign in to your account or create a new one.</p>
        </div>

        <form
          className="mt-10 space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-semibold">Email Address</label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-foreground"
              placeholder="your@email.com"
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-semibold">Password</label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-foreground"
              placeholder="Enter your password"
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-muted-foreground">
              <input type="checkbox" className="border-border" />
              Remember me
            </label>
            <a href="#" className="text-brand hover:underline">Forgot password?</a>
          </div>

          <button className="w-full bg-foreground px-8 py-3 text-sm font-semibold uppercase tracking-wider text-background transition-colors hover:bg-brand">
            Sign In
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-muted-foreground">
          <span>Don't have an account? </span>
          <a href="#" className="text-brand hover:underline">Create one here</a>
        </div>
      </section>
    </div>
  );
}

export default LoginPage;

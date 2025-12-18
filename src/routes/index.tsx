import { Button } from "@/components/ui/button";
import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: App });

function App() {
  return (
    <div className="min-h-screen  from-white via-slate-50 to-slate-100">
      <main className="flex min-h-[calc(100vh-64px)] items-center justify-center px-6">
        <section className="max-w-4xl text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900">
            Background Remover
          </h1>

          <p className="mt-4 text-lg text-slate-700">
            Instantly remove backgrounds from photos using a fast, simple tool —
            upload an image, and get a clean transparent result ready for
            design, product shots, or social media.
          </p>

          <div className="mt-8 flex items-center justify-center gap-3">
            <Button asChild>
              <Link to="/projects" >
              Get Started
              </Link>
            </Button>
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              Learn More
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}

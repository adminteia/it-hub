import LoginForm from "@/components/LoginForm";

export const metadata = {
  title: "Log in",
  description:
    "Sign in with email on this device. Quiz results and roadmaps stay free without an account.",
};

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md">
      <h1 className="font-heading text-3xl font-bold">Log in</h1>
      <p className="mt-2 text-sm font-medium text-muted">
        Use your email to keep a simple profile on this device and join the
        waitlist when it is available. Every path, quiz result, and roadmap is
        free without logging in.
      </p>
      <div className="mt-6">
        <LoginForm />
      </div>
    </div>
  );
}

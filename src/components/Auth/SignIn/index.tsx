import Link from "next/link";
import SocialAuthButtons from "../SocialAuthButtons";

const SignIn = () => (
  <section className="pb-17.5 pt-17.5 lg:pb-22.5 xl:pb-27.5">
    <div className="mx-auto max-w-[570px] px-4 sm:px-8 xl:px-0">
      <div className="rounded-3xl bg-white/[0.05] p-8 sm:p-14">
        <h1 className="mb-8 text-center text-heading-4 font-bold text-white">
          Sign in to your account
        </h1>
        <SocialAuthButtons />
        <p className="mt-8 text-center font-medium text-white">
          Don&apos;t have an account?{" "}
          <Link href="/auth/signup" className="text-purple">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  </section>
);

export default SignIn;

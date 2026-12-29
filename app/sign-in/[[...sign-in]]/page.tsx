import { SignIn } from "@clerk/nextjs";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components

export default function SignInPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-paper">
      <SignIn />
    </main>
  );
}

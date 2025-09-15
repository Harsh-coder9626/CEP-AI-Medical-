import { SignUp } from '@clerk/nextjs'

export default function Page() {
  return (<div className='flex  items-center justify-center min-h-screen'><SignUp forceRedirectUrl={process.env.NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL} /></div>);
}
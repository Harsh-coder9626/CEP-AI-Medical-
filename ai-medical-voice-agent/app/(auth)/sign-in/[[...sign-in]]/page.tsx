import { SignIn } from '@clerk/nextjs'

export default function Page() {
  return (<div className='flex  items-center justify-center min-h-screen'><SignIn forceRedirectUrl={process.env.NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL} /></div>)
}
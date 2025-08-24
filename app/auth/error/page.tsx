import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default async function AuthErrorPage({
  searchParams,
}: {
  searchParams: Promise<{ error: string }>
}) {
  const params = await searchParams

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-secondary/5 p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
            <h1 className="text-3xl font-bold text-primary mb-2">Luxe Beauty</h1>
          </Link>
          <Badge className="bg-destructive/10 text-destructive border-destructive/20">Authentication Error</Badge>
        </div>

        <Card className="shadow-2xl border-0 bg-card/95 backdrop-blur-sm">
          <CardHeader className="text-center pb-6">
            <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-destructive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <CardTitle className="text-2xl font-bold text-destructive">Something went wrong</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <div className="p-4 rounded-lg bg-destructive/5 border border-destructive/20">
              {params?.error ? (
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium">Error:</span> {params.error}
                </p>
              ) : (
                <p className="text-sm text-muted-foreground">
                  An unexpected error occurred during authentication. Please try again.
                </p>
              )}
            </div>

            <div className="space-y-3">
              <p className="text-sm font-medium">What you can do:</p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Try signing in again</li>
                <li>• Check your email and password</li>
                <li>• Contact support if the problem persists</li>
              </ul>
            </div>

            <div className="pt-4 space-y-3">
              <Link href="/auth/login">
                <Button className="w-full bg-primary hover:bg-primary/90">Try Again</Button>
              </Link>
              <Link href="/">
                <Button variant="outline" className="w-full bg-transparent">
                  Back to Home
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

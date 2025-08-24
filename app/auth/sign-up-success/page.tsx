import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function SignUpSuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-secondary/5 p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
            <h1 className="text-3xl font-bold text-primary mb-2">Luxe Beauty</h1>
          </Link>
          <Badge className="bg-secondary text-secondary-foreground">Welcome to Our Community</Badge>
        </div>

        <Card className="shadow-2xl border-0 bg-card/95 backdrop-blur-sm">
          <CardHeader className="text-center pb-6">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <CardTitle className="text-2xl font-bold text-primary">Account Created Successfully!</CardTitle>
            <CardDescription className="text-muted-foreground">
              Welcome to Luxe Beauty! Please check your email to verify your account.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
              <p className="text-sm text-muted-foreground">
                We've sent a verification email to your inbox. Please click the link in the email to activate your
                account and start booking your beauty appointments.
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-medium">What's next?</p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>✓ Check your email for verification link</li>
                <li>✓ Complete your profile setup</li>
                <li>✓ Browse our premium services</li>
                <li>✓ Book your first appointment</li>
              </ul>
            </div>

            <div className="pt-4 space-y-3">
              <Link href="/auth/login">
                <Button className="w-full bg-primary hover:bg-primary/90">Go to Sign In</Button>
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

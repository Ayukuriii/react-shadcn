import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import suwenengLogoBrown from '@/assets/images/suweneng-logo-brown.png'
import { useNavigate } from 'react-router-dom'

export function LoginPage() {
  const navigate = useNavigate()
  const handleLogin = () => {
    navigate('/backoffice/dashboard')
  }
  return (
    <Card className="w-full max-w-sm">
      <img
        src={suwenengLogoBrown}
        alt="Logo"
        className="w-full h-20 object-contain"
      />
      <CardHeader>
        <CardTitle>Login to your account</CardTitle>
        <CardDescription>
          Please log in with registered account.
        </CardDescription>
        <CardAction>
          <Button variant="link">Sign Up</Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <form>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
              </div>
              <Input id="password" type="password" required />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button
          type="submit"
          className={'w-full bg-stone-600 hover:bg-stone-400'}
          onClick={handleLogin}
        >
          Login
        </Button>
      </CardFooter>
    </Card>
  )
}

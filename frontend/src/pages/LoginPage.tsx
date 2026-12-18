import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import AuthLayout from "@/components/common/AuthLayout";
import { toast } from "sonner";
import { Eye, EyeOff } from "lucide-react";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await login(form);
      toast.success("Welcome back.");
      navigate("/dashboard");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Login failed. Check your email and password.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      panelTitle="Pick up where you left off."
      panelPoints={[
        { title: "Your wallet", body: "Check your balance, top up and see every payment in one list." },
        { title: "Your orders", body: "Follow each order from the seller to the driver to your door." },
        { title: "Your store", body: "Sellers can process incoming orders and read sales reports." },
      ]}
      heading="Log in"
      subheading="Use the email and password you registered with."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="budi@example.com"
            value={form.email}
            onChange={handleChange}
            required
            autoComplete="email"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
              className="pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <Button type="submit" disabled={isLoading} size="lg" className="w-full">
          {isLoading ? "Logging in..." : "Log in"}
        </Button>
      </form>

      <p className="mt-6 text-sm text-muted-foreground">
        New to Seapedia?{" "}
        <Link to="/register" className="font-semibold text-brand-600 underline underline-offset-4 hover:text-brand-700">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
};

export default LoginPage;

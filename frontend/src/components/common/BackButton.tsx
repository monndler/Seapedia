import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface BackButtonProps {
  fallback?: string;
  label?: string;
  className?: string;
}

const BackButton = ({ fallback = "/", label = "Back", className }: BackButtonProps) => {
  const navigate = useNavigate();

  const goBack = () => {
    const hasHistory = (window.history.state?.idx ?? 0) > 0;
    if (hasHistory) navigate(-1);
    else navigate(fallback);
  };

  return (
    <Button
      type="button"
      variant="ghost"
      onClick={goBack}
      className={cn("-ml-3 mb-4 h-8 gap-1.5 px-3 text-muted-foreground hover:text-foreground", className)}
    >
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      {label}
    </Button>
  );
};

export default BackButton;
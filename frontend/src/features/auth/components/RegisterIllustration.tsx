interface AuthIllustrationProps {
  className?: string;
}

export function AuthIllustration({
  className = "",
}: AuthIllustrationProps) {
  return (
    <div className={`h-full w-full overflow-hidden ${className}`}>
      <img
        src="/images/auth/RegisterIllustration.png"
        alt="OnYourDoor grocery delivery illustration"
        className="h-full w-full object-cover object-center"
      />
    </div>
  );
}
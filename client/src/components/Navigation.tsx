import { useAuth } from "@/hooks/useAuth";

export default function Navigation() {
  const { isAuthenticated, user } = useAuth();

  const handleSignIn = () => {
    window.location.href = "/api/login";
  };

  const handleSignOut = () => {
    window.location.href = "/api/logout";
  };

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50 backdrop-blur-md bg-card/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-primary">
                <i className="fas fa-home mr-2" />PropFlow
              </h1>
            </div>
            <div className="hidden md:block ml-10">
              <div className="flex items-baseline space-x-4">
                <a href="#home" className="text-primary hover:text-accent px-3 py-2 rounded-md text-sm font-medium" data-testid="link-home">
                  Home
                </a>
                <a href="#properties" className="text-muted-foreground hover:text-foreground px-3 py-2 rounded-md text-sm font-medium" data-testid="link-properties">
                  Properties
                </a>
                {isAuthenticated && (
                  <a href="/dashboard" className="text-muted-foreground hover:text-foreground px-3 py-2 rounded-md text-sm font-medium" data-testid="link-dashboard">
                    Dashboard
                  </a>
                )}
                <a href="#about" className="text-muted-foreground hover:text-foreground px-3 py-2 rounded-md text-sm font-medium" data-testid="link-about">
                  About
                </a>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                {(user as any)?.profileImageUrl && (
                  <img 
                    src={(user as any).profileImageUrl} 
                    alt="Profile" 
                    className="w-8 h-8 rounded-full object-cover"
                    data-testid="img-user-avatar"
                  />
                )}
                <span className="text-sm text-foreground hidden sm:block" data-testid="text-user-name">
                  {(user as any)?.firstName || 'Agent'}
                </span>
                <button 
                  onClick={handleSignOut}
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/80 px-4 py-2 rounded-lg text-sm font-medium"
                  data-testid="button-sign-out"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <>
                <button 
                  onClick={handleSignIn}
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/80 px-4 py-2 rounded-lg text-sm font-medium"
                  data-testid="button-sign-in"
                >
                  Sign In
                </button>
                <button 
                  onClick={handleSignIn}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-lg text-sm font-medium"
                  data-testid="button-get-started"
                >
                  Get Started
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

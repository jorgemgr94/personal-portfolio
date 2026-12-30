import ThemeToggler from '@/components/ThemeToggler';
import { navigationItems } from './constants';

function DesktopNavigation() {
  return (
    <>
      {/* Left side */}
      <nav className="hidden md:flex items-center space-x-8">
        {navigationItems.map((item) => (
          <a
            key={item.name}
            href={item.section}
            className="group relative flex items-center space-x-1 text-sm font-medium transition-colors hover:text-primary cursor-pointer py-2"
          >
            <span className="relative">
              {item.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
            </span>
          </a>
        ))}
      </nav>

      {/* Right side */}
      <div className="hidden md:flex items-center space-x-4">
        <ThemeToggler />
      </div>
    </>
  );
}

export default DesktopNavigation;

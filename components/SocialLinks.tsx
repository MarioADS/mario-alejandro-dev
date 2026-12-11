import { socialLinks } from "@/content/profile";
import { EmailLink } from "./EmailLink";
import { GitHubIcon, LinkedInIcon } from "./icons";

const icons = { GitHub: GitHubIcon, LinkedIn: LinkedInIcon };

const itemClass =
  "flex size-11 cursor-pointer items-center justify-center rounded-md text-muted transition-[color,transform] duration-200 ease-out hover:-translate-y-0.5 hover:text-accent";

export function SocialLinks() {
  return (
    <ul className="flex items-center" aria-label="Redes sociales y contacto">
      {socialLinks.map(({ name, href }) => {
        const Icon = icons[name];
        return (
          <li key={name}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              title={name}
              className={itemClass}
            >
              <span className="sr-only">{name} (se abre en una pestaña nueva)</span>
              <Icon className="size-5" />
            </a>
          </li>
        );
      })}
      <li>
        <EmailLink className={itemClass} />
      </li>
    </ul>
  );
}

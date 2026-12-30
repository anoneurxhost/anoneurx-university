import { Link, useParams } from "react-router-dom";
import BreadcrumbTrail from "@/components/site/BreadcrumbTrail";
import Page, { Section, quietLink } from "@/components/site/Page";
import { MODULE_SUPPORT, type ModuleContactChannel, type ModuleSupportConfig } from "@/config/moduleSupport";

/**
 * One layout for the contact and support pages. The route passes a config key;
 * the page's title and description for search engines are in RouteSEO.
 */
const ModuleSupportPage = ({ configKey }: { configKey?: string }) => {
  const params = useParams();
  const config: ModuleSupportConfig | undefined = MODULE_SUPPORT[configKey ?? params.moduleKey ?? ""];
  if (!config) return null;

  const channels: ModuleContactChannel[] = [
    { label: "Email", value: config.email, href: `mailto:${config.email}` },
    { label: "Response time", value: config.responseTime },
    ...config.channels,
    ...(config.escalation ? [{ label: "Escalation", value: config.escalation }] : []),
  ];

  return (
    <Page className="space-y-16 pt-10">
      <header className="space-y-6">
        <BreadcrumbTrail items={[{ name: config.breadcrumb[config.breadcrumb.length - 1].name }]} />
        <h1 className="max-w-[20ch] text-balance text-5xl tracking-tight sm:text-6xl">{config.title}</h1>
        <p className="max-w-[56ch] text-xl leading-relaxed">{config.intro}</p>
        <a href={`mailto:${config.email}`} className="inline-block break-all text-2xl font-semibold text-primary underline-offset-8 hover:underline sm:text-3xl">{config.email}</a>
      </header>

      <Section title="What we help with">
        <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {config.topics.map(({ title, body }) => (
            <div key={title} className="space-y-1.5">
              <dt className="text-xl font-semibold text-white">{title}</dt>
              <dd className="leading-relaxed">{body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="How to reach us">
        <dl className="divide-y divide-[#dddce6]/15">
          {channels.map(({ label, value, href, note }) => (
            <div key={label} className="grid gap-1 py-4 first:pt-0 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6">
              <dt className="text-[#bcb9cb]">{label}</dt>
              <dd className="break-words text-lg">
                {href ? <a href={href} className={quietLink}>{value}</a> : value}
                {note && <span className="block text-base text-[#bcb9cb]">{note}</span>}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          {config.links.map(({ label, to }) => <Link key={to} to={to} className={quietLink}>{label}</Link>)}
        </div>
      </Section>
    </Page>
  );
};

export default ModuleSupportPage;

import { Divider } from '@astryxdesign/core/Divider'
import { HStack } from '@astryxdesign/core/HStack'
import { Icon } from '@astryxdesign/core/Icon'
import { Link } from '@astryxdesign/core/Link'
import { StatusDot } from '@astryxdesign/core/StatusDot'
import { Text } from '@astryxdesign/core/Text'
import { VStack } from '@astryxdesign/core/VStack'
import { CONTACT_LINKS } from '../../data/sections'
import { BrandIconForUrl } from '../../components/icons/BrandIcons'

const FOOTER_NAV_LINKS = [
  ['#systems', 'Systems'],
  ['#workbench', 'Architecture'],
  ['#automations', 'Automations'],
  ['#stack', 'Stack'],
  ['#background', 'Background'],
  ['#contact', 'Contact'],
]

export default function SiteFooter() {
  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="monograph-container">
        <div className="footer-grid">
          <VStack gap={2} className="footer-identity">
            <Text size="lg" weight="medium" color="primary" className="editorial-heading">
              Maithresh Vaddi
            </Text>
            <Text size="sm" color="secondary">
              AI, Generative AI, Agentic AI &amp; Backend Engineer. Local-first RAG, MCP tool
              servers, and deterministic backend systems. Hyderabad first, then Visakhapatnam,
              Vijayawada, Bengaluru and South India — on-site, hybrid, or remote.
            </Text>
            <HStack gap={1.5} align="center">
              <StatusDot variant="accent" label="Availability" />
              <Text type="code" size="xsm" color="accent">
                Open to Full-time &amp; Internships
              </Text>
            </HStack>
          </VStack>

          <nav className="footer-col" aria-label="Footer section navigation">
            <Text type="code" size="xsm" color="secondary" className="footer-col-label">
              SECTIONS
            </Text>
            <ul className="footer-link-list">
              {FOOTER_NAV_LINKS.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} color="secondary" size="sm">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <VStack gap={2} className="footer-col">
            <Text type="code" size="xsm" color="secondary" className="footer-col-label">
              PROFILES &amp; CONTACT
            </Text>
            <ul className="footer-link-list">
              {CONTACT_LINKS.map(([href, label]) => {
                const isMail = href.startsWith('mailto:')
                const brandIcon = isMail ? null : BrandIconForUrl(href, 13)
                return (
                  <li key={label}>
                    <Link
                      href={href}
                      aria-label={isMail ? undefined : `${label} (opens in new tab)`}
                      color={isMail ? 'accent' : 'secondary'}
                      size="sm"
                      target={isMail ? undefined : '_blank'}
                      rel={isMail ? undefined : 'noopener noreferrer'}
                    >
                      <span className="contact-link-inner">
                        {brandIcon}
                        <span>{label}</span>
                        {!isMail && <Icon icon="externalLink" size="xsm" />}
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </VStack>
        </div>

        <Divider variant="subtle" />

        <HStack justify="between" align="center" wrap="wrap" gap={2} className="footer-colophon">
          <Text size="xsm" color="secondary">
            © 2026 Maithresh Vaddi · Systems Monograph · Built with React &amp; Astryx
          </Text>
          <Link href="#top" color="accent" type="code" size="sm">
            <span className="contact-link-inner">
              <span>Back to top</span>
              <Icon icon="arrowUp" size="sm" />
            </span>
          </Link>
        </HStack>
      </div>
    </footer>
  )
}

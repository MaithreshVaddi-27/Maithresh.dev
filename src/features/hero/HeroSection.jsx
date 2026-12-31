import { Heading } from '@astryxdesign/core/Heading'
import { Text } from '@astryxdesign/core/Text'
import { Button } from '@astryxdesign/core/Button'
import { HStack } from '@astryxdesign/core/HStack'
import { VStack } from '@astryxdesign/core/VStack'
import { Icon } from '@astryxdesign/core/Icon'
import { StatusDot } from '@astryxdesign/core/StatusDot'
import { Layers, GitBranch } from 'lucide-react'
import portraitUrl from '../../../assets/illustrations/halftone-portrait.svg?url'

const LEDGER = [
  ['5', 'Core AI systems'],
  ['13', 'Automation workflows'],
  ['8.0', 'B.Tech CSE · KMIT 2027'],
]

export default function HeroSection() {
  return (
    <section id="top" className="hero-section" aria-labelledby="hero-title">
      <div className="monograph-container">
        <div className="hero-grid">
          <div className="hero-arrive">
            <Heading level={1} id="hero-title" className="hero-headline">
              Local-first AI systems that <em>verify before they answer.</em>
            </Heading>

            <div className="hero-location-line">
              <span className="hero-author-name">Maithresh Vaddi</span>
              <span className="hero-meta-dot" aria-hidden="true">·</span>
              <span>AI / Generative AI / Agentic AI &amp; Backend Engineer</span>
              <span className="hero-meta-dot" aria-hidden="true">·</span>
              <span>Hyderabad, India</span>
            </div>

            <div className="hero-mobile-badge">
              <HStack gap={1.5} align="center">
                <StatusDot variant="accent" label="Availability" />
                <span className="nav-status-label">Open to Full-time &amp; Internships</span>
              </HStack>
            </div>

            <p className="hero-copy">
              Final-year B.Tech CSE student at KMIT Hyderabad. I build local-first RAG pipelines,
              Model Context Protocol (MCP) tool servers, and deterministic backend services where
              code owns the rules and model claims stay traceable.
            </p>

            <div className="hero-cta-row">
              <HStack gap={2} wrap="wrap">
                <Button
                  label="Inspect Systems"
                  variant="primary"
                  size="md"
                  icon={<Icon icon={Layers} size="sm" />}
                  href="#systems"
                />
                <Button
                  label="Architecture Workbench"
                  variant="secondary"
                  size="md"
                  icon={<Icon icon={GitBranch} size="sm" />}
                  href="#workbench"
                />
              </HStack>
            </div>

            <dl className="hero-ledger dl-reset" aria-label="Verified engineering summary">
              {LEDGER.map(([value, label], idx) => (
                <div
                  className="ledger-cell"
                  key={label}
                  style={{ '--cell-delay': `${120 + idx * 65}ms` }}
                >
                  <dt className="ledger-val tabular-metric">{value}</dt>
                  <dd className="ledger-label">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <aside className="specimen-card hero-arrive--delayed" aria-label="Engineer profile specification">
            <div className="specimen-head">
              <span>SPEC // MV-2027</span>
              <HStack gap={1.5} align="center">
                <StatusDot variant="accent" label="Active" />
                <span>HYD · 2027</span>
              </HStack>
            </div>

            <div className="specimen-portrait">
              <img
                src={portraitUrl}
                alt="Halftone portrait of Maithresh Vaddi"
                width="800"
                height="768"
                fetchPriority="high"
                decoding="async"
              />
            </div>

            <VStack gap={2} padding={3}>
              <HStack justify="between" gap={2} wrap="wrap">
                <span className="specimen-k">FOCUS</span>
                <span className="specimen-v">RAG Reliability · Agentic AI · Backend</span>
              </HStack>
              <HStack justify="between" gap={2} wrap="wrap">
                <span className="specimen-k">CORE STACK</span>
                <span className="specimen-v">LangGraph · CrewAI · FastAPI · Qdrant</span>
              </HStack>
              <HStack justify="between" gap={2} wrap="wrap">
                <span className="specimen-k">INFERENCE</span>
                <span className="specimen-v">ONNX · Ollama · llama.cpp · MLX</span>
              </HStack>
              <HStack justify="between" gap={2} wrap="wrap">
                <span className="specimen-k">PRINCIPLE</span>
                <Text size="xsm" color="accent" weight="medium">
                  Traceable outputs, stated limits
                </Text>
              </HStack>
            </VStack>
          </aside>
        </div>
      </div>
    </section>
  )
}

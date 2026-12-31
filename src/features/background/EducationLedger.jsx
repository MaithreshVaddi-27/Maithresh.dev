import { Heading } from '@astryxdesign/core/Heading'
import { Divider } from '@astryxdesign/core/Divider'
import { Text } from '@astryxdesign/core/Text'
import { Token } from '@astryxdesign/core/Token'
import { VStack } from '@astryxdesign/core/VStack'
import { CERTS, WORKSHOPS } from '../../data/sections'

export default function EducationLedger() {
  return (
    <section id="background" className="mono-section" aria-labelledby="background-title">
      <div className="monograph-container">
        <div className="section-header-row">
          <Heading level={2} id="background-title" className="section-title">
            Education &amp; Applied Training
          </Heading>
          <span className="section-index-meta">
            KMIT 2023–2027 · {CERTS.length} training programs · {WORKSHOPS.length} workshops
          </span>
        </div>

        <article className="ledger-entry ledger-entry--spaced">
          <div className="edu-header">
            <div className="edu-main">
              <Heading level={3} className="editorial-heading">
                Keshav Memorial Institute of Technology (KMIT)
              </Heading>
              <p className="edu-degree">
                B.Tech, Computer Science and Engineering — <strong>CGPA 8.0/10</strong>
              </p>
              <VStack gap={1} className="edu-courses">
                <Text size="xsm" color="secondary">
                  <strong>AI, IR &amp; Data:</strong> Artificial Intelligence · Machine Learning ·
                  Data Mining · Information Retrieval Systems · Data Visualization
                </Text>
                <Text size="xsm" color="secondary">
                  <strong>Core CS &amp; Systems:</strong> Data Structures &amp; Algorithms
                  (Python, C++, Java) · JavaScript · Operating Systems · DBMS · Automata &amp;
                  Compiler Design · Computer Networks
                </Text>
                <Text size="xsm" color="secondary">
                  <strong>Security &amp; Cloud:</strong> Middleware Technologies · Cloud
                  Computing (AWS) · Cyber Security &amp; Lab
                </Text>
              </VStack>
            </div>
            <span className="edu-term-meta tabular-metric">Hyderabad, India · 2023–2027</span>
          </div>
        </article>

        <div className="workflows-divider">
          <Divider variant="subtle" />
        </div>

        <Heading level={3} className="editorial-heading">
          Certifications &amp; Training
        </Heading>
        <div className={CERTS.length === 1 ? 'ledger-stack' : 'editorial-ledger-grid editorial-ledger-grid--tight editorial-ledger-grid--certs'}>
          {CERTS.map((cert) => (
            <article className="ledger-entry" key={cert.title}>
              <div>
                <Heading level={4} className="editorial-heading">
                  {cert.title}
                </Heading>
                <p className="ledger-body-copy">{cert.body}</p>
              </div>
              <div className="chip-row chip-row--flush">
                {cert.stack.map((tech) => (
                  <Token key={tech} label={tech} size="sm" />
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="workflows-divider">
          <Divider variant="subtle" />
        </div>

        <Heading level={3} className="editorial-heading">
          Workshops
        </Heading>
        <div className="editorial-ledger-grid editorial-ledger-grid--tight editorial-ledger-grid--three">
          {WORKSHOPS.map((workshop) => (
            <article className="ledger-entry" key={workshop.title}>
              <div>
                <Heading level={4} className="editorial-heading">
                  {workshop.title}
                </Heading>
                <p className="ledger-body-copy">{workshop.body}</p>
              </div>
              <div className="chip-row chip-row--flush">
                {workshop.stack.map((tech) => (
                  <Token key={tech} label={tech} size="sm" />
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

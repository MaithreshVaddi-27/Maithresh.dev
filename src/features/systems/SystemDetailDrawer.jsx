import { Badge } from '@astryxdesign/core/Badge'
import { Button } from '@astryxdesign/core/Button'
import { Divider } from '@astryxdesign/core/Divider'
import { Drawer } from '@astryxdesign/core/Drawer'
import { Heading } from '@astryxdesign/core/Heading'
import { HStack } from '@astryxdesign/core/HStack'
import { Icon } from '@astryxdesign/core/Icon'
import { IconButton } from '@astryxdesign/core/IconButton'
import { MetadataList, MetadataListItem } from '@astryxdesign/core/MetadataList'
import { Text } from '@astryxdesign/core/Text'
import { Token } from '@astryxdesign/core/Token'
import { VStack } from '@astryxdesign/core/VStack'

export default function SystemDetailDrawer({ isOpen, project, index, onClose }) {
  return (
    <Drawer
      isOpen={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
      label={project ? `${project.title} architecture details` : 'System details'}
      width={560}
      padding={5}
    >
      {project && (
        <VStack gap={4}>
          <VStack gap={2}>
            <HStack justify="between" align="center" wrap="wrap" gap={2}>
              <Text type="code" size="xsm" color="secondary">
                SYS-0{index + 1} · {project.tag}
              </Text>
              <HStack gap={2} align="center">
                <Badge variant="blue" label="DEEP DIVE" />
                <IconButton
                  label="Close architecture details"
                  variant="ghost"
                  size="sm"
                  icon={<Icon icon="close" size="sm" />}
                  onClick={onClose}
                />
              </HStack>
            </HStack>
            <Heading level={3} className="editorial-heading">
              {project.title}
            </Heading>
          </VStack>

          <MetadataList columns={3} label={{ position: 'top' }} className="system-metrics dl-reset">
            {project.metrics.map(([val, label]) => (
              <MetadataListItem key={val + label} className="metric-box" label={val}>
                {label}
              </MetadataListItem>
            ))}
          </MetadataList>

          <div className="system-drawer-prose">
            <p>{project.desc}</p>
            <p>{project.highlight}</p>
          </div>

          {project.caveat && (
            <div className="system-drawer-caveat">
              <strong>Known limits &amp; scope:</strong> {project.caveat}
            </div>
          )}

          <Divider variant="subtle" />

          <VStack gap={2}>
            <Text type="code" size="xsm" color="secondary">
              IMPLEMENTATION STACK
            </Text>
            <div className="chip-row chip-row--flush">
              {project.stack.map((item, i) => (
                <Token key={item} label={item} size="sm" color={i < 2 ? 'blue' : 'default'} />
              ))}
            </div>
          </VStack>

          <HStack gap={2} wrap="wrap">
            <Button
              label="Open Source Repository"
              aria-label={`${project.title} source repository on GitHub (opens in new tab)`}
              variant="primary"
              size="sm"
              endContent={<Icon icon="externalLink" size="sm" />}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
            />
          </HStack>
        </VStack>
      )}
    </Drawer>
  )
}

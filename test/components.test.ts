import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRawSnippet, type Component } from 'svelte';
import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';
import {
  Accordion,
  Alert,
  AspectRatio,
  Avatar,
  AvatarGroup,
  Badge,
  Breadcrumb,
  Button,
  Card,
  Chip,
  Col,
  Container,
  Debug,
  DevMqHelper,
  DevNote,
  DevToolbar,
  Divider,
  Hstack,
  Icon,
  IconButton,
  ListGroup,
  Navbar,
  Row,
  Spacer,
  Table,
  ThemeSwitcher,
  Vstack
} from '../src/lib/index.js';
import { extractExportedComponentNames } from '../src/lib/vite/scan.js';

const textSnippet = (text: string) =>
  createRawSnippet(() => ({
    render: () => `<span>${text}</span>`
  }));

function renderAny(component: unknown, props: Record<string, unknown> = {}) {
  return render(component as Component<Record<string, unknown>>, { props });
}

describe('library components SSR & ARIA contracts', () => {
  it('renders action components cleanly with expected semantics', () => {
    const btn = renderAny(Button, { children: textSnippet('Save'), color: 'brand' });
    expect(btn.body).toContain('<button');
    expect(btn.body).toContain('type="button"');
    expect(btn.body).toContain('button-brand');

    const iconBtn = renderAny(IconButton, { icon: 'close', label: 'Close dialog' });
    expect(iconBtn.body).toContain('aria-label="Close dialog"');

    const switcher = render(ThemeSwitcher, { props: {} });
    expect(switcher.body).toContain('theme-switcher');
  });

  it('renders data display components and honors ARIA rules', () => {
    const acc = render(Accordion, { props: { children: textSnippet('Item') } });
    expect(acc.body).toContain('accordion');

    const badge = render(Badge, { props: { children: textSnippet('New'), color: 'info' } });
    expect(badge.body).toContain('badge-info');

    const card = renderAny(Card, { children: textSnippet('Body'), elevation: 2 });
    expect(card.body).toContain('card-elevation-2');

    // Non-interactive disabled chip must use data-disabled, not aria-disabled
    const chip = render(Chip, { props: { children: textSnippet('Tag'), disabled: true } });
    expect(chip.body).toContain('data-disabled=""');
    expect(chip.body).not.toContain('aria-disabled');

    const listGroup = render(ListGroup, { props: { children: textSnippet('Row') } });
    expect(listGroup.body).toContain('list-group');

    // ListGroup.Header as heading must NOT strip heading semantics with role="presentation"
    const headingHeader = render(ListGroup.Header, {
      props: { as: 'h3', children: textSnippet('Section') }
    });
    expect(headingHeader.body).toContain('<h3');
    expect(headingHeader.body).not.toContain('role="presentation"');

    // Table responsive wrapper respects aria-labelledby without overriding aria-label
    const table = render(Table, {
      props: { 'aria-labelledby': 'users-heading', children: textSnippet('Data') }
    });
    expect(table.body).toContain('role="region"');
    expect(table.body).toContain('aria-labelledby="users-heading"');
    expect(table.body).not.toContain('aria-label="Scrollable table"');
  });

  it('renders feedback, media, navigation, layout, and dev components without SSR errors', () => {
    const dangerAlert = render(Alert, {
      props: { color: 'danger', children: textSnippet('Error') }
    });
    expect(dangerAlert.body).toContain('role="alert"');

    const infoAlert = render(Alert, {
      props: { color: 'info', children: textSnippet('FYI') }
    });
    expect(infoAlert.body).toContain('role="status"');

    expect(render(AspectRatio, { props: { ratio: '16/9' } }).body).toContain('ratio');
    expect(render(Avatar, { props: { label: 'AR' } }).body).toContain('avatar');
    expect(render(AvatarGroup, { props: {} }).body).toContain('avatar-group');
    expect(render(Icon, { props: { name: 'close' } }).body).toContain('aria-hidden="true"');

    expect(render(Breadcrumb, { props: {} }).body).toContain('aria-label="Breadcrumb"');
    expect(render(Navbar, { props: {} }).body).toContain('aria-label="Main navigation"');

    expect(render(Container, { props: {} }).body).toContain('container');
    expect(render(Row, { props: {} }).body).toContain('row');
    expect(render(Col, { props: { span: 6 } }).body).toContain('col-6');
    expect(render(Hstack, { props: {} }).body).toContain('hstack');
    expect(render(Vstack, { props: {} }).body).toContain('vstack');
    expect(render(Divider, { props: { vertical: true } }).body).toContain(
      'aria-orientation="vertical"'
    );
    expect(render(Spacer, { props: {} }).body).toContain('aria-hidden="true"');

    expect(render(Debug, { props: { alwaysShow: true, data: { ok: true } } }).body).toContain(
      'dev-debug'
    );
    expect(render(DevMqHelper, { props: { alwaysShow: true } }).body).toContain('dev-mq-helper');
    expect(
      render(DevNote, { props: { alwaysShow: true, children: textSnippet('Note') } }).body
    ).toContain('dev-note');
    expect(render(DevToolbar, { props: { alwaysShow: true } }).body).toContain('dev-toolbar');
  });
});

describe('llms.txt documentation sync', () => {
  it('documents every component exported from src/lib/index.ts', () => {
    const indexSource = readFileSync(join(process.cwd(), 'src/lib/index.ts'), 'utf8');
    const llmsTxt = readFileSync(join(process.cwd(), 'llms.txt'), 'utf8');
    const exportedComponents = extractExportedComponentNames(indexSource);

    const missing = Array.from(exportedComponents).filter((name) => !llmsTxt.includes(name));
    expect(missing).toEqual([]);
  });
});

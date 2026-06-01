// Versions panel injected into the Content Manager Edit View right rail.
// Lists snapshots captured by the version-history lifecycle hook for the
// current entry, with a one-click Restore.
//
// Mirrors the three bullets on https://strapi.io/features/content-history:
//   - Browse content history
//   - Revert changes in one click
//   - Track changes across locales (each version is scoped to one locale)

import * as React from 'react';
import { useFetchClient } from '@strapi/strapi/admin';
import { useParams } from 'react-router-dom';
import {
  Box,
  Button,
  Flex,
  Loader,
  Typography,
  Divider,
} from '@strapi/design-system';

type Version = {
  id: number;
  entity_status: 'draft' | 'published';
  operation: 'create' | 'update' | 'publish' | 'unpublish' | 'delete';
  changed_by_email?: string | null;
  createdAt: string;
  promoted_to_published_at?: string | null;
  version_label?: string | null;
};

const OPERATION_LABEL: Record<Version['operation'], string> = {
  create: 'Created',
  update: 'Edited',
  publish: 'Published',
  unpublish: 'Unpublished',
  delete: 'Deleted',
};

function formatRelative(iso: string): string {
  const then = new Date(iso).getTime();
  const diff = Date.now() - then;
  const mins = Math.floor(diff / 60_000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(iso).toLocaleDateString();
}

export function VersionsPanel() {
  const { get, post } = useFetchClient();

  // Strapi v5 Content Manager URLs:
  //   /admin/content-manager/collection-types/:slug/:id
  //   /admin/content-manager/single-types/:slug
  // We read `slug` (= content type uid) and `id` (= documentId) straight
  // from react-router params. Avoids the unstable_useContentManagerContext
  // hook chain, which crashes for injected components in 5.46
  // ("runHookWaterfall is not a function").
  const params = useParams<{ slug?: string; id?: string }>();
  const model = params.slug;
  const documentId = params.id;
  const isCreate = documentId === 'create' || !documentId;

  // Locale from query string when present (URL pattern:
  // ?plugins[i18n][locale]=de-DE for localized entries).
  const locale = React.useMemo(() => {
    const sp = new URLSearchParams(window.location.search);
    return sp.get('plugins[i18n][locale]') ?? undefined;
  }, []);

  const [versions, setVersions] = React.useState<Version[] | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [restoring, setRestoring] = React.useState<number | null>(null);

  const load = React.useCallback(async () => {
    if (!documentId || !model || isCreate) {
      setVersions([]);
      return;
    }
    setError(null);
    try {
      const url = new URL('/api/content-version/list', window.location.origin);
      url.searchParams.set('entity_uid', model);
      url.searchParams.set('entity_document_id', String(documentId));
      if (locale) url.searchParams.set('entity_locale', locale);
      const { data } = await get(url.pathname + url.search);
      setVersions(data?.data ?? []);
    } catch (err) {
      setError((err as Error).message ?? 'Failed to load versions');
      setVersions([]);
    }
  }, [documentId, model, locale, get, isCreate]);

  React.useEffect(() => {
    load();
  }, [load]);

  const restore = async (id: number) => {
    if (!window.confirm('Restore this version? The current values will be overwritten.')) return;
    setRestoring(id);
    try {
      await post(`/api/content-version/${id}/restore`);
      // Force a page reload so the Edit View re-fetches and shows restored values.
      window.location.reload();
    } catch (err) {
      setError((err as Error).message ?? 'Restore failed');
      setRestoring(null);
    }
  };

  if (isCreate) return null;

  return (
    <Box padding={4} background="neutral0" hasRadius shadow="tableShadow">
      <Flex justifyContent="space-between" alignItems="center" marginBottom={3}>
        <Typography variant="sigma" textColor="neutral600">Version History</Typography>
        <Button onClick={load} variant="tertiary" size="S">Refresh</Button>
      </Flex>
      <Divider />
      {versions === null && (
        <Flex justifyContent="center" padding={4}><Loader>Loading versions…</Loader></Flex>
      )}
      {error && (
        <Box paddingTop={3}>
          <Typography variant="omega" textColor="danger600">{error}</Typography>
        </Box>
      )}
      {versions !== null && versions.length === 0 && !error && (
        <Box paddingTop={3}>
          <Typography variant="omega" textColor="neutral600">
            No version history yet. The next save will start tracking.
          </Typography>
        </Box>
      )}
      {versions !== null && versions.length > 0 && (
        <Box paddingTop={3}>
          {versions.map((v) => (
            <Box key={v.id} paddingTop={2} paddingBottom={2}>
              <Flex justifyContent="space-between" alignItems="flex-start" gap={2}>
                <Box flex="1">
                  <Flex gap={2} alignItems="center">
                    <Typography variant="omega" fontWeight="bold">{OPERATION_LABEL[v.operation]}</Typography>
                    <Typography variant="pi" textColor={v.entity_status === 'published' ? 'success700' : 'neutral600'}>
                      {v.entity_status}
                    </Typography>
                  </Flex>
                  <Typography variant="pi" textColor="neutral600" tag="div">
                    {formatRelative(v.createdAt)}{v.changed_by_email ? ` · ${v.changed_by_email}` : ''}
                  </Typography>
                  {v.promoted_to_published_at && (
                    <Typography variant="pi" textColor="success600" tag="div">
                      → became published {formatRelative(v.promoted_to_published_at)}
                    </Typography>
                  )}
                  {v.version_label && (
                    <Typography variant="pi" textColor="neutral500" tag="div">{v.version_label}</Typography>
                  )}
                </Box>
                <Button
                  onClick={() => restore(v.id)}
                  variant="secondary"
                  size="S"
                  disabled={restoring === v.id}
                  loading={restoring === v.id}
                >
                  Restore
                </Button>
              </Flex>
              <Divider />
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}

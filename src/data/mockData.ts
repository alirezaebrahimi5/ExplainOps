export type LogLevel = 'info' | 'warn' | 'error' | 'fatal';

export interface LogEntry {
  id: string;
  container_id: string;
  container_name: string;
  timestamp: string;
  log: string;
  level: LogLevel;
  request_id?: string;
  /** When set, ties log lines to an investigation for excerpts in Issue detail */
  relatedIssueId?: string;
}

export interface ContainerEvent {
  id: string;
  container: string;
  event: 'start' | 'stop' | 'restart' | 'die' | 'oom';
  exit_code?: number;
  timestamp: string;
}

export type ConfidenceLevel = 'high' | 'medium' | 'low';

export interface IssueHypothesis {
  title: string;
  likelihood: number;
  summary: string;
}

export interface IssueTimelineEvent {
  at: string;
  label: string;
  type: 'deploy' | 'threshold' | 'spike' | 'recovery';
}

export interface IssueBlastRadius {
  affectedServices: string;
  userImpact: string;
}

export interface IssuePlaybookStep {
  id: string;
  label: string;
}

export interface IssueDeepLinks {
  logsQuery?: string;
  graphFocusNode?: string;
  dataflowTraceId?: string;
}

export interface Issue {
  id: string;
  service: string;
  rootCause: string;
  impact: string;
  confidence: number;
  failureChain: string[];
  explanation: string[];
  detailedExplanation: string;
  evidence: string[];
  suggestedFix: string[];
  ruleMatched: string;
  status: 'critical' | 'warning';
  detectedAt?: string;
  detectedLabel?: string;
  confidenceLevel?: ConfidenceLevel;
  hypotheses?: IssueHypothesis[];
  timeline?: IssueTimelineEvent[];
  blastRadius?: IssueBlastRadius;
  playbookSteps?: IssuePlaybookStep[];
  deepLinks?: IssueDeepLinks;
  /** Log entry ids to show as excerpts in Issue detail */
  logExcerptIds?: string[];
}

/** Single source of truth for MVP demo coherence across tabs */
export const mvpContext = {
  primaryIssueId: 'ISSUE-001',
  lastSyncAt: '2026-04-03T12:07:42Z',
  lastSyncLabel: '12s ago',
  lastAnalyzedLabel: '2m ago',
  analysisWindowLabel: '2026-04-03T11:58:00Z–12:08:00Z UTC',
  collectorStatus: 'healthy' as const,
  logIngestRate: '12.4k events/min',
  traceSamplePercent: 18,
  droppedEvents: 42,
  slo: {
    errorRatePct: 4.2,
    errorRateDeltaPct: 12,
    p95Ms: 850,
    p99Ms: 1200,
    avgLatencyDeltaPct: 12,
    gatewayLatencyIncreasePct: 45,
    anomalousFlowsCritical: 2,
  },
  mttaMinutes: 3,
  mttrMinutes: 14,
  openIncidents: 3,
  containersScanned: 12,
  systemHealthLabel: 'Degraded' as const,
} as const;

export type IncidentState = 'firing' | 'acknowledged' | 'investigating' | 'mitigated';

export interface MockIncident {
  id: string;
  issueId: string;
  title: string;
  state: IncidentState;
  updatedAt: string;
}

export const mockIncidents: MockIncident[] = [
  {
    id: 'INC-1042',
    issueId: 'ISSUE-001',
    title: 'Auth dependency failure — postgres restart loop',
    state: 'investigating',
    updatedAt: '2026-04-03T12:06:00Z',
  },
  {
    id: 'INC-1041',
    issueId: 'ISSUE-002',
    title: 'payment-worker crash loop (missing STRIPE_KEY)',
    state: 'acknowledged',
    updatedAt: '2026-04-03T12:02:00Z',
  },
  {
    id: 'INC-1040',
    issueId: 'ISSUE-003',
    title: 'search-api memory pressure (OOM risk)',
    state: 'firing',
    updatedAt: '2026-04-03T12:05:00Z',
  },
];

export const mockIssues: Issue[] = [
  {
    id: 'ISSUE-001',
    service: 'auth-service',
    rootCause: 'Database connection refused',
    impact: '42% of requests failing',
    confidence: 94,
    failureChain: ['api-gateway', 'auth-service', 'postgres-db'],
    explanation: [
      'Auth service cannot connect to DB.',
      'DB container restarted 3 times in the last 5 minutes.',
      'Error spike started immediately after 12:01 deploy.',
    ],
    detailedExplanation:
      'The `auth-service` relies on `postgres-db` to validate user credentials. At 11:59 UTC, the `postgres-db` container experienced a crash (exit code 255) and entered a restart loop. Because the database is unavailable, `auth-service` is throwing connection refused errors for all incoming authentication requests. This cascades up to the `api-gateway`, which is returning 500 Internal Server Error to clients, resulting in a 42% overall request failure rate across the platform.',
    evidence: [
      '"connection refused" (120 occurrences)',
      'restart count: 3',
      'latency increased by 300%',
    ],
    suggestedFix: [
      'Check DB container health and logs.',
      'Verify connection string in auth-service config.',
      'Increase connection pool size if DB is overwhelmed.',
    ],
    ruleMatched: 'Rule 1: Dependency Down',
    status: 'critical',
    detectedAt: '2026-04-03T12:01:30Z',
    detectedLabel: '6 mins ago',
    confidenceLevel: 'high',
    hypotheses: [
      {
        title: 'Postgres unavailable / restart loop',
        likelihood: 94,
        summary: 'DB die events and "connection refused" from auth correlate; gateway 5xx follow within seconds.',
      },
      {
        title: 'Auth pool misconfiguration',
        likelihood: 18,
        summary: 'Possible if DB is up but pool size too small—less likely given fatal DB startup logs.',
      },
      {
        title: 'Network partition between auth and DB',
        likelihood: 8,
        summary: 'No isolated network alerts; same host socket path—deprioritized.',
      },
    ],
    timeline: [
      { at: '11:58', label: 'auth-service deploy v1.4.2 completed', type: 'deploy' },
      { at: '11:59', label: 'postgres-db container exit 255', type: 'spike' },
      { at: '12:00', label: 'Gateway p95 latency crosses 800ms threshold', type: 'threshold' },
      { at: '12:01', label: 'Error rate exceeds 4% SLO', type: 'threshold' },
    ],
    blastRadius: {
      affectedServices: 'api-gateway, auth-service, postgres-db; checkout flows partially blocked',
      userImpact: '~42% of authenticated API calls fail; mobile and web login degraded',
    },
    playbookSteps: [
      { id: 'p1', label: 'Confirm postgres-db pod/container status and last exit reason' },
      { id: 'p2', label: 'Verify auth-service DATABASE_URL and pool max vs DB max_connections' },
      { id: 'p3', label: 'If stable, drain one gateway instance and validate error rate drop' },
    ],
    deepLinks: {
      logsQuery: 'connection refused',
      graphFocusNode: 'auth-service',
      dataflowTraceId: 'TRC-9041',
    },
    logExcerptIds: ['l1', 'l2', 'l3a'],
  },
  {
    id: 'ISSUE-002',
    service: 'payment-worker',
    rootCause: 'Missing environment variable: STRIPE_KEY',
    impact: 'Payment processing halted',
    confidence: 99,
    failureChain: ['payment-worker'],
    explanation: [
      'Container is repeatedly crashing immediately upon startup.',
      'Fatal error logged regarding missing configuration.',
    ],
    detailedExplanation:
      'During the last deployment at 12:01 UTC, the `payment-worker` container was updated. However, the required environment variable `STRIPE_KEY` was not provided in the deployment manifest. The application startup routine checks for this key and intentionally exits with a fatal error (exit code 1) if it is missing. Docker restart policy is attempting to bring the container back up, resulting in a rapid crash loop (>5 restarts in 2 minutes).',
    evidence: [
      'Restart count > 5 in 2 minutes',
      'Exit code 1',
      'Logs contain "missing env: STRIPE_KEY"',
    ],
    suggestedFix: [
      'Add STRIPE_KEY to the container environment variables.',
      'Check if the secrets manager is properly attached to the deployment.',
    ],
    ruleMatched: 'Rule 5: Config Error',
    status: 'critical',
    detectedAt: '2026-04-03T12:01:15Z',
    detectedLabel: '6 mins ago',
    confidenceLevel: 'high',
    hypotheses: [
      { title: 'Missing STRIPE_KEY in manifest', likelihood: 99, summary: 'Fatal logs on every start; consistent exit 1.' },
    ],
    timeline: [
      { at: '12:01', label: 'payment-worker deploy rolled out', type: 'deploy' },
      { at: '12:01', label: 'Crash loop detected (>5 restarts / 2m)', type: 'spike' },
    ],
    blastRadius: {
      affectedServices: 'payment-worker',
      userImpact: 'No new charges processed; webhooks queued',
    },
    playbookSteps: [
      { id: 'pw1', label: 'Attach STRIPE_KEY from secrets store to deployment' },
      { id: 'pw2', label: 'Redeploy and verify worker stays running >5m' },
    ],
    deepLinks: {
      logsQuery: 'STRIPE_KEY',
      graphFocusNode: 'payment-worker',
      dataflowTraceId: 'TRC-9042',
    },
    logExcerptIds: ['l4', 'l4a'],
  },
  {
    id: 'ISSUE-003',
    service: 'search-api',
    rootCause: 'Container killed due to memory limits (OOM)',
    impact: 'Search queries timing out intermittently',
    confidence: 87,
    failureChain: ['search-api'],
    explanation: [
      'The container exceeded its allocated memory limit and was killed by Docker.',
      'Memory usage spiked to 2.1GB right before the crash.',
    ],
    detailedExplanation:
      'The `search-api` container is configured with a hard memory limit of 2GB. Over the last hour, memory consumption steadily increased, indicating a potential memory leak in the application code, likely related to caching large search result sets. At 12:05 UTC, memory usage hit 2.1GB, triggering the OOM killer (exit code 137). Docker automatically restarted it, but the underlying leak remains.',
    evidence: ['Exit code 137', 'Docker event: oom-kill detected', 'Memory usage spiked to 2.1GB before crash'],
    suggestedFix: [
      'Increase memory limit for the search-api container.',
      'Investigate memory leaks in the search-api application code.',
      'Optimize search queries to consume less memory.',
    ],
    ruleMatched: 'Rule 4: OOM (Out of Memory)',
    status: 'warning',
    detectedAt: '2026-04-03T12:05:10Z',
    detectedLabel: '2 mins ago',
    confidenceLevel: 'medium',
    hypotheses: [
      { title: 'OOM at 2GB cgroup limit', likelihood: 87, summary: 'Exit 137 and memory warn logs precede kill.' },
    ],
    timeline: [
      { at: '12:04', label: 'search-api memory >95%', type: 'threshold' },
      { at: '12:05', label: 'OOM kill (exit 137)', type: 'spike' },
    ],
    blastRadius: {
      affectedServices: 'search-api, elasticsearch (read load)',
      userImpact: 'Intermittent search timeouts; ~8% of search requests retried',
    },
    playbookSteps: [
      { id: 's1', label: 'Bump memory limit or scale replicas' },
      { id: 's2', label: 'Profile heap for unbounded cache growth' },
    ],
    deepLinks: {
      graphFocusNode: 'search-api',
      dataflowTraceId: 'TRC-9040',
    },
    logExcerptIds: ['l5', 'l5a'],
  },
];

export const mockLogs: LogEntry[] = [
  {
    id: 'l1',
    container_id: 'c1',
    container_name: 'api-gateway',
    timestamp: '2026-04-03T12:00:01Z',
    log: 'timeout connecting to auth-service',
    level: 'error',
    request_id: 'req-123',
    relatedIssueId: 'ISSUE-001',
  },
  {
    id: 'l2',
    container_id: 'c2',
    container_name: 'auth-service',
    timestamp: '2026-04-03T12:00:02Z',
    log: 'Dial failed: connection refused',
    level: 'error',
    request_id: 'req-123',
    relatedIssueId: 'ISSUE-001',
  },
  {
    id: 'l2a',
    container_id: 'c2',
    container_name: 'auth-service',
    timestamp: '2026-04-03T12:00:03Z',
    log: 'Dial failed: connection refused',
    level: 'error',
    request_id: 'req-124',
    relatedIssueId: 'ISSUE-001',
  },
  {
    id: 'l2b',
    container_id: 'c2',
    container_name: 'auth-service',
    timestamp: '2026-04-03T12:00:04Z',
    log: 'Dial failed: connection refused',
    level: 'error',
    request_id: 'req-125',
    relatedIssueId: 'ISSUE-001',
  },
  {
    id: 'l3',
    container_id: 'c3',
    container_name: 'postgres-db',
    timestamp: '2026-04-03T11:59:58Z',
    log: 'database system is starting up',
    level: 'info',
    relatedIssueId: 'ISSUE-001',
  },
  {
    id: 'l3a',
    container_id: 'c3',
    container_name: 'postgres-db',
    timestamp: '2026-04-03T11:59:59Z',
    log: 'FATAL: the database system is starting up',
    level: 'fatal',
    relatedIssueId: 'ISSUE-001',
  },
  {
    id: 'l4',
    container_id: 'c4',
    container_name: 'payment-worker',
    timestamp: '2026-04-03T12:01:00Z',
    log: 'missing env: STRIPE_KEY',
    level: 'fatal',
    relatedIssueId: 'ISSUE-002',
  },
  {
    id: 'l4a',
    container_id: 'c4',
    container_name: 'payment-worker',
    timestamp: '2026-04-03T12:01:05Z',
    log: 'missing env: STRIPE_KEY',
    level: 'fatal',
    relatedIssueId: 'ISSUE-002',
  },
  {
    id: 'l5',
    container_id: 'c5',
    container_name: 'search-api',
    timestamp: '2026-04-03T12:04:50Z',
    log: 'Building search index cache...',
    level: 'info',
    relatedIssueId: 'ISSUE-003',
  },
  {
    id: 'l5a',
    container_id: 'c5',
    container_name: 'search-api',
    timestamp: '2026-04-03T12:04:55Z',
    log: 'WARN: High memory usage detected (95%)',
    level: 'warn',
    relatedIssueId: 'ISSUE-003',
  },
];

export const mockEvents: ContainerEvent[] = [
  { id: 'e1', container: 'postgres-db', event: 'die', exit_code: 255, timestamp: '2026-04-03T11:59:50Z' },
  { id: 'e2', container: 'postgres-db', event: 'start', timestamp: '2026-04-03T11:59:55Z' },
  { id: 'e3', container: 'payment-worker', event: 'die', exit_code: 1, timestamp: '2026-04-03T12:01:01Z' },
  { id: 'e4', container: 'search-api', event: 'oom', timestamp: '2026-04-03T12:05:00Z' },
];

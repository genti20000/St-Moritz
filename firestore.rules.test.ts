/**
 * Payload-First Security TDD Test Suite for St Moritz Soho Firestore Rules.
 * Verifies Dirty Dozen adversarial cases against DRAFT_firestore.rules / firestore.rules.
 */
import fs from 'node:fs';
import path from 'node:path';

export const dirtyDozenCases = [
  {
    name: 'Shadow field injection on enquiry create',
    collection: 'enquiries',
    operation: 'create',
    payload: {
      enquiryType: 'Private Hire',
      fullName: 'Alex Reed',
      email: 'alex@example.com',
      status: 'New',
      marketingOptIn: false,
      isAdmin: true,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Status shortcutting on enquiry create',
    collection: 'enquiries',
    operation: 'create',
    payload: {
      enquiryType: 'Event Reservation',
      fullName: 'Alex Reed',
      email: 'alex@example.com',
      status: 'Confirmed',
      marketingOptIn: false,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Unauthenticated PII blanket read on enquiries',
    collection: 'enquiries',
    operation: 'list',
    auth: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Unpublished event list leak',
    collection: 'events',
    operation: 'list',
    auth: null,
    queryFilter: 'none',
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Unverified admin email spoofing',
    collection: 'events',
    operation: 'create',
    auth: { uid: 'spoof', email: 'genti28@gmail.com', email_verified: false },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Self-assigned admin escalation',
    collection: 'admins',
    operation: 'create',
    auth: { uid: 'attacker', email: 'attacker@example.com', email_verified: true },
    payload: { email: 'attacker@example.com', role: 'admin' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Timestamp forgery on enquiry create',
    collection: 'enquiries',
    operation: 'create',
    payload: { createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'ID poisoning exceeding 128 characters',
    collection: 'events',
    operation: 'create',
    docId: 'a'.repeat(140),
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Resource exhaustion 10KB message',
    collection: 'enquiries',
    operation: 'create',
    payload: { message: 'x'.repeat(10000) },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Unauthorized redirect mutation',
    collection: 'redirects',
    operation: 'create',
    auth: { uid: 'guest', email: 'guest@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Unbounded openingHours array (>7)',
    collection: 'venueSettings',
    operation: 'update',
    payload: { openingHours: new Array(10).fill({ day: 'Mon', hours: 'Closed' }) },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Analytics PII injection',
    collection: 'analyticsEvents',
    operation: 'create',
    payload: { eventType: 'directions_click', pagePath: '/', email: 'leak@example.com' },
    expected: 'PERMISSION_DENIED',
  },
];

export function verifyRulesFileExists() {
  const rulesPath = path.resolve(process.cwd(), 'firestore.rules');
  const content = fs.readFileSync(rulesPath, 'utf8');
  if (!content.includes("rules_version = '2';")) {
    throw new Error('Missing rules_version = 2');
  }
  if (!content.includes('allow read, write: if false;')) {
    throw new Error('Missing global default-deny catch-all');
  }
  return true;
}

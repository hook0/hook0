import { isFuture } from 'date-fns';

import type { UUID } from '@/http';
import { check as sensitiveActionsCheck } from './sensitive-actions.json';

export type TokenRestriction = {
  applicationId?: UUID | null;
  expiredAt?: Date | null;
  customDatalog?: string;
  /**
   * Refuses the actions through which a token could outlive its own restrictions (reading or
   * creating credentials, managing members), and the deletion of applications and organizations.
   */
  blockSensitiveActions: boolean;
};

/**
 * Whether a token can be given this expiry. Refuses past dates, and invalid ones: a year of more
 * than four digits typed in a date field gives a `Date` that `restrictionDatalog` throws on.
 */
export function isUsableExpiry(expiredAt: Date): boolean {
  return isFuture(expiredAt);
}

/** The Datalog statements of the block that restricts a token, none if nothing is restricted. */
export function restrictionDatalog(restriction: TokenRestriction): string[] {
  const { applicationId, expiredAt, customDatalog, blockSensitiveActions } = restriction;
  const statements: string[] = [];

  if (applicationId) {
    statements.push(`check if application_id(hex:${applicationId.replace(/-/g, '')});`);
  }

  if (expiredAt) {
    statements.push(`check if time($t), $t < ${expiredAt.toISOString()};`);
  }

  if (blockSensitiveActions) {
    statements.push(sensitiveActionsCheck);
  }

  const custom = customDatalog?.trim();
  if (custom) {
    statements.push(custom);
  }

  return statements;
}

export function hasRestriction(restriction: TokenRestriction): boolean {
  return restrictionDatalog(restriction).length > 0;
}

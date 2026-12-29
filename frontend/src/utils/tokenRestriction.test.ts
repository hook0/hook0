import { hasRestriction, isUsableExpiry, restrictionDatalog } from './tokenRestriction';
import { check as sensitiveActionsCheck } from './sensitive-actions.json';

const APPLICATION_ID = 'c82e6aa6-cc98-43e2-b3e2-e5023be51e63';

describe('restrictionDatalog', () => {
  it('blocks sensitive actions when asked to', () => {
    expect(restrictionDatalog({ blockSensitiveActions: true })).toEqual([sensitiveActionsCheck]);
  });

  it('adds nothing when no restriction is asked for', () => {
    expect(restrictionDatalog({ blockSensitiveActions: false })).toEqual([]);
    expect(
      restrictionDatalog({
        applicationId: null,
        expiredAt: null,
        customDatalog: '  \n ',
        blockSensitiveActions: false,
      })
    ).toEqual([]);
  });

  it('treats the empty option of the application list as no application', () => {
    expect(restrictionDatalog({ applicationId: '', blockSensitiveActions: false })).toEqual([]);
  });

  it('writes the application as the bytes the API compares it with', () => {
    expect(
      restrictionDatalog({ applicationId: APPLICATION_ID, blockSensitiveActions: false })
    ).toEqual(['check if application_id(hex:c82e6aa6cc9843e2b3e2e5023be51e63);']);
  });

  it('writes the expiry as a UTC date', () => {
    expect(
      restrictionDatalog({
        expiredAt: new Date('2027-01-18T20:33:26+01:00'),
        blockSensitiveActions: false,
      })
    ).toEqual(['check if time($t), $t < 2027-01-18T19:33:26.000Z;']);
  });

  it('combines every restriction, custom claims last', () => {
    expect(
      restrictionDatalog({
        applicationId: APPLICATION_ID,
        expiredAt: new Date('2027-01-18T19:33:26Z'),
        customDatalog: '\ncheck if action("event:list")\n',
        blockSensitiveActions: true,
      })
    ).toEqual([
      'check if application_id(hex:c82e6aa6cc9843e2b3e2e5023be51e63);',
      'check if time($t), $t < 2027-01-18T19:33:26.000Z;',
      sensitiveActionsCheck,
      'check if action("event:list")',
    ]);
  });
});

describe('isUsableExpiry', () => {
  it('accepts a date in the future', () => {
    expect(isUsableExpiry(new Date(Date.now() + 60_000))).toBe(true);
  });

  it('refuses a date in the past', () => {
    expect(isUsableExpiry(new Date(Date.now() - 60_000))).toBe(false);
  });

  it('refuses a year too long to be read as a date', () => {
    const unreadable = new Date('20277-01-18T20:33');

    expect(unreadable.getTime()).toBeNaN();
    expect(isUsableExpiry(unreadable)).toBe(false);
  });
});

describe('hasRestriction', () => {
  it('accepts blocking sensitive actions as the only restriction', () => {
    expect(hasRestriction({ blockSensitiveActions: true })).toBe(true);
  });

  it('refuses a token that would be as powerful as the original', () => {
    expect(hasRestriction({ blockSensitiveActions: false })).toBe(false);
  });
});

import { Biscuit, BlockBuilder, PublicKey, SignatureAlgorithm } from '@biscuit-auth/biscuit-wasm';
import { restrictionDatalog } from '@/utils/tokenRestriction';
import type { TokenRestriction } from '@/utils/tokenRestriction';

// Re-export from instance-config for backward compatibility
export { getInstanceConfig } from './instance-config';
export type { InstanceConfig } from './instance-config';

export function parseBiscuitFromBase64(biscuit_token: string, biscuitPublicKey: string): Biscuit {
  const public_key: PublicKey = PublicKey.fromString(biscuitPublicKey, SignatureAlgorithm.Ed25519);
  try {
    return Biscuit.fromBase64(biscuit_token, public_key);
  } catch (e) {
    throw new Error(
      'An error occurred while parsing the service token. Your biscuit may be invalid. If the error persists, please contact support.'
    );
  }
}

export type BiscuitBlockInfo = {
  index: number;
  source: string;
};

export function getBiscuitBlocks(biscuit: Biscuit): Array<BiscuitBlockInfo> {
  const count = biscuit.countBlocks();
  const blocks: Array<BiscuitBlockInfo> = [];
  for (let i = 0; i < count; i++) {
    blocks.push({ index: i, source: biscuit.getBlockSource(i) });
  }
  return blocks;
}

/** Derives a token restricted by one more block. The original token is left as it is. */
export function attenuateBiscuit(
  biscuit_token: string,
  restriction: TokenRestriction,
  biscuitPublicKey: string
): Biscuit {
  const biscuit = parseBiscuitFromBase64(biscuit_token, biscuitPublicKey);
  const builder = new BlockBuilder();
  for (const statement of restrictionDatalog(restriction)) {
    builder.addCode(statement);
  }
  return biscuit.appendBlock(builder);
}

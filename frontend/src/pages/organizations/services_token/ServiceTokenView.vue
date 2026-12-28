<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { Lock } from 'lucide-vue-next';

import { useServiceTokenDetail } from './useServiceTokenQueries';
import { useApplicationList } from '@/pages/organizations/applications/useApplicationQueries';
import { useInstanceConfig } from '@/composables/useInstanceConfig';
import { useClipboardCopy } from '@/composables/useClipboardCopy';
import { routes } from '@/routes';
import { attenuateBiscuit } from '@/utils/biscuit_auth';
import { trySyncCall } from '@/utils/result';
import { useRouteIds } from '@/composables/useRouteIds';

import ServiceTokenAiConfig from './ServiceTokenAiConfig.vue';
import ServiceTokenAttenuationForm from './ServiceTokenAttenuationForm.vue';
import SensitiveActionsCheckbox from './SensitiveActionsCheckbox.vue';
import Hook0Card from '@/components/Hook0Card.vue';
import Hook0CardContent from '@/components/Hook0CardContent.vue';
import Hook0Button from '@/components/Hook0Button.vue';
import Hook0ErrorCard from '@/components/Hook0ErrorCard.vue';
import Hook0Skeleton from '@/components/Hook0Skeleton.vue';
import Hook0PageLayout from '@/components/Hook0PageLayout.vue';
import Hook0Stack from '@/components/Hook0Stack.vue';
import Hook0Alert from '@/components/Hook0Alert.vue';

const { t } = useI18n();
const router = useRouter();
const { copy: clipboardCopy } = useClipboardCopy();
const { organizationId, serviceTokenId } = useRouteIds();

const {
  data: serviceToken,
  isLoading: tokenLoading,
  error: tokenError,
  refetch: refetchToken,
} = useServiceTokenDetail(serviceTokenId, organizationId);

const {
  data: rawApplications,
  isLoading: appsLoading,
  error: appsError,
  refetch: refetchApps,
} = useApplicationList(organizationId);

const { data: instanceConfig, isLoading: configLoading } = useInstanceConfig();

const blockSensitiveActions = ref(true);

// The token to hand out. The original one is only shown when asked for, so when the protected one
// cannot be derived there is nothing to show, rather than the original in its place.
const displayedToken = computed<string | null>(() => {
  const originalToken = serviceToken.value?.biscuit;
  if (!originalToken) return null;
  if (!blockSensitiveActions.value) return originalToken;

  const publicKey = instanceConfig.value?.biscuit_public_key;
  if (!publicKey) return null;

  const result = trySyncCall(() =>
    attenuateBiscuit(originalToken, { blockSensitiveActions: true }, publicKey).toBase64()
  );
  return result.ok ? result.value : null;
});

const applicationOptions = computed(() => [
  { label: '', value: '' },
  ...(rawApplications.value ?? []).map((a) => ({ label: a.name, value: a.application_id })),
]);

const aiTab = ref('claude');

function copyToken() {
  if (!displayedToken.value) return;
  clipboardCopy(displayedToken.value, t('serviceTokens.tokenCopied'));
}

function cancel() {
  void router.push({
    name: routes.ServicesTokenList,
    params: { organization_id: organizationId.value },
  });
}
</script>

<template>
  <Hook0PageLayout
    :title="
      serviceToken
        ? t('serviceTokens.titleSingle', { name: serviceToken.name })
        : t('serviceTokens.title')
    "
  >
    <!-- Loading skeleton -->
    <Hook0Card v-if="tokenLoading">
      <Hook0CardContent>
        <Hook0Stack direction="column" gap="md">
          <Hook0Skeleton size="hero" />
          <Hook0Skeleton size="block" />
          <Hook0Skeleton size="heading" />
        </Hook0Stack>
      </Hook0CardContent>
    </Hook0Card>

    <!-- Error state -->
    <Hook0ErrorCard v-else-if="tokenError" :error="tokenError" @retry="refetchToken()" />

    <!-- Data loaded -->
    <template v-else-if="serviceToken">
      <Hook0Stack direction="column" gap="lg">
        <!-- Service Token Card -->
        <Hook0Card data-test="service-token-detail-card">
          <Hook0CardContent>
            <Hook0Stack direction="column" gap="md" class="token-section">
              <Hook0Alert type="warning">
                <template #description>
                  {{
                    blockSensitiveActions
                      ? t('serviceTokens.tokenWarning')
                      : t('serviceTokens.tokenWarningFull')
                  }}
                </template>
              </Hook0Alert>

              <SensitiveActionsCheckbox
                v-model="blockSensitiveActions"
                data-test="service-token-block-sensitive-actions"
              />

              <div v-if="displayedToken" class="token-box">
                <Lock :size="16" class="token-box__icon" aria-hidden="true" />
                <span class="token-box__value" data-test="service-token-value">{{
                  displayedToken
                }}</span>
                <Hook0Button variant="primary" size="sm" type="button" @click="copyToken">
                  {{ t('common.copy') }}
                </Hook0Button>
              </div>
              <Hook0Skeleton v-else-if="configLoading" size="block" />
              <Hook0Alert v-else type="alert" data-test="service-token-protection-error">
                <template #description>
                  {{ t('serviceTokens.protectionError') }}
                </template>
              </Hook0Alert>
            </Hook0Stack>
          </Hook0CardContent>
        </Hook0Card>

        <!-- AI Assistants Integration -->
        <ServiceTokenAiConfig
          v-if="displayedToken"
          v-model="aiTab"
          :token="displayedToken"
          data-test="service-token-ai-config"
        />

        <!-- Token Attenuation & Permissions -->
        <ServiceTokenAttenuationForm
          :biscuit-token="serviceToken.biscuit"
          :public-key="instanceConfig?.biscuit_public_key"
          :application-options="applicationOptions"
          :apps-loading="appsLoading"
          :apps-error="appsError ?? null"
          @cancel="cancel"
          @retry-apps="refetchApps()"
        />
      </Hook0Stack>
    </template>
  </Hook0PageLayout>
</template>

<style scoped>
.token-section {
  padding: 0.5rem 1.25rem 1.25rem;
}

.token-box {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  background-color: var(--color-bg-tertiary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  max-width: 100%;
  overflow: hidden;
}

.token-box__icon {
  flex-shrink: 0;
  color: var(--color-text-muted);
}

.token-box__value {
  flex: 1;
  min-width: 0;
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  line-height: 1.5;
  color: var(--color-text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  word-break: break-all;
}

@media (max-width: 639px) {
  .token-box {
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .token-box__value {
    width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}
</style>

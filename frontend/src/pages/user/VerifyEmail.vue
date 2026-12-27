<script setup lang="ts">
import * as UserService from './UserService.ts';
import { completeVerifiedSession } from './verifiedSessionFlow.ts';
import { verifyEmailFailure } from './verifyEmailFailure.ts';
import { Problem } from '@/http.ts';
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { routes } from '@/routes.ts';
import { toast } from 'vue-sonner';
import { useAuthStore } from '@/stores/auth';
import { usePostAuthNavigation } from '@/composables/usePostAuthNavigation';
import { useTracking } from '@/composables/useTracking';
import { stripTokenFromUrl } from '@/utils/stripTokenFromUrl';
import { useI18n } from 'vue-i18n';
import { ArrowLeft } from 'lucide-vue-next';

import Hook0PageLayout from '@/components/Hook0PageLayout.vue';
import Hook0Card from '@/components/Hook0Card.vue';
import Hook0CardHeader from '@/components/Hook0CardHeader.vue';
import Hook0CardContent from '@/components/Hook0CardContent.vue';
import Hook0Alert from '@/components/Hook0Alert.vue';
import Hook0Button from '@/components/Hook0Button.vue';
import Hook0Form from '@/components/Hook0Form.vue';
import Hook0Input from '@/components/Hook0Input.vue';
import Hook0Logo from '@/components/Hook0Logo.vue';
import Hook0Stack from '@/components/Hook0Stack.vue';

const { t } = useI18n();

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();
const { navigateAfterAuth } = usePostAuthNavigation();

// Analytics tracking
const { trackEvent, trackPageWithDimensions } = useTracking();

// State
const password = ref<string>('');
// Empty until the password is refused; shown under the field it refers to.
const passwordError = ref<string>('');
const isLoading = ref<boolean>(false);
// Whether another password can still work: see `VerifyEmailFailure`.
const linkIsUsable = ref<boolean>(true);
let token: string = '';
const alert = ref<{
  visible: boolean;
  type: 'alert' | 'warning';
  title: string;
  description: string;
}>({
  visible: false,
  type: 'alert',
  title: '',
  description: '',
});

function displayError(err: Problem) {
  console.error(err);
  alert.value.visible = true;
  alert.value.type = err.status >= 500 ? 'alert' : 'warning';
  alert.value.title = err.title;
  alert.value.description = err.detail;
}

function displaySuccess() {
  trackPageWithDimensions('auth', 'view', 'email-verified');
  trackEvent('signup', 'email-verified');
  toast.success(t('auth.verifyEmail.verified'), {
    description: t('auth.verifyEmail.redirecting'),
    duration: 5000,
  });
}

// The link proves control of the mailbox, not that the reader is the person who
// registered the address: somebody else may have, with a password they know. So
// opening the link activates nothing by itself. The API wants the password too,
// and whoever never chose one sets their own through a password reset.
function submit() {
  if (isLoading.value) return;

  // A retry starts clean: leaving the previous refusal on screen would read as
  // if the new password had been refused already.
  alert.value.visible = false;
  passwordError.value = '';
  isLoading.value = true;

  UserService.verifyEmail(token, password.value)
    .then((session) => {
      displaySuccess();
      // Verification returns a real session: log the user in and drop them
      // straight onto the wizard/dashboard instead of the login form. Once the
      // session exists the user is authenticated, so a failed post-auth
      // navigation probe falls back to Home rather than an error here. Only a
      // failure BEFORE the session exists reaches the .catch below.
      return completeVerifiedSession({
        session,
        setSession: (s) => authStore.setSession(s),
        navigateAfterAuth,
        goHome: () => router.push({ name: routes.Home }),
      });
    })
    .catch((err) => {
      const failure = verifyEmailFailure(err, t('auth.verifyEmail.wrongPassword'));
      if (failure.kind === 'password') {
        passwordError.value = failure.message;
        return;
      }
      linkIsUsable.value = failure.kind !== 'dead-link';
      displayError(err as Problem);
    })
    .finally(() => {
      isLoading.value = false;
    });
}

function _onLoad() {
  token = route.query.token as string;
  // This token helps open a session, so it leaves the address bar the moment it
  // has been read — before anything that observes URLs can record it.
  stripTokenFromUrl(router);
  if (!token) {
    linkIsUsable.value = false;
    displayError({
      id: 'InvalidToken',
      status: 400,
      title: t('auth.verifyEmail.invalidToken'),
      detail: t('auth.verifyEmail.tokenRequired'),
    });
  }
}

onMounted(() => {
  _onLoad();
});
</script>

<template>
  <Hook0PageLayout variant="fullscreen" data-test="verify-email-page">
    <template #logo>
      <Hook0Logo variant="banner-white" size="lg" />
    </template>

    <!-- Error Card -->
    <Hook0Card v-if="alert.visible" variant="glow" data-test="verify-email-error">
      <Hook0CardContent>
        <Hook0Stack direction="column" gap="lg">
          <Hook0Alert
            :type="alert.type"
            :title="alert.title"
            :description="alert.description"
            data-test="verify-email-error-title"
          />

          <Hook0Button
            variant="ghost"
            size="lg"
            :to="{ name: routes.Login }"
            full-width
            data-test="verify-email-back-to-login"
          >
            <template #left>
              <ArrowLeft :size="16" aria-hidden="true" />
            </template>
            {{ t('auth.verifyEmail.backToLogin') }}
          </Hook0Button>
        </Hook0Stack>
      </Hook0CardContent>
    </Hook0Card>

    <!-- Form Card. Not the `v-else` of the card above: it only goes away when
         the link is dead, never for a failure another try can fix. -->
    <Hook0Card v-if="linkIsUsable" variant="glow">
      <Hook0CardHeader
        variant="centered"
        :title="t('auth.verifyEmail.title')"
        :subtitle="t('auth.verifyEmail.subtitle')"
      />

      <Hook0CardContent>
        <Hook0Form data-test="verify-email-form" :loading="isLoading" @submit="submit">
          <Hook0Input
            id="password"
            v-model="password"
            type="password"
            required
            show-password-toggle
            :label="t('auth.verifyEmail.password')"
            :placeholder="t('auth.verifyEmail.passwordPlaceholder')"
            :error="passwordError"
            autocomplete="current-password"
            :disabled="isLoading"
            autofocus
            data-test="verify-email-password-input"
          />

          <Hook0Button
            variant="primary"
            size="lg"
            submit
            :loading="isLoading"
            :disabled="isLoading"
            full-width
            data-test="verify-email-submit-button"
          >
            {{ isLoading ? t('auth.verifyEmail.verifying') : t('auth.verifyEmail.submit') }}
          </Hook0Button>

          <Hook0Stack justify="center">
            <Hook0Button
              variant="link"
              size="sm"
              :to="{ name: routes.BeginResetPassword }"
              data-test="verify-email-reset-link"
            >
              {{ t('auth.verifyEmail.setPassword') }}
            </Hook0Button>
          </Hook0Stack>
        </Hook0Form>
      </Hook0CardContent>
    </Hook0Card>
  </Hook0PageLayout>
</template>

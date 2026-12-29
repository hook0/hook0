<script setup lang="ts">
import { useI18n } from 'vue-i18n';

import Hook0Checkbox from '@/components/Hook0Checkbox.vue';
import Hook0HelpText from '@/components/Hook0HelpText.vue';

defineOptions({
  inheritAttrs: false,
});

const blockSensitiveActions = defineModel<boolean>({ required: true });

const { t } = useI18n();
</script>

<template>
  <div>
    <Hook0Checkbox
      v-bind="$attrs"
      v-model="blockSensitiveActions"
      :label="t('serviceTokens.sensitiveActionsBlock')"
    />
    <Hook0HelpText>{{ t('serviceTokens.sensitiveActionsHelp') }}</Hook0HelpText>
    <Hook0HelpText v-if="!blockSensitiveActions" tone="warning" role="alert">
      {{ t('serviceTokens.sensitiveActionsWarning') }}
    </Hook0HelpText>
  </div>
</template>

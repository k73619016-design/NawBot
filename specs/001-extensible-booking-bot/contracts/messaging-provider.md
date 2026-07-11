# Contract: IMessagingProvider

The core booking system depends on this project-owned port, never WhatsApp or Telegram SDKs directly.

## Interface Shape

```ts
interface IMessagingProvider {
  readonly channelType: 'whatsapp' | 'telegram' | 'test' | string;
  getCapabilities(): ChannelCapability;
  parseInbound(rawPayload: unknown): Promise<InboundPatientMessage | DeliveryReceipt>;
  requestContactShare(input: ContactShareRequest): Promise<OutboundDeliveryResult>;
  sendNotification(input: OutboundNotification): Promise<OutboundDeliveryResult>;
}
```

## Normalized Inputs

`InboundPatientMessage` includes `clinicId`, `channelType`, `channelSubject`, optional `verifiedPhoneNumber`, `messageType`, `text`, `structuredResponse`, `receivedAt`, and `rawCorrelationId`.

`PatientContactGrant` includes `clinicId`, `channelType`, `channelSubject`, `verifiedPhoneNumber`, `grantedAt`, and consent metadata.

## Required Behavior

- Adapters validate raw payloads before returning normalized models.
- Adapters never call core booking services with raw webhook payloads.
- WhatsApp may provide phone identity when available and verified by platform/clinic rules.
- Telegram must request contact sharing before returning a verified phone number.
- If a channel cannot provide phone identity, `getCapabilities()` must mark slot display and booking confirmation as blocked until contact grant.
- Outbound notifications must return delivery status and provider correlation IDs for audit.

## Conformance Tests

Every provider must pass shared tests for contact requirement, inbound normalization, notification delivery result mapping, duplicate/out-of-order message idempotency metadata, and privacy-safe error text.

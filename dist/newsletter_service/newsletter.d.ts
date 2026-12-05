import { BinaryReader, BinaryWriter } from "@bufbuild/protobuf/wire";
import { ObjectId } from "../utils/object_id";
import { UserType } from "../utils/user_type";
export declare const protobufPackage = "newsletter_service";
export declare enum NewsletterStatus {
    DRAFT = "DRAFT",
    REVIEW = "REVIEW",
    APPROVED = "APPROVED",
    SENDING = "SENDING",
    SENT = "SENT",
    /** PREPARING - The approval request is queued or computing the frozen audience. */
    PREPARING = "PREPARING",
    UNRECOGNIZED = "UNRECOGNIZED"
}
export declare function newsletterStatusFromJSON(object: any): NewsletterStatus;
export declare function newsletterStatusToJSON(object: NewsletterStatus): string;
export declare function newsletterStatusToNumber(object: NewsletterStatus): number;
/** Product-update drafts are company-owned, separate from school communications. */
export interface NewsletterVariant {
    audience_user_type?: UserType | undefined;
    subject?: string | undefined;
    /** Sanitized HTML, using the communication editor's supported format. */
    body?: string | undefined;
    /** Canonical PNG/JPEG data URI, at most 384 KiB decoded. */
    image_data_url?: string | undefined;
    image_alt?: string | undefined;
}
export interface NewsletterContent {
    title?: string | undefined;
    /** Absolute HTTPS article or video destination. */
    link_url?: string | undefined;
    variants: NewsletterVariant[];
    audience?: NewsletterAudience | undefined;
}
export interface NewsletterIssue {
    id: ObjectId | undefined;
    content: NewsletterContent | undefined;
    /** UTC milliseconds of the last content edit. */
    updated_at?: number | undefined;
    status?: NewsletterStatus | undefined;
}
export interface NewsletterIssueSummary {
    id: ObjectId | undefined;
    title?: string | undefined;
    updated_at?: number | undefined;
}
export interface NewsletterIssueList {
    issues: NewsletterIssueSummary[];
}
export interface NewsletterEmailPreview {
    subject?: string | undefined;
    html?: string | undefined;
}
export interface NewsletterAudience {
    all_approved_organizations?: boolean | undefined;
    organization_ids: ObjectId[];
    audience_user_types: UserType[];
    excluded_emails: string[];
}
export interface NewsletterOrganization {
    id: ObjectId | undefined;
    name?: string | undefined;
}
export interface NewsletterPublishingOptions {
    organizations: NewsletterOrganization[];
    can_test?: boolean | undefined;
    can_approve?: boolean | undefined;
    can_send?: boolean | undefined;
}
export interface NewsletterAudienceGroup {
    organization_id: ObjectId | undefined;
    audience_user_type?: UserType | undefined;
    eligible?: number | undefined;
}
export interface NewsletterAudiencePreview {
    groups: NewsletterAudienceGroup[];
    eligible?: number | undefined;
    excluded?: number | undefined;
    suppressed?: number | undefined;
    missing_email?: number | undefined;
    fingerprint?: string | undefined;
}
export interface NewsletterDelivery {
    id: ObjectId | undefined;
    internal_test?: boolean | undefined;
    created_at?: number | undefined;
    queued?: number | undefined;
    accepted?: number | undefined;
    skipped?: number | undefined;
    failed?: number | undefined;
    uncertain?: number | undefined;
}
export interface NewsletterDeliveryList {
    deliveries: NewsletterDelivery[];
}
export declare const NewsletterVariant: MessageFns<NewsletterVariant>;
export declare const NewsletterContent: MessageFns<NewsletterContent>;
export declare const NewsletterIssue: MessageFns<NewsletterIssue>;
export declare const NewsletterIssueSummary: MessageFns<NewsletterIssueSummary>;
export declare const NewsletterIssueList: MessageFns<NewsletterIssueList>;
export declare const NewsletterEmailPreview: MessageFns<NewsletterEmailPreview>;
export declare const NewsletterAudience: MessageFns<NewsletterAudience>;
export declare const NewsletterOrganization: MessageFns<NewsletterOrganization>;
export declare const NewsletterPublishingOptions: MessageFns<NewsletterPublishingOptions>;
export declare const NewsletterAudienceGroup: MessageFns<NewsletterAudienceGroup>;
export declare const NewsletterAudiencePreview: MessageFns<NewsletterAudiencePreview>;
export declare const NewsletterDelivery: MessageFns<NewsletterDelivery>;
export declare const NewsletterDeliveryList: MessageFns<NewsletterDeliveryList>;
type Builtin = Date | Function | Uint8Array | string | number | boolean | undefined;
export type DeepPartial<T> = T extends Builtin ? T : T extends globalThis.Array<infer U> ? globalThis.Array<DeepPartial<U>> : T extends ReadonlyArray<infer U> ? ReadonlyArray<DeepPartial<U>> : T extends {} ? {
    [K in keyof T]?: DeepPartial<T[K]>;
} : Partial<T>;
type KeysOfUnion<T> = T extends T ? keyof T : never;
export type Exact<P, I extends P> = P extends Builtin ? P : P & {
    [K in keyof P]: Exact<P[K], I[K]>;
} & {
    [K in Exclude<keyof I, KeysOfUnion<P>>]: never;
};
export interface MessageFns<T> {
    encode(message: T, writer?: BinaryWriter): BinaryWriter;
    decode(input: BinaryReader | Uint8Array, length?: number): T;
    fromJSON(object: any): T;
    toJSON(message: T): unknown;
    create<I extends Exact<DeepPartial<T>, I>>(base?: I): T;
    fromPartial<I extends Exact<DeepPartial<T>, I>>(object: I): T;
}
export {};

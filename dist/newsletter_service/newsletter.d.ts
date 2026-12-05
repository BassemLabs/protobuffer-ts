import { BinaryReader, BinaryWriter } from "@bufbuild/protobuf/wire";
import { ObjectId } from "../utils/object_id";
import { UserType } from "../utils/user_type";
export declare const protobufPackage = "newsletter_service";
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
}
export interface NewsletterIssue {
    id: ObjectId | undefined;
    content: NewsletterContent | undefined;
    /** UTC milliseconds of the last content edit. */
    updated_at?: number | undefined;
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
export declare const NewsletterVariant: MessageFns<NewsletterVariant>;
export declare const NewsletterContent: MessageFns<NewsletterContent>;
export declare const NewsletterIssue: MessageFns<NewsletterIssue>;
export declare const NewsletterIssueSummary: MessageFns<NewsletterIssueSummary>;
export declare const NewsletterIssueList: MessageFns<NewsletterIssueList>;
export declare const NewsletterEmailPreview: MessageFns<NewsletterEmailPreview>;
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

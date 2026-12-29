import { BinaryReader, BinaryWriter } from "@bufbuild/protobuf/wire";
import { ObjectId } from "../utils/object_id";
import { RequestContext } from "../utils/request_context";
import { UserType } from "../utils/user_type";
import { NewsletterCommentCursor, NewsletterContent, NewsletterReaction } from "./newsletter";
export declare const protobufPackage = "newsletter_service";
export declare enum NewsletterProviderOutcome {
    OUTCOME_UNSPECIFIED = "OUTCOME_UNSPECIFIED",
    ACCEPTED = "ACCEPTED",
    RETRYABLE = "RETRYABLE",
    REJECTED = "REJECTED",
    AMBIGUOUS = "AMBIGUOUS",
    UNRECOGNIZED = "UNRECOGNIZED"
}
export declare function newsletterProviderOutcomeFromJSON(object: any): NewsletterProviderOutcome;
export declare function newsletterProviderOutcomeToJSON(object: NewsletterProviderOutcome): string;
export declare function newsletterProviderOutcomeToNumber(object: NewsletterProviderOutcome): number;
export interface ListNewsletterIssuesRequest {
    context: RequestContext | undefined;
    page?: number | undefined;
}
export interface GetNewsletterIssueRequest {
    context: RequestContext | undefined;
    id: ObjectId | undefined;
}
export interface CreateNewsletterIssueRequest {
    context: RequestContext | undefined;
    content: NewsletterContent | undefined;
}
export interface UpdateNewsletterIssueRequest {
    context: RequestContext | undefined;
    id: ObjectId | undefined;
    expected_updated_at?: number | undefined;
    content: NewsletterContent | undefined;
}
export interface PreviewNewsletterEmailRequest {
    context: RequestContext | undefined;
    content: NewsletterContent | undefined;
    audience_user_type?: UserType | undefined;
}
export interface NewsletterStaffRequest {
    context: RequestContext | undefined;
}
export interface NewsletterSavedIssueRequest {
    context: RequestContext | undefined;
    id: ObjectId | undefined;
    expected_updated_at?: number | undefined;
}
export interface NewsletterApproveRequest {
    context: RequestContext | undefined;
    id: ObjectId | undefined;
    expected_updated_at?: number | undefined;
    fingerprint?: string | undefined;
}
export interface NewsletterTestRequest {
    context: RequestContext | undefined;
    id: ObjectId | undefined;
    expected_updated_at?: number | undefined;
    audience_user_type?: UserType | undefined;
}
export interface NewsletterHistoryRequest {
    context: RequestContext | undefined;
    id: ObjectId | undefined;
    page?: number | undefined;
}
export interface NewsletterUnsubscribeRequest {
    token?: string | undefined;
}
export interface NewsletterUnsubscribeResponse {
}
export interface LeaseNewsletterDeliveryRequest {
}
export interface NewsletterJob {
    delivery_id?: string | undefined;
    lease_token?: string | undefined;
    recipient?: string | undefined;
    subject?: string | undefined;
    html?: string | undefined;
    text?: string | undefined;
    unsubscribe_url?: string | undefined;
}
export interface NewsletterLease {
    job?: NewsletterJob | undefined;
}
export interface NewsletterWorkerJobRequest {
    delivery_id?: string | undefined;
    lease_token?: string | undefined;
    provider_minimum_interval_ms?: number | undefined;
    provider_remaining?: number | undefined;
    quota_observed_at?: number | undefined;
}
export interface NewsletterStart {
    allowed?: boolean | undefined;
}
export interface CompleteNewsletterDeliveryRequest {
    delivery_id?: string | undefined;
    lease_token?: string | undefined;
    outcome?: NewsletterProviderOutcome | undefined;
    provider_message_id?: string | undefined;
    /** With RETRYABLE, ses_sending_paused defers leasing across workers without spending a recipient retry. */
    failure_code?: string | undefined;
}
export interface NewsletterWorkerAck {
}
export interface UpdateNewsletterProspectsRequest {
    context: RequestContext | undefined;
    add: string[];
    remove: string[];
}
export interface GetNewsletterFeedbackRequest {
    article?: string | undefined;
    token?: string | undefined;
}
export interface GetNewsletterCommentsRequest {
    article?: string | undefined;
    feature?: string | undefined;
    before?: NewsletterCommentCursor | undefined;
}
export interface ReactToNewsletterRequest {
    article?: string | undefined;
    feature?: string | undefined;
    token?: string | undefined;
    voter_id?: string | undefined;
    reaction?: NewsletterReaction | undefined;
}
export interface CommentOnNewsletterRequest {
    article?: string | undefined;
    feature?: string | undefined;
    token?: string | undefined;
    body?: string | undefined;
    display_name?: string | undefined;
    private_note?: boolean | undefined;
}
export interface RemoveNewsletterCommentRequest {
    context: RequestContext | undefined;
    id: ObjectId | undefined;
    comment_id?: string | undefined;
}
export declare const ListNewsletterIssuesRequest: MessageFns<ListNewsletterIssuesRequest>;
export declare const GetNewsletterIssueRequest: MessageFns<GetNewsletterIssueRequest>;
export declare const CreateNewsletterIssueRequest: MessageFns<CreateNewsletterIssueRequest>;
export declare const UpdateNewsletterIssueRequest: MessageFns<UpdateNewsletterIssueRequest>;
export declare const PreviewNewsletterEmailRequest: MessageFns<PreviewNewsletterEmailRequest>;
export declare const NewsletterStaffRequest: MessageFns<NewsletterStaffRequest>;
export declare const NewsletterSavedIssueRequest: MessageFns<NewsletterSavedIssueRequest>;
export declare const NewsletterApproveRequest: MessageFns<NewsletterApproveRequest>;
export declare const NewsletterTestRequest: MessageFns<NewsletterTestRequest>;
export declare const NewsletterHistoryRequest: MessageFns<NewsletterHistoryRequest>;
export declare const NewsletterUnsubscribeRequest: MessageFns<NewsletterUnsubscribeRequest>;
export declare const NewsletterUnsubscribeResponse: MessageFns<NewsletterUnsubscribeResponse>;
export declare const LeaseNewsletterDeliveryRequest: MessageFns<LeaseNewsletterDeliveryRequest>;
export declare const NewsletterJob: MessageFns<NewsletterJob>;
export declare const NewsletterLease: MessageFns<NewsletterLease>;
export declare const NewsletterWorkerJobRequest: MessageFns<NewsletterWorkerJobRequest>;
export declare const NewsletterStart: MessageFns<NewsletterStart>;
export declare const CompleteNewsletterDeliveryRequest: MessageFns<CompleteNewsletterDeliveryRequest>;
export declare const NewsletterWorkerAck: MessageFns<NewsletterWorkerAck>;
export declare const UpdateNewsletterProspectsRequest: MessageFns<UpdateNewsletterProspectsRequest>;
export declare const GetNewsletterFeedbackRequest: MessageFns<GetNewsletterFeedbackRequest>;
export declare const GetNewsletterCommentsRequest: MessageFns<GetNewsletterCommentsRequest>;
export declare const ReactToNewsletterRequest: MessageFns<ReactToNewsletterRequest>;
export declare const CommentOnNewsletterRequest: MessageFns<CommentOnNewsletterRequest>;
export declare const RemoveNewsletterCommentRequest: MessageFns<RemoveNewsletterCommentRequest>;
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

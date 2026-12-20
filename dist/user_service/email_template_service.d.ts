import { BinaryReader, BinaryWriter } from "@bufbuild/protobuf/wire";
import { NotificationBodyFormat } from "../utils/notification_body_format";
import { ObjectId } from "../utils/object_id";
import { RequestContext } from "../utils/request_context";
import { UserType } from "../utils/user_type";
import { EmailTemplate, EmailTemplateKey } from "./email_template";
export declare const protobufPackage = "user_service";
export interface GetByTemplateKeyRequest {
    context: RequestContext | undefined;
    template_key?: EmailTemplateKey | undefined;
}
export interface ListTemplatesRequest {
    context: RequestContext | undefined;
}
export interface ListTemplatesResponse {
    templates: EmailTemplate[];
}
export interface UpdateOrCreateRequest {
    context: RequestContext | undefined;
    template_key?: EmailTemplateKey | undefined;
    title?: string | undefined;
    header?: string | undefined;
    body?: string | undefined;
    footer?: string | undefined;
    body_format?: NotificationBodyFormat | undefined;
}
export interface CreateDefaultTemplatesForOrganizationRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
}
export interface CreateDefaultTemplatesForOrganizationResponse {
    success?: boolean | undefined;
}
export interface GetSupportedPlaceholdersRequest {
    context: RequestContext | undefined;
    template_key?: EmailTemplateKey | undefined;
}
export interface GetSupportedPlaceholdersResponse {
    placeholders: string[];
}
export interface TemplatePlaceholdersEntry {
    template_key?: EmailTemplateKey | undefined;
    placeholders: string[];
}
export interface GetAllSupportedPlaceholdersResponse {
    entries: TemplatePlaceholdersEntry[];
}
export interface GetAllStaticTemplateBodiesRequest {
    context: RequestContext | undefined;
}
export interface GetAllStaticTemplateBodiesResponse {
    static_bodies: StaticTemplateBodyEntry[];
}
export interface StaticTemplateBodyEntry {
    template_key?: EmailTemplateKey | undefined;
    body?: string | undefined;
}
export interface Replacement {
    placeholder?: string | undefined;
    value?: string | undefined;
}
export interface SendEmailByTemplateKeyRequest {
    context: RequestContext | undefined;
    template_key?: EmailTemplateKey | undefined;
    replacements: Replacement[];
    recipient_user_type?: UserType | undefined;
    recipient_user_id: ObjectId | undefined;
    recipient_email?: string | undefined;
    date_to_send?: number | undefined;
}
export interface SendEmailWithTemplateRequest {
    context: RequestContext | undefined;
    title?: string | undefined;
    header?: string | undefined;
    body?: string | undefined;
    footer?: string | undefined;
    replacements: Replacement[];
    recipient_user_type?: UserType | undefined;
    recipient_user_id: ObjectId | undefined;
    recipient_email?: string | undefined;
    date_to_send?: number | undefined;
    body_format?: NotificationBodyFormat | undefined;
}
export interface SendEmailResponse {
    success?: boolean | undefined;
    error_message?: string | undefined;
}
export declare const GetByTemplateKeyRequest: MessageFns<GetByTemplateKeyRequest>;
export declare const ListTemplatesRequest: MessageFns<ListTemplatesRequest>;
export declare const ListTemplatesResponse: MessageFns<ListTemplatesResponse>;
export declare const UpdateOrCreateRequest: MessageFns<UpdateOrCreateRequest>;
export declare const CreateDefaultTemplatesForOrganizationRequest: MessageFns<CreateDefaultTemplatesForOrganizationRequest>;
export declare const CreateDefaultTemplatesForOrganizationResponse: MessageFns<CreateDefaultTemplatesForOrganizationResponse>;
export declare const GetSupportedPlaceholdersRequest: MessageFns<GetSupportedPlaceholdersRequest>;
export declare const GetSupportedPlaceholdersResponse: MessageFns<GetSupportedPlaceholdersResponse>;
export declare const TemplatePlaceholdersEntry: MessageFns<TemplatePlaceholdersEntry>;
export declare const GetAllSupportedPlaceholdersResponse: MessageFns<GetAllSupportedPlaceholdersResponse>;
export declare const GetAllStaticTemplateBodiesRequest: MessageFns<GetAllStaticTemplateBodiesRequest>;
export declare const GetAllStaticTemplateBodiesResponse: MessageFns<GetAllStaticTemplateBodiesResponse>;
export declare const StaticTemplateBodyEntry: MessageFns<StaticTemplateBodyEntry>;
export declare const Replacement: MessageFns<Replacement>;
export declare const SendEmailByTemplateKeyRequest: MessageFns<SendEmailByTemplateKeyRequest>;
export declare const SendEmailWithTemplateRequest: MessageFns<SendEmailWithTemplateRequest>;
export declare const SendEmailResponse: MessageFns<SendEmailResponse>;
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

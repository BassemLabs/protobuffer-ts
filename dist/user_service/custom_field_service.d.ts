import { BinaryReader, BinaryWriter } from "@bufbuild/protobuf/wire";
import { ProfileSection } from "../organization_service/organization_profile_settings";
import { ObjectId } from "../utils/object_id";
import { RequestContext } from "../utils/request_context";
import { UserType } from "../utils/user_type";
import { CustomField, CustomFieldsGroup, CustomFieldsGroupWithFields, CustomFieldType, StudentPrimaryIdField } from "./custom_field";
import { CustomFieldEntry } from "./custom_field_entry";
import { AccessRule, ResourceAccessSettings } from "./resource_access_settings";
import { StudentStatus } from "./student";
export declare const protobufPackage = "user_service";
export interface GetCustomFieldsByGroupRequest {
    context: RequestContext | undefined;
    group_id: ObjectId | undefined;
    /** Default false */
    include_archived?: boolean | undefined;
}
export interface GetCustomFieldsByGroupResponse {
    custom_fields: CustomField[];
}
export interface GetActiveCustomFieldsByGroupRequest {
    context: RequestContext | undefined;
    group_id: ObjectId | undefined;
}
export interface GetActiveCustomFieldsByGroupResponse {
    custom_fields: CustomField[];
}
export interface GetCustomFieldsByUserTypeRequest {
    context: RequestContext | undefined;
    user_type?: UserType | undefined;
    /** Default false */
    include_archived?: boolean | undefined;
}
export interface GetCustomFieldsByUserTypeResponse {
    custom_fields: CustomField[];
}
export interface CreateCustomFieldRequest {
    context: RequestContext | undefined;
    group_id: ObjectId | undefined;
    name?: string | undefined;
    field_type?: CustomFieldType | undefined;
    is_required?: boolean | undefined;
    description?: string | undefined;
    is_archived?: boolean | undefined;
    regex_pattern?: string | undefined;
    options: string[];
}
export interface UpdateCustomFieldRequest {
    context: RequestContext | undefined;
    custom_field_id: ObjectId | undefined;
    name?: string | undefined;
    field_type?: CustomFieldType | undefined;
    description?: string | undefined;
    is_required?: boolean | undefined;
    is_archived?: boolean | undefined;
    regex_pattern?: string | undefined;
    options: string[];
}
export interface GetStudentPrimaryIdFieldRequest {
    context: RequestContext | undefined;
    student_id: ObjectId | undefined;
}
export interface GetStudentPrimaryIdFieldResponse {
    /** None if no primary ID field is set for the organization */
    primary_id_field?: StudentPrimaryIdField | undefined;
}
export interface UpdateStudentPrimaryIdCustomFieldRequest {
    context: RequestContext | undefined;
    custom_field_id?: ObjectId | undefined;
}
export interface GetAllCustomFieldEntriesByUserRequest {
    context: RequestContext | undefined;
    /** Student/Parent/Teacher ID */
    user_id: ObjectId | undefined;
}
export interface GetAllCustomFieldEntriesByUserResponse {
    entries: CustomFieldEntry[];
}
export interface GetCustomFieldEntriesByUserAndGroupRequest {
    context: RequestContext | undefined;
    /** Student/Parent/Teacher ID */
    user_id: ObjectId | undefined;
    /** Group ID to filter by */
    group_id: ObjectId | undefined;
}
export interface GetCustomFieldEntriesByUserAndGroupResponse {
    entries: CustomFieldEntry[];
}
export interface GetGroupActiveEntriesForUserRequest {
    context: RequestContext | undefined;
    user_id: ObjectId | undefined;
    group_id: ObjectId | undefined;
}
export interface GetGroupActiveEntriesForUserResponse {
    entries: CustomFieldEntry[];
}
export interface UpdateCustomFieldsForGroupRequest {
    context: RequestContext | undefined;
    user_id: ObjectId | undefined;
    group_id: ObjectId | undefined;
    entries: CustomFieldEntryUpdate[];
}
export interface CustomFieldEntryUpdate {
    custom_field_id: ObjectId | undefined;
    value?: string | undefined;
}
export interface UpdateCustomFieldsForGroupResponse {
    entries: CustomFieldEntry[];
}
export interface UploadDocumentToCustomFieldEntryRequest {
    context: RequestContext | undefined;
    user_id: ObjectId | undefined;
    custom_field_id: ObjectId | undefined;
    document_name?: string | undefined;
    /** Base64-encoded file content */
    file_content?: string | undefined;
    file_name?: string | undefined;
}
export interface RemoveDocumentFromCustomFieldEntryRequest {
    context: RequestContext | undefined;
    user_id: ObjectId | undefined;
    custom_field_id: ObjectId | undefined;
    document_index?: number | undefined;
}
/** Unified response for all endpoints that return a list of CustomFieldsGroup */
export interface GetCustomFieldsGroupsResponse {
    groups: CustomFieldsGroup[];
}
export interface CreateCustomFieldsGroupRequest {
    context: RequestContext | undefined;
    group_name?: string | undefined;
    user_type?: UserType | undefined;
    profile_section?: ProfileSection | undefined;
    hints: string[];
    /** these fields are only for custom field groups for user type: Student */
    visible_to_parents_for_statuses: StudentStatus[];
    visible_to_teachers_for_statuses: StudentStatus[];
    access_rules: ObjectId | undefined;
}
export interface UpdateCustomFieldsGroupRequest {
    context: RequestContext | undefined;
    group_id: ObjectId | undefined;
    group_name?: string | undefined;
    profile_section?: ProfileSection | undefined;
    hints: string[];
    /** these fields are only for custom field groups for user type: Student */
    visible_to_parents_for_statuses: StudentStatus[];
    visible_to_teachers_for_statuses: StudentStatus[];
    access_rules: ObjectId | undefined;
}
export interface GetAllCustomFieldsGroupsRequest {
    context: RequestContext | undefined;
}
export interface GetAccessibleCustomFieldsGroupsRequest {
    context: RequestContext | undefined;
    user_type?: UserType | undefined;
}
export interface GetCustomFieldsGroupsByUserTypeAndProfileSectionRequest {
    context: RequestContext | undefined;
    user_type?: UserType | undefined;
    profile_section?: ProfileSection | undefined;
}
export interface GetStudentGroupsWithFieldsRequest {
    context: RequestContext | undefined;
    student_status?: StudentStatus | undefined;
    require_all_access_for_status?: boolean | undefined;
    writable_by_parents_only?: boolean | undefined;
}
export interface GetReportTemplateFieldsRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
}
export interface GetParentGroupsWithFieldsRequest {
    context: RequestContext | undefined;
    parent_id?: ObjectId | undefined;
}
export interface GetTeacherGroupsWithFieldsRequest {
    context: RequestContext | undefined;
    teacher_id?: ObjectId | undefined;
}
export interface ReorderCustomFieldsGroupsRequest {
    context: RequestContext | undefined;
    user_type?: UserType | undefined;
    profile_section?: ProfileSection | undefined;
    group_ids: ObjectId[];
}
export interface ReorderCustomFieldsRequest {
    context: RequestContext | undefined;
    group_id: ObjectId | undefined;
    field_ids: ObjectId[];
}
/** Unified response for all endpoints that return a list of CustomFieldsGroupWithFields */
export interface GetCustomFieldsGroupsWithFieldsResponse {
    groups_with_fields: CustomFieldsGroupWithFields[];
}
export interface GetGroupStatusRequest {
    context: RequestContext | undefined;
    group_id: ObjectId | undefined;
    user_id: ObjectId | undefined;
}
export interface ApproveGroupRequest {
    context: RequestContext | undefined;
    group_id: ObjectId | undefined;
    user_id: ObjectId | undefined;
}
export interface RejectGroupRequest {
    context: RequestContext | undefined;
    group_id: ObjectId | undefined;
    user_id: ObjectId | undefined;
    rejection_message?: string | undefined;
}
export interface GetResourceAccessSettingsRequest {
    context: RequestContext | undefined;
}
export interface GetResourceAccessSettingsResponse {
    settings: ResourceAccessSettings[];
}
export interface CreateResourceAccessSettingsRequest {
    context: RequestContext | undefined;
    name?: string | undefined;
    user_type?: UserType | undefined;
    access_rules: AccessRule[];
}
export interface UpdateResourceAccessSettingsRequest {
    context: RequestContext | undefined;
    id: ObjectId | undefined;
    name?: string | undefined;
    access_rules: AccessRule[];
}
export interface GenerateRegexPatternFromDescriptionRequest {
    context: RequestContext | undefined;
    /**
     * Plain-English description of the format the regex should match.
     * Server enforces a length cap.
     */
    description?: string | undefined;
    /**
     * Optional name of the field being defined; included in the prompt for
     * better grounding (e.g. "Saudi Phone Number").
     */
    field_name?: string | undefined;
}
export interface GenerateRegexPatternFromDescriptionResponse {
    /**
     * The generated regex pattern, compiled-validated by the Rust `regex` crate
     * before the response is returned. Frontend may also try `new RegExp(...)`
     * for a non-blocking preview; backend remains source of truth.
     */
    pattern?: string | undefined;
    /** One-sentence human explanation of what the pattern accepts. */
    explanation?: string | undefined;
    /** 3-5 realistic strings that should match. */
    sample_matches: string[];
    /** 3-5 realistic strings that should NOT match. */
    sample_non_matches: string[];
}
export declare const GetCustomFieldsByGroupRequest: MessageFns<GetCustomFieldsByGroupRequest>;
export declare const GetCustomFieldsByGroupResponse: MessageFns<GetCustomFieldsByGroupResponse>;
export declare const GetActiveCustomFieldsByGroupRequest: MessageFns<GetActiveCustomFieldsByGroupRequest>;
export declare const GetActiveCustomFieldsByGroupResponse: MessageFns<GetActiveCustomFieldsByGroupResponse>;
export declare const GetCustomFieldsByUserTypeRequest: MessageFns<GetCustomFieldsByUserTypeRequest>;
export declare const GetCustomFieldsByUserTypeResponse: MessageFns<GetCustomFieldsByUserTypeResponse>;
export declare const CreateCustomFieldRequest: MessageFns<CreateCustomFieldRequest>;
export declare const UpdateCustomFieldRequest: MessageFns<UpdateCustomFieldRequest>;
export declare const GetStudentPrimaryIdFieldRequest: MessageFns<GetStudentPrimaryIdFieldRequest>;
export declare const GetStudentPrimaryIdFieldResponse: MessageFns<GetStudentPrimaryIdFieldResponse>;
export declare const UpdateStudentPrimaryIdCustomFieldRequest: MessageFns<UpdateStudentPrimaryIdCustomFieldRequest>;
export declare const GetAllCustomFieldEntriesByUserRequest: MessageFns<GetAllCustomFieldEntriesByUserRequest>;
export declare const GetAllCustomFieldEntriesByUserResponse: MessageFns<GetAllCustomFieldEntriesByUserResponse>;
export declare const GetCustomFieldEntriesByUserAndGroupRequest: MessageFns<GetCustomFieldEntriesByUserAndGroupRequest>;
export declare const GetCustomFieldEntriesByUserAndGroupResponse: MessageFns<GetCustomFieldEntriesByUserAndGroupResponse>;
export declare const GetGroupActiveEntriesForUserRequest: MessageFns<GetGroupActiveEntriesForUserRequest>;
export declare const GetGroupActiveEntriesForUserResponse: MessageFns<GetGroupActiveEntriesForUserResponse>;
export declare const UpdateCustomFieldsForGroupRequest: MessageFns<UpdateCustomFieldsForGroupRequest>;
export declare const CustomFieldEntryUpdate: MessageFns<CustomFieldEntryUpdate>;
export declare const UpdateCustomFieldsForGroupResponse: MessageFns<UpdateCustomFieldsForGroupResponse>;
export declare const UploadDocumentToCustomFieldEntryRequest: MessageFns<UploadDocumentToCustomFieldEntryRequest>;
export declare const RemoveDocumentFromCustomFieldEntryRequest: MessageFns<RemoveDocumentFromCustomFieldEntryRequest>;
export declare const GetCustomFieldsGroupsResponse: MessageFns<GetCustomFieldsGroupsResponse>;
export declare const CreateCustomFieldsGroupRequest: MessageFns<CreateCustomFieldsGroupRequest>;
export declare const UpdateCustomFieldsGroupRequest: MessageFns<UpdateCustomFieldsGroupRequest>;
export declare const GetAllCustomFieldsGroupsRequest: MessageFns<GetAllCustomFieldsGroupsRequest>;
export declare const GetAccessibleCustomFieldsGroupsRequest: MessageFns<GetAccessibleCustomFieldsGroupsRequest>;
export declare const GetCustomFieldsGroupsByUserTypeAndProfileSectionRequest: MessageFns<GetCustomFieldsGroupsByUserTypeAndProfileSectionRequest>;
export declare const GetStudentGroupsWithFieldsRequest: MessageFns<GetStudentGroupsWithFieldsRequest>;
export declare const GetReportTemplateFieldsRequest: MessageFns<GetReportTemplateFieldsRequest>;
export declare const GetParentGroupsWithFieldsRequest: MessageFns<GetParentGroupsWithFieldsRequest>;
export declare const GetTeacherGroupsWithFieldsRequest: MessageFns<GetTeacherGroupsWithFieldsRequest>;
export declare const ReorderCustomFieldsGroupsRequest: MessageFns<ReorderCustomFieldsGroupsRequest>;
export declare const ReorderCustomFieldsRequest: MessageFns<ReorderCustomFieldsRequest>;
export declare const GetCustomFieldsGroupsWithFieldsResponse: MessageFns<GetCustomFieldsGroupsWithFieldsResponse>;
export declare const GetGroupStatusRequest: MessageFns<GetGroupStatusRequest>;
export declare const ApproveGroupRequest: MessageFns<ApproveGroupRequest>;
export declare const RejectGroupRequest: MessageFns<RejectGroupRequest>;
export declare const GetResourceAccessSettingsRequest: MessageFns<GetResourceAccessSettingsRequest>;
export declare const GetResourceAccessSettingsResponse: MessageFns<GetResourceAccessSettingsResponse>;
export declare const CreateResourceAccessSettingsRequest: MessageFns<CreateResourceAccessSettingsRequest>;
export declare const UpdateResourceAccessSettingsRequest: MessageFns<UpdateResourceAccessSettingsRequest>;
export declare const GenerateRegexPatternFromDescriptionRequest: MessageFns<GenerateRegexPatternFromDescriptionRequest>;
export declare const GenerateRegexPatternFromDescriptionResponse: MessageFns<GenerateRegexPatternFromDescriptionResponse>;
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

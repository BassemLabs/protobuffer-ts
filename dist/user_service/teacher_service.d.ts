import { BinaryReader, BinaryWriter } from "@bufbuild/protobuf/wire";
import { ObjectId } from "../utils/object_id";
import { PhoneNumber } from "../utils/phone_number";
import { RequestContext } from "../utils/request_context";
import { StudentGrade } from "./student";
import { Teacher, TeacherBasic, TeacherProfileUpdate, TeacherStatus } from "./teacher";
export declare const protobufPackage = "user_service";
export declare enum BirthdayPersonType {
    BIRTHDAY_PERSON_TYPE_STUDENT = "BIRTHDAY_PERSON_TYPE_STUDENT",
    BIRTHDAY_PERSON_TYPE_STAFF = "BIRTHDAY_PERSON_TYPE_STAFF",
    UNRECOGNIZED = "UNRECOGNIZED"
}
export declare function birthdayPersonTypeFromJSON(object: any): BirthdayPersonType;
export declare function birthdayPersonTypeToJSON(object: BirthdayPersonType): string;
export declare function birthdayPersonTypeToNumber(object: BirthdayPersonType): number;
export declare enum TeacherSignatureResolutionStatus {
    UNKNOWN = "UNKNOWN",
    FOUND = "FOUND",
    MISSING = "MISSING",
    DENIED = "DENIED",
    UNRECOGNIZED = "UNRECOGNIZED"
}
export declare function teacherSignatureResolutionStatusFromJSON(object: any): TeacherSignatureResolutionStatus;
export declare function teacherSignatureResolutionStatusToJSON(object: TeacherSignatureResolutionStatus): string;
export declare function teacherSignatureResolutionStatusToNumber(object: TeacherSignatureResolutionStatus): number;
export interface ListBirthdaysRequest {
    context: RequestContext | undefined;
    /** YYYY-MM-DD, inclusive */
    start_date?: string | undefined;
    /** YYYY-MM-DD, inclusive */
    end_date?: string | undefined;
    /** Required when the caller can view all students */
    school_year_id?: ObjectId | undefined;
    /** Only the caller's own students, even with view-all access; excludes staff */
    own_students_only?: boolean | undefined;
}
export interface BirthdayEntry {
    id: ObjectId | undefined;
    person_type?: BirthdayPersonType | undefined;
    first_name?: string | undefined;
    last_name?: string | undefined;
    /** Date the birthday is celebrated, YYYY-MM-DD */
    birthday_date?: string | undefined;
    /** Students only */
    turning_age?: number | undefined;
    /** Students only */
    grade?: StudentGrade | undefined;
    /** Same values as Student.gender and Teacher.gender */
    gender?: string | undefined;
}
export interface ListBirthdaysResponse {
    /** Within the requested range, ordered by birthday_date */
    birthdays: BirthdayEntry[];
    /** Next birthdays after end_date; only set when birthdays is empty */
    next_up: BirthdayEntry[];
}
export interface GetTeacherRequest {
    context: RequestContext | undefined;
    teacher_id: ObjectId | undefined;
}
export interface GetTeacherByEmailRequest {
    context: RequestContext | undefined;
    email?: string | undefined;
}
export interface GetTeachersListRequest {
    context: RequestContext | undefined;
    per_page?: number | undefined;
    page?: number | undefined;
    name_search?: string | undefined;
    status?: TeacherStatus | undefined;
}
export interface GetTeachersListResponse {
    teachers: TeacherBasic[];
    teachers_count?: number | undefined;
}
export interface GetAllTeachersForStagingRequest {
    context: RequestContext | undefined;
}
export interface GetAllTeachersForStagingResponse {
    teachers: Teacher[];
}
export interface GetTeachersByIdsRequest {
    context: RequestContext | undefined;
    teacher_ids: ObjectId[];
}
export interface GetTeachersByIdsResponse {
    teachers: TeacherBasic[];
}
export interface GetFullTeachersByIdsRequest {
    context: RequestContext | undefined;
    teacher_ids: ObjectId[];
}
export interface GetFullTeachersByIdsResponse {
    teachers: Teacher[];
}
export interface GetTeacherSignatureRequest {
    context: RequestContext | undefined;
    teacher_id: ObjectId | undefined;
}
export interface GetTeacherSignatureResponse {
    signature_file_id?: ObjectId | undefined;
}
export interface SaveTeacherSignatureRequest {
    context: RequestContext | undefined;
    teacher_id: ObjectId | undefined;
    file_mime?: string | undefined;
    content?: Uint8Array | undefined;
}
export interface SaveTeacherSignatureResponse {
    signature_url?: string | undefined;
}
export interface GetTeacherSignatureUrlResponse {
    signature_url?: string | undefined;
}
export interface ResolveTeacherSignatureUrlsRequest {
    context: RequestContext | undefined;
    signature_file_ids: ObjectId[];
}
export interface TeacherSignatureUrlResolution {
    signature_file_id: ObjectId | undefined;
    status?: TeacherSignatureResolutionStatus | undefined;
    signature_url?: string | undefined;
}
export interface ResolveTeacherSignatureUrlsResponse {
    signatures: TeacherSignatureUrlResolution[];
}
export interface UpdateTeacherSignatureRequest {
    context: RequestContext | undefined;
    teacher_id: ObjectId | undefined;
    signature_file_id: ObjectId | undefined;
}
export interface DeleteTeacherSignatureRequest {
    context: RequestContext | undefined;
    teacher_id: ObjectId | undefined;
}
export interface UpdateTeacherProfileRequest {
    context: RequestContext | undefined;
    teacher_id: ObjectId | undefined;
    profile: TeacherProfileUpdate | undefined;
}
export interface ChangeTeacherPasswordRequest {
    context: RequestContext | undefined;
    teacher_id: ObjectId | undefined;
    password?: string | undefined;
    change_password_at_next_login?: boolean | undefined;
}
export interface CreateTeacherRequest {
    context: RequestContext | undefined;
    first_name?: string | undefined;
    last_name?: string | undefined;
    gender?: string | undefined;
    phone_number: PhoneNumber | undefined;
    /** YYYY-MM-DD format for NaiveDate */
    date_of_birth?: string | undefined;
    personal_email?: string | undefined;
    username?: string | undefined;
    create_directory_account?: boolean | undefined;
}
export interface SuggestTeacherUsernameRequest {
    context: RequestContext | undefined;
    first_name?: string | undefined;
    last_name?: string | undefined;
    /** YYYY-MM-DD format for NaiveDate */
    date_of_birth?: string | undefined;
}
export interface SuggestTeacherUsernameResponse {
    username?: string | undefined;
}
export interface ValidateTeacherUsernameRequest {
    context: RequestContext | undefined;
    username?: string | undefined;
}
export interface ValidateTeacherUsernameResponse {
    is_valid?: boolean | undefined;
    normalized_username?: string | undefined;
    error?: string | undefined;
}
export interface WithdrawTeacherRequest {
    context: RequestContext | undefined;
    teacher_id: ObjectId | undefined;
}
export interface ReactivateTeacherRequest {
    context: RequestContext | undefined;
    teacher_id: ObjectId | undefined;
}
export interface UploadTeachersRequest {
    context: RequestContext | undefined;
    /** CSV file content as base64-encoded string */
    csv_file_base64?: string | undefined;
}
export interface UploadTeachersResponse {
    success_count?: number | undefined;
    failed_count?: number | undefined;
    /** Base64 encoded CSV with errors (if any) */
    error_csv_base64?: string | undefined;
}
export interface GetTeacherUploadHeaderRequest {
    context: RequestContext | undefined;
}
export interface GetTeacherUploadHeaderResponse {
    header: string[];
}
export interface CheckCanRemoveOrgDomainRequest {
    context: RequestContext | undefined;
    domain?: string | undefined;
}
export interface CheckCanRemoveOrgDomainResponse {
    can_remove?: boolean | undefined;
    active_teachers_count?: number | undefined;
    students_count?: number | undefined;
}
export interface OrganizationAdminProvisioningRequest {
    context: RequestContext | undefined;
    request_id?: string | undefined;
}
export declare const ListBirthdaysRequest: MessageFns<ListBirthdaysRequest>;
export declare const BirthdayEntry: MessageFns<BirthdayEntry>;
export declare const ListBirthdaysResponse: MessageFns<ListBirthdaysResponse>;
export declare const GetTeacherRequest: MessageFns<GetTeacherRequest>;
export declare const GetTeacherByEmailRequest: MessageFns<GetTeacherByEmailRequest>;
export declare const GetTeachersListRequest: MessageFns<GetTeachersListRequest>;
export declare const GetTeachersListResponse: MessageFns<GetTeachersListResponse>;
export declare const GetAllTeachersForStagingRequest: MessageFns<GetAllTeachersForStagingRequest>;
export declare const GetAllTeachersForStagingResponse: MessageFns<GetAllTeachersForStagingResponse>;
export declare const GetTeachersByIdsRequest: MessageFns<GetTeachersByIdsRequest>;
export declare const GetTeachersByIdsResponse: MessageFns<GetTeachersByIdsResponse>;
export declare const GetFullTeachersByIdsRequest: MessageFns<GetFullTeachersByIdsRequest>;
export declare const GetFullTeachersByIdsResponse: MessageFns<GetFullTeachersByIdsResponse>;
export declare const GetTeacherSignatureRequest: MessageFns<GetTeacherSignatureRequest>;
export declare const GetTeacherSignatureResponse: MessageFns<GetTeacherSignatureResponse>;
export declare const SaveTeacherSignatureRequest: MessageFns<SaveTeacherSignatureRequest>;
export declare const SaveTeacherSignatureResponse: MessageFns<SaveTeacherSignatureResponse>;
export declare const GetTeacherSignatureUrlResponse: MessageFns<GetTeacherSignatureUrlResponse>;
export declare const ResolveTeacherSignatureUrlsRequest: MessageFns<ResolveTeacherSignatureUrlsRequest>;
export declare const TeacherSignatureUrlResolution: MessageFns<TeacherSignatureUrlResolution>;
export declare const ResolveTeacherSignatureUrlsResponse: MessageFns<ResolveTeacherSignatureUrlsResponse>;
export declare const UpdateTeacherSignatureRequest: MessageFns<UpdateTeacherSignatureRequest>;
export declare const DeleteTeacherSignatureRequest: MessageFns<DeleteTeacherSignatureRequest>;
export declare const UpdateTeacherProfileRequest: MessageFns<UpdateTeacherProfileRequest>;
export declare const ChangeTeacherPasswordRequest: MessageFns<ChangeTeacherPasswordRequest>;
export declare const CreateTeacherRequest: MessageFns<CreateTeacherRequest>;
export declare const SuggestTeacherUsernameRequest: MessageFns<SuggestTeacherUsernameRequest>;
export declare const SuggestTeacherUsernameResponse: MessageFns<SuggestTeacherUsernameResponse>;
export declare const ValidateTeacherUsernameRequest: MessageFns<ValidateTeacherUsernameRequest>;
export declare const ValidateTeacherUsernameResponse: MessageFns<ValidateTeacherUsernameResponse>;
export declare const WithdrawTeacherRequest: MessageFns<WithdrawTeacherRequest>;
export declare const ReactivateTeacherRequest: MessageFns<ReactivateTeacherRequest>;
export declare const UploadTeachersRequest: MessageFns<UploadTeachersRequest>;
export declare const UploadTeachersResponse: MessageFns<UploadTeachersResponse>;
export declare const GetTeacherUploadHeaderRequest: MessageFns<GetTeacherUploadHeaderRequest>;
export declare const GetTeacherUploadHeaderResponse: MessageFns<GetTeacherUploadHeaderResponse>;
export declare const CheckCanRemoveOrgDomainRequest: MessageFns<CheckCanRemoveOrgDomainRequest>;
export declare const CheckCanRemoveOrgDomainResponse: MessageFns<CheckCanRemoveOrgDomainResponse>;
export declare const OrganizationAdminProvisioningRequest: MessageFns<OrganizationAdminProvisioningRequest>;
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

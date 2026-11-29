import { BinaryReader, BinaryWriter } from "@bufbuild/protobuf/wire";
import { ObjectId } from "../utils/object_id";
import { PhoneNumber } from "../utils/phone_number";
import { RequestContext } from "../utils/request_context";
import { CustomFieldEntryUpdate } from "./custom_field_service";
import { Family, FamilyContact, FamilyInformation } from "./family";
import { Parent } from "./parent";
import { SchoolYearStudent, Student, StudentStatus } from "./student";
export declare const protobufPackage = "user_service";
export declare enum CreateFamilyPreferredContact {
    GUARDIAN_ONE = "GUARDIAN_ONE",
    GUARDIAN_TWO = "GUARDIAN_TWO",
    UNRECOGNIZED = "UNRECOGNIZED"
}
export declare function createFamilyPreferredContactFromJSON(object: any): CreateFamilyPreferredContact;
export declare function createFamilyPreferredContactToJSON(object: CreateFamilyPreferredContact): string;
export declare function createFamilyPreferredContactToNumber(object: CreateFamilyPreferredContact): number;
export interface UpdateFamilyEmergencyContactRequest {
    context: RequestContext | undefined;
    family_id: ObjectId | undefined;
    contact: FamilyContact | undefined;
}
export interface GetFamilyRequest {
    context: RequestContext | undefined;
    family_id: ObjectId | undefined;
}
export interface GetAllFamiliesRequest {
    context: RequestContext | undefined;
}
export interface GetAllFamiliesResponse {
    families: Family[];
}
export interface GetFamiliesByIdsRequest {
    context: RequestContext | undefined;
    family_ids: ObjectId[];
}
export interface GetFamiliesByIdsResponse {
    families: Family[];
}
export interface GetFamiliesByParentRequest {
    context: RequestContext | undefined;
    parent_id: ObjectId | undefined;
}
export interface GetFamiliesByParentResponse {
    families: Family[];
}
export interface GetFamilyGuardiansRequest {
    context: RequestContext | undefined;
    family_id: ObjectId | undefined;
}
export interface GetFamilyGuardiansResponse {
    /** All guardians in the family */
    guardians: Parent[];
}
export interface GetContactGuardiansRequest {
    context: RequestContext | undefined;
    family_id: ObjectId | undefined;
}
export interface GetContactGuardiansResponse {
    /** Guardians excluding those in guardians_to_not_contact */
    guardians: Parent[];
}
export interface GetFamilyStudentsRequest {
    context: RequestContext | undefined;
    family_id: ObjectId | undefined;
}
export interface GetFamilyStudentsResponse {
    /** All students in the family */
    students: Student[];
}
export interface GetEnrolledStudentsForFamilyRequest {
    context: RequestContext | undefined;
    family_id: ObjectId | undefined;
    school_year_id: ObjectId | undefined;
}
export interface GetEnrolledStudentsForFamilyResponse {
    /** Enrolled students for the specified school year */
    students: Student[];
}
export interface GetAdmittedStudentsForFamilyRequest {
    context: RequestContext | undefined;
    family_id: ObjectId | undefined;
    school_year_id: ObjectId | undefined;
}
export interface GetAdmittedStudentsForFamilyResponse {
    /** Admitted students (Applicant, ReRegistration, Enrolled) with their status for the specified school year */
    students: SchoolYearStudent[];
}
export interface GetFamiliesByStudentStatusRequest {
    context: RequestContext | undefined;
    student_statuses: StudentStatus[];
    school_year_id: ObjectId | undefined;
}
/** Family with student count (used in bulk queries) */
export interface FamilyWithStudentCount {
    family: Family | undefined;
    student_count?: number | undefined;
}
export interface GetFamiliesByStudentStatusResponse {
    /** Families with their student counts */
    families: FamilyWithStudentCount[];
}
export interface SearchInvoiceIdentitiesRequest {
    context: RequestContext | undefined;
    school_year_id: ObjectId | undefined;
    prefix?: string | undefined;
}
export interface SearchInvoiceIdentitiesResponse {
    student_ids: ObjectId[];
    family_ids: ObjectId[];
    access_student_ids: ObjectId[];
    access_family_ids: ObjectId[];
}
export interface GetInvoiceViewScopeRequest {
    context: RequestContext | undefined;
    school_year_id: ObjectId | undefined;
}
export interface GetInvoiceViewScopeResponse {
    student_ids: ObjectId[];
    family_ids: ObjectId[];
}
export interface CreateFamilyRequest {
    context: RequestContext | undefined;
    name?: string | undefined;
    information: FamilyInformation | undefined;
    second_guardian?: CreateFamilyGuardian | undefined;
    preferred_contact_guardian?: CreateFamilyPreferredContact | undefined;
    guardians_to_not_contact: CreateFamilyPreferredContact[];
    idempotency_key?: string | undefined;
    second_guardian_entries: CustomFieldEntryUpdate[];
    second_guardian_documents: FamilyCreationDocument[];
}
export interface CreateFamilyGuardian {
    name?: string | undefined;
    email?: string | undefined;
    phone: PhoneNumber | undefined;
}
export interface FamilyCreationDocument {
    custom_field_id: ObjectId | undefined;
    name?: string | undefined;
    content?: Uint8Array | undefined;
}
export interface UpdateFamilyRequest {
    context: RequestContext | undefined;
    family_id: ObjectId | undefined;
    name?: string | undefined;
    guardians: ObjectId[];
    guardians_to_not_contact: ObjectId[];
    information: FamilyInformation | undefined;
}
export interface UpdateFamilyNameRequest {
    context: RequestContext | undefined;
    family_id: ObjectId | undefined;
    name?: string | undefined;
}
export interface UpdateFamilyAutoPayRequest {
    context: RequestContext | undefined;
    family_id: ObjectId | undefined;
    auto_pay_disabled?: boolean | undefined;
}
/** Request for creating a family with a guardian and sending invitation email (CRM onboarding) */
export interface CreateFamilyWithGuardianAndInviteRequest {
    context: RequestContext | undefined;
    /** Guardian info */
    guardian_name?: string | undefined;
    guardian_email?: string | undefined;
    guardian_phone: PhoneNumber | undefined;
    /** Family info */
    family_name?: string | undefined;
    family_information: FamilyInformation | undefined;
}
export interface CreateFamilyWithGuardianAndInviteResponse {
    family: Family | undefined;
    guardian: Parent | undefined;
}
export declare const UpdateFamilyEmergencyContactRequest: MessageFns<UpdateFamilyEmergencyContactRequest>;
export declare const GetFamilyRequest: MessageFns<GetFamilyRequest>;
export declare const GetAllFamiliesRequest: MessageFns<GetAllFamiliesRequest>;
export declare const GetAllFamiliesResponse: MessageFns<GetAllFamiliesResponse>;
export declare const GetFamiliesByIdsRequest: MessageFns<GetFamiliesByIdsRequest>;
export declare const GetFamiliesByIdsResponse: MessageFns<GetFamiliesByIdsResponse>;
export declare const GetFamiliesByParentRequest: MessageFns<GetFamiliesByParentRequest>;
export declare const GetFamiliesByParentResponse: MessageFns<GetFamiliesByParentResponse>;
export declare const GetFamilyGuardiansRequest: MessageFns<GetFamilyGuardiansRequest>;
export declare const GetFamilyGuardiansResponse: MessageFns<GetFamilyGuardiansResponse>;
export declare const GetContactGuardiansRequest: MessageFns<GetContactGuardiansRequest>;
export declare const GetContactGuardiansResponse: MessageFns<GetContactGuardiansResponse>;
export declare const GetFamilyStudentsRequest: MessageFns<GetFamilyStudentsRequest>;
export declare const GetFamilyStudentsResponse: MessageFns<GetFamilyStudentsResponse>;
export declare const GetEnrolledStudentsForFamilyRequest: MessageFns<GetEnrolledStudentsForFamilyRequest>;
export declare const GetEnrolledStudentsForFamilyResponse: MessageFns<GetEnrolledStudentsForFamilyResponse>;
export declare const GetAdmittedStudentsForFamilyRequest: MessageFns<GetAdmittedStudentsForFamilyRequest>;
export declare const GetAdmittedStudentsForFamilyResponse: MessageFns<GetAdmittedStudentsForFamilyResponse>;
export declare const GetFamiliesByStudentStatusRequest: MessageFns<GetFamiliesByStudentStatusRequest>;
export declare const FamilyWithStudentCount: MessageFns<FamilyWithStudentCount>;
export declare const GetFamiliesByStudentStatusResponse: MessageFns<GetFamiliesByStudentStatusResponse>;
export declare const SearchInvoiceIdentitiesRequest: MessageFns<SearchInvoiceIdentitiesRequest>;
export declare const SearchInvoiceIdentitiesResponse: MessageFns<SearchInvoiceIdentitiesResponse>;
export declare const GetInvoiceViewScopeRequest: MessageFns<GetInvoiceViewScopeRequest>;
export declare const GetInvoiceViewScopeResponse: MessageFns<GetInvoiceViewScopeResponse>;
export declare const CreateFamilyRequest: MessageFns<CreateFamilyRequest>;
export declare const CreateFamilyGuardian: MessageFns<CreateFamilyGuardian>;
export declare const FamilyCreationDocument: MessageFns<FamilyCreationDocument>;
export declare const UpdateFamilyRequest: MessageFns<UpdateFamilyRequest>;
export declare const UpdateFamilyNameRequest: MessageFns<UpdateFamilyNameRequest>;
export declare const UpdateFamilyAutoPayRequest: MessageFns<UpdateFamilyAutoPayRequest>;
export declare const CreateFamilyWithGuardianAndInviteRequest: MessageFns<CreateFamilyWithGuardianAndInviteRequest>;
export declare const CreateFamilyWithGuardianAndInviteResponse: MessageFns<CreateFamilyWithGuardianAndInviteResponse>;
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

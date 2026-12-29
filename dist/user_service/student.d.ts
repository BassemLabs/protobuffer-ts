import { BinaryReader, BinaryWriter } from "@bufbuild/protobuf/wire";
import { ObjectId } from "../utils/object_id";
export declare const protobufPackage = "user_service";
/** Status enum for students */
export declare enum StudentStatus {
    WAITLIST = "WAITLIST",
    INTERVIEW = "INTERVIEW",
    APPLICANT = "APPLICANT",
    REJECTED = "REJECTED",
    ENROLLED = "ENROLLED",
    RE_REGISTRATION = "RE_REGISTRATION",
    WITHDRAWN = "WITHDRAWN",
    /** NOT_ASSIGNED - Student has no relation with a school year (not stored in DB, used for SchoolYearStudent response only) */
    NOT_ASSIGNED = "NOT_ASSIGNED",
    UNRECOGNIZED = "UNRECOGNIZED"
}
export declare function studentStatusFromJSON(object: any): StudentStatus;
export declare function studentStatusToJSON(object: StudentStatus): string;
export declare function studentStatusToNumber(object: StudentStatus): number;
/** Grade enum for students */
export declare enum StudentGrade {
    PRE_K = "PRE_K",
    JUNIOR_KINDERGARTEN = "JUNIOR_KINDERGARTEN",
    SENIOR_KINDERGARTEN = "SENIOR_KINDERGARTEN",
    GRADE_1 = "GRADE_1",
    GRADE_2 = "GRADE_2",
    GRADE_3 = "GRADE_3",
    GRADE_4 = "GRADE_4",
    GRADE_5 = "GRADE_5",
    GRADE_6 = "GRADE_6",
    GRADE_7 = "GRADE_7",
    GRADE_8 = "GRADE_8",
    GRADE_9 = "GRADE_9",
    GRADE_10 = "GRADE_10",
    GRADE_11 = "GRADE_11",
    GRADE_12 = "GRADE_12",
    UNRECOGNIZED = "UNRECOGNIZED"
}
export declare function studentGradeFromJSON(object: any): StudentGrade;
export declare function studentGradeToJSON(object: StudentGrade): string;
export declare function studentGradeToNumber(object: StudentGrade): number;
export declare enum StudentExportColumn {
    STUDENT_EXPORT_COLUMN_UNSPECIFIED = "STUDENT_EXPORT_COLUMN_UNSPECIFIED",
    STUDENT_EXPORT_COLUMN_ID_NUMBER = "STUDENT_EXPORT_COLUMN_ID_NUMBER",
    STUDENT_EXPORT_COLUMN_FIRST_NAME = "STUDENT_EXPORT_COLUMN_FIRST_NAME",
    STUDENT_EXPORT_COLUMN_LAST_NAME = "STUDENT_EXPORT_COLUMN_LAST_NAME",
    STUDENT_EXPORT_COLUMN_SCHOOL_YEAR = "STUDENT_EXPORT_COLUMN_SCHOOL_YEAR",
    STUDENT_EXPORT_COLUMN_STATUS = "STUDENT_EXPORT_COLUMN_STATUS",
    STUDENT_EXPORT_COLUMN_GRADE = "STUDENT_EXPORT_COLUMN_GRADE",
    STUDENT_EXPORT_COLUMN_USERNAME = "STUDENT_EXPORT_COLUMN_USERNAME",
    STUDENT_EXPORT_COLUMN_EMAIL = "STUDENT_EXPORT_COLUMN_EMAIL",
    UNRECOGNIZED = "UNRECOGNIZED"
}
export declare function studentExportColumnFromJSON(object: any): StudentExportColumn;
export declare function studentExportColumnToJSON(object: StudentExportColumn): string;
export declare function studentExportColumnToNumber(object: StudentExportColumn): number;
export interface StudentExportColumnDefinition {
    column?: StudentExportColumn | undefined;
    label?: string | undefined;
}
export interface StudentExportSelection {
    school_year_id: ObjectId | undefined;
    statuses: StudentStatus[];
    columns: StudentExportColumn[];
}
export interface StudentExportRow {
    id_number?: string | undefined;
    first_name?: string | undefined;
    last_name?: string | undefined;
    school_year?: string | undefined;
    status?: StudentStatus | undefined;
    grade?: StudentGrade | undefined;
    username?: string | undefined;
    email?: string | undefined;
}
/** Full student model with all fields */
export interface Student {
    id: ObjectId | undefined;
    organization: ObjectId | undefined;
    /** Student ID like "2024-1234" */
    id_number?: string | undefined;
    username?: string | undefined;
    email_domain?: string | undefined;
    has_ldap_account?: boolean | undefined;
    family_id: ObjectId | undefined;
    first_name?: string | undefined;
    last_name?: string | undefined;
    gender?: string | undefined;
    /** YYYY-MM-DD format for NaiveDate */
    date_of_birth?: string | undefined;
}
/**
 * Student item with school year context (used for student lists with filters)
 * This message represents a student combined with their school year-specific information.
 * Used in:
 *   - GetStudentsListWithFiltersResponse: General student lists filtered by course/homeroom
 *   - GetFilteredStudentsListResponse: Filtered lists by status, grade, school year, etc.
 *   - GetStudentsByIdsWithSchoolYearResponse: Getting multiple students with school year context
 *
 * Important: The status and grade fields represent the student's status/grade for the query's school year.
 * If no school_year is provided in the query, these fields use the organization's active school year.
 * If a student has no relation with the specified school year, status will be NOT_ASSIGNED and grade will be absent.
 */
export interface SchoolYearStudent {
    id: ObjectId | undefined;
    /** Status for the query's school year (or active school year if not specified) */
    status?: StudentStatus | undefined;
    first_name?: string | undefined;
    last_name?: string | undefined;
    gender?: string | undefined;
    /** Grade for the query's school year (or active school year if not specified). Absent if status is NOT_ASSIGNED. */
    grade?: StudentGrade | undefined;
    family_id: ObjectId | undefined;
    has_non_paid_invoices?: boolean | undefined;
    /** YYYY-MM-DD format for NaiveDate */
    date_of_birth?: string | undefined;
    interview_date?: Date | undefined;
    has_enrolled_family?: boolean | undefined;
    has_processing_transactions?: boolean | undefined;
    admission_date?: Date | undefined;
    has_previous_school_year_record?: boolean | undefined;
}
export interface StudentLookup {
    id: ObjectId | undefined;
    name?: string | undefined;
    grade?: StudentGrade | undefined;
}
export interface StudentLookupList {
    students: StudentLookup[];
    /** When true, the directory is too large. No rows are returned. Search by name instead. */
    truncated?: boolean | undefined;
}
/** Student profile data for updates */
export interface StudentProfile {
    first_name?: string | undefined;
    last_name?: string | undefined;
    gender?: string | undefined;
    /** YYYY-MM-DD format for NaiveDate */
    date_of_birth?: string | undefined;
}
/** Entry in the status history timeline */
export interface StatusHistoryEntry {
    status?: StudentStatus | undefined;
    changed_at: Date | undefined;
    /** User who made the status change (admin, system, etc.) */
    changed_by?: ObjectId | undefined;
}
/** Student school year specific information (mapping table: student + school_year -> status + grade) */
export interface StudentSchoolYearInformation {
    id: ObjectId | undefined;
    organization: ObjectId | undefined;
    student_id: ObjectId | undefined;
    school_year_id: ObjectId | undefined;
    status?: StudentStatus | undefined;
    grade?: StudentGrade | undefined;
    status_history: StatusHistoryEntry[];
    has_waitlist_priority?: boolean | undefined;
    interview_date?: Date | undefined;
}
export declare const StudentExportColumnDefinition: MessageFns<StudentExportColumnDefinition>;
export declare const StudentExportSelection: MessageFns<StudentExportSelection>;
export declare const StudentExportRow: MessageFns<StudentExportRow>;
export declare const Student: MessageFns<Student>;
export declare const SchoolYearStudent: MessageFns<SchoolYearStudent>;
export declare const StudentLookup: MessageFns<StudentLookup>;
export declare const StudentLookupList: MessageFns<StudentLookupList>;
export declare const StudentProfile: MessageFns<StudentProfile>;
export declare const StatusHistoryEntry: MessageFns<StatusHistoryEntry>;
export declare const StudentSchoolYearInformation: MessageFns<StudentSchoolYearInformation>;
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

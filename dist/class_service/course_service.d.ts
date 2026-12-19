import { BinaryReader, BinaryWriter } from "@bufbuild/protobuf/wire";
import { ObjectId } from "../utils/object_id";
import { HomeroomSubjectId, RequestContext } from "../utils/request_context";
import { Course } from "./course";
import { Homeroom } from "./homeroom";
import { LmsCalendarItem, LmsCourseWork, LmsProviderType, LmsSubmission } from "./lms_course";
export declare const protobufPackage = "class_service.course_service";
export declare enum StudentProfileFeatureScope {
    STUDENT_PROFILE_FEATURE_SCOPE_REPORTS = "STUDENT_PROFILE_FEATURE_SCOPE_REPORTS",
    STUDENT_PROFILE_FEATURE_SCOPE_ATTENDANCE = "STUDENT_PROFILE_FEATURE_SCOPE_ATTENDANCE",
    STUDENT_PROFILE_FEATURE_SCOPE_ACADEMIC_TRACKER = "STUDENT_PROFILE_FEATURE_SCOPE_ACADEMIC_TRACKER",
    UNRECOGNIZED = "UNRECOGNIZED"
}
export declare function studentProfileFeatureScopeFromJSON(object: any): StudentProfileFeatureScope;
export declare function studentProfileFeatureScopeToJSON(object: StudentProfileFeatureScope): string;
export declare function studentProfileFeatureScopeToNumber(object: StudentProfileFeatureScope): number;
export interface GetCourseRequest {
    context: RequestContext | undefined;
    course_id: ObjectId | undefined;
}
export interface ValidateStudentDeletionAcademicEligibilityRequest {
    context: RequestContext | undefined;
    student_id: ObjectId | undefined;
}
export interface ListCoursesRequest {
    context: RequestContext | undefined;
    per_page?: number | undefined;
    page?: number | undefined;
    name_search?: string | undefined;
    semester?: ObjectId | undefined;
    school_year?: ObjectId | undefined;
    archived?: boolean | undefined;
    hide_homeroom_courses?: boolean | undefined;
    teacher_id?: ObjectId | undefined;
}
export interface CourseResponse {
    course: Course[];
}
export interface LmsCourseWorkResponse {
    lms_course_work: LmsCourseWork[];
}
export interface LmsStudentSubmissionResponse {
    lms_student_submission: LmsSubmission[];
}
export interface GetStudentLmsCalendarResponse {
    calendar_items: LmsCalendarItem[];
}
/** Request to get student courses */
export interface GetStudentCoursesRequest {
    context: RequestContext | undefined;
    student_id: ObjectId | undefined;
    include_archived?: boolean | undefined;
    school_year_id?: ObjectId | undefined;
}
export interface GetStudentClassesRequest {
    context: RequestContext | undefined;
    student_id: ObjectId | undefined;
    include_archived?: boolean | undefined;
    school_year_id?: ObjectId | undefined;
}
export interface GetStudentClassesResponse {
    courses: Course[];
    homerooms: Homeroom[];
}
/**
 * Loads the teacher's course, homeroom, and student scopes for the login token.
 * Includes archived classes and all school years, excluding soft-deleted classes.
 */
export interface GetTeacherLoginMembershipsRequest {
    /** Organization-scoped system root context created by the authentication caller. */
    context: RequestContext | undefined;
    teacher_id: ObjectId | undefined;
}
/** All lists are sorted and unique; pairs sort by homeroom_id, then subject_id. */
export interface GetTeacherLoginMembershipsResponse {
    course_ids: ObjectId[];
    homeroom_ids: ObjectId[];
    student_ids: ObjectId[];
    /** Each pair links a homeroom to a course; subject_id contains the course ID. */
    homeroom_subjects: HomeroomSubjectId[];
}
/**
 * Loads the combined class and teacher-basic-info scopes for parent/student login tokens.
 * Includes archived classes and all school years, excluding soft-deleted classes.
 */
export interface GetStudentsLoginMembershipsRequest {
    /** Organization-scoped system root context created by the authentication caller. */
    context: RequestContext | undefined;
    /** Freshly resolved owned children for parent login, or one student ID for student login. */
    student_ids: ObjectId[];
}
/** All ID lists are sorted and unique. */
export interface GetStudentsLoginMembershipsResponse {
    course_ids: ObjectId[];
    homeroom_ids: ObjectId[];
    teacher_basic_info_ids: ObjectId[];
}
export interface GetRecipientClassMembershipsRequest {
    context: RequestContext | undefined;
    course_ids: ObjectId[];
    homeroom_ids: ObjectId[];
}
export interface RecipientClassMembership {
    student_id: ObjectId | undefined;
    class_id: ObjectId | undefined;
    school_year_id: ObjectId | undefined;
}
export interface GetRecipientClassMembershipsResponse {
    courses: RecipientClassMembership[];
    homerooms: RecipientClassMembership[];
}
export interface GetTeacherOwnedStudentsRequest {
    /** Organization root only. */
    context: RequestContext | undefined;
    teacher_id: ObjectId | undefined;
    student_ids: ObjectId[];
}
export interface GetTeacherStudentScopeRequest {
    context: RequestContext | undefined;
    teacher_id: ObjectId | undefined;
    school_year_id: ObjectId | undefined;
}
export interface GetTeacherStudentScopeResponse {
    student_ids: ObjectId[];
}
export interface GetStudentProfileClassScopeRequest {
    context: RequestContext | undefined;
    student_id: ObjectId | undefined;
    school_year_id: ObjectId | undefined;
    feature_scope?: StudentProfileFeatureScope | undefined;
}
export interface GetStudentProfileClassScopeResponse {
    courses: Course[];
    homerooms: Homeroom[];
}
export interface GetStudentLmsCalendarRequest {
    context: RequestContext | undefined;
    student_id: ObjectId | undefined;
    school_year_id: ObjectId | undefined;
    start_date?: Date | undefined;
    end_date?: Date | undefined;
}
export interface GetStudentCoursesForSchoolYearRequest {
    context: RequestContext | undefined;
    student_id: ObjectId | undefined;
    school_year_id: ObjectId | undefined;
}
/** Request to archive a course */
export interface ArchiveCourseRequest {
    context: RequestContext | undefined;
    course_id: ObjectId | undefined;
}
export interface ArchiveLmsClassesForSchoolYearRequest {
    context: RequestContext | undefined;
    school_year_id: ObjectId | undefined;
}
export interface ArchiveLmsClassesForSchoolYearResponse {
    total_lms_courses_found?: number | undefined;
    archived_count?: number | undefined;
    skipped_duplicate_count?: number | undefined;
    failed_count?: number | undefined;
}
export interface UnarchiveCourseRequest {
    context: RequestContext | undefined;
    course_id: ObjectId | undefined;
}
/** Request to update a course */
export interface UpdateCourseRequest {
    context: RequestContext | undefined;
    course_id: ObjectId | undefined;
    name?: string | undefined;
    semester_id: ObjectId | undefined;
}
/** Request to add teachers to a course */
export interface AddTeachersRequest {
    context: RequestContext | undefined;
    course_id: ObjectId | undefined;
    teacher_ids: ObjectId[];
}
/** Request to remove teachers from a course */
export interface RemoveTeachersRequest {
    context: RequestContext | undefined;
    course_id: ObjectId | undefined;
    teacher_ids: ObjectId[];
}
/** Request to set the owner teacher for a course */
export interface SetOwnerTeacherRequest {
    context: RequestContext | undefined;
    course_id: ObjectId | undefined;
    owner_teacher_id: ObjectId | undefined;
}
/** Request to add students to a course */
export interface AddStudentsRequest {
    context: RequestContext | undefined;
    course_id: ObjectId | undefined;
    student_ids: ObjectId[];
}
export interface TeacherFailure {
    teacher_id: ObjectId | undefined;
    reason?: string | undefined;
}
export interface StudentFailure {
    student_id: ObjectId | undefined;
    reason?: string | undefined;
}
export interface AddTeachersResponse {
    course: Course | undefined;
    failed_teachers: TeacherFailure[];
}
export interface AddStudentsResponse {
    course: Course | undefined;
    failed_students: StudentFailure[];
}
/** Request to remove students from a course */
export interface RemoveStudentsRequest {
    context: RequestContext | undefined;
    course_id: ObjectId | undefined;
    student_ids: ObjectId[];
}
/** Request to get attendance classes for a specific teacher */
export interface AttendanceClassesRequest {
    context: RequestContext | undefined;
    teacher_id: ObjectId | undefined;
}
/** Request to get all attendance classes */
export interface AllAttendanceClassesRequest {
    context: RequestContext | undefined;
}
/** Request to get LMS course work for a course */
export interface GetLmsCourseWorkRequest {
    context: RequestContext | undefined;
    course_id: ObjectId | undefined;
}
/** Request to get LMS student submissions for a course and student */
export interface GetStudentLmsCourseWorkRequest {
    context: RequestContext | undefined;
    course_id: ObjectId | undefined;
    student_id: ObjectId | undefined;
}
/** Request for standalone_create */
export interface StandaloneCreateRequest {
    context: RequestContext | undefined;
    name?: string | undefined;
    semester_id: ObjectId | undefined;
    teachers: ObjectId[];
    lms_provider?: LmsProviderType | undefined;
    abstract_course_id: ObjectId | undefined;
}
/** Request for standalone_clone */
export interface StandaloneCloneRequest {
    context: RequestContext | undefined;
    course_to_clone: ObjectId | undefined;
    name?: string | undefined;
    semester_id: ObjectId | undefined;
    teachers: ObjectId[];
    gclass_create?: boolean | undefined;
    abstract_course_id: ObjectId | undefined;
}
/** Request for homeroom_create */
export interface HomeroomCreateRequest {
    context: RequestContext | undefined;
    name?: string | undefined;
    teachers: ObjectId[];
    homeroom_id: ObjectId | undefined;
    lms_provider?: LmsProviderType | undefined;
}
/** Request for homeroom_clone */
export interface HomeroomCloneRequest {
    context: RequestContext | undefined;
    course_to_clone: ObjectId | undefined;
    homeroom_to_clone_to: ObjectId | undefined;
    name?: string | undefined;
    teachers: ObjectId[];
    gclass_create?: boolean | undefined;
}
/** Current parent children are resolved by the service, never supplied by the caller. */
export interface GetParentLmsCalendarRequest {
    context: RequestContext | undefined;
    school_year_id: ObjectId | undefined;
    start_date: Date | undefined;
    end_date: Date | undefined;
}
export interface ParentLmsCalendarChild {
    student_id: ObjectId | undefined;
    calendar_items: LmsCalendarItem[];
}
export interface GetParentLmsCalendarResponse {
    children: ParentLmsCalendarChild[];
}
export declare const GetCourseRequest: MessageFns<GetCourseRequest>;
export declare const ValidateStudentDeletionAcademicEligibilityRequest: MessageFns<ValidateStudentDeletionAcademicEligibilityRequest>;
export declare const ListCoursesRequest: MessageFns<ListCoursesRequest>;
export declare const CourseResponse: MessageFns<CourseResponse>;
export declare const LmsCourseWorkResponse: MessageFns<LmsCourseWorkResponse>;
export declare const LmsStudentSubmissionResponse: MessageFns<LmsStudentSubmissionResponse>;
export declare const GetStudentLmsCalendarResponse: MessageFns<GetStudentLmsCalendarResponse>;
export declare const GetStudentCoursesRequest: MessageFns<GetStudentCoursesRequest>;
export declare const GetStudentClassesRequest: MessageFns<GetStudentClassesRequest>;
export declare const GetStudentClassesResponse: MessageFns<GetStudentClassesResponse>;
export declare const GetTeacherLoginMembershipsRequest: MessageFns<GetTeacherLoginMembershipsRequest>;
export declare const GetTeacherLoginMembershipsResponse: MessageFns<GetTeacherLoginMembershipsResponse>;
export declare const GetStudentsLoginMembershipsRequest: MessageFns<GetStudentsLoginMembershipsRequest>;
export declare const GetStudentsLoginMembershipsResponse: MessageFns<GetStudentsLoginMembershipsResponse>;
export declare const GetRecipientClassMembershipsRequest: MessageFns<GetRecipientClassMembershipsRequest>;
export declare const RecipientClassMembership: MessageFns<RecipientClassMembership>;
export declare const GetRecipientClassMembershipsResponse: MessageFns<GetRecipientClassMembershipsResponse>;
export declare const GetTeacherOwnedStudentsRequest: MessageFns<GetTeacherOwnedStudentsRequest>;
export declare const GetTeacherStudentScopeRequest: MessageFns<GetTeacherStudentScopeRequest>;
export declare const GetTeacherStudentScopeResponse: MessageFns<GetTeacherStudentScopeResponse>;
export declare const GetStudentProfileClassScopeRequest: MessageFns<GetStudentProfileClassScopeRequest>;
export declare const GetStudentProfileClassScopeResponse: MessageFns<GetStudentProfileClassScopeResponse>;
export declare const GetStudentLmsCalendarRequest: MessageFns<GetStudentLmsCalendarRequest>;
export declare const GetStudentCoursesForSchoolYearRequest: MessageFns<GetStudentCoursesForSchoolYearRequest>;
export declare const ArchiveCourseRequest: MessageFns<ArchiveCourseRequest>;
export declare const ArchiveLmsClassesForSchoolYearRequest: MessageFns<ArchiveLmsClassesForSchoolYearRequest>;
export declare const ArchiveLmsClassesForSchoolYearResponse: MessageFns<ArchiveLmsClassesForSchoolYearResponse>;
export declare const UnarchiveCourseRequest: MessageFns<UnarchiveCourseRequest>;
export declare const UpdateCourseRequest: MessageFns<UpdateCourseRequest>;
export declare const AddTeachersRequest: MessageFns<AddTeachersRequest>;
export declare const RemoveTeachersRequest: MessageFns<RemoveTeachersRequest>;
export declare const SetOwnerTeacherRequest: MessageFns<SetOwnerTeacherRequest>;
export declare const AddStudentsRequest: MessageFns<AddStudentsRequest>;
export declare const TeacherFailure: MessageFns<TeacherFailure>;
export declare const StudentFailure: MessageFns<StudentFailure>;
export declare const AddTeachersResponse: MessageFns<AddTeachersResponse>;
export declare const AddStudentsResponse: MessageFns<AddStudentsResponse>;
export declare const RemoveStudentsRequest: MessageFns<RemoveStudentsRequest>;
export declare const AttendanceClassesRequest: MessageFns<AttendanceClassesRequest>;
export declare const AllAttendanceClassesRequest: MessageFns<AllAttendanceClassesRequest>;
export declare const GetLmsCourseWorkRequest: MessageFns<GetLmsCourseWorkRequest>;
export declare const GetStudentLmsCourseWorkRequest: MessageFns<GetStudentLmsCourseWorkRequest>;
export declare const StandaloneCreateRequest: MessageFns<StandaloneCreateRequest>;
export declare const StandaloneCloneRequest: MessageFns<StandaloneCloneRequest>;
export declare const HomeroomCreateRequest: MessageFns<HomeroomCreateRequest>;
export declare const HomeroomCloneRequest: MessageFns<HomeroomCloneRequest>;
export declare const GetParentLmsCalendarRequest: MessageFns<GetParentLmsCalendarRequest>;
export declare const ParentLmsCalendarChild: MessageFns<ParentLmsCalendarChild>;
export declare const GetParentLmsCalendarResponse: MessageFns<GetParentLmsCalendarResponse>;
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

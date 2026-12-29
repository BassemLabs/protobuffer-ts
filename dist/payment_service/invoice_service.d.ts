import { BinaryReader, BinaryWriter } from "@bufbuild/protobuf/wire";
import { StudentStatus } from "../user_service/student";
import { NotificationBodyFormat } from "../utils/notification_body_format";
import { ObjectId } from "../utils/object_id";
import { RequestContext } from "../utils/request_context";
import { AutoPaymentAttempt, AutoPaymentStatus, Coupon, Invoice, InvoiceItem, InvoiceResponse } from "./invoice";
import { InvoiceActivityEntry, InvoiceManagerFilter, InvoiceReminderResult } from "./invoice_manager";
import { PaymentReminderTemplate } from "./payment_reminder";
export declare const protobufPackage = "payment_service";
export interface AppendCommunicationBroadcastFeesRequest {
    context: RequestContext | undefined;
    broadcast_id: ObjectId | undefined;
    subject?: string | undefined;
    sms_recipients?: number | undefined;
    phone_call_recipients?: number | undefined;
}
/** Invoice messages */
export interface Invoices {
    invoices: Invoice[];
}
export interface GetInvoiceRequest {
    context: RequestContext | undefined;
    invoice_id: ObjectId | undefined;
}
export interface GetInvoiceByNumberRequest {
    context: RequestContext | undefined;
    invoice_number?: number | undefined;
}
export interface GetUserInvoicesRequest {
    context: RequestContext | undefined;
    user_id: ObjectId | undefined;
    school_year?: ObjectId | undefined;
}
export interface GetUserInvoicesResponse {
    invoices: InvoiceResponse[];
}
export interface GetFamilyInvoicesRequest {
    context: RequestContext | undefined;
    family_id: ObjectId | undefined;
    include_students?: boolean | undefined;
    is_tuition?: boolean | undefined;
    school_year?: ObjectId | undefined;
}
export interface GetParentInvoicesRequest {
    context: RequestContext | undefined;
    parent_id: ObjectId | undefined;
    school_year?: ObjectId | undefined;
    title?: string | undefined;
}
export interface StudentHasNoUnpaidInvoicesRequest {
    context: RequestContext | undefined;
    student_id: ObjectId | undefined;
}
export interface StudentHasNoUnpaidInvoicesResponse {
    has_no_unpaid_invoices?: boolean | undefined;
}
export interface ValidateStudentDeletionFinancialEligibilityRequest {
    context: RequestContext | undefined;
    student_id: ObjectId | undefined;
}
export interface DeleteStudentWaitlistInvoicesRequest {
    context: RequestContext | undefined;
    student_id: ObjectId | undefined;
}
export interface ListInvoiceManagerRequest {
    context: RequestContext | undefined;
    filter: InvoiceManagerFilter | undefined;
}
export interface ListInvoiceActivityRequest {
    context: RequestContext | undefined;
    invoice_id: ObjectId | undefined;
    per_page?: number | undefined;
    page?: number | undefined;
}
export interface ListInvoiceActivityResponse {
    entries: InvoiceActivityEntry[];
    entries_count?: number | undefined;
}
export interface MarkInvoiceViewedRequest {
    context: RequestContext | undefined;
    invoice_id: ObjectId | undefined;
}
export interface SendInvoiceRemindersRequest {
    context: RequestContext | undefined;
    invoice_ids: ObjectId[];
    title?: string | undefined;
    header?: string | undefined;
    body?: string | undefined;
    footer?: string | undefined;
    body_format?: NotificationBodyFormat | undefined;
}
export interface SendInvoiceRemindersResponse {
    results: InvoiceReminderResult[];
}
export interface CancelInvoicesRequest {
    context: RequestContext | undefined;
    invoice_ids: ObjectId[];
    reason?: string | undefined;
}
export interface ArchiveInvoicesRequest {
    context: RequestContext | undefined;
    invoice_ids: ObjectId[];
}
export interface AggregationResponse {
    invoices: Invoice[];
    invoices_count?: number | undefined;
}
export interface ListInvoicesResponse {
    invoices: InvoiceResponse[];
}
export interface IsInvoicePaidRequest {
    context: RequestContext | undefined;
    invoice_id: ObjectId | undefined;
}
export interface IsInvoicePaidResponse {
    is_paid?: boolean | undefined;
}
export interface CreateInvoiceRequest {
    context: RequestContext | undefined;
    title?: string | undefined;
    description?: string | undefined;
    show_hst?: boolean | undefined;
    disable_tax?: boolean | undefined;
    users: ObjectId[];
    families: ObjectId[];
    items: InvoiceItem[];
    coupons: Coupon[];
    due_date?: Date | undefined;
    school_year: ObjectId | undefined;
    auto_pay_enabled?: boolean | undefined;
    charge_on_date?: Date | undefined;
    auto_payment_status?: AutoPaymentStatus | undefined;
    is_tuition?: boolean | undefined;
}
export interface CreateInvoicesResponse {
    invoices: InvoiceResponse[];
}
export interface CreateInvoiceForClassRequest {
    context: RequestContext | undefined;
    title?: string | undefined;
    description?: string | undefined;
    show_hst?: boolean | undefined;
    disable_tax?: boolean | undefined;
    homerooms: ObjectId[];
    courses: ObjectId[];
    items: InvoiceItem[];
    coupons: Coupon[];
    due_date?: Date | undefined;
    school_year: ObjectId | undefined;
    auto_pay_enabled?: boolean | undefined;
    charge_on_date?: Date | undefined;
    auto_payment_status?: AutoPaymentStatus | undefined;
}
export interface GenerateInterviewFeeInvoiceRequest {
    context: RequestContext | undefined;
    student_id: ObjectId | undefined;
    school_year: ObjectId | undefined;
}
export interface GenerateWaitlistFeeInvoiceRequest {
    context: RequestContext | undefined;
    student_id: ObjectId | undefined;
    school_year: ObjectId | undefined;
}
export interface GenerateRegistrationFeesInvoiceRequest {
    context: RequestContext | undefined;
    student_id: ObjectId | undefined;
    school_year: ObjectId | undefined;
}
export interface CreateInvoiceForClassResponse {
    invoices: InvoiceResponse[];
}
export interface UpdateInvoiceRequest {
    context: RequestContext | undefined;
    id: ObjectId | undefined;
    title?: string | undefined;
    description?: string | undefined;
    show_hst?: boolean | undefined;
    disable_tax?: boolean | undefined;
    items: InvoiceItem[];
    coupons: Coupon[];
    due_date?: Date | undefined;
}
export interface UpdateInvoiceAutoPaymentRequest {
    context: RequestContext | undefined;
    id: ObjectId | undefined;
    auto_pay_enabled?: boolean | undefined;
    charge_on_date: Date | undefined;
}
export interface ArchiveInvoiceRequest {
    context: RequestContext | undefined;
    invoice_id: ObjectId | undefined;
}
export interface UnarchiveInvoiceRequest {
    context: RequestContext | undefined;
    invoice_id: ObjectId | undefined;
}
export interface GetAutoPayInvoicesReadyToChargeRequest {
    context: RequestContext | undefined;
}
export interface SetAutoPayInvoiceStatusRequest {
    context: RequestContext | undefined;
    invoice_id: ObjectId | undefined;
    auto_payment_status?: AutoPaymentStatus | undefined;
}
export interface GetFamilyTuitionInvoicesRequest {
    context: RequestContext | undefined;
    family_id: ObjectId | undefined;
    school_year: ObjectId | undefined;
    start_date?: Date | undefined;
    end_date?: Date | undefined;
}
export interface GetStudentsWithUnpaidInvoicesRequest {
    context: RequestContext | undefined;
    student_statuses: StudentStatus[];
    school_year: ObjectId | undefined;
    include_processing_in_paid_filter?: boolean | undefined;
}
export interface GetStudentsWithUnpaidInvoicesResponse {
    student_ids: ObjectId[];
    processing_student_ids: ObjectId[];
}
export interface GetStudentsWithReregistrationInvoicesRequest {
    context: RequestContext | undefined;
    school_year: ObjectId | undefined;
}
export interface GetStudentsWithReregistrationInvoicesResponse {
    student_ids: ObjectId[];
}
export interface GetNonPaidOnboardingInvoicesForStudentsRequest {
    context: RequestContext | undefined;
    student_ids: ObjectId[];
    school_year_id: ObjectId | undefined;
    student_statuses: StudentStatus[];
    include_processing_in_paid_filter?: boolean | undefined;
}
export interface GetNonPaidOnboardingInvoicesForStudentsResponse {
    student_invoices: StudentInvoices[];
}
export interface StudentInvoices {
    student_id: ObjectId | undefined;
    invoice_ids: ObjectId[];
}
export interface GetOrgPaidBassemLabsFeesInPeriodRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
    start_date: Date | undefined;
    end_date: Date | undefined;
}
export interface GetOrgPaidBassemLabsFeesInPeriodResponse {
    total_amount?: number | undefined;
}
export interface UpsertOrganizationInvoiceRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
    invoice_start_date: Date | undefined;
    invoice_end_date: Date | undefined;
    current_enrolled_students_count?: number | undefined;
    is_in_trial_period?: boolean | undefined;
}
export interface GetLatestOrganizationInvoiceRequest {
    context: RequestContext | undefined;
}
export interface GetOrganizationInvoicesRequest {
    context: RequestContext | undefined;
}
export interface GetAllOrganizationInvoicesRequest {
    context: RequestContext | undefined;
}
export interface GetDashboardCollectionsRequest {
    context: RequestContext | undefined;
    school_year_id: ObjectId | undefined;
}
export interface DashboardCollectionMonth {
    /** Organization-local calendar month in YYYY-MM format. */
    month?: string | undefined;
    amount?: number | undefined;
}
export interface DashboardBalance {
    invoices?: number | undefined;
    amount?: number | undefined;
}
export interface GetDashboardCollectionsResponse {
    currency_code?: string | undefined;
    months: DashboardCollectionMonth[];
    scheduled?: DashboardBalance | undefined;
    manual?: DashboardBalance | undefined;
    overdue_1_30?: DashboardBalance | undefined;
    overdue_31_60?: DashboardBalance | undefined;
    overdue_61_plus?: DashboardBalance | undefined;
    /** Each invoice enters the cohort once, at its first failed charge. */
    recovered?: number | undefined;
    retry_scheduled?: number | undefined;
    needs_follow_up?: number | undefined;
    as_of_day?: string | undefined;
}
export interface GetPrincipalDashboardFinanceSummaryRequest {
    context: RequestContext | undefined;
    school_year_id: ObjectId | undefined;
    start_date?: Date | undefined;
    end_date?: Date | undefined;
}
export interface GetPrincipalDashboardFinanceSummaryResponse {
    unpaid_invoice_count?: number | undefined;
    unpaid_outstanding_total?: number | undefined;
    overdue_30_plus_count?: number | undefined;
    paid_invoice_count?: number | undefined;
    /** Open invoices that are still unpaid but not yet overdue. */
    current_unpaid_invoice_count?: number | undefined;
    overdue_invoice_count?: number | undefined;
    revenue_in_range_total?: number | undefined;
    autopay_enabled_families?: number | undefined;
    autopay_total_families?: number | undefined;
    currency_code?: string | undefined;
    overdue_outstanding_total?: number | undefined;
}
/** Auto payment retry messages */
export interface GetFailedAutoPayInvoicesRequest {
    context: RequestContext | undefined;
}
export interface GetAutoPaymentAttemptsRequest {
    context: RequestContext | undefined;
    invoice_id: ObjectId | undefined;
}
export interface GetAutoPaymentAttemptsResponse {
    attempts: AutoPaymentAttempt[];
}
export interface ResetAutoPaymentForRetryRequest {
    context: RequestContext | undefined;
    invoice_id: ObjectId | undefined;
}
export interface QueueInvoiceRemindersRequest {
    context: RequestContext | undefined;
    submission_key?: string | undefined;
    invoice_ids: ObjectId[];
    template: PaymentReminderTemplate | undefined;
}
export interface GetPaymentReminderRunRequest {
    context: RequestContext | undefined;
    run_id: ObjectId | undefined;
}
/** Reusable manual invoice content. Recipients, payments and absolute dates are excluded. */
export interface InvoiceTemplateData {
    name?: string | undefined;
    title?: string | undefined;
    description?: string | undefined;
    items: InvoiceItem[];
    coupons: Coupon[];
    /** Absent means no due date. Zero means due on the school's local creation date. */
    due_in_days?: number | undefined;
}
export interface InvoiceTemplate {
    id: ObjectId | undefined;
    data: InvoiceTemplateData | undefined;
    /** Archived identities remain available to historical invoice filters. */
    deleted?: boolean | undefined;
}
export interface InvoiceTemplateIdRequest {
    context: RequestContext | undefined;
    template_id: ObjectId | undefined;
}
export interface ListInvoiceTemplatesRequest {
    context: RequestContext | undefined;
    per_page?: number | undefined;
    page?: number | undefined;
    include_deleted?: boolean | undefined;
}
export interface ListInvoiceTemplatesResponse {
    templates: InvoiceTemplate[];
    templates_count?: number | undefined;
}
export interface CreateInvoiceTemplateRequest {
    context: RequestContext | undefined;
    data: InvoiceTemplateData | undefined;
}
export interface UpdateInvoiceTemplateRequest {
    context: RequestContext | undefined;
    template_id: ObjectId | undefined;
    data: InvoiceTemplateData | undefined;
}
/** A present rule with no days means no due date; zero means the local creation day. */
export interface InvoiceTemplateDueDateRule {
    due_in_days?: number | undefined;
}
export interface CreateInvoiceFromTemplateRequest {
    context: RequestContext | undefined;
    title?: string | undefined;
    description?: string | undefined;
    show_hst?: boolean | undefined;
    disable_tax?: boolean | undefined;
    users: ObjectId[];
    families: ObjectId[];
    items: InvoiceItem[];
    coupons: Coupon[];
    due_date?: Date | undefined;
    school_year: ObjectId | undefined;
    template_id: ObjectId | undefined;
    /** Absent uses the explicit due_date. Presence confirms the template rule shown to the user. */
    template_due_date_rule?: InvoiceTemplateDueDateRule | undefined;
}
export interface CreateInvoiceForClassFromTemplateRequest {
    context: RequestContext | undefined;
    title?: string | undefined;
    description?: string | undefined;
    show_hst?: boolean | undefined;
    disable_tax?: boolean | undefined;
    homerooms: ObjectId[];
    courses: ObjectId[];
    items: InvoiceItem[];
    coupons: Coupon[];
    due_date?: Date | undefined;
    school_year: ObjectId | undefined;
    template_id: ObjectId | undefined;
    /** Absent uses the explicit due_date. Presence confirms the template rule shown to the user. */
    template_due_date_rule?: InvoiceTemplateDueDateRule | undefined;
}
export declare const AppendCommunicationBroadcastFeesRequest: MessageFns<AppendCommunicationBroadcastFeesRequest>;
export declare const Invoices: MessageFns<Invoices>;
export declare const GetInvoiceRequest: MessageFns<GetInvoiceRequest>;
export declare const GetInvoiceByNumberRequest: MessageFns<GetInvoiceByNumberRequest>;
export declare const GetUserInvoicesRequest: MessageFns<GetUserInvoicesRequest>;
export declare const GetUserInvoicesResponse: MessageFns<GetUserInvoicesResponse>;
export declare const GetFamilyInvoicesRequest: MessageFns<GetFamilyInvoicesRequest>;
export declare const GetParentInvoicesRequest: MessageFns<GetParentInvoicesRequest>;
export declare const StudentHasNoUnpaidInvoicesRequest: MessageFns<StudentHasNoUnpaidInvoicesRequest>;
export declare const StudentHasNoUnpaidInvoicesResponse: MessageFns<StudentHasNoUnpaidInvoicesResponse>;
export declare const ValidateStudentDeletionFinancialEligibilityRequest: MessageFns<ValidateStudentDeletionFinancialEligibilityRequest>;
export declare const DeleteStudentWaitlistInvoicesRequest: MessageFns<DeleteStudentWaitlistInvoicesRequest>;
export declare const ListInvoiceManagerRequest: MessageFns<ListInvoiceManagerRequest>;
export declare const ListInvoiceActivityRequest: MessageFns<ListInvoiceActivityRequest>;
export declare const ListInvoiceActivityResponse: MessageFns<ListInvoiceActivityResponse>;
export declare const MarkInvoiceViewedRequest: MessageFns<MarkInvoiceViewedRequest>;
export declare const SendInvoiceRemindersRequest: MessageFns<SendInvoiceRemindersRequest>;
export declare const SendInvoiceRemindersResponse: MessageFns<SendInvoiceRemindersResponse>;
export declare const CancelInvoicesRequest: MessageFns<CancelInvoicesRequest>;
export declare const ArchiveInvoicesRequest: MessageFns<ArchiveInvoicesRequest>;
export declare const AggregationResponse: MessageFns<AggregationResponse>;
export declare const ListInvoicesResponse: MessageFns<ListInvoicesResponse>;
export declare const IsInvoicePaidRequest: MessageFns<IsInvoicePaidRequest>;
export declare const IsInvoicePaidResponse: MessageFns<IsInvoicePaidResponse>;
export declare const CreateInvoiceRequest: MessageFns<CreateInvoiceRequest>;
export declare const CreateInvoicesResponse: MessageFns<CreateInvoicesResponse>;
export declare const CreateInvoiceForClassRequest: MessageFns<CreateInvoiceForClassRequest>;
export declare const GenerateInterviewFeeInvoiceRequest: MessageFns<GenerateInterviewFeeInvoiceRequest>;
export declare const GenerateWaitlistFeeInvoiceRequest: MessageFns<GenerateWaitlistFeeInvoiceRequest>;
export declare const GenerateRegistrationFeesInvoiceRequest: MessageFns<GenerateRegistrationFeesInvoiceRequest>;
export declare const CreateInvoiceForClassResponse: MessageFns<CreateInvoiceForClassResponse>;
export declare const UpdateInvoiceRequest: MessageFns<UpdateInvoiceRequest>;
export declare const UpdateInvoiceAutoPaymentRequest: MessageFns<UpdateInvoiceAutoPaymentRequest>;
export declare const ArchiveInvoiceRequest: MessageFns<ArchiveInvoiceRequest>;
export declare const UnarchiveInvoiceRequest: MessageFns<UnarchiveInvoiceRequest>;
export declare const GetAutoPayInvoicesReadyToChargeRequest: MessageFns<GetAutoPayInvoicesReadyToChargeRequest>;
export declare const SetAutoPayInvoiceStatusRequest: MessageFns<SetAutoPayInvoiceStatusRequest>;
export declare const GetFamilyTuitionInvoicesRequest: MessageFns<GetFamilyTuitionInvoicesRequest>;
export declare const GetStudentsWithUnpaidInvoicesRequest: MessageFns<GetStudentsWithUnpaidInvoicesRequest>;
export declare const GetStudentsWithUnpaidInvoicesResponse: MessageFns<GetStudentsWithUnpaidInvoicesResponse>;
export declare const GetStudentsWithReregistrationInvoicesRequest: MessageFns<GetStudentsWithReregistrationInvoicesRequest>;
export declare const GetStudentsWithReregistrationInvoicesResponse: MessageFns<GetStudentsWithReregistrationInvoicesResponse>;
export declare const GetNonPaidOnboardingInvoicesForStudentsRequest: MessageFns<GetNonPaidOnboardingInvoicesForStudentsRequest>;
export declare const GetNonPaidOnboardingInvoicesForStudentsResponse: MessageFns<GetNonPaidOnboardingInvoicesForStudentsResponse>;
export declare const StudentInvoices: MessageFns<StudentInvoices>;
export declare const GetOrgPaidBassemLabsFeesInPeriodRequest: MessageFns<GetOrgPaidBassemLabsFeesInPeriodRequest>;
export declare const GetOrgPaidBassemLabsFeesInPeriodResponse: MessageFns<GetOrgPaidBassemLabsFeesInPeriodResponse>;
export declare const UpsertOrganizationInvoiceRequest: MessageFns<UpsertOrganizationInvoiceRequest>;
export declare const GetLatestOrganizationInvoiceRequest: MessageFns<GetLatestOrganizationInvoiceRequest>;
export declare const GetOrganizationInvoicesRequest: MessageFns<GetOrganizationInvoicesRequest>;
export declare const GetAllOrganizationInvoicesRequest: MessageFns<GetAllOrganizationInvoicesRequest>;
export declare const GetDashboardCollectionsRequest: MessageFns<GetDashboardCollectionsRequest>;
export declare const DashboardCollectionMonth: MessageFns<DashboardCollectionMonth>;
export declare const DashboardBalance: MessageFns<DashboardBalance>;
export declare const GetDashboardCollectionsResponse: MessageFns<GetDashboardCollectionsResponse>;
export declare const GetPrincipalDashboardFinanceSummaryRequest: MessageFns<GetPrincipalDashboardFinanceSummaryRequest>;
export declare const GetPrincipalDashboardFinanceSummaryResponse: MessageFns<GetPrincipalDashboardFinanceSummaryResponse>;
export declare const GetFailedAutoPayInvoicesRequest: MessageFns<GetFailedAutoPayInvoicesRequest>;
export declare const GetAutoPaymentAttemptsRequest: MessageFns<GetAutoPaymentAttemptsRequest>;
export declare const GetAutoPaymentAttemptsResponse: MessageFns<GetAutoPaymentAttemptsResponse>;
export declare const ResetAutoPaymentForRetryRequest: MessageFns<ResetAutoPaymentForRetryRequest>;
export declare const QueueInvoiceRemindersRequest: MessageFns<QueueInvoiceRemindersRequest>;
export declare const GetPaymentReminderRunRequest: MessageFns<GetPaymentReminderRunRequest>;
export declare const InvoiceTemplateData: MessageFns<InvoiceTemplateData>;
export declare const InvoiceTemplate: MessageFns<InvoiceTemplate>;
export declare const InvoiceTemplateIdRequest: MessageFns<InvoiceTemplateIdRequest>;
export declare const ListInvoiceTemplatesRequest: MessageFns<ListInvoiceTemplatesRequest>;
export declare const ListInvoiceTemplatesResponse: MessageFns<ListInvoiceTemplatesResponse>;
export declare const CreateInvoiceTemplateRequest: MessageFns<CreateInvoiceTemplateRequest>;
export declare const UpdateInvoiceTemplateRequest: MessageFns<UpdateInvoiceTemplateRequest>;
export declare const InvoiceTemplateDueDateRule: MessageFns<InvoiceTemplateDueDateRule>;
export declare const CreateInvoiceFromTemplateRequest: MessageFns<CreateInvoiceFromTemplateRequest>;
export declare const CreateInvoiceForClassFromTemplateRequest: MessageFns<CreateInvoiceForClassFromTemplateRequest>;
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

import { BinaryReader, BinaryWriter } from "@bufbuild/protobuf/wire";
import { DayOfWeek } from "../google/type/dayofweek";
import { StudentGrade } from "../user_service/student";
import { ObjectId } from "../utils/object_id";
import { RequestContext } from "../utils/request_context";
import { OnboardingStepName, OnboardingStepsStatus } from "./onboarding_steps";
import { Currency, DirectoryProviderType, Organization, OrganizationEmailBranding, SchoolYear } from "./organization";
export declare const protobufPackage = "organization_service";
export declare enum OrganizationHostingRegion {
    ORGANIZATION_HOSTING_REGION_UNSPECIFIED = "ORGANIZATION_HOSTING_REGION_UNSPECIFIED",
    ORGANIZATION_HOSTING_REGION_US = "ORGANIZATION_HOSTING_REGION_US",
    ORGANIZATION_HOSTING_REGION_CA = "ORGANIZATION_HOSTING_REGION_CA",
    UNRECOGNIZED = "UNRECOGNIZED"
}
export declare function organizationHostingRegionFromJSON(object: any): OrganizationHostingRegion;
export declare function organizationHostingRegionToJSON(object: OrganizationHostingRegion): string;
export declare function organizationHostingRegionToNumber(object: OrganizationHostingRegion): number;
export declare enum ReregistrationPhase {
    REREGISTRATION_PHASE_SETUP_STUDENTS = "REREGISTRATION_PHASE_SETUP_STUDENTS",
    REREGISTRATION_PHASE_RESET_CUSTOM_FIELDS = "REREGISTRATION_PHASE_RESET_CUSTOM_FIELDS",
    REREGISTRATION_PHASE_SEND_EMAILS = "REREGISTRATION_PHASE_SEND_EMAILS",
    UNRECOGNIZED = "UNRECOGNIZED"
}
export declare function reregistrationPhaseFromJSON(object: any): ReregistrationPhase;
export declare function reregistrationPhaseToJSON(object: ReregistrationPhase): string;
export declare function reregistrationPhaseToNumber(object: ReregistrationPhase): number;
export declare enum ReregistrationPhaseStatus {
    REREGISTRATION_PHASE_STATUS_PENDING = "REREGISTRATION_PHASE_STATUS_PENDING",
    REREGISTRATION_PHASE_STATUS_RUNNING = "REREGISTRATION_PHASE_STATUS_RUNNING",
    REREGISTRATION_PHASE_STATUS_FAILED = "REREGISTRATION_PHASE_STATUS_FAILED",
    REREGISTRATION_PHASE_STATUS_SUCCEEDED = "REREGISTRATION_PHASE_STATUS_SUCCEEDED",
    UNRECOGNIZED = "UNRECOGNIZED"
}
export declare function reregistrationPhaseStatusFromJSON(object: any): ReregistrationPhaseStatus;
export declare function reregistrationPhaseStatusToJSON(object: ReregistrationPhaseStatus): string;
export declare function reregistrationPhaseStatusToNumber(object: ReregistrationPhaseStatus): number;
export declare enum ReregistrationPreparationStep {
    REREGISTRATION_PREPARATION_STEP_CONFIRM_COMING_SCHOOL_YEAR = "REREGISTRATION_PREPARATION_STEP_CONFIRM_COMING_SCHOOL_YEAR",
    REREGISTRATION_PREPARATION_STEP_REVIEW_STUDENT_CUSTOM_FIELDS = "REREGISTRATION_PREPARATION_STEP_REVIEW_STUDENT_CUSTOM_FIELDS",
    REREGISTRATION_PREPARATION_STEP_REVIEW_GRADE_FEES = "REREGISTRATION_PREPARATION_STEP_REVIEW_GRADE_FEES",
    REREGISTRATION_PREPARATION_STEP_REVIEW_TUITION_SETUP = "REREGISTRATION_PREPARATION_STEP_REVIEW_TUITION_SETUP",
    REREGISTRATION_PREPARATION_STEP_REVIEW_EMAIL_TEMPLATES = "REREGISTRATION_PREPARATION_STEP_REVIEW_EMAIL_TEMPLATES",
    REREGISTRATION_PREPARATION_STEP_REVIEW_CRITICAL_BLOCKERS = "REREGISTRATION_PREPARATION_STEP_REVIEW_CRITICAL_BLOCKERS",
    REREGISTRATION_PREPARATION_STEP_FINAL_CONFIRMATION = "REREGISTRATION_PREPARATION_STEP_FINAL_CONFIRMATION",
    UNRECOGNIZED = "UNRECOGNIZED"
}
export declare function reregistrationPreparationStepFromJSON(object: any): ReregistrationPreparationStep;
export declare function reregistrationPreparationStepToJSON(object: ReregistrationPreparationStep): string;
export declare function reregistrationPreparationStepToNumber(object: ReregistrationPreparationStep): number;
export declare enum StartSchoolYearPhase {
    START_SCHOOL_YEAR_PHASE_ACTIVATE_ACCOUNTS = "START_SCHOOL_YEAR_PHASE_ACTIVATE_ACCOUNTS",
    START_SCHOOL_YEAR_PHASE_SWITCH_ACTIVE_SCHOOL_YEAR = "START_SCHOOL_YEAR_PHASE_SWITCH_ACTIVE_SCHOOL_YEAR",
    /** @deprecated */
    START_SCHOOL_YEAR_PHASE_SEND_EMAILS = "START_SCHOOL_YEAR_PHASE_SEND_EMAILS",
    START_SCHOOL_YEAR_PHASE_ARCHIVE_LMS_CLASSES = "START_SCHOOL_YEAR_PHASE_ARCHIVE_LMS_CLASSES",
    UNRECOGNIZED = "UNRECOGNIZED"
}
export declare function startSchoolYearPhaseFromJSON(object: any): StartSchoolYearPhase;
export declare function startSchoolYearPhaseToJSON(object: StartSchoolYearPhase): string;
export declare function startSchoolYearPhaseToNumber(object: StartSchoolYearPhase): number;
export declare enum StartSchoolYearPhaseStatus {
    START_SCHOOL_YEAR_PHASE_STATUS_PENDING = "START_SCHOOL_YEAR_PHASE_STATUS_PENDING",
    START_SCHOOL_YEAR_PHASE_STATUS_RUNNING = "START_SCHOOL_YEAR_PHASE_STATUS_RUNNING",
    START_SCHOOL_YEAR_PHASE_STATUS_FAILED = "START_SCHOOL_YEAR_PHASE_STATUS_FAILED",
    START_SCHOOL_YEAR_PHASE_STATUS_SUCCEEDED = "START_SCHOOL_YEAR_PHASE_STATUS_SUCCEEDED",
    UNRECOGNIZED = "UNRECOGNIZED"
}
export declare function startSchoolYearPhaseStatusFromJSON(object: any): StartSchoolYearPhaseStatus;
export declare function startSchoolYearPhaseStatusToJSON(object: StartSchoolYearPhaseStatus): string;
export declare function startSchoolYearPhaseStatusToNumber(object: StartSchoolYearPhaseStatus): number;
export declare enum OrganizationProvisioningPhase {
    ORGANIZATION_PROVISIONING_PHASE_RESERVED = "ORGANIZATION_PROVISIONING_PHASE_RESERVED",
    ORGANIZATION_PROVISIONING_PHASE_ORGANIZATION_READY = "ORGANIZATION_PROVISIONING_PHASE_ORGANIZATION_READY",
    ORGANIZATION_PROVISIONING_PHASE_COMPLETED = "ORGANIZATION_PROVISIONING_PHASE_COMPLETED",
    UNRECOGNIZED = "UNRECOGNIZED"
}
export declare function organizationProvisioningPhaseFromJSON(object: any): OrganizationProvisioningPhase;
export declare function organizationProvisioningPhaseToJSON(object: OrganizationProvisioningPhase): string;
export declare function organizationProvisioningPhaseToNumber(object: OrganizationProvisioningPhase): number;
export declare enum OrganizationSetupInvitationState {
    ORGANIZATION_SETUP_INVITATION_STATE_PENDING = "ORGANIZATION_SETUP_INVITATION_STATE_PENDING",
    ORGANIZATION_SETUP_INVITATION_STATE_QUEUED = "ORGANIZATION_SETUP_INVITATION_STATE_QUEUED",
    ORGANIZATION_SETUP_INVITATION_STATE_FAILED = "ORGANIZATION_SETUP_INVITATION_STATE_FAILED",
    UNRECOGNIZED = "UNRECOGNIZED"
}
export declare function organizationSetupInvitationStateFromJSON(object: any): OrganizationSetupInvitationState;
export declare function organizationSetupInvitationStateToJSON(object: OrganizationSetupInvitationState): string;
export declare function organizationSetupInvitationStateToNumber(object: OrganizationSetupInvitationState): number;
export declare enum CanadianOrganizationRouteAction {
    CANADIAN_ORGANIZATION_ROUTE_ACTION_UNSPECIFIED = "CANADIAN_ORGANIZATION_ROUTE_ACTION_UNSPECIFIED",
    CANADIAN_ORGANIZATION_ROUTE_ACTION_RESERVE = "CANADIAN_ORGANIZATION_ROUTE_ACTION_RESERVE",
    CANADIAN_ORGANIZATION_ROUTE_ACTION_ACTIVATE = "CANADIAN_ORGANIZATION_ROUTE_ACTION_ACTIVATE",
    UNRECOGNIZED = "UNRECOGNIZED"
}
export declare function canadianOrganizationRouteActionFromJSON(object: any): CanadianOrganizationRouteAction;
export declare function canadianOrganizationRouteActionToJSON(object: CanadianOrganizationRouteAction): string;
export declare function canadianOrganizationRouteActionToNumber(object: CanadianOrganizationRouteAction): number;
/** Request to fetch an organization by its ID */
export interface GetOrganizationRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
}
/** Request to fetch an organization by domain */
export interface GetOrganizationByDomainRequest {
    context: RequestContext | undefined;
    domain?: string | undefined;
}
/** Request to unsafely fetch an organization by ID */
export interface UnsafeGetOrganizationByOrganizationIdRequest {
    organization_id: ObjectId | undefined;
}
/** Request to unsafely fetch an organization by domain */
export interface UnsafeGetOrganizationByDomainRequest {
    domain?: string | undefined;
}
/** Request to rename an organization */
export interface RenameOrganizationRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
    new_name?: string | undefined;
}
export interface ChangeOrganizationLoginIdRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
    current_login_id?: string | undefined;
    new_login_id?: string | undefined;
}
export interface ListOrganizationLoginAliasesResponse {
    login_ids: string[];
}
/** Request to update the default domain of an organization */
export interface UpdateDefaultDomainRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
    new_default_domain?: string | undefined;
}
/** Request to add a domain to an organization */
export interface AddDomainRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
    new_domain?: string | undefined;
}
/** Request to remove a domain from an organization */
export interface RemoveDomainRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
    remove_domain?: string | undefined;
}
/** Request to update organization main settings */
export interface UpdateOrganizationSettingsRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
    name?: string | undefined;
    domains: string[];
    default_domain?: string | undefined;
    country_code?: string | undefined;
    currency?: Currency | undefined;
    main_address?: string | undefined;
    weekend_days: DayOfWeek[];
    timezone?: string | undefined;
}
export interface UpdateOrganizationLogoRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
    file_name?: string | undefined;
    aws_s3_file_location?: string | undefined;
}
export interface DeleteOrganizationLogoRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
}
export interface DisableStudentDirectoryAccountsRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
}
export interface UpdateOrganizationAutoPayRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
    auto_pay_disabled?: boolean | undefined;
}
export interface UpdateAutoPayRetryConfigRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
    max_retries?: number | undefined;
    retry_interval_hours?: number | undefined;
}
/** Request to fetch all organizations */
export interface GetOrganizationsRequest {
    context: RequestContext | undefined;
}
/** Response containing a list of organizations */
export interface GetOrganizationsResponse {
    organizations: Organization[];
}
export interface GetSchoolYearsRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
}
export interface GetSchoolYearRequest {
    context: RequestContext | undefined;
    school_year_id: ObjectId | undefined;
}
export interface GetSchoolYearsResponse {
    school_years: SchoolYear[];
}
export interface CreateSchoolYearRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
    name?: string | undefined;
    start_date: Date | undefined;
    end_date: Date | undefined;
}
export interface UpdateSchoolYearRegistrationStatusRequest {
    context: RequestContext | undefined;
    school_year_id: ObjectId | undefined;
    new_registration_status?: boolean | undefined;
}
export interface UpdateSchoolYearRequest {
    context: RequestContext | undefined;
    school_year_id: ObjectId | undefined;
    name?: string | undefined;
    is_open_for_registration?: boolean | undefined;
    /** Grades that are open for registration in this school year. */
    open_grades: StudentGrade[];
    start_date: Date | undefined;
    end_date: Date | undefined;
}
export interface GetSchoolYearOpenGradesRequest {
    context: RequestContext | undefined;
    school_year_id: ObjectId | undefined;
}
export interface GetSchoolYearOpenGradesResponse {
    open_grades: StudentGrade[];
}
export interface CreateSchoolYearResponse {
    school_years: SchoolYear[];
}
export interface StartSchoolYearRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
}
export interface GetOrganizationByStripeRequest {
    stripe_account_id?: string | undefined;
}
export interface HasLinkedStripeAccountResponse {
    linked?: boolean | undefined;
}
export interface UpdateStripeIdRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
    stripe_acount_id?: string | undefined;
}
export interface UpdateOrganizationStripePaymentInfoRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
    stripe_payouts_enabled?: boolean | undefined;
    stripe_details_submitted?: boolean | undefined;
    stripe_charges_enabled?: boolean | undefined;
}
export interface GetOrganizationByLoginIdRequest {
    context: RequestContext | undefined;
    login_id?: string | undefined;
}
export interface ResolveOrganizationRouteRequest {
    login_id?: string | undefined;
}
export interface ResolveOrganizationRouteResponse {
    /** Absent when the directory confirms that no active route exists. */
    region?: OrganizationHostingRegion | undefined;
}
export interface OrganizationLoginIdentity {
    organization_id: ObjectId | undefined;
    login_id?: string | undefined;
    name?: string | undefined;
}
export interface GetOrganizationsByIdRequest {
    context: RequestContext | undefined;
    organization_ids: ObjectId[];
}
export interface GetOrganizationOnboardingStepsStatusRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
}
export interface GetAllOrganizationsOnboardingStepsStatusRequest {
    context: RequestContext | undefined;
}
export interface GetAllOrganizationsOnboardingStepsStatusResponse {
    orgs_onboarding_steps_status: OnboardingStepsStatus[];
}
export interface MarkOnboardingStepAsCompletedRequest {
    context: RequestContext | undefined;
    step_name?: OnboardingStepName | undefined;
}
export interface UpdateInvoiceSettingsRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
    disable_tax?: boolean | undefined;
    hst_number?: string | undefined;
}
export interface GetDirectoryProviderRequest {
    context: RequestContext | undefined;
}
export interface GetDirectoryProviderResponse {
    provider_type?: DirectoryProviderType | undefined;
}
export interface ReregistrationPreparationStepState {
    step?: ReregistrationPreparationStep | undefined;
    completed?: boolean | undefined;
    completed_by?: ObjectId | undefined;
    completed_at?: Date | undefined;
    validation_message?: string | undefined;
}
export interface ReregistrationPreparation {
    id: ObjectId | undefined;
    organization_id: ObjectId | undefined;
    active_school_year_id: ObjectId | undefined;
    coming_school_year_id: ObjectId | undefined;
    is_complete?: boolean | undefined;
    steps: ReregistrationPreparationStepState[];
    created_at: Date | undefined;
    updated_at: Date | undefined;
}
export interface GetCurrentReregistrationPreparationRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
}
export interface CompleteReregistrationPreparationStepRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
    step?: ReregistrationPreparationStep | undefined;
}
export interface ReregistrationRun {
    id: ObjectId | undefined;
    organization_id: ObjectId | undefined;
    active_school_year_id: ObjectId | undefined;
    coming_school_year_id: ObjectId | undefined;
    requested_by?: ObjectId | undefined;
    phase?: ReregistrationPhase | undefined;
    current_phase_status?: ReregistrationPhaseStatus | undefined;
    created_at: Date | undefined;
    updated_at: Date | undefined;
}
export interface GetCurrentReregistrationRunRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
}
export interface GetCurrentReregistrationRunResponse {
    run?: ReregistrationRun | undefined;
}
export interface StartCurrentReregistrationPhaseRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
    phase?: ReregistrationPhase | undefined;
}
export interface StartSchoolYearRun {
    id: ObjectId | undefined;
    organization_id: ObjectId | undefined;
    active_school_year_id: ObjectId | undefined;
    target_school_year_id: ObjectId | undefined;
    requested_by?: ObjectId | undefined;
    phase?: StartSchoolYearPhase | undefined;
    current_phase_status?: StartSchoolYearPhaseStatus | undefined;
    created_at: Date | undefined;
    updated_at: Date | undefined;
}
export interface GetCurrentStartSchoolYearRunRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
}
export interface GetCurrentStartSchoolYearRunResponse {
    run?: StartSchoolYearRun | undefined;
}
export interface StartCurrentStartSchoolYearPhaseRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
    phase?: StartSchoolYearPhase | undefined;
}
export interface GetOrganizationEmailBrandingRequest {
    context: RequestContext | undefined;
}
/** Read-only preparation data scoped to the caller's organization; excludes fees and directory credentials. */
export interface OrganizationEmailContext {
    organization: ObjectId | undefined;
    name?: string | undefined;
    login_id?: string | undefined;
    timezone?: string | undefined;
    active_school_year: ObjectId | undefined;
    logo_url?: string | undefined;
    branding: OrganizationEmailBranding | undefined;
    /** Currency label for payment reminder amounts; no account or provider credentials. */
    account_currency?: Currency | undefined;
}
export interface UpdateOrganizationEmailBrandingRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
    /** Omitted colors restore the neutral layout defaults. */
    header_background_color?: string | undefined;
    header_border_color?: string | undefined;
}
export interface FirstOrganizationAdminInput {
    first_name?: string | undefined;
    last_name?: string | undefined;
    school_email?: string | undefined;
    gender?: string | undefined;
    date_of_birth?: string | undefined;
    phone_number?: string | undefined;
}
export interface OrganizationProvisioning {
    request_id?: string | undefined;
    organization_id: ObjectId | undefined;
    administrator_id: ObjectId | undefined;
    administrator: FirstOrganizationAdminInput | undefined;
    phase?: OrganizationProvisioningPhase | undefined;
    invitation_state?: OrganizationSetupInvitationState | undefined;
    organization_name?: string | undefined;
    login_id?: string | undefined;
    domain?: string | undefined;
    active_school_year_id: ObjectId | undefined;
}
export interface ProvisionOrganizationRequest {
    context: RequestContext | undefined;
    request_id?: string | undefined;
    organization_name?: string | undefined;
    login_id?: string | undefined;
    domain?: string | undefined;
    administrator: FirstOrganizationAdminInput | undefined;
}
export interface WriteCanadianOrganizationRouteRequest {
    login_id?: string | undefined;
    organization_id: ObjectId | undefined;
    action?: CanadianOrganizationRouteAction | undefined;
    issued_at_unix_seconds?: number | undefined;
    signature?: string | undefined;
}
export interface WriteCanadianOrganizationRouteResponse {
}
export interface GetOrganizationProvisioningRequest {
    context: RequestContext | undefined;
    request_id?: string | undefined;
}
export interface SendOrganizationSetupInvitationRequest {
    context: RequestContext | undefined;
    organization_id: ObjectId | undefined;
}
export declare const GetOrganizationRequest: MessageFns<GetOrganizationRequest>;
export declare const GetOrganizationByDomainRequest: MessageFns<GetOrganizationByDomainRequest>;
export declare const UnsafeGetOrganizationByOrganizationIdRequest: MessageFns<UnsafeGetOrganizationByOrganizationIdRequest>;
export declare const UnsafeGetOrganizationByDomainRequest: MessageFns<UnsafeGetOrganizationByDomainRequest>;
export declare const RenameOrganizationRequest: MessageFns<RenameOrganizationRequest>;
export declare const ChangeOrganizationLoginIdRequest: MessageFns<ChangeOrganizationLoginIdRequest>;
export declare const ListOrganizationLoginAliasesResponse: MessageFns<ListOrganizationLoginAliasesResponse>;
export declare const UpdateDefaultDomainRequest: MessageFns<UpdateDefaultDomainRequest>;
export declare const AddDomainRequest: MessageFns<AddDomainRequest>;
export declare const RemoveDomainRequest: MessageFns<RemoveDomainRequest>;
export declare const UpdateOrganizationSettingsRequest: MessageFns<UpdateOrganizationSettingsRequest>;
export declare const UpdateOrganizationLogoRequest: MessageFns<UpdateOrganizationLogoRequest>;
export declare const DeleteOrganizationLogoRequest: MessageFns<DeleteOrganizationLogoRequest>;
export declare const DisableStudentDirectoryAccountsRequest: MessageFns<DisableStudentDirectoryAccountsRequest>;
export declare const UpdateOrganizationAutoPayRequest: MessageFns<UpdateOrganizationAutoPayRequest>;
export declare const UpdateAutoPayRetryConfigRequest: MessageFns<UpdateAutoPayRetryConfigRequest>;
export declare const GetOrganizationsRequest: MessageFns<GetOrganizationsRequest>;
export declare const GetOrganizationsResponse: MessageFns<GetOrganizationsResponse>;
export declare const GetSchoolYearsRequest: MessageFns<GetSchoolYearsRequest>;
export declare const GetSchoolYearRequest: MessageFns<GetSchoolYearRequest>;
export declare const GetSchoolYearsResponse: MessageFns<GetSchoolYearsResponse>;
export declare const CreateSchoolYearRequest: MessageFns<CreateSchoolYearRequest>;
export declare const UpdateSchoolYearRegistrationStatusRequest: MessageFns<UpdateSchoolYearRegistrationStatusRequest>;
export declare const UpdateSchoolYearRequest: MessageFns<UpdateSchoolYearRequest>;
export declare const GetSchoolYearOpenGradesRequest: MessageFns<GetSchoolYearOpenGradesRequest>;
export declare const GetSchoolYearOpenGradesResponse: MessageFns<GetSchoolYearOpenGradesResponse>;
export declare const CreateSchoolYearResponse: MessageFns<CreateSchoolYearResponse>;
export declare const StartSchoolYearRequest: MessageFns<StartSchoolYearRequest>;
export declare const GetOrganizationByStripeRequest: MessageFns<GetOrganizationByStripeRequest>;
export declare const HasLinkedStripeAccountResponse: MessageFns<HasLinkedStripeAccountResponse>;
export declare const UpdateStripeIdRequest: MessageFns<UpdateStripeIdRequest>;
export declare const UpdateOrganizationStripePaymentInfoRequest: MessageFns<UpdateOrganizationStripePaymentInfoRequest>;
export declare const GetOrganizationByLoginIdRequest: MessageFns<GetOrganizationByLoginIdRequest>;
export declare const ResolveOrganizationRouteRequest: MessageFns<ResolveOrganizationRouteRequest>;
export declare const ResolveOrganizationRouteResponse: MessageFns<ResolveOrganizationRouteResponse>;
export declare const OrganizationLoginIdentity: MessageFns<OrganizationLoginIdentity>;
export declare const GetOrganizationsByIdRequest: MessageFns<GetOrganizationsByIdRequest>;
export declare const GetOrganizationOnboardingStepsStatusRequest: MessageFns<GetOrganizationOnboardingStepsStatusRequest>;
export declare const GetAllOrganizationsOnboardingStepsStatusRequest: MessageFns<GetAllOrganizationsOnboardingStepsStatusRequest>;
export declare const GetAllOrganizationsOnboardingStepsStatusResponse: MessageFns<GetAllOrganizationsOnboardingStepsStatusResponse>;
export declare const MarkOnboardingStepAsCompletedRequest: MessageFns<MarkOnboardingStepAsCompletedRequest>;
export declare const UpdateInvoiceSettingsRequest: MessageFns<UpdateInvoiceSettingsRequest>;
export declare const GetDirectoryProviderRequest: MessageFns<GetDirectoryProviderRequest>;
export declare const GetDirectoryProviderResponse: MessageFns<GetDirectoryProviderResponse>;
export declare const ReregistrationPreparationStepState: MessageFns<ReregistrationPreparationStepState>;
export declare const ReregistrationPreparation: MessageFns<ReregistrationPreparation>;
export declare const GetCurrentReregistrationPreparationRequest: MessageFns<GetCurrentReregistrationPreparationRequest>;
export declare const CompleteReregistrationPreparationStepRequest: MessageFns<CompleteReregistrationPreparationStepRequest>;
export declare const ReregistrationRun: MessageFns<ReregistrationRun>;
export declare const GetCurrentReregistrationRunRequest: MessageFns<GetCurrentReregistrationRunRequest>;
export declare const GetCurrentReregistrationRunResponse: MessageFns<GetCurrentReregistrationRunResponse>;
export declare const StartCurrentReregistrationPhaseRequest: MessageFns<StartCurrentReregistrationPhaseRequest>;
export declare const StartSchoolYearRun: MessageFns<StartSchoolYearRun>;
export declare const GetCurrentStartSchoolYearRunRequest: MessageFns<GetCurrentStartSchoolYearRunRequest>;
export declare const GetCurrentStartSchoolYearRunResponse: MessageFns<GetCurrentStartSchoolYearRunResponse>;
export declare const StartCurrentStartSchoolYearPhaseRequest: MessageFns<StartCurrentStartSchoolYearPhaseRequest>;
export declare const GetOrganizationEmailBrandingRequest: MessageFns<GetOrganizationEmailBrandingRequest>;
export declare const OrganizationEmailContext: MessageFns<OrganizationEmailContext>;
export declare const UpdateOrganizationEmailBrandingRequest: MessageFns<UpdateOrganizationEmailBrandingRequest>;
export declare const FirstOrganizationAdminInput: MessageFns<FirstOrganizationAdminInput>;
export declare const OrganizationProvisioning: MessageFns<OrganizationProvisioning>;
export declare const ProvisionOrganizationRequest: MessageFns<ProvisionOrganizationRequest>;
export declare const WriteCanadianOrganizationRouteRequest: MessageFns<WriteCanadianOrganizationRouteRequest>;
export declare const WriteCanadianOrganizationRouteResponse: MessageFns<WriteCanadianOrganizationRouteResponse>;
export declare const GetOrganizationProvisioningRequest: MessageFns<GetOrganizationProvisioningRequest>;
export declare const SendOrganizationSetupInvitationRequest: MessageFns<SendOrganizationSetupInvitationRequest>;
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

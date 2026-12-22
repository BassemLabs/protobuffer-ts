import { BinaryReader, BinaryWriter } from "@bufbuild/protobuf/wire";
import { DayOfWeek } from "../google/type/dayofweek";
import { AWSFile } from "../utils/aws_file";
import { ObjectId } from "../utils/object_id";
import { OnboardingSettings } from "./onboarding_settings";
import { InvoiceSettings } from "./organization_invoice_settings";
import { OrganizationProfileSettings } from "./organization_profile_settings";
export declare const protobufPackage = "organization_service";
export declare enum OrganizationProductAccess {
    SMS_ONLY = "SMS_ONLY",
    LMS_ONLY = "LMS_ONLY",
    SMS_AND_LMS = "SMS_AND_LMS",
    UNRECOGNIZED = "UNRECOGNIZED"
}
export declare function organizationProductAccessFromJSON(object: any): OrganizationProductAccess;
export declare function organizationProductAccessToJSON(object: OrganizationProductAccess): string;
export declare function organizationProductAccessToNumber(object: OrganizationProductAccess): number;
export declare enum Currency {
    USD = "USD",
    CAD = "CAD",
    UNRECOGNIZED = "UNRECOGNIZED"
}
export declare function currencyFromJSON(object: any): Currency;
export declare function currencyToJSON(object: Currency): string;
export declare function currencyToNumber(object: Currency): number;
export declare enum DirectoryProviderType {
    GOOGLE_WORKSPACE = "GOOGLE_WORKSPACE",
    MICROSOFT_365 = "MICROSOFT_365",
    SELF_HOSTED_LDAP = "SELF_HOSTED_LDAP",
    UNRECOGNIZED = "UNRECOGNIZED"
}
export declare function directoryProviderTypeFromJSON(object: any): DirectoryProviderType;
export declare function directoryProviderTypeToJSON(object: DirectoryProviderType): string;
export declare function directoryProviderTypeToNumber(object: DirectoryProviderType): number;
export interface Organization {
    id: ObjectId | undefined;
    name?: string | undefined;
    default_domain?: string | undefined;
    domains: string[];
    organization_profile_settings: OrganizationProfileSettings | undefined;
    onboarding_settings: OnboardingSettings | undefined;
    active_school_year: SchoolYear | undefined;
    coming_school_year?: SchoolYear | undefined;
    opened_reregistration_for_coming_school_year?: boolean | undefined;
    country_code?: string | undefined;
    payment_information: PaymentInformation | undefined;
    invoice_settings: InvoiceSettings | undefined;
    login_id?: string | undefined;
    main_address?: string | undefined;
    weekend_days: DayOfWeek[];
    timezone?: string | undefined;
    directory_provider?: DirectoryProviderType | undefined;
    logo?: AWSFile | undefined;
    /**
     * False permanently disables student directory accounts and external LMS providers; teacher directory accounts remain enabled.
     * Required by the application. Preserve wire presence so consumers reject missing values instead of decoding false.
     */
    student_directory_accounts_enabled?: boolean | undefined;
    /** Missing on older servers means SMS only. Independent of external LMS providers. */
    product_access?: OrganizationProductAccess | undefined;
}
export interface SchoolYear {
    id: ObjectId | undefined;
    organization_id: ObjectId | undefined;
    name?: string | undefined;
    start_date: Date | undefined;
    end_date: Date | undefined;
    is_open_for_registration?: boolean | undefined;
}
export interface PaymentInformation {
    stripe_account_id?: string | undefined;
    account_currency?: Currency | undefined;
    stripe_payouts_enabled?: boolean | undefined;
    stripe_details_submitted?: boolean | undefined;
    stripe_charges_enabled?: boolean | undefined;
    /** If true, autopay is disabled organization-wide (will override family & invoice auto pay settings) */
    auto_pay_disabled?: boolean | undefined;
    /** Auto payment retry configuratio */
    auto_pay_retry_config: AutoPayRetryConfig | undefined;
}
/** Configuration for auto-payment retry behavior */
export interface AutoPayRetryConfig {
    /** Maximum number of retry attempts (default: 3, max: 10) */
    max_retries?: number | undefined;
    /** Retry interval in hours - retries every N hours until max_retries (default: 24) */
    retry_interval_hours?: number | undefined;
}
/** Optional email header colors; identity comes from Organization. */
export interface OrganizationEmailBranding {
    header_background_color?: string | undefined;
    header_border_color?: string | undefined;
}
export declare const Organization: MessageFns<Organization>;
export declare const SchoolYear: MessageFns<SchoolYear>;
export declare const PaymentInformation: MessageFns<PaymentInformation>;
export declare const AutoPayRetryConfig: MessageFns<AutoPayRetryConfig>;
export declare const OrganizationEmailBranding: MessageFns<OrganizationEmailBranding>;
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

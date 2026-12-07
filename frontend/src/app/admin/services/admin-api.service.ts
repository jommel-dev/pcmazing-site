import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { APP_CONFIG } from '../../core/config/app-config';
import {
  TimeClockLocationPayload,
  TimeClockStatus,
} from '../../core/services/time-clock-api.service';

export type { TimeClockStatus } from '../../core/services/time-clock-api.service';
import {
  DashboardDetailMetric,
  DashboardDetails,
  DashboardOverview,
  DashboardPeriod,
} from '../data/dashboard.types';
import { AdminAuthService } from './admin-auth.service';

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

interface ListResponse<T> {
  success: boolean;
  data: T[];
  meta: PaginationMeta;
}

interface ItemResponse<T> {
  success: boolean;
  data: T;
}

export interface ContactInquiry {
  id: number;
  fullName: string;
  email: string;
  phone: string | null;
  serviceInterest: string;
  message: string;
  status: string;
  adminNotes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CustomerReview {
  id: number;
  fullName: string;
  email: string | null;
  company: string | null;
  rating: number;
  title: string | null;
  message: string;
  status: string;
  isPublished: boolean;
  publishedAt: string | null;
  adminNotes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface DemoRequest {
  id: number;
  fullName: string;
  email: string;
  phone: string | null;
  company: string | null;
  serviceInterest: string | null;
  preferredDate: string | null;
  preferredTime: string | null;
  message: string | null;
  status: string;
  followUpNotes: string | null;
  followedUpAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export type CompanyExpenseCategory = string;

export type CompanyExpensePaymentMethod = 'cash' | 'bank' | 'gcash' | 'card' | 'other';

export type CompanyExpenseStatus = 'planned' | 'paid';

export interface CompanyExpenseAttachment {
  id: number;
  expenseId: number;
  fileName: string;
  fileUrl: string;
  mimeType: string;
  fileSize: number;
  kind: 'receipt' | 'file';
  createdAt: string;
}

export interface CompanyExpense {
  id: number;
  title: string;
  amount: number;
  expenseDate: string;
  category: CompanyExpenseCategory;
  categoryLabel: string;
  vendor: string | null;
  paymentMethod: CompanyExpensePaymentMethod;
  status: CompanyExpenseStatus;
  notes: string | null;
  createdBy: number | null;
  createdAt: string;
  updatedAt: string;
  attachments?: CompanyExpenseAttachment[];
  attachmentCount?: number;
}

export interface CompanyExpenseCalendar {
  items: CompanyExpense[];
  totals: {
    amount: number;
    paidAmount: number;
    plannedAmount: number;
    count: number;
  };
  categories: Array<{
    key: CompanyExpenseCategory;
    label: string;
    amount: number;
    count: number;
    color: string;
  }>;
  range: { from: string; to: string };
}

export interface CompanyExpenseCategorySuggestion {
  key: string;
  label: string;
  source: 'preset' | 'used';
}

export interface CompanyExpensePayload {
  title: string;
  amount: number;
  expenseDate: string;
  category: string;
  vendor?: string;
  paymentMethod?: CompanyExpensePaymentMethod;
  status?: CompanyExpenseStatus;
  notes?: string;
}

export interface MaterialItem {
  id: number;
  materialCode: string | null;
  materialName: string;
  brandName: string | null;
  brandId?: number | null;
  productTypeId?: number | null;
  productTypeName?: string | null;
  unit: string | null;
  unitPrice: number | null;
  orderCost: number | null;
  sellPrice: number | null;
  onHandStock: number | null;
  reorderLevel: number | null;
  imageUrl?: string | null;
  description?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
}

export interface InventoryStockSummary {
  totalCost: number;
  totalPrice: number;
  totalMargin: number;
  totalStockValue: number;
  itemCount: number;
}

export interface InventoryServiceSummary {
  totalCosting: number;
  totalSales: number;
  totalLaborSales: number;
  totalPartsCost: number;
  totalDiscount?: number;
  itemCount: number;
}

export interface InventoryServiceFilterOption {
  label: string;
  count: number;
}

export interface JobOrderCustomerSuggestion {
  name: string;
  email: string | null;
  contact: string | null;
  address: string | null;
}

export interface JobOrderStatusHistoryItem {
  id: number;
  fromStatus: string | null;
  toStatus: string;
  reason: string | null;
  changedBy: number | null;
  changedByName: string | null;
  createdAt: string;
}

export interface InventoryServiceItem {
  id: number;
  referenceNo: string | null;
  customerName: string;
  customerEmail?: string | null;
  customerContact?: string | null;
  customerAddress?: string | null;
  deviceBrand?: string | null;
  deviceModel?: string | null;
  deviceSerial?: string | null;
  serviceName: string;
  personInChargeUserId: number | null;
  personInChargeSource: 'tblusers' | 'pcmazing_admin_users';
  personInChargeName: string | null;
  type: string;
  partsUsed: string[];
  cost: number;
  labor: number;
  status: string;
  imageUrl: string | null;
  totalCosting: number;
  totalSales: number;
  calculatedTotal?: number;
  manualTotalAmount?: number | null;
  totalDiscount?: number;
  startedAt: string | null;
  endedAt: string | null;
  durationMinutes: number | null;
  notes?: string | null;
  promotion?: string | null;
  cancelReason?: string | null;
  refundReason?: string | null;
  refundAmount?: number;
  statusHistory?: JobOrderStatusHistoryItem[];
  activity?: JobOrderAuditLogItem[];
  laborDiscountType?: 'none' | 'senior' | 'pwd';
  customDiscount?: number;
  downpayment?: number;
  paymentMethod?: string | null;
  parts?: Array<{
    materialId?: number;
    serviceTypeId?: number;
    materialName?: string | null;
    materialCode?: string | null;
    description?: string | null;
    customItemName?: string;
    brandName?: string | null;
    quantity: number;
    unitPrice?: number;
    labor?: number;
    discountType?: 'none' | 'senior' | 'pwd';
    discountAmount?: number;
    warrantyValue?: number | null;
    warrantyUnit?: 'day' | 'week' | 'month' | 'year' | null;
  }>;
  createdAt?: string | null;
  updatedAt: string | null;
  serviceArrangement?: string | null;
  deviceType?: string | null;
  deviceTypeOther?: string | null;
  deviceCpu?: string | null;
  deviceRam?: string | null;
  deviceStorage?: string | null;
  deviceDisplay?: string | null;
  includedAccessories?: string[];
  includedAccessoriesOther?: string | null;
  unitCondition?: string | null;
  unitConditionOther?: string | null;
  customerReportedIssue?: string | null;
  technicianDiagnosis?: string | null;
  serviceRequested?: string | null;
  expectedCompletion?: string | null;
  consentSoftwareInstall?: boolean;
  consentDataBackupAck?: boolean;
  releasedBy?: string | null;
}

export interface JobOrderAuditLogItem {
  id: number;
  serviceId: number;
  referenceNo: string | null;
  actionType: string;
  actorAdminId: number | null;
  actorAdminUsername: string | null;
  actorAdminName: string | null;
  reason: string | null;
  meta: Record<string, unknown>;
  createdAt: string;
}

export interface CreateInventoryServicePayload {
  customerName: string;
  customerEmail?: string;
  customerContact?: string;
  customerAddress?: string;
  deviceBrand?: string;
  deviceModel?: string;
  deviceSerial?: string;
  serviceName: string;
  personInChargeUserId?: number;
  personInChargeSource?: 'tblusers' | 'pcmazing_admin_users';
  type: string;
  parts?: Array<{
    materialId?: number;
    serviceTypeId?: number;
    customItemName?: string;
    brandName?: string;
    quantity: number;
    unitPrice?: number;
    labor?: number;
    discountType?: 'none' | 'senior' | 'pwd';
    discountAmount?: number;
    warrantyValue?: number | null;
    warrantyUnit?: 'day' | 'week' | 'month' | 'year' | null;
    createCatalogService?: boolean;
    createInventoryMaterial?: boolean;
  }>;
  cost?: number;
  labor?: number;
  laborDiscountType?: 'none' | 'senior' | 'pwd';
  customDiscount?: number;
  downpayment?: number;
  paymentMethod?: string;
  status?: string;
  notes?: string;
  promotion?: string;
  startedAt?: string;
  endedAt?: string;
  manualTotalAmount?: number | null;
  manualTotalReason?: string;
  serviceArrangement?: string | null;
  deviceType?: string | null;
  deviceTypeOther?: string | null;
  deviceCpu?: string | null;
  deviceRam?: string | null;
  deviceStorage?: string | null;
  deviceDisplay?: string | null;
  includedAccessories?: string[];
  includedAccessoriesOther?: string | null;
  unitCondition?: string | null;
  unitConditionOther?: string | null;
  customerReportedIssue?: string | null;
  technicianDiagnosis?: string | null;
  serviceRequested?: string | null;
  expectedCompletion?: string | null;
  consentSoftwareInstall?: boolean;
  consentDataBackupAck?: boolean;
  releasedBy?: string | null;
}

export interface SalesOrderSummary {
  totalSales: number;
  totalDiscount: number;
  itemCount: number;
  orderCount: number;
}

export interface SalesOrderItem {
  id: number;
  materialId: number | null;
  materialName: string | null;
  materialCode: string | null;
  customItemName?: string | null;
  description: string | null;
  quantity: number;
  refundedQuantity: number;
  refundableQuantity: number;
  unitPrice: number;
  discountType: 'none' | 'senior' | 'pwd';
  warrantyValue?: number | null;
  warrantyUnit?: 'day' | 'week' | 'month' | 'year' | null;
  serialNo?: string | null;
  unit?: string | null;
}

export interface SalesOrderListItem {
  id: number;
  referenceNo: string | null;
  customerName: string;
  customerPhone: string | null;
  notes: string | null;
  promotion?: string | null;
  customDiscount: number;
  subtotal: number;
  discountTotal: number;
  totalAmount: number;
  manualTotalAmount?: number | null;
  refundAmount: number;
  netTotalAmount: number;
  refundReason: string | null;
  refundedAt: string | null;
  isVoid: boolean;
  voidedAt: string | null;
  saleDate: string | null;
  itemCount: number;
  itemsSummary: string[];
  updatedAt: string | null;
  customerAddress?: string | null;
  customerEmail?: string | null;
  customerTin?: string | null;
  businessStyle?: string | null;
  shipToAddress?: string | null;
  salesType?: 'cash' | 'charge';
  customerPoNo?: string | null;
  salesperson?: string | null;
  paymentMethod?: string | null;
  paymentTerms?: string | null;
  withholdingTax?: number;
  amountPaid?: number;
}

export interface RefundSalesOrderPayload {
  refundReason: string;
  items: Array<{
    itemId: number;
    quantity: number;
  }>;
}

export interface SalesOrderDetail extends SalesOrderListItem {
  items: SalesOrderItem[];
}

export interface CreateSalesOrderPayload {
  customerName: string;
  customerPhone?: string;
  notes?: string;
  promotion?: string;
  customDiscount?: number;
  useManualTotal?: boolean;
  manualTotalAmount?: number | null;
  saleDate?: string;
  customerAddress?: string;
  customerEmail?: string;
  customerTin?: string;
  businessStyle?: string;
  shipToAddress?: string;
  salesType?: 'cash' | 'charge';
  customerPoNo?: string;
  salesperson?: string;
  paymentMethod?: string;
  paymentTerms?: string;
  withholdingTax?: number;
  amountPaid?: number;
  items: Array<{
    materialId?: number | null;
    customItemName?: string;
    quantity: number;
    unitPrice?: number;
    discountType?: 'none' | 'senior' | 'pwd';
    warrantyValue?: number | null;
    warrantyUnit?: 'day' | 'week' | 'month' | 'year' | null;
    serialNo?: string;
    unit?: string;
  }>;
}

export interface ServiceTypeItem {
  id: number;
  name: string;
  description: string | null;
  laborPrice: number;
  usageCount: number;
  totalLaborCollected: number;
  isActive: boolean;
  updatedAt: string | null;
}

export type PrintPaperSize = 'A4' | 'Letter' | 'Receipt80' | 'Receipt58';
export type PrintDocumentType = 'sales_receipt' | 'quotation' | 'invoice' | 'custom';
export type PrintElementType = 'text' | 'field' | 'image' | 'line' | 'table';

export interface PrintLayoutElement {
  id: string;
  type: PrintElementType;
  x: number;
  y: number;
  width?: number;
  height?: number;
  label?: string;
  fieldKey?: string;
  content?: string;
  fontSize?: number;
  fontWeight?: 'normal' | 'bold';
  textAlign?: 'left' | 'center' | 'right';
}

export interface PrintLayout {
  elements: PrintLayoutElement[];
}

export interface PrintingSettingsItem {
  storeName: string;
  storeAddress: string;
  storePhone: string;
  storeCode: string;
  workstationNo: string;
  paperSize: PrintPaperSize;
  marginTopMm: number;
  marginRightMm: number;
  marginBottomMm: number;
  marginLeftMm: number;
  defaultTemplateId: number | null;
  fontFamily: string;
  showPageNumbers: boolean;
  printerConnectionType: 'direct' | 'network' | 'bluetooth';
  printerName: string;
  printerHost: string;
  printerPort: number;
  printerBluetoothDeviceId: string;
  printerBluetoothDeviceName: string;
  printerAutoPrint: boolean;
  printerLastTestedAt?: string | null;
  printerLastTestStatus?: 'never' | 'ok' | 'failed';
  printerLastTestMessage?: string;
  warrantyPolicy?: string;
  footerNote?: string;
  thanksMessage?: string;
  showWarrantyPolicy?: boolean;
  showFooterNote?: boolean;
  showThanksMessage?: boolean;
  updatedAt?: string | null;
}

export interface PrintingTemplateItem {
  id: number;
  name: string;
  documentType: PrintDocumentType;
  paperWidthMm: number;
  paperHeightMm: number;
  layout: PrintLayout;
  isDefault: boolean;
  isActive: boolean;
  updatedAt?: string | null;
}

export interface InventoryTreeNode {
  id: number;
  name: string;
  type: 'product-type' | 'brand';
  materialCount: number;
  children?: InventoryTreeNode[];
}

export interface InventoryOption {
  id: number;
  name: string;
  productTypeId?: number | null;
}

export interface CreateMaterialPayload {
  materialName: string;
  materialCode?: string;
  description?: string;
  brandId?: number;
  brandName?: string;
  productTypeId?: number;
  productTypeName?: string;
  unit?: string;
  unitPrice?: number;
  orderCost?: number;
  sellPrice?: number;
  onHandStock?: number;
  reorderLevel?: number;
}

export interface UpdateMaterialPayload {
  materialName?: string;
  materialCode?: string;
  description?: string;
  brandId?: number;
  brandName?: string;
  productTypeId?: number;
  productTypeName?: string;
  unit?: string;
  unitPrice?: number;
  orderCost?: number;
  sellPrice?: number;
  onHandStock?: number;
  reorderLevel?: number;
}

export interface PurchaseListItem {
  id: number;
  poNumber: string | null;
  vendorName: string | null;
  totalAmount: number | null;
  status: string | null;
  poType: string | null;
  createdAt: string | null;
}

export interface PurchaseLineItem {
  id: number;
  description: string;
  quantity: number | null;
  unitPrice: number | null;
  lineTotal: number | null;
}

export interface PurchaseDetail extends PurchaseListItem {
  vendorId: string | null;
  branchId: number | null;
  items: PurchaseLineItem[];
}

export interface PurchaseVendorOption {
  id: string;
  name: string;
}

export interface CreatePurchasePayload {
  vendorId?: string;
  vendorName?: string;
  poType?: string;
  status?: string;
  branchId?: number;
  remarks?: string;
  items: Array<{
    materialId: number;
    quantity: number;
    unitPrice: number;
    discountPrice?: number;
  }>;
  payments?: Array<{
    method: string;
    amount?: number;
    paymentDate?: string;
    status?: string;
  }>;
}

export type QuotationSource = 'pcmazing' | 'legacy';

export interface QuotationListItem {
  id: number;
  source: QuotationSource;
  quoteNo: string | null;
  quoteDate: string | null;
  customerName: string | null;
  totalAmount: number | null;
  status: string | null;
  expiresAt: string | null;
  convertedSalesId: number | null;
  createdAt: string | null;
}

export interface QuotationItem {
  id: number;
  materialId: number | null;
  materialName: string | null;
  productId: number | null;
  description: string;
  quantity: number;
  unitPrice: number | null;
  baseUnitPrice?: number;
  topupMode?: 'none' | 'fixed' | 'percent';
  topupValue?: number;
  lineTopupTotal?: number;
  sellPrice: number | null;
  discountType: 'none' | 'senior' | 'pwd';
  discountPrice: number | null;
  totalSetQty: number | null;
  lineTotal: number | null;
  remarks: string | null;
  metadata: Record<string, unknown> | null;
}

export interface QuotationDetail extends QuotationListItem {
  customerAddress?: string | null;
  customerContactPerson?: string | null;
  customerContactNumber?: string | null;
  customerEmail?: string | null;
  validityDays?: number | null;
  remarks?: string | null;
  customDiscount?: number;
  subtotal?: number;
  discountTotal?: number;
  totalTopup?: number;
  useManualTotal?: boolean;
  manualTotalAmount?: number | null;
  hideItemPrices?: boolean;
  items: QuotationItem[];
  hasShareToken?: boolean;
}

export interface QuotationShareLink {
  token: string;
  path: string;
  expiresAt: string | null;
}

export interface CreateQuotationPayload {
  customerName: string;
  customerPhone?: string;
  customerEmail?: string;
  customerAddress?: string;
  remarks?: string;
  customDiscount?: number;
  quoteDate?: string;
  validityDays?: number;
  status?: 'draft' | 'finalized';
  useManualTotal?: boolean;
  manualTotalAmount?: number | null;
  hideItemPrices?: boolean;
  items: Array<{
    materialId?: number | null;
    description?: string;
    quantity: number;
    unitPrice?: number;
    baseUnitPrice?: number;
    topupMode?: 'none' | 'fixed' | 'percent';
    topupValue?: number;
    discountType?: 'none' | 'senior' | 'pwd';
  }>;
}

export interface PartsPriceHit {
  sourceId: string;
  sourceLabel: string;
  title: string;
  pricePhp: number;
  currency: 'PHP';
  url: string;
  imageUrl?: string | null;
  inStock?: boolean | null;
}

export interface PartsPriceSourceError {
  sourceId: string;
  sourceLabel: string;
  message: string;
}

export interface PartsPriceSearchResult {
  query: string;
  items: PartsPriceHit[];
  sourceErrors: PartsPriceSourceError[];
}

export interface LocalPriceStore {
  id: number;
  name: string;
  active: boolean;
  lastSyncedAt?: string | null;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface LocalPriceItem {
  id: number;
  storeId: number;
  title: string;
  sku: string | null;
  pricePhp: number;
  notes: string | null;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface AdminUser {
  id: number;
  username: string;
  fullName: string;
  email: string | null;
  role: string;
  profileImageUrl: string | null;
  isActive: boolean;
  source: 'pcmazing_admin_users' | 'tblusers';
  readOnly: boolean;
  createdAt: string;
  updatedAt: string;
  employeeCode?: string | null;
  department?: string | null;
  positionTitle?: string | null;
  salaryType?: 'weekly' | 'semi_monthly' | 'monthly' | 'cutoff';
  monthlySalary?: number | null;
  wfhSalary?: number | null;
  fixedMonthlySalary?: number | null;
  payoutMethod?: 'cash' | 'online';
  bankDetails?: string | null;
  qrImageUrl?: string | null;
  payrollEnabled?: boolean;
  weeklyLocationSchedule?: WeeklyLocationSchedule | null;
}

export type WorkLocationType = 'office' | 'wfh' | 'off';
export type WorkLocationDayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';
export type WeeklyLocationSchedule = Record<WorkLocationDayKey, WorkLocationType>;

export type PayrollOvertimeStatus = 'none' | 'pending' | 'approved' | 'rejected';

export type AttendanceBypassAction =
  | 'time_in'
  | 'lunch_out'
  | 'lunch_in'
  | 'time_out';

export interface PayrollAttendanceItem {
  id: number;
  userId: number;
  userSource: 'pcmazing_admin_users' | 'tblusers';
  username: string;
  fullName: string;
  workDate: string;
  timeIn: string | null;
  timeOut: string | null;
  lunchOut?: string | null;
  lunchIn?: string | null;
  hoursWorked?: number | null;
  status?: 'timed_in' | 'completed' | 'incomplete';
  employeeCode: string | null;
  department: string | null;
  timeInSelfieUrl?: string | null;
  timeOutSelfieUrl?: string | null;
  lunchOutSelfieUrl?: string | null;
  lunchInSelfieUrl?: string | null;
  lunchMinutes?: number | null;
  overbreakMinutes?: number;
  isOverbreak?: boolean;
  timeInBypassedByAdminId?: number | null;
  lunchOutBypassedByAdminId?: number | null;
  lunchInBypassedByAdminId?: number | null;
  timeOutBypassedByAdminId?: number | null;
  nextBypassActions?: AttendanceBypassAction[];
  overtimeHours?: number;
  overtimeStatus?: PayrollOvertimeStatus;
  adjustmentStatus?: PayrollOvertimeStatus;
  workLocationType?: WorkLocationType | null;
  locationLat?: number | null;
  locationLng?: number | null;
  locationLabel?: string | null;
  locationMismatch?: boolean;
  lastEditedAt?: string | null;
  lastEditedByAdminName?: string | null;
}

export type AttendanceAuditChangeField =
  | 'time_in'
  | 'lunch_out'
  | 'lunch_in'
  | 'time_out';

export interface AttendanceAuditChange {
  field: AttendanceAuditChangeField;
  oldValue: string;
  newValue: string;
}

export interface PayrollAttendanceAuditLogItem {
  id: number;
  attendanceId: number;
  userId: number;
  userSource: 'pcmazing_admin_users' | 'tblusers';
  username: string;
  employeeFullName: string | null;
  workDate: string;
  actionType: string;
  actorAdminId: number;
  actorAdminUsername: string | null;
  actorAdminName: string | null;
  reason: string;
  changes: AttendanceAuditChange[];
  createdAt: string;
}

export interface PayrollOvertimeItem {
  id: number;
  userId: number;
  userSource: 'pcmazing_admin_users' | 'tblusers';
  username: string;
  fullName: string;
  workDate: string;
  timeIn: string | null;
  timeOut: string | null;
  hoursWorked: number | null;
  overtimeHours: number;
  overtimeStatus: PayrollOvertimeStatus;
  employeeCode: string | null;
  department: string | null;
  overtimeReviewedAt: string | null;
  overtimeReviewNote: string | null;
}

export interface PayrollAdjustmentItem {
  id: number;
  userId: number;
  userSource: 'pcmazing_admin_users' | 'tblusers';
  username: string;
  fullName: string;
  workDate: string;
  timeIn: string | null;
  timeOut: string | null;
  requestedTimeOut: string | null;
  hoursWorked: number | null;
  employeeCode: string | null;
  department: string | null;
  timeInSelfieUrl: string | null;
  adjustmentSelfieUrl: string | null;
  adjustmentNote: string | null;
  undertimeCategory: 'emergency' | 'appointment' | 'event' | 'other' | null;
  adjustmentStatus: PayrollOvertimeStatus;
  adjustmentReviewedAt: string | null;
  adjustmentReviewNote: string | null;
}

export interface EmployeeDayOffItem {
  id: number;
  dayOffDate: string;
  reason: string | null;
}

export interface EmployeeTodoItem {
  id: number;
  title: string;
  notes: string | null;
  dueDate: string;
  isDone: boolean;
}

export interface EmployeeActivityItem {
  id: number;
  actionType: string;
  title: string;
  details: string | null;
  createdAt: string;
}

export interface EmployeePayslipItem {
  id: string;
  label: string;
  dateFrom: string;
  dateTo: string;
  periodDays: number;
  daysPresent: number;
  daysCompleted: number;
  totalHours: number;
  salaryType: string;
  salaryAmount: number | null;
  estimatedPay: number;
  payrollEnabled: boolean;
}

export interface EmployeePayslipDetail {
  id: string;
  label: string;
  dateFrom: string;
  dateTo: string;
  generatedAt: string;
  employee: {
    fullName: string;
    positionTitle: string | null;
    username: string;
    employeeCode: string | null;
    department: string | null;
  };
  days: Array<{
    workDate: string;
    timeInLabel: string;
    timeOutLabel: string;
    hoursWorked: number;
    dayType: string;
    paidUnits: number;
    dayPay: number;
    shortDayAmount?: number;
    overtimeHours: number;
    overtimeStatus: string;
    overtimePay: number;
  }>;
  totals: {
    daysPresent: number;
    daysCompleted: number;
    paidDayUnits: number;
    totalHours: number;
    approvedOvertimeHours: number;
    pendingOvertimeHours: number;
    basePay: number;
    overtimePay: number;
    estimatedPay: number;
    shortDayTotal?: number;
    periodDays?: number;
    salaryTypeLabel?: string;
    payBasis?: string;
  };
  isPreview?: boolean;
  salaryType?: string;
  userId?: number;
  userSource?: string;
  lines?: Array<{
    lineType: 'commission' | 'late_deduction' | 'loan_deduction' | 'manual_deduction';
    label: string;
    amount: number;
    source: string;
    meta?: Record<string, unknown> | null;
  }>;
  remarks?: string | null;
  basePay?: number;
  overtimePay?: number;
  netPay?: number;
  breakdown?: {
    grossPay: number;
    totalDeductions: number;
    netPay: number;
    commissionsTotal: number;
    lateTotal: number;
    loanTotal: number;
    manualTotal: number;
  };
  qrImageUrl?: string | null;
}

export interface EmployeeWorkspaceDashboard {
  workDate: string;
  month: string;
  workWeek?: 'mon_fri' | 'mon_sat' | 'day_off_basis';
  undertimeGraceMinutes?: number;
  today: {
    timeIn: string | null;
    timeOut: string | null;
    hoursWorked: number | null;
    status: string;
    overtimeHours?: number;
    overtimeStatus?: PayrollOvertimeStatus;
    canRequestOvertime?: boolean;
    attendanceId?: number | null;
    canRequestTimeOutAdjustment?: boolean;
    adjustmentStatus?: PayrollOvertimeStatus;
    locationLat?: number | null;
    locationLng?: number | null;
    locationLabel?: string | null;
    timeOutLocationLat?: number | null;
    timeOutLocationLng?: number | null;
    timeOutLocationLabel?: string | null;
    hasTimeInSelfie?: boolean;
    hasTimeOutSelfie?: boolean;
    timeInSelfieUrl?: string | null;
    timeOutSelfieUrl?: string | null;
    late?: boolean;
  };
  monthSummary: {
    totalHours: number;
    daysPresent: number;
    daysCompleted: number;
    dayOffCount: number;
  };
  overtimeNotice?: {
    eligibleCount: number;
    pendingCount: number;
    message: string | null;
  };
  adjustmentNotice?: {
    eligibleCount: number;
    pendingCount: number;
    message: string | null;
  };
  attendanceDays: Array<{
    id?: number;
    workDate: string;
    timeIn: string | null;
    timeOut: string | null;
    hoursWorked: number | null;
    dayPayLabel?: string;
    overtimeHours?: number;
    overtimeStatus?: PayrollOvertimeStatus;
    canRequestOvertime?: boolean;
    requestedTimeOut?: string | null;
    adjustmentStatus?: PayrollOvertimeStatus;
    adjustmentNote?: string | null;
    canRequestTimeOutAdjustment?: boolean;
    locationLat?: number | null;
    locationLng?: number | null;
    locationLabel?: string | null;
    timeOutLocationLat?: number | null;
    timeOutLocationLng?: number | null;
    timeOutLocationLabel?: string | null;
    hasTimeInSelfie?: boolean;
    hasTimeOutSelfie?: boolean;
    timeInSelfieUrl?: string | null;
    timeOutSelfieUrl?: string | null;
    late?: boolean;
  }>;
  dayOffs: EmployeeDayOffItem[];
  todos: EmployeeTodoItem[];
  activities: EmployeeActivityItem[];
  payslips: EmployeePayslipItem[];
}

export interface PayrollOverview {
  workDate: string;
  enrolledEmployees: number;
  timedInToday: number;
  completedToday: number;
  stillWorking: number;
  notYetIn: number;
}

export interface PayrollEmployeeItem {
  userId: number;
  userSource: 'pcmazing_admin_users' | 'tblusers';
  username: string;
  fullName: string;
  isActive: boolean;
  employeeCode: string | null;
  department: string | null;
  positionTitle: string | null;
  salaryType: 'weekly' | 'semi_monthly' | 'monthly' | 'cutoff';
  monthlySalary: number | null;
  wfhSalary?: number | null;
  fixedMonthlySalary?: number | null;
  payoutMethod?: 'cash' | 'online';
  bankDetails?: string | null;
  qrImageUrl?: string | null;
  payrollEnabled: boolean;
  todayStatus: 'not_started' | 'timed_in' | 'completed' | 'absent';
  todayTimeIn: string | null;
  todayTimeOut: string | null;
  weeklyLocationSchedule?: WeeklyLocationSchedule | null;
  expectedLocationToday?: WorkLocationType;
}

export interface PayrollPeriodItem {
  userId: number;
  userSource: 'pcmazing_admin_users' | 'tblusers';
  username: string;
  fullName: string;
  employeeCode: string | null;
  department: string | null;
  salaryType: 'weekly' | 'semi_monthly' | 'monthly' | 'cutoff';
  salaryAmount: number | null;
  fixedMonthlySalary?: number | null;
  daysPresent: number;
  daysCompleted: number;
  paidDayUnits?: number;
  totalHours: number;
  approvedOvertimeHours: number;
  pendingOvertimeHours: number;
  estimatedPay: number;
  payslipPeriod?: 'weekly' | 'semi_monthly' | 'monthly' | 'cutoff';
  periodDateFrom?: string;
  periodDateTo?: string;
  payslipId?: string | number | null;
  commissionsTotal?: number;
  grossPay?: number;
  totalDeductions?: number;
  netPay?: number;
  deductionsExceedGross?: boolean;
  regenerationNeeded?: boolean;
  remarks?: string | null;
}

export interface PayrollOverlapItem {
  userId: number;
  userSource: string;
  fullName: string;
  estimatedPay: number;
  runId: number;
  label: string;
  dateFrom: string;
  dateTo: string;
  exactMatch: boolean;
}

export interface PayrollSettings {
  workWeek: 'mon_fri' | 'mon_sat' | 'day_off_basis';
  undertimeGraceMinutes: number;
  shiftStartTime: string;
  lateGraceMinutes: number;
  lateDeductionFixed: number;
  lateDeductionPerMinute: number;
}

export interface PayrollCommissionType {
  id: number;
  name: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PayrollCommissionEntry {
  id: number;
  userId: number;
  userSource: 'pcmazing_admin_users' | 'tblusers';
  payrollRunId: number | null;
  dateFrom: string;
  dateTo: string;
  typeId: number | null;
  typeName: string | null;
  label: string | null;
  amount: number;
  createdBy: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface PayrollCommissionEntryScope {
  userId: number;
  userSource: 'pcmazing_admin_users' | 'tblusers';
  dateFrom: string;
  dateTo: string;
}

export interface PayrollManualDeduction {
  id: number;
  userId: number;
  userSource: 'pcmazing_admin_users' | 'tblusers';
  payrollRunId: number | null;
  dateFrom: string;
  dateTo: string;
  label: string;
  amount: number;
  createdBy: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface PayrollManualDeductionScope {
  userId: number;
  userSource: 'pcmazing_admin_users' | 'tblusers';
  dateFrom: string;
  dateTo: string;
}

export interface PayrollLoanPeriodOverride {
  id: number;
  loanId: number;
  payrollRunId: number | null;
  dateFrom: string;
  dateTo: string;
  action: 'skip' | 'custom';
  customAmount: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface PayrollLoan {
  id: number;
  userId: number;
  userSource: 'pcmazing_admin_users' | 'tblusers';
  principal: number;
  balance: number;
  termStyle: 'equal_installments' | 'fixed_per_cutoff';
  installmentCount: number | null;
  fixedInstallmentAmount: number;
  status: 'active' | 'paid' | 'cancelled' | 'deleted';
  label: string;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  periodOverrides?: PayrollLoanPeriodOverride[];
}

export interface PayrollLoanDeductionHistoryItem {
  id: number;
  amount: number;
  source: string;
  label: string;
  dateFrom: string;
  dateTo: string;
  runLabel: string;
  balanceBefore: number | null;
  createdAt: string;
}

export interface PayrollLoanDetail {
  loan: PayrollLoan;
  deductedTotal: number;
  remainingBalance: number;
  scheduledInstallmentAmount: number;
  estimatedRemainingInstallments: number | null;
  deductions: PayrollLoanDeductionHistoryItem[];
  periodOverrides: PayrollLoanPeriodOverride[];
}

export interface PayrollLoanScope {
  userId: number;
  userSource: 'pcmazing_admin_users' | 'tblusers';
}

export interface PayrollEmployeeDetailAttendance {
  id: number;
  workDate: string;
  timeIn: string | null;
  lunchOut: string | null;
  lunchIn: string | null;
  timeOut: string | null;
  hoursWorked: number | null;
  overtimeHours: number;
  overtimeStatus: PayrollOvertimeStatus;
  adjustmentStatus: PayrollOvertimeStatus;
  workLocationType: WorkLocationType | null;
}

export interface PayrollEmployeeDetailPayslip {
  id: string;
  label: string;
  dateFrom: string;
  dateTo: string;
  periodDays: number;
  daysPresent: number;
  daysCompleted: number;
  totalHours: number;
  salaryType: 'weekly' | 'semi_monthly' | 'monthly' | 'cutoff';
  salaryAmount: number | null;
  estimatedPay: number;
  payrollEnabled: boolean;
}

export interface PayrollEmployeeDetail {
  employee: PayrollEmployeeItem;
  dateFrom: string;
  dateTo: string;
  attendance: PayrollEmployeeDetailAttendance[];
  payslips: PayrollEmployeeDetailPayslip[];
  loans: PayrollLoan[];
  commissions: Array<{
    id: number;
    dateFrom: string;
    dateTo: string;
    typeName: string | null;
    label: string | null;
    amount: number;
  }>;
  deductions: Array<{
    id: number;
    dateFrom: string;
    dateTo: string;
    label: string;
    amount: number;
  }>;
}

export type EmployeeMemoType =
  | 'verbal_reminder'
  | 'written_warning'
  | 'final_warning'
  | 'other';

export interface EmployeeMemoListItem {
  id: number;
  memoNo: string;
  employeeUserId: number;
  employeeName: string | null;
  memoType: EmployeeMemoType;
  memoTypeLabel: string;
  subject: string;
  issuedAt: string | null;
  acknowledgedAt: string | null;
  issuedByName: string | null;
}

export interface EmployeeMemoDetail extends EmployeeMemoListItem {
  incidentDate: string | null;
  statementOfFacts: string;
  policyViolated: string | null;
  directive: string | null;
  replyByDate: string | null;
  issuedByUserId: number;
  companyName: string;
  companyAddress: string;
  companyPhone: string;
  companyLogoUrl: string;
  employeePosition: string | null;
}

export type EmployeeTimesheetStatus = 'submitted' | 'reverted' | 'approved' | 'finalized';

export interface EmployeeTimesheetRecord {
  id: number;
  fullName: string | null;
  username: string | null;
  periodFrom: string;
  periodTo: string;
  status: EmployeeTimesheetStatus;
  totalHours: number;
  daysPresent: number;
  daysCompleted: number;
  employeeNote: string | null;
  reviewNote: string | null;
  reviewedByName: string | null;
  finalizedByName: string | null;
  postedOn: string | null;
}

export interface EmployeeTimesheetMine {
  month: string;
  periodFrom: string;
  periodTo: string;
  attendance: { daysPresent: number; daysCompleted: number; totalHours: number };
  timesheet: EmployeeTimesheetRecord | null;
  canReview: boolean;
  canFinalize: boolean;
}

export interface CreateEmployeeMemoPayload {
  employeeUserId: number;
  memoType: EmployeeMemoType;
  subject: string;
  incidentDate?: string;
  statementOfFacts: string;
  policyViolated?: string;
  directive?: string;
  replyByDate?: string;
}

export interface PayrollPeriodMeta {
  dateFrom: string;
  dateTo: string;
  periodType?: 'weekly' | 'semi_monthly' | 'monthly' | 'cutoff';
  workWeek?: 'mon_fri' | 'mon_sat' | 'day_off_basis';
  undertimeGraceMinutes?: number;
  periodDays: number;
  totals: {
    employees: number;
    totalHours: number;
    approvedOvertimeHours?: number;
    pendingOvertimeHours?: number;
    estimatedPay: number;
  };
  overlaps?: PayrollOverlapItem[];
}

export interface PayrollGenerateResult {
  runId: number;
  label: string;
  dateFrom: string;
  dateTo: string;
  periodDays: number;
  employeeCount: number;
  totals: {
    employees: number;
    totalHours: number;
    approvedOvertimeHours?: number;
    pendingOvertimeHours?: number;
    estimatedPay: number;
  };
  replaced: boolean;
}

export interface AdminRolePermission {
  key: string;
  label: string;
}

export interface AdminPermissionGroup {
  id: string;
  label: string;
  permissions: AdminRolePermission[];
}

export interface AdminRoleRecord {
  id: number;
  name: string;
  slug: string;
  isSystem: boolean;
  isActive: boolean;
  deletedAt: string | null;
  permissionKeys: string[];
}

export interface RbacStatus {
  enabled: boolean;
  roles: string[];
}

export interface MarketingTeamMember {
  id: number;
  userId: number;
  memberRole: string;
  userName: string | null;
}

export interface MarketingTeamNode {
  id: number;
  name: string;
  parentTeamId: number | null;
  createdByUserId: number;
  members: MarketingTeamMember[];
  children: MarketingTeamNode[];
  createdAt: string;
  updatedAt: string;
}

export interface AssignableMarketingUser {
  id: number;
  fullName: string;
  role: string;
}

export interface ClientProspectListItem {
  id: number;
  clientName: string;
  company: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  status: string;
  source: string;
  assignedUserId: number | null;
  assignedUserName: string | null;
  pickedUpBy: number | null;
  pickedUpByName: string | null;
  pickedUpAt: string | null;
  responseCount: number;
  latestResponseAt: string | null;
  hasAppointment: boolean;
  followUpCount: number;
  maxFollowUps: number;
  clientType: string;
  currency: string;
  proposedPriceDeal: number | null;
  estimatedPriceDealPhp: number | null;
  exchangeRateUsed: number | null;
  exchangeRateDate: string | null;
  commissionPercent: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface ProspectDealSummary {
  estimatedProjectDeal: number;
  projectDeal: number;
  commissioned: number;
  totalProjectDeal: number;
}

export interface ProspectImportPreviewRow {
  rowNumber: number;
  clientName: string;
  company: string | null;
  email: string | null;
  phone: string | null;
  clientType: string;
  currency: string;
  proposedPriceDeal: number | null;
}

export interface ProspectImportPreview {
  fileName: string;
  totalDataRows: number;
  validRows: number;
  skippedRows: number;
  previewRows: ProspectImportPreviewRow[];
  skippedDetails: Array<{ rowNumber: number; reason: string }>;
}

export interface MaterialImportPreviewRow {
  rowNumber: number;
  materialCode: string | null;
  materialName: string;
  brandName: string | null;
  productTypeName: string | null;
  unit: string | null;
  unitPrice: number | null;
  orderCost: number | null;
  sellPrice: number | null;
  onHandStock: number | null;
  reorderLevel: number | null;
  action: 'create' | 'update';
}

export interface MaterialImportPreview {
  fileName: string;
  totalDataRows: number;
  validRows: number;
  skippedRows: number;
  createCount: number;
  updateCount: number;
  previewRows: MaterialImportPreviewRow[];
  skippedDetails: Array<{ rowNumber: number; reason: string }>;
}

export interface ProspectContractModule {
  id: number;
  name: string;
  description: string | null;
  features: string | null;
  processFlow: string | null;
}

export interface ProspectContractMilestone {
  id: number;
  title: string;
  description: string | null;
  dueDate: string | null;
  connectedModuleId: string | null;
}

export interface ProspectContractPaymentSchedule {
  id: number;
  label: string;
  amount: number;
  description: string | null;
  dueDate: string | null;
  notes: string | null;
  connectedMilestoneId: string | null;
}

export interface ProjectUserRef {
  id: number;
  source: 'pcmazing_admin_users' | 'tblusers';
}

export interface ProjectUserSummary extends ProjectUserRef {
  username: string;
  fullName: string;
  role: string;
  email: string | null;
  isActive: boolean;
}

export interface ProjectListItem {
  id: number;
  prospectId: number;
  name: string;
  projectType: string | null;
  status: string;
  clientName: string;
  company: string | null;
  projectManager: ProjectUserSummary | null;
  teamMemberCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectDetail extends ProjectListItem {
  email: string | null;
  phone: string | null;
  address: string | null;
  notes: string | null;
  contract: {
    id: number;
    projectName: string;
    projectType: string;
    signedAt: string | null;
    remarks: string | null;
    modules: ProspectContractModule[];
    milestones: ProspectContractMilestone[];
    paymentSchedule: ProspectContractPaymentSchedule[];
  } | null;
  teamMembers: ProjectUserSummary[];
}

export interface ProjectWritePayload {
  prospectId?: number;
  clientName?: string;
  company?: string;
  email?: string;
  phone?: string;
  address?: string;
  notes?: string;
  name?: string;
  contract?: {
    projectName: string;
    projectType: string;
    signedAt?: string;
    remarks?: string;
    modules: Array<{
      name: string;
      description?: string;
      features?: string;
      processFlow?: string;
    }>;
    milestones: Array<{
      title: string;
      description?: string;
      dueDate?: string;
      connectedModuleId?: string;
    }>;
    paymentSchedule: Array<{
      label: string;
      amount: number;
      description?: string;
      dueDate?: string;
      notes?: string;
      connectedMilestoneId?: string;
    }>;
  };
  projectManager: ProjectUserRef;
  teamMembers: ProjectUserRef[];
}

export type ProjectBoardStatus = 'epics' | ProjectTaskStatus;
export type ProjectTaskStatus = string;
export type ProjectTaskPriority = 'low' | 'medium' | 'high' | 'urgent';
export type ProjectTaskActivityActionType =
  | 'created'
  | 'edited'
  | 'moved'
  | 'deleted'
  | 'comment_added'
  | 'attachment_added'
  | 'attachment_deleted';

export interface ProjectTaskActivityActor {
  userId: number | null;
  source: 'pcmazing_admin_users' | 'tblusers' | null;
  name: string | null;
}

export interface ProjectTaskActivityItem {
  id: number;
  projectId: number;
  phaseId: number | null;
  taskId: number | null;
  taskTitle: string;
  epicId: number | null;
  epicTitle: string | null;
  actionType: ProjectTaskActivityActionType;
  actor: ProjectTaskActivityActor;
  fromStatus: string | null;
  toStatus: string | null;
  details: string | null;
  meta: Record<string, unknown> | null;
  summary: string;
  createdAt: string;
}

export interface ProjectTaskActivityList {
  items: ProjectTaskActivityItem[];
  meta: PaginationMeta;
  selectedPhaseId: number | null;
}

export interface ProjectTaskItem {
  id: number;
  projectId: number;
  epicId: number | null;
  epicTitle: string | null;
  title: string;
  description: string | null;
  status: ProjectTaskStatus;
  priority: ProjectTaskPriority;
  sortOrder: number;
  assignee: ProjectUserSummary | null;
  dueDate: string | null;
  commentCount: number;
  attachmentCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectTaskCommentItem {
  id: number;
  taskId: number;
  body: string;
  createdByUserId: number;
  authorName: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectTaskAttachmentItem {
  id: number;
  taskId: number;
  fileName: string;
  fileUrl: string;
  mimeType: string;
  fileSize: number;
  kind: 'screenshot' | 'file';
  createdByUserId: number;
  createdAt: string;
}

export interface ProjectTaskDetail extends ProjectTaskItem {
  comments: ProjectTaskCommentItem[];
  attachments: ProjectTaskAttachmentItem[];
}

export interface ProjectPhaseItem {
  id: number;
  projectId: number;
  contractMilestoneId: number | null;
  title: string;
  description: string | null;
  dueDate: string | null;
  sortOrder: number;
  status: 'planned' | 'active' | 'completed';
  phaseLabel: string;
  epicCount: number;
}

export interface ProjectEpicItem {
  id: number;
  projectId: number;
  phaseId: number;
  contractModuleId: number | null;
  title: string;
  description: string | null;
  sortOrder: number;
  status: 'planned' | 'active' | 'completed';
  boardStatus: ProjectBoardStatus;
  taskCount: number;
  doneTaskCount: number;
  tasks: ProjectTaskItem[];
}

export interface ProjectTaskBoard {
  columns: Array<{ key: ProjectBoardStatus; label: string }>;
  phases: ProjectPhaseItem[];
  epics: ProjectEpicItem[];
  tasks: ProjectTaskItem[];
  currentPhaseId: number | null;
  selectedPhaseId: number | null;
}

export interface ProspectContract {
  id: number;
  projectName: string;
  projectType: string;
  signedAt: string | null;
  remarks: string | null;
  modules: ProspectContractModule[];
  milestones: ProspectContractMilestone[];
  paymentSchedule: ProspectContractPaymentSchedule[];
}

export interface ClientProspectDetail extends ClientProspectListItem {
  notes: string | null;
  assignedTeamId: number | null;
  contract: ProspectContract | null;
  responses: Array<{
    id: number;
    userId: number;
    userName: string | null;
    responseType: string;
    notes: string | null;
    outcome: string | null;
    followUpDate: string | null;
    followUpMethod: string | null;
    remarks: string | null;
    createdAt: string;
  }>;
  appointments: Array<{
    id: number;
    title: string;
    startsAt: string;
    endsAt: string;
    meetingType: string;
    locationOrLink: string | null;
    notes: string | null;
    userId: number;
    userName: string | null;
  }>;
}

export interface ClientAppointmentItem {
  id: number;
  prospectId: number;
  userId: number;
  clientName: string;
  title: string;
  startsAt: string;
  endsAt: string;
  meetingType: string;
  locationOrLink: string | null;
}

interface MessageResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

@Injectable({ providedIn: 'root' })
export class AdminApiService {
  private readonly http = inject(HttpClient);
  private readonly adminAuth = inject(AdminAuthService);

  listContactInquiries(page = 1, limit = 20, search = '', status = '') {
    let params = this.listParams(page, limit, search);
    if (status) {
      params = params.set('status', status);
    }

    return this.http.get<ListResponse<ContactInquiry>>(
      `${APP_CONFIG.apiUrl}/admin/contact-inquiries`,
      { headers: this.headers(), params },
    );
  }

  getContactInquiry(id: number) {
    return this.http.get<ItemResponse<ContactInquiry>>(
      `${APP_CONFIG.apiUrl}/admin/contact-inquiries/${id}`,
      { headers: this.headers() },
    );
  }

  updateContactInquiry(id: number, payload: { status?: string; adminNotes?: string }) {
    return this.http.patch<ItemResponse<ContactInquiry>>(
      `${APP_CONFIG.apiUrl}/admin/contact-inquiries/${id}`,
      payload,
      { headers: this.headers() },
    );
  }

  listCustomerReviews(page = 1, limit = 20, search = '', status = '') {
    let params = this.listParams(page, limit, search);
    if (status) {
      params = params.set('status', status);
    }

    return this.http.get<ListResponse<CustomerReview>>(
      `${APP_CONFIG.apiUrl}/admin/customer-reviews`,
      { headers: this.headers(), params },
    );
  }

  getCustomerReview(id: number) {
    return this.http.get<ItemResponse<CustomerReview>>(
      `${APP_CONFIG.apiUrl}/admin/customer-reviews/${id}`,
      { headers: this.headers() },
    );
  }

  updateCustomerReview(
    id: number,
    payload: { status?: string; isPublished?: boolean; adminNotes?: string },
  ) {
    return this.http.patch<ItemResponse<CustomerReview>>(
      `${APP_CONFIG.apiUrl}/admin/customer-reviews/${id}`,
      payload,
      { headers: this.headers() },
    );
  }

  listDemoRequests(page = 1, limit = 20, search = '', status = '') {
    let params = this.listParams(page, limit, search);
    if (status) {
      params = params.set('status', status);
    }

    return this.http.get<ListResponse<DemoRequest>>(
      `${APP_CONFIG.apiUrl}/admin/demo-requests`,
      { headers: this.headers(), params },
    );
  }

  getDemoRequest(id: number) {
    return this.http.get<ItemResponse<DemoRequest>>(
      `${APP_CONFIG.apiUrl}/admin/demo-requests/${id}`,
      { headers: this.headers() },
    );
  }

  updateDemoRequest(id: number, payload: { status?: string; followUpNotes?: string }) {
    return this.http.patch<ItemResponse<DemoRequest>>(
      `${APP_CONFIG.apiUrl}/admin/demo-requests/${id}`,
      payload,
      { headers: this.headers() },
    );
  }

  listMaterials(page = 1, limit = 20, search = '', brandId?: number, productTypeId?: number) {
    let params = this.listParams(page, limit, search);
    if (brandId) {
      params = params.set('brandId', String(brandId));
    }
    if (productTypeId) {
      params = params.set('productTypeId', String(productTypeId));
    }

    return this.http.get<ListResponse<MaterialItem> & { summary: InventoryStockSummary | null }>(
      `${APP_CONFIG.apiUrl}/admin/inventory/materials`,
      { headers: this.headers(), params },
    );
  }

  exportMaterialsCsv(search = '', brandId?: number, productTypeId?: number) {
    let params = new HttpParams();
    if (search.trim()) {
      params = params.set('search', search.trim());
    }
    if (brandId) {
      params = params.set('brandId', String(brandId));
    }
    if (productTypeId) {
      params = params.set('productTypeId', String(productTypeId));
    }

    return this.http.get(`${APP_CONFIG.apiUrl}/admin/inventory/materials/export`, {
      headers: this.headers(),
      params,
      responseType: 'blob',
    });
  }

  downloadMaterialsImportTemplate() {
    return this.http.get(`${APP_CONFIG.apiUrl}/admin/inventory/materials/import/template`, {
      headers: this.headers(),
      responseType: 'blob',
    });
  }

  previewImportMaterials(file: File) {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<ItemResponse<MaterialImportPreview>>(
      `${APP_CONFIG.apiUrl}/admin/inventory/materials/import/preview`,
      formData,
      { headers: this.headers() },
    );
  }

  importMaterials(file: File) {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<
      MessageResponse<{ imported: number; created: number; updated: number; skipped: number }>
    >(`${APP_CONFIG.apiUrl}/admin/inventory/materials/import`, formData, {
      headers: this.headers(),
    });
  }

  listInventoryServices(
    page = 1,
    limit = 20,
    search = '',
    type = '',
    status = '',
    sortBy = '',
    sortDir: 'asc' | 'desc' = 'desc',
    startDate = '',
    endDate = '',
  ) {
    let params = this.listParams(page, limit, search);
    if (type.trim()) {
      params = params.set('type', type.trim());
    }
    if (status.trim()) {
      params = params.set('status', status.trim());
    }
    if (sortBy.trim()) {
      params = params.set('sortBy', sortBy.trim());
    }
    if (sortDir) {
      params = params.set('sortDir', sortDir);
    }
    if (startDate.trim()) {
      params = params.set('startDate', startDate.trim());
    }
    if (endDate.trim()) {
      params = params.set('endDate', endDate.trim());
    }

    return this.http.get<
      ListResponse<InventoryServiceItem> & {
        summary: InventoryServiceSummary;
        filters: {
          types: InventoryServiceFilterOption[];
          statuses: InventoryServiceFilterOption[];
        };
      }
    >(`${APP_CONFIG.apiUrl}/admin/inventory/services`, {
      headers: this.headers(),
      params,
    });
  }

  searchJobOrderCustomers(search = '') {
    let params = new HttpParams();
    if (search.trim()) {
      params = params.set('search', search.trim());
    }
    return this.http.get<ItemResponse<JobOrderCustomerSuggestion[]>>(
      `${APP_CONFIG.apiUrl}/admin/inventory/services/customer-names`,
      { headers: this.headers(), params },
    );
  }

  createInventoryService(payload: CreateInventoryServicePayload) {
    return this.http.post<ItemResponse<InventoryServiceItem>>(
      `${APP_CONFIG.apiUrl}/admin/inventory/services`,
      payload,
      { headers: this.headers() },
    );
  }

  getInventoryService(id: number) {
    return this.http.get<ItemResponse<InventoryServiceItem>>(
      `${APP_CONFIG.apiUrl}/admin/inventory/services/${id}`,
      { headers: this.headers() },
    );
  }

  updateInventoryService(id: number, payload: CreateInventoryServicePayload) {
    return this.http.patch<ItemResponse<InventoryServiceItem>>(
      `${APP_CONFIG.apiUrl}/admin/inventory/services/${id}`,
      payload,
      { headers: this.headers() },
    );
  }

  updateInventoryServiceManualTotal(
    id: number,
    payload: { amount: number | null; reason: string },
  ) {
    return this.http.patch<ItemResponse<InventoryServiceItem>>(
      `${APP_CONFIG.apiUrl}/admin/inventory/services/${id}/manual-total`,
      payload,
      { headers: this.headers() },
    );
  }

  listInventoryServiceActivity(params?: {
    page?: number;
    limit?: number;
    search?: string;
    serviceId?: number;
  }) {
    let httpParams = new HttpParams();
    if (params?.page != null) {
      httpParams = httpParams.set('page', String(params.page));
    }
    if (params?.limit != null) {
      httpParams = httpParams.set('limit', String(params.limit));
    }
    if (params?.search?.trim()) {
      httpParams = httpParams.set('search', params.search.trim());
    }
    if (params?.serviceId != null) {
      httpParams = httpParams.set('serviceId', String(params.serviceId));
    }
    return this.http.get<ListResponse<JobOrderAuditLogItem>>(
      `${APP_CONFIG.apiUrl}/admin/inventory/services/activity`,
      { headers: this.headers(), params: httpParams },
    );
  }

  listInventoryServiceActivityForId(
    id: number,
    params?: { page?: number; limit?: number },
  ) {
    let httpParams = new HttpParams();
    if (params?.page != null) {
      httpParams = httpParams.set('page', String(params.page));
    }
    if (params?.limit != null) {
      httpParams = httpParams.set('limit', String(params.limit));
    }
    return this.http.get<ListResponse<JobOrderAuditLogItem>>(
      `${APP_CONFIG.apiUrl}/admin/inventory/services/${id}/activity`,
      { headers: this.headers(), params: httpParams },
    );
  }

  updateInventoryServiceStatus(
    id: number,
    status: string,
    paymentMethod?: string,
    cancelReason?: string,
    refundReason?: string,
    refundAmount?: number,
  ) {
    return this.http.patch<ItemResponse<InventoryServiceItem>>(
      `${APP_CONFIG.apiUrl}/admin/inventory/services/${id}/status`,
      {
        status,
        ...(paymentMethod ? { paymentMethod } : {}),
        ...(cancelReason ? { cancelReason } : {}),
        ...(refundReason ? { refundReason } : {}),
        ...(refundAmount != null && refundAmount > 0 ? { refundAmount } : {}),
      },
      { headers: this.headers() },
    );
  }

  deleteInventoryService(id: number) {
    return this.http.delete<{ success: boolean; message: string }>(
      `${APP_CONFIG.apiUrl}/admin/inventory/services/${id}`,
      { headers: this.headers() },
    );
  }

  uploadInventoryServiceImage(id: number, file: File) {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post<ItemResponse<InventoryServiceItem>>(
      `${APP_CONFIG.apiUrl}/admin/inventory/services/${id}/image`,
      formData,
      { headers: this.headers() },
    );
  }

  listSalesOrders(
    page = 1,
    limit = 20,
    search = '',
    voidFilter = '',
    sortBy = '',
    sortDir: 'asc' | 'desc' = 'desc',
    startDate = '',
    endDate = '',
  ) {
    let params = this.listParams(page, limit, search);
    if (voidFilter.trim()) {
      params = params.set('void', voidFilter.trim());
    }
    if (sortBy.trim()) {
      params = params.set('sortBy', sortBy.trim());
    }
    if (sortDir) {
      params = params.set('sortDir', sortDir);
    }
    if (startDate.trim()) {
      params = params.set('startDate', startDate.trim());
    }
    if (endDate.trim()) {
      params = params.set('endDate', endDate.trim());
    }

    return this.http.get<
      ListResponse<SalesOrderListItem> & { summary: SalesOrderSummary }
    >(`${APP_CONFIG.apiUrl}/admin/inventory/sales-orders`, {
      headers: this.headers(),
      params,
    });
  }

  createSalesOrder(payload: CreateSalesOrderPayload) {
    return this.http.post<ItemResponse<SalesOrderDetail>>(
      `${APP_CONFIG.apiUrl}/admin/inventory/sales-orders`,
      payload,
      { headers: this.headers() },
    );
  }

  updateSalesOrder(id: number, payload: CreateSalesOrderPayload) {
    return this.http.put<ItemResponse<SalesOrderDetail>>(
      `${APP_CONFIG.apiUrl}/admin/inventory/sales-orders/${id}`,
      payload,
      { headers: this.headers() },
    );
  }

  getSalesOrder(id: number) {
    return this.http.get<ItemResponse<SalesOrderDetail>>(
      `${APP_CONFIG.apiUrl}/admin/inventory/sales-orders/${id}`,
      { headers: this.headers() },
    );
  }

  voidSalesOrder(id: number) {
    return this.http.patch<ItemResponse<SalesOrderDetail>>(
      `${APP_CONFIG.apiUrl}/admin/inventory/sales-orders/${id}/void`,
      {},
      { headers: this.headers() },
    );
  }

  refundSalesOrder(id: number, payload: RefundSalesOrderPayload) {
    return this.http.patch<ItemResponse<SalesOrderDetail>>(
      `${APP_CONFIG.apiUrl}/admin/inventory/sales-orders/${id}/refund`,
      payload,
      { headers: this.headers() },
    );
  }

  listServiceTypes(activeOnly = false) {
    let params = new HttpParams();
    if (activeOnly) {
      params = params.set('activeOnly', 'true');
    }

    return this.http.get<ItemResponse<ServiceTypeItem[]>>(
      `${APP_CONFIG.apiUrl}/admin/inventory/service-types`,
      { headers: this.headers(), params },
    );
  }

  createServiceType(payload: {
    name: string;
    description?: string;
    laborPrice?: number;
    isActive?: boolean;
  }) {
    return this.http.post<ItemResponse<ServiceTypeItem>>(
      `${APP_CONFIG.apiUrl}/admin/inventory/service-types`,
      payload,
      { headers: this.headers() },
    );
  }

  updateServiceType(
    id: number,
    payload: {
      name?: string;
      description?: string;
      laborPrice?: number;
      isActive?: boolean;
    },
  ) {
    return this.http.patch<ItemResponse<ServiceTypeItem>>(
      `${APP_CONFIG.apiUrl}/admin/inventory/service-types/${id}`,
      payload,
      { headers: this.headers() },
    );
  }

  deleteServiceType(id: number) {
    return this.http.delete<{ success: boolean; message: string }>(
      `${APP_CONFIG.apiUrl}/admin/inventory/service-types/${id}`,
      { headers: this.headers() },
    );
  }

  getMaterial(id: number) {
    return this.http.get<ItemResponse<MaterialItem>>(
      `${APP_CONFIG.apiUrl}/admin/inventory/materials/${id}`,
      { headers: this.headers() },
    );
  }

  getInventoryTree() {
    return this.http.get<{ success: boolean; data: InventoryTreeNode[] }>(
      `${APP_CONFIG.apiUrl}/admin/inventory/materials/tree`,
      { headers: this.headers() },
    );
  }

  listInventoryBrands(productTypeId?: number, search = '') {
    let params = new HttpParams();
    if (productTypeId) {
      params = params.set('productTypeId', String(productTypeId));
    }
    if (search.trim()) {
      params = params.set('search', search.trim());
    }

    return this.http.get<ItemResponse<InventoryOption[]>>(
      `${APP_CONFIG.apiUrl}/admin/inventory/materials/brands`,
      { headers: this.headers(), params },
    );
  }

  listInventoryProductTypes(search = '') {
    let params = new HttpParams();
    if (search.trim()) {
      params = params.set('search', search.trim());
    }

    return this.http.get<ItemResponse<InventoryOption[]>>(
      `${APP_CONFIG.apiUrl}/admin/inventory/materials/product-types`,
      { headers: this.headers(), params },
    );
  }

  createMaterial(payload: CreateMaterialPayload) {
    return this.http.post<ItemResponse<MaterialItem>>(
      `${APP_CONFIG.apiUrl}/admin/inventory/materials`,
      payload,
      { headers: this.headers() },
    );
  }

  updateMaterial(id: number, payload: UpdateMaterialPayload) {
    return this.http.patch<ItemResponse<MaterialItem>>(
      `${APP_CONFIG.apiUrl}/admin/inventory/materials/${id}`,
      payload,
      { headers: this.headers() },
    );
  }

  uploadMaterialImage(id: number, file: File) {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post<ItemResponse<MaterialItem>>(
      `${APP_CONFIG.apiUrl}/admin/inventory/materials/${id}/image`,
      formData,
      { headers: this.headers() },
    );
  }

  removeMaterialImage(id: number) {
    return this.http.delete<ItemResponse<MaterialItem>>(
      `${APP_CONFIG.apiUrl}/admin/inventory/materials/${id}/image`,
      { headers: this.headers() },
    );
  }

  listPurchaseOrders(page = 1, limit = 20, search = '', status = '') {
    let params = this.listParams(page, limit, search);
    if (status) {
      params = params.set('status', status);
    }

    return this.http.get<ListResponse<PurchaseListItem>>(
      `${APP_CONFIG.apiUrl}/admin/inventory/purchase`,
      { headers: this.headers(), params },
    );
  }

  listPurchaseVendors() {
    return this.http.get<ItemResponse<PurchaseVendorOption[]>>(
      `${APP_CONFIG.apiUrl}/admin/inventory/purchase/vendors`,
      { headers: this.headers() },
    );
  }

  createPurchaseOrder(payload: CreatePurchasePayload) {
    return this.http.post<MessageResponse<PurchaseDetail>>(
      `${APP_CONFIG.apiUrl}/admin/inventory/purchase`,
      payload,
      { headers: this.headers() },
    );
  }

  getPurchaseOrder(id: number) {
    return this.http.get<ItemResponse<PurchaseDetail>>(
      `${APP_CONFIG.apiUrl}/admin/inventory/purchase/${id}`,
      { headers: this.headers() },
    );
  }

  listQuotations(
    page = 1,
    limit = 20,
    search = '',
    status = '',
    sortBy = 'quoteDate',
    sortDir: 'asc' | 'desc' = 'desc',
  ) {
    let params = this.listParams(page, limit, search);
    if (status) {
      params = params.set('status', status);
    }
    if (sortBy) {
      params = params.set('sortBy', sortBy);
    }
    if (sortDir) {
      params = params.set('sortDir', sortDir);
    }

    return this.http.get<ListResponse<QuotationListItem>>(
      `${APP_CONFIG.apiUrl}/admin/quotations`,
      { headers: this.headers(), params },
    );
  }

  getQuotation(id: number, source?: QuotationSource | string) {
    let params = new HttpParams();
    if (source?.trim()) {
      params = params.set('source', source.trim());
    }

    return this.http.get<ItemResponse<QuotationDetail>>(
      `${APP_CONFIG.apiUrl}/admin/quotations/${id}`,
      { headers: this.headers(), params },
    );
  }

  createQuotation(payload: CreateQuotationPayload) {
    return this.http.post<ItemResponse<QuotationDetail>>(
      `${APP_CONFIG.apiUrl}/admin/quotations`,
      payload,
      { headers: this.headers() },
    );
  }

  updateQuotation(id: number, payload: CreateQuotationPayload) {
    return this.http.patch<ItemResponse<QuotationDetail>>(
      `${APP_CONFIG.apiUrl}/admin/quotations/${id}`,
      payload,
      { headers: this.headers() },
    );
  }

  duplicateQuotation(id: number) {
    return this.http.post<ItemResponse<QuotationDetail>>(
      `${APP_CONFIG.apiUrl}/admin/quotations/${id}/duplicate`,
      {},
      { headers: this.headers() },
    );
  }

  deleteQuotation(id: number) {
    return this.http.delete<{ success: boolean; message?: string }>(
      `${APP_CONFIG.apiUrl}/admin/quotations/${id}`,
      { headers: this.headers() },
    );
  }

  ensureQuotationShareLink(id: number) {
    return this.http.post<ItemResponse<QuotationShareLink>>(
      `${APP_CONFIG.apiUrl}/admin/quotations/${id}/share-link`,
      {},
      { headers: this.headers() },
    );
  }

  regenerateQuotationShareLink(id: number) {
    return this.http.post<ItemResponse<QuotationShareLink>>(
      `${APP_CONFIG.apiUrl}/admin/quotations/${id}/share-link/regenerate`,
      {},
      { headers: this.headers() },
    );
  }

  getPublicQuotation(token: string) {
    return this.http.get<ItemResponse<QuotationDetail>>(
      `${APP_CONFIG.apiUrl}/public/quotations/${encodeURIComponent(token)}`,
    );
  }

  searchPartsPrices(query: string, options: { sources?: string; limit?: number } = {}) {
    let params = new HttpParams().set('q', query.trim());
    if (options.sources?.trim()) {
      params = params.set('sources', options.sources.trim());
    }
    if (options.limit != null) {
      params = params.set('limit', String(options.limit));
    }
    return this.http.get<ItemResponse<PartsPriceSearchResult>>(
      `${APP_CONFIG.apiUrl}/admin/parts-price-search`,
      { headers: this.headers(), params },
    );
  }

  listLocalPriceStores() {
    return this.http.get<ItemResponse<LocalPriceStore[]>>(
      `${APP_CONFIG.apiUrl}/admin/local-price-stores`,
      { headers: this.headers() },
    );
  }

  createLocalPriceStore(payload: { name: string; active?: boolean }) {
    return this.http.post<MessageResponse<LocalPriceStore>>(
      `${APP_CONFIG.apiUrl}/admin/local-price-stores`,
      payload,
      { headers: this.headers() },
    );
  }

  syncPcConceptLocalPrices() {
    return this.http.post<
      MessageResponse<{ storeId: number; imported: number; lastSyncedAt: string }>
    >(`${APP_CONFIG.apiUrl}/admin/local-price-stores/sync/pc-concept`, {}, { headers: this.headers() });
  }

  updateLocalPriceStore(id: number, payload: { name?: string; active?: boolean }) {
    return this.http.patch<MessageResponse<LocalPriceStore>>(
      `${APP_CONFIG.apiUrl}/admin/local-price-stores/${id}`,
      payload,
      { headers: this.headers() },
    );
  }

  listLocalPriceItems(storeId: number) {
    return this.http.get<ItemResponse<LocalPriceItem[]>>(
      `${APP_CONFIG.apiUrl}/admin/local-price-stores/${storeId}/items`,
      { headers: this.headers() },
    );
  }

  createLocalPriceItem(
    storeId: number,
    payload: { title: string; pricePhp: number; sku?: string | null; notes?: string | null },
  ) {
    return this.http.post<MessageResponse<LocalPriceItem>>(
      `${APP_CONFIG.apiUrl}/admin/local-price-stores/${storeId}/items`,
      payload,
      { headers: this.headers() },
    );
  }

  updateLocalPriceItem(
    storeId: number,
    itemId: number,
    payload: {
      title?: string;
      pricePhp?: number;
      sku?: string | null;
      notes?: string | null;
    },
  ) {
    return this.http.patch<MessageResponse<LocalPriceItem>>(
      `${APP_CONFIG.apiUrl}/admin/local-price-stores/${storeId}/items/${itemId}`,
      payload,
      { headers: this.headers() },
    );
  }

  deleteLocalPriceItem(storeId: number, itemId: number) {
    return this.http.delete<{ success: boolean; message?: string }>(
      `${APP_CONFIG.apiUrl}/admin/local-price-stores/${storeId}/items/${itemId}`,
      { headers: this.headers() },
    );
  }

  getLocalPriceListTemplate(storeId: number) {
    return this.http.get(
      `${APP_CONFIG.apiUrl}/admin/local-price-stores/${storeId}/items/import/template`,
      {
        headers: this.headers(),
        responseType: 'blob',
      },
    );
  }

  importLocalPriceListCsv(storeId: number, file: File) {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<MessageResponse<{ imported: number }>>(
      `${APP_CONFIG.apiUrl}/admin/local-price-stores/${storeId}/items/import`,
      formData,
      { headers: this.headers() },
    );
  }

  getDashboardOverview(options: {
    period?: DashboardPeriod;
    startDate?: string;
    endDate?: string;
  } = {}) {
    let params = new HttpParams();

    if (options.period) {
      params = params.set('period', options.period);
    }
    if (options.startDate) {
      params = params.set('startDate', options.startDate);
    }
    if (options.endDate) {
      params = params.set('endDate', options.endDate);
    }

    return this.http.get<ItemResponse<DashboardOverview>>(
      `${APP_CONFIG.apiUrl}/admin/dashboard/overview`,
      { headers: this.headers(), params },
    );
  }

  getDashboardDetails(options: {
    metric: DashboardDetailMetric;
    period?: DashboardPeriod;
    startDate?: string;
    endDate?: string;
  }) {
    let params = new HttpParams().set('metric', options.metric);

    if (options.period) {
      params = params.set('period', options.period);
    }
    if (options.startDate) {
      params = params.set('startDate', options.startDate);
    }
    if (options.endDate) {
      params = params.set('endDate', options.endDate);
    }

    return this.http.get<ItemResponse<DashboardDetails>>(
      `${APP_CONFIG.apiUrl}/admin/dashboard/details`,
      { headers: this.headers(), params },
    );
  }

  listCompanyExpenses(options: {
    from?: string;
    to?: string;
    category?: string;
    status?: string;
  } = {}) {
    let params = new HttpParams();
    if (options.from) {
      params = params.set('from', options.from);
    }
    if (options.to) {
      params = params.set('to', options.to);
    }
    if (options.category) {
      params = params.set('category', options.category);
    }
    if (options.status) {
      params = params.set('status', options.status);
    }

    return this.http.get<ItemResponse<CompanyExpenseCalendar>>(
      `${APP_CONFIG.apiUrl}/admin/company-expenses`,
      { headers: this.headers(), params },
    );
  }

  listCompanyExpenseCategorySuggestions() {
    return this.http.get<ItemResponse<CompanyExpenseCategorySuggestion[]>>(
      `${APP_CONFIG.apiUrl}/admin/company-expenses/category-suggestions`,
      { headers: this.headers() },
    );
  }

  getCompanyExpense(id: number) {
    return this.http.get<ItemResponse<CompanyExpense>>(
      `${APP_CONFIG.apiUrl}/admin/company-expenses/${id}`,
      { headers: this.headers() },
    );
  }

  createCompanyExpense(payload: CompanyExpensePayload) {
    return this.http.post<ItemResponse<CompanyExpense>>(
      `${APP_CONFIG.apiUrl}/admin/company-expenses`,
      payload,
      { headers: this.headers() },
    );
  }

  updateCompanyExpense(id: number, payload: Partial<CompanyExpensePayload>) {
    return this.http.patch<ItemResponse<CompanyExpense>>(
      `${APP_CONFIG.apiUrl}/admin/company-expenses/${id}`,
      payload,
      { headers: this.headers() },
    );
  }

  uploadCompanyExpenseAttachment(id: number, file: File) {
    const formData = new FormData();
    formData.append('file', file, file.name || `expense-attachment-${Date.now()}`);
    return this.http.post<ItemResponse<CompanyExpenseAttachment>>(
      `${APP_CONFIG.apiUrl}/admin/company-expenses/${id}/attachments`,
      formData,
      { headers: this.headers() },
    );
  }

  deleteCompanyExpenseAttachment(id: number, attachmentId: number) {
    return this.http.delete<ItemResponse<unknown>>(
      `${APP_CONFIG.apiUrl}/admin/company-expenses/${id}/attachments/${attachmentId}`,
      { headers: this.headers() },
    );
  }

  deleteCompanyExpense(id: number) {
    return this.http.delete<ItemResponse<CompanyExpense>>(
      `${APP_CONFIG.apiUrl}/admin/company-expenses/${id}`,
      { headers: this.headers() },
    );
  }

  getRbacStatus() {
    return this.http.get<ItemResponse<RbacStatus>>(
      `${APP_CONFIG.apiUrl}/admin/users/rbac-status`,
      { headers: this.headers() },
    );
  }

  listUserRoles() {
    return this.http.get<ItemResponse<string[]>>(
      `${APP_CONFIG.apiUrl}/admin/users/roles`,
      { headers: this.headers() },
    );
  }

  listAdminRoles() {
    return this.http.get<ItemResponse<AdminRoleRecord[]>>(`${APP_CONFIG.apiUrl}/admin/roles`, {
      headers: this.headers(),
    });
  }

  getPermissionCatalog() {
    return this.http.get<ItemResponse<AdminPermissionGroup[]>>(
      `${APP_CONFIG.apiUrl}/admin/roles/catalog`,
      { headers: this.headers() },
    );
  }

  createAdminRole(payload: { name: string; permissionKeys: string[] }) {
    return this.http.post<ItemResponse<AdminRoleRecord>>(`${APP_CONFIG.apiUrl}/admin/roles`, payload, {
      headers: this.headers(),
    });
  }

  updateAdminRole(
    id: number,
    payload: { name?: string; isActive?: boolean; permissionKeys?: string[] },
  ) {
    return this.http.patch<ItemResponse<AdminRoleRecord>>(
      `${APP_CONFIG.apiUrl}/admin/roles/${id}`,
      payload,
      { headers: this.headers() },
    );
  }

  softDeleteAdminRole(id: number) {
    return this.http.post<ItemResponse<{ id: number }>>(
      `${APP_CONFIG.apiUrl}/admin/roles/${id}/soft-delete`,
      {},
      { headers: this.headers() },
    );
  }

  listUsers(page = 1, limit = 20, search = '') {
    const params = this.listParams(page, limit, search);

    return this.http.get<ListResponse<AdminUser>>(
      `${APP_CONFIG.apiUrl}/admin/users`,
      { headers: this.headers(), params },
    );
  }

  createUser(payload: {
    username: string;
    fullName: string;
    email?: string;
    password: string;
    role?: string;
    isActive?: boolean;
    employeeCode?: string;
    department?: string;
    positionTitle?: string;
    salaryType?: 'weekly' | 'semi_monthly' | 'monthly' | 'cutoff';
    monthlySalary?: number | null;
    wfhSalary?: number | null;
    fixedMonthlySalary?: number | null;
    payoutMethod?: 'cash' | 'online';
    bankDetails?: string | null;
    payrollEnabled?: boolean;
    weeklyLocationSchedule?: WeeklyLocationSchedule | null;
  }) {
    return this.http.post<MessageResponse<AdminUser>>(
      `${APP_CONFIG.apiUrl}/admin/users`,
      payload,
      { headers: this.headers() },
    );
  }

  updateUser(
    id: number,
    payload: {
      username?: string;
      fullName?: string;
      email?: string;
      role?: string;
      isActive?: boolean;
      employeeCode?: string;
      department?: string;
      positionTitle?: string;
      salaryType?: 'weekly' | 'semi_monthly' | 'monthly' | 'cutoff';
      monthlySalary?: number | null;
      wfhSalary?: number | null;
      fixedMonthlySalary?: number | null;
      payoutMethod?: 'cash' | 'online';
      bankDetails?: string | null;
      payrollEnabled?: boolean;
      weeklyLocationSchedule?: WeeklyLocationSchedule | null;
    },
  ) {
    return this.http.patch<MessageResponse<AdminUser>>(
      `${APP_CONFIG.apiUrl}/admin/users/${id}`,
      payload,
      { headers: this.headers() },
    );
  }

  changeUserPassword(id: number, password: string) {
    return this.http.patch<MessageResponse<{ id: number; passwordChanged: boolean }>>(
      `${APP_CONFIG.apiUrl}/admin/users/${id}/password`,
      { password },
      { headers: this.headers() },
    );
  }

  deactivateUser(id: number) {
    return this.http.delete<MessageResponse<AdminUser>>(
      `${APP_CONFIG.apiUrl}/admin/users/${id}`,
      { headers: this.headers() },
    );
  }

  uploadUserProfileImage(id: number, file: File) {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post<MessageResponse<AdminUser>>(
      `${APP_CONFIG.apiUrl}/admin/users/${id}/profile-image`,
      formData,
      { headers: this.headers() },
    );
  }

  removeUserProfileImage(id: number) {
    return this.http.delete<MessageResponse<AdminUser>>(
      `${APP_CONFIG.apiUrl}/admin/users/${id}/profile-image`,
      { headers: this.headers() },
    );
  }

  uploadUserPayrollQr(id: number, file: File) {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post<MessageResponse<AdminUser>>(
      `${APP_CONFIG.apiUrl}/admin/users/${id}/payroll-qr`,
      formData,
      { headers: this.headers() },
    );
  }

  removeUserPayrollQr(id: number) {
    return this.http.delete<MessageResponse<AdminUser>>(
      `${APP_CONFIG.apiUrl}/admin/users/${id}/payroll-qr`,
      { headers: this.headers() },
    );
  }

  listPayrollAttendance(page = 1, limit = 50, workDate = '') {
    let params = this.listParams(page, limit, '');
    if (workDate.trim()) {
      params = params.set('workDate', workDate.trim());
    }

    return this.http.get<ListResponse<PayrollAttendanceItem> & { workDate: string }>(
      `${APP_CONFIG.apiUrl}/admin/payroll/attendance`,
      { headers: this.headers(), params },
    );
  }

  bypassPayrollAttendance(body: {
    userId: number;
    userSource: 'pcmazing_admin_users' | 'tblusers';
    workDate: string;
    action: AttendanceBypassAction;
    at?: string | null;
    workLocationType?: 'office' | 'wfh' | null;
  }) {
    return this.http.post<ItemResponse<PayrollAttendanceItem>>(
      `${APP_CONFIG.apiUrl}/admin/payroll/attendance/bypass`,
      body,
      { headers: this.headers() },
    );
  }

  editPayrollAttendance(
    id: number,
    body: {
      timeIn?: string;
      lunchOut?: string;
      lunchIn?: string;
      timeOut?: string;
      reason: string;
    },
  ) {
    return this.http.patch<ItemResponse<PayrollAttendanceItem>>(
      `${APP_CONFIG.apiUrl}/admin/payroll/attendance/${id}`,
      body,
      { headers: this.headers() },
    );
  }

  listPayrollAttendanceLogs(
    page = 1,
    limit = 50,
    filters: { workDate?: string; q?: string; actorAdminId?: number | string } = {},
  ) {
    let params = new HttpParams().set('page', String(page)).set('limit', String(limit));
    if (filters.workDate?.trim()) {
      params = params.set('workDate', filters.workDate.trim());
    }
    if (filters.q?.trim()) {
      params = params.set('q', filters.q.trim());
    }
    if (filters.actorAdminId != null && String(filters.actorAdminId).trim() !== '') {
      params = params.set('actorAdminId', String(filters.actorAdminId));
    }

    return this.http.get<ListResponse<PayrollAttendanceAuditLogItem>>(
      `${APP_CONFIG.apiUrl}/admin/payroll/attendance/logs`,
      { headers: this.headers(), params },
    );
  }

  getPayrollOverview(workDate = '') {
    let params = new HttpParams();
    if (workDate.trim()) {
      params = params.set('workDate', workDate.trim());
    }

    return this.http.get<ItemResponse<PayrollOverview>>(
      `${APP_CONFIG.apiUrl}/admin/payroll/overview`,
      { headers: this.headers(), params },
    );
  }

  listPayrollEmployees(search = '') {
    let params = new HttpParams();
    if (search.trim()) {
      params = params.set('search', search.trim());
    }

    return this.http.get<ItemResponse<PayrollEmployeeItem[]>>(
      `${APP_CONFIG.apiUrl}/admin/payroll/employees`,
      { headers: this.headers(), params },
    );
  }

  listEmployeeMemos(filters: {
    employeeUserId?: number;
    memoType?: string;
    ackStatus?: string;
  } = {}) {
    let params = new HttpParams();
    if (filters.employeeUserId) {
      params = params.set('employeeUserId', String(filters.employeeUserId));
    }
    if (filters.memoType?.trim()) {
      params = params.set('memoType', filters.memoType.trim());
    }
    if (filters.ackStatus?.trim()) {
      params = params.set('ackStatus', filters.ackStatus.trim());
    }
    return this.http.get<ItemResponse<EmployeeMemoListItem[]>>(
      `${APP_CONFIG.apiUrl}/admin/payroll/memos`,
      { headers: this.headers(), params },
    );
  }

  getEmployeeMemo(id: number) {
    return this.http.get<ItemResponse<EmployeeMemoDetail>>(
      `${APP_CONFIG.apiUrl}/admin/payroll/memos/${id}`,
      { headers: this.headers() },
    );
  }

  createEmployeeMemo(payload: CreateEmployeeMemoPayload) {
    return this.http.post<MessageResponse<EmployeeMemoDetail>>(
      `${APP_CONFIG.apiUrl}/admin/payroll/memos`,
      payload,
      { headers: this.headers() },
    );
  }

  listMyEmployeeMemos() {
    return this.http.get<ItemResponse<EmployeeMemoListItem[]>>(
      `${APP_CONFIG.apiUrl}/admin/employee-workspace/memos`,
      { headers: this.headers() },
    );
  }

  listPendingEmployeeMemos() {
    return this.http.get<ItemResponse<EmployeeMemoDetail[]>>(
      `${APP_CONFIG.apiUrl}/admin/employee-workspace/memos/pending`,
      { headers: this.headers() },
    );
  }

  getMyEmployeeMemo(id: number) {
    return this.http.get<ItemResponse<EmployeeMemoDetail>>(
      `${APP_CONFIG.apiUrl}/admin/employee-workspace/memos/${id}`,
      { headers: this.headers() },
    );
  }

  acknowledgeEmployeeMemo(id: number) {
    return this.http.post<MessageResponse<EmployeeMemoDetail>>(
      `${APP_CONFIG.apiUrl}/admin/employee-workspace/memos/${id}/acknowledge`,
      {},
      { headers: this.headers() },
    );
  }

  updateEmployeeWeeklyLocation(
    userId: number,
    payload: {
      userSource: 'pcmazing_admin_users' | 'tblusers';
      weeklyLocationSchedule: WeeklyLocationSchedule | null;
    },
  ) {
    return this.http.patch<MessageResponse<{ weeklyLocationSchedule: WeeklyLocationSchedule | null }>>(
      `${APP_CONFIG.apiUrl}/admin/payroll/employees/${userId}/weekly-location`,
      payload,
      { headers: this.headers() },
    );
  }

  getPayrollPeriod(
    dateFrom = '',
    dateTo = '',
    periodType?: 'weekly' | 'semi_monthly' | 'monthly' | 'cutoff',
  ) {
    let params = new HttpParams();
    if (dateFrom.trim()) {
      params = params.set('dateFrom', dateFrom.trim());
    }
    if (dateTo.trim()) {
      params = params.set('dateTo', dateTo.trim());
    }
    if (periodType) {
      params = params.set('periodType', periodType);
    }

    return this.http.get<{ success: boolean; data: PayrollPeriodItem[]; meta: PayrollPeriodMeta }>(
      `${APP_CONFIG.apiUrl}/admin/payroll/period`,
      { headers: this.headers(), params },
    );
  }

  generatePayrollPeriod(
    dateFrom = '',
    dateTo = '',
    periodType?: 'weekly' | 'semi_monthly' | 'monthly' | 'cutoff',
    confirmOverlap = false,
    employees?: Array<{
      userId: number;
      userSource: 'pcmazing_admin_users' | 'tblusers';
      payslipPeriod: 'weekly' | 'semi_monthly' | 'monthly' | 'cutoff';
    }>,
  ) {
    return this.http.post<ItemResponse<PayrollGenerateResult>>(
      `${APP_CONFIG.apiUrl}/admin/payroll/period/generate`,
      {
        dateFrom: dateFrom.trim() || undefined,
        dateTo: dateTo.trim() || undefined,
        periodType,
        confirmOverlap: confirmOverlap || undefined,
        employees: employees?.length ? employees : undefined,
      },
      { headers: this.headers() },
    );
  }

  getPayrollEmployeeDetail(
    userId: number,
    userSource: 'pcmazing_admin_users' | 'tblusers',
    dateFrom = '',
    dateTo = '',
  ) {
    let params = new HttpParams().set('userSource', userSource);
    if (dateFrom.trim()) {
      params = params.set('dateFrom', dateFrom.trim());
    }
    if (dateTo.trim()) {
      params = params.set('dateTo', dateTo.trim());
    }
    return this.http.get<ItemResponse<PayrollEmployeeDetail>>(
      `${APP_CONFIG.apiUrl}/admin/payroll/employees/${userId}`,
      { headers: this.headers(), params },
    );
  }

  previewPayrollPeriod(
    dateFrom = '',
    dateTo = '',
    periodType?: 'weekly' | 'semi_monthly' | 'monthly' | 'cutoff',
  ) {
    return this.http.post<
      ItemResponse<{
        dateFrom: string;
        dateTo: string;
        overlaps?: PayrollOverlapItem[];
        items: EmployeePayslipDetail[];
      }>
    >(
      `${APP_CONFIG.apiUrl}/admin/payroll/period/preview`,
      {
        dateFrom: dateFrom.trim() || undefined,
        dateTo: dateTo.trim() || undefined,
        periodType,
      },
      { headers: this.headers() },
    );
  }

  getPayrollSettings() {
    return this.http.get<ItemResponse<PayrollSettings>>(
      `${APP_CONFIG.apiUrl}/admin/payroll/settings`,
      { headers: this.headers() },
    );
  }

  updatePayrollSettings(payload: Partial<PayrollSettings>) {
    return this.http.patch<ItemResponse<PayrollSettings>>(
      `${APP_CONFIG.apiUrl}/admin/payroll/settings`,
      payload,
      { headers: this.headers() },
    );
  }

  listPayrollCommissionTypes() {
    return this.http.get<ItemResponse<PayrollCommissionType[]>>(
      `${APP_CONFIG.apiUrl}/admin/payroll/commission-types`,
      { headers: this.headers() },
    );
  }

  createPayrollCommissionType(payload: { name: string; isActive?: boolean }) {
    return this.http.post<ItemResponse<PayrollCommissionType>>(
      `${APP_CONFIG.apiUrl}/admin/payroll/commission-types`,
      payload,
      { headers: this.headers() },
    );
  }

  updatePayrollCommissionType(
    id: number,
    payload: { name?: string; isActive?: boolean },
  ) {
    return this.http.patch<ItemResponse<PayrollCommissionType>>(
      `${APP_CONFIG.apiUrl}/admin/payroll/commission-types/${id}`,
      payload,
      { headers: this.headers() },
    );
  }

  listPayrollCommissionEntries(scope: PayrollCommissionEntryScope) {
    return this.http.get<ItemResponse<PayrollCommissionEntry[]>>(
      `${APP_CONFIG.apiUrl}/admin/payroll/commission-entries`,
      { headers: this.headers(), params: this.payrollCommissionScopeParams(scope) },
    );
  }

  createPayrollCommissionEntry(
    scope: PayrollCommissionEntryScope,
    payload: { typeId?: number | null; label?: string; amount: number },
  ) {
    return this.http.post<ItemResponse<PayrollCommissionEntry>>(
      `${APP_CONFIG.apiUrl}/admin/payroll/commission-entries`,
      payload,
      { headers: this.headers(), params: this.payrollCommissionScopeParams(scope) },
    );
  }

  updatePayrollCommissionEntry(
    id: number,
    payload: { typeId?: number | null; label?: string | null; amount?: number },
  ) {
    return this.http.patch<ItemResponse<PayrollCommissionEntry>>(
      `${APP_CONFIG.apiUrl}/admin/payroll/commission-entries/${id}`,
      payload,
      { headers: this.headers() },
    );
  }

  deletePayrollCommissionEntry(id: number) {
    return this.http.delete<{ success: boolean; message: string }>(
      `${APP_CONFIG.apiUrl}/admin/payroll/commission-entries/${id}`,
      { headers: this.headers() },
    );
  }

  listPayrollManualDeductions(scope: PayrollManualDeductionScope) {
    return this.http.get<ItemResponse<PayrollManualDeduction[]>>(
      `${APP_CONFIG.apiUrl}/admin/payroll/manual-deductions`,
      { headers: this.headers(), params: this.payrollManualDeductionScopeParams(scope) },
    );
  }

  createPayrollManualDeduction(
    scope: PayrollManualDeductionScope,
    payload: { label: string; amount: number },
  ) {
    return this.http.post<ItemResponse<PayrollManualDeduction>>(
      `${APP_CONFIG.apiUrl}/admin/payroll/manual-deductions`,
      payload,
      { headers: this.headers(), params: this.payrollManualDeductionScopeParams(scope) },
    );
  }

  updatePayrollManualDeduction(
    id: number,
    payload: { label?: string; amount?: number },
  ) {
    return this.http.patch<ItemResponse<PayrollManualDeduction>>(
      `${APP_CONFIG.apiUrl}/admin/payroll/manual-deductions/${id}`,
      payload,
      { headers: this.headers() },
    );
  }

  deletePayrollManualDeduction(id: number) {
    return this.http.delete<{ success: boolean; message: string }>(
      `${APP_CONFIG.apiUrl}/admin/payroll/manual-deductions/${id}`,
      { headers: this.headers() },
    );
  }

  listPayrollLoans(scope: PayrollLoanScope) {
    return this.http.get<ItemResponse<PayrollLoan[]>>(
      `${APP_CONFIG.apiUrl}/admin/payroll/loans`,
      { headers: this.headers(), params: this.payrollLoanScopeParams(scope) },
    );
  }

  getPayrollLoanDetail(id: number) {
    return this.http.get<ItemResponse<PayrollLoanDetail>>(
      `${APP_CONFIG.apiUrl}/admin/payroll/loans/${id}/detail`,
      { headers: this.headers() },
    );
  }

  createPayrollLoan(payload: PayrollLoanScope & {
    label: string;
    principal: number;
    termStyle: 'equal_installments' | 'fixed_per_cutoff';
    installmentCount?: number;
    fixedInstallmentAmount?: number;
    notes?: string;
  }) {
    return this.http.post<ItemResponse<PayrollLoan>>(
      `${APP_CONFIG.apiUrl}/admin/payroll/loans`,
      payload,
      { headers: this.headers() },
    );
  }

  updatePayrollLoan(
    id: number,
    payload: {
      status?: 'cancelled' | 'active' | 'deleted';
      label?: string;
      balance?: number;
      notes?: string | null;
    },
  ) {
    return this.http.patch<ItemResponse<PayrollLoan>>(
      `${APP_CONFIG.apiUrl}/admin/payroll/loans/${id}`,
      payload,
      { headers: this.headers() },
    );
  }

  upsertPayrollLoanPeriodOverride(
    id: number,
    payload: {
      dateFrom: string;
      dateTo: string;
      action: 'skip' | 'custom';
      customAmount?: number;
    },
  ) {
    return this.http.put<ItemResponse<PayrollLoanPeriodOverride>>(
      `${APP_CONFIG.apiUrl}/admin/payroll/loans/${id}/period-override`,
      payload,
      { headers: this.headers() },
    );
  }

  deletePayrollLoanPeriodOverride(id: number, dateFrom: string, dateTo: string) {
    const params = new HttpParams().set('dateFrom', dateFrom).set('dateTo', dateTo);
    return this.http.delete<{ success: boolean; message: string }>(
      `${APP_CONFIG.apiUrl}/admin/payroll/loans/${id}/period-override`,
      { headers: this.headers(), params },
    );
  }

  updatePayrollPayslipRemarks(id: string | number, remarks: string | null) {
    return this.http.patch<ItemResponse<{ id: string; remarks: string | null }>>(
      `${APP_CONFIG.apiUrl}/admin/payroll/payslips/${id}/remarks`,
      { remarks },
      { headers: this.headers() },
    );
  }

  listPayrollOvertime(status: PayrollOvertimeStatus | 'pending' = 'pending', page = 1, limit = 50) {
    let params = this.listParams(page, limit, '');
    params = params.set('status', status);

    return this.http.get<ListResponse<PayrollOvertimeItem> & { status: PayrollOvertimeStatus }>(
      `${APP_CONFIG.apiUrl}/admin/payroll/overtime`,
      { headers: this.headers(), params },
    );
  }

  reviewPayrollOvertime(id: number, status: 'approved' | 'rejected', note = '') {
    return this.http.patch<
      ItemResponse<{
        id: number;
        overtimeHours: number;
        overtimeStatus: PayrollOvertimeStatus;
        overtimeReviewedAt: string | null;
        overtimeReviewNote: string | null;
      }>
    >(
      `${APP_CONFIG.apiUrl}/admin/payroll/overtime/${id}`,
      { status, ...(note.trim() ? { note: note.trim() } : {}) },
      { headers: this.headers() },
    );
  }

  listPayrollAdjustments(status: PayrollOvertimeStatus | 'pending' = 'pending', page = 1, limit = 50) {
    let params = this.listParams(page, limit, '');
    params = params.set('status', status);

    return this.http.get<ListResponse<PayrollAdjustmentItem> & { status: PayrollOvertimeStatus }>(
      `${APP_CONFIG.apiUrl}/admin/payroll/adjustments`,
      { headers: this.headers(), params },
    );
  }

  reviewPayrollAdjustment(id: number, status: 'approved' | 'rejected', note = '') {
    return this.http.patch<
      ItemResponse<{
        id: number;
        timeOut: string | null;
        requestedTimeOut: string | null;
        adjustmentStatus: PayrollOvertimeStatus;
        adjustmentReviewedAt: string | null;
        adjustmentReviewNote: string | null;
        adjustmentSelfieUrl: string | null;
      }>
    >(
      `${APP_CONFIG.apiUrl}/admin/payroll/adjustments/${id}`,
      { status, ...(note.trim() ? { note: note.trim() } : {}) },
      { headers: this.headers() },
    );
  }

  listProjects() {
    return this.http.get<ItemResponse<{ items: ProjectListItem[] }>>(
      `${APP_CONFIG.apiUrl}/admin/projects`,
      { headers: this.headers() },
    );
  }

  getProject(id: number) {
    return this.http.get<ItemResponse<ProjectDetail>>(
      `${APP_CONFIG.apiUrl}/admin/projects/${id}`,
      { headers: this.headers() },
    );
  }

  getProjectByProspect(prospectId: number) {
    return this.http.get<ItemResponse<{ id: number } | null>>(
      `${APP_CONFIG.apiUrl}/admin/projects/by-prospect/${prospectId}`,
      { headers: this.headers() },
    );
  }

  listProjectAssignees(role?: string) {
    let params = new HttpParams();
    if (role?.trim()) {
      params = params.set('role', role.trim());
    }

    return this.http.get<ItemResponse<ProjectUserSummary[]>>(
      `${APP_CONFIG.apiUrl}/admin/projects/assignees`,
      { headers: this.headers(), params },
    );
  }

  createProject(payload: ProjectWritePayload) {
    return this.http.post<MessageResponse<ProjectDetail>>(
      `${APP_CONFIG.apiUrl}/admin/projects`,
      payload,
      { headers: this.headers() },
    );
  }

  updateProject(projectId: number, payload: ProjectWritePayload) {
    return this.http.patch<MessageResponse<ProjectDetail>>(
      `${APP_CONFIG.apiUrl}/admin/projects/${projectId}`,
      payload,
      { headers: this.headers() },
    );
  }

  updateProjectAssignments(projectId: number, payload: { projectManager: ProjectUserRef; teamMembers: ProjectUserRef[] }) {
    return this.http.patch<MessageResponse<ProjectDetail>>(
      `${APP_CONFIG.apiUrl}/admin/projects/${projectId}/assignments`,
      payload,
      { headers: this.headers() },
    );
  }

  listProjectTasks(projectId: number, options?: { phaseId?: number | null }) {
    let params = new HttpParams();
    if (options?.phaseId != null) {
      params = params.set('phaseId', String(options.phaseId));
    }

    return this.http.get<ItemResponse<ProjectTaskBoard>>(
      `${APP_CONFIG.apiUrl}/admin/projects/${projectId}/tasks`,
      { headers: this.headers(), params },
    );
  }

  listProjectTaskActivity(
    projectId: number,
    options?: { phaseId?: number | null; taskId?: number | null; page?: number; limit?: number },
  ) {
    let params = new HttpParams();
    if (options?.phaseId != null) {
      params = params.set('phaseId', String(options.phaseId));
    }
    if (options?.taskId != null) {
      params = params.set('taskId', String(options.taskId));
    }
    if (options?.page != null) {
      params = params.set('page', String(options.page));
    }
    if (options?.limit != null) {
      params = params.set('limit', String(options.limit));
    }

    return this.http.get<ItemResponse<ProjectTaskActivityList>>(
      `${APP_CONFIG.apiUrl}/admin/projects/${projectId}/task-activity`,
      { headers: this.headers(), params },
    );
  }

  setProjectCurrentPhase(projectId: number, phaseId: number) {
    return this.http.patch<
      MessageResponse<{
        currentPhaseId: number;
        phases: ProjectPhaseItem[];
        epics: ProjectEpicItem[];
      }>
    >(
      `${APP_CONFIG.apiUrl}/admin/projects/${projectId}/current-phase`,
      { phaseId },
      { headers: this.headers() },
    );
  }

  moveProjectEpic(
    projectId: number,
    epicId: number,
    payload: { status: 'epics'; sortOrder: number },
  ) {
    return this.http.patch<MessageResponse<ProjectEpicItem>>(
      `${APP_CONFIG.apiUrl}/admin/projects/${projectId}/epics/${epicId}/move`,
      payload,
      { headers: this.headers() },
    );
  }

  createProjectTaskColumn(projectId: number, payload: { title?: string }) {
    return this.http.post<MessageResponse<{ key: ProjectTaskStatus; label: string }>>(
      `${APP_CONFIG.apiUrl}/admin/projects/${projectId}/task-columns`,
      payload,
      { headers: this.headers() },
    );
  }

  updateProjectTaskColumn(projectId: number, columnKey: string, payload: { title: string }) {
    return this.http.patch<MessageResponse<{ key: ProjectTaskStatus; label: string }>>(
      `${APP_CONFIG.apiUrl}/admin/projects/${projectId}/task-columns/${encodeURIComponent(columnKey)}`,
      payload,
      { headers: this.headers() },
    );
  }

  getProjectTaskDetail(projectId: number, taskId: number) {
    return this.http.get<ItemResponse<ProjectTaskDetail>>(
      `${APP_CONFIG.apiUrl}/admin/projects/${projectId}/tasks/${taskId}`,
      { headers: this.headers() },
    );
  }

  addProjectTaskComment(projectId: number, taskId: number, body: string) {
    return this.http.post<MessageResponse<ProjectTaskCommentItem>>(
      `${APP_CONFIG.apiUrl}/admin/projects/${projectId}/tasks/${taskId}/comments`,
      { body },
      { headers: this.headers() },
    );
  }

  uploadProjectTaskAttachment(projectId: number, taskId: number, file: File) {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<MessageResponse<ProjectTaskAttachmentItem>>(
      `${APP_CONFIG.apiUrl}/admin/projects/${projectId}/tasks/${taskId}/attachments`,
      formData,
      { headers: this.headers() },
    );
  }

  deleteProjectTaskAttachment(projectId: number, taskId: number, attachmentId: number) {
    return this.http.delete<MessageResponse<null>>(
      `${APP_CONFIG.apiUrl}/admin/projects/${projectId}/tasks/${taskId}/attachments/${attachmentId}`,
      { headers: this.headers() },
    );
  }

  resolveProjectUploadUrl(uploadUrl: string | null | undefined): string | null {
    return this.resolveUploadUrl(uploadUrl);
  }

  resolveCompanyExpenseUploadUrl(uploadUrl: string | null | undefined): string | null {
    return this.resolveUploadUrl(uploadUrl);
  }

  createProjectTask(
    projectId: number,
    payload: {
      title: string;
      description?: string;
      status?: ProjectTaskStatus;
      priority?: ProjectTaskPriority;
      epicId: number;
      assignee?: ProjectUserRef | null;
      dueDate?: string;
    },
  ) {
    return this.http.post<MessageResponse<ProjectTaskItem>>(
      `${APP_CONFIG.apiUrl}/admin/projects/${projectId}/tasks`,
      payload,
      { headers: this.headers() },
    );
  }

  updateProjectTask(
    projectId: number,
    taskId: number,
    payload: {
      title?: string;
      description?: string;
      status?: ProjectTaskStatus;
      priority?: ProjectTaskPriority;
      assignee?: ProjectUserRef | null;
      dueDate?: string | null;
      sortOrder?: number;
    },
  ) {
    return this.http.patch<MessageResponse<ProjectTaskItem>>(
      `${APP_CONFIG.apiUrl}/admin/projects/${projectId}/tasks/${taskId}`,
      payload,
      { headers: this.headers() },
    );
  }

  moveProjectTask(
    projectId: number,
    taskId: number,
    payload: { status: ProjectTaskStatus; sortOrder: number },
  ) {
    return this.http.patch<MessageResponse<ProjectTaskItem>>(
      `${APP_CONFIG.apiUrl}/admin/projects/${projectId}/tasks/${taskId}/move`,
      payload,
      { headers: this.headers() },
    );
  }

  deleteProjectTask(projectId: number, taskId: number) {
    return this.http.delete<MessageResponse<null>>(
      `${APP_CONFIG.apiUrl}/admin/projects/${projectId}/tasks/${taskId}`,
      { headers: this.headers() },
    );
  }

  listMarketingTeams() {
    return this.http.get<ItemResponse<MarketingTeamNode[]>>(
      `${APP_CONFIG.apiUrl}/admin/marketing/teams`,
      { headers: this.headers() },
    );
  }

  listAssignableMarketingUsers() {
    return this.http.get<ItemResponse<AssignableMarketingUser[]>>(
      `${APP_CONFIG.apiUrl}/admin/marketing/teams/assignable-users`,
      { headers: this.headers() },
    );
  }

  createMarketingTeam(payload: { name: string; parentTeamId?: number; managerUserId?: number }) {
    return this.http.post<MessageResponse<MarketingTeamNode>>(
      `${APP_CONFIG.apiUrl}/admin/marketing/teams`,
      payload,
      { headers: this.headers() },
    );
  }

  addMarketingTeamMember(teamId: number, payload: { userId: number; memberRole?: string }) {
    return this.http.post<MessageResponse<MarketingTeamMember>>(
      `${APP_CONFIG.apiUrl}/admin/marketing/teams/${teamId}/members`,
      payload,
      { headers: this.headers() },
    );
  }

  listClientProspects(page = 1, limit = 20, search = '', status = '') {
    let params = this.listParams(page, limit, search);
    if (status) {
      params = params.set('status', status);
    }
    return this.http.get<ListResponse<ClientProspectListItem> & { fullAccess?: boolean }>(
      `${APP_CONFIG.apiUrl}/admin/marketing/prospects`,
      { headers: this.headers(), params },
    );
  }

  createClientProspect(payload: {
    clientName: string;
    company?: string;
    email?: string;
    phone?: string;
    address?: string;
    notes?: string;
    status?: string;
    clientType?: string;
    currency?: string;
    proposedPriceDeal?: number | null;
  }) {
    return this.http.post<MessageResponse<ClientProspectDetail>>(
      `${APP_CONFIG.apiUrl}/admin/marketing/prospects`,
      payload,
      { headers: this.headers() },
    );
  }

  previewImportClientProspects(file: File) {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<ItemResponse<ProspectImportPreview>>(
      `${APP_CONFIG.apiUrl}/admin/marketing/prospects/import/preview`,
      formData,
      { headers: this.headers() },
    );
  }

  importClientProspects(file: File) {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<MessageResponse<{ imported: number; total: number }>>(
      `${APP_CONFIG.apiUrl}/admin/marketing/prospects/import`,
      formData,
      { headers: this.headers() },
    );
  }

  getClientProspect(id: number) {
    return this.http.get<ItemResponse<ClientProspectDetail>>(
      `${APP_CONFIG.apiUrl}/admin/marketing/prospects/${id}`,
      { headers: this.headers() },
    );
  }

  pickupClientProspect(id: number) {
    return this.http.post<MessageResponse<ClientProspectDetail>>(
      `${APP_CONFIG.apiUrl}/admin/marketing/prospects/${id}/pickup`,
      {},
      { headers: this.headers() },
    );
  }

  updateClientProspect(
    id: number,
    payload: {
      clientName?: string;
      company?: string;
      email?: string;
      phone?: string;
      address?: string;
      notes?: string;
      clientType?: string;
      currency?: string;
      proposedPriceDeal?: number | null;
      commissionPercent?: number | null;
      contract?: {
        projectName: string;
        projectType: string;
        signedAt?: string;
        remarks?: string;
        modules: Array<{
          name: string;
          description?: string;
          features?: string;
          processFlow?: string;
        }>;
        milestones: Array<{
          title: string;
          description?: string;
          dueDate?: string;
          connectedModuleId?: string;
        }>;
        paymentSchedule: Array<{
          label: string;
          amount: number;
          description?: string;
          dueDate?: string;
          notes?: string;
          connectedMilestoneId?: string;
        }>;
      };
    },
  ) {
    return this.http.patch<MessageResponse<ClientProspectDetail>>(
      `${APP_CONFIG.apiUrl}/admin/marketing/prospects/${id}`,
      payload,
      { headers: this.headers() },
    );
  }

  convertDealEstimate(from: string, amount: number) {
    const params = new HttpParams().set('from', from).set('amount', String(amount));
    return this.http.get<
      ItemResponse<{
        fromCurrency: string;
        toCurrency: string;
        amount: number;
        convertedAmount: number;
        rate: number;
        rateDate: string;
      }>
    >(`${APP_CONFIG.apiUrl}/admin/marketing/exchange-rate`, {
      headers: this.headers(),
      params,
    });
  }

  getProspectDealSummary() {
    return this.http.get<ItemResponse<ProspectDealSummary>>(
      `${APP_CONFIG.apiUrl}/admin/marketing/deal-summary`,
      { headers: this.headers() },
    );
  }

  updateClientProspectStatus(
    id: number,
    payload: {
      status: string;
      notes?: string;
      followUpDate?: string;
      followUpMethod?: string;
      remarks?: string;
      title?: string;
      startsAt?: string;
      endsAt?: string;
      meetingType?: string;
      locationOrLink?: string;
      contractReviewRemarks?: string;
      responseDate?: string;
      contract?: {
        projectName: string;
        projectType: string;
        signedAt?: string;
        remarks?: string;
        modules: Array<{
          name: string;
          description?: string;
          features?: string;
          processFlow?: string;
        }>;
        milestones: Array<{
          title: string;
          description?: string;
          dueDate?: string;
          connectedModuleId?: string;
        }>;
        paymentSchedule: Array<{
          label: string;
          amount: number;
          description?: string;
          dueDate?: string;
          notes?: string;
          connectedMilestoneId?: string;
        }>;
      };
    },
  ) {
    return this.http.patch<MessageResponse<ClientProspectDetail>>(
      `${APP_CONFIG.apiUrl}/admin/marketing/prospects/${id}/status`,
      payload,
      { headers: this.headers() },
    );
  }

  addClientProspectResponse(
    id: number,
    payload: { responseType?: string; notes?: string; outcome?: string },
  ) {
    return this.http.post<MessageResponse<ClientProspectDetail>>(
      `${APP_CONFIG.apiUrl}/admin/marketing/prospects/${id}/responses`,
      payload,
      { headers: this.headers() },
    );
  }

  listClientAppointments(start?: string, end?: string) {
    let params = new HttpParams();
    if (start) params = params.set('start', start);
    if (end) params = params.set('end', end);
    return this.http.get<ItemResponse<ClientAppointmentItem[]>>(
      `${APP_CONFIG.apiUrl}/admin/marketing/appointments`,
      { headers: this.headers(), params },
    );
  }

  checkAppointmentConflicts(startsAt: string, endsAt: string) {
    const params = new HttpParams().set('startsAt', startsAt).set('endsAt', endsAt);
    return this.http.get<ItemResponse<Array<{ id: number; title: string; startsAt: string; endsAt: string }>>>(
      `${APP_CONFIG.apiUrl}/admin/marketing/appointments/conflicts`,
      { headers: this.headers(), params },
    );
  }

  createClientAppointment(payload: {
    prospectId: number;
    title: string;
    startsAt: string;
    endsAt: string;
    meetingType: string;
    locationOrLink?: string;
    notes?: string;
  }) {
    return this.http.post<MessageResponse<ClientProspectDetail>>(
      `${APP_CONFIG.apiUrl}/admin/marketing/appointments`,
      payload,
      { headers: this.headers() },
    );
  }

  resolveProfileImageUrl(profileImageUrl: string | null | undefined): string | null {
    return this.resolveUploadUrl(profileImageUrl);
  }

  resolveMaterialImageUrl(imageUrl: string | null | undefined): string | null {
    return this.resolveUploadUrl(imageUrl);
  }

  resolveServiceImageUrl(imageUrl: string | null | undefined): string | null {
    return this.resolveUploadUrl(imageUrl);
  }

  resolveAttendanceSelfieUrl(imageUrl: string | null | undefined): string | null {
    return this.resolveUploadUrl(imageUrl);
  }

  getEmployeeWorkspaceDashboard(month?: string) {
    let params = new HttpParams();
    if (month?.trim()) {
      params = params.set('month', month.trim());
    }
    return this.http.get<ItemResponse<EmployeeWorkspaceDashboard>>(
      `${APP_CONFIG.apiUrl}/admin/employee-workspace/dashboard`,
      { headers: this.headers(), params },
    );
  }

  getPortalTimeClockStatus() {
    return this.http.get<{ success: boolean; data: TimeClockStatus }>(
      `${APP_CONFIG.apiUrl}/admin/employee-workspace/time-clock/status`,
      { headers: this.headers() },
    );
  }

  portalTimeIn(
    selfie: Blob,
    workLocationType: 'office' | 'wfh',
    location?: TimeClockLocationPayload | null,
  ) {
    const formData = new FormData();
    formData.append('selfie', selfie, 'time-in-selfie.jpg');
    formData.append('workLocationType', workLocationType);
    this.appendPortalTimeClockLocation(formData, location);

    return this.http.post<{ success: boolean; message: string; data: TimeClockStatus }>(
      `${APP_CONFIG.apiUrl}/admin/employee-workspace/time-clock/time-in`,
      formData,
      { headers: this.headers() },
    );
  }

  portalTimeOut(
    selfie: Blob,
    intent?: 'lunch' | 'end_of_day' | null,
    location?: TimeClockLocationPayload | null,
  ) {
    const formData = new FormData();
    formData.append('selfie', selfie, 'time-out-selfie.jpg');
    if (intent === 'lunch' || intent === 'end_of_day') {
      formData.append('intent', intent);
    }
    this.appendPortalTimeClockLocation(formData, location);

    return this.http.post<{ success: boolean; message: string; data: TimeClockStatus }>(
      `${APP_CONFIG.apiUrl}/admin/employee-workspace/time-clock/time-out`,
      formData,
      { headers: this.headers() },
    );
  }

  requestEmployeeOvertime(attendanceId: number) {
    return this.http.post<
      ItemResponse<{
        id: number;
        workDate: string;
        overtimeHours: number;
        overtimeStatus: PayrollOvertimeStatus;
        message: string;
      }> & { message?: string }
    >(
      `${APP_CONFIG.apiUrl}/admin/employee-workspace/overtime/${attendanceId}/request`,
      {},
      { headers: this.headers() },
    );
  }

  requestEmployeeTimeOutAdjustment(
    attendanceId: number,
    selfie: File | null,
    requestedTimeOut: string,
    note = '',
    undertimeCategory: 'emergency' | 'appointment' | 'event' | 'other' = 'other',
  ) {
    const formData = new FormData();
    if (selfie) {
      formData.append('selfie', selfie);
    }
    formData.append('requestedTimeOut', requestedTimeOut);
    formData.append('note', note.trim());
    formData.append('undertimeCategory', undertimeCategory);
    return this.http.post<
      ItemResponse<{
        id: number;
        workDate: string;
        requestedTimeOut: string | null;
        adjustmentStatus: PayrollOvertimeStatus;
        message: string;
      }> & { message?: string }
    >(
      `${APP_CONFIG.apiUrl}/admin/employee-workspace/attendance/${attendanceId}/request-time-out`,
      formData,
      { headers: this.headers() },
    );
  }

  downloadEmployeePayslipPdf(
    payslipId: string | number,
    download = false,
    includeRemarks = false,
  ) {
    let params = new HttpParams();
    if (download) {
      params = params.set('download', '1');
    }
    if (includeRemarks) {
      params = params.set('includeRemarks', '1');
    }
    return this.http.get(`${APP_CONFIG.apiUrl}/admin/employee-workspace/payslips/${payslipId}/pdf`, {
      headers: this.headers(),
      params,
      responseType: 'blob',
    });
  }

  getEmployeeEmployment() {
    return this.http.get<
      ItemResponse<{
        employeeCode: string | null;
        department: string | null;
        positionTitle: string | null;
        salaryType: 'weekly' | 'semi_monthly' | 'monthly' | 'cutoff';
        payoutMethod: 'cash' | 'online';
        bankHint: string | null;
        payrollEnabled: boolean;
        joinedAt: string | null;
      }>
    >(`${APP_CONFIG.apiUrl}/admin/employee-workspace/employment`, { headers: this.headers() });
  }

  getEmployeePayEstimate() {
    return this.http.get<
      ItemResponse<{
        dateFrom: string;
        dateTo: string;
        released: boolean;
        basePay: number;
        overtimePay: number;
        grossPay: number;
        totalDeductions: number;
        netPay: number;
        lines: Array<{
          lineType: 'commission' | 'late_deduction' | 'loan_deduction' | 'manual_deduction';
          label: string;
          amount: number;
        }>;
      }>
    >(`${APP_CONFIG.apiUrl}/admin/employee-workspace/pay-estimate`, { headers: this.headers() });
  }

  getEmployeePayslipDetail(payslipId: string | number) {
    return this.http.get<ItemResponse<EmployeePayslipDetail>>(
      `${APP_CONFIG.apiUrl}/admin/employee-workspace/payslips/${payslipId}`,
      { headers: this.headers() },
    );
  }

  upsertEmployeeDayOff(payload: { dayOffDate: string; reason?: string }) {
    return this.http.put<MessageResponse<EmployeeDayOffItem>>(
      `${APP_CONFIG.apiUrl}/admin/employee-workspace/day-offs`,
      payload,
      { headers: this.headers() },
    );
  }

  deleteEmployeeDayOff(id: number) {
    return this.http.delete<MessageResponse<null>>(
      `${APP_CONFIG.apiUrl}/admin/employee-workspace/day-offs/${id}`,
      { headers: this.headers() },
    );
  }

  createEmployeeTodo(payload: { title: string; notes?: string; dueDate: string }) {
    return this.http.post<MessageResponse<EmployeeTodoItem>>(
      `${APP_CONFIG.apiUrl}/admin/employee-workspace/todos`,
      payload,
      { headers: this.headers() },
    );
  }

  updateEmployeeTodo(
    id: number,
    payload: { title?: string; notes?: string; dueDate?: string; isDone?: boolean },
  ) {
    return this.http.patch<MessageResponse<EmployeeTodoItem>>(
      `${APP_CONFIG.apiUrl}/admin/employee-workspace/todos/${id}`,
      payload,
      { headers: this.headers() },
    );
  }

  deleteEmployeeTodo(id: number) {
    return this.http.delete<MessageResponse<null>>(
      `${APP_CONFIG.apiUrl}/admin/employee-workspace/todos/${id}`,
      { headers: this.headers() },
    );
  }

  createEmployeeActivity(payload: { actionType: string; title: string; details?: string }) {
    return this.http.post<MessageResponse<EmployeeActivityItem>>(
      `${APP_CONFIG.apiUrl}/admin/employee-workspace/activities`,
      payload,
      { headers: this.headers() },
    );
  }

  getEmployeeTimesheet(month: string) {
    return this.http.get<ItemResponse<EmployeeTimesheetMine>>(
      `${APP_CONFIG.apiUrl}/admin/employee-workspace/timesheet`,
      { headers: this.headers(), params: new HttpParams().set('month', month) },
    );
  }

  submitEmployeeTimesheet(payload: { month: string; note?: string }) {
    return this.http.post<MessageResponse<EmployeeTimesheetRecord>>(
      `${APP_CONFIG.apiUrl}/admin/employee-workspace/timesheet/submit`,
      payload,
      { headers: this.headers() },
    );
  }

  listTimesheetsForReview() {
    return this.http.get<ItemResponse<EmployeeTimesheetRecord[]>>(
      `${APP_CONFIG.apiUrl}/admin/employee-workspace/timesheets/review`,
      { headers: this.headers() },
    );
  }

  approveEmployeeTimesheet(id: number, note?: string) {
    return this.http.post<MessageResponse<EmployeeTimesheetRecord>>(
      `${APP_CONFIG.apiUrl}/admin/employee-workspace/timesheets/${id}/approve`,
      { note },
      { headers: this.headers() },
    );
  }

  revertEmployeeTimesheet(id: number, note?: string) {
    return this.http.post<MessageResponse<EmployeeTimesheetRecord>>(
      `${APP_CONFIG.apiUrl}/admin/employee-workspace/timesheets/${id}/revert`,
      { note },
      { headers: this.headers() },
    );
  }

  listTimesheetsForFinalize() {
    return this.http.get<ItemResponse<EmployeeTimesheetRecord[]>>(
      `${APP_CONFIG.apiUrl}/admin/employee-workspace/timesheets/finalize`,
      { headers: this.headers() },
    );
  }

  finalizeEmployeeTimesheet(id: number, postedOn: string) {
    return this.http.post<MessageResponse<EmployeeTimesheetRecord>>(
      `${APP_CONFIG.apiUrl}/admin/employee-workspace/timesheets/${id}/finalize`,
      { postedOn },
      { headers: this.headers() },
    );
  }

  getPrintingSettings() {
    return this.http.get<ItemResponse<PrintingSettingsItem>>(
      `${APP_CONFIG.apiUrl}/admin/printing/settings`,
      { headers: this.headers() },
    );
  }

  updatePrintingSettings(payload: Partial<PrintingSettingsItem>) {
    return this.http.patch<ItemResponse<PrintingSettingsItem>>(
      `${APP_CONFIG.apiUrl}/admin/printing/settings`,
      payload,
      { headers: this.headers() },
    );
  }

  testPrintingConnection(
    payload: Partial<
      Pick<
        PrintingSettingsItem,
        | 'printerConnectionType'
        | 'printerName'
        | 'printerHost'
        | 'printerPort'
        | 'printerBluetoothDeviceId'
        | 'printerBluetoothDeviceName'
      >
    > = {},
  ) {
    return this.http.post<
      ItemResponse<{
        ok: boolean;
        status: 'never' | 'ok' | 'failed';
        message: string;
        testedAt: string;
        settings: PrintingSettingsItem;
      }>
    >(`${APP_CONFIG.apiUrl}/admin/printing/settings/test-connection`, payload, {
      headers: this.headers(),
    });
  }

  listPrintingTemplates(documentType?: string) {
    let params = new HttpParams();
    if (documentType?.trim()) {
      params = params.set('documentType', documentType.trim());
    }
    return this.http.get<ItemResponse<PrintingTemplateItem[]>>(
      `${APP_CONFIG.apiUrl}/admin/printing/templates`,
      { headers: this.headers(), params },
    );
  }

  getPrintingTemplate(id: number) {
    return this.http.get<ItemResponse<PrintingTemplateItem>>(
      `${APP_CONFIG.apiUrl}/admin/printing/templates/${id}`,
      { headers: this.headers() },
    );
  }

  createPrintingTemplate(payload: {
    name: string;
    documentType?: PrintDocumentType;
    paperWidthMm?: number;
    paperHeightMm?: number;
    layout?: PrintLayout;
    isDefault?: boolean;
    isActive?: boolean;
  }) {
    return this.http.post<ItemResponse<PrintingTemplateItem>>(
      `${APP_CONFIG.apiUrl}/admin/printing/templates`,
      payload,
      { headers: this.headers() },
    );
  }

  updatePrintingTemplate(
    id: number,
    payload: {
      name?: string;
      documentType?: PrintDocumentType;
      paperWidthMm?: number;
      paperHeightMm?: number;
      layout?: PrintLayout;
      isDefault?: boolean;
      isActive?: boolean;
    },
  ) {
    return this.http.patch<ItemResponse<PrintingTemplateItem>>(
      `${APP_CONFIG.apiUrl}/admin/printing/templates/${id}`,
      payload,
      { headers: this.headers() },
    );
  }

  duplicatePrintingTemplate(id: number) {
    return this.http.post<ItemResponse<PrintingTemplateItem>>(
      `${APP_CONFIG.apiUrl}/admin/printing/templates/${id}/duplicate`,
      {},
      { headers: this.headers() },
    );
  }

  deletePrintingTemplate(id: number) {
    return this.http.delete<{ success: boolean; message: string }>(
      `${APP_CONFIG.apiUrl}/admin/printing/templates/${id}`,
      { headers: this.headers() },
    );
  }

  private resolveUploadUrl(uploadUrl: string | null | undefined): string | null {
    if (!uploadUrl) {
      return null;
    }

    if (uploadUrl.startsWith('data:') || /^https?:\/\//i.test(uploadUrl)) {
      return uploadUrl;
    }

    return `${APP_CONFIG.apiUrl.replace(/\/$/, '')}${uploadUrl}`;
  }

  private listParams(page: number, limit: number, search: string): HttpParams {
    let params = new HttpParams().set('page', String(page)).set('limit', String(limit));
    if (search.trim()) {
      params = params.set('search', search.trim());
    }
    return params;
  }

  private payrollCommissionScopeParams(scope: PayrollCommissionEntryScope): HttpParams {
    return new HttpParams()
      .set('userId', String(scope.userId))
      .set('userSource', scope.userSource)
      .set('dateFrom', scope.dateFrom)
      .set('dateTo', scope.dateTo);
  }

  private payrollManualDeductionScopeParams(
    scope: PayrollManualDeductionScope,
  ): HttpParams {
    return new HttpParams()
      .set('userId', String(scope.userId))
      .set('userSource', scope.userSource)
      .set('dateFrom', scope.dateFrom)
      .set('dateTo', scope.dateTo);
  }

  private payrollLoanScopeParams(scope: PayrollLoanScope): HttpParams {
    return new HttpParams()
      .set('userId', String(scope.userId))
      .set('userSource', scope.userSource);
  }

  private appendPortalTimeClockLocation(
    formData: FormData,
    location?: TimeClockLocationPayload | null,
  ): void {
    if (!location) {
      return;
    }
    if (location.locationLat != null) {
      formData.append('locationLat', String(location.locationLat));
    }
    if (location.locationLng != null) {
      formData.append('locationLng', String(location.locationLng));
    }
    if (location.locationLabel?.trim()) {
      formData.append('locationLabel', location.locationLabel.trim());
    }
  }

  private headers(): HttpHeaders {
    return this.adminAuth.buildAuthHeaders();
  }
}

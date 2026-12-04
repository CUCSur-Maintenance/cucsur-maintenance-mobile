import { AvatarConfig } from '@/constants/avatar-config';
import { ApiResponse } from './common.types';
import { ApiDepartmentSummary } from './departments.types';
import {
	Campus,
	FaultType,
	ImpactLevel,
	Priority,
	ReportStatus,
	ReportType,
	ServiceType,
} from './domain.types';
import { ApiUserSummary } from './users.types';

// ==========================================
// create
// ==========================================
export type ApiCreateReportRequest = {
	type: ReportType;
	faultType?: FaultType;
	serviceType?: ServiceType;
	subcategory: string;
	sede: string;
	location: string;
	description: string;
	evidenceUrls?: string[];
	impact?: ImpactLevel;
};

export type ApiCreateReportResponse = {
	success: boolean;
	id: string;
};

// ==========================================
// get
// ==========================================
export type ApiStatusHistoryItem = {
	id: string;
	status: ReportStatus;
	comment: string | null;
	createdAt: string;
	changedBy: ApiUserSummary | null;
};

export type ApiWorkLogItem = {
	id: string;
	comment: string;
	createdAt: string;
	requiresManagerAttention?: boolean;
	technician: {
		id: string;
		name: string;
		avatar: AvatarConfig | string | null;
	};
};

// ==========================================
// work logs (create)
// ==========================================
export type ApiCreateWorkLogRequest = {
	comment: string;
	requiresManagerAttention?: boolean;
};

export type ApiCreateWorkLogResponse = {
	success: boolean;
	id: string;
};

export type ApiReport = {
	id: string;
	type: ReportType;
	subcategory: string;
	sede: Campus;
	location: string;
	description: string;
	evidenceUrls: string[];
	status: ReportStatus;
	priority: Priority;
	impact: ImpactLevel;
	faultType: FaultType | null;
	serviceType: ServiceType | null;
	createdAt: string;
	updatedAt: string;
	slaDeadline: string | null;
	createdById: string;
	departmentId: string | null;
	assignedToId: string | null;
	createdBy: ApiUserSummary;
	department: ApiDepartmentSummary | null;
	assignedTo: {
		id: string;
		name: string;
		email: string;
		avatar?: AvatarConfig | null;
	} | null;
	statusHistory?: ApiStatusHistoryItem[];
	workLogs?: ApiWorkLogItem[];
};

export type ApiReportsResponse = ApiResponse<ApiReport>;

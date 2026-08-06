import { AvatarConfig } from '@/constants/avatar-config';
import { PaginationMeta } from './pagination.types';

export type ApiDepartmentSummary = {
	id: string;
	name: string;
};

export type ApiDepartment = {
	id: string;
	name: string;
	isPublic: boolean;
	enrollmentCode: string | null;
	requiresApproval: boolean;
	createdAt: string;
	head: {
		id: string;
		name: string;
		email: string;
		role: string;
		avatar?: AvatarConfig | null;
	} | null;
	_count: {
		members: number;
		reports: number;
	};
};

export type ApiDepartmentsListResponse = {
	data: {
		id: string;
		name: string;
		isPublic: boolean;
		head: {
			id: string;
			name: string;
			email: string;
			avatar?: AvatarConfig | null;
		} | null;
		_count: {
			members: number;
			reports: number;
		};
	}[];
	meta: PaginationMeta;
};

// ==========================================
// update
// ==========================================
export type ApiUpdateDepartmentRequest = {
	name: string;
	isPublic?: boolean;
	enrollmentCode?: string;
	headUserId?: string;
	requiresApproval?: boolean;
};

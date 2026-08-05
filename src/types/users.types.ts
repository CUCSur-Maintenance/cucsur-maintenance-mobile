import type { AvatarConfig } from '@/constants/avatar-config';
import { Role } from './domain.types';
import { PaginationMeta } from './pagination.types';

// ==========================================
// get
// ==========================================
export type ApiUserSummary = {
	id: string;
	name: string;
	email: string;
	role: Role;
	avatar?: AvatarConfig | null;
};

export type ApiUser = {
	id: string;
	name: string;
	email: string;
	role: Role;
	isActive: boolean;
	avatar?: AvatarConfig | null;
	departmentId?: string | null;
	specialty: string | null;
	department: {
		id: string;
		name: string;
	} | null;
	createdAt: string;
};

export type ApiUsersListResponse = {
	data: ApiUser[];
	meta: PaginationMeta;
};

// ==========================================
// update
// ==========================================
export type ApiUpdateProfileRequest = {
	name?: string;
	email?: string;
	password?: string;
};

export type ApiUpdateAvatarRequest = AvatarConfig;

export type ApiUpdateAccountRequest = {
	name?: string;
	email?: string;
	isActive?: boolean;
	password?: string;
};

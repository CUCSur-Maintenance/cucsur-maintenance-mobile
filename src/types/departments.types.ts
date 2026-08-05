import { AvatarConfig } from '@/constants/avatar-config';
import { PaginationMeta } from './pagination.types';

export type ApiDepartmentSummary = {
	id: string;
	name: string;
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

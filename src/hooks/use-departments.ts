import { api } from '@/services/api';
import { ApiDepartmentsListResponse } from '@/types/departments.types';
import { useQuery } from '@tanstack/react-query';

export const departmentKeys = {
	all: ['departments'] as const,
	lists: () => [...departmentKeys.all, 'list'] as const,
	list: (params: DepartmentListParams) =>
		[...departmentKeys.lists(), params] as const,
};

interface DepartmentListParams {
	page?: number;
	search?: string;
	isPublic?: boolean;
}

export function useListDepartments(params: DepartmentListParams = {}) {
	return useQuery({
		queryKey: departmentKeys.list(params),
		queryFn: async () => {
			const { data } = await api.get<ApiDepartmentsListResponse>(
				'/departments/list',
				{ params },
			);
			return data;
		},
		meta: {
			errorMessage: 'No se pudo cargar la lista de departamentos.',
		},
	});
}

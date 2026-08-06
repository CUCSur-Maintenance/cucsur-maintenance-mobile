import { api } from '@/services/api';
import {
	Campus,
	FaultType,
	ImpactLevel,
	ServiceType,
	Priority,
	ReportStatus,
	ReportType,
} from '@/types/domain.types';
import type {
	ApiCreateReportRequest,
	ApiCreateReportResponse,
	ApiReportsResponse,
} from '@/types/reports.types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

export const reportKeys = {
	all: ['reports'] as const,
	lists: () => [...reportKeys.all, 'list'] as const,
	list: (params: ReportsListParams) =>
		[...reportKeys.lists(), params] as const,
	detail: (id: string) => [...reportKeys.all, 'detail', id] as const,
};

export async function uploadEvidenceImages(uris: string[]): Promise<string[]> {
	if (uris.length === 0) return [];

	const formData = new FormData();
	uris.forEach((uri, index) => {
		const filename = uri.split('/').pop() || `evidence_${index}.jpg`;
		formData.append('files', {
			uri,
			name: filename,
			type: 'image/jpeg',
		} as any);
	});

	const { data } = await api.post<{ message: string; urls: string[] }>(
		'/upload',
		formData,
		{
			headers: {
				'Content-Type': 'multipart/form-data',
			},
		},
	);

	return data.urls;
}

export async function createReport(
	payload: ApiCreateReportRequest,
): Promise<ApiCreateReportResponse> {
	const { data } = await api.post<ApiCreateReportResponse>(
		'/reports/create',
		payload,
	);
	return data;
}

export function useCreateReport() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: async ({
			data,
			evidenceUris = [],
		}: {
			data: Omit<ApiCreateReportRequest, 'evidenceUrls'>;
			evidenceUris?: string[];
		}) => {
			let evidenceUrls: string[] = [];
			if (evidenceUris.length > 0) {
				evidenceUrls = await uploadEvidenceImages(evidenceUris);
			}

			return createReport({
				...data,
				evidenceUrls,
			});
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: reportKeys.all });
		},
		meta: {
			errorMessage: 'No se pudo crear el reporte.',
		},
	});
}

interface ReportsListParams {
	page?: number;
	search?: string;
	type?: ReportType;
	status?: ReportStatus | string;
	faultType?: FaultType;
	serviceType?: ServiceType;
	sede?: Campus;
	priority?: Priority;
	impact?: ImpactLevel;
	startDate?: string;
	endDate?: string;
}

export function useListReports(
	params: ReportsListParams = {
		type: ReportType.FAULT,
	},
) {
	const queryParams = params.serviceType
		? { ...params, type: ReportType.SERVICE_REQUEST }
		: params;

	return useQuery({
		queryKey: reportKeys.list(queryParams),
		queryFn: async () => {
			const { data } = await api.get<ApiReportsResponse>(
				'/reports/list',
				{ params: queryParams },
			);
			return data;
		},
		meta: {
			errorMessage: 'No se pudo cargar la lista de reportes.',
		},
	});
}

import {
	Campus,
	FaultType,
	ImpactLevel,
	ReportType,
	ServiceType,
} from '@/types/domain.types';
import { z } from 'zod';

export const CreateReportSchema = z
	.object({
		type: z.enum(ReportType, { message: 'Tipo de reporte inválido' }),
		faultType: z
			.enum(FaultType, { message: 'Selecciona un tipo de falla' })
			.optional(),
		serviceType: z
			.enum(ServiceType, { message: 'Selecciona un tipo de servicio' })
			.optional(),
		subcategory: z.string().min(1, 'Especifica una subcategoría'),
		sede: z.enum(Campus, { message: 'Selecciona una sede' }),
		location: z.string().min(1, 'Especifica el edificio o aula'),
		description: z.string().optional(),
		evidenceUrls: z.array(z.string()).optional(),
		impact: z
			.enum(ImpactLevel, { message: 'Selecciona el nivel de impacto' })
			.optional(),
	})
	.superRefine((data, ctx) => {
		if (data.type === ReportType.FAULT) {
			if (!data.faultType) {
				ctx.addIssue({
					code: 'custom',
					message: 'Selecciona un tipo de falla',
					path: ['faultType'],
				});
			}
			if (!data.impact) {
				ctx.addIssue({
					code: 'custom',
					message: 'Selecciona el nivel de impacto',
					path: ['impact'],
				});
			}
			if (!data.description?.trim()) {
				ctx.addIssue({
					code: 'custom',
					message: 'Agrega una descripción del problema',
					path: ['description'],
				});
			}
		} else {
			if (!data.serviceType) {
				ctx.addIssue({
					code: 'custom',
					message: 'Selecciona un tipo de servicio',
					path: ['serviceType'],
				});
			}
		}
	});

export type CreateReportFormValues = z.infer<typeof CreateReportSchema>;

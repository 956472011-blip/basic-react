import { z } from 'zod';

export const profileSchema = z.object({
	name: z.string().trim().min(2, '姓名至少需要 2 个字符'),
	role: z.enum(['frontend', 'fullstack'], '请选择学习方向')
});

export type ProfileFormValues = z.infer<typeof profileSchema>;

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { profileSchema, type ProfileFormValues } from '../../schemas/profile';

export function ProfileForm() {
	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitSuccessful }
	} = useForm<ProfileFormValues>({
		resolver: zodResolver(profileSchema),
		defaultValues: {
			name: '',
			role: 'frontend'
		}
	});

	const onSubmit = (values: ProfileFormValues) => {
		console.log('profile form values:', values);
	};

	return (
		<form className="profile-form" onSubmit={handleSubmit(onSubmit)}>
			<div>
				<h2>表单校验</h2>
				<p>React Hook Form 负责表单状态，Zod 负责数据规则。</p>
			</div>

			<label>
				姓名
				<input {...register('name')} placeholder="请输入姓名" />
				{errors.name ? <span>{errors.name.message}</span> : null}
			</label>

			<label>
				方向
				<select {...register('role')}>
					<option value="frontend">前端工程师</option>
					<option value="fullstack">全栈工程师</option>
				</select>
				{errors.role ? <span>{errors.role.message}</span> : null}
			</label>

			<button className="primary-button" type="submit">
				提交
			</button>

			{isSubmitSuccessful ? (
				<p className="success-text">校验通过，数据已经打印到控制台。</p>
			) : null}
		</form>
	);
}

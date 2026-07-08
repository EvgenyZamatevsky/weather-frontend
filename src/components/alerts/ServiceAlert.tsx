type ServiceAlertProps = {
	message: string
}

export function ServiceAlert({ message }: ServiceAlertProps) {
	return <p className='alert'>{message}</p>
}

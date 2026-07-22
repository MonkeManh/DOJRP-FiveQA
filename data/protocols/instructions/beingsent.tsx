export default function BeingSent({ service }: { service: 'EMS' | 'Fire' }) {
	return service === 'EMS' ? (
		<p>
			I am sending the <b className="font-bold">paramedics</b>{' '}
			<span className="text-base text-red-700">(ambulance)</span> to help
			you now. <b className="font-bold">Stay on the line</b> and I&apos;ll
			tell you <b className="font-bold">exactly</b> what to do next.
		</p>
	) : service === 'Fire' ? (
		<p>
			The <b className="font-bold">fire department</b> is being sent.{' '}
			<b className="font-bold">Stay on the line</b>, and I&apos;ll tell
			you <b className="font-bold">exactly</b> what to do next.
		</p>
	) : null
}

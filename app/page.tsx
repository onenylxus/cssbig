export default function Home() {
	return (
		<div
			className="flex flex-col items-center justify-center bg-background min-h-[100vh]"
		>
			<h1 className="text-3xl font-bold mb-6">
				CSS Background Image Generator
			</h1>
			<div className="flex flex-row gap-4 w-full max-w-[80vh] justify-center">
				<input
					type="number"
					placeholder="width"
					className="px-4 py-2 rounded border border-gray-300 w-24"
				/>
				<input
					type="number"
					placeholder="height"
					className="px-4 py-2 rounded border border-gray-300 w-24"
				/>
				<input
					type="text"
					placeholder="background"
					className="px-4 py-2 rounded border border-gray-300 flex-1 min-w-[16rem]"
				/>
				<button
					type="button"
					className="px-6 py-2 rounded bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
				>
					Generate
				</button>
			</div>
		</div>
	);
}

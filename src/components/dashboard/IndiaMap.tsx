import { useState, useMemo, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

export type MapMetric = "updates" | "enrollments" | "demographics" | "growthRate" | "updatesPer1000" | "enrollmentRatio";

interface IndiaMapProps {
	data: any[];
	selectedDataType: MapMetric;
	onStateClick: (state: any) => void;
	activeState?: string | null;
	districtData?: any[];
	customQuantiles?: number[];
	customDistrictAverage?: number;
}

// Stylized geometric paths for India states (Block design)
const INDIA_STATES: Record<string, { path: string; name: string; center: [number, number] }> = {
	"Jammu and Kashmir": {
		path: "M 320 80 L 380 75 L 400 120 L 360 140 L 320 130 L 310 100 Z",
		name: "Jammu and Kashmir",
		center: [350, 100]
	},
	"Ladakh": {
		path: "M 380 75 L 440 85 L 450 130 L 400 120 Z",
		name: "Ladakh",
		center: [415, 100]
	},
	"Himachal Pradesh": {
		path: "M 360 140 L 410 145 L 420 180 L 370 175 Z",
		name: "Himachal Pradesh",
		center: [390, 160]
	},
	"Punjab": {
		path: "M 310 140 L 360 140 L 370 175 L 320 175 Z",
		name: "Punjab",
		center: [340, 160]
	},
	"Uttarakhand": {
		path: "M 410 145 L 460 155 L 470 200 L 420 180 Z",
		name: "Uttarakhand",
		center: [440, 175]
	},
	"Haryana": {
		path: "M 320 175 L 370 175 L 380 210 L 330 210 Z",
		name: "Haryana",
		center: [350, 190]
	},
	"Delhi": {
		path: "M 370 200 L 390 200 L 395 220 L 375 220 Z",
		name: "Delhi",
		center: [382, 210]
	},
	"Uttar Pradesh": {
		path: "M 400 260 L 480 250 L 500 320 L 420 330 L 400 290 Z",
		name: "Uttar Pradesh",
		center: [450, 290]
	},
	"Rajasthan": {
		path: "M 280 240 L 380 230 L 400 320 L 300 330 L 280 280 Z",
		name: "Rajasthan",
		center: [340, 280]
	},
	"Gujarat": {
		path: "M 200 340 L 280 340 L 290 410 L 210 400 L 190 370 Z",
		name: "Gujarat",
		center: [240, 370]
	},
	"Madhya Pradesh": {
		path: "M 310 340 L 410 330 L 430 400 L 330 410 Z",
		name: "Madhya Pradesh",
		center: [370, 370]
	},
	"Chhattisgarh": {
		path: "M 415 410 L 455 410 L 465 470 L 425 470 Z",
		name: "Chhattisgarh",
		center: [440, 440]
	},
	"Bihar": {
		path: "M 490 260 L 560 265 L 575 320 L 505 320 Z",
		name: "Bihar",
		center: [530, 290]
	},
	"Jharkhand": {
		path: "M 500 330 L 570 330 L 580 390 L 510 390 Z",
		name: "Jharkhand",
		center: [540, 360]
	},
	"West Bengal": {
		path: "M 580 330 L 630 330 L 640 420 L 590 430 L 585 380 Z",
		name: "West Bengal",
		center: [610, 380]
	},
	"Odisha": {
		path: "M 470 410 L 550 410 L 570 480 L 490 480 Z",
		name: "Odisha",
		center: [520, 445]
	},
	"Maharashtra": {
		path: "M 250 420 L 350 420 L 370 500 L 270 500 Z",
		name: "Maharashtra",
		center: [310, 460]
	},
	"Telangana": {
		path: "M 370 480 L 440 480 L 450 540 L 380 540 Z",
		name: "Telangana",
		center: [410, 510]
	},
	"Andhra Pradesh": {
		path: "M 450 480 L 520 480 L 500 580 L 430 570 Z",
		name: "Andhra Pradesh",
		center: [480, 530]
	},
	"Karnataka": {
		path: "M 300 510 L 380 510 L 390 590 L 320 600 Z",
		name: "Karnataka",
		center: [345, 555]
	},
	"Goa": {
		path: "M 285 520 L 305 520 L 308 540 L 288 540 Z",
		name: "Goa",
		center: [295, 530]
	},
	"Kerala": {
		path: "M 330 610 L 360 610 L 355 680 L 325 670 Z",
		name: "Kerala",
		center: [342, 645]
	},
	"Tamil Nadu": {
		path: "M 370 610 L 430 600 L 410 680 L 360 680 Z",
		name: "Tamil Nadu",
		center: [400, 645]
	},
	"Assam": {
		path: "M 650 280 L 720 280 L 730 320 L 660 330 Z",
		name: "Assam",
		center: [690, 305]
	},
	"Arunachal Pradesh": {
		path: "M 670 230 L 750 230 L 760 270 L 680 275 Z",
		name: "Arunachal Pradesh",
		center: [715, 250]
	},
	"Sikkim": {
		path: "M 580 240 L 610 240 L 615 270 L 585 270 Z",
		name: "Sikkim",
		center: [597, 255]
	},
	"Nagaland": {
		path: "M 730 280 L 760 280 L 765 310 L 735 310 Z",
		name: "Nagaland",
		center: [747, 295]
	},
	"Manipur": {
		path: "M 730 320 L 760 320 L 765 350 L 735 350 Z",
		name: "Manipur",
		center: [747, 335]
	},
	"Mizoram": {
		path: "M 720 360 L 750 360 L 745 400 L 715 390 Z",
		name: "Mizoram",
		center: [732, 380]
	},
	"Tripura": {
		path: "M 680 360 L 710 360 L 705 390 L 675 390 Z",
		name: "Tripura",
		center: [692, 375]
	},
	"Meghalaya": {
		path: "M 650 335 L 710 335 L 705 365 L 645 365 Z",
		name: "Meghalaya",
		center: [677, 350]
	}
};

export function IndiaMap({ data, selectedDataType, onStateClick, activeState, districtData, customQuantiles, customDistrictAverage }: IndiaMapProps) {
	const [hoveredState, setHoveredState] = useState<string | null>(null);
	const [hoveredDistrict, setHoveredDistrict] = useState<any | null>(null);
	// activeState prop takes precedence over local state for visual selection if provided
	const [localSelectedState, setLocalSelectedState] = useState<string | null>(null);
	const effectiveSelectedState = activeState || localSelectedState;
	const [zoom, setZoom] = useState(1);
	const [pan, setPan] = useState({ x: 0, y: 0 });
	const svgRef = useRef<SVGSVGElement>(null);

	const maxValue = useMemo(() => {
		return Math.max(...data.map(d => d[selectedDataType] || 1), 1);
	}, [data, selectedDataType]);



	// Calculate quantiles for distinct colors
	const quantiles = useMemo(() => {
		if (customQuantiles && customQuantiles.length === 4) return customQuantiles;

		const values = data.map(d => d[selectedDataType] || 0).sort((a, b) => a - b);
		if (values.length === 0) return [0, 0, 0, 0, 0];
		return [
			values[Math.floor(values.length * 0.2)],
			values[Math.floor(values.length * 0.4)],
			values[Math.floor(values.length * 0.6)],
			values[Math.floor(values.length * 0.8)]
		];
	}, [data, selectedDataType, customQuantiles]);

	const getStateValue = (stateName: string) => {
		const normalizedName = stateName.toLowerCase().replace(/ & /g, " and ");
		const stateData = data.find(d => d.state.toLowerCase().replace(/ & /g, " and ") === normalizedName);
		return stateData ? stateData[selectedDataType] : 0;
	};

	const getStateRanking = (stateName: string) => {
		const normalizedName = stateName.toLowerCase().replace(/ & /g, " and ");
		const stateData = data.find(d => d.state.toLowerCase().replace(/ & /g, " and ") === normalizedName);
		return stateData;
	};

	const getStateColor = (stateName: string): string => {
		const value = getStateValue(stateName);

		if (value <= quantiles[0]) return "#fefce8"; // Yellow 50
		if (value <= quantiles[1]) return "#fde047"; // Yellow 300
		if (value <= quantiles[2]) return "#facc15"; // Yellow 400
		if (value <= quantiles[3]) return "#eab308"; // Yellow 500
		return "#ca8a04"; // Yellow 600
	};

	const getDistrictColor = (val: number, avg: number) => {
		if (val > avg * 1.5) return "#22c55e"; // Green High
		if (val < avg * 0.5) return "#ef4444"; // Red Low
		return "#f8fafc"; // White Normal
	};

	// Auto-zoom effect when activeState changes
	useEffect(() => {
		if (activeState && INDIA_STATES[activeState]) {
			const stateInfo = INDIA_STATES[activeState];
			const [cx, cy] = stateInfo.center;
			const targetZoom = 3;
			// Calculate pan to center the state
			// screen_center = (world_pos * zoom) + pan
			// 400 = cx * 3 + panX => panX = 400 - cx * 3
			// 350 = cy * 3 + panY => panY = 350 - cy * 3
			const targetPanX = 400 - (cx * targetZoom);
			const targetPanY = 350 - (cy * targetZoom);

			setZoom(targetZoom);
			setPan({ x: targetPanX, y: targetPanY });
		} else if (activeState === null && zoom !== 1) {
			// Reset only if explicitly cleared
			resetView();
		}
	}, [activeState]);

	const handleStateClick = (stateName: string) => {
		const normalizedName = stateName.toLowerCase().replace(/ & /g, " and ");
		const stateData = data.find(d => d.state.toLowerCase().replace(/ & /g, " and ") === normalizedName);
		setLocalSelectedState(stateName);
		// Pass just the name or the full object? The prop expects (state: any).
		// Existing code passed the data object.
		if (stateData) {
			onStateClick(stateData);
		} else {
			// Fallback if data not found (e.g. no data for state yet)
			onStateClick({ state: stateName });
		}
	};

	const resetView = () => {
		setZoom(1);
		setPan({ x: 0, y: 0 });
		onStateClick({ state: null });
	};

	return (
		<div className="relative w-full h-full bg-gradient-to-br from-background to-muted/30 rounded-lg overflow-hidden border border-border">
			{/* Zoom Controls UI */}
			<div className="absolute top-4 right-4 z-20 flex flex-col gap-2">
				<button
					onClick={() => setZoom(prev => Math.min(prev + 0.2, 3))}
					className="p-2 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-lg shadow-sm hover:bg-slate-50 text-slate-600 transition-all"
				>
					<ZoomIn className="w-4 h-4" />
				</button>
				<button
					onClick={() => setZoom(prev => Math.max(prev - 0.2, 0.5))}
					className="p-2 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-lg shadow-sm hover:bg-slate-50 text-slate-600 transition-all"
				>
					<ZoomOut className="w-4 h-4" />
				</button>
				<button
					onClick={resetView}
					className="p-2 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-lg shadow-sm hover:bg-slate-50 text-slate-600 transition-all"
				>
					<RotateCcw className="w-4 h-4" />
				</button>
			</div>

			<div className="absolute top-4 left-4 z-20 pointer-events-none">
				<AnimatePresence>
					{hoveredState && (
						<motion.div
							initial={{ opacity: 0, x: -10 }}
							animate={{ opacity: 1, x: 0 }}
							exit={{ opacity: 0, x: -10 }}
							className="bg-white/95 backdrop-blur-md p-4 rounded-xl border border-slate-200 shadow-xl pointer-events-none w-64"
						>
							<h4 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-2 mb-3">{hoveredState}</h4>

							<div className="space-y-3">
								<div className="flex justify-between items-center">
									<span className="text-sm text-slate-500">Total Updates</span>
									<span className="text-sm font-semibold text-slate-900">{getStateRanking(hoveredState)?.updates?.toLocaleString() || "N/A"}</span>
								</div>

								<div className="flex justify-between items-center">
									<span className="text-sm text-slate-500">Growth (YoY)</span>
									<span className={cn(
										"text-sm font-semibold",
										(getStateRanking(hoveredState)?.growthRate || 0) > 0 ? "text-green-600" : "text-red-600"
									)}>
										{getStateRanking(hoveredState)?.growthRate || 0}%
									</span>
								</div>

								<div className="flex justify-between items-center">
									<span className="text-sm text-slate-500">Per 1000</span>
									<span className="text-sm font-semibold text-slate-900">{getStateRanking(hoveredState)?.updatesPer1000 || 0}</span>
								</div>

								<div className="flex justify-between items-center pt-2 border-t border-slate-100 mt-2">
									<span className="text-xs font-bold uppercase tracking-wider text-slate-400">Rank</span>
									<div className="flex items-center gap-1">
										<span className="w-5 h-5 rounded-full bg-slate-900 text-white text-[10px] flex items-center justify-center font-bold">
											#{getStateRanking(hoveredState)?.rank || "-"}
										</span>
									</div>
								</div>
							</div>
						</motion.div>
					)}


					{hoveredDistrict && (
						<motion.div
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: 10 }}
							className="bg-slate-900/95 backdrop-blur-md px-3 py-2 rounded-lg border border-slate-700 shadow-xl pointer-events-none z-50 absolute"
							style={{
								left: '50%',
								top: '10%',
								transform: 'translateX(-50%)'
							}}
						>
							<p className="text-sm font-bold text-white">{hoveredDistrict.district}</p>
							<p className="text-xs text-slate-300">
								Val: {hoveredDistrict.value?.toLocaleString()}
							</p>
						</motion.div>
					)}
				</AnimatePresence>
			</div>

			{/* SVG Map Rendering */}
			<svg
				ref={svgRef}
				viewBox="0 0 800 700"
				className="w-full h-full cursor-grab active:cursor-grabbing"
			>
				<g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
					<TooltipProvider>
						{Object.entries(INDIA_STATES).map(([stateName, stateInfo]) => {
							const color = getStateColor(stateName);
							const isSelected = effectiveSelectedState === stateName;
							return (
								<Tooltip key={stateName}>
									<TooltipTrigger asChild>
										<motion.path
											d={stateInfo.path}
											fill={color}
											stroke="white"
											strokeWidth={isSelected ? "3" : "1.5"}
											initial={{ opacity: 0, scale: 0.9 }}
											animate={{ opacity: 1, scale: 1 }}
											transition={{ duration: 0.5 }}
											className={cn(
												"cursor-pointer transition-all duration-200",
												isSelected && "drop-shadow-lg"
											)}
											onMouseEnter={() => setHoveredState(stateName)}
											onMouseLeave={() => setHoveredState(null)}
											onClick={() => handleStateClick(stateName)}
											style={{
												filter: isSelected || hoveredState === stateName ? "brightness(1.1) drop-shadow(0 4px 6px rgb(0 0 0 / 0.1))" : "none",
											}}
										/>
									</TooltipTrigger>
									<TooltipContent>
										<p className="font-bold">{stateName}</p>
										<p>{selectedDataType}: {getStateValue(stateName).toLocaleString()}</p>
									</TooltipContent>
								</Tooltip>
							);
						})}

						{/* District Pins Visualization */}
						<AnimatePresence>
							{effectiveSelectedState && districtData && INDIA_STATES[effectiveSelectedState] && (
								<>
									{districtData.slice(0, 15).map((district, index) => {
										// Generate deterministic random position based on district name hash
										const seed = district.district.split('').reduce((acc: number, char: string) => acc + char.charCodeAt(0), 0);
										const stateInfo = INDIA_STATES[effectiveSelectedState];
										const [cx, cy] = stateInfo.center;

										// Heuristic for "exact" positioning based on name
										let dirX = 0;
										let dirY = 0;
										const lowerName = district.district.toLowerCase();
										if (lowerName.includes('north')) dirY -= 15;
										if (lowerName.includes('south')) dirY += 15;
										if (lowerName.includes('east')) dirX += 15;
										if (lowerName.includes('west')) dirX -= 15;

										// Increased spread for better visibility
										// Pseudo-random offset within -35 to +35 range + directional bias
										const offsetX = (((seed % 70) - 35) + dirX) * (1 + (index % 3) * 0.2);
										const offsetY = ((((seed * 13) % 70) - 35) + dirY) * (1 + (index % 2) * 0.2);

										// Calculate number of mascots based on value vs average
										// Use selected data type for value comparison
										const currentMetricValue = district[selectedDataType] || district.value || 0;
										const avgVal = customDistrictAverage !== undefined
											? customDistrictAverage
											: (districtData.reduce((a, b) => a + (b[selectedDataType] || b.value || 0), 0) / districtData.length);

										const mascotCount = currentMetricValue > avgVal * 2 ? 3 : (currentMetricValue > avgVal ? 2 : 1);

										// Render multiple mascots if count > 1
										return Array.from({ length: mascotCount }).map((_, mIndex) => {
											// Add small random scatter for multiple mascots
											const scatterX = mIndex === 0 ? 0 : (mIndex === 1 ? 6 : -6);
											const scatterY = mIndex === 0 ? 0 : (mIndex === 1 ? 6 : 4);

											return (
												<motion.image
													key={`${district.district}-${mIndex}`}
													href="/image.png"
													x={cx + offsetX - 7 + scatterX}
													y={cy + offsetY - 7 + scatterY}
													width="14"
													height="14"
													initial={{ opacity: 0, scale: 0 }}
													animate={{
														opacity: 1,
														scale: 1,
														transition: { delay: 0.3 + (index * 0.05) + (mIndex * 0.1) }
													}}
													exit={{ opacity: 0, scale: 0 }}
													whileHover={{ scale: 2.5, zIndex: 50 }}
													className="cursor-pointer"
													style={{ pointerEvents: 'auto' }}
													onMouseEnter={() => setHoveredDistrict(district)}
													onMouseLeave={() => setHoveredDistrict(null)}
													// Apply filter based on performance for selected metric
													filter={(currentMetricValue > avgVal * 1.5)
														? "drop-shadow(0 0 4px #22c55e)" // High (Green Glow)
														: (currentMetricValue < avgVal * 0.6)
															? "drop-shadow(0 0 4px #ef4444)" // Low (Red Glow)
															: "none"
													}
												/>
											);
										});
									})}
								</>
							)}
						</AnimatePresence>
					</TooltipProvider>
				</g>
			</svg>

			<div className="absolute bottom-4 left-4 z-20 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-lg py-2 px-4 shadow-sm w-64">
				<p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 mt-1">
					{selectedDataType.replace(/([A-Z])/g, ' $1').toUpperCase()} SCALE
				</p>
				<div className="space-y-1">
					<div className="flex items-center gap-2">
						<div className="w-8 h-2 rounded-sm bg-[#ca8a04]"></div>
						<div className="flex justify-between w-full text-[10px] text-slate-600">
							<span>Top 20%</span>
							<span className="font-mono">{"> "}{quantiles[3]?.toLocaleString()}</span>
						</div>
					</div>
					<div className="flex items-center gap-2">
						<div className="w-8 h-2 rounded-sm bg-[#eab308]"></div>
						<div className="flex justify-between w-full text-[10px] text-slate-600">
							<span>60-80%</span>
							<span className="font-mono">{quantiles[2]?.toLocaleString()} - {quantiles[3]?.toLocaleString()}</span>
						</div>
					</div>
					<div className="flex items-center gap-2">
						<div className="w-8 h-2 rounded-sm bg-[#facc15]"></div>
						<div className="flex justify-between w-full text-[10px] text-slate-600">
							<span>40-60%</span>
							<span className="font-mono">{quantiles[1]?.toLocaleString()} - {quantiles[2]?.toLocaleString()}</span>
						</div>
					</div>
					<div className="flex items-center gap-2">
						<div className="w-8 h-2 rounded-sm bg-[#fde047]"></div>
						<div className="flex justify-between w-full text-[10px] text-slate-600">
							<span>20-40%</span>
							<span className="font-mono">{quantiles[0]?.toLocaleString()} - {quantiles[1]?.toLocaleString()}</span>
						</div>
					</div>
					<div className="flex items-center gap-2">
						<div className="w-8 h-2 rounded-sm bg-[#fefce8]"></div>
						<div className="flex justify-between w-full text-[10px] text-slate-600">
							<span>Bottom 20%</span>
							<span className="font-mono">{"< "}{quantiles[0]?.toLocaleString()}</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}



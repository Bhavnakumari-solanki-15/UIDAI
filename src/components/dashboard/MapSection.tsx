import { SectionHeader } from "@/components/ui/section-header";
import { useStateMapData } from "@/hooks/useBiometricData";
import { cn } from "@/lib/utils";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, ArrowLeft, Play, Pause, Clock, Filter, Layers } from "lucide-react";
import { useState, useEffect } from "react";
import { IndiaMap, MapMetric } from "@/components/dashboard/IndiaMap";

// Removed local DataType type to use MapMetric from IndiaMap


export function MapSection() {
    const [activeState, setActiveState] = useState<string | null>(null);
    const { data: stateMapData, districtData, isLoading, isError } = useStateMapData(activeState);
    const [selectedDataType, setSelectedDataType] = useState<MapMetric>("updates");

    // Time Slider Logic
    const [year, setYear] = useState(2025);
    const [isPlaying, setIsPlaying] = useState(false);

    // Simulate data based on year (Mock Logic: value = current / (1 + growth)^(2025-year))
    const getSimulatedData = () => {
        if (!stateMapData) return { simulatedStateData: [], simulatedDistrictData: [] };

        // Calculate factor based on year
        const yearsDiff = 2025 - year;

        const simulatedStateData = stateMapData.map(s => {
            const growth = s.growthRate || 5;
            const factor = Math.pow(1 + (growth / 100), yearsDiff);
            return {
                ...s,
                updates: Math.floor(s.updates / factor),
                enrollments: Math.floor(s.enrollments / factor),
                updatesPer1000: Math.floor(s.updatesPer1000 / factor),
            };
        });

        // Also simulate distinct district data if available
        const simulatedDistrictData = districtData ? districtData.map(d => {
            const growth = d.growthRate || 5;
            const factor = Math.pow(1 + (growth / 100), yearsDiff);
            const ratioFactor = Math.pow(1 + (2 / 100), yearsDiff); // Ratio grows slower, say 2% per year

            return {
                ...d,
                value: Math.floor(d.value / factor),
                updates: Math.floor((d.updates || d.value) / factor),
                updatesPer1000: Math.floor((d.updatesPer1000 || 0) / factor),
                enrollmentRatio: parseFloat(((d.enrollmentRatio || 0.5) / ratioFactor).toFixed(2))
            };
        }) : [];

        return { simulatedStateData, simulatedDistrictData };
    };

    const { simulatedStateData, simulatedDistrictData } = getSimulatedData();

    // Calculate Fixed Baselines (2025 Data) to ensure visualization scales against the "Max" potential
    // This ensures that as years progress, the map gets "darker" and more mascots appear.
    const baselineQuantiles = (() => {
        if (!stateMapData) return [0, 0, 0, 0];
        const values = stateMapData.map(d => d[selectedDataType] || 0).sort((a, b) => a - b);
        return [
            values[Math.floor(values.length * 0.2)],
            values[Math.floor(values.length * 0.4)],
            values[Math.floor(values.length * 0.6)],
            values[Math.floor(values.length * 0.8)]
        ];
    })();

    const baselineDistrictAvg = (() => {
        if (!districtData || districtData.length === 0) return 0;
        return districtData.reduce((a, b) => a + (b[selectedDataType] || b.value || 0), 0) / districtData.length;
    })();

    // Auto-play effect
    useEffect(() => {
        let interval: any;
        if (isPlaying) {
            interval = setInterval(() => {
                setYear(prev => {
                    if (prev >= 2025) {
                        setIsPlaying(false);
                        return 2025;
                    }
                    return prev + 1;
                });
            }, 800); // 0.8s per year
        }
        return () => clearInterval(interval);
    }, [isPlaying]);

    const getIntensityClass = (intensity: string) => {
        switch (intensity) {
            case "very-high":
                return "bg-blue-600";
            case "high":
                return "bg-blue-500";
            case "medium":
                return "bg-blue-400";
            case "low":
                return "bg-blue-300";
            default:
                return "bg-slate-200";
        }
    };

    const formatNumber = (num: number) => {
        if (selectedDataType === "growthRate") {
            return num.toFixed(1) + "%";
        }
        if (selectedDataType === "enrollmentRatio") {
            return num.toFixed(2);
        }
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + "M";
        }
        return num.toLocaleString();
    };

    const getDataValue = (state: any) => {
        return state[selectedDataType] || 0;
    };

    const getDistrictValue = (district: any) => {
        return district[selectedDataType] || district.value || 0;
    };

    const handleBackToAllIndia = () => {
        setActiveState(null);
    };

    return (
        <section id="map" className="py-12 bg-white rounded-xl shadow-sm mt-8">
            <div className="px-6">

                <SectionHeader
                    badge="Geographic Analysis"
                    title="Geographic Distribution of Biometric Updates Across India"
                    subtitle="State-wise and regional patterns in Aadhaar biometric update activity"
                />

                {isLoading ? (
                    <LoadingSkeleton />
                ) : isError ? (
                    <Alert variant="destructive" className="mt-10">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>
                            Failed to load map data. Please try again later.
                        </AlertDescription>
                    </Alert>
                ) : stateMapData ? (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">
                        {/* Interactive India Map */}
                        <div className="lg:col-span-2">
                            <h3 className="text-lg font-semibold text-slate-800 mb-6">
                                India Choropleth Map
                            </h3>
                            <div className="relative bg-slate-50 rounded-lg h-[500px] border border-slate-200 p-4">
                                <IndiaMap
                                    data={simulatedStateData}
                                    selectedDataType={selectedDataType}
                                    activeState={activeState}
                                    districtData={simulatedDistrictData}
                                    customQuantiles={baselineQuantiles}
                                    customDistrictAverage={baselineDistrictAvg}
                                    onStateClick={(state) => {
                                        console.log("State clicked:", state);
                                        if (state.state === null) {
                                            setActiveState(null);
                                        } else {
                                            setActiveState(state.state);
                                        }
                                    }}
                                />


                            </div>
                        </div>

                        {/* State List */}
                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-semibold text-slate-800">
                                    {activeState ? `${activeState} Districts` : "State-wise Data"}
                                </h3>
                                {activeState && (
                                    <button
                                        onClick={handleBackToAllIndia}
                                        className="text-sm flex items-center gap-1 text-slate-500 hover:text-slate-900 transition-colors"
                                    >
                                        <ArrowLeft className="w-3 h-3" />
                                        Back
                                    </button>
                                )}
                            </div>

                            {/* Advanced Controls Section */}
                            <div className="mb-6 space-y-4">
                                {/* Metric Toggles */}
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                                        <Filter className="w-3 h-3" /> Select Metric
                                    </label>
                                    <div className="grid grid-cols-2 gap-2">
                                        <button
                                            onClick={() => setSelectedDataType("updates")}
                                            className={cn(
                                                "px-3 py-2 text-xs font-medium rounded-md transition-all border",
                                                selectedDataType === "updates"
                                                    ? "bg-slate-900 text-white border-slate-900"
                                                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                                            )}
                                        >
                                            Total Updates
                                        </button>
                                        <button
                                            onClick={() => setSelectedDataType("updatesPer1000")}
                                            className={cn(
                                                "px-3 py-2 text-xs font-medium rounded-md transition-all border",
                                                selectedDataType === "updatesPer1000"
                                                    ? "bg-slate-900 text-white border-slate-900"
                                                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                                            )}
                                        >
                                            Per Capita
                                        </button>
                                        <button
                                            onClick={() => setSelectedDataType("growthRate")}
                                            className={cn(
                                                "px-3 py-2 text-xs font-medium rounded-md transition-all border",
                                                selectedDataType === "growthRate"
                                                    ? "bg-slate-900 text-white border-slate-900"
                                                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                                            )}
                                        >
                                            Growth Rate
                                        </button>
                                        <button
                                            onClick={() => setSelectedDataType("enrollmentRatio")}
                                            className={cn(
                                                "px-3 py-2 text-xs font-medium rounded-md transition-colors border",
                                                selectedDataType === "enrollmentRatio"
                                                    ? "bg-slate-900 text-white border-slate-900"
                                                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                                            )}
                                        >
                                            Ratio
                                        </button>
                                    </div>
                                </div>

                                {/* Time Slider Control */}
                                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                                    <div className="flex items-center justify-between mb-2">
                                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                                            <Clock className="w-3 h-3" /> Timeline: {year}
                                        </label>
                                        <button
                                            onClick={() => {
                                                if (year >= 2025) setYear(2020);
                                                setIsPlaying(!isPlaying);
                                            }}
                                            className="text-slate-900 hover:text-blue-600 transition-colors"
                                        >
                                            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                                        </button>
                                    </div>
                                    <input
                                        type="range"
                                        min="2020"
                                        max="2025"
                                        value={year}
                                        onChange={(e) => setYear(parseInt(e.target.value))}
                                        className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                    />
                                    <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                                        <span>2020</span>
                                        <span>2021</span>
                                        <span>2022</span>
                                        <span>2023</span>
                                        <span>2024</span>
                                        <span>2025</span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                                {!activeState ? (

                                    simulatedStateData && simulatedStateData
                                        .sort((a, b) => getDataValue(b) - getDataValue(a))
                                        .map((state, index) => (
                                            <div
                                                key={state.state}
                                                className="flex items-center justify-between p-3 rounded-md bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer"
                                                onClick={() => setActiveState(state.state)}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <span className="text-sm font-medium text-slate-400 w-6">
                                                        {index + 1}
                                                    </span>
                                                    <div
                                                        className={cn(
                                                            "w-3 h-3 rounded-full",
                                                            getIntensityClass(state.intensity)
                                                        )}
                                                    ></div>
                                                    <span className="font-medium text-slate-800">
                                                        {state.state}
                                                    </span>
                                                </div>
                                                <span className="text-sm font-semibold text-slate-800">
                                                    {formatNumber(getDataValue(state))}
                                                </span>
                                            </div>
                                        ))
                                ) : (
                                    simulatedDistrictData && simulatedDistrictData
                                        .sort((a, b) => getDistrictValue(b) - getDistrictValue(a))
                                        .map((district, index) => (
                                            <div
                                                key={district.district}
                                                className="flex items-center justify-between p-3 rounded-md bg-slate-50 hover:bg-slate-100 transition-colors"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <span className="text-sm font-medium text-slate-400 w-6">
                                                        {index + 1}
                                                    </span>
                                                    <div
                                                        className={cn(
                                                            "w-3 h-3 rounded-full",
                                                            getIntensityClass(district.intensity)
                                                        )}
                                                    ></div>
                                                    <span className="font-medium text-slate-800">
                                                        {district.district}
                                                    </span>
                                                </div>
                                                <span className="text-sm font-semibold text-slate-800">
                                                    {formatNumber(getDistrictValue(district))}
                                                </span>
                                            </div>
                                        ))
                                )}
                            </div>
                        </div>
                    </div>
                ) : null}
            </div>
        </section>
    );
}

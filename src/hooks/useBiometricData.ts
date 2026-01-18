import { useSupabaseAnalytics } from './useSupabaseAnalytics';

export const useStateMapData = (selectedState?: string | null) => {
    const { data, isLoading, error } = useSupabaseAnalytics(selectedState);

    // Transform analytics data to map format
    // Sort by enrollment to determine rank
    const sortedByEnrollment = [...data.stateWiseTrends].sort((a, b) => b.enrolment - a.enrolment);

    const stateMapData = data.stateWiseTrends.map(s => {
        // Determine intensity based on enrolment volume
        let intensity = 'low';
        if (s.enrolment > 5000000) intensity = 'very-high';
        else if (s.enrolment > 2000000) intensity = 'high';
        else if (s.enrolment > 500000) intensity = 'medium';

        // Mock additional metrics since they aren't in the raw API yet
        // In a real app, these would come from the backend or be calculated from historical data
        const updates = s.updates;
        const rank = sortedByEnrollment.findIndex(item => item.state === s.state) + 1;

        // Deterministic pseudo-random based on state name length/char codes for consistent "mock" values
        const seed = s.state.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
        const growthRate = ((seed % 20) - 5) + (Math.random() * 2); // Range -5% to +15%
        const updatesPer1000 = Math.floor((updates / 10000) * (1 + (seed % 10) / 10)); // Mock per capita

        return {
            id: s.state,
            state: s.state,
            updates, // Total Updates
            enrollments: s.enrolment,
            demographics: Math.floor(s.enrolment * 0.15),
            intensity,
            // New Metrics
            growthRate: parseFloat(growthRate.toFixed(1)),
            updatesPer1000,
            rank,
            enrollmentRatio: s.enrolment > 0 ? parseFloat((updates / s.enrolment).toFixed(2)) : 0
        };
    });

    const districtMapData = (data.districtWiseTrends || []).map(d => {
        // Create deterministic seed for district
        const seed = d.district.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);

        // Mock distinct values for parameters
        const updates = d.enrolment;
        const growthRate = ((seed % 25) - 5); // -5% to 20%
        const updatesPer1000 = Math.floor((d.enrolment / 500) * (1 + (seed % 10) / 10));
        const ratio = parseFloat((0.2 + (seed % 50) / 100).toFixed(2));

        return {
            district: d.district,
            value: d.enrolment, // Default relies on this, but we will augment it
            intensity: d.performance === 'High' ? 'very-high' : 'medium',
            // Specific metric values
            updates,
            growthRate,
            updatesPer1000,
            enrollmentRatio: ratio
        };
    });

    return {
        data: stateMapData,
        districtData: districtMapData,
        isLoading: isLoading || (stateMapData.length === 0 && !data.totalCitizens),
        isError: !!error
    };
};

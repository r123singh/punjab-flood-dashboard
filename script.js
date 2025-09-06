// Configuration - Easy to modify for different data sources
const config = {
    dataSource: 'flood_data.json', // Change to API URL when available
    updateInterval: 300000, // 5 minutes in milliseconds
    mapColors: {
        high: '#e74c3c',
        medium: '#f39c12',
        low: '#27ae60'
    }
};

// Global variables
let floodData = [];
let filteredData = [];
let currentTheme = 'light';

// Initialize the application
document.addEventListener('DOMContentLoaded', function () {
    initializeApp();
});

// Main initialization function
async function initializeApp() {
    try {
        await loadFloodData();
        setupEventListeners();
        populateFilters();
        renderDashboard();
        setupMapInteractivity();
        createScatterPlot();

        // Set up auto-refresh
        setInterval(loadFloodData, config.updateInterval);

    } catch (error) {
        console.error('Error initializing app:', error);
        showError('Failed to load flood data. Please check the data source.');
    }
}

// Load flood data from JSON file
async function loadFloodData() {
    try {
        const response = await fetch(config.dataSource);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        floodData = await response.json();
        filteredData = [...floodData];

                        // Hide loading spinner and show map
                document.getElementById('map-loading').style.display = 'none';
                document.getElementById('punjab-map').style.display = 'block';
                document.getElementById('heatmap-legend').style.display = 'block';

        console.log('Flood data loaded successfully:', floodData);
        console.log('Sample district data:', floodData[0]);
    } catch (error) {
        console.error('Error loading flood data:', error);
        // Use fallback data if file not found
                        floodData = getFallbackData();
                filteredData = [...floodData];
                document.getElementById('map-loading').style.display = 'none';
                document.getElementById('punjab-map').style.display = 'block';
                document.getElementById('heatmap-legend').style.display = 'block';
    }
}

// Fallback data in case JSON file is not available
function getFallbackData() {
    return [
        {
            district: "Amritsar",
            latitude: 31.6340,
            longitude: 74.8723,
            flood_affected_area_km2: 125.5,
            population_affected: 45000,
            severity: "high"
        },
        {
            district: "Gurdaspur",
            latitude: 32.0419,
            longitude: 75.4053,
            flood_affected_area_km2: 89.2,
            population_affected: 32000,
            severity: "medium"
        },
        {
            district: "Pathankot",
            latitude: 32.2748,
            longitude: 75.6527,
            flood_affected_area_km2: 45.8,
            population_affected: 18000,
            severity: "low"
        },
        {
            district: "Tarn Taran",
            latitude: 31.4504,
            longitude: 74.9258,
            flood_affected_area_km2: 156.3,
            population_affected: 52000,
            severity: "high"
        },
        {
            district: "Faridkot",
            latitude: 30.6739,
            longitude: 74.7559,
            flood_affected_area_km2: 67.4,
            population_affected: 25000,
            severity: "medium"
        },
        {
            district: "Ludhiana",
            latitude: 30.9010,
            longitude: 75.8573,
            flood_affected_area_km2: 98.7,
            population_affected: 38000,
            severity: "medium"
        },
        {
            district: "Jalandhar",
            latitude: 31.3260,
            longitude: 75.5762,
            flood_affected_area_km2: 112.3,
            population_affected: 42000,
            severity: "high"
        },
        {
            district: "Patiala",
            latitude: 30.3398,
            longitude: 76.3869,
            flood_affected_area_km2: 78.9,
            population_affected: 29000,
            severity: "medium"
        },
        {
            district: "Bathinda",
            latitude: 30.2115,
            longitude: 74.9455,
            flood_affected_area_km2: 54.2,
            population_affected: 21000,
            severity: "low"
        },
        {
            district: "Moga",
            latitude: 30.8154,
            longitude: 75.1711,
            flood_affected_area_km2: 43.6,
            population_affected: 16000,
            severity: "low"
        }
    ];
}

// Setup event listeners
function setupEventListeners() {
    // Theme toggle
    document.getElementById('theme-icon').addEventListener('click', toggleTheme);

    // Filter changes
    document.getElementById('district-filter').addEventListener('change', applyFilters);
    document.getElementById('severity-filter').addEventListener('change', applyFilters);
    document.getElementById('area-filter').addEventListener('change', applyFilters);
}

// Populate filter dropdowns
function populateFilters() {
    const districtFilter = document.getElementById('district-filter');
    const districts = [...new Set(floodData.map(item => item.district))].sort();

    districts.forEach(district => {
        const option = document.createElement('option');
        option.value = district;
        option.textContent = district;
        districtFilter.appendChild(option);
    });
}

// Apply filters to data
function applyFilters() {
    const districtFilter = document.getElementById('district-filter').value;
    const severityFilter = document.getElementById('severity-filter').value;
    const areaFilter = document.getElementById('area-filter').value;

    filteredData = floodData.filter(item => {
        const districtMatch = !districtFilter || item.district === districtFilter;
        const severityMatch = !severityFilter || item.severity === severityFilter;

        let areaMatch = true;
        if (areaFilter) {
            switch (areaFilter) {
                case 'high':
                    areaMatch = item.flood_affected_area_km2 > 100;
                    break;
                case 'medium':
                    areaMatch = item.flood_affected_area_km2 >= 50 && item.flood_affected_area_km2 <= 100;
                    break;
                case 'low':
                    areaMatch = item.flood_affected_area_km2 < 50;
                    break;
            }
        }

        return districtMatch && severityMatch && areaMatch;
    });

    renderDashboard();
    createScatterPlot();
}

// Render the main dashboard
function renderDashboard() {
    updateMetrics();
    updateSeverityChart();
    updateMostAffectedDistrict();
    updateDataTable();
    updateMapColors();
}

// Update metric cards
function updateMetrics() {
    const totalDistricts = filteredData.length;
    const totalVillages = filteredData.reduce((sum, item) => sum + item.villages_under_water, 0);
    const totalArea = filteredData.reduce((sum, item) => sum + item.flood_affected_area_km2, 0);
    const totalPopulation = filteredData.reduce((sum, item) => sum + item.population_affected, 0);

    document.getElementById('total-districts').textContent = totalDistricts;
    document.getElementById('total-villages').textContent = totalVillages;
    document.getElementById('villages-under-water').textContent = filteredData.reduce((sum, item) => sum + item.villages_under_water, 0);
    document.getElementById('villages-drying-up').textContent = filteredData.reduce((sum, item) => sum + item.villages_drying_up, 0);
    document.getElementById('total-area').textContent = totalArea.toFixed(1);
    document.getElementById('total-population').textContent = totalPopulation.toLocaleString();
}

// Update severity distribution chart
function updateSeverityChart() {
    const severityCounts = {
        high: filteredData.filter(item => item.severity === 'high').length,
        medium: filteredData.filter(item => item.severity === 'medium').length,
        low: filteredData.filter(item => item.severity === 'low').length
    };

    const maxCount = Math.max(...Object.values(severityCounts));

    Object.keys(severityCounts).forEach(severity => {
        const bar = document.querySelector(`[data-severity="${severity}"]`);
        const count = severityCounts[severity];
        const height = maxCount > 0 ? (count / maxCount) * 100 : 0;

        bar.style.height = `${height}%`;
        bar.querySelector('.bar-value').textContent = count;
    });
}

// Update most affected district
function updateMostAffectedDistrict() {
    if (filteredData.length === 0) {
        document.getElementById('most-affected-name').textContent = 'No data';
        return;
    }

    const mostAffected = filteredData.reduce((max, current) =>
        current.population_affected > max.population_affected ? current : max
    );

    document.getElementById('most-affected-name').textContent = mostAffected.district;
    document.getElementById('most-affected-area').textContent = mostAffected.flood_affected_area_km2.toFixed(1);
    document.getElementById('most-affected-population').textContent = mostAffected.population_affected.toLocaleString();

    const severityBadge = document.getElementById('most-affected-severity');
    severityBadge.textContent = mostAffected.severity.toUpperCase();
    severityBadge.className = `severity-badge severity-${mostAffected.severity}`;
}

// Update data table
function updateDataTable() {
    const tableBody = document.getElementById('table-body');
    tableBody.innerHTML = '';

    filteredData.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
                    <td>${item.district}</td>
                    <td>${item.flood_affected_area_km2.toFixed(1)}</td>
                    <td>${item.population_affected.toLocaleString()}</td>
                    <td><span class="severity-badge severity-${item.severity}">${item.severity.toUpperCase()}</span></td>
                    <td>${item.latitude.toFixed(4)}, ${item.longitude.toFixed(4)}</td>
                `;
        tableBody.appendChild(row);
    });
}

// Setup map interactivity
function setupMapInteractivity() {
    const districts = document.querySelectorAll('.district');
    const tooltip = document.getElementById('tooltip');

    districts.forEach(district => {
        district.addEventListener('mouseenter', function (e) {
            const districtName = this.getAttribute('data-district');
            const data = floodData.find(item => item.district === districtName);

            if (data) {
                tooltip.innerHTML = `
                            <strong>${data.district}</strong><br>
                            Area: ${data.flood_affected_area_km2.toFixed(1)} km²<br>
                            Population: ${data.population_affected.toLocaleString()}<br>
                            Severity: ${data.severity.toUpperCase()}
                        `;
                tooltip.classList.add('show');
            }
        });

        district.addEventListener('mousemove', function (e) {
            tooltip.style.left = e.pageX + 10 + 'px';
            tooltip.style.top = e.pageY - 10 + 'px';
        });

        district.addEventListener('mouseleave', function () {
            tooltip.classList.remove('show');
        });

        district.addEventListener('click', function () {
            const districtName = this.getAttribute('data-district');
            document.getElementById('district-filter').value = districtName;
            applyFilters();
        });
    });
}

// Update map colors based on filtered data with heatmap intensity
function updateMapColors() {
    const districts = document.querySelectorAll('.district');

    // Calculate intensity ranges for each severity level
    const intensityRanges = calculateIntensityRanges();

    console.log('Updating map colors with intensity ranges:', intensityRanges);

    districts.forEach(district => {
        const districtName = district.getAttribute('data-district');
        const data = filteredData.find(item => item.district === districtName);

        if (data) {
            // Calculate intensity level based on affected area and population
            const intensity = calculateIntensity(data, intensityRanges);
            const newClassName = `district severity-${data.severity} intensity-${intensity}`;
            
            console.log(`District: ${districtName}, Severity: ${data.severity}, Intensity: ${intensity}, Class: ${newClassName}`);
            
            // Clear any existing severity classes and apply new ones
            // Remove severity-* and intensity-* classes without using replace
            // Remove severity-* and intensity-* classes using classList API (no split)
            var toRemove = [];
            for (var i = 0; i < district.classList.length; i++) {
                var cls = district.classList[i];
                if (/^severity-\w+$/.test(cls) || /^intensity-\d+$/.test(cls)) {
                    toRemove.push(cls);
                }
            }
            toRemove.forEach(function(cls) {
                district.classList.remove(cls);
            });
            district.className = newClassName;
            
            // Force apply the color as a fallback
            if (data.severity === 'high') {
                district.style.fill = '#e53e3e';
            } else if (data.severity === 'medium') {
                district.style.fill = '#ed8936';
            } else if (data.severity === 'low') {
                district.style.fill = '#38a169';
            }
        } else {
            district.className = 'district';
            district.style.fill = '#bdc3c7'; // Gray for filtered out districts
        }
    });
}

// Calculate intensity ranges for heatmap visualization
function calculateIntensityRanges() {
    if (filteredData.length === 0) return { high: [], medium: [], low: [] };

    // Group data by severity
    const severityGroups = {
        high: filteredData.filter(item => item.severity === 'high'),
        medium: filteredData.filter(item => item.severity === 'medium'),
        low: filteredData.filter(item => item.severity === 'low')
    };

    const ranges = {};

    // Calculate ranges for each severity level
    Object.keys(severityGroups).forEach(severity => {
        const group = severityGroups[severity];
        if (group.length === 0) {
            ranges[severity] = [];
            return;
        }

        // Use a combination of area and population for intensity calculation
        const values = group.map(item => 
            (item.flood_affected_area_km2 * 0.6) + (item.population_affected / 1000 * 0.4)
        );

        const min = Math.min(...values);
        const max = Math.max(...values);
        const range = max - min;

        // Create 9 intensity levels
        ranges[severity] = [];
        for (let i = 1; i <= 9; i++) {
            ranges[severity].push(min + (range * (i - 1) / 8));
        }
    });

    return ranges;
}

// Calculate intensity level for a specific district
function calculateIntensity(data, ranges) {
    const severity = data.severity;
    const severityRanges = ranges[severity];
    
    if (!severityRanges || severityRanges.length === 0) return 1;

    // Calculate combined value (area + population)
    const value = (data.flood_affected_area_km2 * 0.6) + (data.population_affected / 1000 * 0.4);

    // Find appropriate intensity level
    for (let i = 0; i < severityRanges.length; i++) {
        if (value <= severityRanges[i]) {
            return Math.max(1, i + 1);
        }
    }

    return 9; // Maximum intensity
}

// Create scatter plot
function createScatterPlot() {
    const scatterPlot = document.getElementById('scatter-plot');
    // x and y axis label
    const xAxisLabel = document.createElement('div');
    xAxisLabel.className = 'scatter-plot-x-axis-label';
    xAxisLabel.textContent = 'Area Affected (km²)';
    scatterPlot.appendChild(xAxisLabel);
    const yAxisLabel = document.createElement('div');
    yAxisLabel.className = 'scatter-plot-y-axis-label';
    yAxisLabel.textContent = 'Population Affected';
    scatterPlot.innerHTML = '';
    
    scatterPlot.appendChild(xAxisLabel);
    scatterPlot.appendChild(yAxisLabel);
    if (filteredData.length === 0) return;

    const maxArea = Math.max(...filteredData.map(item => item.flood_affected_area_km2));
    const maxPopulation = Math.max(...filteredData.map(item => item.population_affected));

    filteredData.forEach(item => {
        const point = document.createElement('div');
        point.className = `scatter-point severity-${item.severity}`;

        const x = (item.flood_affected_area_km2 / maxArea) * 90 + 5; // 5-95% of width
        const y = 95 - ((item.population_affected / maxPopulation) * 90); // Inverted Y axis

        point.style.left = `${x}%`;
        point.style.top = `${y}%`;
        point.title = `${item.district}: ${item.flood_affected_area_km2.toFixed(1)} km², ${item.population_affected.toLocaleString()} people`;

        scatterPlot.appendChild(point);
    });
}

// Toggle theme
function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.body.setAttribute('data-theme', currentTheme);

    const themeIcon = document.getElementById('theme-icon');
    themeIcon.textContent = currentTheme === 'light' ? '🌙' : '☀️';
}

// Show error message
function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: #e74c3c;
                color: white;
                padding: 1rem;
                border-radius: 5px;
                z-index: 1000;
                max-width: 300px;
            `;
    errorDiv.textContent = message;
    document.body.appendChild(errorDiv);

    setTimeout(() => {
        document.body.removeChild(errorDiv);
    }, 5000);
}

// Utility function to format numbers
function formatNumber(num) {
    return num.toLocaleString();
}

// Export data function (for future use)
function exportData() {
    const dataStr = JSON.stringify(filteredData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'flood_data_export.json';
    link.click();
    URL.revokeObjectURL(url);
}

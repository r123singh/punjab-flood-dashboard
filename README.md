# Punjab Flood Monitoring Dashboard

A comprehensive, single-page web application for monitoring flood conditions across Punjab, India districts. Built with vanilla HTML, CSS, and JavaScript - no external dependencies required.

## Features

### 🗺️ Interactive Map
- SVG-based map of Punjab districts
- Color-coded districts by flood severity (Red: High, Orange: Medium, Green: Low)
- Clickable districts with detailed tooltips
- Real-time filtering and updates

### 📊 Dashboard Components
1. **Interactive Map** - Visual representation of flood-affected areas
2. **Total Districts Affected** - Count of affected districts
3. **Total Area Affected** - Sum of flood-affected area in km²
4. **Total Population Affected** - Total number of people affected
5. **Severity Distribution Chart** - Bar chart showing severity breakdown
6. **Most Affected District** - Highlighted district with highest impact
7. **Data Table** - Complete district-wise flood data
8. **Scatter Plot** - Population vs Area affected visualization
9. **Update Instructions** - Guidelines for data management

### 🎛️ Interactive Features
- **Real-time Filtering**: Filter by district, severity, and area affected
- **Dark Mode Toggle**: Switch between light and dark themes
- **Responsive Design**: Mobile-friendly layout
- **Accessibility**: ARIA attributes and keyboard navigation
- **Animations**: Smooth transitions and loading effects

## File Structure

```
aidbot/
├── index.html          # Main application file
├── flood_data.json     # Sample flood data
└── README.md          # This file
```

## Usage

1. **Local Development**: Simply open `index.html` in a web browser
2. **Data Updates**: Modify `flood_data.json` with latest flood data
3. **Refresh**: Reload the page to see updated information

## Data Format

The `flood_data.json` file contains an array of district objects with the following structure:

```json
{
  "district": "Amritsar",
  "latitude": 31.6340,
  "longitude": 74.8723,
  "flood_affected_area_km2": 125.5,
  "population_affected": 45000,
  "severity": "high",
  "last_updated": "2024-01-15T10:30:00Z",
  "water_level_meters": 8.2,
  "evacuation_centers": 12,
  "relief_camps": 8
}
```

### Required Fields:
- `district`: District name
- `latitude`: GPS latitude
- `longitude`: GPS longitude  
- `flood_affected_area_km2`: Area affected in square kilometers
- `population_affected`: Number of people affected
- `severity`: "high", "medium", or "low"

### Optional Fields:
- `last_updated`: ISO timestamp
- `water_level_meters`: Current water level
- `evacuation_centers`: Number of evacuation centers
- `relief_camps`: Number of relief camps

## Future API Integration

The application is designed for easy integration with real-time data sources:

### Configuration
Modify the `config` object in `index.html`:

```javascript
const config = {
    dataSource: 'https://api.example.com/flood-data', // Change to API URL
    updateInterval: 300000, // 5 minutes
    mapColors: {
        high: '#e74c3c',
        medium: '#f39c12', 
        low: '#27ae60'
    }
};
```

### Potential Data Sources:
1. **IMD (India Meteorological Department)** - Weather and flood data
2. **World Bank Open Data** - Global flood monitoring
3. **Sentinel Satellite Data** - ESA's Copernicus program
4. **Punjab State Disaster Management Authority** - Local government data
5. **Central Water Commission** - River level monitoring

### API Response Format
Ensure your API returns data in the same JSON structure as `flood_data.json`.

## Customization

### Adding New Districts
1. Add district path to the SVG map in `index.html`
2. Include district data in `flood_data.json`
3. Update the `populateFilters()` function if needed

### Styling
- Modify CSS variables in `:root` for color schemes
- Update `mapColors` in config for different severity colors
- Customize animations and transitions in CSS

### Functionality
- Add new filter options in the filters section
- Extend the dashboard with additional grid items
- Implement data export functionality

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Performance

- **File Size**: ~15KB total (HTML + CSS + JS)
- **Load Time**: <1 second on standard connections
- **Memory Usage**: Minimal - no external libraries
- **Updates**: Real-time filtering with instant response

## Security

- No external dependencies
- Local data processing only
- No user data collection
- Safe for offline use

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

For questions or issues:
1. Check the browser console for errors
2. Verify `flood_data.json` format
3. Ensure all required fields are present
4. Test with different browsers

---

**Note**: This application uses sample data for demonstration. For production use, integrate with real-time data sources and implement proper error handling and data validation.

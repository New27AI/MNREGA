document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const stateSelect = document.getElementById('state-select');
    const districtSelect = document.getElementById('district-select');
    const viewDataBtn = document.getElementById('view-data-btn');
    const dataDisplay = document.getElementById('data-display');
    const detectLocationBtn = document.getElementById('detect-location-btn');
    const langEnBtn = document.getElementById('lang-en');
    const langHiBtn = document.getElementById('lang-hi');
    const mapContainer = document.getElementById('map-container');
    const upGallery = document.getElementById('up-gallery');
    
    // Map variables
    let map;
    let geojsonLayer;
    let currentLang = 'hi';
    document.documentElement.lang = 'hi';

    // GeoJSON URLs for states
    const stateGeoJSON = {
        'राजस्थान': 'https://raw.githubusercontent.com/geohacker/india/master/state/rajasthan/rajasthan.geojson',
        'उत्तर प्रदेश': 'https://raw.githubusercontent.com/udit-001/india-maps-data/main/geojson/uttar-pradesh.geojson'
    };
    
    // Translations
    const translations = {
        en: {
            title: 'Our Voice, Our Rights',
            subtitle: 'MGNREGA Performance Dashboard',
            selectState: 'Select State:',
            selectDistrict: 'Select District:',
            viewData: 'View Data',
            detectLocation: '📍 Detect My Location',
            jobCardsIssued: 'Job Cards',
            totalWorkers: 'Total Workers',
            musterRollsFilled: 'Muster Rolls',
            totalExpenditure: 'Total Spent',
            avgEmployment: 'Avg. Work Days',
            days: 'Days',
            lakhs: 'Lakhs',
            loading: 'Loading data...',
            performanceLegend: 'Performance Indicator',
            good: 'Good',
            average: 'Average',
            needsImprovement: 'Needs Improvement',
            viewDetails: 'View Details',
            jobCards: 'Job Cards',
            workers: 'Workers',
            avgDays: 'Avg. Days',
            upGalleryTitle: 'Uttar Pradesh Gallery',
            heritage: 'Heritage',
            culture: 'Culture',
            tourism: 'Tourism'
        },
        hi: {
            title: 'हमारी आवाज़, हमारे अधिकार',
            subtitle: 'मनरेगा प्रदर्शन डैशबोर्ड',
            selectState: 'राज्य चुनें:',
            selectDistrict: 'जिला चुनें:',
            viewData: 'डेटा देखें',
            detectLocation: '📍 मेरा स्थान पहचानें',
            jobCardsIssued: 'जॉब कार्ड',
            totalWorkers: 'कुल श्रमिक',
            musterRollsFilled: 'मस्टर रोल',
            totalExpenditure: 'कुल खर्च',
            avgEmployment: 'औसत कार्य दिवस',
            days: 'दिन',
            lakhs: 'लाख',
            loading: 'डेटा लोड हो रहा है...',
            performanceLegend: 'प्रदर्शन सूचक',
            good: 'अच्छा',
            average: 'औसत',
            needsImprovement: 'सुधार की आवश्यकता',
            viewDetails: 'विवरण देखें',
            jobCards: 'जॉब कार्ड',
            workers: 'श्रमिक',
            avgDays: 'औसत दिन',
            upGalleryTitle: 'उत्तर प्रदेश गैलरी',
            heritage: 'विरासत',
            culture: 'संस्कृति',
            tourism: 'पर्यटन'
        }
    };

    // State to district mapping
    const statesData = {
        'राजस्थान': [
            'अजमेर', 'अलवर', 'बांसवाड़ा', 'बारां', 'बाड़मेर', 'भरतपुर', 'भीलवाड़ा', 'बीकानेर', 
            'बूंदी', 'चित्तौड़गढ़', 'चुरू', 'दौसा', 'धौलपुर', 'डूंगरपुर', 'हनुमानगढ़', 'जयपुर', 
            'जैसलमेर', 'जालौर', 'झालावाड़', 'झुंझुनूं', 'जोधपुर', 'करौली', 'कोटा', 'नागौर', 
            'पाली', 'प्रतापगढ़', 'राजसमंद', 'सवाई माधोपुर', 'सीकर', 'सिरोही', 'टोंक', 'उदयपुर'
        ],
        'उत्तर प्रदेश': [
            'आगरा', 'अलीगढ़', 'इलाहाबाद', 'अंबेडकर नगर', 'अमेठी', 'अमरोहा',
            'औरैया', 'अजमगढ़', 'बागपत', 'बहराइच', 'बलिया', 'बलरामपुर',
            'बांदा', 'बाराबंकी', 'बरेली', 'बस्ती', 'भदोही', 'बिजनौर',
            'बदायूं', 'बुलंदशहर', 'चंदौली', 'चित्रकूट', 'देवरिया', 'इटावा',
            'फैजाबाद', 'फर्रुखाबाद', 'फतेहपुर', 'फिरोजाबाद', 'गौतम बुद्ध नगर',
            'गाजियाबाद', 'गाजीपुर', 'गोंडा', 'गोरखपुर', 'हमीरपुर', 'हापुड़',
            'हरदोई', 'हाथरस', 'जालौन', 'जौनपुर', 'झांसी', 'कन्नौज', 'कानपुर देहात',
            'कानपुर नगर', 'कासगंज', 'कौशांबी', 'खीरी', 'कुशीनगर', 'ललितपुर',
            'लखनऊ', 'महाराजगंज', 'महोबा', 'मैनपुरी', 'मथुरा', 'मऊ', 'मेरठ',
            'मिर्जापुर', 'मुरादाबाद', 'मुजफ्फरनगर', 'पीलीभीत', 'प्रतापगढ़',
            'रायबरेली', 'रामपुर', 'सहारनपुर', 'संभल', 'संत कबीर नगर',
            'शाहजहांपुर', 'शामली', 'श्रावस्ती', 'सिद्धार्थनगर', 'सीतापुर',
            'सोनभद्र', 'सुल्तानपुर', 'उन्नाव', 'वाराणसी'
        ],
        'बिहार': ['पटना', 'गया', 'भागलपुर', 'मुजफ्फरपुर', 'दरभंगा', 'मुंगेर', 'पूर्णिया', 'सहरसा'],
        'मध्य प्रदेश': ['इंदौर', 'भोपाल', 'जबलपुर', 'ग्वालियर', 'उज्जैन', 'सागर', 'रीवा', 'सतना']
    };

    // Set language function
    function setLanguage(lang) {
        currentLang = lang;
        document.documentElement.lang = lang;
        
        // Update active button
        langEnBtn.classList.toggle('active', lang === 'en');
        langHiBtn.classList.toggle('active', lang === 'hi');
        
        // Update all translatable elements
        document.querySelectorAll('[data-i18n-key]').forEach(element => {
            const key = element.getAttribute('data-i18n-key');
            if (translations[lang] && translations[lang][key]) {
                element.textContent = translations[lang][key];
            }
        });
    }

    // Language switcher
    langEnBtn.addEventListener('click', () => setLanguage('en'));
    langHiBtn.addEventListener('click', () => setLanguage('hi'));

    // Initialize with Hindi
    setLanguage('hi');

    // Populate states
    Object.keys(statesData).forEach(state => {
        const option = document.createElement('option');
        option.value = state;
        option.textContent = state;
        stateSelect.appendChild(option);
    });

    // Handle state change
    stateSelect.addEventListener('change', () => {
        const selectedState = stateSelect.value;
        districtSelect.innerHTML = '<option value="" disabled selected>' + 
            (currentLang === 'hi' ? 'जिला चुनें' : 'Select District') + '</option>';
        
        if (selectedState && statesData[selectedState]) {
            statesData[selectedState].forEach(district => {
                const option = document.createElement('option');
                option.value = district;
                option.textContent = district;
                districtSelect.appendChild(option);
            });
        }
    });

    // Initialize state selection
    stateSelect.dispatchEvent(new Event('change'));

    // View Data button click handler
    viewDataBtn.addEventListener('click', () => {
        const state = stateSelect.value;
        const district = districtSelect.value;
        
        if (state && district) {
            // Show loading
            dataDisplay.innerHTML = `
                <div class="loading-message">
                    <i class="fas fa-spinner fa-spin"></i>
                    <span>${translations[currentLang].loading}</span>
                </div>
            `;
            
            // NEW: Show map if GeoJSON URL exists for the state
            if (stateGeoJSON[state]) {
                showStateMap(state, district);
                mapContainer.style.display = 'block';
            } else {
                mapContainer.style.display = 'none';
                if (map) {
                    map.remove();
                    map = null;
                }
            }
            
            // Show/hide UP gallery
            if (state === 'उत्तर प्रदेश') {
                upGallery.style.display = 'block';
                setTimeout(() => {
                    upGallery.scrollIntoView({ behavior: 'smooth' });
                }, 500);
            } else {
                upGallery.style.display = 'none';
            }
            
            // Simulate API call
            setTimeout(() => {
                const mockData = {
                    district: district,
                    state: state,
                    total_job_cards_issued: Math.floor(Math.random() * 200000) + 50000,
                    total_workers: Math.floor(Math.random() * 300000) + 50000,
                    total_mustor_rolls_filled: Math.floor(Math.random() * 150000) + 50000,
                    total_expenditure_in_lakhs: (Math.random() * 10000 + 1000).toFixed(2),
                    average_days_of_employment_provided: Math.floor(Math.random() * 80) + 20
                };
                
                renderData(mockData);
            }, 800);
        } else {
            alert(currentLang === 'hi' ? 'कृपया राज्य और जिला चुनें' : 'Please select state and district');
        }
    });

    // Detect location button click handler
    detectLocationBtn.addEventListener('click', () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    // Placeholder for reverse geocoding
                    const states = Object.keys(statesData);
                    const randomState = states[Math.floor(Math.random() * states.length)];
                    const districts = statesData[randomState];
                    const randomDistrict = districts[Math.floor(Math.random() * districts.length)];
                    
                    stateSelect.value = randomState;
                    stateSelect.dispatchEvent(new Event('change'));
                    
                    setTimeout(() => {
                        districtSelect.value = randomDistrict;
                        viewDataBtn.click();
                    }, 100);
                },
                (error) => {
                    alert(currentLang === 'hi' 
                        ? 'स्थान प्राप्त करने में त्रुटि: ' + error.message 
                        : 'Error getting location: ' + error.message);
                }
            );
        } else {
            alert(currentLang === 'hi' 
                ? 'आपका ब्राउज़र स्थान सेवाओं का समर्थन नहीं करता है' 
                : 'Your browser does not support geolocation');
        }
    });

    // REFACTORED: Generic function to show state map
    function showStateMap(stateName, selectedDistrict = null) {
        mapContainer.style.display = 'block';
        
        const geoJsonUrl = stateGeoJSON[stateName];
        if (!geoJsonUrl) return;

        // If map doesn't exist, create it
        if (!map) {
            map = L.map('state-map').setView([26.9124, 75.7873], 7); // Centered on Rajasthan initially
            
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxZoom: 12,
                minZoom: 6,
                attribution: '© OpenStreetMap contributors'
            }).addTo(map);
        }

        // If a layer already exists, remove it
        if (geojsonLayer) {
            map.removeLayer(geojsonLayer);
        }
        
        // Fetch and add the new GeoJSON
        fetch(geoJsonUrl)
            .then(response => response.json())
            .then(data => {
                geojsonLayer = L.geoJSON(data, {
                    style: getDistrictStyle,
                    onEachFeature: onEachFeature
                }).addTo(map);
                
                map.fitBounds(geojsonLayer.getBounds());
                
                if (selectedDistrict) {
                    highlightDistrict(selectedDistrict);
                }
            })
            .catch(error => console.error('Error loading GeoJSON:', error));
    }

    // Function to get style for districts
    function getDistrictStyle(feature) {
        const performanceScore = Math.random();
        return {
            fillColor: getColor(performanceScore),
            weight: 1,
            opacity: 1,
            color: 'white',
            fillOpacity: 0.7
        };
    }

    // Function to get color based on performance
    function getColor(score) {
        return score > 0.7 ? '#2ecc71' :  // Green
               score > 0.4 ? '#f39c12' :  // Orange
                            '#e74c3c';    // Red
    }

    // Function to handle feature interactions
    function onEachFeature(feature, layer) {
        // Handle different district name properties (DISTRICT, name, Name)
        const districtName = feature.properties.DISTRICT || feature.properties.name || feature.properties.Name;
        if (!districtName) return;
        
        const jobCards = Math.floor(Math.random() * 5000) + 1000;
        const workers = Math.floor(Math.random() * 8000) + 2000;
        const avgDays = Math.floor(Math.random() * 50) + 30;
        
        const t = translations[currentLang];
        const popupContent = `
            <div class="district-popup">
                <h4>${districtName}</h4>
                <div class="district-stats">
                    <div>${t.jobCards}: <strong>${jobCards.toLocaleString()}</strong></div>
                    <div>${t.workers}: <strong>${workers.toLocaleString()}</strong></div>
                    <div>${t.avgDays}: <strong>${avgDays}</strong></div>
                </div>
                <button class="view-details-btn" onclick="window.viewDistrictData('${districtName}')">
                    ${t.viewDetails}
                </button>
            </div>
        `;
        
        layer.bindPopup(popupContent);
        
        layer.on({
            mouseover: highlightFeature,
            mouseout: resetHighlight,
            click: zoomToFeature
        });
    }

    function highlightFeature(e) {
        const layer = e.target;
        layer.setStyle({
            weight: 3,
            color: '#212529',
            fillOpacity: 0.9
        });
        layer.bringToFront();
    }

    function resetHighlight(e) {
        if (geojsonLayer) {
            geojsonLayer.resetStyle(e.target);
        }
    }

    function zoomToFeature(e) {
        map.fitBounds(e.target.getBounds().pad(0.1));
    }

    // Function to highlight a specific district
    function highlightDistrict(districtName) {
        if (!geojsonLayer) return;
        
        let found = false;
        geojsonLayer.eachLayer(layer => {
            const layerDistrictName = layer.feature.properties.DISTRICT || layer.feature.properties.name || layer.feature.properties.Name;
            
            if (layerDistrictName && layerDistrictName.toLowerCase() === districtName.toLowerCase()) {
                layer.setStyle({
                    weight: 4,
                    color: '#2c3e50',
                    fillOpacity: 0.9
                });
                layer.bringToFront();
                
                if (!layer.isPopupOpen()) {
                    layer.openPopup();
                }
                
                map.fitBounds(layer.getBounds().pad(0.1));
                found = true;
            } else {
                // Reset other layers
                geojsonLayer.resetStyle(layer);
            }
        });
    }

    // Make viewDistrictData available globally
    window.viewDistrictData = function(districtName) {
        // Find the district in the select and select it
        for (let i = 0; i < districtSelect.options.length; i++) {
            if (districtSelect.options[i].text.toLowerCase() === districtName.toLowerCase()) {
                districtSelect.value = districtSelect.options[i].value;
                viewDataBtn.click();
                break;
            }
        }
    };

    // Render data function with improved UI
    function renderData(data) {
        const getPerformanceIndicator = (value, goodThreshold, mediumThreshold) => {
            if (value >= goodThreshold) return '🏆';
            if (value >= mediumThreshold) return '👍';
            return '⚠️';
        };

        const t = translations[currentLang];
        
        dataDisplay.innerHTML = `
            <div class="data-card card-blue">
                <h4>${getPerformanceIndicator(data.total_job_cards_issued, 100000, 50000)} 
                    <i class="fas fa-id-card"></i> ${t.jobCardsIssued}</h4>
                <p>${(data.total_job_cards_issued / 1000).toFixed(1)}K</p>
            </div>
            
            <div class="data-card card-purple">
                <h4>${getPerformanceIndicator(data.total_workers, 150000, 80000)} 
                    <i class="fas fa-users"></i> ${t.totalWorkers}</h4>
                <p>${(data.total_workers / 1000).toFixed(1)}K</p>
            </div>
            
            <div class="data-card card-green">
                <h4>${getPerformanceIndicator(data.average_days_of_employment_provided, 80, 50)} 
                    <i class="fas fa-calendar-alt"></i> ${t.avgEmployment}</h4>
                <p>${data.average_days_of_employment_provided} ${t.days}</p>
            </div>
            
            <div class="data-card ${data.total_expenditure_in_lakhs > 7000 ? 'card-green' : 
                data.total_expenditure_in_lakhs > 3000 ? 'card-orange' : 'card-red'}">
                <h4><i class="fas fa-rupee-sign"></i> ${t.totalExpenditure}</h4>
                <p>₹${(data.total_expenditure_in_lakhs / 1000).toFixed(1)}K ${t.lakhs}</p>
            </div>
        `;
        
        // Highlight district on the map if it's visible
        if (stateGeoJSON[data.state] && map) {
            highlightDistrict(data.district);
        }
    }
});
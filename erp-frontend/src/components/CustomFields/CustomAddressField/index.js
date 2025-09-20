import {
  LocationOnRounded,
  MapRounded,
  MyLocationRounded
} from '@mui/icons-material';
import {
  Autocomplete,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  Skeleton,
  Stack,
  styled,
  TextField,
  Tooltip,
  Typography
} from '@mui/material';
import axios from 'axios';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Scrollbar from 'src/components/Scrollbar';

const IconButtonWrapper = styled(IconButton)(({ theme }) => ({
  transition: `${theme.transitions.create(['transform', 'background'])}`,
  transform: `scale(1)`,
  transformOrigin: 'center',
  backgroundColor: `${theme.colors.primary.lighter}`,
  color: `${theme.colors.primary.main}`,

  '&:hover': {
    transform: `scale(1.1)`,
    backgroundColor: `${theme.colors.primary.main}`,
    color: `${theme.palette.getContrastText(theme.colors.primary.main)}`
  }
}));

const CustomAddressField = ({ value, setFieldValue, label, name }) => {
  const { t } = useTranslation();
  const [autocompleteService, setAutocompleteService] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [openMap, setOpenMap] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);

  const mapRef = useRef();
  const markerRef = useRef(null);

  // Initialize the autocomplete service
  useEffect(() => {
    if (window.google) {
      setAutocompleteService(
        new window.google.maps.places.AutocompleteService()
      );
    }
  }, []);

  // Initialize the map
  useEffect(() => {
    const initializeMap = async () => {
      if (openMap && !mapLoaded) {
        let center = { lat: 20.5937, lng: 78.9629 }; // Default center (India)

        try {
          const response = await axios.get('https://ipapi.co/json/');
          const { latitude, longitude } = response.data;
          center = { lat: latitude, lng: longitude };
        } catch (error) {
          console.error('Error fetching location from IP:', error);
        }

        // If there is a selected address, center on its coordinates
        if (value?.geometry?.location) {
          center = {
            lat: value.geometry.location.lat,
            lng: value.geometry.location.lng
          };
        }

        mapRef.current = new window.google.maps.Map(mapRef.current, {
          center,
          zoom: 12
        });

        setMapLoaded(true);

        mapRef.current.addListener('click', (e) => {
          console.log('event:click', e);
          center = {
            lat: e.latLng.lat(),
            lng: e.latLng.lng()
          };
          updateMarkerPosition(center);
        });

        // If a value exists, update the marker position
        if (value?.geometry?.location) {
          updateMarkerPosition(center);
        }
      }
    };

    initializeMap();
  }, [openMap, mapLoaded, value, mapRef.current]);

  const updateMarkerPosition = (position) => {
    // Check if the marker exists; if not, create it
    if (markerRef.current) {
      markerRef.current.setPosition(position);
    } else {
      markerRef.current = new window.google.maps.Marker({
        position: position,
        map: mapRef.current
      });
    }

    mapRef.current.panTo(position);
    updateAddressFromPosition(position);
  };

  const getAddressComponent = (address, types) => {
    if (Array.isArray(types)) {
      for (let type of types) {
        const component = address.address_components.find((ac) =>
          ac.types.includes(type)
        );
        if (component) {
          return component.long_name;
        }
      }
      return '';
    } else {
      const component = address.address_components.find((ac) =>
        ac.types.includes(types)
      );
      return component ? component.long_name : '';
    }
  };

  const updateAddressFromPosition = (position) => {
    const geocoder = new window.google.maps.Geocoder();
    geocoder.geocode({ location: position }, (results, status) => {
      if (status === 'OK' && results[0]) {
        const selectedAddress = results[0];

        const address = {
          street_address: getAddressComponent(selectedAddress, [
            'street_number',
            'route'
          ]),
          locality: getAddressComponent(selectedAddress, [
            'sublocality',
            'sublocality_level_1',
            'locality'
          ]),
          city: getAddressComponent(selectedAddress, [
            'administrative_area_level_2',
            'administrative_area_level_3',
            'locality'
          ]),
          state: getAddressComponent(
            selectedAddress,
            'administrative_area_level_1'
          ),
          postal_code: getAddressComponent(selectedAddress, 'postal_code'),
          country: getAddressComponent(selectedAddress, 'country'),
          formatted_address: selectedAddress.formatted_address || '',
          address_components: selectedAddress.address_components || [],
          geometry: selectedAddress.geometry,
          place_id: selectedAddress.place_id || '',
          plus_code: selectedAddress.plus_code?.global_code || '',
          geocode_status: selectedAddress.geocode_status || '',
          rating: selectedAddress?.rating || null
        };

        console.log('address', address, selectedAddress);
        setFieldValue(name, address);
      }
    });
  };

  const handleInputChange = (event, value) => {
    if (autocompleteService && value) {
      autocompleteService.getPlacePredictions(
        { input: value },
        (predictions, status) => {
          if (status === window.google.maps.places.PlacesServiceStatus.OK) {
            setSuggestions(
              predictions.map((prediction) => ({
                formatted_address: prediction.description,
                place_id: prediction.place_id
              }))
            );
          } else {
            setSuggestions([]);
          }
        }
      );
    } else {
      setSuggestions([]);
    }
  };

  const handleSuggestionSelect = (event, value) => {
    if (value) {
      const div = document.createElement('div');
      const placesService = new window.google.maps.places.PlacesService(div);
      placesService.getDetails({ placeId: value.place_id }, (place, status) => {
        if (status === window.google.maps.places.PlacesServiceStatus.OK) {
          const address = {
            street_address: getAddressComponent(place, [
              'street_number',
              'route'
            ]),
            locality: getAddressComponent(place, [
              'sublocality',
              'sublocality_level_1',
              'locality'
            ]),
            city: getAddressComponent(place, [
              'administrative_area_level_2',
              'administrative_area_level_3',
              'locality'
            ]),
            state: getAddressComponent(place, 'administrative_area_level_1'),
            postal_code: getAddressComponent(place, 'postal_code'),
            country: getAddressComponent(place, 'country'),
            formatted_address: place.formatted_address || '',
            address_components: place.address_components || [],
            geometry: place.geometry,
            place_id: place.place_id || '',
            plus_code: place.plus_code?.global_code || '',
            geocode_status: place.geocode_status || '',
            rating: place?.rating || null
          };

          console.log('address', address, place);
          setFieldValue(name, address);

          // Update marker position on map
          const location = place.geometry?.location;
          if (location) {
            updateMarkerPosition(location);
          }
        }
      });
    }
  };

  const handleGetCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const currentPosition = { lat: latitude, lng: longitude };
          updateMarkerPosition(currentPosition);
          setMapLoaded(true);
        },
        (error) => {
          switch (error.code) {
            case error.PERMISSION_DENIED:
              alert(
                'Location access denied. Please enable location services in your browser settings and try again.'
              );
              break;
            case error.POSITION_UNAVAILABLE:
              alert('Location information is unavailable.');
              break;
            case error.TIMEOUT:
              alert('The request to get user location timed out.');
              break;
            default:
              alert(
                'An unknown error occurred while retrieving your location.'
              );
              break;
          }
          console.error('Error fetching current location:', error);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000, // 10 seconds
          maximumAge: 0
        }
      );
    } else {
      console.error('Geolocation is not supported by this browser.');
    }
  };

  console.log('value', value);

  return (
    <>
      <Stack direction="row" spacing={1}>
        <AddressAutocomplete
          value={value}
          suggestions={suggestions}
          handleInputChange={handleInputChange}
          handleSuggestionSelect={handleSuggestionSelect}
          label={label}
          name={name}
        />

        <Tooltip title={t('Map')} arrow>
          <IconButtonWrapper onClick={() => setOpenMap(true)}>
            <MapRounded />
          </IconButtonWrapper>
        </Tooltip>
      </Stack>
      <Dialog
        keepMounted
        open={openMap}
        onClose={() => setOpenMap(false)}
        maxWidth="md"
        fullWidth
      >
        <Box sx={{ scrollbarWidth: 'thin', height: 800 }}>
          <Scrollbar>
            <DialogTitle sx={{ m: 0, p: 2 }}>
              <Typography variant="h4">Pin Location on Map</Typography>
            </DialogTitle>
            <Divider />
            <Box sx={{ p: 0 }}>
              {!mapLoaded && (
                <Skeleton
                  variant="rectangular"
                  width="100%"
                  height="400px"
                  animation="wave"
                />
              )}
              <Box
                ref={mapRef}
                sx={{ height: mapLoaded ? '300px' : 'auto', width: '100%' }}
              />
            </Box>
            <Divider />
            <Stack sx={{ p: 2 }} direction="row" spacing={1}>
              <AddressAutocomplete
                value={value}
                suggestions={suggestions}
                handleInputChange={handleInputChange}
                handleSuggestionSelect={handleSuggestionSelect}
                label={label}
                name={name}
              />
              <Tooltip title={t('Get current location')} arrow>
                <IconButtonWrapper onClick={handleGetCurrentLocation}>
                  <MyLocationRounded />
                </IconButtonWrapper>
              </Tooltip>
            </Stack>
            <Grid container spacing={1} padding={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Street Address"
                  name="street_address"
                  value={value?.street_address || ''}
                  onChange={(e) => {
                    setFieldValue(name, {
                      ...value,
                      street_address: e.target.value
                    });
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Locality"
                  name="locality"
                  value={value?.locality || ''}
                  onChange={(e) => {
                    setFieldValue(name, {
                      ...value,
                      locality: e.target.value
                    });
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Door Number"
                  name="door_number"
                  value={value?.door_number || ''}
                  onChange={(e) => {
                    setFieldValue(name, {
                      ...value,
                      door_number: e.target.value
                    });
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="City"
                  name="city"
                  value={value?.city || ''}
                  onChange={(e) => {
                    setFieldValue(name, {
                      ...value,
                      city: e.target.value
                    });
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="State"
                  name="state"
                  value={value?.state || ''}
                  onChange={(e) => {
                    setFieldValue(name, {
                      ...value,
                      state: e.target.value
                    });
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Postal Code"
                  name="postal_code"
                  value={value?.postal_code || ''}
                  onChange={(e) => {
                    setFieldValue(name, {
                      ...value,
                      postal_code: e.target.value
                    });
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Country"
                  name="country"
                  value={value?.country || ''}
                  onChange={(e) => {
                    setFieldValue(name, {
                      ...value,
                      country: e.target.value
                    });
                  }}
                />
              </Grid>
            </Grid>
            <DialogActions>
              <Button
                onClick={() => setOpenMap(false)}
                color="primary"
                variant="contained"
                size="small"
                sx={{ marginX: 'auto' }}
              >
                Done
              </Button>
            </DialogActions>
          </Scrollbar>
        </Box>
      </Dialog>
    </>
  );
};

export default CustomAddressField;

const AddressAutocomplete = ({
  value,
  suggestions,
  handleInputChange,
  handleSuggestionSelect,
  label,
  name
}) => {
  return (
    <Autocomplete
      fullWidth
      value={value}
      options={suggestions}
      getOptionLabel={(option) => {
        if (typeof option === 'object' && option.formatted_address) {
          return option?.formatted_address;
        }
        return '';
      }}
      onInputChange={handleInputChange}
      onChange={handleSuggestionSelect}
      isOptionEqualToValue={(option, value) => option?.id === value?.id}
      getOptionKey={(option) => option?.id}
      renderInput={(params) => (
        <TextField
          {...params}
          name={name}
          size="small"
          label={label}
          variant="outlined"
        />
      )}
      renderOption={(props, option) => (
        <Box component="li" {...props}>
          <LocationOnRounded fontSize="small" sx={{ mr: 1 }} />
          <Typography variant="body2" color="text.primary">
            {option?.formatted_address}
          </Typography>
        </Box>
      )}
    />
  );
};

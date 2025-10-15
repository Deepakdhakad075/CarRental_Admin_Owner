import React, { useState } from 'react';
import PropTypes from 'prop-types';
import {
  InputTextField,
  SelectField,
  TextAreaField,
  FileUploadButton,
  ScrollContainer,
  LoadingData,
  Button,
} from '@/components';
import { toast } from 'react-toastify';

const CarForm = ({ onSuccess, onCancel, carData, isEditMode }) => {
  const [formData, setFormData] = useState({
    brand: carData?.brand || '',
    model: carData?.model || '',
    year: carData?.year || '',
    vehicleNumber: carData?.vehicleNumber || '',
    color: carData?.color || '',
    carType: carData?.carType || '',
    fuelType: carData?.fuelType || '',
    transmission: carData?.transmission || '',
    seats: carData?.seats || '',
    features: carData?.features || [],
    images: carData?.images || [],
    location: carData?.location || {
      address: '',
      city: '',
      state: '',
      pincode: '',
      coordinates: { lat: '', lng: '' },
    },
    pricing: carData?.pricing || {
      hourly: '',
      daily: '',
      weekly: '',
      monthly: '',
    },
    securityDeposit: carData?.securityDeposit || '',
    availability: carData?.availability || true,
    isVerified: carData?.isVerified || false,
    documents: carData?.documents || {
      rcBook: null,
      insurance: null,
      pollutionCertificate: null,
    },
    description: carData?.description || '',
  });

  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleNestedChange = (section, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const handleFileUpload = (section, file) => {
    setFormData((prev) => ({
      ...prev,
      [section]: file,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate API call
      console.log('Submitting Car:', formData);
      toast.success(`Car ${isEditMode ? 'updated' : 'added'} successfully!`);
      onSuccess && onSuccess(formData);
    } catch (err) {
      toast.error('Failed to save car');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow flex flex-col">
      <ScrollContainer>
        <form
          onSubmit={handleSubmit}
          className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <InputTextField
            label="Brand"
            name="brand"
            value={formData.brand}
            onChange={handleInputChange}
          />
          <InputTextField
            label="Model"
            name="model"
            value={formData.model}
            onChange={handleInputChange}
          />
          <InputTextField
            label="Year"
            name="year"
            type="number"
            value={formData.year}
            onChange={handleInputChange}
          />
          <InputTextField
            label="Vehicle Number"
            name="vehicleNumber"
            value={formData.vehicleNumber}
            onChange={handleInputChange}
          />
          <InputTextField
            label="Color"
            name="color"
            value={formData.color}
            onChange={handleInputChange}
          />
          <SelectField
            label="Car Type"
            name="carType"
            value={formData.carType}
            onChange={handleInputChange}
            options={[
              { label: 'SUV', value: 'SUV' },
              { label: 'Sedan', value: 'Sedan' },
              { label: 'Hatchback', value: 'Hatchback' },
            ]}
          />
          <SelectField
            label="Fuel Type"
            name="fuelType"
            value={formData.fuelType}
            onChange={handleInputChange}
            options={[
              { label: 'Petrol', value: 'Petrol' },
              { label: 'Diesel', value: 'Diesel' },
              { label: 'Electric', value: 'Electric' },
            ]}
          />
          <SelectField
            label="Transmission"
            name="transmission"
            value={formData.transmission}
            onChange={handleInputChange}
            options={[
              { label: 'Manual', value: 'Manual' },
              { label: 'Automatic', value: 'Automatic' },
            ]}
          />
          <InputTextField
            label="Seats"
            name="seats"
            type="number"
            value={formData.seats}
            onChange={handleInputChange}
          />
          <TextAreaField
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            rows={3}
            className="sm:col-span-2"
          />

          {/* Location */}
          <InputTextField
            label="Address"
            value={formData.location.address}
            onChange={(e) =>
              handleNestedChange('location', 'address', e.target.value)
            }
          />
          <InputTextField
            label="City"
            value={formData.location.city}
            onChange={(e) =>
              handleNestedChange('location', 'city', e.target.value)
            }
          />
          <InputTextField
            label="State"
            value={formData.location.state}
            onChange={(e) =>
              handleNestedChange('location', 'state', e.target.value)
            }
          />
          <InputTextField
            label="Pincode"
            value={formData.location.pincode}
            onChange={(e) =>
              handleNestedChange('location', 'pincode', e.target.value)
            }
          />
          <InputTextField
            label="Latitude"
            value={formData.location.coordinates.lat}
            onChange={(e) =>
              handleNestedChange('location', 'coordinates', {
                ...formData.location.coordinates,
                lat: e.target.value,
              })
            }
          />
          <InputTextField
            label="Longitude"
            value={formData.location.coordinates.lng}
            onChange={(e) =>
              handleNestedChange('location', 'coordinates', {
                ...formData.location.coordinates,
                lng: e.target.value,
              })
            }
          />

          {/* Pricing */}
          <InputTextField
            label="Hourly Price"
            type="number"
            value={formData.pricing.hourly}
            onChange={(e) =>
              handleNestedChange('pricing', 'hourly', e.target.value)
            }
          />
          <InputTextField
            label="Daily Price"
            type="number"
            value={formData.pricing.daily}
            onChange={(e) =>
              handleNestedChange('pricing', 'daily', e.target.value)
            }
          />
          <InputTextField
            label="Weekly Price"
            type="number"
            value={formData.pricing.weekly}
            onChange={(e) =>
              handleNestedChange('pricing', 'weekly', e.target.value)
            }
          />
          <InputTextField
            label="Monthly Price"
            type="number"
            value={formData.pricing.monthly}
            onChange={(e) =>
              handleNestedChange('pricing', 'monthly', e.target.value)
            }
          />

          <InputTextField
            label="Security Deposit"
            type="number"
            value={formData.securityDeposit}
            onChange={handleInputChange}
          />

          <SelectField
            label="Availability"
            name="availability"
            value={formData.availability}
            onChange={handleInputChange}
            options={[
              { label: 'Available', value: true },
              { label: 'Not Available', value: false },
            ]}
          />

          <SelectField
            label="Verified"
            name="isVerified"
            value={formData.isVerified}
            onChange={handleInputChange}
            options={[
              { label: 'Yes', value: true },
              { label: 'No', value: false },
            ]}
          />

          {/* Features */}
          <TextAreaField
            label="Features (comma separated)"
            name="features"
            value={formData.features.join(', ')}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                features: e.target.value.split(','),
              }))
            }
            className="sm:col-span-2"
          />

          {/* Images */}
          <FileUploadButton
            label="Image"
            showPreview
            previewValue={formData.images[0]?.url || ''}
            onFileSelect={(file) =>
              setFormData((prev) => ({ ...prev, images: [file] }))
            }
            className="sm:col-span-2"
          />

          {/* Documents */}
          <FileUploadButton
            label="Image"
            showPreview
            previewValue={formData.images[0]?.url || ''}
            onFileSelect={(file) =>
              setFormData((prev) => ({ ...prev, images: [file] }))
            }
            className="sm:col-span-2"
          />
          <FileUploadButton
            label="Insurance"
            showPreview
            previewValue={formData.documents.insurance}
            onFileSelect={(file) =>
              handleFileUpload('documents.insurance', file)
            }
          />
          <FileUploadButton
            label="Pollution Certificate"
            showPreview
            previewValue={formData.documents.pollutionCertificate}
            onFileSelect={(file) =>
              handleFileUpload('documents.pollutionCertificate', file)
            }
          />

          {/* Actions */}
          <div className="sm:col-span-2 flex justify-end space-x-4 mt-4">
            <Button type="button" variant="secondary" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={loading}>
              {loading
                ? isEditMode
                  ? 'Updating...'
                  : 'Adding...'
                : isEditMode
                ? 'Update'
                : 'Add'}
            </Button>
          </div>
        </form>
      </ScrollContainer>
    </div>
  );
};

CarForm.propTypes = {
  onSuccess: PropTypes.func,
  onCancel: PropTypes.func,
  carData: PropTypes.object,
  isEditMode: PropTypes.bool,
};

export default CarForm;

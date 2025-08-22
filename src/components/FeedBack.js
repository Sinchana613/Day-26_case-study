import React, { useState } from 'react';


const FeedBack = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    feedbackMessage: '',
    rating: '',
    phone: '',
  });


  const [errors, setErrors] = useState({});

  const validateField = (fieldName, value) => {
    let error = '';


    if (!value.trim() && ['name', 'email', 'feedbackMessage', 'rating'].includes(fieldName)) {
      error = `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required.`;
    } else {

      switch (fieldName) {
        case 'name':
          if (!/^[a-zA-Z\s]*$/.test(value)) {
            error = 'Name can only contain letters and spaces.';
          }
          break;
        case 'email':
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            error = 'Invalid email format.';
          }
          break;
        case 'feedbackMessage':
          if (value.trim().length < 20 || value.trim().length > 250) {
            error = 'Message must be between 20 and 250 characters.';
          }
          break;
        case 'phone':
          if (value.trim() && !/^\d{10}$/.test(value)) {
            error = 'Phone number must be 10 digits.';
          }
          break;
        case 'rating':
          if (value === '') {
            error = 'Please select a rating.';
          }
          break;
        default:
          break;
      }
    }
    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    const fieldError = validateField(name, value);
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: fieldError,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};
    Object.keys(formData).forEach((fieldName) => {
      const error = validateField(fieldName, formData[fieldName]);
      if (error) {
        newErrors[fieldName] = error;
      }
    });

    setErrors(newErrors); 
    if (Object.keys(newErrors).length === 0) {
      console.log('Form Submitted Successfully:', formData);
      alert('Form submitted successfully!'); 
    } else {
      console.log('Form has validation errors:', newErrors);
      alert('Please correct the errors before submitting.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Feedback Form
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label name="name" className="block text-sm font-medium text-gray-700 mb-1">
              Name:
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full p-2 border rounded ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="Your Name"
            />
            {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name}</p>}
          </div>

          <div>
            <label email="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email:
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full p-2 border rounded ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="email@example.com"
            />
            {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email}</p>}
          </div>

          <div>
            <label phone="phone" className="block text-sm font-medium text-gray-700 mb-1">
              Phone (Optional):
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={`w-full p-2 border rounded ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="10-digit phone number"
              maxLength="10"
            />
            {errors.phone && <p className="text-red-600 text-xs mt-1">{errors.phone}</p>}
          </div>
          <div>
            <label htmlFor="feedbackMessage" className="block text-sm font-medium text-gray-700 mb-1">
              Feedback Message:
            </label>
            <textarea
              id="feedbackMessage"
              name="feedbackMessage"
              value={formData.feedbackMessage}
              onChange={handleChange}
              rows="4"
              className={`w-full p-2 border rounded resize-y ${errors.feedbackMessage ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="Your feedback (20-250 characters)"
              maxLength="250"
            ></textarea>
            {errors.feedbackMessage && (
              <p className="text-red-600 text-xs mt-1">{errors.feedbackMessage}</p>
            )}
            <p className="text-xs text-gray-500 text-right mt-1">
              {formData.feedbackMessage.length} / 250 characters
            </p>
          </div>
          <div>
            <label htmlFor="rating" className="block text-sm font-medium text-gray-700 mb-1">
              Rating:
            </label>
            <select
              id="rating"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
              className={`w-full p-2 border rounded bg-white ${errors.rating ? 'border-red-500' : 'border-gray-300'}`}
            >
              <option value="">Select your rating</option>
              <option value="5">Excellent</option>
              <option value="4">Good</option>
              <option value="3">Average</option>
              <option value="2">Fair</option>
              <option value="1">Poor</option>
            </select>
            {errors.rating && <p className="text-red-600 text-xs mt-1">{errors.rating}</p>}
          </div>
          <button
            type="submit"
            className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition-colors"
          >
            Submit Feedback
          </button>
        </form>
      </div>
    </div>
  );
};

export default FeedBack;

import React, { useState } from 'react';

function AddMuseumForm() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState('');
  const [file, setFile] = useState(null); // State for a single file
  const [statusMessage, setStatusMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setStatusMessage('Please select an image to upload.');
      return;
    }
    setStatusMessage('Submitting...');

    const formData = new FormData();

    // Append text fields
    formData.append('name', name);
    formData.append('description', description);
    formData.append('location', JSON.stringify({ address, city: 'Kolkata', state: 'West Bengal' }));
    formData.append('packages', JSON.stringify([]));

    // Append the single image file
    // The key 'image' MUST match the name used in upload.single('image') on the backend
    formData.append('image', file);

    try {
      const response = await fetch('http://localhost:5000/api/museums', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Form submission failed!');

      const result = await response.json();
      setStatusMessage(`Successfully added: ${result.name}!`);
      // Reset form
      setName('');
      setDescription('');
      setAddress('');
      setFile(null);
      e.target.reset(); // Clears the file input
    } catch (error) {
      setStatusMessage(`Error: ${error.message}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} encType="multipart/form-data" className="admin-form">
      <h2>Add a New Museum</h2>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Museum Name" required />
      <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" required />
      <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Address" required />
      
      <div>
        <label>Museum Image</label>
        <input 
          type="file" 
          name="image" // Changed from 'images'
          onChange={(e) => setFile(e.target.files[0])} // Get the first (and only) file
          required 
        />
      </div>

      <button type="submit">Add Museum</button>
      {statusMessage && <p>{statusMessage}</p>}
    </form>
  );
}

export default AddMuseumForm;
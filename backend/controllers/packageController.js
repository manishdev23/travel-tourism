import TourPackage from '../models/TourPackage.js';

// Get all tour packages
export const getPackages = async (req, res) => {
  try {
    const packages = await TourPackage.find();
    res.json(packages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get package by ID
export const getPackageById = async (req, res) => {
  try {
    const tourPackage = await TourPackage.findById(req.params.id);

    if (!tourPackage) {
      return res.status(404).json({ message: 'Package not found' });
    }

    res.json(tourPackage);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create package
export const createPackage = async (req, res) => {
  try {
    const tourPackage = await TourPackage.create(req.body);

    res.status(201).json({
      message: 'Package created successfully',
      tourPackage
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update package
export const updatePackage = async (req, res) => {
  try {
    const tourPackage = await TourPackage.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!tourPackage) {
      return res.status(404).json({ message: 'Package not found' });
    }

    res.json({ message: 'Package updated successfully', tourPackage });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete package
export const deletePackage = async (req, res) => {
  try {
    const tourPackage = await TourPackage.findByIdAndDelete(req.params.id);

    if (!tourPackage) {
      return res.status(404).json({ message: 'Package not found' });
    }

    res.json({ message: 'Package deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
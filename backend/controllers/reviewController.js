import Review from '../models/Review.js';

// Get all reviews
export const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate('user', 'name')
      .populate('destination');

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add review
export const createReview = async (req, res) => {
  try {
    const { destination, rating, comment } = req.body;

    if (!destination || !rating || !comment) {
      return res.status(400).json({
        message: 'Destination, rating and comment are required'
      });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        message: 'Rating must be between 1 and 5'
      });
    }

    const review = await Review.create({
      user: req.user.id,
      destination,
      rating,
      comment
    });

    res.status(201).json({
      message: 'Review added successfully',
      review
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete review
export const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    if (
      review.user.toString() !== req.user.id &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({ message: 'Access denied' });
    }

    await review.deleteOne();

    res.json({ message: 'Review deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
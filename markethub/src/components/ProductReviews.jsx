import { useEffect, useState } from "react";
import axios from "axios";
import { FaStar } from "react-icons/fa";

function ProductReviews({ productId }) {
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const token = localStorage.getItem("token");
  const API = "http://localhost:5000";

  useEffect(() => {
    getReviews();
  }, [productId]);

  const getReviews = async () => {
    try {
      const res = await axios.get(
        `${API}/api/reviews/${productId}`
      );

      setReviews(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const submitReview = async (e) => {
    e.preventDefault();

    if (!token) {
      alert("Please login first");
      return;
    }

    try {
      await axios.post(
        `${API}/api/reviews/${productId}`,
        {
          rating,
          comment,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setComment("");
      setRating(5);

      getReviews();

      alert("Review Added Successfully");

    } catch (err) {
      console.log(err);
      alert("Failed to add review");
    }
  };

  return (
    <div className="mt-5">

      <h3 className="mb-4">
        Customer Reviews
      </h3>

      <form
        onSubmit={submitReview}
        className="card p-4 shadow mb-5"
      >

        <div className="mb-3">

          <label className="form-label">
            Rating
          </label>

          <select
            className="form-select"
            value={rating}
            onChange={(e) =>
              setRating(e.target.value)
            }
          >

            <option value="5">★★★★★</option>
            <option value="4">★★★★</option>
            <option value="3">★★★</option>
            <option value="2">★★</option>
            <option value="1">★</option>

          </select>

        </div>

        <div className="mb-3">

          <textarea
            className="form-control"
            rows="4"
            placeholder="Write your review..."
            value={comment}
            onChange={(e) =>
              setComment(e.target.value)
            }
          />

        </div>

        <button className="btn btn-primary">
          Submit Review
        </button>

      </form>

      {reviews.length === 0 ? (

        <div className="alert alert-info">
          No Reviews Yet
        </div>

      ) : (

        reviews.map((review) => (

          <div
            key={review._id}
            className="card shadow-sm mb-3"
          >

            <div className="card-body">

              <div className="d-flex justify-content-between">

                <h5>

                  {review.user?.name}

                </h5>

                <div className="text-warning">

                  {[...Array(review.rating)].map(
                    (_, index) => (
                      <FaStar key={index} />
                    )
                  )}

                </div>

              </div>

              <p className="mt-3">

                {review.comment}

              </p>

              <small className="text-muted">

                {new Date(
                  review.createdAt
                ).toLocaleDateString()}

              </small>

            </div>

          </div>

        ))

      )}

    </div>
  );
}

export default ProductReviews;
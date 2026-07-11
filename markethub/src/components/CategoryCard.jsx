function CategoryCard({ title, image }) {
  return (
    <div className="col-lg-3 col-md-6 mb-4">

      <div className="card border-0 shadow h-100">

        <img
          src={image}
          className="card-img-top"
          alt={title}
          style={{
            height: "220px",
            objectFit: "cover"
          }}
        />

        <div className="card-body text-center">

          <h5>{title}</h5>

        </div>

      </div>

    </div>
  );
}

export default CategoryCard;
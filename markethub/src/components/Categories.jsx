import CategoryCard from "./CategoryCard";

function Categories() {

    const categories = [

        {
            title: "Logos",
            image:
                "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600"
        },

        {
            title: "UI Kits",
            image:
                "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=600"
        },

        {
            title: "Templates",
            image:
                "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600"
        },

        {
            title: "E-books",
            image:
                "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600"
        }

    ];

    return (

        <section className="py-5">

            <div className="container">

                <h2 className="text-center fw-bold mb-5">

                    Browse Categories

                </h2>

                <div className="row">

                    {
                        categories.map((category, index) => (

                            <CategoryCard

                                key={index}

                                title={category.title}

                                image={category.image}

                            />

                        ))
                    }

                </div>

            </div>

        </section>

    );
}

export default Categories;
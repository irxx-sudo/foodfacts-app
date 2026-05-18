function FoodCard({ product }) {

  const {
    product_name,
    brands,
    nutriments,
    image_small_url
  } = product

  return (

    <div className="food-card">

      {/* Product Image */}
      {image_small_url ? (

        <img
          src={image_small_url}
          alt={product_name}
        />

      ) : (

        <p>No Image Available</p>

      )}

      {/* Product Name */}
      {product_name ? (

        <h2>{product_name}</h2>

      ) : (

        <h2>Unknown Product</h2>

      )}

      {/* Brand */}
      <p>
        Brand:
        {brands
          ? brands
          : ' Unknown Brand'}
      </p>

      {/* Nutrition Info */}
      <p>
        Calories:
        {nutriments?.['energy-kcal_100g'] || 0}
        kcal
      </p>

      <p>
        Protein:
        {nutriments?.proteins_100g || 0}
        g
      </p>

      <p>
        Carbs:
        {nutriments?.carbohydrates_100g || 0}
        g
      </p>

      <p>
        Fat:
        {nutriments?.fat_100g || 0}
        g
      </p>

    </div>

  )
}

export default FoodCard
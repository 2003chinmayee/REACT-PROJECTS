import React from 'react';

function Card() {
    const products = [
  {
    image: "https://etimg.etb2bimg.com/photo/78559191.cms",
    name: "Amezon",
    description: "This is a short description of Product One."
  },
  {
    image: "https://www.bigfootdigital.co.uk/wp-content/uploads/2020/07/image-optimisation-scaled.jpg",
    name: "Camera",
    description: "This is a short description of Product Two."
  },
  {
    image: "https://imgd.aeplcdn.com/310x174/n/cw/ec/127499/bullet-right-side-view-13.jpeg?isig=0&q=80",
    name: "bike",
    description: "This is a short description of Product Three."
  }
];

return (
  <div className="flex gap-4 overflow-x-auto p-4">
    {products.map((product, index) => (
      <div
        key={index}
        className="max-w-sm bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 flex-shrink-0"
      >
        <img
          src={product.image}
          alt="Product"
          className="w-full h-48 object-cover rounded-t-2xl"
        />
        <div className="p-4">
          <h2 className="text-xl font-bold mb-2">{product.name}</h2>
          <p className="text-gray-600 text-sm">{product.description}</p>
        </div>
      </div>
    ))}
  </div>
);

}

export default Card;

// Helper to get random reviews
const getReviews = () => [
    { id: 101, user: "Ananya S.", rating: 5, comment: "Absolutely beautiful craftsmanship. The leather feels premium and smells great!", date: "2023-10-15" },
    { id: 102, user: "Rahul M.", rating: 4, comment: "Love the design, but shipping took a day longer than expected.", date: "2023-11-02" },
    { id: 103, user: "Priya K.", rating: 5, comment: "A perfect gift for my bookworm friend. She loved it!", date: "2023-12-10" }
];

export const products = [
    {
        id: 1,
        name: "Classic Leather Bookmark",
        price: 149,
        material: "Leather",
        image: "https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=800&auto=format&fit=crop",
        category: "Classic",
        description: "Handcrafted from genuine full-grain leather that ages beautifully with time. Features stitched edges and a rustic finish.",
        inStock: true,
        reviews: getReviews()
    },
    {
        id: 2,
        name: "Minimal Quote Bookmark",
        price: 99,
        material: "Paper",
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=800&auto=format&fit=crop",
        category: "Quotes",
        description: "Minimalist design with thoughtful typography. Printed on premium 300gsm textured paper cardstock.",
        inStock: true,
        reviews: [
            { id: 201, user: "Sneha G.", rating: 5, comment: "Simple and elegant. Just what I needed.", date: "2023-09-20" }
        ]
    },
    {
        id: 3,
        name: "Gold Metal Feather",
        price: 199,
        material: "Metal",
        image: "https://images.unsplash.com/photo-1630325916305-1a224f8d0309?q=80&w=800&auto=format&fit=crop",
        category: "Art",
        description: "Exquisite gold-plated brass bookmark shaped like a feather. Thin, durable, and adds a touch of luxury to your reading.",
        inStock: true,
        reviews: []
    },
    {
        id: 4,
        name: "Vintage Floral Press",
        price: 129,
        material: "Resin",
        image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=800&auto=format&fit=crop",
        category: "Art",
        description: "Real pressed flowers preserved in crystal clear resin. Each piece is unique and brings nature to your books.",
        inStock: true,
        reviews: getReviews()
    },
    {
        id: 5,
        name: "Midnight Reader",
        price: 159,
        material: "Metal",
        image: "https://images.unsplash.com/photo-1535905557558-afc4877a26fc?q=80&w=800&auto=format&fit=crop",
        category: "Minimal",
        description: "Sleek matte black finish on stainless steel. Thin profile that won't damage your book spine.",
        inStock: true,
        reviews: []
    },
    {
        id: 6,
        name: "Scholar's Brass",
        price: 189,
        material: "Metal",
        image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=800&auto=format&fit=crop",
        category: "Classic",
        description: "Solid brass bookmark with a geometric design. Weighted feel for a premium experience.",
        inStock: false,
        reviews: getReviews()
    }
];

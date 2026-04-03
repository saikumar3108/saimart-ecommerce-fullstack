package com.ecommerce.backend.config;

import com.ecommerce.backend.entity.Product;
import com.ecommerce.backend.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Configuration
public class ProductDataSeeder {

    @Bean
    CommandLineRunner seedProducts(ProductRepository productRepository) {
        return args -> {
            Map<String, List<Product>> categoryProducts = Map.of(
                    "Electronics", List.of(
                            product("Samsung Crystal 4K TV", "Smart 4K television with vivid display and built-in streaming apps.", "Electronics", "Samsung", "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=900&q=80", 32990.0, 18),
                            product("Samsung Sound Tower Speaker", "Powerful home speaker with deep bass and party audio modes.", "Electronics", "Samsung", "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=900&q=80", 14990.0, 26),
                            product("Sony Noise Cancelling Headphones", "Premium over-ear headphones with immersive sound and active noise cancellation.", "Electronics", "Sony", "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80", 21990.0, 32),
                            product("Sony Bravia 43\" TV", "Compact smart television with rich color and smooth picture quality.", "Electronics", "Sony", "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=900&q=80", 43990.0, 14),
                            product("LG UltraWide Monitor", "Wide-screen monitor ideal for work, study, and entertainment.", "Electronics", "LG", "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80", 16499.0, 24),
                            product("LG XBoom Speaker", "Portable wireless speaker with bold sound and long battery life.", "Electronics", "LG", "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80", 8999.0, 29),
                            product("HP Pavilion Laptop", "Reliable everyday laptop with solid performance for office and learning.", "Electronics", "HP", "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80", 75999.0, 20),
                            product("HP Smart Printer", "All-in-one wireless printer for home and small office use.", "Electronics", "HP", "https://images.unsplash.com/photo-1612810806695-30f7a8258391?auto=format&fit=crop&w=900&q=80", 6999.0, 22),
                            product("Dell Inspiron Laptop", "Versatile laptop with bright display and dependable multitasking performance.", "Electronics", "Dell", "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?auto=format&fit=crop&w=900&q=80", 69990.0, 17),
                            product("Dell 24\" LED Monitor", "Full HD monitor with slim bezels and eye-comfort features.", "Electronics", "Dell", "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=900&q=80", 8999.0, 31)
                    ),
                    "Fashion", List.of(
                            product("Levis Slim Fit Jeans", "Classic slim-fit denim built for daily comfort and casual styling.", "Fashion", "Levis", "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80", 2999.0, 80),
                            product("Levis Cotton Shirt", "Soft casual shirt with a clean everyday silhouette.", "Fashion", "Levis", "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=900&q=80", 1999.0, 95),
                            product("Levis Denim Jacket", "Timeless denim jacket with modern layering appeal.", "Fashion", "Levis", "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80", 4999.0, 45),
                            product("Nike Sports T-Shirt", "Breathable t-shirt for workouts and active everyday wear.", "Fashion", "Nike", "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80", 1495.0, 110),
                            product("Nike Joggers", "Comfortable joggers with flexible fit and sporty finish.", "Fashion", "Nike", "https://images.unsplash.com/photo-1506629905607-d405b7a7bb0d?auto=format&fit=crop&w=900&q=80", 2495.0, 75),
                            product("Nike Training Hoodie", "Warm training hoodie for cooler mornings and gym sessions.", "Fashion", "Nike", "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80", 3495.0, 60),
                            product("Zara Floral Dress", "Stylish dress with light fabric and flattering daywear design.", "Fashion", "Zara", "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80", 3590.0, 70),
                            product("Zara Oversized Blazer", "Chic blazer that works for office and smart casual looks.", "Fashion", "Zara", "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80", 5590.0, 38),
                            product("Zara Wide Leg Trousers", "Tailored trousers with elegant drape and clean finish.", "Fashion", "Zara", "https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?auto=format&fit=crop&w=900&q=80", 2990.0, 52),
                            product("H&M Casual Sweatshirt", "Soft sweatshirt for relaxed fits and laid-back comfort.", "Fashion", "H&M", "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80", 1499.0, 100),
                            product("H&M Basic Tee Pack", "Multipack of versatile cotton tees for daily wear.", "Fashion", "H&M", "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80", 1299.0, 130),
                            product("H&M Pleated Skirt", "Easy-to-style skirt with a polished and comfortable fit.", "Fashion", "H&M", "https://images.unsplash.com/photo-1583496661160-fb5886a13d24?auto=format&fit=crop&w=900&q=80", 1999.0, 68)
                    ),
                    "Mobiles", List.of(
                            product("iPhone 15", "Apple smartphone with A16 Bionic chip, advanced camera system, and premium build.", "Mobiles", "Apple", "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=900&q=80", 54900.0, 40),
                            product("iPhone 14", "Popular Apple smartphone with reliable performance and bright Super Retina display.", "Mobiles", "Apple", "https://images.unsplash.com/photo-1663499482523-4347eb3f7600?auto=format&fit=crop&w=900&q=80", 49994.0, 35),
                            product("Vivo V30", "Slim Vivo phone with AMOLED display, fast charging, and portrait camera features.", "Mobiles", "Vivo", "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=80", 27499.0, 55),
                            product("Vivo T3", "Balanced Vivo smartphone for everyday use with smooth display and good battery life.", "Mobiles", "Vivo", "https://images.unsplash.com/photo-1567581935884-3349723552ca?auto=format&fit=crop&w=900&q=80", 18499.0, 60),
                            product("Oppo Reno 11", "Oppo smartphone with stylish design, vivid screen, and strong selfie camera.", "Mobiles", "Oppo", "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80", 27994.0, 45),
                            product("Oppo A79", "Affordable Oppo phone with dependable battery backup and clean design.", "Mobiles", "Oppo", "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=900&q=80", 16299.0, 70),
                            product("Realme 12 Pro", "Realme smartphone with fast refresh-rate display and capable performance.", "Mobiles", "Realme", "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=900&q=80", 19999.0, 50),
                            product("Realme Narzo 70", "Value-focused Realme phone for gaming, streaming, and all-day usage.", "Mobiles", "Realme", "https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&w=900&q=80", 14800.0, 65),
                            product("Poco X6", "Poco phone with performance-first hardware, vivid AMOLED panel, and fast charging.", "Mobiles", "Poco", "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=900&q=80", 18999.0, 58),
                            product("Poco M6 Pro", "Budget-friendly Poco smartphone with strong battery and smooth daily performance.", "Mobiles", "Poco", "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?auto=format&fit=crop&w=900&q=80", 11999.0, 75)
                    ),
                    "Shoes", List.of(
                            product("Nike Air Runner", "Lightweight running shoes with cushioned support and sporty finish.", "Shoes", "Nike", "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80", 4995.0, 72),
                            product("Nike Court Vision", "Street-ready sneakers with clean lines and everyday comfort.", "Shoes", "Nike", "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=80", 5695.0, 66),
                            product("Nike Flex Trainer", "Training shoes built for gym routines and daily movement.", "Shoes", "Nike", "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80", 6295.0, 58),
                            product("Adidas Ultraboost Lite", "Comfort-focused running shoes with responsive cushioning.", "Shoes", "Adidas", "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=80", 11999.0, 54),
                            product("Adidas Grand Court", "Classic court-inspired sneakers for casual outfits.", "Shoes", "Adidas", "https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&w=900&q=80", 4299.0, 69),
                            product("Adidas Predator Edge", "Football shoes with strong grip and stable control.", "Shoes", "Adidas", "https://images.unsplash.com/photo-1518002171953-a080ee817e1f?auto=format&fit=crop&w=900&q=80", 8999.0, 37),
                            product("Puma Smash Classic", "Low-profile sneakers with simple styling for daily wear.", "Shoes", "Puma", "https://images.unsplash.com/photo-1608666634759-4376010f863d?auto=format&fit=crop&w=900&q=80", 3499.0, 75),
                            product("Puma Velocity Run", "Breathable running shoes designed for comfort and pace.", "Shoes", "Puma", "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=80", 4999.0, 61),
                            product("Puma Slipstream Mid", "Bold sneakers with supportive ankle coverage and retro style.", "Shoes", "Puma", "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=900&q=80", 7999.0, 33),
                            product("Reebok Club Memory", "Versatile sneakers with cushioned insole and clean design.", "Shoes", "Reebok", "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=900&q=80", 3599.0, 64),
                            product("Reebok Nano Train", "Stable training shoes for strength sessions and cardio work.", "Shoes", "Reebok", "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=80", 6999.0, 42),
                            product("Reebok Walk Comfort", "Daily walking shoes with soft support and durable grip.", "Shoes", "Reebok", "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=900&q=80", 2999.0, 78)
                    ),
                    "Books", List.of(
                            product("Atomic Habits - English", "Popular self-improvement book in English about building lasting habits.", "Books", "English", "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=80", 499.0, 120),
                            product("The Alchemist - English", "Well-known English novel about dreams, purpose, and journey.", "Books", "English", "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80", 299.0, 95),
                            product("Deep Work - English", "English productivity title focused on concentration and meaningful work.", "Books", "English", "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=900&q=80", 450.0, 88),
                            product("Harry Potter - English", "English fantasy favorite that begins the Harry Potter story.", "Books", "English", "https://images.unsplash.com/photo-1526243741027-444d633d7365?auto=format&fit=crop&w=900&q=80", 399.0, 76),
                            product("Rich Dad Poor Dad - Hindi", "Hindi edition of the personal finance classic on mindset and money.", "Books", "Hindi", "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=900&q=80", 350.0, 105),
                            product("Ikigai - Hindi", "Hindi edition exploring purpose, balance, and a meaningful life.", "Books", "Hindi", "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80", 299.0, 92),
                            product("Think and Grow Rich - Hindi", "Hindi version of the classic success and motivation book.", "Books", "Hindi", "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=80", 325.0, 98),
                            product("The Psychology of Money - Hindi", "Hindi edition about behavior, wealth, and long-term thinking.", "Books", "Hindi", "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=900&q=80", 399.0, 90),
                            product("Wings of Fire - Telugu", "Telugu edition of the inspiring life story of Dr. A.P.J. Abdul Kalam.", "Books", "Telugu", "https://images.unsplash.com/photo-1511108690759-009324a90311?auto=format&fit=crop&w=900&q=80", 250.0, 102),
                            product("Maha Prasthanam - Telugu", "Renowned Telugu poetry collection with enduring cultural impact.", "Books", "Telugu", "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=900&q=80", 220.0, 84),
                            product("Chivaraku Migiledi - Telugu", "Classic Telugu novel known for emotional depth and realism.", "Books", "Telugu", "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80", 275.0, 73),
                            product("Budugu - Telugu", "Beloved Telugu humor classic enjoyed by readers of all ages.", "Books", "Telugu", "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&w=900&q=80", 199.0, 89)
                    ),
                    "Sports", List.of(
                            product("Nike Training Football", "Durable football for practice sessions and regular play.", "Sports", "Nike", "https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=900&q=80", 1495.0, 95),
                            product("Nike Grip Basketball", "Indoor-outdoor basketball with dependable grip and bounce.", "Sports", "Nike", "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80", 1795.0, 82),
                            product("Nike Yoga Mat", "Comfortable yoga mat with textured grip for workouts.", "Sports", "Nike", "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80", 1995.0, 70),
                            product("Adidas Club Cricket Bat", "Balanced cricket bat for club-level matches and training.", "Sports", "Adidas", "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=900&q=80", 2999.0, 28),
                            product("Adidas Training Cones Set", "Agility cone set for drills, coaching, and fitness practice.", "Sports", "Adidas", "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80", 799.0, 115),
                            product("Adidas Gym Duffel Bag", "Spacious sports bag for gym gear and travel essentials.", "Sports", "Adidas", "https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=900&q=80", 1999.0, 64),
                            product("Puma Badminton Racket", "Lightweight racket designed for quick control and easy swings.", "Sports", "Puma", "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=900&q=80", 1899.0, 57),
                            product("Puma Skipping Rope", "Adjustable skipping rope for cardio and warm-up sessions.", "Sports", "Puma", "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=900&q=80", 699.0, 140),
                            product("Puma Resistance Bands", "Workout bands set for strength, mobility, and home training.", "Sports", "Puma", "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=80", 1199.0, 87),
                            product("Reebok Kettlebell 8kg", "Compact kettlebell for strength training and conditioning.", "Sports", "Reebok", "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=900&q=80", 2999.0, 44),
                            product("Reebok Fitness Gloves", "Padded gloves that improve grip during workouts.", "Sports", "Reebok", "https://images.unsplash.com/photo-1571019613914-85f342c55f55?auto=format&fit=crop&w=900&q=80", 999.0, 96),
                            product("Reebok Foam Roller", "Recovery roller for stretching, mobility, and muscle relief.", "Sports", "Reebok", "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=900&q=80", 1499.0, 59)
                    )
            );

            categoryProducts.forEach((category, products) -> syncCategoryProducts(productRepository, category, products));
        };
    }

    private void syncCategoryProducts(ProductRepository productRepository, String category, List<Product> products) {
        List<Product> existingProducts = productRepository.findByCategoryIgnoreCase(category);
        Map<String, Product> existingByName = new HashMap<>();

        existingProducts.forEach(product -> existingByName.put(product.getName(), product));

        products.forEach(product -> {
            Product existing = existingByName.get(product.getName());

            if (existing == null) {
                productRepository.save(product);
            }
        });
    }

    private Product product(
            String name,
            String description,
            String category,
            String brand,
            String imageUrl,
            Double price,
            Integer stockQuantity
    ) {
        return new Product(name, description, category, brand, imageUrl, price, stockQuantity);
    }
}

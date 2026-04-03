package com.ecommerce.backend.service;

import com.ecommerce.backend.entity.Cart;
import com.ecommerce.backend.entity.Product;
import com.ecommerce.backend.repository.CartRepository;
import com.ecommerce.backend.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CartService {

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private ProductRepository productRepository;

    public List<Cart> getCartItems(String userEmail) {
        return cartRepository.findByUserEmail(userEmail);
    }

    public Cart addToCart(Cart cart, String userEmail) {
        Product product = productRepository.findById(cart.getProductId())
                .orElseThrow(() -> new IllegalArgumentException("This product is no longer available"));

        int requestedQuantity = cart.getQuantity() == null || cart.getQuantity() < 1 ? 1 : cart.getQuantity();
        int availableStock = product.getStockQuantity() == null ? 0 : product.getStockQuantity();

        Cart existingCartItem = cartRepository
                .findByUserEmailAndProductId(userEmail, cart.getProductId())
                .orElse(null);

        if (existingCartItem != null) {
            int updatedQuantity = existingCartItem.getQuantity() + requestedQuantity;
            if (updatedQuantity > availableStock) {
                throw new IllegalArgumentException("Only " + availableStock + " item(s) are available in stock");
            }

            existingCartItem.setQuantity(updatedQuantity);
            existingCartItem.setPrice(product.getPrice());
            existingCartItem.setProductName(product.getName());
            existingCartItem.setImageUrl(product.getImageUrl());
            return cartRepository.save(existingCartItem);
        }

        if (requestedQuantity > availableStock) {
            throw new IllegalArgumentException("Only " + availableStock + " item(s) are available in stock");
        }

        cart.setUserEmail(userEmail);
        cart.setQuantity(requestedQuantity);
        cart.setProductName(product.getName());
        cart.setImageUrl(product.getImageUrl());
        cart.setPrice(product.getPrice());
        return cartRepository.save(cart);
    }

    public void removeFromCart(Integer id, String userEmail) {
        cartRepository.findByCartIdAndUserEmail(id, userEmail)
                .ifPresent(cartRepository::delete);
    }

    public Cart updateQuantity(Integer id, Integer quantity, String userEmail) {
        Cart cart = cartRepository.findByCartIdAndUserEmail(id, userEmail).orElse(null);
        if (cart != null) {
            Product product = productRepository.findById(cart.getProductId())
                    .orElseThrow(() -> new IllegalArgumentException("This product is no longer available"));
            int availableStock = product.getStockQuantity() == null ? 0 : product.getStockQuantity();
            if (quantity > availableStock) {
                throw new IllegalArgumentException("Only " + availableStock + " item(s) are available in stock");
            }

            cart.setQuantity(quantity);
            cart.setPrice(product.getPrice());
            cart.setProductName(product.getName());
            cart.setImageUrl(product.getImageUrl());
            return cartRepository.save(cart);
        }
        return null;
    }
}

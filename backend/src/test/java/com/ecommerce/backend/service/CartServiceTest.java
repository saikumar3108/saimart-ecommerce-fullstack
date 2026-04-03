package com.ecommerce.backend.service;

import com.ecommerce.backend.entity.Cart;
import com.ecommerce.backend.entity.Product;
import com.ecommerce.backend.repository.CartRepository;
import com.ecommerce.backend.repository.ProductRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class CartServiceTest {

    @Mock
    private CartRepository cartRepository;

    @Mock
    private ProductRepository productRepository;

    @InjectMocks
    private CartService cartService;

    @Test
    void addToCartRejectsQuantityAboveAvailableStock() {
        Product product = new Product();
        product.setProductId(1);
        product.setName("iPhone 15");
        product.setPrice(54900.0);
        product.setStockQuantity(2);

        Cart request = new Cart();
        request.setProductId(1);
        request.setQuantity(3);

        when(productRepository.findById(1)).thenReturn(Optional.of(product));
        when(cartRepository.findByUserEmailAndProductId("customer@saimart.com", 1)).thenReturn(Optional.empty());

        IllegalArgumentException exception = assertThrows(
                IllegalArgumentException.class,
                () -> cartService.addToCart(request, "customer@saimart.com")
        );

        assertEquals("Only 2 item(s) are available in stock", exception.getMessage());
        verify(cartRepository, never()).save(any(Cart.class));
    }

    @Test
    void updateQuantityRefreshesCartDataFromCurrentProduct() {
        Cart existingCart = new Cart();
        existingCart.setCartId(9);
        existingCart.setProductId(1);
        existingCart.setQuantity(1);

        Product product = new Product();
        product.setProductId(1);
        product.setName("iPhone 15");
        product.setImageUrl("https://example.com/iphone15.jpg");
        product.setPrice(56900.0);
        product.setStockQuantity(5);

        when(cartRepository.findByCartIdAndUserEmail(9, "customer@saimart.com"))
                .thenReturn(Optional.of(existingCart));
        when(productRepository.findById(1)).thenReturn(Optional.of(product));
        when(cartRepository.save(existingCart)).thenReturn(existingCart);

        Cart updatedCart = cartService.updateQuantity(9, 3, "customer@saimart.com");

        assertEquals(3, updatedCart.getQuantity());
        assertEquals("iPhone 15", updatedCart.getProductName());
        assertEquals("https://example.com/iphone15.jpg", updatedCart.getImageUrl());
        assertEquals(56900.0, updatedCart.getPrice());
    }
}

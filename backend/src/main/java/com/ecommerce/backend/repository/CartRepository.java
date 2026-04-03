package com.ecommerce.backend.repository;

import com.ecommerce.backend.entity.Cart;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CartRepository extends JpaRepository<Cart, Integer> {
    List<Cart> findByUserEmail(String userEmail);
    Optional<Cart> findByCartIdAndUserEmail(Integer cartId, String userEmail);
    Optional<Cart> findByUserEmailAndProductId(String userEmail, Integer productId);
    void deleteByUserEmail(String userEmail);
}

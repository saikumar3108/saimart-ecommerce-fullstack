package com.ecommerce.backend.repository;

import com.ecommerce.backend.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Integer> {
    List<Order> findByUserEmailOrderByOrderDateDesc(String userEmail);
    List<Order> findAllByOrderByOrderDateDesc();
}

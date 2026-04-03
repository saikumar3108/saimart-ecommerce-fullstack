package com.ecommerce.backend.service;

import com.ecommerce.backend.entity.Order;
import com.ecommerce.backend.entity.OrderItem;
import com.ecommerce.backend.entity.Cart;
import com.ecommerce.backend.entity.Product;
import com.ecommerce.backend.repository.CartRepository;
import com.ecommerce.backend.repository.OrderRepository;
import com.ecommerce.backend.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;

@Service
public class OrderService {

    private static final Set<String> ALLOWED_PAYMENT_METHODS = Set.of("Cash on Delivery", "UPI", "Card");

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private ProductRepository productRepository;

    public List<Order> getOrdersByUserEmail(String userEmail) {
        return orderRepository.findByUserEmailOrderByOrderDateDesc(userEmail);
    }

    @Transactional
    public Order createOrder(Order order, String userEmail) {
        validateOrderDetails(order);

        List<Cart> cartItems = cartRepository.findByUserEmail(userEmail);
        if (cartItems.isEmpty()) {
            throw new IllegalArgumentException("Your cart is empty");
        }

        List<OrderItem> orderItems = new ArrayList<>();
        double subtotal = 0;

        for (Cart cartItem : cartItems) {
            Product product = productRepository.findById(cartItem.getProductId())
                    .orElseThrow(() -> new IllegalArgumentException("A product in your cart is no longer available"));
            int availableStock = product.getStockQuantity() == null ? 0 : product.getStockQuantity();

            if (cartItem.getQuantity() > availableStock) {
                throw new IllegalArgumentException(product.getName() + " has only " + availableStock + " item(s) left in stock");
            }

            OrderItem item = new OrderItem();
            item.setProductId(product.getProductId());
            item.setProductName(product.getName());
            item.setPrice(product.getPrice());
            item.setQuantity(cartItem.getQuantity());
            item.setOrder(order);
            orderItems.add(item);

            subtotal += product.getPrice() * cartItem.getQuantity();
            product.setStockQuantity(availableStock - cartItem.getQuantity());
            productRepository.save(product);
        }

        double shippingFee = subtotal > 0 ? 99 : 0;
        double discount = subtotal >= 2000 ? 150 : 0;

        order.setUserEmail(userEmail);
        order.setOrderDate(LocalDateTime.now());
        order.setStatus("Placed");
        order.setSubtotal(subtotal);
        order.setShippingFee(shippingFee);
        order.setDiscount(discount);
        order.setTotalAmount(subtotal + shippingFee - discount);
        order.setItems(orderItems);

        Order savedOrder = orderRepository.save(order);
        cartRepository.deleteByUserEmail(userEmail);
        return savedOrder;
    }

    private void validateOrderDetails(Order order) {
        if (order == null) {
            throw new IllegalArgumentException("Order details are required");
        }

        String fullName = normalize(order.getFullName());
        String phone = normalize(order.getPhone());
        String address = normalize(order.getAddress());
        String city = normalize(order.getCity());
        String pincode = normalize(order.getPincode());
        String paymentMethod = normalize(order.getPaymentMethod());

        if (fullName == null || fullName.length() < 3) {
            throw new IllegalArgumentException("Please enter a valid full name");
        }

        if (phone == null || !phone.matches("\\d{10}")) {
            throw new IllegalArgumentException("Phone number must be exactly 10 digits");
        }

        if (address == null || address.length() < 10) {
            throw new IllegalArgumentException("Please enter a complete delivery address");
        }

        if (city == null || city.length() < 2) {
            throw new IllegalArgumentException("Please enter a valid city");
        }

        if (pincode == null || !pincode.matches("\\d{6}")) {
            throw new IllegalArgumentException("Pincode must be exactly 6 digits");
        }

        if (paymentMethod == null || !ALLOWED_PAYMENT_METHODS.contains(paymentMethod)) {
            throw new IllegalArgumentException("Please select a valid payment method");
        }

        order.setFullName(fullName);
        order.setPhone(phone);
        order.setAddress(address);
        order.setCity(city);
        order.setPincode(pincode);
        order.setPaymentMethod(paymentMethod);
    }

    private String normalize(String value) {
        if (value == null) {
            return null;
        }

        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }
}

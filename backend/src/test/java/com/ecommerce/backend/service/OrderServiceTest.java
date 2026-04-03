package com.ecommerce.backend.service;

import com.ecommerce.backend.entity.Cart;
import com.ecommerce.backend.entity.Order;
import com.ecommerce.backend.entity.Product;
import com.ecommerce.backend.repository.CartRepository;
import com.ecommerce.backend.repository.OrderRepository;
import com.ecommerce.backend.repository.ProductRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class OrderServiceTest {

    @Mock
    private OrderRepository orderRepository;

    @Mock
    private CartRepository cartRepository;

    @Mock
    private ProductRepository productRepository;

    @InjectMocks
    private OrderService orderService;

    @Test
    void createOrderReducesStockAndCalculatesServerSideTotals() {
        Cart cartItem = new Cart();
        cartItem.setProductId(1);
        cartItem.setQuantity(2);

        Product product = new Product();
        product.setProductId(1);
        product.setName("iPhone 15");
        product.setPrice(1500.0);
        product.setStockQuantity(5);

        Order request = new Order();
        request.setFullName("Sai Kumar");
        request.setAddress("House number 12, Main street");
        request.setCity("Hyderabad");
        request.setPincode("500001");
        request.setPhone("9876543210");
        request.setPaymentMethod("Cash on Delivery");

        when(cartRepository.findByUserEmail("customer@saimart.com")).thenReturn(List.of(cartItem));
        when(productRepository.findById(1)).thenReturn(Optional.of(product));
        when(productRepository.save(product)).thenReturn(product);
        when(orderRepository.save(any(Order.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Order savedOrder = orderService.createOrder(request, "customer@saimart.com");

        assertEquals("customer@saimart.com", savedOrder.getUserEmail());
        assertEquals("Placed", savedOrder.getStatus());
        assertEquals(3000.0, savedOrder.getSubtotal());
        assertEquals(99.0, savedOrder.getShippingFee());
        assertEquals(150.0, savedOrder.getDiscount());
        assertEquals(2949.0, savedOrder.getTotalAmount());
        assertNotNull(savedOrder.getOrderDate());
        assertEquals(1, savedOrder.getItems().size());
        assertEquals(3, product.getStockQuantity());

        verify(cartRepository).deleteByUserEmail("customer@saimart.com");
    }

    @Test
    void createOrderRejectsWhenCartQuantityExceedsStock() {
        Cart cartItem = new Cart();
        cartItem.setProductId(1);
        cartItem.setQuantity(4);

        Product product = new Product();
        product.setProductId(1);
        product.setName("iPhone 15");
        product.setPrice(1500.0);
        product.setStockQuantity(2);

        Order request = new Order();
        request.setFullName("Sai Kumar");
        request.setPhone("9876543210");
        request.setAddress("House number 12, Main street");
        request.setCity("Hyderabad");
        request.setPincode("500001");
        request.setPaymentMethod("Cash on Delivery");

        when(cartRepository.findByUserEmail("customer@saimart.com")).thenReturn(List.of(cartItem));
        when(productRepository.findById(1)).thenReturn(Optional.of(product));

        IllegalArgumentException exception = assertThrows(
                IllegalArgumentException.class,
                () -> orderService.createOrder(request, "customer@saimart.com")
        );

        assertEquals("iPhone 15 has only 2 item(s) left in stock", exception.getMessage());
    }

    @Test
    void createOrderRejectsInvalidDeliveryDetails() {
        Order request = new Order();
        request.setFullName("Sa");
        request.setPhone("12345");
        request.setAddress("Short");
        request.setCity("H");
        request.setPincode("5000");
        request.setPaymentMethod("Cash on Delivery");

        IllegalArgumentException exception = assertThrows(
                IllegalArgumentException.class,
                () -> orderService.createOrder(request, "customer@saimart.com")
        );

        assertEquals("Please enter a valid full name", exception.getMessage());
    }
}

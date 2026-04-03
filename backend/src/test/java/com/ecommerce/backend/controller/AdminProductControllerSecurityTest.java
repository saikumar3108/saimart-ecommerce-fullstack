package com.ecommerce.backend.controller;

import com.ecommerce.backend.entity.Order;
import com.ecommerce.backend.entity.User;
import com.ecommerce.backend.repository.OrderRepository;
import com.ecommerce.backend.security.JwtService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class AdminProductControllerSecurityTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private JwtService jwtService;

    @Autowired
    private OrderRepository orderRepository;

    @Test
    void adminEndpointsRejectUserTokens() throws Exception {
        mockMvc.perform(delete("/api/admin/products/999999")
                        .header("Authorization", "Bearer " + createToken("customer@saimart.com", "USER")))
                .andExpect(status().isForbidden());
    }

    @Test
    void adminEndpointsAllowAdminTokens() throws Exception {
        mockMvc.perform(delete("/api/admin/products/999999")
                        .header("Authorization", "Bearer " + createToken("admin@saimart.com", "ADMIN")))
                .andExpect(status().isNotFound());
    }

    @Test
    void orderStatusEndpointRejectsUserTokens() throws Exception {
        mockMvc.perform(put("/api/admin/orders/999999/status")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"status\":\"Packed\"}")
                        .header("Authorization", "Bearer " + createToken("customer@saimart.com", "USER")))
                .andExpect(status().isForbidden());
    }

    @Test
    void orderStatusEndpointAllowsAdminTokens() throws Exception {
        Order order = new Order();
        order.setFullName("Sai");
        order.setUserEmail("customer@saimart.com");
        order.setAddress("Street 1");
        order.setCity("Hyderabad");
        order.setPincode("500001");
        order.setPhone("9999999999");
        order.setPaymentMethod("COD");
        order.setSubtotal(1000.0);
        order.setShippingFee(99.0);
        order.setDiscount(0.0);
        order.setTotalAmount(1099.0);
        order.setStatus("Placed");
        Order savedOrder = orderRepository.save(order);

        mockMvc.perform(put("/api/admin/orders/" + savedOrder.getOrderId() + "/status")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"status\":\"Shipped\"}")
                        .header("Authorization", "Bearer " + createToken("admin@saimart.com", "ADMIN")))
                .andExpect(status().isOk());
    }

    private String createToken(String email, String role) {
        User user = new User();
        user.setEmail(email);
        user.setRole(role);
        return jwtService.generateToken(user);
    }
}

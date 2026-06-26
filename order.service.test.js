const OrderService = require("../src/order.service");

describe("OrderService", () => {
    beforeEach(() => {
        // Limpa os pedidos antes de cada teste para garantir isolamento
        OrderService.getAllOrders().length = 0;
        // Resetar nextId se necessário, dependendo da implementação real
    });

    test("should create a new order", () => {
        // Prompt do Copilot: "Teste a função createOrder"
        const order = OrderService.createOrder("Laptop", 1);
        expect(order).toBeDefined();
        expect(order.item).toBe("Laptop");
        expect(order.status).toBe("pending");
    });

    test("should return all orders", () => {
        // Prompt do Copilot: "Teste a função getAllOrders"
        OrderService.createOrder("Mouse", 2);
        OrderService.createOrder("Keyboard", 1);
        const orders = OrderService.getAllOrders();
        expect(orders.length).toBe(2);
    });

    test("should return an order by id", () => {
        // Prompt do Copilot: "Teste a função getOrderById"
        const order1 = OrderService.createOrder("Monitor", 1);
        const foundOrder = OrderService.getOrderById(order1.id);
        expect(foundOrder).toEqual(order1);
    });

    test("should return null if order not found by id", () => {
        const foundOrder = OrderService.getOrderById(999);
        expect(foundOrder).toBeNull();
    });

    test("should update order status", () => {
        // Prompt do Copilot: "Teste a função updateOrderStatus"
        const order = OrderService.createOrder("Tablet", 1);
        const updatedOrder = OrderService.updateOrderStatus(order.id, "completed");
        expect(updatedOrder.status).toBe("completed");
    });
});

let orders = [];
let nextId = 1;

class OrderService {
    createOrder(item, quantity) {
        // Prompt do Copilot: "Crie um novo pedido com id, item, quantidade e status (pendente por padrão)."
        const newOrder = {
            id: nextId++,
            item,
            quantity,
            status: 'pending'
        };
        orders.push(newOrder);
        return newOrder;
    }

    getAllOrders() {
        // Prompt do Copilot: "Listar todos os pedidos."
        return orders;
    }

    getOrderById(id) {
        // Prompt do Copilot: "Buscar um pedido por id."
        return orders.find(order => order.id === id);
    }

    // Exemplo de função adicional gerada pelo Copilot com prompt:
    // Prompt do Copilot: "Adicione uma função para atualizar o status de um pedido."
    updateOrderStatus(id, newStatus) {
        const order = this.getOrderById(id);
        if (order) {
            order.status = newStatus;
            return order;
        }
        return null;
    }
}

module.exports = new OrderService();

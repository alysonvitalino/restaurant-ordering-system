import { describe, it, expect } from "vitest";
import { Product } from "../models/Product.js";

describe("Product - Testes unitários", () => {

    const categoryId = "44ec31af-a216-4b49-a112-e51e3187378c";

    it("deve criar um produto válido", () => {
        const title = "Pizza Margherita";
        const price = 39.9;
        const description = "Molho de tomate, mussarela e manjericão";
        const image = "pizza-margherita.png";

        const product = new Product(
            categoryId,
            title,
            price,
            description,
            image,
        );

        expect(product.getCategoryId()).toBe(categoryId);
        expect(product.getTitle()).toBe("Pizza Margherita");
        expect(product.getPrice()).toBe(39.9);
        expect(product.getDescription()).toBe(
            "Molho de tomate, mussarela e manjericão",
        );
        expect(product.getImage()).toBe("pizza-margherita.png");
        expect(product.isAvailable()).toBe(true);
        expect(product.isActive()).toBe(true);
        expect(product.getId()).toBeUndefined();
    });

    it("não deve permitir criar um produto sem categoria", () => {
        expect(() => {
            new Product("", "Pizza Margherita", 39.9);
        }).toThrow("A categoria do produto é obrigatória.");
    });

    it("não deve permitir criar um produto com categoria que não seja um UUID válido", () => {
        expect(() => {
            new Product("categoria-invalida", "Pizza Margherita", 39.9);
        }).toThrow("O identificador da categoria deve ser um UUID válido.");
    });

    it("não deve permitir criar um produto sem título", () => {
        expect(() => {
            new Product(categoryId, "", 39.9);
        }).toThrow("O título do produto é obrigatório.");
    });

    it("não deve permitir criar um produto com título contendo apenas espaços", () => {
        expect(() => {
            new Product(categoryId, "   ", 39.9);
        }).toThrow("O título do produto é obrigatório.");
    });

    it("deve remover o espaço antes e depois do título de um produto", () => {
        const product = new Product(categoryId, "   Pizza Margherita   ", 39.9);

        expect(product.getTitle()).toBe("Pizza Margherita");
    });

    it("não deve permitir criar um produto com preço negativo", () => {
        expect(() => {
            new Product(categoryId, "Pizza Margherita", -10);
        }).toThrow("O preço do produto deve ser um número maior ou igual a zero.");
    });

    it("deve permitir criar um produto com preço igual a zero", () => {
        const product = new Product(categoryId, "Pizza Margherita", 0);

        expect(product.getPrice()).toBe(0);
    });

    it("deve permitir renomear um produto existente", () => {
        const product = new Product(categoryId, "Pizza Margherita", 39.9);

        product.rename("Pizza Pepperoni");

        expect(product.getTitle()).toBe("Pizza Pepperoni");
    });

    it("deve preservar o título original após uma tentativa inválida de renomeação", () => {
        const product = new Product(categoryId, "Pizza Margherita", 39.9);

        expect(() => {
            product.rename("");
        }).toThrow("O título do produto é obrigatório.");

        expect(product.getTitle()).toBe("Pizza Margherita");
    });

    it("deve permitir alterar o preço de um produto existente", () => {
        const product = new Product(categoryId, "Pizza Margherita", 39.9);

        product.changePrice(45.5);

        expect(product.getPrice()).toBe(45.5);
    });

    it("deve preservar o preço original após uma alteração inválida", () => {
        const product = new Product(categoryId, "Pizza Margherita", 39.9);

        expect(() => {
            product.changePrice(-1);
        }).toThrow("O preço do produto deve ser um número maior ou igual a zero.");

        expect(product.getPrice()).toBe(39.9);
    });

    it("deve permitir alterar a categoria de um produto existente", () => {
        const product = new Product(categoryId, "Pizza Margherita", 39.9);
        const newCategoryId = "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d";

        product.changeCategory(newCategoryId);

        expect(product.getCategoryId()).toBe(newCategoryId);
    });

    it("deve permitir alterar a descrição de um produto existente", () => {
        const product = new Product(categoryId, "Pizza Margherita", 39.9);

        product.changeDescription("Pizza com molho de tomate e manjericão fresco");

        expect(product.getDescription()).toBe(
            "Pizza com molho de tomate e manjericão fresco",
        );
    });

    it("deve permitir alterar a imagem de um produto existente", () => {
        const product = new Product(categoryId, "Pizza Margherita", 39.9);

        product.changeImage("nova-imagem.png");

        expect(product.getImage()).toBe("nova-imagem.png");
    });

    it("deve permitir marcar um produto como indisponível e disponível novamente", () => {
        const product = new Product(categoryId, "Pizza Margherita", 39.9);

        expect(product.isAvailable()).toBe(true);

        product.makeUnavailable();
        expect(product.isAvailable()).toBe(false);

        product.makeAvailable();
        expect(product.isAvailable()).toBe(true);
    });

    it("deve permitir desativar e reativar um produto", () => {
        const product = new Product(categoryId, "Pizza Margherita", 39.9);

        expect(product.isActive()).toBe(true);

        product.deactivate();
        expect(product.isActive()).toBe(false);

        product.activate();
        expect(product.isActive()).toBe(true);
    });

    it("deve restaurar um produto existente", () => {
        const id = "6f9619ff-8b86-d011-b42d-00cf4fc964ff";
        const title = "Pizza Margherita";
        const price = 39.9;
        const available = false;
        const active = false;
        const description = "Molho de tomate, mussarela e manjericão";
        const image = "pizza-margherita.png";

        const product = Product.restore(
            id,
            categoryId,
            title,
            price,
            available,
            active,
            description,
            image,
        );

        expect(product.getId()).toBe("6f9619ff-8b86-d011-b42d-00cf4fc964ff");
        expect(product.getCategoryId()).toBe(categoryId);
        expect(product.getTitle()).toBe("Pizza Margherita");
        expect(product.getPrice()).toBe(39.9);
        expect(product.isAvailable()).toBe(false);
        expect(product.isActive()).toBe(false);
        expect(product.getDescription()).toBe(
            "Molho de tomate, mussarela e manjericão",
        );
        expect(product.getImage()).toBe("pizza-margherita.png");
    });
});

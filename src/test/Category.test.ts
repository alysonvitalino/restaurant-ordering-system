import { describe, it, expect } from "vitest";
import { Category } from "../models/Category.js";

describe("Category - Testes unitários", () => {

    it("deve criar uma categoria válida", () => {
        const name = "Pizzas";
        const display_order = 1;
        const description = "Categoria de pizzas";
        const icon = "";

        const category = new Category(
            name,
            display_order,
            description,
            icon
        );

        expect(category.getName()).toBe("Pizzas");
        expect(category.getDisplayOrder()).toBe(1);
        expect(category.getDescription()).toBe("Categoria de pizzas");
        expect(category.getIcon()).toBe("");
        expect(category.isActive()).toBe(true);
        expect(category.getId()).toBeUndefined();
    });

    it("não deve permitir criar uma categoria sem nome", () => {
        const name = "";
        const display_order = 1;

        expect (() => {
            new Category(name, display_order);
        }).toThrow("O nome da categoria é obrigatório.");
    });

    it("não deve permitir criar uma categoria com nome contendo apenas espaços", () => {
        const name = " ";
        const display_order = 1;

        expect(() => {
            new Category(name, display_order);
        }).toThrow("O nome da categoria é obrigatório.");
    });

    it("deve reomver o espaço antes e depois do nome de uma categoria", () => {
        const name = "      Pizzas    ";
        const display_order = 1;

        const category = new Category(name, display_order);

        expect(category.getName()).toBe("Pizzas");
    });

    it("deve permitir alterar a descrição de uma categoria existente")
});
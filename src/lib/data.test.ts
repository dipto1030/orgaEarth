import { describe, it, expect } from "vitest";
import { products, blogPosts } from "./data";

describe("products data", () => {
  it("contains at least one product", () => {
    expect(products.length).toBeGreaterThan(0);
  });

  it("each product has the required fields", () => {
    for (const p of products) {
      expect(p.id).toBeTruthy();
      expect(p.name).toBeTruthy();
      expect(p.slug).toBeTruthy();
      expect(typeof p.price).toBe("number");
      expect(p.price).toBeGreaterThan(0);
      expect(p.weight).toBeTruthy();
      expect(p.description).toBeTruthy();
      expect(p.longDescription).toBeTruthy();
      expect(typeof p.rating).toBe("number");
      expect(p.rating).toBeGreaterThanOrEqual(0);
      expect(p.rating).toBeLessThanOrEqual(5);
      expect(typeof p.reviews).toBe("number");
      expect(p.image).toBeTruthy();
      expect(Array.isArray(p.benefits)).toBe(true);
      expect(p.benefits.length).toBeGreaterThan(0);
      expect(p.ingredients).toBeTruthy();
      expect(p.howToUse).toBeTruthy();
    }
  });

  it("every product has a unique id and slug", () => {
    const ids = products.map((p) => p.id);
    const slugs = products.map((p) => p.slug);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});

describe("blogPosts data", () => {
  it("contains at least one blog post", () => {
    expect(blogPosts.length).toBeGreaterThan(0);
  });

  it("each blog post has required fields", () => {
    for (const post of blogPosts) {
      expect(post.id).toBeTruthy();
      expect(post.title).toBeTruthy();
      expect(post.date).toBeTruthy();
      expect(post.excerpt).toBeTruthy();
    }
  });

  it("every blog post has a unique id", () => {
    const ids = blogPosts.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

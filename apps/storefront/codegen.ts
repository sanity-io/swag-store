{
  "schema": "https://the-guild.dev/graphql/codegen/schema.json",
  "documents": ["src/lib/shopify/**/*.ts"],
  "generates": {
    "./src/lib/shopify/storefront.generated.ts": {
      "plugins": ["typescript", "typescript-operations"]
    }
  }
}

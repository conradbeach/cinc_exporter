# Cinc Exporter

Export all your recipes from [cinc.kitchen](https://www.cinc.kitchen) to a JSON file.

## Usage

1. Log in to [cinc.kitchen](https://www.cinc.kitchen)
2. Open the browser console (`Cmd+Option+J` on Mac, `Ctrl+Shift+J` on Windows/Linux)
3. Copy and paste the contents of `export-recipes.js` into the console
4. Press Enter and wait for the export to complete
5. A `cinc-recipes.json` file will download automatically

## What's exported

Each recipe includes:

- Title, description, and notes
- Ingredient groups (with section names preserved)
- Steps/instructions
- Yields, tags, diets, and equipment
- Banner image URL
- Visibility and other metadata

## Output format

The downloaded file is a JSON object with a `recipes` array:

```json
{
  "recipes": [
    {
      "id": "abc123",
      "url": "https://www.cinc.kitchen/recipes/abc123/my-recipe",
      "title": "My Recipe",
      "ingredientGroups": [
        {
          "name": "Section Name",
          "ingredients": [
            { "food": "flour", "quantity_display": "2 cups", ... }
          ]
        }
      ],
      "steps": [
        { "content": { "elaboration": "Step 1 text" }, ... }
      ],
      ...
    }
  ]
}
```

If any recipes fail to export, an `errors` array is also included.

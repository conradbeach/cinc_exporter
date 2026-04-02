// Cinc.kitchen Recipe Exporter
//
// Exports all your recipes from the Cinc API to a JSON file.
//
// Usage:
//   1. Log in to https://www.cinc.kitchen
//   2. Open the browser console
//   3. Paste this entire script and press Enter
//   4. Wait for the export to complete — a file will download

(async () => {
  try {
    const listResp = await fetch("/api/recipes/?user_rel=owned");
    if (!listResp.ok) {
      throw new Error(
        `Failed to fetch recipe list (HTTP ${listResp.status}). Are you logged in?`
      );
    }
    const recipeList = await listResp.json();
    console.log(`Found ${recipeList.length} recipes. Starting export...`);

    const recipes = [];
    const errors = [];

    for (let i = 0; i < recipeList.length; i++) {
      const { id, slug } = recipeList[i];
      try {
        const resp = await fetch(
          `/api/recipes/${id}/?multiple=1&units=original`
        );
        if (!resp.ok) {
          throw new Error(`HTTP ${resp.status}`);
        }
        const data = await resp.json();
        const draft =
          typeof data.latest_draft === "string"
            ? JSON.parse(data.latest_draft)
            : data.latest_draft;

        if (!draft) {
          throw new Error("No latest_draft found");
        }

        const user =
          typeof data.user === "string" ? data.user : data.user?.username;

        recipes.push({
          id,
          url: `https://www.cinc.kitchen/recipes/${id}/${slug}`,
          title: draft.title,
          slug: draft.slug,
          description: draft.description,
          visibility: draft.visibility,
          commentsEnabled: draft.comments_enabled,
          scale: draft.scale,
          units: draft.units,
          author: user,
          notes: draft.notes,
          ingredientGroups: draft.ingredient_groups,
          steps: draft.steps,
          yields: draft.yields,
          tags: draft.tags,
          diets: draft.diets,
          equipment: draft.equipment,
          bannerImage: draft.banner_image
            ? `https://d3gili29uk62li.cloudfront.net/media/user-images/thumbs/1200_384/${draft.banner_image}.webp`
            : null,
          forks: data.forks,
          forkedFrom: data.forked_from,
          saveCount: data.save_count,
          ratingCount: data.rating_count,
          averageRating: data.average_rating,
        });

        console.log(`[${i + 1}/${recipeList.length}] ${draft.title}`);
      } catch (e) {
        errors.push({ id, slug, error: e.message });
        console.error(
          `[${i + 1}/${recipeList.length}] ERROR: ${slug} — ${e.message}`
        );
      }

      if (i % 10 === 9) {
        await new Promise((r) => setTimeout(r, 500));
      }
    }

    const output = errors.length > 0 ? { recipes, errors } : { recipes };
    const blob = new Blob([JSON.stringify(output, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cinc-recipes.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    console.log(`\nExport complete! ${recipes.length} recipes exported.`);
    if (errors.length > 0) {
      console.log(`  Errors: ${errors.length}`);
      console.table(errors);
    }
  } catch (e) {
    console.error("Export failed:", e.message);
  }
})();

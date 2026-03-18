import { Recipe } from '@/types/recipe';
import recipeChicken from '@/assets/recipe-chicken.jpg';
import recipePasta from '@/assets/recipe-pasta.jpg';
import recipeTart from '@/assets/recipe-tart.jpg';
import recipeSalad from '@/assets/recipe-salad.jpg';
import recipeShakshuka from '@/assets/recipe-shakshuka.jpg';
import recipeSalmon from '@/assets/recipe-salmon.jpg';

export const seedRecipes: Recipe[] = [
  {
    id: '1',
    title: 'Lemon Herb Roasted Chicken',
    description: 'A simple, classic roasted chicken with bright lemon and fresh herbs.',
    ingredients: ['1 whole chicken (about 4 lbs)', '2 lemons, halved', '4 cloves garlic, crushed', '2 tbsp olive oil', '1 tbsp fresh thyme', '1 tbsp fresh rosemary', 'Salt and black pepper'],
    steps: ['Preheat oven to 425°F (220°C).', 'Pat chicken dry. Season inside and out with salt and pepper.', 'Stuff cavity with lemon halves and garlic.', 'Rub skin with olive oil and scatter herbs over the top.', 'Roast for 1 hour 15 minutes until juices run clear.', 'Rest 10 minutes before carving.'],
    category: 'Main',
    image: recipeChicken,
    prepTime: 90,
    createdAt: Date.now() - 86400000 * 5,
  },
  {
    id: '2',
    title: 'Spaghetti Aglio e Olio',
    description: 'The essential Roman pasta. Garlic, chili, olive oil, nothing more.',
    ingredients: ['400g spaghetti', '6 cloves garlic, thinly sliced', '1/2 cup extra virgin olive oil', '1 tsp red pepper flakes', 'Fresh parsley, chopped', 'Parmesan to serve', 'Salt'],
    steps: ['Cook spaghetti in salted water until al dente. Reserve 1 cup pasta water.', 'Heat olive oil over medium-low. Add garlic and chili flakes, cook until golden.', 'Add drained pasta and a splash of pasta water.', 'Toss vigorously to emulsify. Add parsley.', 'Serve immediately with parmesan.'],
    category: 'Pasta',
    image: recipePasta,
    prepTime: 20,
    createdAt: Date.now() - 86400000 * 3,
  },
  {
    id: '3',
    title: 'Classic Lemon Tart',
    description: 'Sharp, sweet, buttery. A proper French tart au citron.',
    ingredients: ['1 blind-baked tart shell (9 inch)', '4 large eggs', '200g caster sugar', '150ml double cream', '3 lemons, juiced and zested', 'Pinch of salt'],
    steps: ['Preheat oven to 300°F (150°C).', 'Whisk eggs and sugar until combined. Do not over-beat.', 'Add cream, lemon juice, zest, and salt. Mix gently.', 'Pour into baked shell. Bake 35-40 minutes until just set with a wobble.', 'Cool completely before slicing.'],
    category: 'Dessert',
    image: recipeTart,
    prepTime: 60,
    createdAt: Date.now() - 86400000 * 1,
  },
  {
    id: '4',
    title: 'Greek Salad',
    description: 'Chunky, honest, no lettuce. The real thing.',
    ingredients: ['4 ripe tomatoes, cut into wedges', '1 cucumber, chunked', '1 red onion, thinly sliced', '200g feta cheese, block', 'Kalamata olives', 'Dried oregano', 'Extra virgin olive oil', 'Red wine vinegar'],
    steps: ['Arrange tomatoes, cucumber, and onion on a plate.', 'Place feta block on top.', 'Scatter olives and oregano.', 'Drizzle generously with olive oil and a splash of vinegar.', 'Serve with crusty bread.'],
    category: 'Salad',
    image: recipeSalad,
    prepTime: 10,
    createdAt: Date.now() - 86400000 * 2,
  },
  {
    id: '5',
    title: 'Shakshuka',
    description: 'Eggs poached in spiced tomato sauce. One pan, zero effort.',
    ingredients: ['1 can (400g) whole peeled tomatoes', '4 large eggs', '1 onion, diced', '1 red bell pepper, diced', '3 cloves garlic, minced', '1 tsp cumin', '1 tsp paprika', '1/2 tsp chili flakes', 'Olive oil', 'Fresh cilantro', 'Crusty bread for serving'],
    steps: ['Heat olive oil in a skillet. Sauté onion and pepper until soft.', 'Add garlic, cumin, paprika, chili. Cook 1 minute.', 'Pour in tomatoes, break up with spoon. Simmer 10 minutes.', 'Make 4 wells, crack an egg into each.', 'Cover and cook 5-7 minutes until whites are set.', 'Top with cilantro. Serve with bread.'],
    category: 'Breakfast',
    image: recipeShakshuka,
    prepTime: 25,
    createdAt: Date.now() - 86400000 * 4,
  },
  {
    id: '6',
    title: 'Miso Glazed Salmon',
    description: 'Caramelized, umami-rich, ready in minutes.',
    ingredients: ['4 salmon fillets', '3 tbsp white miso paste', '2 tbsp mirin', '1 tbsp soy sauce', '1 tbsp rice vinegar', '1 tsp sesame oil', 'Sesame seeds', 'Green onions'],
    steps: ['Mix miso, mirin, soy sauce, rice vinegar, and sesame oil.', 'Marinate salmon for at least 30 minutes (or overnight).', 'Preheat broiler. Line a baking sheet with foil.', 'Broil salmon 4-5 minutes until glaze caramelizes.', 'Garnish with sesame seeds and green onions.'],
    category: 'Main',
    image: recipeSalmon,
    prepTime: 45,
    createdAt: Date.now(),
  },
];

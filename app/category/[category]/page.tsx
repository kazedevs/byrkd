import { getPostsByCategory } from "@/app/lib/posts";
import { CATEGORIES } from "@/app/lib/constants";
import { getCategoryById } from "@/app/lib/categories";
import { notFound } from "next/navigation";
import PostsList from "@/app/components/posts-list";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { category } = await params;
  const categoryData = getCategoryById(category);

  return {
    title: categoryData
      ? `${categoryData.name} Articles | byrkd.`
      : "Category not found",
    description: categoryData
      ? `Articles categorized under ${categoryData.name}.`
      : "",
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const categoryData = getCategoryById(category);

  if (!categoryData) {
    return notFound();
  }

  const posts = await getPostsByCategory({ category });

  return (
    <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-[45rem] py-20 md:py-28 space-y-12">
      <header className="space-y-4 border-b border-zinc-100 dark:border-zinc-800 pb-8">
        <div className="text-xs font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
          Category
        </div>
        <h1 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          {categoryData.name}
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xl font-light">
          All articles published under the {categoryData.name} classification.
        </p>
      </header>

      <PostsList posts={posts} />
    </div>
  );
}

export async function generateStaticParams() {
  return CATEGORIES.map((category) => ({
    category: category.id,
  }));
}

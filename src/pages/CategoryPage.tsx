import { useParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Button } from "../components/ui/button";
import { Clock, Eye, User } from "lucide-react";

const CategoryPage = () => {
    const { category } = useParams();

    // Sample posts data for different categories
    const categoryPosts = {
        grammar: [
            {
                id: 1,
                title: "قواعد الأزمنة في الإنجليزية: دليل شامل",
                excerpt: "تعلم جميع الأزمنة في اللغة الإنجليزية مع أمثلة وتمارين عملية",
                author: "أحمد محمد",
                date: "2024-01-15",
                readTime: "8 دقائق",
                views: 1250,
                image: "📚",
                category: "القواعد"
            },
            {
                id: 2,
                title: "استخدام الأدوات في الإنجليزية: A, An, The",
                excerpt: "فهم متى وكيف نستخدم أدوات التعريف والتنكير في الجمل",
                author: "سارة أحمد",
                date: "2024-01-10",
                readTime: "6 دقائق",
                views: 980,
                image: "✏️",
                category: "القواعد"
            }
        ],
        vocabulary: [
            {
                id: 3,
                title: "1000 كلمة إنجليزية أساسية للمبتدئين",
                excerpt: "قائمة شاملة بأهم الكلمات التي يحتاجها كل متعلم مبتدئ",
                author: "فاطمة علي",
                date: "2024-01-12",
                readTime: "15 دقيقة",
                views: 2100,
                image: "📖",
                category: "المفردات"
            },
            {
                id: 4,
                title: "كلمات إنجليزية للحياة اليومية",
                excerpt: "المفردات الأكثر استخداماً في المحادثات اليومية",
                author: "عمر حسن",
                date: "2024-01-08",
                readTime: "10 دقائق",
                views: 1560,
                image: "🗣️",
                category: "المفردات"
            }
        ],
        pronunciation: [
            {
                id: 5,
                title: "أسرار النطق الصحيح للإنجليزية",
                excerpt: "تقنيات وطرق لتحسين النطق والوصول للطلاقة",
                author: "ليلى محمود",
                date: "2024-01-14",
                readTime: "12 دقيقة",
                views: 1800,
                image: "🎤",
                category: "النطق"
            }
        ],
        conversation: [
            {
                id: 6,
                title: "محادثات إنجليزية للمبتدئين",
                excerpt: "حوارات عملية لتطوير مهارات المحادثة",
                author: "خالد يوسف",
                date: "2024-01-11",
                readTime: "9 دقائق",
                views: 1420,
                image: "💬",
                category: "المحادثة"
            }
        ]
    };

    const categoryTitles = {
        grammar: "القواعد",
        vocabulary: "المفردات",
        pronunciation: "النطق",
        conversation: "المحادثة"
    };

    const posts = categoryPosts[category as keyof typeof categoryPosts] || [];
    const categoryTitle = categoryTitles[category as keyof typeof categoryTitles] || "المقالات";

    return (
        <div className="min-h-screen bg-background">
            <Header />

            {/* Hero Section */}
            <section className="bg-gradient-hero py-20">
                <div className="container block mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        مقالات {categoryTitle}
                    </h1>
                    <p className="text-xl text-white/90 max-w-2xl mx-auto">
                        اكتشف مجموعة شاملة من المقالات المتخصصة في {categoryTitle}
                    </p>
                </div>
            </section>

            {/* Posts Section */}
            <section className="py-16">
                <div className="container block mx-auto px-4">
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-foreground mb-4">
                            جميع مقالات {categoryTitle} ({posts.length})
                        </h2>
                    </div>

                    {posts.length > 0 ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {posts.map((post) => (
                                <article
                                    key={post.id}
                                    className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                                >
                                    <div className="p-6">
                                        <div className="text-4xl mb-4">{post.image}</div>
                                        <div className="inline-block bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm mb-3">
                                            {post.category}
                                        </div>
                                        <h3 className="text-xl font-semibold text-foreground mb-3 line-clamp-2">
                                            {post.title}
                                        </h3>
                                        <p className="text-muted-foreground mb-4 line-clamp-3">
                                            {post.excerpt}
                                        </p>

                                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                                            <div className="flex items-center gap-1">
                                                <User className="w-4 h-4" />
                                                <span>{post.author}</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Clock className="w-4 h-4" />
                                                <span>{post.readTime}</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Eye className="w-4 h-4" />
                                                <span>{post.views}</span>
                                            </div>
                                        </div>

                                        <Button className="w-full">
                                            قراءة المقال كاملاً
                                        </Button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16">
                            <div className="text-6xl mb-4">📚</div>
                            <h3 className="text-xl font-semibold text-foreground mb-2">
                                لا توجد مقالات في هذا القسم بعد
                            </h3>
                            <p className="text-muted-foreground">
                                نعمل على إضافة محتوى جديد قريباً
                            </p>
                        </div>
                    )}
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default CategoryPage;
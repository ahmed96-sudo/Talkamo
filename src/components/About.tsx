import { Tag, Calendar, User, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "../hooks/use-toast";
import { useEffect, useState } from "react";

interface Section {
    id: string;
    name: string;
    count: number;
    icon: string;
}

const About = () => {
    const { toast } = useToast();
    const [categories, setCategories] = useState<Section[]>([]);

    var categoriesHard = [
        { id:'grammar', name: "قواعد اللغة", count: 0, icon: "📝" },
        { id:'vocabulary', name: "المفردات", count: 0, icon: "📚" },
        { id:'conversation', name: "المحادثة", count: 0, icon: "💬" },
        { id:'speaking', name: "النطق", count: 0, icon: "🎵" },
        { id:'tips', name: "نصائح تعلم", count: 0, icon: "💡" },
        { id:'experiences', name: "تجارب شخصية", count: 0, icon: "⭐" }
    ];

    const fetchCategories = async () => {
        try {
            // Your fetch URL with the 'action' variable
            const response = await fetch('/backend/posts.php?action=get_categories');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            if (data.success) {
                /* const formattedPosts = data.posts.map((post: any) => ({
                    name: post.category,
                    count: post.post_count
                })); */
                const updatedCategories = categoriesHard.map(category => {
                    // Find the corresponding post in the fetched data
                    const fetchedCategory = data.posts.find((post: any) => post.category === category.id);

                    // If a match is found, update the count. Otherwise, keep the original count.
                    if (fetchedCategory) {
                        return { ...category, count: fetchedCategory.post_count };
                    }
                    return category;
                });

                setCategories(updatedCategories);
            } else {
                console.error('API Error:', data.message);
                if (data.message.includes("Query failed")) {
                    toast({
                        title: "حدثت مشكلة اثناء تحميل الفئات",
                        description: "حدثت مشكلة اثناء تحميل الفئات بسبب انه لا يوجد مقالات برجاء الانتظار لنشر مقالات جديدة."
                    });
                }
            }
        } catch (error) {
            console.error('Fetch Error:', error);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    return (
        <section id="categories" className="py-20 bg-muted/30">
            <div className="container block mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        تصفح حسب الفئة
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        اختر المواضيع التي تهمك واكتشف المحتوى المناسب لمستواك
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                    {categories.map((category) => (
                        <Link key={category.id} to={`/blog?type=${category.id}`} reloadDocument>
                            <div
                                className="group bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:border-primary/20 cursor-pointer"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <div className="text-3xl">{category.icon}</div>
                                    <span className="text-sm px-3 py-1 bg-primary/10 text-primary rounded-full">
                                        {category.count} مقال
                                    </span>
                                </div>
                                <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                                    {category.name}
                                </h3>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Blog Stats */}
                <div className="bg-card border border-border rounded-2xl p-8">
                    <h3 className="text-2xl font-semibold text-foreground mb-8 text-center">
                        إحصائيات المدونة
                    </h3>

                    <div className="grid md:grid-cols-4 gap-8 text-center">
                        <div className="flex flex-col items-center">
                            <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mb-4">
                                <Calendar className="w-8 h-8 text-white" />
                            </div>
                            <div className="text-2xl font-bold text-primary mb-2">3</div>
                            <div className="text-muted-foreground">سنوات من النشر</div>
                        </div>

                        <div className="flex flex-col items-center">
                            <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mb-4">
                                <User className="w-8 h-8 text-white" />
                            </div>
                            <div className="text-2xl font-bold text-primary mb-2">50K+</div>
                            <div className="text-muted-foreground">قارئ منتظم</div>
                        </div>

                        <div className="flex flex-col items-center">
                            <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mb-4">
                                <Tag className="w-8 h-8 text-white" />
                            </div>
                            <div className="text-2xl font-bold text-primary mb-2">150+</div>
                            <div className="text-muted-foreground">مقال منشور</div>
                        </div>

                        <div className="flex flex-col items-center">
                            <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mb-4">
                                <TrendingUp className="w-8 h-8 text-white" />
                            </div>
                            <div className="text-2xl font-bold text-primary mb-2">95%</div>
                            <div className="text-muted-foreground">تقييم إيجابي</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
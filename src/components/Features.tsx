import { Clock, Calendar, Eye, User } from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "../hooks/use-toast";
import { useEffect, useState } from "react";

interface Post {
    id: number;
    title: string;
    excerpt: string;
    category: string;
    creation_date: string;
    reading_time: number;
    views: number;
    author_name: string;
    image: string;
}

const Features = () => {
    const categories = [
        { id: "grammar", name: "قواعد"},
        { id: "vocabulary", name: "مفردات"},
        { id: "speaking", name: "النطق"},
        { id: "conversation", name: "محادثة"},
        { id: "tips", name: "نصائح"},
        { id: "experiences", name: "تجارب"}
    ];
    const { toast } = useToast();
    const [recentPosts, setRecentPosts] = useState<Post[]>([]);

    /* const blogPosts = [
        {
            // icon: FileText,
            title: "أفضل 20 كلمة إنجليزية تستخدم يومياً في العمل",
            excerpt: "تعلم المفردات الأساسية التي تحتاجها في بيئة العمل مع أمثلة عملية وطرق استخدامها بشكل صحيح",
            readTime: "8 دقائق",
            category: "مفردات",
            date: "15 ديسمبر 2024",
            views: "2,450",
            author: "أحمد محمد",
            image: "📊"
        },
        {
            // icon: MessageSquare,
            title: "كيف تبدأ محادثة باللغة الإنجليزية بثقة",
            excerpt: "دليل شامل لبدء المحادثات في المواقف المختلفة مع عبارات جاهزة وأمثلة صوتية",
            readTime: "12 دقيقة",
            category: "محادثة",
            date: "12 ديسمبر 2024",
            views: "3,120",
            author: "سارة أحمد",
            image: "💬"
        },
        {
            // icon: BookOpen,
            title: "قواعد الأزمنة في الإنجليزية - شرح مبسط ومفصل",
            excerpt: "فهم قواعد الأزمنة بطريقة سهلة مع جداول توضيحية وتمارين تفاعلية لضمان الفهم",
            readTime: "15 دقيقة",
            category: "قواعد",
            date: "10 ديسمبر 2024",
            views: "4,280",
            author: "محمد علي",
            image: "⏰"
        },
        {
            // icon: TrendingUp,
            title: "5 أخطاء شائعة يقع فيها العرب عند تعلم الإنجليزية",
            excerpt: "تعرف على الأخطاء الأكثر شيوعاً وكيفية تجنبها مع نصائح عملية من خبراء اللغة",
            readTime: "10 دقائق",
            category: "نصائح",
            date: "8 ديسمبر 2024",
            views: "5,670",
            author: "فاطمة حسن",
            image: "⚠️"
        },
        {
            // icon: Users,
            title: "قصة نجاح: من الصفر إلى الطلاقة في 6 أشهر",
            excerpt: "تجربة ملهمة لطالب سعودي وصل للطلاقة بطرق عملية يمكن لأي شخص تطبيقها",
            readTime: "7 دقائق",
            category: "تجارب",
            date: "5 ديسمبر 2024",
            views: "6,890",
            author: "عبدالله خالد",
            image: "🏆"
        },
        {
            // icon: Clock,
            title: "روتين يومي لتطوير اللغة الإنجليزية في 30 دقيقة",
            excerpt: "خطة عملية ومجربة لتحسين مهاراتك اللغوية يومياً بوقت قصير ونتائج مضمونة",
            readTime: "6 دقائق",
            category: "نصائح",
            date: "3 ديسمبر 2024",
            views: "3,450",
            author: "نورا سالم",
            image: "📅"
        }
    ]; */

    const fetchRecentPosts = async () => {
        try {
            // Your fetch URL with the 'action' variable
            const response = await fetch('/backend/posts.php?action=get_recent_posts');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            if (data.success) {
                const formattedPosts = data.posts.map((post: any) => ({
                    id: post.id,
                    title: post.title,
                    views: post.views,
                    excerpt: post.excerpt,
                    category: post.category_name_eng,
                    creation_date: post.creation_date,
                    reading_time: post.reading_time,
                    author_name: post.author_name,
                    image: post.image
                }));
                setRecentPosts(formattedPosts);
            } else {
                console.error('API Error:', data.message);
                if (data.message.includes("Query failed")) {
                    toast({
                        title: "حدثت مشكلة اثناء تحميل أحدث المقالات",
                        description: "حدثت مشكلة اثناء تحميل أحدث المقالات بسبب انه لا يوجد مقالات برجاء الانتظار لنشر مقالات جديدة."
                    });
                }
            }
        } catch (error) {
            console.error('Fetch Error:', error);
        }
    };

    useEffect(() => {
        fetchRecentPosts();
    }, []);

    return (
        <section id="articles" className="py-16 bg-background">
            <div className="container block mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                        أحدث المقالات التعليمية
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                        اكتشف مقالات شاملة ومفيدة لتطوير مهاراتك في اللغة الإنجليزية بطرق عملية ومجربة من خبراء اللغة
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {recentPosts.map((post) => (
                        <article
                            key={post.id}
                            className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:border-primary/30"
                        >
                            {/* Article Image/Icon */}
                            <div className="relative h-48 bg-gradient-subtle flex items-center justify-center">
                                <div className="text-6xl">{post.image}</div>
                                {
                                    categories.some(category => category.id === post.category) && (
                                        <span className="absolute top-4 right-4 text-xs px-3 py-1 bg-primary text-primary-foreground rounded-full font-medium">
                                            {categories.find(category => category.id === post.category)?.name}
                                        </span>
                                    )
                                }
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors leading-tight line-clamp-2">
                                    {post.title}
                                </h3>

                                <p className="text-muted-foreground leading-relaxed mb-4 line-clamp-3">
                                    {post.excerpt}
                                </p>

                                {/* Article Meta */}
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                                        <div className="flex items-center space-x-1">
                                            <User className="w-4 h-4" />
                                            <span>{post.author_name}</span>
                                        </div>
                                        <div className="flex items-center space-x-1">
                                            <Calendar className="w-4 h-4" />
                                            <span>{post.creation_date}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between text-sm">
                                        <div className="flex items-center space-x-1 text-muted-foreground">
                                            <Clock className="w-4 h-4" />
                                            <span>{post.reading_time}</span>
                                        </div>
                                        <div className="flex items-center space-x-1 text-muted-foreground">
                                            <Eye className="w-4 h-4" />
                                            <span>{post.views} مشاهدة</span>
                                        </div>
                                    </div>
                                    <Link to={`/blog/${post.id}`} reloadDocument>
                                        <button className="w-full mt-4 px-4 py-2 text-primary border border-primary/20 rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors font-medium">
                                            قراءة المقال كاملاً
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <Link to={'/blog'} reloadDocument>
                        <button className="px-8 py-4 bg-gradient-primary text-white rounded-xl hover:opacity-90 transition-all transform hover:scale-105 font-semibold shadow-lg">
                            عرض جميع المقالات
                        </button>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Features;
import { useToast } from "../hooks/use-toast";
import { Search, TrendingUp, Users, BookOpen, ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface Post {
    id: number;
    title: string;
    views: number;
}

const Hero = () => {
    const { toast } = useToast();
    const [mostViewedPosts, setMostViewedPosts] = useState<Post[]>([]);

    // const featuredPosts = [
    //     { title: "دليل شامل لتعلم الإنجليزية من الصفر", views: "12K" },
    //     { title: "أفضل طرق تحسين النطق الإنجليزي", views: "8.5K" },
    //     { title: "كيف تتقن المحادثة في 30 يوم", views: "15K" }
    // ];

    const fetchMostViewedPosts = async () => {
        try {
            // Your fetch URL with the 'action' variable
            const response = await fetch('/backend/posts.php?action=get_most_viewed_posts');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            if (data.success) {
                const formattedPosts = data.posts.map((post: any) => ({
                    id: post.id,
                    title: post.title,
                    views: post.views
                }));
                setMostViewedPosts(formattedPosts);
            } else {
                console.error('API Error:', data.message);
                if (data.message.includes("Query failed")) {
                    toast({
                        title: "حدثت مشكلة اثناء تحميل المقالات الاكثر مشاهدة",
                        description: "حدثت مشكلة اثناء تحميل المقالات الاكثر مشاهدة بسبب انه لا يوجد مقالات برجاء الانتظار لنشر مقالات جديدة."
                    });
                }
            }
        } catch (error) {
            console.error('Fetch Error:', error);
        }
    };

    useEffect(() => {
        fetchMostViewedPosts();
    }, []);

    return (
        <section id="home" className="relative py-20 bg-gradient-hero overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
            <div className="absolute top-20 left-10 w-20 h-20 bg-accent/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-40 right-20 w-32 h-32 bg-primary/20 rounded-full blur-3xl"></div>

            <div className="container block mx-auto px-4 relative z-10">
                <div className="max-w-6xl mx-auto">
                    {/* Main Hero Content */}
                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-8 leading-tight">
                            <span className="block">تعلم الإنجليزية</span>
                            <span className="bg-gradient-primary bg-clip-text text-transparent">بذكاء وفعالية</span>
                        </h1>

                        <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed">
                            منصة تعليمية شاملة تقدم محتوى عالي الجودة، دروس تفاعلية، ونصائح مجربة من خبراء اللغة لتطوير مهاراتك بسرعة وفعالية
                        </p>

                        {/* Enhanced Search Bar */}
                        <div className="relative max-w-2xl mx-auto mb-12">
                            <div className="relative">
                                <Search className="absolute right-6 top-1/2 transform -translate-y-1/2 text-muted-foreground w-6 h-6" />
                                <input
                                    type="text"
                                    dir="rtl"
                                    placeholder="ابحث عن المقالات، الدروس، والنصائح..."
                                    className="w-full pl-6 pr-16 py-6 bg-background border-2 border-border rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent shadow-lg text-lg"
                                />
                                <button className="absolute left-2 top-1/2 transform -translate-y-1/2 px-6 py-3 bg-gradient-primary text-white rounded-xl hover:opacity-90 transition-all font-medium">
                                    بحث
                                </button>
                            </div>
                        </div>

                        {/* Quick Access Buttons */}
                        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
                            <Link to={'/blog'} reloadDocument>
                                <button className="px-6 py-3 bg-gradient-primary text-white rounded-xl hover:opacity-90 transition-all transform hover:scale-105 shadow-lg font-semibold">
                                    ابدأ التعلم الآن
                                </button>
                            </Link>
                            <Link to={'/sections'} reloadDocument>
                                <button className="px-6 py-3 bg-background border-2 border-border text-foreground rounded-xl hover:bg-muted transition-colors font-medium hover:scale-105">
                                    تصفح الأقسام
                                </button>
                            </Link>
                        </div>
                    </div>

                    {/* Stats Section */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <BookOpen className="w-8 h-8 text-white" />
                            </div>
                            <div className="text-3xl font-bold text-primary mb-2">250+</div>
                            <div className="text-sm text-muted-foreground">مقال تعليمي</div>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <Users className="w-8 h-8 text-white" />
                            </div>
                            <div className="text-3xl font-bold text-primary mb-2">75K+</div>
                            <div className="text-sm text-muted-foreground">قارئ نشط</div>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <TrendingUp className="w-8 h-8 text-white" />
                            </div>
                            <div className="text-3xl font-bold text-primary mb-2">95%</div>
                            <div className="text-sm text-muted-foreground">معدل النجاح</div>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl">🏆</span>
                            </div>
                            <div className="text-3xl font-bold text-primary mb-2">4.9</div>
                            <div className="text-sm text-muted-foreground">تقييم المستخدمين</div>
                        </div>
                    </div>

                    {/* Featured Articles */}
                    <div className="bg-card border border-border rounded-3xl p-8">
                        <h3 className="text-2xl font-bold text-foreground mb-6 text-center">المقالات الأكثر قراءة</h3>
                        <div className="grid md:grid-cols-3 gap-6">
                            {mostViewedPosts.map((post) => (
                                <Link to={`/blog/${post.id}`} reloadDocument>
                                    <div key={post.id} className="group flex items-center justify-between p-4 bg-muted/50 rounded-xl hover:bg-muted transition-colors cursor-pointer">
                                        <div className="flex-1">
                                            <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
                                                {post.title}
                                            </h4>
                                            <span className="text-sm text-muted-foreground">{post.views} مشاهدة</span>
                                        </div>
                                        <ArrowLeft className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
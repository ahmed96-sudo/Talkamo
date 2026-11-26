import { useState, useEffect } from "react";
import { Search, Filter, Calendar, Eye, Clock, User, BookOpen, MessageSquare, TrendingUp, Users, FileText, Music } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useLocation, Link } from "react-router-dom";
import { useToast } from "../hooks/use-toast";

interface Post {
    id: number;
    title: string;
    excerpt: string;
    category: string;
    featured: boolean;
    creation_date: string;
    views: number;
    author: string;
    readTime: number;
    image: string;
}

const BlogPosts = () => {
    const { toast } = useToast();
    const [posts, setPosts] = useState<Post[]>([]);


    const location = useLocation();
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [searchTerm, setSearchTerm] = useState("");

    const categories = [
        { id: "all", name: "جميع المقالات", icon: BookOpen },
        { id: "grammar", name: "قواعد", icon: BookOpen },
        { id: "vocabulary", name: "مفردات", icon: FileText },
        { id: "speaking", name: "النطق", icon: Music },
        { id: "conversation", name: "محادثة", icon: MessageSquare },
        { id: "tips", name: "نصائح", icon: TrendingUp },
        { id: "experiences", name: "تجارب", icon: Users }
    ];

    /* const blogPosts = [
        {
            id:  1,
            title: "أفضل 20 كلمة إنجليزية تستخدم يومياً في العمل",
            excerpt: "تعلم المفردات الأساسية التي تحتاجها في بيئة العمل مع أمثلة عملية وطرق استخدامها بشكل صحيح",
            category: "vocabulary",
            categoryName: "مفردات",
            author: "أحمد محمد",
            date: "15 ديسمبر 2024",
            readTime: "8 دقائق",
            views: "2,450",
            image: "📊",
            featured: true
        },
        {
            id: 2,
            title: "كيف تبدأ محادثة باللغة الإنجليزية بثقة",
            excerpt: "دليل شامل لبدء المحادثات في المواقف المختلفة مع عبارات جاهزة وأمثلة صوتية",
            category: "conversation",
            categoryName: "محادثة",
            author: "سارة أحمد",
            date: "12 ديسمبر 2024",
            readTime: "12 دقيقة",
            views: "3,120",
            image: "💬",
            featured: true
        },
        {
            id: 3,
            title: "قواعد الأزمنة في الإنجليزية - شرح مبسط ومفصل",
            excerpt: "فهم قواعد الأزمنة بطريقة سهلة مع جداول توضيحية وتمارين تفاعلية لضمان الفهم",
            category: "grammar",
            categoryName: "قواعد",
            author: "محمد علي",
            date: "10 ديسمبر 2024",
            readTime: "15 دقيقة",
            views: "4,280",
            image: "⏰",
            featured: true
        },
        {
            id: 4,
            title: "5 أخطاء شائعة يقع فيها العرب عند تعلم الإنجليزية",
            excerpt: "تعرف على الأخطاء الأكثر شيوعاً وكيفية تجنبها مع نصائح عملية من خبراء اللغة",
            category: "tips",
            categoryName: "نصائح",
            author: "فاطمة حسن",
            date: "8 ديسمبر 2024",
            readTime: "10 دقائق",
            views: "5,670",
            image: "⚠️",
            featured: false
        },
        {
            id: 5,
            title: "قصة نجاح: من الصفر إلى الطلاقة في 6 أشهر",
            excerpt: "تجربة ملهمة لطالب سعودي وصل للطلاقة بطرق عملية يمكن لأي شخص تطبيقها",
            category: "experiences",
            categoryName: "تجارب",
            author: "عبدالله خالد",
            date: "5 ديسمبر 2024",
            readTime: "7 دقائق",
            views: "6,890",
            image: "🏆",
            featured: false
        },
        {
            id: 6,
            title: "روتين يومي لتطوير اللغة الإنجليزية في 30 دقيقة",
            excerpt: "خطة عملية ومجربة لتحسين مهاراتك اللغوية يومياً بوقت قصير ونتائج مضمونة",
            category: "tips",
            categoryName: "نصائح",
            author: "نورا سالم",
            date: "3 ديسمبر 2024",
            readTime: "6 دقائق",
            views: "3,450",
            image: "📅",
            featured: false
        }
    ]; */

    const fetchPosts = async () => {
        try {
            // Your fetch URL with the 'action' variable
            const response = await fetch('/backend/posts.php?action=get_published_posts');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            if (data.success) {
                const formattedPosts = data.posts.map((post: any) => ({
                    id: post.id,
                    title: post.title,
                    excerpt: post.excerpt,
                    category: post.category_name_eng,
                    featured: post.featured == 1,
                    readTime: post.reading_time,
                    creation_date: post.creation_date,
                    views: post.views,
                    author: post.author_name,
                    image: post.image
                }));
                setPosts(formattedPosts);
            } else {
                console.error('API Error:', data.message);
                if (data.message.includes("Query failed")) {
                    toast({
                        title: "حدثت مشكلة اثناء تحميل المقالات",
                        description: "حدثت مشكلة اثناء تحميل المقالات بسبب انه لا يوجد مقالات برجاء نشر مقالات جديدة."
                    });
                }
            }
        } catch (error) {
            console.error('Fetch Error:', error);
        }
    };

    useEffect(() => {
        fetchPosts();
        const queryParams = new URLSearchParams(location.search);
        if (queryParams.get('type')) {
            const paramValue = queryParams.get('type') || 'all';
            setSelectedCategory(paramValue);
        }
    }, []);

    const filteredPosts = posts.filter(post => {
        const matchesCategory = selectedCategory === "all" || post.category === selectedCategory;
        const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const featuredPosts = posts.filter(post => post.featured);

    return (
        <div className="min-h-screen bg-background">
            <Header />

            {/* Hero Section */}
            <section className="py-16 bg-gradient-hero">
                <div className="container block mx-auto px-4">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                            مقالات تعلم <span className="bg-gradient-primary bg-clip-text text-transparent">اللغة الإنجليزية</span>
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                            مجموعة شاملة من المقالات المتخصصة لتطوير مهاراتك في اللغة الإنجليزية
                        </p>
                    </div>

                    {/* Search and Filter */}
                    <div className="max-w-4xl mx-auto">
                        <div className="flex flex-col md:flex-row gap-4 mb-8">
                            <div className="flex-1 relative">
                                <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                                <Input
                                    type="text"
                                    placeholder="ابحث في المقالات..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-4 pr-12 py-3 text-lg"
                                />
                            </div>
                            <Button variant="outline" className="md:w-auto">
                                <Filter className="w-4 h-4 ml-2" />
                                فلترة
                            </Button>
                        </div>

                        {/* Category Filter */}
                        <div className="flex flex-wrap gap-3 justify-center">
                            {categories.map((category) => {
                                const IconComponent = category.icon;
                                return (
                                    <button
                                        key={category.id}
                                        onClick={() => setSelectedCategory(category.id)}
                                        className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${selectedCategory === category.id
                                                ? "bg-primary text-primary-foreground"
                                                : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                                            }`}
                                    >
                                        <IconComponent className="w-4 h-4" />
                                        <span>{category.name}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Posts */}
            {selectedCategory === "all" && (
                <section className="py-16 bg-background">
                    <div className="container block mx-auto px-4">
                        <h2 className="text-3xl font-bold text-foreground mb-8 text-center">المقالات المميزة</h2>
                        <div className="grid md:grid-cols-3 gap-6 mb-12">
                            {featuredPosts.map((post) => (
                                <article
                                    key={post.id}
                                    className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:border-primary/30 cursor-pointer"
                                >
                                    <div className="relative h-48 bg-gradient-subtle flex items-center justify-center">
                                        <div className="text-6xl">{post.image}</div>
                                        {
                                            categories.some(category => category.id === post.category) && (
                                                <span className="absolute top-4 right-4 text-xs px-3 py-1 bg-primary text-primary-foreground rounded-full font-medium">
                                                    {
                                                        categories.find(category => category.id === post.category)?.name
                                                    }
                                                </span>
                                            )
                                        }
                                        {/* <span className="absolute top-4 right-4 text-xs px-3 py-1 bg-primary text-primary-foreground rounded-full font-medium">
                                            {post.categoryName}
                                        </span> */}
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                                            {post.title}
                                        </h3>
                                        <p className="text-muted-foreground mb-4 line-clamp-3">
                                            {post.excerpt}
                                        </p>
                                        <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                                            <div className="flex items-center space-x-1">
                                                <User className="w-4 h-4" />
                                                <span>{post.author}</span>
                                            </div>
                                            <div className="flex items-center space-x-1">
                                                <Calendar className="w-4 h-4" />
                                                <span>{post.creation_date}</span>
                                            </div>
                                        </div>
                                        <Link to={`/blog/${post.id}`} reloadDocument>
                                            <Button className="w-full" variant="outline">
                                                قراءة المقال
                                            </Button>
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* All Posts */}
            <section className="py-16 bg-muted/30">
                <div className="container block mx-auto px-4">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-3xl font-bold text-foreground">
                            {selectedCategory === "all" ? "جميع المقالات" : categories.find(c => c.id === selectedCategory)?.name}
                        </h2>
                        <span className="text-muted-foreground">
                            {filteredPosts.length} مقال
                        </span>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredPosts.map((post) => (
                            <article
                                key={post.id}
                                className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:border-primary/30 cursor-pointer"
                            >
                                <div className="relative h-48 bg-gradient-subtle flex items-center justify-center">
                                    <div className="text-6xl">{post.image}</div>
                                    {
                                        categories.some(category => category.id === post.category) && (
                                            <span className="absolute top-4 right-4 text-xs px-3 py-1 bg-primary text-primary-foreground rounded-full font-medium">
                                                {
                                                    categories.find(category => category.id === post.category)?.name
                                                }
                                            </span>
                                        )
                                    }
                                    {/* <span className="absolute top-4 right-4 text-xs px-3 py-1 bg-primary text-primary-foreground rounded-full font-medium">
                                        {post.categoryName}
                                    </span> */}
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                                        {post.title}
                                    </h3>
                                    <p className="text-muted-foreground mb-4 line-clamp-3">
                                        {post.excerpt}
                                    </p>
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                                            <div className="flex items-center space-x-1">
                                                <User className="w-4 h-4" />
                                                <span>{post.author}</span>
                                            </div>
                                            <div className="flex items-center space-x-1">
                                                <Calendar className="w-4 h-4" />
                                                <span>{post.creation_date}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between text-sm">
                                            <div className="flex items-center space-x-1 text-muted-foreground">
                                                <Clock className="w-4 h-4" />
                                                <span>{post.readTime}</span>
                                            </div>
                                            <div className="flex items-center space-x-1 text-muted-foreground">
                                                <Eye className="w-4 h-4" />
                                                <span>{post.views}</span>
                                            </div>
                                        </div>
                                        <Link to={`/blog/${post.id}`} reloadDocument>
                                            <Button className="w-full mt-4" variant="outline">
                                                قراءة المقال
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>

                    {filteredPosts.length === 0 && (
                        <div className="text-center py-12">
                            <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                            <h3 className="text-xl font-semibold text-foreground mb-2">لم يتم العثور على مقالات</h3>
                            <p className="text-muted-foreground">جرب البحث بكلمات مختلفة أو تغيير الفئة</p>
                        </div>
                    )}
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default BlogPosts;
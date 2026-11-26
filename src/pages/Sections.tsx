import { BookOpen, MessageSquare, FileText, TrendingUp, Users, Headphones, ArrowRight } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Button } from "../components/ui/button";
import { Link } from "react-router-dom";
import { useToast } from "../hooks/use-toast";
import { useEffect, useState } from "react";

const Sections = () => {
    const { toast } = useToast();
    const [sections, setSections] = useState([
        {
            id: "grammar",
            title: "قواعد اللغة",
            description: "تعلم قواعد اللغة الإنجليزية بطريقة مبسطة ومفهومة مع أمثلة عملية وتمارين تفاعلية",
            icon: BookOpen,
            articleCount: 0,
            color: "from-blue-500 to-blue-600",
            emoji: "📚"
        },
        {
            id: "vocabulary",
            title: "المفردات",
            description: "اكتسب مفردات جديدة في مختلف المجالات مع طرق فعالة للحفظ والاستخدام",
            icon: FileText,
            articleCount: 0,
            color: "from-green-500 to-green-600",
            emoji: "📝"
        },
        {
            id: "conversation",
            title: "المحادثة",
            description: "طور مهارات المحادثة والتواصل الشفهي مع محاضرات وحوارات تطبيقية",
            icon: MessageSquare,
            articleCount: 0,
            color: "from-purple-500 to-purple-600",
            emoji: "💬"
        },
        {
            id: "speaking",
            title: "النطق",
            description: "أتقن النطق الصحيح للكلمات والجمل مع تسجيلات صوتية ونصائح من الخبراء",
            icon: Headphones,
            articleCount: 0,
            color: "from-orange-500 to-orange-600",
            emoji: "🎧"
        },
        {
            id: "tips",
            title: "نصائح وإرشادات",
            description: "نصائح مجربة من خبراء اللغة لتسريع عملية التعلم",
            icon: TrendingUp,
            articleCount: 0,
            color: "from-red-500 to-red-600",
            emoji: "💡"
        },
        {
            id: "experiences",
            title: "تجارب ناجحة",
            description: "قصص وتجارب ملهمة لأشخاص وصلوا للطلاقة",
            icon: Users,
            articleCount: 0,
            color: "from-teal-500 to-teal-600",
            emoji: "🏆"
        }
    ]);
    var mainSections = [
        {
            id: "grammar",
            title: "قواعد اللغة",
            description: "تعلم قواعد اللغة الإنجليزية بطريقة مبسطة ومفهومة مع أمثلة عملية وتمارين تفاعلية",
            icon: BookOpen,
            articleCount: 0,
            color: "from-blue-500 to-blue-600",
            emoji: "📚"
        },
        {
            id: "vocabulary",
            title: "المفردات",
            description: "اكتسب مفردات جديدة في مختلف المجالات مع طرق فعالة للحفظ والاستخدام",
            icon: FileText,
            articleCount: 0,
            color: "from-green-500 to-green-600",
            emoji: "📝"
        },
        {
            id: "conversation",
            title: "المحادثة",
            description: "طور مهارات المحادثة والتواصل الشفهي مع محاضرات وحوارات تطبيقية",
            icon: MessageSquare,
            articleCount: 0,
            color: "from-purple-500 to-purple-600",
            emoji: "💬"
        },
        {
            id: "speaking",
            title: "النطق",
            description: "أتقن النطق الصحيح للكلمات والجمل مع تسجيلات صوتية ونصائح من الخبراء",
            icon: Headphones,
            articleCount: 0,
            color: "from-orange-500 to-orange-600",
            emoji: "🎧"
        },
        {
            id: "tips",
            title: "نصائح وإرشادات",
            description: "نصائح مجربة من خبراء اللغة لتسريع عملية التعلم",
            icon: TrendingUp,
            articleCount: 0,
            color: "from-red-500 to-red-600",
            emoji: "💡"
        },
        {
            id: "experiences",
            title: "تجارب ناجحة",
            description: "قصص وتجارب ملهمة لأشخاص وصلوا للطلاقة",
            icon: Users,
            articleCount: 0,
            color: "from-teal-500 to-teal-600",
            emoji: "🏆"
        }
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
                mainSections.map((sec)=>{
                    data.posts.map((post: { category: string; post_count: number; })=>{
                        if(sec.id===post.category){
                            sec.articleCount = post.post_count;
                        }
                    })
                });
                setSections(mainSections);
            } else {
                console.error('API Error:', data.message);
                if (data.message.includes("Query failed")) {
                    toast({
                        title: "حدثت مشكلة اثناء تحميل المهارات",
                        description: "حدثت مشكلة اثناء تحميل المهارات بسبب انه لا يوجد مهارات برجاء الانتظار لنشر مهارات جديدة."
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
        <div className="min-h-screen bg-background">
            <Header />

            {/* Hero Section */}
            <section className="py-16 bg-gradient-hero">
                <div className="container block mx-auto px-4">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                            أقسام <span className="bg-gradient-primary bg-clip-text text-transparent">التعلم</span>
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                            اختر القسم الذي يناسب احتياجاتك وابدأ رحلة تعلم مخصصة لمستواك وأهدافك
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Sections */}
            <section className="py-16 bg-background">
                <div className="container block mx-auto px-4">
                    <h2 className="text-3xl font-bold text-foreground mb-12 text-center">المهارات الأساسية</h2>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {sections.map((section) => {
                            const IconComponent = section.icon;
                            return (
                                <div
                                    key={section.id}
                                    className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:border-primary/30"
                                >
                                    <div className={`h-48 bg-gradient-to-br ${section.color} flex items-center justify-center relative`}>
                                        <div className="text-8xl">{section.emoji}</div>
                                        <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-lg p-2">
                                            <IconComponent className="w-6 h-6 text-white" />
                                        </div>
                                    </div>

                                    <div className="p-6">
                                        <div className="flex items-center justify-between mb-3">
                                            <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                                                {section.title}
                                            </h3>
                                            <span className="text-sm px-3 py-1 bg-muted text-muted-foreground rounded-full">
                                                {section.articleCount} مقال
                                            </span>
                                        </div>

                                        <p className="text-muted-foreground leading-relaxed mb-6">
                                            {section.description}
                                        </p>

                                        <Link to={`/blog?type=${section.id}`} reloadDocument>
                                            <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                                <span>استكشف القسم</span>
                                                <ArrowRight className="w-4 h-4 ml-2" />
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Special Sections */}
            {/* <section className="py-16 bg-muted/30">
                <div className="container block mx-auto px-4">
                    <h2 className="text-3xl font-bold text-foreground mb-12 text-center">أقسام إضافية</h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        {specialSections.map((section, index) => {
                            const IconComponent = section.icon;
                            return (
                                <div
                                    key={index}
                                    className="group bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:border-primary/30 cursor-pointer"
                                >
                                    <div className="flex items-center space-x-4 mb-4">
                                        <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center">
                                            <IconComponent className="w-8 h-8 text-white" />
                                        </div>
                                        <div className="text-4xl">{section.emoji}</div>
                                    </div>

                                    <div className="flex items-center justify-between mb-3">
                                        <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                                            {section.title}
                                        </h3>
                                        <span className="text-sm px-3 py-1 bg-muted text-muted-foreground rounded-full">
                                            {section.articleCount} مقال
                                        </span>
                                    </div>

                                    <p className="text-muted-foreground mb-6">
                                        {section.description}
                                    </p>

                                    <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors">
                                        <span>تصفح المحتوى</span>
                                        <ArrowRight className="w-4 h-4 ml-2" />
                                    </Button>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section> */}

            {/* CTA Section */}
            <section className="py-16 bg-gradient-primary">
                <div className="container block mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        لا تجد ما تبحث عنه؟
                    </h2>
                    <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                        اقترح موضوعاً جديداً أو اطلب مقالاً في مجال معين وسنعمل على توفيره لك
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to={'/contact'} reloadDocument>
                            <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
                                اقتراح موضوع جديد
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Sections;
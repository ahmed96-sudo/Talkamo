import { Target, BookOpen, Heart, Globe, Lightbulb } from "lucide-react";
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Button } from "../components/ui/button";
import { Link } from "react-router-dom";

const AboutPage = () => {
    const teamMembers = [
        {
            name: "د. أحمد محمد",
            role: "مؤسس ومدير المحتوى",
            description: "دكتوراه في اللغة الإنجليزية، 15 سنة خبرة في التدريس",
            image: "👨‍🏫",
            expertise: "قواعد اللغة والأدب"
        },
        {
            name: "سارة أحمد",
            role: "مدربة المحادثة",
            description: "مدربة معتمدة IELTS، متخصصة في تطوير مهارات التواصل",
            image: "👩‍💼",
            expertise: "المحادثة والنطق"
        },
        {
            name: "محمد علي",
            role: "خبير تقنيات التعلم",
            description: "ماجستير في تقنيات التعليم، مطور مناهج تفاعلية",
            image: "👨‍💻",
            expertise: "التعلم التفاعلي"
        }
    ];

    const values = [
        {
            icon: Heart,
            title: "الشغف بالتعليم",
            description: "نؤمن أن التعليم الجيد يغير الحياة ويفتح الآفاق"
        },
        {
            icon: Target,
            title: "التركيز على النتائج",
            description: "نسعى لتحقيق نتائج ملموسة وتطوير مهارات حقيقية"
        },
        {
            icon: Globe,
            title: "الوصول للعالمية",
            description: "نساعدك في التواصل مع العالم بثقة واحترافية"
        },
        {
            icon: Lightbulb,
            title: "الابتكار في التعلم",
            description: "نستخدم أحدث الطرق والتقنيات لجعل التعلم ممتعاً وفعالاً"
        }
    ];

    const achievements = [
        { number: "25K+", label: "طالب تخرج بنجاح" },
        { number: "5", label: "سنوات من الخبرة" },
        { number: "250+", label: "مقال تعليمي" },
        { number: "98%", label: "معدل رضا الطلاب" }
    ];

    const milestones = [
        {
            year: "2019",
            title: "انطلاق المشروع",
            description: "بدأنا بفكرة بسيطة: جعل تعلم الإنجليزية أسهل للعرب"
        },
        {
            year: "2020",
            title: "أول 1000 مشترك",
            description: "وصلنا لأول ألف مشترك وحققنا أولى نجاحاتنا"
        },
        {
            year: "2021",
            title: "إطلاق المحتوى التفاعلي",
            description: "أضفنا التمارين التفاعلية والفيديوهات التعليمية"
        },
        {
            year: "2022",
            title: "شراكات مؤسسية",
            description: "تعاونا مع مؤسسات تعليمية كبرى لتطوير المناهج"
        },
        {
            year: "2023",
            title: "25 ألف طالب",
            description: "وصلنا لربع مليون متعلم حول العالم العربي"
        },
        {
            year: "2024",
            title: "مستقبل التعلم",
            description: "نواصل الابتكار لنكون منصة التعلم الأولى عربياً"
        }
    ];

    return (
        <div className="min-h-screen bg-background">
            <Header />

            {/* Hero Section */}
            <section className="py-20 bg-gradient-hero">
                <div className="container block mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
                            من <span className="bg-gradient-primary bg-clip-text text-transparent">نحن</span>
                        </h1>
                        <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
                            نحن فريق من المتخصصين في تعليم اللغة الإنجليزية، مكرسون لمساعدة المتحدثين بالعربية
                            في إتقان اللغة الإنجليزية بطرق عملية وفعالة
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link to={'/contact'} reloadDocument>
                                <Button size="lg" className="bg-gradient-primary hover:opacity-90">
                                    تواصل معنا
                                </Button>
                            </Link>
                            <Link to={'/#subscribe'} reloadDocument>
                                <Button size="lg" variant="outline">
                                    اشترك في النشرة
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-16 bg-background">
                <div className="container block mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                                رؤيتنا ورسالتنا
                            </h2>
                            <div className="space-y-6">
                                <div className="bg-card border border-border rounded-2xl p-6">
                                    <div className="flex items-center space-x-3 mb-4">
                                        <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center">
                                            <Target className="w-6 h-6 text-white" />
                                        </div>
                                        <h3 className="text-xl font-bold text-foreground">رؤيتنا</h3>
                                    </div>
                                    <p className="text-muted-foreground leading-relaxed">
                                        أن نكون المنصة الأولى والأكثر ثقة لتعليم اللغة الإنجليزية في العالم العربي،
                                        ونساهم في تمكين ملايين العرب من التواصل مع العالم بثقة واحترافية.
                                    </p>
                                </div>
                                <div className="bg-card border border-border rounded-2xl p-6">
                                    <div className="flex items-center space-x-3 mb-4">
                                        <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center">
                                            <BookOpen className="w-6 h-6 text-white" />
                                        </div>
                                        <h3 className="text-xl font-bold text-foreground">رسالتنا</h3>
                                    </div>
                                    <p className="text-muted-foreground leading-relaxed">
                                        تقديم محتوى تعليمي عالي الجودة ومبسط باللغة العربية، مع استخدام أحدث الطرق
                                        والتقنيات التعليمية لجعل تعلم الإنجليزية ممتعاً وفعالاً للجميع.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="text-center">
                            <div className="bg-gradient-subtle rounded-3xl p-8">
                                <div className="text-8xl mb-6">🎯</div>
                                <h3 className="text-2xl font-bold text-foreground mb-4">هدفنا</h3>
                                <p className="text-lg text-muted-foreground leading-relaxed">
                                    مساعدة مليون عربي في تعلم الإنجليزية بحلول 2030
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-16 bg-muted/30">
                <div className="container block mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                            قيمنا الأساسية
                        </h2>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                            نؤمن بمجموعة من القيم الأساسية التي توجه عملنا وتساعدنا في تحقيق أهدافنا
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => {
                            const IconComponent = value.icon;
                            return (
                                <div
                                    key={index}
                                    className="bg-card border border-border rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300 hover:border-primary/30"
                                >
                                    <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                                        <IconComponent className="w-8 h-8 text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold text-foreground mb-3">
                                        {value.title}
                                    </h3>
                                    <p className="text-muted-foreground">
                                        {value.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="py-16 bg-background">
                <div className="container block mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                            فريق العمل
                        </h2>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                            تعرف على الخبراء الذين يقفون وراء المحتوى التعليمي عالي الجودة
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {teamMembers.map((member, index) => (
                            <div
                                key={index}
                                className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:border-primary/30"
                            >
                                <div className="bg-gradient-subtle h-48 flex items-center justify-center">
                                    <div className="text-8xl">{member.image}</div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-foreground mb-2">
                                        {member.name}
                                    </h3>
                                    <p className="text-primary font-medium mb-3">
                                        {member.role}
                                    </p>
                                    <p className="text-muted-foreground mb-4">
                                        {member.description}
                                    </p>
                                    <div className="inline-block px-3 py-1 bg-muted rounded-full text-sm text-muted-foreground">
                                        {member.expertise}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Achievements */}
            <section className="py-16 bg-gradient-primary">
                <div className="container block mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                            إنجازاتنا بالأرقام
                        </h2>
                        <p className="text-xl text-white/90 max-w-3xl mx-auto">
                            نفخر بما حققناه معاً وننظر للأمام لتحقيق المزيد
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {achievements.map((achievement, index) => (
                            <div key={index} className="text-center">
                                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                                    {achievement.number}
                                </div>
                                <div className="text-white/90">
                                    {achievement.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="py-16 bg-background">
                <div className="container block mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                            رحلتنا عبر السنين
                        </h2>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                            من فكرة بسيطة إلى منصة تعليمية رائدة
                        </p>
                    </div>

                    <div className="max-w-4xl mx-auto">
                        <div className="space-y-8">
                            {milestones.map((milestone, index) => (
                                <div
                                    key={index}
                                    className={`flex flex-col md:flex-row items-center gap-6 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                                        }`}
                                >
                                    <div className="w-full md:w-1/2">
                                        <div className="bg-card border border-border rounded-2xl p-6">
                                            <div className="flex items-center space-x-3 mb-4">
                                                <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center">
                                                    <span className="text-white font-bold">{milestone.year}</span>
                                                </div>
                                                <h3 className="text-xl font-bold text-foreground">
                                                    {milestone.title}
                                                </h3>
                                            </div>
                                            <p className="text-muted-foreground">
                                                {milestone.description}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="w-full md:w-1/2 text-center">
                                        <div className="text-6xl">
                                            {index === 0 && "🚀"}
                                            {index === 1 && "🎉"}
                                            {index === 2 && "💻"}
                                            {index === 3 && "🤝"}
                                            {index === 4 && "🏆"}
                                            {index === 5 && "🌟"}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 bg-muted/30">
                <div className="container block mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                        انضم إلى رحلتنا
                    </h2>
                    <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                        كن جزءاً من قصة نجاحنا وابدأ رحلة تعلم اللغة الإنجليزية معنا اليوم
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to={"/blog"} reloadDocument>
                            <Button size="lg" className="bg-gradient-primary hover:opacity-90">
                                ابدأ التعلم الآن
                            </Button>
                        </Link>
                        <Link to={"/contact"} reloadDocument>
                            <Button size="lg" variant="outline">
                                تواصل معنا
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default AboutPage;
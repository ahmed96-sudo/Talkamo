import { useState, useEffect } from "react";
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, HelpCircle, BookOpen } from "lucide-react";
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { useToast } from "../hooks/use-toast";
import { Link, useLocation } from "react-router-dom";

const ContactPage = () => {
    const location = useLocation();
    useEffect(() => {
        const hash = location.hash;
        if (hash) {
            // Find the element with that ID
            const element = document.getElementById(hash.substring(1));

            // If the element exists, scroll to it
            if (element) {
                // Use setTimeout to give the page time to render
                setTimeout(() => {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 100);
            }
        }
    }, [location]);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.message) {
            toast({
                title: "خطأ",
                description: "يرجى ملء جميع الحقول المطلوبة",
                variant: "destructive"
            });
            return;
        }

        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            toast({
                title: "تم إرسال الرسالة بنجاح!",
                description: "سنتواصل معك خلال 24 ساعة",
            });
            setFormData({ name: "", email: "", subject: "", message: "" });
        }, 2000);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const contactInfo = [
        {
            icon: Mail,
            title: "البريد الإلكتروني",
            content: "info@talkamo.com",
            description: "راسلنا في أي وقت",
            Link: "mailto:info@talkamo.com"
        },
        {
            icon: Phone,
            title: "الهاتف",
            content: "+201234567891",
            description: "خدمة العملاء متاحة",
            Link: "tel:+18005551212"
        },
        {
            icon: MapPin,
            title: "الموقع",
            content: "القاهرة, جمهورية مصر العربية",
            description: "مقرنا الرئيسي"
        },
        {
            icon: Clock,
            title: "ساعات العمل",
            content: "الأحد - الخميس: 9 ص - 6 م",
            description: "توقيت القاهرة"
        }
    ];

    const supportOptions = [
        {
            title: "الدعم الفني",
            description: "مساعدة في استخدام الموقع والوصول للمحتوى",
            icon: "🔧",
            action: "تواصل مع الدعم الفني",
            Link: "tel:+18005551212"
        },
        {
            title: "استشارة تعليمية",
            description: "احصل على نصائح مخصصة لرحلة التعلم",
            icon: "🎓",
            action: "احجز استشارة",
            Link: '/'+'#subscribe'
        },
        {
            title: "اقتراحات المحتوى",
            description: "اقترح مواضيع جديدة أو طلب محتوى معين",
            icon: "💡",
            action: "شارك اقتراحك وارسل لنا رسالة"
        }
    ];

    const faqItems = [
        {
            icon: BookOpen,
            question: "كيف يمكنني البدء في التعلم؟",
            answer: "يمكنك البدء فوراً بتصفح مقالاتنا المجانية أو الاشتراك في النشرة البريدية للحصول على محتوى حصري."
        },
        {
            icon: MessageSquare,
            question: "هل تقدمون دروساً فردية؟",
            answer: "نعم، نقدم جلسات تدريب فردية عبر الإنترنت. تواصل معنا لمعرفة التفاصيل والأسعار."
        },
        {
            icon: HelpCircle,
            question: "كم من الوقت أحتاج لتعلم الإنجليزية؟",
            answer: "يعتمد على مستواك الحالي وهدفك. مع الممارسة المنتظمة، يمكن تحقيق تحسن ملحوظ في 3-6 أشهر."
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
                            <span className="bg-gradient-primary bg-clip-text text-transparent">تواصل</span> معنا
                        </h1>
                        <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                            نحن هنا لمساعدتك في رحلة تعلم اللغة الإنجليزية. لا تتردد في التواصل معنا لأي استفسار أو طلب مساعدة
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Info */}
            <section className="py-16 bg-background">
                <div className="container block mx-auto px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                        {contactInfo.map((info, index) => {
                            const IconComponent = info.icon;
                            return (
                                <Link to={info.Link ? `${info.Link}` : '#'} reloadDocument>
                                    <div
                                        key={index}
                                        className="bg-card border border-border rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300 hover:border-primary/30"
                                    >
                                        <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                                            <IconComponent className="w-8 h-8 text-white" />
                                        </div>
                                        <h3 className="text-xl font-bold text-foreground mb-2">
                                            {info.title}
                                        </h3>
                                        <p className="text-primary font-medium mb-2">
                                            {info.content}
                                        </p>
                                        <p className="text-muted-foreground text-sm">
                                            {info.description}
                                        </p>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Contact Form & Support */}
            <section id="contactformpage" className="py-16 bg-muted/30">
                <div className="container block mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div>
                            <h2 className="text-3xl font-bold text-foreground mb-6">
                                أرسل لنا رسالة
                            </h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-foreground mb-2">
                                            الاسم الكامل *
                                        </label>
                                        <Input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            placeholder="اسمك الكامل"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-foreground mb-2">
                                            البريد الإلكتروني *
                                        </label>
                                        <Input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            placeholder="بريدك الإلكتروني"
                                            required
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-foreground mb-2">
                                        الموضوع
                                    </label>
                                    <Input
                                        type="text"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleInputChange}
                                        placeholder="موضوع الرسالة"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-foreground mb-2">
                                        الرسالة *
                                    </label>
                                    <Textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleInputChange}
                                        placeholder="اكتب رسالتك هنا..."
                                        rows={6}
                                        required
                                    />
                                </div>
                                <Button type="submit" className="w-full" disabled={isLoading}>
                                    {isLoading ? (
                                        "جاري الإرسال..."
                                    ) : (
                                        <>
                                            <Send className="w-4 h-4 ml-2" />
                                            إرسال الرسالة
                                        </>
                                    )}
                                </Button>
                            </form>
                        </div>

                        {/* Support Options */}
                        <div>
                            <h2 className="text-3xl font-bold text-foreground mb-6">
                                كيف يمكننا مساعدتك؟
                            </h2>
                            <div className="space-y-6">
                                {supportOptions.map((option, index) => (
                                    <div
                                        key={index}
                                        className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:border-primary/30"
                                    >
                                        <div className="flex items-start space-x-4">
                                            <div className="text-4xl">{option.icon}</div>
                                            <div className="flex-1">
                                                <h3 className="text-xl font-bold text-foreground mb-2">
                                                    {option.title}
                                                </h3>
                                                <p className="text-muted-foreground mb-4">
                                                    {option.description}
                                                </p>
                                                <Link to={option.Link? `${option.Link}`:'#'} reloadDocument>
                                                    <Button variant="outline" size="sm">
                                                        {option.action}
                                                    </Button>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-16 bg-background">
                <div className="container block mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                            الأسئلة الشائعة
                        </h2>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                            إجابات على أكثر الأسئلة شيوعاً من طلابنا
                        </p>
                    </div>

                    <div className="max-w-4xl mx-auto space-y-6">
                        {faqItems.map((item, index) => {
                            const IconComponent = item.icon;
                            return (
                                <div
                                    key={index}
                                    className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
                                >
                                    <div className="flex items-start space-x-4">
                                        <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                                            <IconComponent className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-foreground mb-3">
                                                {item.question}
                                            </h3>
                                            <p className="text-muted-foreground leading-relaxed">
                                                {item.answer}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="text-center mt-12">
                        <p className="text-lg text-muted-foreground mb-6">
                            لم تجد إجابة لسؤالك؟
                        </p>
                        <Link to={'#contactformpage'}>
                            <Button className="bg-gradient-primary hover:opacity-90">
                                تواصل معنا مباشرة
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Social Media */}
            <section className="py-16 bg-gradient-primary">
                <div className="container block mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        تابعنا على وسائل التواصل
                    </h2>
                    <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                        كن جزءاً من مجتمعنا واحصل على نصائح يومية ومحتوى حصري
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        {[
                            { name: "فيسبوك", emoji: "📘" },
                            { name: "تويتر", emoji: "🐦" },
                            { name: "يوتيوب", emoji: "📺" },
                            { name: "إنستغرام", emoji: "📷" },
                            { name: "لينكد إن", emoji: "💼" }
                        ].map((platform, index) => (
                            <Button
                                key={index}
                                variant="secondary"
                                size="lg"
                                className="bg-white/10 text-white border-white/20 hover:bg-white hover:text-primary"
                            >
                                <span className="ml-2">{platform.emoji}</span>
                                {platform.name}
                            </Button>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default ContactPage;
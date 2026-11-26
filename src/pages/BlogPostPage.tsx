import DOMPurify from "dompurify";
import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Button } from "../components/ui/button";
import { Clock, Eye, User, Share2, ArrowLeft } from "lucide-react";
import { useToast } from "../hooks/use-toast";

interface RelatedPost {
    id: number;
    title: string;
    excerpt: string;
    readTime: number;
    category: string;
}

const BlogPostPage = () => {
    const { toast } = useToast();
    const [post, setPost] = useState({
        "id": 0,
        "title": "",
        "excerpt": "",
        "category": 0,
        "content": "",
        "author_name": "",
        "creation_date": "",
        "readTime": 0,
        "views": 0,
        "category_name_eng": "",
        "category_name_arabic": ""
    });
    const [relatedposts, setRelatedposts] = useState<RelatedPost[]>([]);
    const { id } = useParams();
    const navigate = useNavigate();

    const updateView = async () => {
        try {
            const response = await fetch(`/backend/posts.php?action=increment_views&id=${id}`, {
            method: 'GET', // Or you could use 'POST'
            credentials: 'include'
            });

            if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            if (data.success) {
            console.log('View count successfully incremented.');
            } else {
            console.error('Failed to increment view count:', data.message);
            }
        } catch (error) {
            console.error('Error incrementing view count:', error);
        }
    }

    const fetchPosts = async () => {
        try {
            // Your fetch URL with the 'action' variable
            const response = await fetch(`/backend/posts.php?action=get_all_post&id=${id}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            if (data.success) {
                if (data.post.status == 'draft' || data.post.status == 'scheduled') {
                    CheckAuth();
                } else {
                    updateView();
                    setPost(data.post);
                }
            } else {
                console.error('API Error:', data.message);
                if (data.message.includes("Post not found or not published") || data.message.includes("Please Provide the correct ID of the Post")) {
                    toast({
                        title: "حدثت مشكلة اثناء تحميل المقال",
                        description: "حدثت مشكلة اثناء تحميل المقال يرجي التأكد من الرابط الصحيح والمحاولة مرة اخري."
                    });
                } else if (data.message.includes("Query failed")) {
                    toast({
                        title: "حدثت مشكلة اثناء تحميل المقال",
                        description: "حدثت مشكلة اثناء تحميل المقال برجاء المحاولة مرة اخري لاحقا."
                    });
                }
            }
        } catch (error) {
            console.error('Fetch Error:', error);
        }
    };

    const fetchRelatedPosts = async () => {
        try {
            // Your fetch URL with the 'action' variable
            const response = await fetch(`/backend/posts.php?action=get_related_posts&id=${id}&category_id=${post.category}&title=${post.title}&excerpt=${post.excerpt}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            if (data.success) {
                const formattedPosts = data.related_post.map((post: any) => ({
                    id: post.id,
                    title: post.title,
                    excerpt: post.excerpt,
                    readTime: post.reading_time,
                    category: post.category_name_arabic,
                    creation_date: post.creation_date,
                }));
                setRelatedposts(formattedPosts);
            } else {
                console.error('API Error:', data.message);
                if (data.message.includes("Query failed")) {
                    toast({
                        title: "حدثت مشكلة اثناء تحميل المقالات الذات صلة",
                        description: "حدثت مشكلة اثناء تحميل المقالات الذات صلة برجاء المحاولة مرة اخري لاحقا."
                    });
                } else if (data.message.includes("No Related Posts found")) {
                    toast({
                        title: "حدثت مشكلة اثناء تحميل المقالات الذات صلة",
                        description: "حدثت مشكلة اثناء تحميل المقالات الذات صلة برجاء المحاولة مرة اخري لاحقا."
                    });
                }
            }
        } catch (error) {
            console.error('Fetch Error:', error);
        }
    };

    const fetchDraftPost = async () => {
        try {
            // Your fetch URL with the 'action' variable
            const response = await fetch(`/backend/posts.php?action=get_all_post&id=${id}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            if (data.success) {
                setPost(data.post);
            } else {
                console.error('API Error:', data.message);
                if (data.message.includes("Query failed")) {
                    toast({
                        title: "حدثت مشكلة اثناء تحميل المقال",
                        description: "حدثت مشكلة اثناء تحميل المقال برجاء المحاولة مرة اخري لاحقا."
                    });
                } else if (data.message.includes("Post not found or not published") || data.message.includes("Please Provide the correct ID of the Post")) {
                    toast({
                        title: "حدثت مشكلة اثناء تحميل المقال",
                        description: "حدثت مشكلة اثناء تحميل المقال يرجي التأكد من الرابط الصحيح والمحاولة مرة اخري."
                    });
                }
            }
        } catch (error) {
            console.error('Fetch Error:', error);
        }
    };

    const CheckAuth = async () => {
        try {
            const response = await fetch('/backend/posts.php?action=check_session', {credentials: 'include'});
            const data = await response.json();
            if (data.success) {
                fetchDraftPost();
                fetchRelatedPosts();
            } else {
                toast({
                    title: "حدثت مشكلة اثناء تحميل المقال",
                    description: "حدثت مشكلة اثناء تحميل المقال بسبب انه مقال غير منشور برجاء تحديث الصفحة لاحقا."
                });
                setTimeout(() => {
                    window.location.href = '/blog';
                }, 2000);
            }
        } catch (error) {
            console.error("Login error:", error);
            toast({ title: "Network Error", description: "Could not connect to the server." });
        }
    }

    useEffect(() => {
        if (Number(id)) {
            fetchPosts();
            fetchRelatedPosts();
        } else {
            window.location.href = '/blog';
        }
    }, []);

    // Sample article data
    /* const article = {
        id: parseInt(id || "1"),
        title: "قواعد الأزمنة في الإنجليزية: دليل شامل للمبتدئين",
        excerpt: "تعلم جميع الأزمنة في اللغة الإنجليزية مع أمثلة وتمارين عملية",
        content: `
        <h2>مقدمة عن الأزمنة في الإنجليزية</h2>
        <p>تعتبر الأزمنة (Tenses) من أهم القواعد في اللغة الإنجليزية التي يجب على كل متعلم إتقانها. في هذا المقال، سنتعرف على جميع الأزمنة الأساسية مع أمثلة عملية.</p>

        <h3>الزمن المضارع البسيط (Present Simple)</h3>
        <p>يُستخدم للتعبير عن الحقائق والعادات اليومية:</p>
        <ul>
            <li>I <strong>study</strong> English every day. (أدرس الإنجليزية كل يوم)</li>
            <li>She <strong>works</strong> in a hospital. (هي تعمل في مستشفى)</li>
        </ul>

        <h3>الزمن المضارع المستمر (Present Continuous)</h3>
        <p>يُستخدم للتعبير عن أحداث تحدث الآن:</p>
        <ul>
            <li>I <strong>am studying</strong> now. (أنا أدرس الآن)</li>
            <li>They <strong>are playing</strong> football. (هم يلعبون كرة القدم)</li>
        </ul>

        <h3>الزمن الماضي البسيط (Past Simple)</h3>
        <p>يُستخدم للتعبير عن أحداث انتهت في الماضي:</p>
        <ul>
            <li>I <strong>studied</strong> yesterday. (درست بالأمس)</li>
            <li>She <strong>went</strong> to school. (ذهبت إلى المدرسة)</li>
        </ul>

        <h2>نصائح هامة</h2>
        <p>لإتقان الأزمنة بشكل فعال، ننصح بما يلي:</p>
        <ol>
            <li>التدرب اليومي على كتابة جمل بأزمنة مختلفة</li>
            <li>قراءة النصوص وتحديد الأزمنة المستخدمة</li>
            <li>الاستعانة بالقواميس لمعرفة التصاريف الصحيحة</li>
        </ol>

        <h2>خلاصة</h2>
        <p>إتقان الأزمنة يحتاج إلى ممارسة مستمرة، لكن مع الصبر والتدريب ستتمكن من استخدامها بطلاقة.</p>
    `,
        author: "طه",
        date: "2024-01-15",
        readTime: "8 دقائق",
        views: 1250,
        category: "القواعد"
        // tags: ["قواعد", "أزمنة", "مبتدئين", "نحو"]
    }; */

    /* const relatedArticles = [
        {
            id: 2,
            title: "استخدام الأدوات في الإنجليزية",
            excerpt: "فهم متى وكيف نستخدم أدوات التعريف والتنكير",
            readTime: "6 دقائق",
            category: "القواعد"
        },
        {
            id: 3,
            title: "الأفعال الشاذة في الإنجليزية",
            excerpt: "قائمة شاملة بأهم الأفعال الشاذة وتصاريفها",
            readTime: "10 دقائق",
            category: "القواعد"
        }
    ]; */

    return (
        <div className="min-h-screen bg-background">
            <Header />

            {/* Article Header */}
            <section className="bg-gradient-subtle py-12">
                <div className="container block mx-auto px-4">
                    <Button
                        variant="ghost"
                        onClick={() => navigate(-1)}
                        className="mb-6"
                    >
                        <ArrowLeft className="w-4 h-4 ml-2" />
                        العودة
                    </Button>

                    <div className="max-w-4xl mx-auto">
                        <div className="inline-block bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm mb-4">
                            {post.category_name_arabic}
                        </div>

                        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                            {post.title}
                        </h1>

                        <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-6">
                            <div className="flex items-center gap-2">
                                <User className="w-4 h-4" />
                                <span>{post.author_name}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4" />
                                <span>{post.readTime}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Eye className="w-4 h-4" />
                                <span>{post.views} مشاهدة</span>
                            </div>
                            <div>
                                {post.creation_date}
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <Button variant="outline" size="sm">
                                <Share2 className="w-4 h-4 ml-2" />
                                مشاركة
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Article Content */}
            <section className="py-12">
                <div className="container block mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="bg-card border border-border rounded-lg p-8">
                            <div
                                className="prose prose-lg max-w-none text-foreground"
                                dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(post.content) }}
                                style={{
                                    lineHeight: '1.8',
                                    fontSize: '18px'
                                }}
                            />

                            {/* Tags */}
                            {/* <div className="mt-8 pt-6 border-t border-border">
                                <h4 className="text-sm font-semibold text-muted-foreground mb-3">الكلمات المفتاحية:</h4>
                                <div className="flex flex-wrap gap-2">
                                    {article.tags.map((tag, index) => (
                                        <span
                                            key={index}
                                            className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm"
                                        >
                                            #{tag}
                                        </span>
                                    ))}
                                </div>
                            </div> */}
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Articles */}
            <section className="py-12 bg-secondary/20">
                <div className="container block mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <h3 className="text-2xl font-bold text-foreground mb-8">مقالات ذات صلة</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            {relatedposts.map((related) => (
                                <Link to={`/blog/${related.id}`} reloadDocument>
                                    <article
                                        key={related.id}
                                        className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer"
                                    >
                                        <div className="inline-block bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm mb-3">
                                            {related.category}
                                        </div>
                                        <h4 className="text-lg font-semibold text-foreground mb-3">
                                            {related.title}
                                        </h4>
                                        <p className="text-muted-foreground mb-4">
                                            {related.excerpt}
                                        </p>
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <Clock className="w-4 h-4" />
                                            <span>{related.readTime}</span>
                                        </div>
                                    </article>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default BlogPostPage;
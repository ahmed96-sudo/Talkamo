import { useState, useEffect } from "react";
import { Plus, Search, Edit3, Trash2, Eye, BookOpen, TrendingUp, Save, X } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { useToast } from "../hooks/use-toast";
import Editor from "../components/Editor";
import { Link, useLocation } from "react-router-dom";

interface Post {
    id: number;
    title: string;
    excerpt: string;
    category: string;
    status: 'published' | 'draft' | 'scheduled';
    featured: boolean;
    content?: string;
    creation_date: string;
    views: number;
    author: string;
}

interface EditorData {
    title: string;
    excerpt: string;
    content: string;
    category: string;
    featured: boolean;
    status: 'published' | 'draft' | 'scheduled';
    creation_date: string;
}

const Dashboard = () => {
    const [authorname, setAuthorname] = useState('');
    const location = useLocation();
    const [totalViews, setTotalViews] = useState(0);
    const [totalDrafts, setTotalDrafts] = useState(0);
    const [totalPublish, setTotalPublish] = useState(0);
    const [totalPosts, setTotalPosts] = useState(0);

    const [posts, setPosts] = useState<Post[]>([
        /* {
            id: 1,
            title: "أفضل 20 كلمة إنجليزية تستخدم يومياً في العمل",
            excerpt: "تعلم المفردات الأساسية التي تحتاجها في بيئة العمل...",
            category: "مفردات",
            status: "published",
            author: "أحمد محمد",
            date: "2024-12-15",
            views: 2450,
            featured: true
        },
        {
            id: 2,
            title: "كيف تبدأ محادثة باللغة الإنجليزية بثقة",
            excerpt: "دليل شامل لبدء المحادثات في المواقف المختلفة...",
            category: "محادثة",
            status: "published",
            author: "سارة أحمد",
            date: "2024-12-12",
            views: 3120,
            featured: true
        },
        {
            id: 3,
            title: "قواعد الأزمنة في الإنجليزية - شرح مبسط",
            excerpt: "فهم قواعد الأزمنة بطريقة سهلة مع جداول توضيحية...",
            category: "قواعد",
            status: "draft",
            author: "محمد علي",
            date: "2024-12-10",
            views: 4280,
            featured: false
        } */
    ]);

    const [isEditorOpen, setIsEditorOpen] = useState(false);
    const [currentPost, setCurrentPost] = useState<Post | null>(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [selectedStatus, setSelectedStatus] = useState("all");
    const { toast } = useToast();
    let now12 = new Date();

    let formatted12 = now12.getFullYear() + '-' +
    String(now12.getMonth() + 1).padStart(2, '0') + '-' +
    String(now12.getDate()).padStart(2, '0') + ' ' +
    String(now12.getHours()).padStart(2, '0') + ':' +
    String(now12.getMinutes()).padStart(2, '0') + ':' +
    String(now12.getSeconds()).padStart(2, '0');

    const [editorData, setEditorData] = useState<EditorData>({
        title: "",
        excerpt: "",
        content: "",
        category: "",
        featured: false,
        status: "draft",
        creation_date: formatted12
    });

    const stats = [
        { title: "إجمالي المقالات", value: totalPosts, icon: BookOpen, color: "bg-blue-500" },
        { title: "المقالات المنشورة", value: totalPublish, icon: TrendingUp, color: "bg-green-500" },
        { title: "المسودات", value: totalDrafts, icon: Edit3, color: "bg-yellow-500" },
        { title: "إجمالي المشاهدات", value: totalViews, icon: Eye, color: "bg-purple-500" }
    ];

    const categories = [
        { id: "all", name: "جميع الفئات"},
        { id: "grammar", name: "قواعد"},
        { id: "vocabulary", name: "مفردات"},
        { id: "speaking", name: "النطق"},
        { id: "conversation", name: "محادثة"},
        { id: "tips", name: "نصائح"},
        { id: "experiences", name: "تجارب"}
    ];

    const statuses = [
        { id: "all", name: "جميع الحالات"},
        { id: "published", name: "منشور"},
        { id: "draft", name: "مسودة"},
        { id: "scheduled", name: "مجدولة"}
    ];

    // const categories = ["جميع الفئات", "قواعد", "مفردات", "محادثة", "النطق", "نصائح", "تجارب"];
    // const statuses = ["جميع الحالات", "منشور", "مسودة"];

    const fetchTotalViews = async () => {
        try {
            // Your fetch URL with the 'action' variable
            const response = await fetch('/backend/posts.php?action=get_total_views', {credentials: 'include'});
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            if (data.success) {
                setTotalViews(data.data.total_views);
            } else {
                console.error('API Error:', data.message);
                if (data.message.includes("Query failed")) {
                    toast({
                        title: "حدثت مشكلة اثناء تحميل المقالات",
                        description: "حدثت مشكلة اثناء تحميل المقالات بسبب انه لا يوجد مقالات برجاء نشر مقالات جديدة."
                    });
                } else if (data.message.includes("Unauthorized")) {
                    toast({
                        title: "حدثت مشكلة اثناء تحميل المقالات",
                        description: "حدثت مشكلة اثناء تحميل المقالات بسبب انه انتهت فترة التسجيل برجاء تسجيل الدخول مرة اخري."
                    });
                    window.location.href = '/login';
                }
            }
        } catch (error) {
            console.error('Fetch Error:', error);
        }
    };
    const fetchTotalDrafts = async () => {
        try {
            // Your fetch URL with the 'action' variable
            const response = await fetch('/backend/posts.php?action=get_total_drafts', {credentials: 'include'});
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            if (data.success) {
                setTotalDrafts(data.data.draft_count);
            } else {
                console.error('API Error:', data.message);
                if (data.message.includes("Query failed")) {
                    toast({
                        title: "حدثت مشكلة اثناء تحميل المقالات",
                        description: "حدثت مشكلة اثناء تحميل المقالات بسبب انه لا يوجد مقالات برجاء نشر مقالات جديدة."
                    });
                } else if (data.message.includes("Unauthorized")) {
                    toast({
                        title: "حدثت مشكلة اثناء تحميل المقالات",
                        description: "حدثت مشكلة اثناء تحميل المقالات بسبب انه انتهت فترة التسجيل برجاء تسجيل الدخول مرة اخري."
                    });
                    window.location.href = '/login';
                }
            }
        } catch (error) {
            console.error('Fetch Error:', error);
        }
    };
    const fetchTotalPublish = async () => {
        try {
            // Your fetch URL with the 'action' variable
            const response = await fetch('/backend/posts.php?action=get_total_published', {credentials: 'include'});
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            if (data.success) {
                setTotalPublish(data.data.publish_count);
            } else {
                console.error('API Error:', data.message);
                if (data.message.includes("Query failed")) {
                    toast({
                        title: "حدثت مشكلة اثناء تحميل المقالات",
                        description: "حدثت مشكلة اثناء تحميل المقالات بسبب انه لا يوجد مقالات برجاء نشر مقالات جديدة."
                    });
                } else if (data.message.includes("Unauthorized")) {
                    toast({
                        title: "حدثت مشكلة اثناء تحميل المقالات",
                        description: "حدثت مشكلة اثناء تحميل المقالات بسبب انه انتهت فترة التسجيل برجاء تسجيل الدخول مرة اخري."
                    });
                    window.location.href = '/login';
                }
            }
        } catch (error) {
            console.error('Fetch Error:', error);
        }
    };
    const fetchTotalPosts = async () => {
        try {
            // Your fetch URL with the 'action' variable
            const response = await fetch('/backend/posts.php?action=get_total_posts', {credentials: 'include'});
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            if (data.success) {
                setTotalPosts(data.data.posts_count);
            } else {
                console.error('API Error:', data.message);
                if (data.message.includes("Query failed")) {
                    toast({
                        title: "حدثت مشكلة اثناء تحميل المقالات",
                        description: "حدثت مشكلة اثناء تحميل المقالات بسبب انه لا يوجد مقالات برجاء نشر مقالات جديدة."
                    });
                } else if (data.message.includes("Unauthorized")) {
                    toast({
                        title: "حدثت مشكلة اثناء تحميل المقالات",
                        description: "حدثت مشكلة اثناء تحميل المقالات بسبب انه انتهت فترة التسجيل برجاء تسجيل الدخول مرة اخري."
                    });
                    window.location.href = '/login';
                }
            }
        } catch (error) {
            console.error('Fetch Error:', error);
        }
    };
    const fetchPosts = async () => {
        try {
            // Your fetch URL with the 'action' variable
            const response = await fetch('/backend/posts.php?action=get_posts', {credentials: 'include'});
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
                    status: post.status,
                    featured: post.featured == 1,
                    content: post.content,
                    creation_date: post.creation_date,
                    views: post.views,
                    author: post.author_name,
                }));
                setPosts(formattedPosts);
            } else {
                console.error('API Error:', data.message);
                if (data.message.includes("Query failed")) {
                    toast({
                        title: "حدثت مشكلة اثناء تحميل المقالات",
                        description: "حدثت مشكلة اثناء تحميل المقالات بسبب انه لا يوجد مقالات برجاء نشر مقالات جديدة."
                    });
                } else if (data.message.includes("Unauthorized")) {
                    toast({
                        title: "حدثت مشكلة اثناء تحميل المقالات",
                        description: "حدثت مشكلة اثناء تحميل المقالات بسبب انه انتهت فترة التسجيل برجاء تسجيل الدخول مرة اخري."
                    });
                    window.location.href = '/login';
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
                toast({
                    title: "Login is Successfull",
                    description: "Login is Successfull"
                });
                setAuthorname(data.author);
                fetchTotalViews();
                fetchTotalDrafts();
                fetchTotalPublish();
                fetchTotalPosts();
                fetchPosts();
            } else {
                window.location.href = '/login';
            }
        } catch (error) {
            console.error("Login error:", error);
            toast({ title: "Network Error", description: "Could not connect to the server." });
        }
    }

    useEffect(() => {
        CheckAuth();
        // fetchTotalViews();
        // fetchTotalDrafts();
        // fetchTotalPublish();
        // fetchTotalPosts();
        // fetchPosts();
    }, []);

    const handleNewPost = () => {
        setCurrentPost(null);
        setEditorData({
            title: "",
            excerpt: "",
            content: "",
            category: "",
            featured: false,
            status: "draft",
            creation_date: formatted12
        });
        setIsEditorOpen(true);
    };

    const handleEditPost = (post: Post) => {
        setCurrentPost(post);
        setEditorData({
            title: post.title,
            excerpt: post.excerpt,
            content: post.content || "",
            category: post.category,
            featured: post.featured,
            status: post.status,
            creation_date: post.creation_date
        });
        setIsEditorOpen(true);
    };

    const handleSavePost = async () => {
        if (!editorData.title || !editorData.excerpt || !editorData.category) {
            toast({
                title: "خطأ",
                description: "يرجى ملء جميع الحقول المطلوبة",
                variant: "destructive"
            });
            return;
        }

        if (currentPost) {
            // Update existing post
            try {
                let newPost12 = {
                    ...editorData,
                    author: authorname,
                    id: currentPost.id
                };
                const res = await fetch('/backend/posts.php', {
                    method: 'PUT',
                    headers: {
                    'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(newPost12),
                });
                const respon = await res.json();
                if (respon.success) {
                    toast({
                        title: "تم التحديث بنجاح",
                        description: "تم تحديث المقال بنجاح"
                    });
                } else {
                    console.error('API Error:', respon.message);
                    if (respon.message.includes("Error updating post")) {
                        toast({
                            title: "حدثت مشكلة اثناء تحديث المقال",
                            description: "حدثت مشكلة اثناء تحديث المقال من فضلك حاول مرة اخري"
                        });
                    } else if (respon.message.includes("Unauthorized")) {
                        toast({
                            title: "حدثت مشكلة اثناء تحديث المقال",
                            description: "حدثت مشكلة اثناء تحديث المقال بسبب انه انتهت فترة التسجيل برجاء تسجيل الدخول مرة اخري."
                        });
                        window.location.href = '/login';
                    }
                }
            } catch (error) {
                console.error('POST error:', error);
                toast({
                    title: "حدثت مشكلة اثناء تحديث المقال",
                    description: "حدثت مشكلة اثناء تحديث المقال من فضلك حاول مرة اخري"
                });
            }
            fetchTotalViews();
            fetchTotalDrafts();
            fetchTotalPublish();
            fetchTotalPosts();
            fetchPosts();
        } else {
            try {
                let newPost12 = {
                    ...editorData,
                    author: authorname
                };
                const res = await fetch('/backend/posts.php', {
                    method: 'POST',
                    headers: {
                    'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(newPost12),
                });
                const respns = await res.json();
                if (respns.success) {
                    toast({
                        title: "تم الحفظ بنجاح",
                        description: "تم إنشاء المقال الجديد بنجاح"
                    });
                } else {
                console.error('API Error:', respns.message);
                if (respns.message.includes("Error creating post")) {
                    toast({
                        title: "حدثت مشكلة اثناء حفظ المقال",
                        description: "حدثت مشكلة اثناء حفظ المقال من فضلك حاول مرة اخري"
                    });
                } else if (respns.message.includes("Unauthorized")) {
                    toast({
                        title: "حدثت مشكلة اثناء حفظ المقال",
                        description: "حدثت مشكلة اثناء حفظ المقال بسبب انه انتهت فترة التسجيل برجاء تسجيل الدخول مرة اخري."
                    });
                    window.location.href = '/login';
                }
            }
            } catch (error) {
                console.error('POST error:', error);
                toast({
                    title: "حدثت مشكلة اثناء حفظ المقال",
                    description: "حدثت مشكلة اثناء حفظ المقال من فضلك حاول مرة اخري"
                });
            }
            fetchTotalViews();
            fetchTotalDrafts();
            fetchTotalPublish();
            fetchTotalPosts();
            fetchPosts();
        }

        setIsEditorOpen(false);
    };

    const handleContentChange = (newContent: string) => {
        setEditorData({ ...editorData, content: newContent });
    };

    const handleDeletePost = async (postId: Number) => {
        try {
            const res = await fetch(`/backend/posts.php?id=${postId}`, {
            method: 'DELETE',
            });
            const respon = await res.json();
            if (respon.success) {
                setPosts(posts.filter(post => post.id !== postId));
                toast({
                    title: "تم الحذف",
                    description: "تم حذف المقال بنجاح"
                });
                fetchTotalViews();
                fetchTotalDrafts();
                fetchTotalPublish();
                fetchTotalPosts();
                fetchPosts();
            } else {
                console.error('API Error:', respon.message);
                if (respon.message.includes("Error deleting post")) {
                    toast({
                        title: "حدثت مشكلة في الحذف",
                        description: "حدثت مشكلة في الحذف من فضلك حاول مرة اخري"
                    });
                } else if (respon.message.includes("Unauthorized")) {
                    toast({
                        title: "حدثت مشكلة في الحذف",
                        description: "حدثت مشكلة في الحذف بسبب انه انتهت فترة التسجيل برجاء تسجيل الدخول مرة اخري."
                    });
                    window.location.href = '/login';
                }
            }
        } catch (error) {
            console.error('DELETE error:', error);
            toast({
                title: "حدثت مشكلة في الحذف",
                description: "حدثت مشكلة في الحذف من فضلك حاول مرة اخري"
            });
        }
    };

    const filteredPosts = posts.filter(post => {
        const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === "all" || selectedCategory === "جميع الفئات" || post.category === selectedCategory;
        const matchesStatus = selectedStatus === "all" || selectedStatus === "جميع الحالات" ||
            (selectedStatus === "منشور" && post.status === "published") ||
            (selectedStatus === "مسودة" && post.status === "draft") ||
            (selectedStatus === "مجدولة" && post.status === "scheduled");
        return matchesSearch && matchesCategory && matchesStatus;
    });

    if (isEditorOpen) {
        return (
            <div className="min-h-screen bg-background">
                {/* Editor Header */}
                <header className="bg-card border-b border-border px-6 py-4">
                    <div className="flex items-center justify-between">
                        <h1 className="text-2xl font-bold text-foreground">
                            {currentPost ? "تحرير المقال" : "مقال جديد"}
                        </h1>
                        <div className="flex items-center space-x-4">
                            <Button
                                variant="outline"
                                onClick={() => setIsEditorOpen(false)}
                            >
                                <X className="w-4 h-4 ml-2" />
                                إلغاء
                            </Button>
                            <Button onClick={handleSavePost}>
                                <Save className="w-4 h-4 ml-2" />
                                حفظ
                            </Button>
                        </div>
                    </div>
                </header>

                {/* Editor Content */}
                <div className="container block mx-auto px-6 py-8">
                    <div className="max-w-4xl mx-auto space-y-6">
                        {/* Title */}
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-2">
                                عنوان المقال *
                            </label>
                            <Input
                                value={editorData.title}
                                onChange={(e) => setEditorData({ ...editorData, title: e.target.value })}
                                placeholder="اكتب عنوان المقال..."
                                className="text-lg"
                            />
                        </div>

                        {/* Excerpt */}
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-2">
                                المقطع التعريفي *
                            </label>
                            <Textarea
                                value={editorData.excerpt}
                                onChange={(e) => setEditorData({ ...editorData, excerpt: e.target.value })}
                                placeholder="اكتب مقطعاً تعريفياً مختصراً..."
                                rows={3}
                            />
                        </div>

                        {/* Meta Info */}
                        <div className="grid md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-foreground mb-2">
                                    الفئة *
                                </label>
                                <select
                                    value={editorData.category}
                                    onChange={(e) => setEditorData({ ...editorData, category: e.target.value })}
                                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                                >
                                    <option value="">اختر الفئة</option>
                                    <option value="grammar">قواعد</option>
                                    <option value="vocabulary">مفردات</option>
                                    <option value="speaking">النطق</option>
                                    <option value="conversation">محادثة</option>
                                    <option value="tips">نصائح</option>
                                    <option value="experiences">تجارب</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-foreground mb-2">
                                    الحالة
                                </label>
                                <select
                                    value={editorData.status}
                                    onChange={(e) => setEditorData({ ...editorData, status: e.target.value as "published" | "draft" })}
                                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                                >
                                    <option value="draft">مسودة</option>
                                    <option value="published">منشور</option>
                                    <option value="scheduled">مجدولة</option>
                                </select>
                            </div>
                            <div>
                                <div className="flex items-center">
                                    <label className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={editorData.featured}
                                            onChange={(e) => setEditorData({ ...editorData, featured: e.target.checked })}
                                            className="ml-2"
                                        />
                                        <span className="text-sm text-foreground">مقال مميز</span>
                                    </label>
                                </div>
                                <div className="pt-[1rem]">
                                    <label className="block text-sm font-medium text-foreground mb-2">
                                        تاريخ الانشاء
                                    </label>
                                    <input
                                        type="datetime-local"
                                        value={editorData.creation_date}
                                        onChange={(e) => {
                                            const [date, time] = e.target.value.split('T');
    
                                            // Format the output as "YYYY-MM-DD HH:mm:ss"
                                            const formatted = `${date} ${time}:00`;
                                            setEditorData({ ...editorData, creation_date: formatted })
                                        }}
                                        className="flex h-10 rounded-md border border-input bg-background px-3 py-2 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm text-lg"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Content */}
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-2">
                                محتوى المقال
                            </label>
                            <Editor value={editorData.content} onContentChange={handleContentChange} />
                            {/* <Textarea
                                value={editorData.content}
                                onChange={(e) => setEditorData({ ...editorData, content: e.target.value })}
                                placeholder="اكتب محتوى المقال هنا..."
                                rows={20}
                                className="min-h-[500px]"
                            /> */}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Dashboard Header */}
            <header className="bg-card border-b border-border px-6 py-4">
                <div className="flex items-center justify-between">
                    <div>
                        <a href="/" className="flex items-center space-x-2 mb-4">
                            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-lg">T</span>
                            </div>
                            <span className="text-xl font-bold text-foreground">Talkamo</span>
                        </a>
                        <h1 className="text-3xl font-bold text-foreground">لوحة التحكم</h1>
                        <p className="text-muted-foreground">إدارة محتوى المدونة</p>
                    </div>
                    <Button onClick={handleNewPost}>
                        <Plus className="w-4 h-4 ml-2" />
                        مقال جديد
                    </Button>
                </div>
            </header>

            <div className="container block mx-auto px-6 py-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {stats.map((stat, index) => {
                        const IconComponent = stat.icon;
                        return (
                            <div key={index} className="bg-card border border-border rounded-2xl p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                                        <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                                    </div>
                                    <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center`}>
                                        <IconComponent className="w-6 h-6 text-white" />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Filters */}
                <div className="bg-card border border-border rounded-2xl p-6 mb-8">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1">
                            <div className="relative">
                                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                                <Input
                                    placeholder="البحث في المقالات..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-3 pr-10"
                                />
                            </div>
                        </div>
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="px-3 py-2 border border-border rounded-md bg-background text-foreground"
                        >
                            {categories.map((category) => (
                                <option key={category.id} value={category.id == 'all' ? "all" : category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                        <select
                            value={selectedStatus}
                            onChange={(e) => setSelectedStatus(e.target.value)}
                            className="px-3 py-2 border border-border rounded-md bg-background text-foreground"
                        >
                            {statuses.map((status) => (
                                <option key={status.id} value={status.id == 'all' ? "all" : status.id}>
                                    {status.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Posts Table */}
                <div className="bg-card border border-border rounded-2xl overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-muted">
                                <tr>
                                    <th className="text-right p-4 font-semibold text-foreground">العنوان</th>
                                    <th className="text-right p-4 font-semibold text-foreground">الفئة</th>
                                    <th className="text-right p-4 font-semibold text-foreground">الحالة</th>
                                    <th className="text-right p-4 font-semibold text-foreground">المؤلف</th>
                                    <th className="text-right p-4 font-semibold text-foreground">التاريخ</th>
                                    <th className="text-right p-4 font-semibold text-foreground">المشاهدات</th>
                                    <th className="text-right p-4 font-semibold text-foreground">الإجراءات</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredPosts.map((post) => (
                                    <tr key={post.id} className="border-t border-border hover:bg-muted/50">
                                        <td className="p-4">
                                            <div>
                                                <h3 className="font-medium text-foreground line-clamp-1">
                                                    {post.title}
                                                    {post.featured && (
                                                        <span className="mr-2 text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
                                                            مميز
                                                        </span>
                                                    )}
                                                </h3>
                                                <p className="text-sm text-muted-foreground line-clamp-1">
                                                    {post.excerpt}
                                                </p>
                                            </div>
                                        </td>
                                        {
                                            categories.some(category => category.id === post.category) && (
                                                <td className="p-4">
                                                    <span className="text-sm px-2 py-1 bg-primary/10 text-primary rounded-full">
                                                        {
                                                            categories.find(category => category.id === post.category)?.name
                                                        }
                                                    </span>
                                                </td>
                                            )
                                        }
                                        {/* <td className="p-4">
                                            <span className="text-sm px-2 py-1 bg-primary/10 text-primary rounded-full">
                                                {post.category}
                                            </span>
                                        </td> */}
                                        {
                                            statuses.some(status => status.id === post.status) && (
                                                <td className="p-4">
                                                    <span className={`text-sm px-2 py-1 rounded-full ${post.status === 'published'
                                                        ? 'bg-green-100 text-green-800'
                                                        : 'bg-yellow-100 text-yellow-800'
                                                        }`}>
                                                        {/* {post.status === 'published' ? 'منشور' : 'مسودة'} */}
                                                        {
                                                            statuses.find(status => status.id === post.status)?.name
                                                        }
                                                    </span>
                                                </td>
                                            )
                                        }
                                        {/* <td className="p-4">
                                            <span className={`text-sm px-2 py-1 rounded-full ${post.status === 'published'
                                                ? 'bg-green-100 text-green-800'
                                                : 'bg-yellow-100 text-yellow-800'
                                                }`}>
                                                {post.status === 'published' ? 'منشور' : 'مسودة'}
                                            </span>
                                        </td> */}
                                        <td className="p-4 text-sm text-foreground">{post.author}</td>
                                        <td className="p-4 text-sm text-muted-foreground">{post.creation_date}</td>
                                        <td className="p-4 text-sm text-muted-foreground">{post.views.toLocaleString()}</td>
                                        <td className="p-4">
                                            <div className="flex items-center space-x-2">
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => handleEditPost(post)}
                                                >
                                                    <Edit3 className="w-4 h-4" />
                                                </Button>
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => handleDeletePost(post.id)}
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                                <Link to={`/blog/${post.id}`} reloadDocument state={{ prevPath: location.pathname }}>
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                    >
                                                        <Eye className="w-4 h-4" />
                                                    </Button>
                                                </Link>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {filteredPosts.length === 0 && (
                        <div className="text-center py-12">
                            <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                            <h3 className="text-xl font-semibold text-foreground mb-2">لا توجد مقالات</h3>
                            <p className="text-muted-foreground">ابدأ بإنشاء مقالك الأول</p>
                            <Button className="mt-4" onClick={handleNewPost}>
                                <Plus className="w-4 h-4 ml-2" />
                                مقال جديد
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
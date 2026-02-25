import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, BookOpen, ChevronDown, ChevronUp, Bookmark, Volume2, Globe } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { constitutionArticles, categories } from '../data/constitutionData';

export default function ConstitutionExplorer() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [expandedArticle, setExpandedArticle] = useState(null);
    const [bookmarked, setBookmarked] = useState([]);

    const filtered = constitutionArticles.filter((a) => {
        const matchesSearch = a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            a.article.toLowerCase().includes(searchQuery.toLowerCase()) ||
            a.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
            a.simplified.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || a.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const toggleBookmark = (id) => {
        setBookmarked(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
    };

    return (
        <PageTransition>
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-display font-bold text-gray-800">Constitution Explorer</h1>
                    <p className="text-gray-500 mt-1">Search and explore articles of the Indian Constitution with simplified explanations</p>
                </div>

                {/* Search & Filter */}
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-1">
                        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search articles, rights, duties..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="input-field pl-12"
                        />
                    </div>
                    <div className="flex gap-2 flex-wrap">
                        {['All', ...categories].map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${selectedCategory === cat
                                        ? 'bg-saffron-500 text-white shadow-md'
                                        : 'bg-white text-gray-600 border border-gray-200 hover:border-saffron-300'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Results count */}
                <p className="text-sm text-gray-500">{filtered.length} articles found</p>

                {/* Articles */}
                <div className="space-y-4">
                    {filtered.map((article, i) => (
                        <motion.div
                            key={article.id}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="glass-card overflow-hidden hover:shadow-card-hover transition-all duration-300"
                        >
                            <div
                                className="p-6 cursor-pointer"
                                onClick={() => setExpandedArticle(expandedArticle === article.id ? null : article.id)}
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="badge-navy">{article.article}</span>
                                            <span className={`badge ${article.importance === 'high' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                                                }`}>
                                                {article.importance === 'high' ? '⭐ Key Article' : 'Important'}
                                            </span>
                                            <span className="badge bg-gray-100 text-gray-600">{article.part}</span>
                                        </div>
                                        <h3 className="text-lg font-display font-semibold text-gray-800">{article.title}</h3>
                                        <p className="text-sm text-gray-500 mt-1">{article.category}</p>
                                    </div>
                                    <div className="flex items-center gap-2 ml-4">
                                        <button onClick={(e) => { e.stopPropagation(); toggleBookmark(article.id); }}
                                            className={`p-2 rounded-lg transition ${bookmarked.includes(article.id) ? 'bg-saffron-100 text-saffron-600' : 'hover:bg-gray-100 text-gray-400'}`}>
                                            <Bookmark size={18} fill={bookmarked.includes(article.id) ? 'currentColor' : 'none'} />
                                        </button>
                                        <button onClick={(e) => e.stopPropagation()} className="p-2 rounded-lg hover:bg-blue-50 text-blue-500 transition" title="Audio (coming soon)">
                                            <Volume2 size={18} />
                                        </button>
                                        <button onClick={(e) => e.stopPropagation()} className="p-2 rounded-lg hover:bg-purple-50 text-purple-500 transition" title="Translate (coming soon)">
                                            <Globe size={18} />
                                        </button>
                                        {expandedArticle === article.id ? <ChevronUp size={20} className="text-gray-400" /> : <ChevronDown size={20} className="text-gray-400" />}
                                    </div>
                                </div>
                            </div>

                            <AnimatePresence>
                                {expandedArticle === article.id && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-6 pb-6 border-t border-gray-100 pt-4">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <div>
                                                    <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                                                        <BookOpen size={14} /> Original Text
                                                    </h4>
                                                    <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 rounded-xl p-4">{article.text}</p>
                                                </div>
                                                <div>
                                                    <h4 className="text-sm font-semibold text-tricolor-green-600 mb-2 flex items-center gap-2">
                                                        💡 Simplified Explanation
                                                    </h4>
                                                    <p className="text-sm text-gray-700 leading-relaxed bg-tricolor-green-50 rounded-xl p-4">{article.simplified}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>

                {filtered.length === 0 && (
                    <div className="text-center py-16">
                        <Search size={48} className="text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500 text-lg">No articles found matching your search.</p>
                        <p className="text-gray-400 text-sm mt-1">Try adjusting your search terms or filters.</p>
                    </div>
                )}
            </div>
        </PageTransition>
    );
}

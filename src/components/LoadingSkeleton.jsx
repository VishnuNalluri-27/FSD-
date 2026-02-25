export default function LoadingSkeleton({ type = 'card', count = 1 }) {
    const skeletons = Array.from({ length: count }, (_, i) => i);

    if (type === 'card') {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {skeletons.map(i => (
                    <div key={i} className="glass-card p-6 animate-pulse">
                        <div className="flex items-start justify-between">
                            <div className="space-y-3 flex-1">
                                <div className="h-3 bg-gray-200 rounded-full w-20" />
                                <div className="h-8 bg-gray-200 rounded-lg w-16" />
                                <div className="h-2 bg-gray-200 rounded-full w-24" />
                            </div>
                            <div className="w-12 h-12 bg-gray-200 rounded-xl" />
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    if (type === 'list') {
        return (
            <div className="space-y-4">
                {skeletons.map(i => (
                    <div key={i} className="glass-card p-5 animate-pulse">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-gray-200 rounded-full" />
                            <div className="flex-1 space-y-2">
                                <div className="h-4 bg-gray-200 rounded-full w-3/4" />
                                <div className="h-3 bg-gray-200 rounded-full w-1/2" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    if (type === 'text') {
        return (
            <div className="space-y-3 animate-pulse">
                {skeletons.map(i => (
                    <div key={i} className="space-y-2">
                        <div className="h-4 bg-gray-200 rounded-full w-full" />
                        <div className="h-4 bg-gray-200 rounded-full w-5/6" />
                        <div className="h-4 bg-gray-200 rounded-full w-4/6" />
                    </div>
                ))}
            </div>
        );
    }

    return null;
}

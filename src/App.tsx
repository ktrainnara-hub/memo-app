import React, { useState, useEffect, useMemo } from 'react';
import { Plus, Search, Save, Edit2, Trash2, X } from 'lucide-react';

interface Memo {
  id: number;
  content: string;
  isEditing: boolean;
  updatedAt: number;
}

const App: React.FC = () => {
  const [memos, setMemos] = useState<Memo[]>(() => {
    const saved = localStorage.getItem('memos');
    return saved ? JSON.parse(saved) : [];
  });
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    localStorage.setItem('memos', JSON.stringify(memos));
  }, [memos]);

  const addMemo = () => {
    const newMemo: Memo = {
      id: Date.now(),
      content: '',
      isEditing: true,
      updatedAt: Date.now(),
    };
    setMemos([newMemo, ...memos]);
  };

  const updateMemoContent = (id: number, content: string) => {
    setMemos(
      memos.map((memo) =>
        memo.id === id ? { ...memo, content, updatedAt: Date.now() } : memo
      )
    );
  };

  const toggleEditMode = (id: number) => {
    setMemos(
      memos.map((memo) =>
        memo.id === id ? { ...memo, isEditing: !memo.isEditing } : memo
      )
    );
  };

  const saveMemo = (id: number) => {
    setMemos(
      memos.map((memo) =>
        memo.id === id ? { ...memo, isEditing: false, updatedAt: Date.now() } : memo
      )
    );
  };

  const deleteMemo = (id: number) => {
    if (window.confirm('메모를 삭제하시겠습니까?')) {
      setMemos(memos.filter((memo) => memo.id !== id));
    }
  };

  const filteredMemos = useMemo(() => {
    return memos.filter((memo) =>
      memo.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [memos, searchQuery]);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">메모 앱</h1>
          
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <button
              onClick={addMemo}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transform hover:-translate-y-0.5"
            >
              <Plus className="w-5 h-5" />
              <span className="font-semibold">새 메모</span>
            </button>
            
            {memos.length > 0 && (
              <div className="relative w-full sm:w-auto">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="메모 검색..."
                  className="w-full sm:w-64 pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            )}
          </div>
        </header>

        <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMemos.map((memo) => (
            <div
              key={memo.id}
              className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex flex-col min-h-[200px] transition-transform hover:scale-[1.02]"
            >
              <div className="flex-1">
                {memo.isEditing ? (
                  <textarea
                    autoFocus
                    className="w-full h-full min-h-[120px] p-2 border border-blue-200 rounded-md focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                    value={memo.content}
                    onChange={(e) => updateMemoContent(memo.id, e.target.value)}
                    placeholder="내용을 입력하세요..."
                  />
                ) : (
                  <p className="whitespace-pre-wrap text-gray-700 break-words">
                    {memo.content || <span className="text-gray-400 italic">내용 없음</span>}
                  </p>
                )}
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs text-gray-400">
                  {new Date(memo.updatedAt).toLocaleString()}
                </span>
                <div className="flex gap-2">
                  {memo.isEditing ? (
                    <button
                      onClick={() => saveMemo(memo.id)}
                      className="flex items-center gap-1 px-3 py-1.5 text-green-600 hover:bg-green-50 rounded-lg transition-colors border border-green-200"
                      title="저장"
                    >
                      <Save className="w-4 h-4" />
                      <span className="text-sm font-medium">저장</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => toggleEditMode(memo.id)}
                      className="flex items-center gap-1 px-3 py-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors border border-blue-200"
                      title="수정"
                    >
                      <Edit2 className="w-4 h-4" />
                      <span className="text-sm font-medium">수정</span>
                    </button>
                  )}
                  <button
                    onClick={() => deleteMemo(memo.id)}
                    className="flex items-center gap-1 px-3 py-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors border border-red-200"
                    title="삭제"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span className="text-sm font-medium">삭제</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </main>

        {filteredMemos.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              {searchQuery ? '검색 결과가 없습니다.' : '저장된 메모가 없습니다. 새로운 메모를 작성해보세요!'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;

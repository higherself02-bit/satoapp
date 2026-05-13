/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';

function AppManage({ notices, setNotices, schedules, setSchedules }: { notices: any[], setNotices: (n: any[]) => void, schedules: string[], setSchedules: (s: any[]) => void }) {
  const [activeSubSection, setActiveSubSection] = useState('お知らせ');
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  // カレンダー用
  const [calendarDate, setCalendarDate] = useState('');
  const [calendarTitle, setCalendarTitle] = useState('');
  const [isAddingCalendar, setIsAddingCalendar] = useState(false);

  const handleSaveNotice = () => {
    if (!title.trim() || !body.trim()) {
      alert('タイトルと内容を入力してください');
      return;
    }

    if (isAdding) {
      setNotices([{ title, body }, ...notices]);
      setIsAdding(false);
    } else if (editingIndex !== null) {
      const updated = [...notices];
      updated[editingIndex] = { title, body };
      setNotices(updated);
      setEditingIndex(null);
    }
    setTitle('');
    setBody('');
  };

  const handleSaveCalendar = () => {
    if (!calendarDate || !calendarTitle.trim()) {
      alert('日付と予定内容を入力してください');
      return;
    }
    // 日付を整形 (YYYY-MM-DD から MM/DD 形式へ)
    const formattedDate = calendarDate.replace(/-/g, '/').slice(5); 
    const newEntry = `${formattedDate} ${calendarTitle}`;
    
    setSchedules([...schedules, newEntry]);
    setCalendarDate('');
    setCalendarTitle('');
    setIsAddingCalendar(false);
  };

  const deleteSchedule = (index: number) => {
    if (confirm('この予定を削除しますか？')) {
      setSchedules(schedules.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="bg-green-50 rounded-2xl p-3 ml-2 space-y-4 border border-green-200">
      <div className="flex gap-2 mb-2">
        <button
          onClick={() => setActiveSubSection('お知らせ')}
          className={`flex-1 p-2 rounded-xl text-sm font-bold transition-colors ${
            activeSubSection === 'お知らせ'
              ? 'bg-green-600 text-white'
              : 'bg-white text-green-700 border border-green-200'
          }`}
        >
          お知らせ
        </button>
        <button
          onClick={() => setActiveSubSection('カレンダー')}
          className={`flex-1 p-2 rounded-xl text-sm font-bold transition-colors ${
            activeSubSection === 'カレンダー'
              ? 'bg-green-600 text-white'
              : 'bg-white text-green-700 border border-green-200'
          }`}
        >
          カレンダー
        </button>
      </div>

      {activeSubSection === 'お知らせ' && (
        <div className="bg-white border border-green-200 rounded-xl p-3 space-y-4 shadow-sm">
          {(isAdding || editingIndex !== null) ? (
            <div className="space-y-3 bg-green-50 p-3 rounded-xl border border-green-100 animate-in fade-in slide-in-from-top-2">
              <p className="font-bold text-green-800 text-xs">
                {isAdding ? '新規お知らせ作成' : 'お知らせを編集'}
              </p>
              <input
                type="text"
                placeholder="タイトル"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border border-green-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-green-400"
              />
              <textarea
                placeholder="内容"
                rows={3}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="w-full border border-green-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-green-400"
              />
              <div className="flex gap-2">
                <button
                  onClick={handleSaveNotice}
                  className="flex-1 bg-green-600 text-white rounded-lg py-2 font-bold text-sm shadow-sm"
                >
                  保存
                </button>
                <button
                  onClick={() => {
                    setIsAdding(false);
                    setEditingIndex(null);
                  }}
                  className="flex-1 bg-white text-gray-500 border border-gray-200 rounded-lg py-2 font-bold text-sm"
                >
                  キャンセル
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => { setIsAdding(true); setEditingIndex(null); }}
              className="w-full bg-yellow-500 text-white rounded-xl p-3 text-sm font-bold shadow-sm hover:brightness-95 active:scale-95 transition-all"
            >
              ＋ 新規お知らせを作成
            </button>
          )}

          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            <p className="text-[10px] font-bold text-gray-400">現在のお知らせ一覧</p>
            {notices.map((n, i) => (
              <div key={i} className="p-3 bg-gray-50 rounded-xl border border-gray-100 flex justify-between items-start gap-2">
                <div className="flex-1 overflow-hidden">
                  <p className="font-bold text-xs text-gray-800 truncate">{n.title}</p>
                  <p className="text-[10px] text-gray-500 line-clamp-1">{n.body}</p>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => { setEditingIndex(i); setIsAdding(false); setTitle(n.title); setBody(n.body); }}
                    className="p-1.5 bg-white text-green-600 border border-green-100 rounded-lg text-[10px] font-bold shadow-sm"
                  >
                    編集
                  </button>
                  <button
                    onClick={() => { if (confirm('削除しますか？')) setNotices(notices.filter((_, idx) => idx !== i)); }}
                    className="p-1.5 bg-white text-red-500 border border-red-100 rounded-lg text-[10px] font-bold shadow-sm"
                  >
                    削除
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSubSection === 'カレンダー' && (
        <div className="bg-white border border-green-200 rounded-xl p-3 space-y-4">
          <div className="text-sm text-gray-600 bg-gray-50 rounded-xl p-2 font-bold text-xs text-center">
            月間予定を管理できます
          </div>

          {isAddingCalendar ? (
            <div className="space-y-3 bg-green-50 p-4 rounded-xl border border-green-100">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-green-700 ml-1">日付を選択</label>
                <input
                  type="date"
                  value={calendarDate}
                  onChange={(e) => setCalendarDate(e.target.value)}
                  className="w-full border border-green-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-green-400 bg-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-green-700 ml-1">予定の内容</label>
                <input
                  type="text"
                  placeholder="例: 安全講習"
                  value={calendarTitle}
                  onChange={(e) => setCalendarTitle(e.target.value)}
                  className="w-full border border-green-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-green-400 bg-white"
                />
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  onClick={handleSaveCalendar}
                  className="flex-1 bg-green-600 text-white rounded-lg py-3 font-bold text-sm shadow-sm active:scale-95 transition-all"
                >
                  登録する
                </button>
                <button
                  onClick={() => setIsAddingCalendar(false)}
                  className="flex-1 bg-white text-gray-500 border border-gray-200 rounded-lg py-3 font-bold text-sm active:scale-95 transition-all"
                >
                  キャンセル
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setIsAddingCalendar(true)}
              className="w-full bg-yellow-500 text-white rounded-xl p-4 text-sm font-bold shadow-md hover:brightness-95 active:scale-95 transition-all"
            >
              ＋ 予定を追加
            </button>
          )}

          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider ml-1">現在の予定一覧</p>
            {schedules.length === 0 ? (
              <p className="text-center text-xs text-gray-300 py-4 italic">予定はありません</p>
            ) : (
              schedules.map((s, i) => (
                <div key={i} className="p-3 bg-white rounded-xl border border-gray-100 flex justify-between items-center gap-3 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-50 text-blue-600 font-bold px-2 py-1 rounded text-[10px] whitespace-nowrap">
                      {s.split(' ')[0]}
                    </div>
                    <p className="text-xs text-gray-800 font-bold">{s.split(' ').slice(1).join(' ')}</p>
                  </div>
                  <button
                    onClick={() => deleteSchedule(i)}
                    className="p-1.5 bg-red-50 text-red-500 border border-red-100 rounded-lg text-[10px] font-bold hover:bg-red-100 transition-colors"
                  >
                    削除
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function RequestManage({ 
  requests, 
  approvedRequests, 
  onApprove 
}: { 
  requests: any[], 
  approvedRequests: any[], 
  onApprove: (req: any) => void 
}) {
  const [activeSubSection, setActiveSubSection] = useState('申請一覧');

  return (
    <div className="bg-orange-50 rounded-2xl p-3 ml-2 space-y-4 border border-orange-200">
      <div className="flex gap-2 mb-2">
        <button
          onClick={() => setActiveSubSection('申請一覧')}
          className={`flex-1 p-2 rounded-xl text-sm font-bold transition-colors ${
            activeSubSection === '申請一覧'
              ? 'bg-orange-600 text-white'
              : 'bg-white text-orange-700 border border-orange-200'
          }`}
        >
          申請一覧
        </button>
        <button
          onClick={() => setActiveSubSection('承諾')}
          className={`flex-1 p-2 rounded-xl text-sm font-bold transition-colors ${
            activeSubSection === '承諾'
              ? 'bg-orange-600 text-white'
              : 'bg-white text-orange-700 border border-orange-200'
          }`}
        >
          承諾済み
        </button>
      </div>

      {activeSubSection === '申請一覧' && (
        <div className="space-y-3">
          {requests.length === 0 ? (
            <div className="bg-white rounded-xl p-4 text-center text-gray-500 text-sm border">
              未処理の申請はありません
            </div>
          ) : (
            requests.map(req => (
              <div key={req.id} className="bg-white border border-orange-100 rounded-xl p-3 space-y-2 shadow-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full font-bold">
                      {req.type}
                    </span>
                    <p className="font-bold text-gray-800 mt-1">{req.user}</p>
                  </div>
                  <span className="text-xs text-gray-400">{req.date}</span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-sm text-gray-600">{req.detail}</p>
                  <button
                    onClick={() => onApprove(req)}
                    className="bg-green-500 text-white px-4 py-1.5 rounded-lg text-sm font-bold shadow-sm active:scale-95 transition-transform"
                  >
                    承諾
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeSubSection === '承諾' && (
        <div className="space-y-3">
          {approvedRequests.map(req => (
            <div key={req.id} className="bg-white border border-orange-100 rounded-xl p-3 space-y-1 opacity-75">
              <div className="flex justify-between">
                <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full font-bold">
                  {req.type}
                </span>
                <span className="text-xs text-gray-400">{req.date}</span>
              </div>
              <p className="font-bold text-gray-800">{req.user}</p>
              <div className="flex justify-between items-center">
                <p className="text-sm text-gray-600">{req.detail}</p>
                <span className="text-xs text-green-600 font-bold">承諾済み</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function EmployeeManage({ employees }: { employees: any[] }) {
  const [activeCategory, setActiveCategory] = useState('1t');
  const [activeSubSection, setActiveSubSection] = useState('一覧');
  
  const categories = ['1t', '2t', '4t', '大型', '業務'];
  
  const filteredEmployees = employees.filter(emp => emp.category === activeCategory);

  return (
    <div className="bg-blue-50 rounded-2xl p-3 ml-2 space-y-4 border border-blue-200 overflow-hidden">
      {/* 車種カテゴリー選択 */}
      <div className="flex flex-wrap gap-1 mb-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => {
              setActiveCategory(cat);
              setActiveSubSection('一覧');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeCategory === cat
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white text-blue-600 border border-blue-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* サブセクション選択 (一覧/編集) */}
      <div className="flex gap-2 mb-2 bg-blue-100/50 p-1 rounded-xl">
        <button
          onClick={() => setActiveSubSection('一覧')}
          className={`flex-1 p-2 rounded-lg text-sm font-bold transition-colors ${
            activeSubSection === '一覧'
              ? 'bg-white text-blue-700 shadow-sm'
              : 'text-blue-500'
          }`}
        >
          {activeCategory}一覧
        </button>
        <button
          onClick={() => setActiveSubSection('編集')}
          className={`flex-1 p-2 rounded-lg text-sm font-bold transition-colors ${
            activeSubSection === '編集'
              ? 'bg-white text-blue-700 shadow-sm'
              : 'text-blue-500'
          }`}
        >
          登録・編集
        </button>
      </div>

      {activeSubSection === '一覧' && (
        <div className="bg-white border border-blue-200 rounded-xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-blue-50 text-blue-800 font-bold">
                <tr>
                  <th className="px-3 py-2 text-xs">社員番号</th>
                  <th className="px-3 py-2 text-xs">名前</th>
                  <th className="px-3 py-2 text-xs">車両</th>
                  <th className="px-3 py-2 text-center text-xs">PW</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredEmployees.length > 0 ? (
                  filteredEmployees.map((emp) => (
                    <tr key={emp.id} className="hover:bg-blue-50 transition-colors">
                      <td className="px-3 py-3 font-mono text-[10px]">{emp.id}</td>
                      <td className="px-3 py-3 font-bold text-xs">{emp.name}</td>
                      <td className="px-3 py-3">
                        <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-gray-100 text-gray-600 whitespace-nowrap">
                          {emp.vehicle}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-center">
                        <button 
                          onClick={() => alert(`${emp.name}さんのパスワードを「initial123」にリセットしました。`)}
                          className="bg-purple-100 text-purple-700 px-2 py-1 rounded-lg text-[9px] font-bold hover:bg-purple-200"
                        >
                          再発行
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-3 py-8 text-center text-gray-400 text-xs text-italic">
                      登録されている社員はいません
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeSubSection === '編集' && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-xl border border-blue-100 shadow-sm space-y-3">
            <p className="font-bold text-blue-800 text-xs">【{activeCategory}】新規登録・編集</p>
            <div className="grid grid-cols-1 gap-2">
              <button className="w-full bg-yellow-500 text-white rounded-xl p-3 text-sm font-bold shadow-sm hover:brightness-95 active:scale-95 transition-all">
                新規社員登録
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button className="w-full bg-green-500 text-white rounded-xl p-3 text-sm font-bold shadow-sm hover:brightness-95 active:scale-95 transition-all">
                  編集
                </button>
                <button className="w-full bg-red-500 text-white rounded-xl p-3 text-sm font-bold shadow-sm hover:brightness-95 active:scale-95 transition-all">
                  削除
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function VehicleManage({ employees, onRegister }: { employees: any[], onRegister: (v: any) => void }) {
  const [category, setCategory] = useState('1t');
  const [number, setNumber] = useState('');
  const [employeeId, setEmployeeId] = useState('select');

  const handleRegister = () => {
    if (!number.trim()) {
      alert('ナンバーを入力してください');
      return;
    }
    onRegister({
      id: Date.now().toString(),
      category,
      number,
      assignedEmployeeId: employeeId === 'select' ? null : employeeId
    });
    setNumber('');
    setEmployeeId('select');
    alert('車両を登録しました');
  };

  return (
    <div className="bg-gray-50 rounded-2xl p-4 ml-2 space-y-4 border border-gray-200">
      <div className="bg-white rounded-2xl shadow-sm p-5 space-y-4 border border-gray-100">
        <h3 className="font-bold text-lg text-gray-800">車両登録</h3>

        <div className="space-y-3">
          <div>
            <label className="text-xs font-bold text-gray-400 ml-1">車種</label>
            <select 
              className="w-full border border-gray-200 rounded-xl p-3 mt-1 bg-white focus:ring-2 focus:ring-gray-400 outline-none transition-all" 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="1t">1t</option>
              <option value="2t">2t</option>
              <option value="4t">4t</option>
              <option value="大型">大型</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-400 ml-1">ナンバー</label>
            <input
              type="text"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              placeholder="例: 京都 100 あ 1234"
              className="w-full border border-gray-200 rounded-xl p-3 mt-1 focus:ring-2 focus:ring-gray-400 outline-none transition-all"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-400 ml-1">担当社員</label>
            <select 
              className="w-full border border-gray-200 rounded-xl p-3 mt-1 bg-white focus:ring-2 focus:ring-gray-400 outline-none transition-all" 
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
            >
              <option value="select">担当社員を選択</option>
              {employees.map(emp => (
                <option key={emp.id} value={emp.id}>{emp.name} ({emp.id})</option>
              ))}
            </select>
          </div>
        </div>

        <button 
          onClick={handleRegister}
          className="w-full bg-gray-800 text-white rounded-xl p-4 font-bold shadow-lg active:scale-95 transition-all mt-2"
        >
          登録する
        </button>
      </div>
    </div>
  );
}

function DispatchManage({ employees, onSend, instructions }: { employees: any[], onSend: (data: any) => void, instructions: any[] }) {
  const [date, setDate] = useState('');
  const [employeeId, setEmployeeId] = useState('select');
  const [content, setContent] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [showHistory, setShowHistory] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSend = () => {
    if (!date || employeeId === 'select' || !content.trim()) {
      alert('日付、社員、内容をすべて入力してください');
      return;
    }
    
    // 指示データを親コンポーネントに渡す
    onSend({
      id: Date.now().toString(),
      date,
      employeeId,
      content,
      image,
      createdAt: new Date().toISOString(),
      confirmed: false,
      confirmedAt: null
    });

    alert('配車指示を送信しました');
    //Reset
    setDate('');
    setEmployeeId('select');
    setContent('');
    setImage(null);
  };

  return (
    <div className="bg-cyan-50 rounded-2xl p-3 ml-2 space-y-4 border border-cyan-200">
      <div className="bg-white border border-cyan-200 rounded-xl p-4 space-y-4 shadow-sm">
        <div className="flex justify-between items-center border-b border-cyan-100 pb-2">
          <h3 className="font-bold text-cyan-800 text-sm">配車指示</h3>
          <button 
            onClick={() => setShowHistory(!showHistory)}
            className="text-[10px] text-cyan-600 font-bold underline"
          >
            {showHistory ? '新規作成へ' : '送信履歴・確認状況'}
          </button>
        </div>
        
        {!showHistory ? (
          <div className="space-y-3">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-cyan-700 ml-1">日付選択</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full border border-cyan-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-400 bg-white"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-cyan-700 ml-1">社員を選択</label>
              <select
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
                className="w-full border border-cyan-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-400 bg-white"
              >
                <option value="select">社員を選択してください</option>
                {employees.map(emp => (
                  <option key={emp.id} value={emp.id}>{emp.name} ({emp.id})</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-cyan-700 ml-1">内容記入</label>
              <textarea
                rows={4}
                placeholder="指示内容を入力してください"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full border border-cyan-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-400 bg-white"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-cyan-700 ml-1">画像貼り付け</label>
              <div className="flex flex-col gap-2">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="text-[10px] text-gray-500 file:mr-2 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-[10px] file:font-semibold file:bg-cyan-50 file:text-cyan-700 hover:file:bg-cyan-100"
                />
                {image && (
                  <div className="relative w-full aspect-video bg-gray-100 rounded-lg overflow-hidden border border-cyan-100">
                    <img src={image} alt="Preview" className="w-full h-full object-contain" />
                    <button 
                      onClick={() => setImage(null)}
                      className="absolute top-1 right-1 bg-black/50 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs"
                    >
                      ✕
                    </button>
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={handleSend}
              className="w-full bg-cyan-600 text-white rounded-xl p-3 text-sm font-bold shadow-md active:scale-95 transition-all"
            >
              指示を送信する
            </button>
          </div>
        ) : (
          <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
            <p className="text-[10px] font-bold text-gray-400 mb-2">送信済みの指示一覧</p>
            {instructions.length === 0 ? (
              <p className="text-center text-xs text-gray-300 py-4 italic">送信履歴はありません</p>
            ) : (
              instructions.map((inst) => {
                const emp = employees.find(e => String(e.id) === String(inst.employeeId));
                return (
                  <div key={inst.id} className="p-3 bg-cyan-50 rounded-xl border border-cyan-100 space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-xs font-bold text-cyan-800">{emp?.name || '不明'} 宛</p>
                        <p className="text-[9px] text-gray-400">{inst.date.replace(/-/g, '/')}</p>
                      </div>
                      {inst.confirmed ? (
                        <div className="flex flex-col items-end">
                          <span className="bg-green-100 text-green-700 text-[9px] font-bold px-2 py-0.5 rounded-full">確認済み</span>
                          <span className="text-[8px] text-gray-400 mt-0.5">{new Date(inst.confirmedAt).toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                      ) : (
                        <span className="bg-orange-100 text-orange-700 text-[9px] font-bold px-2 py-0.5 rounded-full animate-pulse">未確認</span>
                      )}
                    </div>
                    <p className="text-[10px] text-gray-600 line-clamp-2 bg-white/50 p-1.5 rounded-lg border border-cyan-50">
                      {inst.content}
                    </p>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function CalendarGrid({ schedules }: { schedules: string[] }) {
  const daysOfWeek = ['日', '月', '火', '水', '木', '金', '土'];
  
  // 2026年5月の設定 (Metadataの2026-05-13に基づく)
  // 2026年5月1日は金曜日
  const startDay = 5; // 0:日, 1:月, ..., 5:金
  const totalDays = 31;
  
  // 日付に対応する予定をマッピング
  const scheduleMap: Record<number, string[]> = {};
  schedules.forEach(s => {
    const match = s.match(/^(\d+)\/(\d+)\s+(.+)$/);
    if (match && match[1] === '5') {
      const day = parseInt(match[2]);
      if (!scheduleMap[day]) scheduleMap[day] = [];
      scheduleMap[day].push(match[3]);
    }
  });

  const blanks = Array.from({ length: startDay }, (_, i) => null);
  const days = Array.from({ length: totalDays }, (_, i) => i + 1);
  const allDays = [...blanks, ...days];

  return (
    <div className="w-full">
      <div className="grid grid-cols-7 mb-2">
        {daysOfWeek.map(d => (
          <div key={d} className={`text-center text-[10px] font-bold ${d === '日' ? 'text-red-500' : d === '土' ? 'text-blue-500' : 'text-gray-400'}`}>
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {allDays.map((day, i) => (
          <div 
            key={i} 
            className={`aspect-square rounded-lg flex flex-col items-center justify-start p-1 border border-gray-50 bg-white relative ${day === null ? 'invisible' : ''}`}
          >
            {day !== null && (
              <>
                <span className={`text-[10px] font-bold ${i % 7 === 0 ? 'text-red-500' : i % 7 === 6 ? 'text-blue-500' : 'text-gray-700'}`}>
                  {day}
                </span>
                {scheduleMap[day] && (
                  <div className="w-full mt-auto flex justify-center gap-0.5">
                    {scheduleMap[day].map((_, idx) => (
                      <div key={idx} className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" title={scheduleMap[day][idx]} />
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>
      
      {/* 選択された日の詳細や、一覧を下に表示する形が望ましいが「軽いUI」なのでドットのみ */}
      <div className="mt-4 space-y-2">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">予定の詳細</p>
        {schedules.map((s, i) => (
          <div key={i} className="flex items-center gap-3 bg-gray-50 rounded-xl p-2 border border-gray-100">
            <div className="bg-white text-blue-600 font-bold px-2 py-0.5 rounded text-[10px] shadow-sm border border-blue-50">
              {s.split(' ')[0]}
            </div>
            <p className="text-[11px] text-gray-700 font-medium">{s.split(' ').slice(1).join(' ')}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SupplyManage() {
  const [activeSubSection, setActiveSubSection] = useState('ラップ');
  const [stock, setStock] = useState(24);
  const [history, setHistory] = useState([
    { date: '2024/05/10', amount: 12, type: '入庫' },
    { date: '2024/05/08', amount: 24, type: '入庫' },
  ]);
  const [inputAmount, setInputAmount] = useState('');
  const [isRestocking, setIsRestocking] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const handleRestock = () => {
    const amount = parseInt(inputAmount);
    if (isNaN(amount) || amount <= 0) return;

    setStock(prev => prev + amount);
    setHistory(prev => [
      { date: new Date().toLocaleDateString('ja-JP'), amount, type: '入庫' },
      ...prev
    ]);
    setInputAmount('');
    setIsRestocking(false);
    alert(`${amount}本を入庫登録しました。`);
  };

  return (
    <div className="bg-purple-50 rounded-2xl p-3 ml-2 space-y-4 border border-purple-200">
      <div className="flex gap-2 mb-2">
        <button
          onClick={() => setActiveSubSection('ラップ')}
          className={`flex-1 p-2 rounded-xl text-sm font-bold transition-colors ${
            activeSubSection === 'ラップ'
              ? 'bg-purple-600 text-white'
              : 'bg-white text-purple-700 border border-purple-200'
          }`}
        >
          ラップ
        </button>
      </div>

      {activeSubSection === 'ラップ' && (
        <div className="bg-white border border-purple-200 rounded-xl p-3 space-y-4 shadow-sm">
          <div className="flex justify-between items-center">
            <p className="font-bold text-purple-800">ラップ在庫・管理</p>
            <button 
              onClick={() => setShowHistory(!showHistory)}
              className="text-[10px] text-purple-600 font-bold underline"
            >
              {showHistory ? '管理に戻る' : '履歴を表示'}
            </button>
          </div>

          {!showHistory ? (
            <>
              <div className="grid grid-cols-2 gap-3">
                 <div className="bg-purple-50 p-3 rounded-xl border border-purple-100 flex flex-col items-center">
                    <span className="text-xs text-purple-600 font-bold mb-1">現在の在庫</span>
                    <span className="text-2xl font-bold text-purple-800">{stock} <small className="text-xs">本</small></span>
                 </div>
                 <div className="bg-orange-50 p-3 rounded-xl border border-orange-100 flex flex-col items-center">
                    <span className="text-xs text-orange-600 font-bold mb-1">今週の使用数</span>
                    <span className="text-2xl font-bold text-orange-800">12 <small className="text-xs">本</small></span>
                 </div>
              </div>

              {isRestocking ? (
                <div className="bg-purple-50 p-3 rounded-xl border border-purple-200 space-y-3">
                  <p className="text-xs font-bold text-purple-800">入庫数を入力</p>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={inputAmount}
                      onChange={(e) => setInputAmount(e.target.value)}
                      placeholder="数量"
                      className="flex-1 border border-purple-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-purple-400"
                    />
                    <button
                      onClick={handleRestock}
                      className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-bold"
                    >
                      確定
                    </button>
                  </div>
                  <button 
                    onClick={() => setIsRestocking(false)}
                    className="w-full text-xs text-gray-500 font-bold"
                  >
                    キャンセル
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <button 
                    onClick={() => setIsRestocking(true)}
                    className="w-full bg-purple-600 text-white rounded-xl p-3 text-sm font-bold hover:brightness-95 active:scale-95 transition-all"
                  >
                    入庫登録
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              <p className="text-[10px] font-bold text-gray-400">最新10件の履歴</p>
              {history.map((item, index) => (
                <div key={index} className="flex justify-between items-center text-xs border-b border-gray-50 py-2 last:border-0">
                  <span className="text-gray-500">{item.date}</span>
                  <div className="flex items-center gap-2">
                    <span className="bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded font-bold">{item.type}</span>
                    <span className="font-bold text-gray-700">+{item.amount}本</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}


// 【重要】
// ・JSX崩れを起こさない
// ・閉じタグを整理
// ・管理画面を独立構造にする
// ・プレビュー可能状態を維持

export default function App() {
  const [activeMenu, setActiveMenu] = useState('ホーム');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState('');
  const [employeeId, setEmployeeId] = useState('');
  const [isFirstLogin, setIsFirstLogin] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [userRole, setUserRole] = useState('employee');
  const [showEmployeeRegister, setShowEmployeeRegister] = useState(false);
  const [showDispatchRegister, setShowDispatchRegister] = useState(false);
  const [showVehicleRegister, setShowVehicleRegister] = useState(false);
  const [showSupplyRegister, setShowSupplyRegister] = useState(false);
  const [activeAdminSection, setActiveAdminSection] = useState('');
  const [adminViewMode, setAdminViewMode] = useState('pc');
  const [managementMode, setManagementMode] = useState('');
  const [chatMessage, setChatMessage] = useState('');
  const [currentUser, setCurrentUser] = useState<{name: string, id: string} | null>(null);

  const [dispatchInstructions, setDispatchInstructions] = useState<any[]>([]);

  const [vehicles, setVehicles] = useState([
    { id: '1', category: '1t', number: '京都 100 あ 1234', assignedEmployeeId: '10001' },
    { id: '2', category: '2t', number: '京都 800 か 5678', assignedEmployeeId: '10002' },
    { id: '3', category: '4t', number: '京都 100 い 9012', assignedEmployeeId: '10003' },
    { id: '4', category: '大型', number: '京都 100 う 3456', assignedEmployeeId: '10004' },
  ]);

  const [employees, setEmployees] = useState([
    { id: '10001', name: '山田 太郎', vehicle: '1t - 京都 100 あ 1234', category: '1t' },
    { id: '10002', name: '佐藤 花子', vehicle: '2t - 京都 800 か 5678', category: '2t' },
    { id: '10003', name: '鈴木 一郎', vehicle: '4t - 京都 100 い 9012', category: '4t' },
    { id: '10004', name: '田中 次郎', vehicle: '大型 - 京都 100 う 3456', category: '大型' },
    { id:90001, name: '管理者 A', vehicle: '業務 - デスク', category: '業務' },
  ]);

  const [allRequests, setAllRequests] = useState([
    { id: 1, type: 'ラップ持ち出し', user: '山田太郎', detail: '5本', status: '待機中', date: '2024/05/11' },
    { id: 2, type: '有給休暇', user: '佐藤花子', detail: '5/20', status: '待機中', date: '2024/05/10' },
    { id: 3, type: 'ラップ持ち出し', user: '鈴木一郎', detail: '3本', status: '承諾済み', date: '2024/05/09' },
  ]);

  const [showRequestForm, setShowRequestForm] = useState<{ type: string } | null>(null);
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [regName, setRegName] = useState('');
  const [regEmpId, setRegEmpId] = useState('');
  const [regCategory, setRegCategory] = useState('1t');
  const [requestDetail, setRequestDetail] = useState('');

  const submitRequest = () => {
    if (!requestDetail.trim()) return;
    const newReq = {
      id: Date.now(),
      type: showRequestForm?.type || '一般申請',
      user: employeeId || 'ゲストユーザー',
      detail: requestDetail,
      status: '待機中',
      date: new Date().toLocaleDateString('ja-JP'),
    };
    setAllRequests([newReq, ...allRequests]);
    setShowRequestForm(null);
    setRequestDetail('');
    alert('申請を送信しました。管理者の承認をお待ちください。');
  };

  const submitRegistrationRequest = () => {
    if (!regName.trim() || !regEmpId.trim()) {
      alert('情報を入力してください');
      return;
    }
    const newReq = {
      id: Date.now(),
      type: '入社申請',
      user: regName,
      detail: `社員番号希望: ${regEmpId} / 希望車種: ${regCategory}`,
      status: '待機中',
      date: new Date().toLocaleDateString('ja-JP'),
      metadata: { name: regName, empId: regEmpId, category: regCategory }
    };
    setAllRequests([newReq, ...allRequests]);
    setShowRegistrationForm(false);
    setRegName('');
    setRegEmpId('');
    alert('社員登録の申請を送信しました。管理者の承認後にログイン可能になります。');
  };

  const handleApprove = (req: any) => {
    if (req.type === '入社申請') {
      const vehicle = prompt('配属する車両を入力してください', `${req.metadata.category} - 未割り当て`);
      if (vehicle === null) return;
      
      const newEmployee = {
        id: req.metadata.empId,
        name: req.metadata.name,
        vehicle: vehicle,
        category: req.metadata.category
      };
      setEmployees([...employees, newEmployee]);
      alert(`${req.metadata.name}さんを承認し、社員一覧に追加しました。`);
    }

    setAllRequests(allRequests.map(r => 
      r.id === req.id ? { ...r, status: '承諾済み' } : r
    ));
  };

  const pendingRequests = allRequests.filter(r => r.status === '待機中');
  const approvedRequests = allRequests.filter(r => r.status === '承諾済み');

  const isPcAdminView =
    userRole === 'admin' &&
    isLoggedIn &&
    adminViewMode === 'pc';

  const menuItems = [
    { icon: '🏠', label: 'ホーム' },
    { icon: '💬', label: 'チャット' },
    { icon: '📝', label: '各種申請' },
    { icon: '🔍', label: '点検' },
    { icon: '🗺️', label: 'マップ' },
    ...(userRole === 'admin'
      ? [{ icon: '⚙️', label: '管理' }]
      : []),
  ];

  const [notices, setNotices] = useState([
    {
      title: '安全運転について',
      body: '本日も安全運転をお願いします。',
    },
    {
      title: '車両点検',
      body: '金曜日に車両点検があります。',
    },
  ]);

  const [schedules, setSchedules] = useState([
    '5/15 安全講習',
    '5/20 車両点検',
    '5/25 ミーティング',
  ]);

  const [messages, setMessages] = useState([
    {
      user: '管理者',
      text: '本日も安全運転でお願いします。',
      own: false,
    },
  ]);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div
        className={`bg-white shadow-2xl overflow-hidden border border-gray-200 flex flex-col transition-all duration-300 ${
          isPcAdminView
            ? 'w-full max-w-7xl h-[95vh] rounded-3xl md:flex-row'
            : 'w-full max-w-sm h-[780px] rounded-3xl'
        }`}
      >
        {!isLoggedIn ? (
          <div className="flex flex-col h-full">
            <div className="bg-blue-600 text-white p-8 flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-white mb-4 overflow-hidden flex items-center justify-center">
                <img src="/logo.png" alt="Sato Group Logo" className="w-full h-full object-contain" />
              </div>

              <h1 className="text-2xl font-bold">佐藤グループアプリ</h1>
              <p className="text-sm opacity-80 mt-1">
                Sato Group App
              </p>
            </div>

            <div className="flex-1 flex items-center justify-center p-6 bg-white">
              <div className="w-full space-y-5">
                <input
                  type="text"
                  maxLength={5}
                  value={employeeId}
                  onChange={(e) => setEmployeeId(e.target.value)}
                  placeholder="アルコールチェック番号の頭に１をいれる（5桁）"
                  className="w-full border border-gray-200 rounded-2xl p-4"
                />

                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="パスワード"
                    className="w-full border border-gray-200 rounded-2xl p-4 pr-16"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-blue-600"
                  >
                    {showPassword ? '非表示' : '表示'}
                  </button>
                </div>

                <button
                  onClick={() => {
                    const adminIds = ['90001', '90002', '90003', '90004', '90005'];
                    
                    const user = employees.find(e => String(e.id) === employeeId);

                    if (adminIds.includes(employeeId)) {
                      setUserRole('admin');
                      setIsLoggedIn(true);
                      if (user) setCurrentUser({ name: user.name, id: String(user.id) });
                      else setCurrentUser({ name: '管理者', id: employeeId });
                    } else if (user) {
                      setUserRole('employee');
                      setIsLoggedIn(true);
                      setCurrentUser({ name: user.name, id: String(user.id) });
                    } else {
                      alert('社員番号が見つかりません。新規登録（申請）を行ってください。');
                      return;
                    }

                    if (password === 'initial123') {
                      setIsFirstLogin(true);
                    }
                  }}
                  className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:brightness-95 active:scale-95 transition-all shadow-lg shadow-blue-100"
                >
                  ログイン
                </button>

                <div className="pt-4 border-t border-gray-100 flex flex-col items-center">
                  <p className="text-xs text-gray-400 mb-3">社員未登録の方はこちら</p>
                  <button 
                    onClick={() => setShowRegistrationForm(true)}
                    className="w-full border-2 border-blue-600 text-blue-600 py-3 rounded-2xl font-bold hover:bg-blue-50 active:scale-95 transition-all"
                  >
                    新規登録（申請）
                  </button>
                </div>
              </div>
            </div>

            {showRegistrationForm && (
              <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl w-full max-w-sm p-6 space-y-4 animate-in zoom-in-95">
                  <div className="flex justify-between items-center">
                    <h2 className="text-xl font-bold">新規社員登録申請</h2>
                    <button onClick={() => setShowRegistrationForm(false)}>✕</button>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-[10px] font-bold text-gray-400 uppercase">お名前</label>
                      <input 
                        type="text" 
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        className="w-full border border-gray-200 rounded-xl p-3 mt-1" 
                        placeholder="山田 太郎"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-gray-400 uppercase">希望社員番号（5桁）</label>
                      <input 
                        type="text" 
                        maxLength={5}
                        value={regEmpId}
                        onChange={(e) => setRegEmpId(e.target.value)}
                        className="w-full border border-gray-200 rounded-xl p-3 mt-1" 
                        placeholder="20001"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-gray-400 uppercase">担当車種</label>
                      <select 
                        value={regCategory}
                        onChange={(e) => setRegCategory(e.target.value)}
                        className="w-full border border-gray-200 rounded-xl p-3 mt-1 bg-white"
                      >
                        <option value="1t">1t</option>
                        <option value="2t">2t</option>
                        <option value="4t">4t</option>
                        <option value="大型">大型</option>
                      </select>
                    </div>
                    <button 
                      onClick={submitRegistrationRequest}
                      className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-blue-100"
                    >
                      申請を送信する
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <>
            {isPcAdminView && (
              <div className="hidden md:flex w-72 bg-blue-700 text-white flex-col p-6 space-y-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 rounded-full bg-white overflow-hidden flex items-center justify-center shrink-0">
                    <img src="/logo.png" alt="Logo" className="w-full h-full object-contain" />
                  </div>
                  <h2 className="text-2xl font-bold">管理者画面</h2>
                </div>

                {menuItems.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveMenu(item.label)}
                    className={`flex items-center gap-3 rounded-2xl px-4 py-4 ${
                      item.label === activeMenu
                        ? 'bg-white text-blue-700 font-bold'
                        : 'hover:bg-blue-600'
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                ))}

                <button
                  onClick={() => setIsLoggedIn(false)}
                  className="mt-auto bg-white text-blue-700 rounded-2xl py-3 font-bold"
                >
                  ログアウト
                </button>
              </div>
            )}

            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="bg-blue-600 text-white p-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white overflow-hidden flex items-center justify-center shrink-0">
                    <img src="/logo.png" alt="Logo" className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold leading-tight">佐藤グループアプリ</h1>
                    {currentUser && (
                      <p className="text-[10px] font-bold text-blue-100 mt-0.5">
                        ログイン中: <span className="text-white text-xs">{currentUser.name}</span> 様
                      </p>
                    )}
                  </div>
                </div>

                {!isPcAdminView && (
                  <button
                    onClick={() => setIsLoggedIn(false)}
                    className="bg-white text-blue-600 px-4 py-2 rounded-xl text-sm font-bold"
                  >
                    ログアウト
                  </button>
                )}
              </div>

              {isFirstLogin ? (
                <div className="flex-1 flex items-center justify-center p-6 bg-gray-50">
                  <div className="bg-white rounded-3xl shadow p-6 w-full max-w-md space-y-4">
                    <h2 className="text-2xl font-bold">初回パスワード変更</h2>

                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="新しいパスワード"
                      className="w-full border border-gray-200 rounded-2xl p-4"
                    />

                    <button
                      onClick={() => {
                        setPassword(newPassword);
                        setIsFirstLogin(false);
                      }}
                      className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold"
                    >
                      パスワード変更
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {activeMenu === 'ホーム' && (
                    <div className="flex-1 overflow-y-auto bg-gray-50 p-4 space-y-4">
                      {/* 配車指示通知 (社員向け) */}
                      {userRole === 'employee' && currentUser && (
                        dispatchInstructions
                          .filter(d => String(d.employeeId) === String(currentUser.id))
                          .filter(d => !d.confirmed) // 未確認のみ表示（または確認後もしばらく表示）
                          .map(dispatch => (
                          <div key={dispatch.id} className="bg-cyan-600 text-white rounded-2xl shadow-lg p-5 space-y-3 animate-in slide-in-from-top-4 duration-500">
                            <div className="flex justify-between items-center">
                              <div className="flex items-center gap-2">
                                <span className="text-xl">🚛</span>
                                <h3 className="font-bold text-lg">あなたへの配車指示</h3>
                              </div>
                              <span className="text-[10px] font-bold bg-white/20 px-2 py-1 rounded-full">
                                {dispatch.date.replace(/-/g, '/')}
                              </span>
                            </div>
                            <div className="bg-white/10 rounded-xl p-3 text-sm leading-relaxed border border-white/10">
                              {dispatch.content}
                            </div>
                            {dispatch.image && (
                              <button 
                                onClick={() => {
                                  // シンプルな画像拡大デモ用
                                  alert("画像を拡大表示します（デモ）");
                                }}
                                className="w-full h-32 bg-white/20 rounded-xl overflow-hidden border border-white/20 relative group"
                              >
                                <img src={dispatch.image} alt="指示画像" className="w-full h-full object-cover group-active:scale-105 transition-transform" />
                                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                  <span className="text-xs font-bold">タップで拡大</span>
                                </div>
                              </button>
                            )}
                            <button 
                              onClick={() => {
                                setDispatchInstructions(dispatchInstructions.map(d => 
                                  d.id === dispatch.id ? { ...d, confirmed: true, confirmedAt: new Date().toISOString() } : d
                                ));
                                alert("指示を確認しました。安全運転でお願いします！");
                              }}
                              className="w-full bg-white text-cyan-700 py-3 rounded-xl font-bold text-sm shadow-sm active:scale-95 transition-all"
                            >
                              確認しました
                            </button>
                          </div>
                        ))
                      )}

                      <div className="bg-white rounded-2xl shadow p-4">
                        <div className="flex justify-between items-center mb-4">
                          <h3 className="font-bold text-lg">お知らせ</h3>

                          {userRole === 'admin' && (
                            <button
                              onClick={() => setActiveMenu('管理')}
                              className="text-blue-600 font-bold text-sm"
                            >
                              管理画面へ
                            </button>
                          )}
                        </div>

                        <div className="space-y-3">
                          {notices.map((notice, index) => (
                            <div
                              key={index}
                              className="border-l-4 border-blue-500 bg-blue-50 rounded-xl p-3"
                            >
                              <p className="font-bold">{notice.title}</p>
                              <p className="text-sm text-gray-600">
                                {notice.body}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="bg-white rounded-2xl shadow p-4">
                        <div className="flex justify-between items-center mb-4">
                          <h3 className="font-bold text-lg">2026年 5月</h3>
                          <span className="text-[10px] font-bold bg-blue-50 text-blue-600 px-2 py-1 rounded-full uppercase tracking-widest">Calendar</span>
                        </div>

                        <CalendarGrid schedules={schedules} />
                      </div>
                    </div>
                  )}

                  {activeMenu === '管理' && userRole === 'admin' && (
                    <div className="flex-1 overflow-y-auto bg-gray-50 p-4 space-y-4">
                      <div className="bg-white rounded-2xl shadow p-5">
                        <div className="flex justify-between items-center mb-5">
                          <h2 className="text-xl font-bold">管理メニュー</h2>

                          <div className="flex gap-2">
                            <button
                              onClick={() => setAdminViewMode('mobile')}
                              className={`px-3 py-2 rounded-xl text-sm font-bold ${adminViewMode === 'mobile' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
                            >
                              モバイル
                            </button>

                            <button
                              onClick={() => setAdminViewMode('pc')}
                              className={`px-3 py-2 rounded-xl text-sm font-bold ${adminViewMode === 'pc' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
                            >
                              PC
                            </button>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <button
                            onClick={() => {
                              setActiveAdminSection(activeAdminSection === 'アプリ' ? '' : 'アプリ');
                              setManagementMode(managementMode === 'アプリ' ? '' : 'アプリ');
                              setShowEmployeeRegister(false);
                              setShowVehicleRegister(false);
                              setShowSupplyRegister(false);
                            }}
                            className="w-full bg-green-600 text-white rounded-2xl p-4 font-bold text-left"
                          >
                            アプリ
                          </button>

                          {managementMode === 'アプリ' && (
                            <AppManage
                              notices={notices}
                              setNotices={setNotices}
                              schedules={schedules}
                              setSchedules={setSchedules}
                            />
                          )}

                          <button
                            onClick={() => {
                              setActiveAdminSection(activeAdminSection === '申請' ? '' : '申請');
                              setManagementMode(managementMode === '申請' ? '' : '申請');
                              setShowEmployeeRegister(false);
                              setShowVehicleRegister(false);
                              setShowSupplyRegister(false);
                            }}
                            className="w-full bg-orange-500 text-white rounded-2xl p-4 font-bold text-left"
                          >
                            申請
                          </button>

                          {managementMode === '申請' && (
                            <RequestManage 
                              requests={pendingRequests} 
                              approvedRequests={approvedRequests}
                              onApprove={handleApprove}
                            />
                          )}

                          <button
                            onClick={() => {
                              setActiveAdminSection(activeAdminSection === '配車' ? '' : '配車');
                              setManagementMode(managementMode === '配車' ? '' : '配車');
                              setShowEmployeeRegister(false);
                              setShowVehicleRegister(false);
                              setShowSupplyRegister(false);
                            }}
                            className="w-full bg-cyan-600 text-white rounded-2xl p-4 font-bold text-left"
                          >
                            配車
                          </button>

                          {managementMode === '配車' && (
                            <DispatchManage 
                              employees={employees} 
                              instructions={dispatchInstructions}
                              onSend={(newDispatch) => {
                                setDispatchInstructions([newDispatch, ...dispatchInstructions]);
                              }}
                            />
                          )}

                          <button
                            onClick={() => {
                              const nextState = !showEmployeeRegister;
                              setShowEmployeeRegister(nextState);
                              setShowVehicleRegister(false);
                              setShowSupplyRegister(false);
                              setManagementMode('');
                              setActiveAdminSection(nextState ? '社員' : '');
                            }}
                            className="w-full bg-blue-600 text-white rounded-2xl p-4 font-bold text-left"
                          >
                            社員
                          </button>

                          {showEmployeeRegister && <EmployeeManage employees={employees} />}

                          <button
                            onClick={() => {
                              const nextState = !showVehicleRegister;
                              setShowVehicleRegister(nextState);
                              setShowEmployeeRegister(false);
                              setShowSupplyRegister(false);
                              setManagementMode('');
                              setActiveAdminSection(nextState ? '車両' : '');
                            }}
                            className="w-full bg-gray-700 text-white rounded-2xl p-4 font-bold text-left"
                          >
                            車両
                          </button>

                          {showVehicleRegister && (
                            <VehicleManage 
                              employees={employees} 
                              onRegister={(newVehicle) => {
                                setVehicles([...vehicles, newVehicle]);
                                // もし社員が選択されていれば、社員側のデータも更新する（デモ用ロジック）
                                if (newVehicle.assignedEmployeeId) {
                                  setEmployees(employees.map(emp => 
                                    String(emp.id) === String(newVehicle.assignedEmployeeId)
                                      ? { ...emp, vehicle: `${newVehicle.category} - ${newVehicle.number}` }
                                      : emp
                                  ));
                                }
                              }}
                            />
                          )}

                          <button
                            onClick={() => {
                              const nextState = !showSupplyRegister;
                              setShowSupplyRegister(nextState);
                              setShowEmployeeRegister(false);
                              setShowVehicleRegister(false);
                              setManagementMode('');
                              setActiveAdminSection(nextState ? '備品' : '');
                             }}
                             className="w-full bg-purple-600 text-white rounded-2xl p-4 font-bold text-left"
                           >
                             備品
                           </button>

                          {showSupplyRegister && <SupplyManage />}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeMenu === '各種申請' && (
                    <div className="flex-1 overflow-y-auto bg-gray-50 p-4 space-y-4">
                      {showRequestForm ? (
                        <div className="bg-white rounded-2xl shadow p-6 space-y-4 animate-in fade-in slide-in-from-bottom-4">
                          <div className="flex justify-between items-center">
                            <h2 className="text-xl font-bold text-gray-800">{showRequestForm.type}の申請</h2>
                            <button onClick={() => setShowRequestForm(null)} className="text-gray-400">✕</button>
                          </div>
                          <div className="space-y-3">
                            <label className="text-xs font-bold text-gray-400">詳細情報</label>
                            {showRequestForm.type === 'ラップ持ち出し' ? (
                              <div className="space-y-4">
                                <p className="text-center text-sm font-bold text-blue-600">使用本数を選択してください</p>
                                <div className="flex gap-4 justify-center py-2">
                                  {['1', '2', '3'].map((num) => (
                                    <button
                                      key={num}
                                      onClick={() => setRequestDetail(num)}
                                      className={`w-16 h-16 rounded-full text-2xl font-bold transition-all shadow-md ${
                                        requestDetail === num
                                          ? 'bg-blue-600 text-white scale-110'
                                          : 'bg-white text-blue-600 border-2 border-blue-100 hover:bg-blue-50'
                                      }`}
                                    >
                                      {num}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            ) : (
                              <textarea
                                value={requestDetail}
                                onChange={(e) => setRequestDetail(e.target.value)}
                                placeholder="理由や期間を入力"
                                rows={4}
                                className="w-full border border-gray-200 rounded-2xl p-4 text-sm"
                              />
                            )}
                            <button
                              onClick={submitRequest}
                              className="w-full bg-blue-600 text-white rounded-2xl py-4 font-bold shadow-lg shadow-blue-200"
                            >
                              申請を送信
                            </button>
                            <button
                              onClick={() => setShowRequestForm(null)}
                              className="w-full text-gray-500 font-bold py-2 text-sm"
                            >
                              戻る
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="bg-white rounded-2xl shadow p-5 space-y-4">
                          <h2 className="text-xl font-bold text-gray-800">各種申請</h2>

                          <button 
                            onClick={() => {
                              setShowRequestForm({ type: 'ラップ持ち出し' });
                              setRequestDetail('');
                            }}
                            className="w-full bg-blue-600 text-white rounded-2xl p-5 text-left shadow hover:brightness-95 active:scale-95 transition-all"
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-bold text-lg">ラップ持ち出し</p>
                              </div>
                              <span className="text-2xl">📦</span>
                            </div>
                          </button>

                          <button 
                            onClick={() => {
                              setShowRequestForm({ type: '有給休暇' });
                              setRequestDetail('');
                            }}
                            className="w-full bg-green-600 text-white rounded-2xl p-5 text-left shadow hover:brightness-95 active:scale-95 transition-all"
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-bold text-lg">有給休暇</p>
                              </div>
                              <span className="text-2xl">🗓️</span>
                            </div>
                          </button>

                          <div className="pt-4 border-t border-gray-100">
                            <p className="text-xs font-bold text-gray-400 mb-2">自分の申請状況</p>
                            <div className="space-y-2">
                              {allRequests.filter(r => r.user === employeeId).slice(0, 3).map(req => (
                                <div key={req.id} className="flex justify-between items-center bg-gray-50 p-3 rounded-xl border border-gray-100">
                                  <div>
                                    <p className="text-xs font-bold">{req.type}</p>
                                    <p className="text-[10px] text-gray-400">{req.date}</p>
                                  </div>
                                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                    req.status === '待機中' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'
                                  }`}>
                                    {req.status}
                                  </span>
                                </div>
                              ))}
                              {allRequests.filter(r => r.user === employeeId).length === 0 && (
                                <p className="text-xs text-gray-400 italic">申請履歴はありません</p>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {activeMenu === '点検' && (
                    <div className="flex-1 flex items-center justify-center bg-gray-50 p-4">
                       <div className="text-center space-y-2">
                          <p className="text-4xl">🔍</p>
                          <p className="font-bold text-gray-700">運行前点検</p>
                          <p className="text-gray-400 italic">準備中</p>
                       </div>
                    </div>
                  )}

                  {activeMenu === 'マップ' && (
                    <div className="flex-1 flex items-center justify-center bg-gray-50 p-4">
                       <div className="text-center space-y-2">
                          <p className="text-4xl">🗺️</p>
                          <p className="font-bold text-gray-700">車両位置情報</p>
                          <p className="text-gray-400 italic">準備中</p>
                       </div>
                    </div>
                  )}

                  {activeMenu === 'チャット' && (
                    <div className="flex-1 flex flex-col bg-gray-100">
                      <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {messages.map((message, index) => (
                          <div
                            key={index}
                            className={`flex ${message.own ? 'justify-end' : 'justify-start'}`}
                          >
                            <div
                              className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm ${
                                message.own
                                  ? 'bg-blue-600 text-white'
                                  : 'bg-white text-gray-800'
                              }`}
                            >
                              <p className="text-xs opacity-70 mb-1">
                                {message.user}
                              </p>
                              <p>{message.text}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="bg-white border-t p-3 flex gap-2">
                        <input
                          type="text"
                          value={chatMessage}
                          onChange={(e) => setChatMessage(e.target.value)}
                          placeholder="メッセージ入力"
                          className="flex-1 border border-gray-200 rounded-2xl px-4 py-3"
                        />

                        <button
                          onClick={() => {
                            if (!chatMessage.trim()) return;

                            setMessages([
                              ...messages,
                              {
                                user: '山田太郎',
                                text: chatMessage,
                                own: true,
                              },
                            ]);

                            setChatMessage('');
                          }}
                          className="bg-blue-600 text-white px-5 rounded-2xl font-bold"
                        >
                          送信
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}

              {!isPcAdminView && (
                <div className={`border-t bg-white grid p-2 ${menuItems.length > 5 ? 'grid-cols-6' : 'grid-cols-5'}`}>
                  {menuItems.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveMenu(item.label)}
                      className={`flex flex-col items-center justify-center rounded-2xl py-2 text-[10px] ${
                        item.label === activeMenu
                          ? 'bg-blue-100 text-blue-700 font-bold'
                          : 'text-gray-400'
                      }`}
                    >
                      <div className="text-lg mb-0.5">{item.icon}</div>
                      <span className="truncate w-full text-center">{item.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

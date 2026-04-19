import { useState } from 'react';
import Input from './UI/Input';
import Button from './UI/Button';
import UserAdd from './UI/UserAdd';

export default function CreateAccount() {
  const [inputData, setInputData] = useState('');
  const [accounts, setAccounts] = useState([]);
  const [editId, setEditId] = useState(null);
  
  
  const defaultCategories = ['SAVINGS', 'DAILY EXPENSE'];
  const [categories, setCategories] = useState(['SAVINGS', 'DAILY EXPENSE']);
  const [selectedCategory, setSelectedCategory] = useState('SAVINGS');
  
  
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [newCategoryInput, setNewCategoryInput] = useState('');

  
  const handleAction = () => {
    if (inputData.trim() === "") return;

    if (editId) {
      const updatedAccounts = accounts.map((acc) =>
        acc.id === editId ? { ...acc, userName: inputData, category: selectedCategory } : acc
      );
      setAccounts(updatedAccounts);
      setEditId(null);
    } else {
      const newAccount = {
        id: Date.now(),
        userName: inputData,
        category: selectedCategory
      };
      setAccounts([newAccount, ...accounts]);
    }

    setInputData('');
    setSelectedCategory('SAVINGS'); 
  };

  
  const handleAddNewCategory = () => {
    if (newCategoryInput.trim() !== "") {
      const formatted = newCategoryInput.toUpperCase();
      if (!categories.includes(formatted)) {
        setCategories([...categories, formatted]);
        setSelectedCategory(formatted);
      }
      setNewCategoryInput('');
      setShowAddCategory(false);
    }
  };

  
  const deleteCategory = (catToDelete) => {
    if (defaultCategories.includes(catToDelete)) return;
    const updated = categories.filter(cat => cat !== catToDelete);
    setCategories(updated);
    if (selectedCategory === catToDelete) setSelectedCategory('SAVINGS');
  };

  
  const handleDeleteAccount = (id) => {
    setAccounts(accounts.filter(acc => acc.id !== id));
  };

  
  const handleEditAccount = (account) => {
    setInputData(account.userName);
    setSelectedCategory(account.category);
    setEditId(account.id);
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gray-100/50 p-4 font-sans">
      <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 w-full max-w-md">
        
        <div className="mb-8 text-left">
          <h2 className="text-3xl font-bold text-gray-700">Create Account</h2>
          <p className="text-[10px] font-bold text-gray-400 tracking-widest mt-1 uppercase">NEW LEDGER ENTRY</p>
        </div>

        <div className="space-y-6">
          
          <Input 
            onChange={(e) => setInputData(e.target.value)} 
            value={inputData} 
            label="ACCOUNT NAME" 
            placeholder="e.g. Office Petty Cash" 
          />
          
          
          <div>
            <div className='flex justify-between items-center mb-2'>
              <label className='text-xs text-gray-400 font-bold uppercase'>Category</label>
              <button 
                onClick={() => setShowAddCategory(!showAddCategory)}
                className='text-[10px] text-black-500 font-bold hover:underline'
              >
                {showAddCategory ? "- CANCEL" : "+ ADD NEW"}
              </button>
            </div>

            
            {showAddCategory && (
              <div className='flex gap-2 mb-4 animate-in fade-in duration-300'>
                <input 
                  type="text"
                  value={newCategoryInput}
                  onChange={(e) => setNewCategoryInput(e.target.value)}
                  placeholder="New Category..."
                  className='flex-1 p-2 text-xs border border-gray-200 rounded-md outline-none focus:border-black'
                />
                <button 
                  onClick={handleAddNewCategory}
                  className='bg-black text-white text-[10px] px-3 py-2 rounded-md font-bold'
                >
                  ADD
                </button>
              </div>
            )}

            
            <div className='w-full flex gap-3 mb-3'>
              {defaultCategories.map((cat) => (
                <Button 
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  variant={selectedCategory === cat ? 'primary' : 'outline'}
                  className="flex-1"
                >
                  {cat}
                </Button>
              ))}
            </div>

            
            <div className='w-full flex flex-wrap gap-2'>
              {categories.filter(cat => !defaultCategories.includes(cat)).map((cat) => (
                <div key={cat} className="relative group flex-1 min-w-25">
                   <Button
                    onClick={() => setSelectedCategory(cat)}
                    variant={selectedCategory === cat ? 'primary' : 'outline'}
                    className="py-2 text-[10px]!"
                  >
                    {cat}
                  </Button>
                  <button
                    onClick={(e) => { e.stopPropagation(); deleteCategory(cat); }}
                    className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-4 h-4 text-[8px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>

          
          <Button onClick={handleAction} className="mt-4">
            {editId ? "UPDATE ACCOUNT" : "CREATE ACCOUNT"}
          </Button>
        </div>

        
        <div className="mt-8 space-y-2">
          {accounts.map((account) => (
            <UserAdd 
              key={account.id} 
              name={account.userName} 
              category={account.category}
              onEdit={() => handleEditAccount(account)} 
              onDelete={() => handleDeleteAccount(account.id)} 
            />
          ))}
        </div>

      </div>
    </div>
  );
}
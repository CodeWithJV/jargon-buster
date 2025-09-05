// Add this component to your src/components/ directory
// UnderstandAllButton.tsx

import React, { useContext } from 'react';
import { TermContext } from '../context/TermContext';
import { CheckCircle } from 'lucide-react';

const UnderstandAllButton: React.FC = () => {
  const { terms, setTerms } = useContext(TermContext);
  
  // Count how many terms are not yet understood
  const ununderstoodCount = terms.filter(term => !term.understood).length;
  
  const handleUnderstandAll = async () => {
    try {
      // Call the new API endpoint
      const response = await fetch('/api/terms/understand-all', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Failed to mark all terms as understood');
      }

      const updatedTerms = await response.json();
      
      // Update local state with the updated terms
      setTerms(updatedTerms);
      
    } catch (error) {
      console.error('Error marking all terms as understood:', error);
      // You might want to show a toast/notification here
      alert('Failed to mark all terms as understood. Please try again.');
    }
  };

  // Don't show the button if all terms are already understood
  if (ununderstoodCount === 0) {
    return null;
  }

  return (
    <button
      onClick={handleUnderstandAll}
      className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors duration-200 font-medium"
      title={`Mark all ${ununderstoodCount} terms as understood`}
    >
      <CheckCircle size={20} />
      Understand All ({ununderstoodCount})
    </button>
  );
};

export default UnderstandAllButton;
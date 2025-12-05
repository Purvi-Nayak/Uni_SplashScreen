import { useState, useEffect } from 'react';
import { useRoute, RouteProp } from '@react-navigation/native';

type SearchTutorialParams = {
  searchTutorial: {
    searchQuery?: string;
    selectedCategories?: string[];
  };
};

export const useSearch = () => {
  const route = useRoute<RouteProp<SearchTutorialParams, 'searchTutorial'>>();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [searchResults, setSearchResults] = useState<any[]>([]);

  useEffect(() => {
    // Set initial values from navigation params
    if (route.params?.searchQuery) {
      setSearchQuery(route.params.searchQuery);
    }
    if (route.params?.selectedCategories) {
      setSelectedCategories(route.params.selectedCategories);
    }

    // Simulate search results based on query
    if (route.params?.searchQuery) {
      performSearch(route.params.searchQuery);
    }
  }, [route.params]);

  const performSearch = (query: string) => {
    // Mock search results - replace with actual API call
    const mockResults = [
      {
        id: 1,
        title: `${query} Event 1`,
        location: 'Downtown Arena',
        date: 'March 25, 2025',
        image: 'https://picsum.photos/300/200?random=1',
      },
      {
        id: 2,
        title: `${query} Festival`,
        location: 'City Park',
        date: 'March 30, 2025',
        image: 'https://picsum.photos/300/200?random=2',
      },
      {
        id: 3,
        title: `${query} Experience`,
        location: 'Convention Center',
        date: 'April 5, 2025',
        image: 'https://picsum.photos/300/200?random=3',
      },
    ];
    setSearchResults(mockResults);
  };

  return {
    searchQuery,
    setSearchQuery,
    selectedCategories,
    setSelectedCategories,
    searchResults,
    performSearch,
  };
};
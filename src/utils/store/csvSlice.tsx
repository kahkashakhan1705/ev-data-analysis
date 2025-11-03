import React, { createContext, useContext, useState, useEffect } from 'react';
import Papa from 'papaparse';

// Define the shape of the data you expect to store in context
export interface CsvData {
  [key: string]: string; // Replace with more specific fields if necessary
}

interface DataContextType {
  data: CsvData[];
  loading: boolean;
}

const defaultContextValue: DataContextType = {
  data: [],
  loading: true,
};

// Create a context with a default value
const DataContext = createContext<DataContextType>(defaultContextValue);

export const useData = () => {
  return useContext(DataContext);
};

export const DataProvider = ({ children }) => {
  const [data, setData] = useState<CsvData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch('/data.csv');
      const csvText = await response.text();

      Papa.parse(csvText, {
        header: true,
        skipEmptyLines: true,
        complete: (result) => {
          setData(result.data);
          setLoading(false);
        },
        error: (error) => {
          console.error('Error parsing CSV:::', error);
          setLoading(false);
        },
      });
    };

    fetchData();
  }, []);

  return (
    <DataContext.Provider value={{ data, loading }}>
      {children}
    </DataContext.Provider>
  );
};

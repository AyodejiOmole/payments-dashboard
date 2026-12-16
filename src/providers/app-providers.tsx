"use client";

import { Provider as ChakraProvider } from '@/components/ui/provider';
import { QueryProvider} from './query-provider';

export function AppProviders({ children }: { children: React.ReactNode }) {
    return (
        <ChakraProvider>
            <QueryProvider>
                {children}
            </QueryProvider>
        </ChakraProvider>
    );
}
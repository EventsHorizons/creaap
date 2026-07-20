import { useCallback, useMemo, useState, useEffect } from 'react';

import {

  View,

  StyleSheet,

  ScrollView,

  KeyboardAvoidingView,

  Platform,

} from 'react-native';

import { useRouter, useLocalSearchParams } from 'expo-router';

import { Screen } from '@design-system/components/ScreenHeader';

import { BackButton } from '@design-system/components/BackButton';

import { SearchField } from '@features/search/presentation/components/SearchField';

import { SearchDiscoverPanel } from '@features/search/presentation/components/SearchDiscoverPanel';

import { SearchResultsPanel } from '@features/search/presentation/components/SearchResultsPanel';

import { SearchFilterBar } from '@features/search/presentation/components/SearchFilterBar';

import { SearchActiveFilters } from '@features/search/presentation/components/SearchActiveFilters';

import { SearchFilterSheet } from '@features/search/presentation/components/SearchFilterSheet';

import { SearchAutocompleteList } from '@features/search/presentation/components/SearchAutocompleteList';

import { useDebouncedValue } from '@shared/hooks/useDebouncedValue';

import { useSearch, useSearchDiscover, useSearchAutocomplete } from '@features/search/infrastructure/queries/useSearch';

import { useRecentSearches } from '@features/search/infrastructure/queries/useRecentSearches';

import { useTheme } from '@design-system/theme/ThemeContext';

import { layout } from '@design-system/theme';

import type { ColorPalette } from '@design-system/theme/palettes';

import {

  EMPTY_SEARCH_FILTERS,

  hasActiveFilters,

  toSearchFilters,

  type SearchFilterState,

} from '@features/search/presentation/components/searchFilters';



interface SearchScreenContentProps {

  showBack?: boolean;

}



export function SearchScreenContent({ showBack = false }: SearchScreenContentProps) {

  const router = useRouter();

  const params = useLocalSearchParams<{ q?: string }>();

  const { colors } = useTheme();

  const styles = useMemo(() => createStyles(colors), [colors]);



  const [query, setQuery] = useState(params.q?.toString() ?? '');

  const [filters, setFilters] = useState<SearchFilterState>(EMPTY_SEARCH_FILTERS);

  const [filterSheetOpen, setFilterSheetOpen] = useState(false);

  const [draftFilters, setDraftFilters] = useState<SearchFilterState>(EMPTY_SEARCH_FILTERS);

  const [focused, setFocused] = useState(false);



  useEffect(() => {

    if (params.q) setQuery(params.q.toString());

  }, [params.q]);



  const debouncedQuery = useDebouncedValue(query, 220);

  const trimmed = debouncedQuery.trim();

  const showResults = trimmed.length > 0 || hasActiveFilters(filters);

  const apiFilters = useMemo(() => toSearchFilters(trimmed, filters), [trimmed, filters]);



  const { recent, add, remove, clear } = useRecentSearches();

  const discoverQuery = useSearchDiscover(!showResults);

  const searchQuery = useSearch(apiFilters, showResults);

  const autocompleteQuery = useSearchAutocomplete(query, focused && query.trim().length >= 2 && !showResults);



  const handleSelectQuery = useCallback(

    (value: string) => {

      setQuery(value);

      setFocused(false);

      if (value.trim()) void add(value);

    },

    [add],

  );



  const handleSubmit = useCallback(() => {

    setFocused(false);

    if (query.trim()) void add(query);

  }, [add, query]);



  const handleProfile = useCallback(

    (username: string) => {

      setFocused(false);

      if (query.trim()) void add(query);

      router.push(`/profile/${username}`);

    },

    [add, query, router],

  );



  const handleRemoveFilter = useCallback((key: keyof SearchFilterState) => {

    setFilters((prev) => {

      const next = { ...prev };

      delete next[key];

      return next;

    });

  }, []);



  const handleClearFilters = useCallback(() => {

    setFilters(EMPTY_SEARCH_FILTERS);

  }, []);



  const handleClearAll = useCallback(() => {

    setQuery('');

    setFilters(EMPTY_SEARCH_FILTERS);

  }, []);



  const handleCategory = useCallback((discipline: string) => {

    setFilters({ discipline });

  }, []);



  const discoverData = discoverQuery.data;



  return (

    <Screen edges={['top']}>

      <KeyboardAvoidingView

        style={styles.flex}

        behavior={Platform.OS === 'ios' ? 'padding' : undefined}

      >

        <View style={styles.topBar}>

          {showBack ? <BackButton fallback="/(tabs)/discover" /> : null}

          <SearchField

            value={query}

            onChangeText={setQuery}

            onClear={handleClearAll}

            onSubmitEditing={handleSubmit}

            onFocus={() => setFocused(true)}

            onBlur={() => setTimeout(() => setFocused(false), 200)}

          />

        </View>



        <SearchFilterBar

          filters={filters}

          onChange={(patch) => setFilters((prev) => ({ ...prev, ...patch }))}

          onOpenSheet={() => {

            setDraftFilters(filters);

            setFilterSheetOpen(true);

          }}

        />



        <SearchActiveFilters

          filters={filters}

          onRemove={handleRemoveFilter}

          onClearAll={handleClearFilters}

        />



        <SearchAutocompleteList

          data={autocompleteQuery.data}

          visible={focused && query.trim().length >= 2 && !showResults}

          onSelectQuery={handleSelectQuery}

          onSelectProfile={handleProfile}

        />



        <ScrollView

          keyboardShouldPersistTaps="handled"

          showsVerticalScrollIndicator={false}

          contentContainerStyle={styles.scroll}

        >

          {showResults ? (

            <SearchResultsPanel

              data={searchQuery.data}

              isLoading={searchQuery.isFetching}

              query={trimmed}

              sortBy={filters.sortBy}

              onProfile={handleProfile}

              onSelectTag={handleSelectQuery}

              onClearFilters={handleClearFilters}

            />

          ) : (

            <SearchDiscoverPanel

              recent={recent}

              featured={discoverData?.people ?? []}

              suggestions={discoverData?.suggestions ?? []}

              onSelectQuery={handleSelectQuery}

              onRemoveRecent={remove}

              onClearRecent={clear}

              onProfile={handleProfile}

              onSelectCategory={handleCategory}

            />

          )}

        </ScrollView>

      </KeyboardAvoidingView>



      <SearchFilterSheet

        visible={filterSheetOpen}

        filters={draftFilters}

        onChange={setDraftFilters}

        onClose={() => setFilterSheetOpen(false)}

        onApply={() => {

          setFilters(draftFilters);

          setFilterSheetOpen(false);

        }}

      />

    </Screen>

  );

}



function createStyles(colors: ColorPalette) {

  return StyleSheet.create({

    flex: { flex: 1 },

    topBar: {

      flexDirection: 'row',

      alignItems: 'center',

      gap: layout.space.sm,

      paddingHorizontal: layout.space.md,

      paddingTop: layout.space.sm,

      paddingBottom: layout.space.sm,

      borderBottomWidth: 1,

      borderBottomColor: colors.border.subtle,

    },

    scroll: {

      paddingTop: layout.space.md,

      paddingBottom: layout.space['2xl'],

    },

  });

}



import {
    StyleSheet,
    TextInput,
    TextInputProps,
    useColorScheme,
} from 'react-native';
import React, {useState} from 'react';
import {Colors} from 'react-native/Libraries/NewAppScreen';
import {useTopHeadLinesContext} from '@/customHooks/TopHeadlinesContext.tsx';

const SearchInput:React.FC<TextInputProps> = ({style, ...rest}) => {
    const topHeadlines = useTopHeadLinesContext();
    const [searchValue, setSearchValue] = useState('');

    const isDarkMode = useColorScheme() === 'dark';

    const colorStyles = {
        backgroundColor: isDarkMode ? Colors.darker : Colors.lighter,
        color: isDarkMode ? Colors.lighter : Colors.darker,
    };

    return (
        <TextInput
            style={StyleSheet.flatten([styles.input ,colorStyles, style])}
            {...rest}
            submitBehavior="blurAndSubmit"
            returnKeyType="search"
            placeholder="Search"
            onChangeText={setSearchValue}
            value={searchValue}
            onSubmitEditing={()=>topHeadlines?.setQuery(searchValue)}
        />
    );
};

const styles = StyleSheet.create({
    input: {
        fontSize: 16,
        borderWidth: 0,
        outlineWidth: 0,
        borderRadius: 5,
        paddingHorizontal: 10,
        paddingVertical: 5,
    },
});

export default SearchInput;

import React from 'react';
import {
    SafeAreaView,
    useColorScheme,
    ViewStyle,
} from 'react-native';
import {Colors} from 'react-native/Libraries/NewAppScreen';
import SearchInput from '@/futures/SearchInput.tsx';
import CardList from '@/futures/CardList.tsx';
import CategorySelect from '@/futures/categorySelect.tsx';

const Home: React.FC = () => {

    const isDarkMode = useColorScheme() === 'dark';

    const backGroundColor: ViewStyle = {
        backgroundColor: isDarkMode ? Colors.darker : Colors.lighter,
        flex: 1,
    };

    return (
        <SafeAreaView style={backGroundColor}>
            <SearchInput />
            <CategorySelect/>
            <CardList/>
        </SafeAreaView>
    );
};

export default Home;

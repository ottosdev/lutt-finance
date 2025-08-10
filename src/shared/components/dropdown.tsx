import { StyleSheet, Text, View } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { AntDesign } from '@expo/vector-icons';

type CustomDropDownProps = {
  data: { label: string; value: string }[];
  value: string | null;
  setValue: (value: any) => void;
  isFocus: boolean;
  setIsFocus: (focus: boolean) => void;
  error?: string;
  label: string;
};

export function CustomDropDown({
  data,
  value,
  setValue,
  isFocus,
  setIsFocus,
  error,
  label
}: CustomDropDownProps) {
  return (
    <View className='gap-2'>
      <Text className="text-lg font-medium">{label}</Text>
      <Dropdown
        style={[
          styles.dropdown,
          isFocus && { borderColor: 'black' },
          error && { borderColor: 'red' },
        ]}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        data={data}
        search
        maxHeight={300}
        labelField="label"
        valueField="value"
        placeholder={!isFocus ? 'Selecione um item' : '...'}
        searchPlaceholder="Pesquisar..."
        value={value}
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onChange={(item) => {
          setValue(item.value);
          setIsFocus(false);
        }}
        renderLeftIcon={() => (
          <AntDesign
            style={styles.icon}
            color={isFocus ? 'black' : 'black'}
            name="Safety"
            size={20}
          />
        )}
      />
      {error && <Text className="text-xs text-red-500">{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    padding: 16,
  },
  dropdown: {
    height: 50,
    borderColor: 'gray',
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  icon: {
    marginRight: 5,
  },
  label: {
    position: 'absolute',
    backgroundColor: 'white',
    left: 22,
    top: 8,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 14,
  },
  placeholderStyle: {
    fontSize: 16,
  },
  selectedTextStyle: {
    fontSize: 16,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
});

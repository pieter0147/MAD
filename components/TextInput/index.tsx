import {TextInput as Input, Text, StyleSheet} from 'react-native';

const TextInput = ({placeholder, label, value, onChangeText, ...rest}) => {
  // Fungsi untuk memfilter input agar hanya angka
  const handleChange = text => {
    const filteredText = text.replace(/[^0-9]/g, '');
    onChangeText && onChangeText(filteredText);
  };

  return (
    <>
      <Text style={styles.label}>{label}</Text>
      <Input style={styles.input} placeholder={placeholder} {...rest} />
    </>
  );
};

export default TextInput;

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: 'black',
    borderRadius: 5,
    height: 45,
    paddingHorizontal: 10,
    marginBottom: 20,
    fontSize: 14,
    color: 'black',
  },
  label: {
    fontWeight: 'bold',
    fontSize: 18,
  },
});

import { StyleSheet, Text, View } from 'react-native';

export default function HCTProfileCard() {
  return (
    <View style={hctDesign.hctProfileWrapper}>
      <Text style={hctDesign.hctHeaderTitle}>Student Profile</Text>

      <Text style={hctDesign.hctFieldLabel}>Name:</Text>
      <Text style={hctDesign.hctFieldInfo}>Hera Chelsy Thea P. Lo</Text>

      <Text style={hctDesign.hctFieldLabel}>Age:</Text>
      <Text style={hctDesign.hctFieldInfo}>20</Text>

      <Text style={hctDesign.hctFieldLabel}>Course/Year/Section:</Text>
      <Text style={hctDesign.hctFieldInfo}>BS Computer Science, 3rd Year, Section 3</Text>

      <Text style={hctDesign.hctFieldLabel}>About Me:</Text>
      <Text style={hctDesign.hctFieldInfo}>
        I love reading books and manhwa, and I spend a lot of my free time
        scrolling online for new ideas. What I enjoy most is designing
        front-end interfaces and turning ideas into clean, good-looking screens.
      </Text>

      <Text style={hctDesign.hctFieldLabel}>Achievements:</Text>
      <Text style={hctDesign.hctFieldInfo}>- With Honors (Grade 5 to Senior High School)</Text>
      <Text style={hctDesign.hctFieldInfo}>- Senior High School Graduate</Text>
      <Text style={hctDesign.hctFieldInfo}>- Quiz Bee Champion (2019-2020)</Text>
      <Text style={hctDesign.hctFieldInfo}>- Assistant Secretary, UFY-SC (1 Semester)</Text>

      <Text style={hctDesign.hctFieldLabel}>Skills:</Text>
      <Text style={hctDesign.hctFieldInfo}>- Front-End Design</Text>
      <Text style={hctDesign.hctFieldInfo}>- HTML and CSS</Text>
      <Text style={hctDesign.hctFieldInfo}>- JavaScript</Text>
      <Text style={hctDesign.hctFieldInfo}>- React Native</Text>
      <Text style={hctDesign.hctFieldInfo}>- UI/UX Design</Text>
    </View>
  );
}

const hctDesign = StyleSheet.create({
  hctProfileWrapper: {
    flex: 1,
    backgroundColor: '#F2F2F2',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  hctHeaderTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  hctFieldLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 12,
  },
  hctFieldInfo: {
    fontSize: 14,
    color: '#333333',
  },
});
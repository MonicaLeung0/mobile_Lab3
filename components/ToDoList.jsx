import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function ToDoList({ tasks }) {
  return (
    <View style={styles.list}>
      {tasks.map((task, index) => (
        <Text key={index} style={styles.taskItem}>
          ☐ {task}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    width: '50%',
  },
  taskItem: {
    fontSize: 18,
    marginVertical: 8,
    padding: 10,
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
  },
});

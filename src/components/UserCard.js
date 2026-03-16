import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const UserCard = ({ user, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.cardContent}>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.text}>{user.email}</Text>
        <Text style={styles.text}>{user.phone}</Text>
        <Text style={styles.company}>{user.company.name}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2, // For Android
  },
  cardContent: {
    gap: 4,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#333',
  },
  text: {
    fontSize: 14,
    color: '#666',
  },
  company: {
    fontSize: 14,
    color: '#0056b3',
    fontWeight: '500',
    marginTop: 4,
  },
});

export default UserCard;

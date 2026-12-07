import { useEffect, useState } from "react";
import {
  Button,
  FlatList,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import {
  addStudent,
  deleteStudent,
  getStudents,
  updateStudent,
} from "../../src/data/students";

export default function Home() {
  const [students, setStudents] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setStudents(await getStudents());
      setError("");
    } catch (e: any) {
      setError(e.message);
    }
  };
  useEffect(() => {
    load();
  }, []);

  const save = async () => {
    if (!name.trim()) return;
    try {
      if (editingId) await updateStudent(editingId, name.trim());
      else await addStudent(name.trim());
      setName("");
      setEditingId(null);
      load();
    } catch (e: any) {
      setError(e.message);
    }
  };

  const startEdit = (s: any) => {
    setEditingId(s.id);
    setName(s.name);
  };
  const cancelEdit = () => {
    setEditingId(null);
    setName("");
  };

  const remove = async (id: number) => {
    try {
      await deleteStudent(id);
      if (editingId === id) cancelEdit();
      load();
    } catch (e: any) {
      setError(e.message);
    }
  };

  return (
    <View
      style={{ flex: 1, padding: 24, paddingTop: 60, backgroundColor: "white" }}
    >
      <Text style={{ fontSize: 24, color: "black" }}>Students</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Student name"
        style={{
          borderWidth: 1,
          padding: 8,
          marginVertical: 12,
          color: "black",
        }}
      />
      <View style={{ flexDirection: "row", gap: 8 }}>
        <Button title={editingId ? "Save changes" : "Add"} onPress={save} />
        {editingId && (
          <Button title="Cancel" color="gray" onPress={cancelEdit} />
        )}
      </View>
      {!!error && <Text style={{ color: "red", marginTop: 8 }}>{error}</Text>}
      <FlatList
        data={students}
        keyExtractor={(s) => String(s.id)}
        renderItem={({ item }) => (
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginTop: 12,
            }}
          >
            <Text style={{ flex: 1, fontSize: 18, color: "black" }}>
              {item.name}
            </Text>
            <Pressable
              onPress={() => startEdit(item)}
              style={{ marginRight: 16 }}
            >
              <Text style={{ color: "blue" }}>Edit</Text>
            </Pressable>
            <Pressable onPress={() => remove(item.id)}>
              <Text style={{ color: "red" }}>Delete</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

/*
import { Text, View } from "react-native";

export default function Home() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 24, color: "red" }}>Hello world !</Text>
    </View>
  );
}
*/

/* import * as Device from 'expo-device';
import { Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AnimatedIcon } from '@/components/animated-icon';
import { HintRow } from '@/components/hint-row';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WebBadge } from '@/components/web-badge';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

function getDevMenuHint() {
  if (Platform.OS === 'web') {
    return <ThemedText type="small">use browser devtools</ThemedText>;
  }
  if (Device.isDevice) {
    return (
      <ThemedText type="small">
        shake device or press <ThemedText type="code">m</ThemedText> in terminal
      </ThemedText>
    );
  }
  const shortcut = Platform.OS === 'android' ? 'cmd+m (or ctrl+m)' : 'cmd+d';
  return (
    <ThemedText type="small">
      press <ThemedText type="code">{shortcut}</ThemedText>
    </ThemedText>
  );
}

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedView style={styles.heroSection}>
          <AnimatedIcon />
          <ThemedText type="title" style={styles.title}>
            Welcome to&nbsp;Expo
          </ThemedText>
        </ThemedView>

        <ThemedText type="code" style={styles.code}>
          get started
        </ThemedText>

        <ThemedView type="backgroundElement" style={styles.stepContainer}>
          <HintRow
            title="Try editing"
            hint={<ThemedText type="code">src/app/index.tsx</ThemedText>}
          />
          <HintRow title="Dev tools" hint={getDevMenuHint()} />
          <HintRow
            title="Fresh start"
            hint={<ThemedText type="code">npm run reset-project</ThemedText>}
          />
        </ThemedView>

        {Platform.OS === 'web' && <WebBadge />}
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  title: {
    textAlign: 'center',
  },
  code: {
    textTransform: 'uppercase',
  },
  stepContainer: {
    gap: Spacing.three,
    alignSelf: 'stretch',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
  },
});
 */

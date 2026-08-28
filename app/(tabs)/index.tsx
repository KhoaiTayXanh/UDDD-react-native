import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function StudentForm() {
  // State lưu trữ giá trị các ô nhập liệu
  const [hoTen, setHoTen] = useState('');
  const [maSV, setMaSV] = useState('');
  const [email, setEmail] = useState('');
  const [soDienThoai, setSoDienThoai] = useState('');
  const [matKhau, setMatKhau] = useState('');

  // State lưu thông báo lỗi
  const [errors, setErrors] = useState<{ hoTen?: string; email?: string }>({});

  // Hàm kiểm tra và xử lý gửi form
  const handleSubmit = () => {
    Keyboard.dismiss();
    const currentErrors: { hoTen?: string; email?: string } = {};

    // 1. Kiểm tra Họ và tên không được để trống
    if (!hoTen.trim()) {
      currentErrors.hoTen = 'Họ và tên không được để trống';
    }

    // 2. Kiểm tra Email không được để trống
    if (!email.trim()) {
      currentErrors.email = 'Email không được để trống';
    }

    setErrors(currentErrors);

    // Nếu không có lỗi thì thông báo thành công
    if (Object.keys(currentErrors).length === 0) {
      Alert.alert(
        'Thành công',
        `Thông tin đã ghi nhận:\n- Họ tên: ${hoTen}\n- MSSV: ${maSV}\n- Email: ${email}\n- SĐT: ${soDienThoai}`
      );
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.headerTitle}>Thông tin sinh viên</Text>

            {/* 1. Họ và tên */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>
                Họ và tên <Text style={styles.required}>*</Text>
              </Text>
              <TextInput
                style={[styles.input, errors.hoTen ? styles.inputError : null]}
                placeholder="Nhập họ và tên..."
                placeholderTextColor="#9CA3AF"
                value={hoTen}
                onChangeText={(text) => {
                  setHoTen(text);
                  if (errors.hoTen) setErrors({ ...errors, hoTen: undefined });
                }}
              />
              {errors.hoTen && (
                <Text style={styles.errorText}>{errors.hoTen}</Text>
              )}
            </View>

            {/* 2. Mã sinh viên */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Mã sinh viên</Text>
              <TextInput
                style={styles.input}
                placeholder="Nhập mã sinh viên..."
                placeholderTextColor="#9CA3AF"
                value={maSV}
                onChangeText={setMaSV}
              />
            </View>

            {/* 3. Email */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>
                Email <Text style={styles.required}>*</Text>
              </Text>
              <TextInput
                style={[styles.input, errors.email ? styles.inputError : null]}
                placeholder="Nhập email..."
                placeholderTextColor="#9CA3AF"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (errors.email) setErrors({ ...errors, email: undefined });
                }}
              />
              {errors.email && (
                <Text style={styles.errorText}>{errors.email}</Text>
              )}
            </View>

            {/* 4. Số điện thoại (Bàn phím số) */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Số điện thoại</Text>
              <TextInput
                style={styles.input}
                placeholder="Nhập số điện thoại..."
                placeholderTextColor="#9CA3AF"
                keyboardType="phone-pad"
                value={soDienThoai}
                onChangeText={setSoDienThoai}
              />
            </View>

            {/* 5. Mật khẩu (Ẩn khi nhập) */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Mật khẩu</Text>
              <TextInput
                style={styles.input}
                placeholder="Nhập mật khẩu..."
                placeholderTextColor="#9CA3AF"
                secureTextEntry={true}
                value={matKhau}
                onChangeText={setMatKhau}
              />
            </View>

            {/* Nút gửi form */}
            <TouchableOpacity
              style={styles.submitBtn}
              onPress={handleSubmit}
              activeOpacity={0.8}
            >
              <Text style={styles.submitBtnText}>Xác nhận thông tin</Text>
            </TouchableOpacity>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E3A8A',
    textAlign: 'center',
    marginBottom: 24,
  },
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 6,
  },
  required: {
    color: '#EF4444',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#111827',
  },
  inputError: {
    borderColor: '#EF4444',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 2,
  },
  submitBtn: {
    backgroundColor: '#2563EB',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3,
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
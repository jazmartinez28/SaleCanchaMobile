import { useMutation } from '@tanstack/react-query';
import { router } from 'expo-router';
import { ArrowLeft, CheckCircle2, Eye, EyeOff, Mail, Phone, UserRound } from 'lucide-react-native';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandMark } from '@/components/brand-mark';
import { PressableScale } from '@/components/pressable-scale';
import { loginMobile, registerMobile, sendRegistrationCode } from '@/lib/auth-api';
import { useSessionStore } from '@/stores/session';
import { colors, radii, spacing } from '@/theme/tokens';

const initialForm = { firstName: '', lastName: '', email: '', phone: '', password: '', code: '' };

export default function AuthScreen() {
  const [registering, setRegistering] = useState(false);
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState<'form' | 'code'>('form');
  const [audience, setAudience] = useState<'player' | 'complex'>('player');
  const [form, setForm] = useState(initialForm);
  const signIn = useSessionStore((state) => state.signIn);
  const mutation = useMutation({
    mutationFn: async () => {
      if (!registering) return loginMobile(form.email || form.phone, form.password, audience);
      if (step === 'form') { await sendRegistrationCode(form.email, form.firstName); setStep('code'); return null; }
      return registerMobile(form);
    },
    onSuccess: async (result) => {
      if (!result) return;
      await signIn(result.user, result.accessToken, result.refreshToken);
      router.replace(result.user.role === 'player' ? '/(player)' : '/complex/index');
    },
  });
  const set = (key: keyof typeof form) => (value: string) => setForm((current) => ({ ...current, [key]: value }));

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.page}>
          <View style={styles.top}>
            <Pressable onPress={() => router.back()} accessibilityLabel="Volver" hitSlop={12}><ArrowLeft color={colors.ink} size={25} /></Pressable>
            <BrandMark compact />
            <View style={{ width: 25 }} />
          </View>
          {!registering && <View style={styles.audience}>
            <Pressable onPress={() => setAudience('player')} style={[styles.audienceOption, audience === 'player' && styles.audienceActive]}><Text style={styles.audienceText}>Jugador</Text></Pressable>
            <Pressable onPress={() => setAudience('complex')} style={[styles.audienceOption, audience === 'complex' && styles.audienceActive]}><Text style={styles.audienceText}>Complejo</Text></Pressable>
          </View>}
          <View style={styles.heading}>
            <Text style={styles.title}>{step === 'code' ? 'Revisá tu email' : registering ? 'Creá tu cuenta' : audience === 'player' ? 'Volvé a la cancha' : 'Abrí tu agenda'}</Text>
            <Text style={styles.subtitle}>{step === 'code' ? `Enviamos un código de 6 dígitos a ${form.email}.` : registering ? 'Confirmamos tu email y guardamos tus reservas en un solo lugar.' : 'Ingresá con la cuenta que ya usás en Sale Cancha.'}</Text>
          </View>
          {step === 'code' ? <>
            <Field icon={CheckCircle2} label="Código de verificación" value={form.code} onChangeText={set('code')} placeholder="000000" keyboardType="number-pad" />
            <PressableScale onPress={() => setStep('form')} style={styles.inline}><Text style={styles.inlineText}>Cambiar los datos</Text></PressableScale>
          </> : <>
            {registering && <View style={styles.nameRow}>
              <View style={{ flex: 1 }}><Field icon={UserRound} label="Nombre" value={form.firstName} onChangeText={set('firstName')} placeholder="Lucas" /></View>
              <View style={{ flex: 1 }}><Field icon={UserRound} label="Apellido" value={form.lastName} onChangeText={set('lastName')} placeholder="Faure" /></View>
            </View>}
            <Field icon={registering ? Mail : UserRound} label={registering ? 'Email' : 'Email o teléfono'} value={form.email} onChangeText={set('email')} placeholder={registering ? 'tu@email.com' : 'Email o celular'} keyboardType={registering ? 'email-address' : 'default'} />
            {registering && <Field icon={Phone} label="Teléfono" value={form.phone} onChangeText={set('phone')} placeholder="11 2345 6789" keyboardType="phone-pad" />}
            <View><Text style={styles.label}>Contraseña</Text><View style={styles.field}><TextInput value={form.password} onChangeText={set('password')} secureTextEntry={!visible} placeholder="Mínimo 8 caracteres" placeholderTextColor="#718078" style={styles.input} /><Pressable onPress={() => setVisible(!visible)} hitSlop={12}>{visible ? <EyeOff color={colors.inkMuted} size={20} /> : <Eye color={colors.inkMuted} size={20} />}</Pressable></View></View>
          </>}
          {mutation.error && <View accessibilityRole="alert" style={styles.error}><Text style={styles.errorText}>{mutation.error.message}</Text></View>}
          <PressableScale disabled={mutation.isPending} onPress={() => mutation.mutate()} style={[styles.primary, mutation.isPending && styles.disabled]}><Text style={styles.primaryText}>{mutation.isPending ? 'Procesando…' : step === 'code' ? 'Verificar y crear cuenta' : registering ? 'Continuar y verificar email' : 'Ingresar'}</Text></PressableScale>
          {step === 'form' && <PressableScale onPress={() => { setRegistering(!registering); setAudience('player'); mutation.reset(); }} style={styles.switch}><Text style={styles.switchText}>{registering ? 'Ya tengo cuenta' : 'Crear una cuenta de jugador'}</Text></PressableScale>}
          <Text style={styles.legal}>Al continuar aceptás los términos y la política de privacidad de Sale Cancha.</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function Field({ icon: Icon, label, placeholder, value, onChangeText, keyboardType = 'default' }: { icon: typeof UserRound; label: string; placeholder: string; value: string; onChangeText: (value: string) => void; keyboardType?: 'default' | 'email-address' | 'phone-pad' | 'number-pad' }) {
  return <View><Text style={styles.label}>{label}</Text><View style={styles.field}><Icon color={colors.inkMuted} size={20} /><TextInput autoCapitalize={keyboardType === 'email-address' ? 'none' : 'words'} keyboardType={keyboardType} value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor="#718078" style={styles.input} accessibilityLabel={label} /></View></View>;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.canvas }, page: { padding: spacing.x4, paddingBottom: 40, gap: spacing.x4 }, top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  audience: { padding: 4, backgroundColor: colors.wash, borderRadius: 24, flexDirection: 'row' }, audienceOption: { flex: 1, minHeight: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' }, audienceActive: { backgroundColor: colors.surface }, audienceText: { color: colors.ink, fontWeight: '900' },
  heading: { marginVertical: spacing.x3, gap: spacing.x2 }, title: { color: colors.ink, fontSize: 34, lineHeight: 38, fontWeight: '900', letterSpacing: -1 }, subtitle: { color: colors.inkMuted, fontSize: 15, lineHeight: 22 }, nameRow: { flexDirection: 'row', gap: spacing.x3 },
  label: { color: colors.ink, fontSize: 13, fontWeight: '800', marginBottom: 7 }, field: { minHeight: 54, borderRadius: radii.md, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.surface, flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.x4, gap: spacing.x3 }, input: { flex: 1, minHeight: 52, color: colors.ink, fontSize: 16 },
  primary: { minHeight: 54, borderRadius: 27, backgroundColor: colors.lime, alignItems: 'center', justifyContent: 'center', marginTop: spacing.x2 }, disabled: { opacity: 0.55 }, primaryText: { color: colors.ink, fontSize: 15, fontWeight: '900' }, switch: { minHeight: 48, alignItems: 'center', justifyContent: 'center' }, switchText: { color: colors.field, fontWeight: '900' }, inline: { alignSelf: 'flex-start', minHeight: 44, justifyContent: 'center' }, inlineText: { color: colors.field, fontWeight: '800' }, error: { padding: spacing.x3, borderRadius: radii.md, backgroundColor: '#FFF0EC' }, errorText: { color: colors.danger, fontSize: 13, lineHeight: 19 }, legal: { color: colors.inkMuted, fontSize: 12, lineHeight: 18, textAlign: 'center' },
});

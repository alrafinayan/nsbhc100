import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:google_fonts/google_fonts.dart';
import 'config/api_config.dart';
import 'screens/home_screen.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await ApiConfig.init();

  SystemChrome.setSystemUIOverlayStyle(
    const SystemUiOverlayStyle(
      statusBarColor: Colors.transparent,
      statusBarIconBrightness: Brightness.light,
    ),
  );

  runApp(const NSH100MobileApp());
}

class NSH100MobileApp extends StatelessWidget {
  const NSH100MobileApp({super.key});

  @override
  Widget build(BuildContext context) {
    const bgDark = Color(0xFF07061E);
    const goldPrimary = Color(0xFFF59E0B);

    return MaterialApp(
      title: 'NSH 100 Centenary App',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        brightness: Brightness.dark,
        scaffoldBackgroundColor: bgDark,
        primaryColor: goldPrimary,
        colorScheme: const ColorScheme.dark(
          primary: goldPrimary,
          secondary: Color(0xFFE11D48),
          surface: Color(0xFF0F1238),
          background: bgDark,
        ),
        textTheme: GoogleFonts.hindSiliguriTextTheme(
          ThemeData.dark().textTheme,
        ),
        appBarTheme: const AppBarTheme(
          backgroundColor: bgDark,
          elevation: 0,
          centerTitle: false,
        ),
      ),
      home: const HomeScreen(),
    );
  }
}

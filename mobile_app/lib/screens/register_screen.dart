import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'dart:convert';
import '../services/api_service.dart';
import '../models/registration_model.dart';
import 'epass_screen.dart';

class RegisterScreen extends StatefulWidget {
  const RegisterScreen({super.key});

  @override
  State<RegisterScreen> createState() => _RegisterScreenState();
}

class _RegisterScreenState extends State<RegisterScreen> {
  final _formKey = GlobalKey<FormState>();
  final _nameController = TextEditingController();
  final _phoneController = TextEditingController();
  final _emailController = TextEditingController();
  final _addressController = TextEditingController();
  final _yearController = TextEditingController();
  final _professionController = TextEditingController();

  String _gender = 'MALE';
  String _tshirtSize = 'L';
  bool _isLoading = false;

  Future<void> _submitRegistration() async {
    if (!_formKey.currentState!.validate()) return;

    setState(() => _isLoading = true);

    final res = await ApiService.register(
      fullName: _nameController.text,
      mobileNumber: _phoneController.text,
      email: _emailController.text.isNotEmpty ? _emailController.text : null,
      gender: _gender,
      currentAddress: _addressController.text,
      passingYear: int.tryParse(_yearController.text),
      profession: _professionController.text.isNotEmpty ? _professionController.text : null,
      tshirtSize: _tshirtSize,
    );

    setState(() => _isLoading = false);

    if (!mounted) return;

    if (res['success'] == true && res['registration'] != null) {
      final RegistrationModel reg = res['registration'];

      // Save pass locally in SharedPreferences for offline access
      try {
        final prefs = await SharedPreferences.getInstance();
        await prefs.setString('nsh100_offline_pass', jsonEncode(reg.toJson()));
      } catch (_) {}

      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text(res['message'] ?? 'নিবন্ধন সফল হয়েছে!'),
          backgroundColor: Colors.green,
        ),
      );

      // Navigate to digital E-Pass
      Navigator.pushReplacement(
        context,
        MaterialPageRoute(
          builder: (_) => EPassScreen(initialRegistration: reg),
        ),
      );
    } else {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text(res['message'] ?? 'নিবন্ধন ব্যর্থ হয়েছে'),
          backgroundColor: Colors.redAccent,
        ),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    const bgDark = Color(0xFF07061E);
    const cardBg = Color(0xFF0F1238);
    const goldPrimary = Color(0xFFF59E0B);

    return Scaffold(
      backgroundColor: bgDark,
      appBar: AppBar(
        backgroundColor: bgDark,
        elevation: 0,
        title: Text(
          'শতবর্ষ অনলাইন নিবন্ধন',
          style: GoogleFonts.hindSiliguri(
            fontSize: 16,
            fontWeight: FontWeight.bold,
            color: Colors.white,
          ),
        ),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Form(
          key: _formKey,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Container(
                padding: const EdgeInsets.all(14),
                decoration: BoxDecoration(
                  color: cardBg,
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(color: goldPrimary.withOpacity(0.3)),
                ),
                child: Row(
                  children: [
                    const Icon(Icons.info_outline, color: goldPrimary, size: 22),
                    const SizedBox(width: 10),
                    Expanded(
                      child: Text(
                        'অ্যাপ থেকে নিবন্ধন করলে ওয়েবসাইটে তাৎক্ষণিক লাইভ সিঙ্ক হবে এবং অফলাইনে E-Pass সংরক্ষিত থাকবে।',
                        style: GoogleFonts.hindSiliguri(
                          fontSize: 11,
                          color: Colors.white70,
                        ),
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 16),

              _buildTextField(
                controller: _nameController,
                label: 'পূর্ণ নাম *',
                hint: 'আপনার নাম লিখুন',
                icon: Icons.person_outline,
                validator: (v) => v == null || v.trim().isEmpty ? 'নাম লিখুন' : null,
              ),

              const SizedBox(height: 12),

              _buildTextField(
                controller: _phoneController,
                label: 'মোবাইল নম্বর * (১১ ডিজিট)',
                hint: '017XXXXXXXX',
                icon: Icons.phone_android,
                keyboardType: TextInputType.phone,
                validator: (v) {
                  if (v == null || v.trim().isEmpty) return 'মোবাইল নম্বর দিন';
                  final clean = v.replaceAll(RegExp(r'\s|-'), '');
                  if (!RegExp(r'^(?:\+?880|0)?1[3-9]\d{8}$').hasMatch(clean)) {
                    return 'সঠিক ১১ ডিজিটের বাংলাদেশী নম্বর দিন';
                  }
                  return null;
                },
              ),

              const SizedBox(height: 12),

              Row(
                children: [
                  Expanded(
                    child: _buildTextField(
                      controller: _yearController,
                      label: 'পাশের বছর (প্রাক্তন হলে)',
                      hint: 'যেমন: 2012',
                      icon: Icons.school_outlined,
                      keyboardType: TextInputType.number,
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'টি-শার্ট সাইজ',
                          style: GoogleFonts.hindSiliguri(
                            fontSize: 12,
                            fontWeight: FontWeight.bold,
                            color: Colors.white70,
                          ),
                        ),
                        const SizedBox(height: 6),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 12),
                          decoration: BoxDecoration(
                            color: cardBg,
                            borderRadius: BorderRadius.circular(12),
                            border: Border.all(color: Colors.white24),
                          ),
                          child: DropdownButtonHideUnderline(
                            child: DropdownButton<String>(
                              value: _tshirtSize,
                              dropdownColor: cardBg,
                              isExpanded: true,
                              style: GoogleFonts.hindSiliguri(color: Colors.white, fontSize: 13),
                              items: const [
                                DropdownMenuItem(value: 'M', child: Text('M (Medium)')),
                                DropdownMenuItem(value: 'L', child: Text('L (Large)')),
                                DropdownMenuItem(value: 'XL', child: Text('XL (Extra Large)')),
                                DropdownMenuItem(value: 'XXL', child: Text('XXL (Double XL)')),
                              ],
                              onChanged: (val) {
                                if (val != null) setState(() => _tshirtSize = val);
                              },
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),

              const SizedBox(height: 12),

              _buildTextField(
                controller: _professionController,
                label: 'পেশা / পদবী',
                hint: 'যেমন: শিক্ষক / প্রকৌশলী / ব্যবসায়ী',
                icon: Icons.work_outline,
              ),

              const SizedBox(height: 12),

              _buildTextField(
                controller: _addressController,
                label: 'বর্তমান ঠিকানা *',
                hint: 'গ্রাম / এলাকা, থানা, জেলা',
                icon: Icons.location_on_outlined,
                validator: (v) => v == null || v.trim().isEmpty ? 'ঠিকানা দিন' : null,
              ),

              const SizedBox(height: 24),

              SizedBox(
                width: double.infinity,
                height: 50,
                child: ElevatedButton(
                  onPressed: _isLoading ? null : _submitRegistration,
                  style: ElevatedButton.styleFrom(
                    backgroundColor: goldPrimary,
                    foregroundColor: const Color(0xFF07061E),
                    elevation: 8,
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(16),
                    ),
                  ),
                  child: _isLoading
                      ? const SizedBox(
                          width: 22,
                          height: 22,
                          child: CircularProgressIndicator(
                            strokeWidth: 2.5,
                            valueColor: AlwaysStoppedAnimation(Color(0xFF07061E)),
                          ),
                        )
                      : Text(
                          'নিবন্ধন সম্পন্ন করুন ও ই-পাস পান',
                          style: GoogleFonts.hindSiliguri(
                            fontSize: 14,
                            fontWeight: FontWeight.w900,
                          ),
                        ),
                ),
              ),
              const SizedBox(height: 20),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildTextField({
    required TextEditingController controller,
    required String label,
    required String hint,
    required IconData icon,
    TextInputType keyboardType = TextInputType.text,
    String? Function(String?)? validator,
  }) {
    const cardBg = Color(0xFF0F1238);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          label,
          style: GoogleFonts.hindSiliguri(
            fontSize: 12,
            fontWeight: FontWeight.bold,
            color: Colors.white70,
          ),
        ),
        const SizedBox(height: 6),
        TextFormField(
          controller: controller,
          keyboardType: keyboardType,
          validator: validator,
          style: GoogleFonts.hindSiliguri(color: Colors.white, fontSize: 13),
          decoration: InputDecoration(
            hintText: hint,
            hintStyle: GoogleFonts.hindSiliguri(color: Colors.white30, fontSize: 12),
            prefixIcon: Icon(icon, color: Colors.white54, size: 18),
            filled: true,
            fillColor: cardBg,
            contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
            enabledBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
              borderSide: const BorderSide(color: Colors.white12),
            ),
            focusedBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
              borderSide: const BorderSide(color: Color(0xFFF59E0B)),
            ),
            errorBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
              borderSide: const BorderSide(color: Colors.redAccent),
            ),
          ),
        ),
      ],
    );
  }
}

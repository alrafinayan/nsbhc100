import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:mobile_scanner/mobile_scanner.dart';
import '../services/api_service.dart';

class QRScannerScreen extends StatefulWidget {
  const QRScannerScreen({super.key});

  @override
  State<QRScannerScreen> createState() => _QRScannerScreenState();
}

class _QRScannerScreenState extends State<QRScannerScreen> {
  final MobileScannerController _scannerController = MobileScannerController();
  final TextEditingController _manualController = TextEditingController();
  bool _isProcessing = false;
  bool _torchEnabled = false;

  void _onDetect(BarcodeCapture capture) {
    if (_isProcessing) return;
    final barcodes = capture.barcodes;
    if (barcodes.isNotEmpty && barcodes.first.rawValue != null) {
      final code = barcodes.first.rawValue!;
      _processCheckIn(code);
    }
  }

  Future<void> _processCheckIn(String code) async {
    setState(() => _isProcessing = true);

    final res = await ApiService.checkIn(code);

    if (!mounted) return;

    final bool success = res['success'] == true;
    final bool alreadyChecked = res['alreadyCheckedIn'] == true;
    final String message = res['message'] ?? (success ? 'চেক-ইন সফল' : 'ব্যর্থ');
    final reg = res['registration'];

    showDialog(
      context: context,
      barrierDismissible: false,
      builder: (ctx) => AlertDialog(
        backgroundColor: const Color(0xFF0F1238),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
        title: Row(
          children: [
            Icon(
              success ? Icons.check_circle : (alreadyChecked ? Icons.warning_amber : Icons.error),
              color: success ? Colors.greenAccent : (alreadyChecked ? Colors.amber : Colors.redAccent),
              size: 28,
            ),
            const SizedBox(width: 8),
            Text(
              success ? 'চেক-ইন সম্পন্ন!' : (alreadyChecked ? 'পূর্বে চেক-ইনকৃত' : 'যাচাই ব্যর্থ'),
              style: GoogleFonts.hindSiliguri(
                fontSize: 16,
                fontWeight: FontWeight.bold,
                color: Colors.white,
              ),
            ),
          ],
        ),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              message,
              style: GoogleFonts.hindSiliguri(color: Colors.white70, fontSize: 13),
            ),
            if (reg != null) ...[
              const SizedBox(height: 12),
              Container(
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: Colors.black26,
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: Colors.white12),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('নাম: ${reg.fullName}', style: GoogleFonts.hindSiliguri(color: Colors.white, fontWeight: FontWeight.bold)),
                    Text('আইডি: ${reg.registrationId}', style: GoogleFonts.sourceCodePro(color: const Color(0xFFF59E0B))),
                    if (reg.passingYear != null) Text('ব্যাচ: ${reg.passingYear}', style: GoogleFonts.hindSiliguri(color: Colors.white70)),
                  ],
                ),
              ),
            ],
          ],
        ),
        actions: [
          ElevatedButton(
            style: ElevatedButton.styleFrom(
              backgroundColor: const Color(0xFFF59E0B),
              foregroundColor: const Color(0xFF07061E),
            ),
            onPressed: () {
              Navigator.pop(ctx);
              setState(() => _isProcessing = false);
            },
            child: const Text('পরবর্তী স্ক্যান', style: TextStyle(fontWeight: FontWeight.bold)),
          ),
        ],
      ),
    );
  }

  @override
  void dispose() {
    _scannerController.dispose();
    _manualController.dispose();
    super.dispose();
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
          'গেট কিউআর কোড স্ক্যানার',
          style: GoogleFonts.hindSiliguri(fontSize: 16, fontWeight: FontWeight.bold, color: Colors.white),
        ),
        actions: [
          IconButton(
            icon: Icon(_torchEnabled ? Icons.flash_on : Icons.flash_off, color: goldPrimary),
            onPressed: () {
              _scannerController.toggleTorch();
              setState(() => _torchEnabled = !_torchEnabled);
            },
          ),
          IconButton(
            icon: const Icon(Icons.cameraswitch, color: Colors.white70),
            onPressed: () => _scannerController.switchCamera(),
          ),
        ],
      ),
      body: Column(
        children: [
          // Camera Preview Area
          Expanded(
            flex: 3,
            child: Stack(
              alignment: Alignment.center,
              children: [
                MobileScanner(
                  controller: _scannerController,
                  onDetect: _onDetect,
                ),
                // Scanner Frame Overlay
                Container(
                  width: 240,
                  height: 240,
                  decoration: BoxDecoration(
                    border: Border.all(color: goldPrimary, width: 3),
                    borderRadius: BorderRadius.circular(20),
                    boxShadow: [
                      BoxShadow(
                        color: goldPrimary.withOpacity(0.3),
                        blurRadius: 15,
                      ),
                    ],
                  ),
                ),
                if (_isProcessing)
                  Container(
                    color: Colors.black54,
                    child: const Center(
                      child: CircularProgressIndicator(color: goldPrimary),
                    ),
                  ),
              ],
            ),
          ),

          // Manual Entry Box
          Expanded(
            flex: 2,
            child: Container(
              padding: const EdgeInsets.all(16),
              color: cardBg,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'ম্যানুয়াল আইডি এন্ট্রি:',
                    style: GoogleFonts.hindSiliguri(
                      fontSize: 13,
                      fontWeight: FontWeight.bold,
                      color: Colors.white,
                    ),
                  ),
                  const SizedBox(height: 8),
                  Row(
                    children: [
                      Expanded(
                        child: TextField(
                          controller: _manualController,
                          style: GoogleFonts.hindSiliguri(color: Colors.white, fontSize: 13),
                          decoration: InputDecoration(
                            hintText: 'NSH-100-XXXXX বা মোবাইল নম্বর',
                            hintStyle: GoogleFonts.hindSiliguri(color: Colors.white30, fontSize: 12),
                            filled: true,
                            fillColor: bgDark,
                            contentPadding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
                            border: OutlineInputBorder(
                              borderRadius: BorderRadius.circular(12),
                              borderSide: BorderSide.none,
                            ),
                          ),
                        ),
                      ),
                      const SizedBox(width: 8),
                      ElevatedButton(
                        style: ElevatedButton.styleFrom(
                          backgroundColor: goldPrimary,
                          foregroundColor: bgDark,
                          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                        ),
                        onPressed: () {
                          if (_manualController.text.trim().isNotEmpty) {
                            _processCheckIn(_manualController.text.trim());
                          }
                        },
                        child: const Text('চেক-ইন', style: TextStyle(fontWeight: FontWeight.bold)),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}

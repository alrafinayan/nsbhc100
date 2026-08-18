class RegistrationModel {
  final String id;
  final String registrationId;
  final String fullName;
  final String mobileNumber;
  final String? email;
  final String gender;
  final String currentAddress;
  final int? passingYear;
  final String? profession;
  final String? tshirtSize;
  final String status;
  final bool isCheckedIn;
  final String? checkedInAt;
  final String createdAt;
  final String qrData;

  RegistrationModel({
    required this.id,
    required this.registrationId,
    required this.fullName,
    required this.mobileNumber,
    this.email,
    required this.gender,
    required this.currentAddress,
    this.passingYear,
    this.profession,
    this.tshirtSize,
    required this.status,
    required this.isCheckedIn,
    this.checkedInAt,
    required this.createdAt,
    required this.qrData,
  });

  factory RegistrationModel.fromJson(Map<String, dynamic> json) {
    return RegistrationModel(
      id: json['id']?.toString() ?? '',
      registrationId: json['registrationId']?.toString() ?? '',
      fullName: json['fullName']?.toString() ?? '',
      mobileNumber: json['mobileNumber']?.toString() ?? '',
      email: json['email']?.toString(),
      gender: json['gender']?.toString() ?? 'MALE',
      currentAddress: json['currentAddress']?.toString() ?? '',
      passingYear: json['passingYear'] != null
          ? int.tryParse(json['passingYear'].toString())
          : null,
      profession: json['profession']?.toString(),
      tshirtSize: json['tshirtSize']?.toString() ?? 'L',
      status: json['status']?.toString() ?? 'CONFIRMED',
      isCheckedIn: json['isCheckedIn'] == true,
      checkedInAt: json['checkedInAt']?.toString(),
      createdAt: json['createdAt']?.toString() ?? '',
      qrData: json['qrData']?.toString() ?? '',
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'registrationId': registrationId,
      'fullName': fullName,
      'mobileNumber': mobileNumber,
      'email': email,
      'gender': gender,
      'currentAddress': currentAddress,
      'passingYear': passingYear,
      'profession': profession,
      'tshirtSize': tshirtSize,
      'status': status,
      'isCheckedIn': isCheckedIn,
      'checkedInAt': checkedInAt,
      'createdAt': createdAt,
      'qrData': qrData,
    };
  }
}

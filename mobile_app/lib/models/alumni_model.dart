class AlumniModel {
  final String id;
  final String fullName;
  final String mobileNumber;
  final String? email;
  final String gender;
  final String currentAddress;
  final int passingYear;
  final String? profession;
  final String? organization;
  final String status;
  final String createdAt;

  AlumniModel({
    required this.id,
    required this.fullName,
    required this.mobileNumber,
    this.email,
    required this.gender,
    required this.currentAddress,
    required this.passingYear,
    this.profession,
    this.organization,
    required this.status,
    required this.createdAt,
  });

  factory AlumniModel.fromJson(Map<String, dynamic> json) {
    return AlumniModel(
      id: json['id']?.toString() ?? '',
      fullName: json['fullName']?.toString() ?? '',
      mobileNumber: json['mobileNumber']?.toString() ?? '',
      email: json['email']?.toString(),
      gender: json['gender']?.toString() ?? 'MALE',
      currentAddress: json['currentAddress']?.toString() ?? '',
      passingYear: json['passingYear'] != null
          ? int.tryParse(json['passingYear'].toString()) ?? 2000
          : 2000,
      profession: json['profession']?.toString(),
      organization: json['organization']?.toString(),
      status: json['status']?.toString() ?? 'APPROVED',
      createdAt: json['createdAt']?.toString() ?? '',
    );
  }
}

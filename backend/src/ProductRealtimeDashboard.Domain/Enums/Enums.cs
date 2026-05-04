namespace ProductRealtimeDashboard.Domain.Enums;

public enum UserRole { Admin, Analyst, Viewer }

public enum SalesChannelType { MagazaZinciri, Showroom, ETicaret }
public enum OrderTriggerType { Mts, Mto }
public enum ProductionOrderStatus { Planlandi, Hazirlik, Uretiyor, Tamamlandi, Beklemede, Sorun }
public enum LineStatus { Calisir, Yavas, Dururdu, Bakimda }
public enum OperationStatus { Sirada, Hazirlik, Calisir, Duraklatildi, Tamam, Hata }
public enum BufferZone { Kritik, Dusuk, Normal, Bol, Asiri }
public enum Severity { Bilgi, Dusuk, Orta, Yuksek, Kritik }
public enum ComplaintStatus { Acik, Inceleme, Cozuldu, Reddedildi }
public enum AbcClass { A, B, C }
public enum SupplierGrade { A, B, C, D }
public enum PurchaseOrderStatus { Talep, Onayda, Gonderildi, Yolda, Teslim, Geciken, Iptal }

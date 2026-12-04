# Airline Reservation System

A small Java console application demonstrating the OOP concepts in the case study.

## Requirements

- JDK 8 or later

## Run on Windows

From the project folder, compile and run:

```powershell
javac -d out src\airline\*.java
java -cp out airline.Main
```

## Website

Open `web/index.html` directly in a browser. The website uses only local illustrative routes and data. Demo fares display in IQD using an example rate of 1 USD = 1,310 IQD. The website is separate from the Java console application.

## OOP concepts

- **Inheritance:** `DomesticFlight` and `InternationalFlight` extend `Flight`.
- **Polymorphism:** each flight type overrides `calculateTicketPrice()`.
- **Interface:** `PaymentMethod` is implemented by `CardPayment` and `CashPayment`.
- **Composition:** each `Flight` creates and owns its `Seat` objects.
- **Singleton:** `ReservationManager.getInstance()` provides the single manager instance.
- **Encapsulation:** fields are private and accessed through methods.

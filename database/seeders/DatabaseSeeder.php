<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Patient;
use App\Models\CareCategory;
use App\Models\CareProblem;
use App\Libraries\Role;
use App\Models\CareProblemItems;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder {

  /**
   * Seed the application's database.
   */
  public function run(): void {

    // Create admin user with full permissions
    $admin = User::create([
      'name' => 'Admin User',
      'first_name' => 'Admin',
      'last_name' => 'User',
      'email' => 'admin@example.com',
      'password' => Hash::make('admin-limes-194'),
      'role' => Role::getPermissions('admin'),
      'role_type' => 'admin',
      'email_verified_at' => now(),
    ]);

    // Create manager (moderator) - can manage nurses, create groups, approve actions
    $manager = User::create([
      'name' => 'Jane Smith',
      'first_name' => 'Jane',
      'last_name' => 'Smith',
      'email' => 'jane@example.com',
      'password' => Hash::make('jane-pineapples-194'),
      'role' => Role::getPermissions('manager'),
      'role_type' => 'manager',
      'email_verified_at' => now(),
    ]);

    // Create nurse (regular user) - read-only access
    $nurse = User::create([
      'name' => 'Bob Johnson',
      'first_name' => 'Bob',
      'last_name' => 'Johnson',
      'email' => 'bob@example.com',
      'password' => Hash::make('bob-persimons-194'),
      'role' => Role::getPermissions('nurse'),
      'role_type' => 'nurse',
      'email_verified_at' => now(),
    ]);

    // Create 100 additional test users
    for ($i = 1; $i <= 100; $i++) {
      $firstName = fake()->firstName();
      $lastName  = fake()->lastName();

      User::create([
        'name' => "$firstName $lastName",
        'first_name' => $firstName,
        'last_name' => $lastName,
        'email' => strtolower("{$firstName}.{$lastName}{$i}@example.com"),
        'password' => Hash::make('testuser-lemons-194'),
        'role' => Role::getPermissions('nurse'),
        'role_type' => 'nurse',
        'email_verified_at' => now(),
      ]);
    }

    // List of 100 different jobs to randomly assign to patients
    $jobs = [
      'Lääkäri',
      'Sairaanhoitaja',
      'Hoiva-avustaja',
      'Opettaja',
      'Lastentarhanopettaja',
      'Insinööri',
      'Ohjelmistokehittäjä',
      'Toimistoassistentti',
      'Myyjä',
      'Kassanhallitsija',
      'Kampaaja',
      'Parturi',
      'Kokki',
      'Tarjoilija',
      'Baarimikko',
      'Siivooja',
      'Kiinteistönhoitaja',
      'Rakentaja',
      'Puuseppä',
      'Sähköasentaja',
      'Putkiasentaja',
      'Autoasentaja',
      'Kuljettaja',
      'Rekkakuljettaja',
      'Bussinkuljettaja',
      'Taksi-kuljettaja',
      'Varastomies',
      'Logistiikko',
      'Tilinpitäjä',
      'Kirjanpitäjä',
      'Toimitusjohtaja',
      'Esimies',
      'Projektipäällikkö',
      'Markkinointipäällikkö',
      'Myyntipäällikkö',
      'Asiakaspalvelija',
      'Puhelinmyyjä',
      'Vastaanottoavustaja',
      'Lääkäriaseman sihteeri',
      'Laborantti',
      'Fysioterapeutti',
      'Toimintaterapeutti',
      'Psykologi',
      'Sosiaalityöntekijä',
      'Lastenhoitaja',
      'Vanhustenhoitaja',
      'Siivooja',
      'Puutarhuri',
      'Maalari',
      'Tasoittaja',
      'Rakennusmies',
      'Hitsari',
      'Seppä',
      'Koneenasentaja',
      'Koneistaja',
      'Tehdastyöntekijä',
      'Koneenkäyttäjä',
      'Laatupäällikkö',
      'Tuotantopäällikkö',
      'Varastoesimies',
      'Ostaja',
      'Hankintainsinööri',
      'Myyntiedustaja',
      'Asiamies',
      'Kiinteistönvälittäjä',
      'Isännöitsijä',
      'Taloudenhoitaja',
      'Kotisiivooja',
      'Lastenohjaaja',
      'Nuorisotyöntekijä',
      'Ohjaaja',
      'Valmentaja',
      'Liikunnanohjaaja',
      'Hieroja',
      'Jalkahoitaja',
      'Kosmetologi',
      'Kauneushoitola-yrittäjä',
      'Eläinlääkäri',
      'Eläinhoitaja',
      'Eläintenhoitaja',
      'Parturi-kampaaja',
      'Sisustaja',
      'Verhoilija',
      'Kenkäsuutari',
      'Kultaseppä',
      'Kelloseppä',
      'Taiteilija',
      'Muusikko',
      'Kirjailija',
      'Toimittaja',
      'Kuvaaja',
      'Leikkaaja',
      'Äänittäjä',
      'Tuottaja',
      'Ohjaaja',
      'Näyttelijä',
      'Tanssija',
      'Koreografi',
      'Valaistussuunnittelija',
      'Äänisuunnittelija'
    ];

    // Create 100 test patients with random names, phone, address, and job
    $firstPatient = null;
    for ($i = 1; $i <= 100; $i++) {
      $firstName = fake()->firstName();
      $lastName  = fake()->lastName();

      $patient = Patient::create([
        'first_name' => $firstName,
        'last_name' => $lastName,
        'social_id' => "$i",
        'phone' => fake()->phoneNumber(),
        'address' => fake()->address(),
        'job' => fake()->randomElement($jobs),
        'arrival_date' => now(),
        'remarks' => "test",
      ]);

      if ($firstPatient == null) {
        $firstPatient = $patient;
      }
    }

    $categories = [
      [
        'name' => "Aineenvaihdunta",
        'description' => "Aineenvaihduntaan ja immunologiseen järjestelmään liittyvät osatekijät matalalle ja korkealle verensokerille",
        'subItems' => ["Verensokerin muutos"],
      ],

      [
        'name' => "Aisti- ja neurologiset toiminnot",
        'description' => "Aisti- ja neurologisiin toimintoihin liittyvät osatekijät potilaan kuulo-, näkö-, tunto-, haju- ja maku- sekä tasapainoaisteissa tapahtuvia muutoksia ja häiriöitä sekä aistien toimintaa edistäviä auttamiskeinoja",
        'subItems' => ["Aistitoiminnan muutos"],
      ],

      [
        'name' => "Elämänkaari",
        'description' => "Elämän eri vaiheisiin liittyvät osatekijät",
        'subItems' => ["Toimintakyky", "Lähestyvä kuolema"],
      ],

      [
        'name' => "Erittäminen",
        'description' => "Ruoansulatukseen, virtsateiden toimintaan, verenvuotoon ja muuhun erittämiseen liittyvät osatekijät",
        'subItems' => ["Virtsaamiseen liittyvä häiriö", "Verenvuoto", "Muu erittämiseen liittyvä häiriö"],
      ],

      [
        'name' => "Hengitys",
        'description' => "Keuhkojen toimintaan ja hengittämiseen liittyvät osatekijät",
        'subItems' => ["Hengitysvaikeus"],
      ],

      [
        'name' => "Hoidon ja jatkohoidon koordinointi",
        'description' => "Moniammatillisen hoidon ja jatkohoidon sekä yksilöllisten palvelutarpeiden koordinointi ja ohjaus",
        'subItems' => ["Asiantuntijapalvelujen tarve", "Jatkohoidon tarve"],
      ],

      [
        'name' => "Kivunhoito",
        'description' => "Kipuun ja kivunhoitoon liittyvät osatekijät",
        'subItems' => [],
      ],

      [
        'name' => "Kudoseheys",
        'description' => "Lima- ja sarveiskalvojen sekä ihon ja ihonalaisten kerrosten kuntoon liittyvät osatekijät",
        'subItems' => ["Ihorikko", "Kirurginen haava", "Diabeettinen jalkahaava", "Säärihaava", "Painehaava", "Tulehtunut haava"],
      ],

      [
        'name' => "Lääkehoito",
        'description' => "Lääkkeiden käyttöön ja lääkehoidon toteuttamiseen liittyvät osatekijät",
        'subItems' => [],
      ],

      [
        'name' => "Nestetasapaino",
        'description' => "Elimistön nestemäärään liittyvät osatekijät",
        'subItems' => [],
      ],

      [
        'name' => "Psyykkinen toimintakyky",
        'description' => "Psyykkisen toimintakykyyn liittyvät osatekijät",
        'subItems' => [],
      ],

      [
        'name' => "Päivittäiset toiminnot ja omatoimisuus",
        'description' => "Omatoimisuuteen ja fyysiseen toimintakykyyn liittyvät osatekijät",
        'subItems' => [],
      ],

      [
        'name' => "Ravitsemus",
        'description' => "Ravinnon ja ravintoaineiden turvaamiseen liittyvät osatekijät",
        'subItems' => [],
      ],

      [
        'name' => "Verenkierto",
        'description' => "Eri elinten verenkiertoon liittyvät osatekijät",
        'subItems' => [],
      ],
    ];

    foreach ($categories as $categoryData) {
      $parentCategory = CareCategory::create([
        'parent_category_id' => null,
        'name' => $categoryData['name'],
        'description' => $categoryData['description'],
      ]);

      foreach ($categoryData['subItems'] as $subItemName) {
        CareCategory::create([
          'parent_category_id' => $parentCategory->id,
          'name' => $subItemName
        ]);
      }
    }

    $problem = CareProblem::create([
      'category_id' => $parentCategory->id,
      'author_id' => $admin->id,
      'patient_id' =>  $firstPatient->id,
      'description' => "This patient has some issues :'(",
    ]);

    $problemItem = CareProblemItems::create([
      'problem_id' => $problem->id,
      'description' => "Very meaningful text here...",
      'author_id' => $manager->id,
      'type' => '1',
    ]);
  }
}

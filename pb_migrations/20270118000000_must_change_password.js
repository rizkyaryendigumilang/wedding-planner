/// <summary>
/// 2027-01-18 — Tambah field `must_change_password` pada koleksi `users`.
///
/// Akun yang dibuat menggunakan kata sandi sementara (undangan CPW/CPP/rekan/tim)
/// dapat ditandai `must_change_password = true`, sehingga saat pertama kali masuk
/// pengguna otomatis diarahkan ke layar wajib ganti kata sandi baru sebelum
/// mengakses dashboard.
/// </summary>
migrate(
  (app) => {
    const users = app.findCollectionByNameOrId("users");

    if (!users.fields.getByName("must_change_password")) {
      users.fields.add(
        new Field({
          name: "must_change_password",
          type: "bool",
          required: false,
          presentable: false,
          system: false,
          hidden: false,
        })
      );
      app.save(users);
    }
  },
  (app) => {
    try {
      const users = app.findCollectionByNameOrId("users");
      if (users.fields.getByName("must_change_password")) {
        users.fields.removeByName("must_change_password");
        app.save(users);
      }
    } catch (_) {}
  }
);

# 🚀 Angular Examples

A collection of **self-contained Angular examples** demonstrating concepts, patterns, and real-world use cases.

---

## 📂 Project Structure

```bash
src/app/examples/
├── example-one/
├── example-two/
├── example-three/
└── ...
```

✅ Each folder contains a self-contained Angular example.

---

## 🛠️ Tech Stack

* **Angular (latest version)**
* **TypeScript**
* **RxJS**
* **Optional design patterns** (Facade, Services, Directives, etc.)

---

## ▶️ Quick Start — Step by Step

### 1. Clone the repo

```bash
git clone https://github.com/your-username/angular-examples.git
cd angular-examples
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the dev server

```bash
ng serve
```

### 4. Open the app

Visit:
👉 [http://localhost:4200](http://localhost:4200)

### 5. Stop the server

Press **Ctrl + C** in the terminal running `ng serve`.

---

## 📖 Explore Examples (Step by Step)

1. Open the project in your editor (e.g., VS Code).
2. Navigate to `src/app/examples/`.
3. Pick an example folder (e.g., `example-one/`).
4. Read the example's `README.md` (if present) for explanation and usage.
5. If an example exposes components, the landing page may show them. Otherwise:

   * Import the example module into `AppModule`
   * OR render the component in `app.component.html` for local preview.

✅ Example:

```html
<!-- app.component.html -->
<app-example-one></app-example-one>
```

---

## ➕ Add a New Example (Step by Step)

### 1. Create a new folder

```bash
src/app/examples/example-new/
```

### 2. Follow this recommended structure

```bash
example-new/
├── components/
│   ├── example-new.component.ts
│   └── example-new.component.html
├── services/
│   └── example-new.ts            # optional (plain class or injectable)
├── example-new.module.ts         # optional, recommended for modularity
└── README.md                     # explain what the example shows
```

### 3. (Optional) Generate files via Angular CLI

**Create a component:**

```bash
ng generate component src/app/examples/example-new/components/example-new --skip-tests
```

**Create a plain class (instead of service):**

```bash
ng generate class src/app/examples/example-new/services/example-new --skip-tests
```

Then manually add:

```ts
@Injectable({ providedIn: 'root' })
```

if it should be an Angular service.

---

### 4. Wire up the module

```ts
// example-new.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExampleNewComponent } from './components/example-new.component';

@NgModule({
  declarations: [ExampleNewComponent],
  imports: [CommonModule],
  exports: [ExampleNewComponent]
})
export class ExampleNewModule {}
```

---

### 5. Preview locally

Add the component selector to `app.component.html` or a demo page and run `ng serve`.

---

### 6. Document

Add `example-new/README.md` explaining:

* What the example shows
* Files included
* How to run/test it

---

## 💡 Tips & Best Practices

* **Naming**: Use `kebab-case` for folders (`example-new`) and components (`example-new.component.ts`).
* **Keep examples small**: Focus on a single concept per example.
* **Avoid global changes**: Do not alter global styles or main routing unless required.
* **Skip tests if needed**: Use `--skip-tests` to avoid `.spec.ts` files.
* **Plain service files**: If you want `cart.ts`, generate a class (`ng g class`) and add `@Injectable()` manually.
* **Document inside each example**: Add a short `README.md` with purpose and usage.

---

## 🤝 Contributing (Step by Step)

1. **Fork** the repository on GitHub.

2. Create a feature branch:

```bash
git checkout -b add/example-name
```

3. Add your example folder under `src/app/examples/`.

4. Add documentation (`README.md` + code comments).

5. Run the app locally to ensure nothing breaks.

6. Commit & push:

```bash
git add .
git commit -m "chore: add example-name example"
git push origin add/example-name
```

7. Open a **Pull Request** describing what the example demonstrates.

---

## 📜 License & Contact

* **License**: MIT (add a `LICENSE` file if publishing under MIT)
* **Contact**: Add your LinkedIn or contact details in the repo `README.md`.

👉 Optionally include a **QR image** in `src/assets/` (e.g., `assets/linkedin-qr.png`) and reference it on the landing page.

---

🎉 **Enjoy building and sharing short, practical Angular examples!**

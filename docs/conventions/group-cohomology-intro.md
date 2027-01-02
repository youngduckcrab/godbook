# 군 코호몰로지 입문 (`group-cohomology-intro`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 반직곱·여부분군·대표계의 차이는 `group-theory-3.md`, 사슬 복합체와 긴 완전열은 `simplicial-homology.md`, 중심 단순 대수와 브라우어 군은 `noncommutative-algebra-intro.md`, 이 사이트에 없는 도구는 `missing-tools.md`.

## 강의 전체에서 지킨 것

- 8단원 59개 항목이다. 분야는 1–7단원 50개가 모두 group-theory 이고, 8단원은 field-theory 5개와 ring-theory 4개이다.
- **함수로 바로 정의한다.** Hⁿ(G, A) 는 G^n 에서 A 로 가는 함수(비동차 코사슬)의 복합체로 정한다. 분해를 쓰지 않고, 분해에 무관하다는 것도 말하지 않는다.
- **G 는 곱으로(항등원 e), 가군은 덧셈으로 적는다.** 작용은 언제나 왼쪽 작용이고 ga 로 쓴다. 체의 곱셈군 L^×, ℂ^× 와 큰 군 안의 정규부분군이 계수이면 곱 표기로 바꾸고 그 항목의 진술에 밝힌다. 곱 표기에서는 작용의 값을 g(a) 로 쓰고 0 은 1, −f 는 f⁻¹, 류의 합은 류의 곱이다(`low-degree-cocycles` (5)).
- **새로 받아들이는 사실은 없고 선택 공리를 쓰지 않는다.** 단면이나 대표계가 필요하면 "주어졌다", "단면을 갖는다", "지표가 유한하다"를 진술의 가정에 둔다. 다른 책의 정리를 생각하고 인용하면 이 가정을 빠뜨리기 쉽다.
- **"갈루아 확대"를 새로 정의하지 않는다.** 8단원은 "(L, G, k) 가 설정이다"로 말한다(아래 용어).
- **줄인 기호를 두지 않은 것**: 슈어 곱셈자는 늘 H²(G, ℂ^×) 로 쓰고 M(G) 라 하지 않는다. 상대 브라우어 군은 Ker Br(η) 로 쓰고 Br(L/k) 라 하지 않는다. 아벨화는 G/⟨Comm(G)⟩ 로 쓴다.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 코사슬, 코경계 사상 | Cⁿ(G, A), dⁿ | `group-cochain-complex`. **dⁿ 의 위첨자를 늘 적는다.** 0-코사슬은 A 의 원소로 보고 d⁰a 는 g ↦ ga − a 이다. n < 0 이면 0 |
| 사슬 복합체로 보기 | C(G, A)_p = C^{−p}(G, A) | 같은 항목 (3). ∂_p = d^{−p}. 그래서 **Hⁿ(G, A) = H_{−n}(C(G, A))** 이다. 군 호몰로지가 아니다 |
| 코사이클, 코경계, 류 | Zⁿ, Bⁿ, Hⁿ(G, A), [f] | `cohomology-groups-of-a-group`. H⁰(G, A) 는 A^G 와 같은 것으로 본다((2)) |
| 불변원, 이동의 부분군, 노름 | A^G, I_GA, Nm_G | `invariants-and-norm-map`. **A^G 는 G 에서 A 로 가는 함수의 집합이 아니라 불변원의 부분군이다.** 함수의 집합은 M_G(A) 나 Map(G, L) 로 쓴다. I_GA 는 ga − a 가 생성하는 부분군. Nm_G 는 G 가 유한할 때만 |
| 작용의 당김 | φ^*A | `g-module` (6). 부분군으로 제한할 때는 그냥 A 로 쓴다 |
| 맞는 쌍, 유도 사상 | (φ, u), Hⁿ(φ, u), w_*, φ^* | `induced-maps-in-group-cohomology`. φ : G′ → G 와 u : A → A′ 의 **방향이 반대이다.** u(φ(g′)a) = g′u(a). w_* 는 계수의 준동형, φ^* 는 군의 준동형이 주는 것 |
| 교차 준동형의 부분군 | K_f, s_f, H_f | 2단원. K_f = {f = 0}(`crossed-homomorphism`), s_f(h) = (f(h), h), H_f 는 그 상(`crossed-homomorphisms-and-complements`) |
| 아핀 작용 | g ∗_f a = ga + f(g) | `affine-actions-and-fixed-points`. 가군의 작용 ga 와 구별한다 |
| 확대를 고정하는 자기동형 | Γ, φ_f | `automorphisms-fixing-an-extension`. φ_f(x) = f(xA)x |
| 생성원에서의 값 | ε(f) = f(σ) | `first-cohomology-of-a-cyclic-group` |
| 연결 준동형 | δⁿ | δ⁰ 는 `low-degree-exact-sequence`(가정 없음), 일반의 n 은 `long-exact-sequence-in-group-cohomology`(들어올림 조건). 두 δ⁰ 는 같다 |
| 확대와 그 류 | (E, j, π), [E] | 3단원. 0 → A → E → Q → e. **[E] 는 H²(Q, A) 의 원소**이고 브라우어 군의 류 [A] 와 글자가 같다 |
| 인자계 | f_s | `factor-set-of-an-extension`. 단면 s 에서 s(x)s(y) = j(f_s(x, y))s(xy) |
| 인자계로 만든 확대 | E(f), j_f, π_f | `extension-from-a-factor-set`. f 는 **정규화된** 2-코사이클. 여기의 s_f(x) = (0, x) 는 2단원의 s_f 와 다르다 |
| 확대의 연산 | E ×_Q Q′, φ^*[E], u_*[E], [E₁] + [E₂] | `operations-on-extension-classes`. 차례로 당긴 확대, 그 류, 민 확대의 류, 바에르 합 |
| 순환군의 2-코사이클 | γ_c | `extensions-of-a-finite-cyclic-group`. i + k ≥ n 이면 c, 아니면 0. 곱 표기로 쓴 것이 8단원의 γ_a(`cyclic-algebras`)이다 |
| 교환자 쌍 | c_E | `commutator-pairing-of-a-central-extension`. Q 가 아벨군인 중심 확대에서 Q × Q → A. 단면 없이 정한다 |
| 함수의 가군 | M_G(A), ev_A, ι_A, p_A, M_φ(w) | `coinduced-module-of-functions`. (gf)(x) = f(xg). ev_A(f) = f(e), ι_A(a)(x) = xa, p_A(f) = Σ x⁻¹f(x)(G 유한). M_φ(w)(f) = w ∘ f ∘ φ |
| 차수를 옮기는 가군 | A^↑, A^↓, π_A, s_A, w^↑ | `dimension-shifting`. A^↑ = M_G(A)/ι_A(A), A^↓ = Ker p_A(G 유한). 군을 밝혀야 하면 A^{↑G} |
| 쌍대유도 | Coind_H^G(B), ev_B^H, sh_Bⁿ, j_A^H | `shapiro-lemma`. f(hx) = hf(x) 인 함수. sh_Bⁿ 은 Hⁿ(G, Coind_H^G(B)) → Hⁿ(H, B) 방향이다 |
| 지표와 정수 계수 | x_χ, E_χ | `cohomology-with-integer-coefficients`. χ : G → ℚ/ℤ. E_χ = {(q, g) : q + ℤ = χ(g)} |
| 테이트 군 | Ĥ⁰, Ĥ⁻¹, δ̂⁻¹, δ̂⁰ | 5단원. G 는 유한. **모자를 뺀 H⁻¹ 은 {0} 이다.** Ĥ⁰ = A^G/Nm_G(A) 이고 H⁰ 과도 다르다. 이 둘 말고 모자 붙은 차수는 없다 |
| 순환군의 −1차와 1차 | ε̄_σ, η_σ | ε̄_σ : H¹ → Ĥ⁻¹ 은 `tate-groups-in-degrees-zero-and-minus-one` (4), η_σ = δ̂⁻¹ ∘ ε̄_σ 는 `herbrand-quotient` (3) |
| 에르브랑 몫 | h(A) = \|Ĥ⁰\|/\|H¹\| | `herbrand-quotient`. G 는 유한 순환군, 두 군이 유한할 때만 "정해진다". 뒤집어 정의하는 책이 있다 |
| 네 항 완전열 | S_σ, D_σ, D̄_σ | `four-term-sequence-of-a-finite-cyclic-group`. D_σ = 1 − S_σ, D̄_σ : A^↑ ≅ A^↓ |
| 주기 사상 | P_σf, Π_σⁿ, Θ_σ | `periodicity-of-cyclic-group-cohomology`. Π_σⁿ : Hⁿ → H^{n+2}, Θ_σ : Ĥ⁰ → H² |
| 제한, 팽창, 여제한 | res_H^G, inf_{G/N}^G, cor_H^G | 6단원. **차수를 적지 않는다. inf 는 하한이 아니다.** 팽창의 계수는 A^N 에서 A 로 바뀐다. cor 는 지표가 유한할 때만 |
| 켤레로 옮기기 | g_* | `conjugation-on-group-cohomology`. Hⁿ(H, A) → Hⁿ(gHg⁻¹, A). **아래첨자 별의 앞이 군의 원소이면 이것, 가군의 준동형이면 w_* 이다** |
| 더하는 사상, 이행 | p_H^G, V_H^G | `corestriction`, `transfer-homomorphism`. V_H^G : G → H/⟨Comm(H)⟩. H 가 아벨군이면 G → H 로 본다 |
| 대표계의 차이의 코사이클 | θ_S(g) = d(gS, S) | `coprime-cohomology-and-splitting` (4). d(S, T) 는 군론 3 의 두 대표계의 차이이고 코경계 사상 dⁿ 이 아니다 |
| ℤ_m × ℤ_n 의 확대 | u, v, κ_{a,b,c}, (a_f, b_f, c_f) | `second-cohomology-of-a-product-of-two-cyclic-groups`. **Q 를 덧셈으로 쓴다**: u = ([1], [0]), v = ([0], [1]) |
| 사영 표현의 코사이클 | f_ρ, f_ζ, ρ_f | 7단원. ρ(x)ρ(y) = f_ρ(x, y)ρ(xy). f_ζ(iu + kv, i′u + k′v) = ζ^{−ki′}(`schur-multiplier-with-two-generators`) |
| 지표를 미는 준동형 | Tra_E | `schur-cover`. Â → H²(G, ℂ^×), χ ↦ [χ ∘ f_s]. 대각합 tr, Tr_G 와 다르다 |
| 대각합, 함수의 환 | Tr_G, Map(G, L) | `independence-of-field-automorphisms`. Tr_G(x) = Σσ(x). Nm_G 는 L^× 에서 곱 Πσ(x) |
| 1의 n제곱근, n제곱수 | μ_n(E), (k^×)ⁿ, D(L) | `cyclic-kummer-extensions`, `kummer-correspondence`. **(k^×)ⁿ 은 n제곱의 부분군이고 n개의 곱집합이 아니다.** D(L) = (k^× ∩ (L^×)ⁿ)/(k^×)ⁿ |
| 쿠머 사상 | κ | `kummer-correspondence` (1). D(L) → Hom(G, μ_n(k)) |
| 교차곱, 순환 대수 | (L, G, f), u_σ, (L, σ, a) | 8단원. f(e, e) = 1 을 가정하지 않으므로 **1 은 u_e 가 아니라 f(e, e)⁻¹u_e 이다.** (L, σ, a) = (L, G, γ_a), u = u_σ(n = 1 이면 u = a) |

**한 글자의 여러 뜻(항목마다 다시 정한다)**: Γ(2단원의 자기동형군 / `equivalence-versus-isomorphism-of-extensions` 의 Aut(A) × Aut(Q) 의 부분군 / `schur-cover` 의 E 의 표현), κ(부분군의 포함 함수 H → G / κ_{a,b,c} / 쿠머 사상), s_f(2단원 (f(h), h) / 3단원 (0, x)), u(맞는 쌍의 준동형 / ℤ_m × ℤ_n 의 생성원 / 순환 대수의 원소), P(실로우 부분군 / 사영 동치의 동형사상 / P_σ), T(대표계 / `four-term-sequence-of-a-finite-cyclic-group` (5)의 연산).

**생성원을 바꿀 때 k 가 붙는 자리**: gcd(k, n) = 1 일 때 ε̄_{σ^k} = kε̄_σ, **η_{σ^k} = kη_σ**(`herbrand-quotient` (3)(iii))이지만 **Π_σ = kΠ_{σ^k}, Θ_σ = kΘ_{σ^k}**(`periodicity-of-cyclic-group-cohomology` (4))이다. 방향이 반대이다.

## 용어

- **1–2단원**: G-가군, 자명한 작용, 코사슬, 코사이클, 코경계, **정규화된 2-코사이클**(f(e, g) = f(g, e) = 0. f(e, e) = 0 이면 된다), 맞는 쌍 / **교차 준동형** = 1-코사이클, 주 교차 준동형 = 1-코경계, 아핀 작용. **여부분군의 켤레류**는 부분군들의 집합 {xKx⁻¹} 이고 원소의 켤레류 cl(a)(`conjugacy-class`)가 아니다.
- **3단원**: 확대는 핵이 아벨군인 것만 다룬다. **단면은 π ∘ s 가 항등인 함수이고 준동형이 아니어도 된다.** 준동형인 단면이 있는 것이 **갈라짐**이다. "**단면을 갖는** 확대"는 가정이다(Q 가 유한하면 늘 갖는다). 중심 확대, 확대가 정하는 작용, **확대의 동치**(양 끝이 항등. 군의 동형보다 강하다), 인자계, 확대의 류, 당긴 확대, 민 확대, 바에르 합, 교환자 쌍.
- **4–5단원**: **들어올림 조건**은 (가) G 가 유한 (나) C 가 유한 (다) B → C 의 오른쪽 역인 함수가 주어짐, 셋 가운데 하나이다. 쌍대유도 가군, 차원 이동, 샤피로 보조정리 / 테이트 코호몰로지 군(0차와 −1차만), 에르브랑 몫, 여섯 군의 고리, 네 항 완전열, 주기성.
- **6단원**: 제한, 팽창, 여제한, 이행. **정규 p-여부분군**은 |G| = p^k·m(p ∤ m)일 때 원소가 m개인 **정규부분군**이다. 정규인 것은 이 부분군이고 실로우 p-부분군이 아니다. 실로우 p-부분군은 모두 그 여부분군(`internal-semidirect-product`)이다.
- **7단원**: "**세 값**" (a, b, c)는 `extensions-of-order-p-cubed` 의 말이다. **슈어 곱셈자** H²(G, ℂ^×)(작용은 자명), **사영 표현**(V ≠ 0, ρ(e) 는 항등이 아니어도 된다), **사영 동치**, **교환 상수**, **슈어 덮개**(Tra_E 가 동형인 유한 중심 확대. 하나로 정해지지 않는다), 사영 표현이 "**E 의 표현으로 올라간다**".
- **8단원**: "**(L, G, k) 가 설정이다**"는 G 가 Aut(L) 의 유한부분군이고 k = L^G 라는 뜻이다. "**Δ 의 분해체**"는 Δ 에 드는 모든 류의 대표 a 에 대한 Xⁿ − a 들의 분해체이다. 교차곱 대수, 순환 대수, 상대 브라우어 군(Ker Br(η), η : k → L 은 포함 함수).

## 다른 강의와 겹치는 이름

- **단면**: 가군의 짧은 완전열의 단면(`split-exact-sequence`)은 준동형이고 여기의 단면은 함수이다. 전사의 단면(집합론 기초)과 같은 쪽이다.
- **E(f) 와 E_f**: E(f) 는 2-코사이클로 만든 군, 가군 2 의 E_f(`extensions-of-modules`)는 준동형으로 만든 가군이다. **바에르 합**도 여기의 것은 군의 확대의 것이다. 가군의 확대의 바에르 합은 이 사이트에 없다.
- **I_G**: I_GA 는 부분군, `rotation-system` 의 I_G(`faces-and-regions` 도 쓴다)는 그래프의 고립된 꼭짓점의 집합, 군대수(`group-algebra`)의 I_G 는 증강 아이디얼이다. 뒤의 것과는 `invariants-and-norm-map` (7)이 잇는다.
- **A^↑**: 회전군의 A^↑·K^↑(`cyclic-and-dihedral-rotation-groups`), 위로 닫힌 지수 집합 S^↑(`upward-closed-sets-of-exponents`)와 글자만 같다.
- **P_σ**: 치환행렬 P_σ(선형대수 3)와 다르다. **sh** 는 경로 공간의 이동 사상 sh_m(확률과정 입문)과 다르다.
- **Coind 와 Ind**: 유도 표현 Ind_H^G W(`induced-representation`)는 f(xh) = σ(h)⁻¹f(x) 이고 왼쪽에서 옮긴다. Coind_H^G(B) 는 f(hx) = hf(x) 이고 오른쪽에서 옮긴다. 식을 섞지 않는다.
- **번사이드**의 이름이 붙은 항목은 다섯이다: 보조정리(`burnside-orbit-counting`), 기저 정리(`burnside-basis-theorem`), p^a q^b 정리(`burnside-paqb-theorem`), 행렬대수에 관한 정리(`burnside-theorem-on-matrix-algebras`), 그리고 이 강의의 정규 p-여부분군 정리(`burnside-normal-p-complement-theorem`). "번사이드 정리"로 줄이지 않고 온전한 이름으로 부른다.
- **슈어**: 슈어 곱셈자·슈어 덮개는 슈어 보조정리(`schur-lemma`), 슈어 다항식, 슈어 삼각화, 합에 관한 슈어 정리와 다르다.
- **사영**: 사영 표현·사영 동치는 사영 가군, 직교사영, 사영평면의 사영변환이나 그것으로 옮겨지는 이차곡선과 다른 말이다. 표현의 동치와도 다르다(동치이면 사영 동치이다).
- **노름과 대각합**: Nm_G, Tr_G 는 군의 원소에 걸친 곱과 합이다. 수체의 노름·대각합(`norm-and-trace-in-a-number-field`), 대수의 축소 노름, 노름공간의 노름과 정의가 다르다. **h(A)** 는 류수가 아니다.
- **당김**: 당긴 확대 E ×_Q Q′ 는 섬유곱의 뜻이고, 작용의 당김 φ^*A 는 작용만 바꾼다.
- **μ_n**: 복소수의 μ_n(`complex-numbers.md`)은 μ_n(ℂ) 이다.
- 미분위상 입문(`differential-topology-intro.md`)과 겹치는 것: π_f(`morse-functions-exist`)는 법벡터의 집합 E(M) 에서 ℝᴺ 으로 가는 사상이고, `extension-from-a-factor-set` 의 π_f 와 글자만 같다. E(M) 도 확대 E(f) 가 아니다. 단면 A_t, h_t 는 전사의 단면이 아니다.
- 람다 계산과 유형론 입문(`lambda-calculus-and-types-intro.md`)과 겹치는 것: **테이트 집합**(`tait-reducibility-sets`)의 테이트(Tait)는 테이트 코호몰로지 군의 테이트(Tate)와 다른 사람이다. 축약 높이 h(M)(`strongly-normalizing-term`)은 에르브랑 몫 h(A) 가 아니다.
- 퀴버의 표현론 입문(`quiver-representations-intro.md`)과 겹치는 것: 그 강의의 **사영표현**(`projective-representations-of-a-quiver`, 붙여 쓴다)은 올림이 있는 퀴버의 표현이고 여기의 **사영 표현**(`projective-representation`)과 관계없다. 확대의 동치와 갈라짐(`first-extension-space-of-representations`)도 표현의 것이고 군의 확대의 것이 아니다.
- 약해와 소볼레프 공간 입문(`sobolev-spaces-intro.md`)과 겹치는 것: 거기의 **res_V** 는 열린집합으로의 제한(`restriction-and-zero-extension-in-l2`)이고 부분군으로의 제한이 아니다. **단면**은 좌표 하나를 고정해 얻는 𝐋² 의 원소이다. 𝐇^k(Ω) 는 소볼레프 공간이고 코호몰로지가 아니다.
- **대수적 위상수학**(`algebraic-topology.md`): 코사슬·코사이클·코경계·H^p 는 공간의 것이고 군의 Hⁿ(G, A) 와 잇는 진술이 없다. **컵곱**(`cup-product`)은 특이 코호몰로지의 것만 있다. 코호몰로지류의 **교차곱** a × b 는 교차곱 대수와 다르다.

## 번호로 인용하기 좋은 사실

- **1단원**: `g-module` (3) 부분가군·몫·핵 (6) 군 바꾸기 (8) 가군의 두 원천(아벨 정규부분군, 체). `invariants-and-norm-map` (3) 노름의 포함 관계 (4) **순환군에서 A^G = Ker(σ − 1), I_GA = (σ − 1)A** (5) 왼쪽 완전 (6) A^N 은 G/N-가군. `group-cochain-complex` (2) d ∘ d = 0 (4) 낮은 차수의 식. `cohomology-groups-of-a-group` (2) H⁰ (3) 자명한 경우 (4) 유한성 (5) m 배 (6) 직합. `induced-maps-in-group-cohomology` (2) 합성 (5)(6) 계수와 군. `low-degree-cocycles` (2) 2-코사이클 조건 (3) 정규화 (4) 자명한 작용이면 H¹ 은 준동형 (5) 곱 표기. `group-order-annihilates-cohomology` (2) **|G| 가 Hⁿ 을 없앤다(n ≥ 1)** (3) |G| 배가 전단사이면 0 (4) 유한생성이면 유한.
- **2단원**: `crossed-homomorphism` (1) 거듭제곱 (2) K_f (3) 생성 집합에서의 값 (5) 자명하게 작용하는 정규부분군. `crossed-homomorphisms-and-complements` (1) 여부분군과의 전단사 (3) **H¹ 과 여부분군의 켤레류** (4) 아무 군 안에서. `affine-actions-and-fixed-points` (2) 고정점 ⇔ 코경계 (4) 평균. `automorphisms-fixing-an-extension` (1) Z¹ ≅ Γ (2) H¹. `first-cohomology-of-a-cyclic-group` (1) 유한: Ker Nm_G/(σ − 1)A (2) 무한: A/(σ − 1)A (4) 생성원 바꾸기. `low-degree-exact-sequence` (2) 여섯 항 완전열 (3) C^G/v(B^G) ≅ Ker u_*. `first-cohomology-examples` (1) 부호 작용 (2) D_n 의 여부분군 (4) 자명한 작용과 아벨화.
- **3단원**: `extension-with-abelian-kernel` (1) 작용 (2) 중심 ⇔ 자명한 작용 (4) 단면으로 적기. `factor-set-of-an-extension` (2) 곱의 식 (3) 단면 바꾸기 (5) 갈라짐과 정규화. `extension-from-a-factor-set` (1) 결합법칙 ⇔ 코사이클 (3) [E(f)] = [f]. `second-cohomology-classifies-extensions` (1) **동치 ⇔ 같은 류** (2) 모든 류가 나온다 (3) 0 ⇔ 갈라짐. `operations-on-extension-classes` (1) 확대 사이의 준동형 ⇔ u_*[E] = φ^*[E′] (2) 당긴 확대 (3) 부분군 (4) 민 확대 (5) 바에르 합. `extensions-of-a-finite-cyclic-group` (2) tⁿ = j(c) 이면 [γ_c] (4) A^Q/Nm_Q(A) ≅ H². `commutator-pairing-of-a-central-extension` (3) f_s(q, r) − f_s(r, q) (4) E 가 아벨군 ⇔ 0. `equivalence-versus-isomorphism-of-extensions` (2) 같은 궤도.
- **4단원**: `long-exact-sequence-in-group-cohomology` (3) 긴 완전열 (5) 자연성 (6) 0 인 자리 (7) 군 바꾸기. `coinduced-module-of-functions` (3) **Hⁿ(G, M_G(A)) = 0 (n ≥ 1)** (4) 부분군으로 제한해도 (5) 불변원 M_{G/N}(A) (7) p_A ∘ ι_A = |G|. `dimension-shifting` (2) 올리기 (3) 역의 식 (6) 내리기. `shapiro-lemma` (4) 대표계로 적기 (5) **sh_Bⁿ 은 동형** (6) 제한과의 관계. `cohomology-of-infinite-cyclic-groups` (3) n ≥ 2 이면 0. `cohomology-with-integer-coefficients` (1) ℚ 계수 (3) ℚ/ℤ 와 ℤ (5) |H²(G, ℤ)| = |G/⟨Comm(G)⟩|.
- **5단원**: `tate-groups-in-degrees-zero-and-minus-one` (3) 특별한 가군 (4) ε̄_σ (6) 아홉 군의 완전열(들어올림 가정 없음). `herbrand-quotient` (3) 여섯 군의 고리 (4) **h(B) = h(A)h(C)**. `herbrand-quotient-of-finite-modules` (1) 유한이면 1 (2) 핵과 여핵이 유한할 때 (4) h(ℤ) = |G|. `four-term-sequence-of-a-finite-cyclic-group` (1)(2). `periodicity-of-cyclic-group-cohomology` (2) **n ≥ 1 이면 Hⁿ ≅ H^{n+2}** (3) 짝수 차수는 Ĥ⁰, 홀수 차수는 Ĥ⁻¹. `cyclic-group-cohomology-examples` (1) 자명한 작용 (2) ℤ (5) 순환군이 아니면 주기가 깨지는 예.
- **6단원**: `restriction-and-inflation` (2) 추이성 (4) res ∘ inf = 0 (n ≥ 1) (6) 확대로 읽기. `conjugation-on-group-cohomology` (5) **H = G 이면 항등** (7) G/N 의 작용과 res 의 값. `corestriction` (2) **cor ∘ res = [G : H]** (3) 낮은 차수의 식 (6) 추이성. `restriction-to-sylow-subgroups` (1) p-부분 위에서 단사 (2) 모든 소인수. `inflation-restriction-sequence` (1) 1차(가정 없음) (2) 높은 차수(N 의 지표가 유한). `transfer-homomorphism` (1) 준동형 (2) 궤도로 계산 (3) 중심 부분군에서 g^{[G:H]} (4) 여제한과의 관계. `burnside-normal-p-complement-theorem` (3) P ⊆ Z(N_G(P)) (4) 가장 작은 소인수 (5) 단순군. `cohomology-of-s3-example` (1)(2).
- **7단원**: `coprime-cohomology-and-splitting` (2) 갈라짐 (3) 켤레 (4) θ_S((i)–(iv) 는 서로소 가정이 없다). `gaschutz-splitting-theorem` (1) 류의 제한 (2) **E 에서 여부분군 ⇔ P 에서 여부분군**. `second-cohomology-of-a-product-of-two-cyclic-groups` (1) 세 관계식 (4) H² 의 구조. `extensions-of-order-p-cubed` (1) 류는 p³ 개 (4)(5) 군의 표 (6) 빠지는 군. `schur-multiplier` (1) 위수 (3) 유한 (4) 순환군이면 자명 (6) 실로우 부분군. `projective-representation` (2) 류가 정해진다 (3) 표현 ⇔ 류 1 (4) 위수는 차원의 약수 (5) 모든 류가 나온다. `schur-multiplier-with-two-generators` (1) ≅ μ_g (4) 차원. `schur-cover` (1) 올라갈 조건 (3) 특징 (4) 존재 (5) 하나가 아니다.
- **8단원**: `independence-of-field-automorphisms` (1) 독립성 (2) 차수와 중간체 (3) Tr_G 는 전사 (4) L ⊗_k L ≅ Map(G, L) (5) 분해체는 설정. `hilbert-theorem-90` (1) **H¹(G, L^×) = {[1]}** (2) 순환군. `additive-hilbert-theorem-90` (1) Hⁿ(G, L) = 0 (3) X^p − X − a. `cyclic-kummer-extensions` (2) L = k(α), αⁿ = a (4) 기약. `kummer-correspondence` (1) κ 는 동형 (2)(3) 대응. `crossed-product-algebra` (2) 중심 단순 (3) 나가는 준동형 (5) f = 1. `crossed-products-and-factor-sets` (1) 동형 ⇔ 같은 류 (2) 교차곱으로 적기. `relative-brauer-group-as-second-cohomology` (1) 텐서곱 (2) **H²(G, L^×) ≅ Ker Br(η)**. `cyclic-algebras` (2) k^×/Nm_G(L^×) (3) 행렬환 ⇔ a 가 노름 (4) 사원수 대수 (6) 유한체.

## 인용할 때 조심할 것

- **긴 완전열에는 들어올림 조건이 필요하다.** 조건 없이 쓸 수 있는 것은 여섯 항의 `low-degree-exact-sequence` 와 테이트 군의 (6)이다. 군을 바꾸는 (7)의 가정도 따로 읽는다.
- **|G| 가 없앤다는 것은 n ≥ 1 일 때만**이다. H⁰ = A^G 는 해당하지 않고 Ĥ⁰ 은 해당한다.
- **무한군의 확대를 류로 분류할 때 "단면을 갖는"을 빠뜨리지 않는다.** `operations-on-extension-classes` 는 나오는 모든 확대에 이것을 가정한다.
- **류가 다르다고 군이 다른 것은 아니다.** 같은 군이 서로 다른 류를 줄 수 있다(`equivalence-versus-isomorphism-of-extensions` (3), `extensions-of-order-p-cubed` (4)).
- 샤피로 보조정리와 `coinduced-module-of-functions` (4)는 대표계가 주어졌다고 가정한다. 지표가 유한하면 늘 있다.
- `inflation-restriction-sequence` (2)는 1 ≤ i ≤ n − 1 에서 Hⁱ(N, A) = 0 이라는 가정과 지표의 유한성이 함께 있다. 다섯째 항은 없다.
- 쿠머의 두 항목은 k 가 위수 n 인 원소를 갖는다고 가정한다. 순환 대수가 나눗셈환이라는 결론은 n 이 소수일 때만이다(`cyclic-algebras` (3)).
- 다루지 않은 것: 군 호몰로지와 −1차보다 낮은 차수의 테이트 코호몰로지, 컵곱, 스펙트럼 열, 군환 위의 분해와 분해에 무관하다는 것, 사유한군과 무한 갈루아 확대의 코호몰로지, 핵이 아벨군이 아닌 확대, 계수가 아벨군이 아닌 H¹, 일반 유한군의 슈어 곱셈자의 계산(실로우 부분군으로의 단사까지), 브라우어 군 전체를 H² 로 적는 것, 류체론.

## 책마다 다른 것

- **정의**: mathlib 은 여기와 같이 비동차 코사슬 복합체로 정의하지만 계수가 가환환 위의 표현이다. Lim 은 Ext 로 보고 사영 분해로 계산한다. mathlib 은 선택 공리를 쓰므로, 긴 완전열과 샤피로 보조정리에 여기의 들어올림 조건이나 대표계 가정이 없다.
- **쌍대유도 가군**: Lim 은 군환 위의 준동형의 가군으로 정의한다. mathlib 의 coind₁AsPi 는 여기와 같은 작용이고, coind₁' 은 (gf)(x) = g f(xg) 이며 A 를 상수함수로 넣는다. 그래서 여기의 ι_A 와 식이 다르다.
- **에르브랑 몫**: 0차를 1차로 나누는 방향은 Lim 과 같다. ClassFieldTheory 는 두 군 가운데 하나가 무한하면 0 으로 정하고, 여기서는 정하지 않는다.
- **사영 표현**: Hatui–Singla 는 아무 체 위에서 다루고 ρ(1) = Id 를 정의에 넣는다. 그 글의 슈어 덮개(representation group)는 "모두 올라간다"와 위수로 정의하고, 여기는 Tra_E 가 동형이라는 것으로 정의한다. ℂ 위에서는 같다(`schur-cover` 의 출처 메모). D₄ 를 위수로 D₈ 이라 적는다.
- **교차곱**: Chen 의 증명에는 u_στ = γu_σu_τ 로 쓴 곳이 있다. 여기는 u_σu_τ = f(σ, τ)u_στ 이고, 두 꼴을 섞으면 류가 역원이 된다.

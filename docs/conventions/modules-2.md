# 가군 2: 텐서곱과 외대수 (`modules-2`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 이 사이트에 없는 도구는 `missing-tools.md`. 가군, 몫가군, 유한 직합, 기저, 행렬의 여핵과 제시, 소행렬식 아이디얼 𝔡_k 는 `modules-over-euclidean-domains.md`, 완전열과 단체 호몰로지는 `simplicial-homology.md`, 집합 위의 자유 가군 R^{(X)} 와 수반은 `category-theory-intro.md`, 극대 조건·국소환·분수가군·가환 R-대수는 `commutative-algebra-intro.md`, 가환환 위의 행렬식의 정의는 `complex-linear-algebra.md`, 벡터공간의 쌍대공간과 텐서곱은 `representation-theory-2.md`, 교대형식은 `differential-forms-and-stokes.md` 를 본다.

## 강의 전체에서 지킨 것

- 8단원 53항목. 파일은 `ring-theory` 47, `linear-algebra` 4(7단원의 행렬식 항목들), `algebraic-topology` 2(8단원의 보편 계수). **받아들이는 사실을 새로 두지 않았고 선택 공리(가산·의존 선택 포함)를 쓰지 않았다.** "선택 없이는 안 된다"고 쓰지 않고 "이 강의는 다루지 않는다"고 쓴다.
- **R 은 늘 단위원 1 ≠ 0 을 갖는 가환환이다.** 출처들은 영환도 환으로 본다. 그래서 몫이나 텐서곱이 영환이 될 수 있는 자리에서는 영환인 경우를 따로 적는다(`tensor-product-of-commutative-algebras` (2)).
- **텐서곱의 기호에는 늘 환을 적는다**: M ⊗_R N. 벡터공간의 V ⊗ W(첨자 없음)는 다른 집합이다. 둘을 잇는 진술은 `tensor-product-of-free-modules` (6) 한 곳에만 있다.
- **"사영 가군"은 늘 유한생성이다.** 유한생성이 아닌 사영 가군은 다루지 않는다.
- **"단사 가군"은 정의하지 않는다.** 모든 아이디얼에서 확장이 된다는 **바에르 조건**만 쓴다.
- **"자유 가군"은 길이가 유한한 기저가 있는 가군이다**(`free-module` 의 뜻). 집합 위의 자유 가군 R^{(X)} 는 X 가 무한집합이면 이 뜻의 자유 가군이 아니다.
- **행렬의 방향**: 행이 생성원, 열이 관계이다. A ∈ M_{m×n}(R) 는 T_A : Rⁿ → R^m 이고 Coker A 는 생성원 m개, 관계 n개인 가군이다. 피팅 아이디얼의 Fitt_j = 𝔡_{m−j} 에서 m 은 행의 개수이다.
- **유한생성을 가정하지 않는 자리**: 평탄 가군, Tor₁, 텐서곱의 완전성은 아무 가군에서 말한다. 사영 가군, 피팅 아이디얼, Ext¹ 의 첫째 자리는 유한생성이다.
- **고른 것에 관계없는 값으로 정의한다**: 뱀 준동형 δ, 확대의 류, 비교 준동형은 "이런 모든 쌍에서 같은 그 값"으로 정한다. 원상을 고르는 함수를 만들지 않는다.
- **단원 사이의 의존**: 4단원은 텐서곱을 쓰지 않는다. 사영 가군이 평탄하다는 것은 5단원 `flat-module` (3)에 있다. 7단원의 `cauchy-binet-over-a-commutative-ring` 과 `injective-matrices-and-minor-ideals`, `fitting-ideals` 쪽은 외거듭제곱을 쓰지 않는다. ⋀^k(Rⁿ) 의 기저는 6단원이 아니라 7단원 `exterior-powers-of-a-free-module` 에 있다.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 준동형의 여핵 | $\operatorname{Coker} \varphi$ | `snake-lemma`. N/Ran φ. 행렬의 여핵과는 Coker T_A = Coker A((1)(i)) |
| 뱀 준동형 | $\delta : \operatorname{Ker} \gamma \to \operatorname{Coker} \alpha$ | `snake-lemma` (3). **δ-쌍** (y, u)로 정한다 |
| 준동형의 가군 | $\operatorname{ModHom}_R(M, N)$ | `module-of-homomorphisms`. 한 항목 안에서 줄일 때만 ModHom. Hom, L(M, N) 으로 쓰지 않는다 |
| 합성이 주는 사상 | $\varphi^*$, $\psi_*$ | 같은 항목. φ\*(α) = α ∘ φ, ψ_\*(α) = ψ ∘ α. 나머지 가군은 문맥으로 정한다 |
| 쌍대 가군 | $M^\vee$, $\varphi^\vee$, $\eta_M$ | M^∨ = ModHom_R(M, R), φ^∨ = φ\*, η_M : M → M^{∨∨}. 체 위에서 표현론 2 의 것과 같다((8)) |
| 쌍대기저, 계수 하나짜리 준동형 | $\mathcal{B}^\vee$, $\kappa(f, y)$ | 같은 항목 (7). κ(f, y)(x) = f(x)y |
| 쌍선형사상의 가군 | $\operatorname{Bil}_R(M \times N, P)$ | `bilinear-map-of-modules` |
| 부분집합이 생성한 부분가군 | $\langle E \rangle_R$ | `tensor-product-of-modules`. **E 가 무한집합이어도 된다.** 유한한 열이 생성한 것은 span_R 이고, 유한집합에서는 둘이 같다 |
| 텐서곱, 순수 텐서 | $M \otimes_R N$, $x \otimes y$ | 같은 항목. R^{(M×N)} 을 쌍선형 관계로 나눈 몫. **부분가군의 원소로 만든 x ⊗ y 는 어느 텐서곱의 원소인지 밝힌다** |
| 쌍선형사상이 정하는 준동형 | $\tilde{\beta}$ | 같은 항목 (4). β̃(x ⊗ y) = β(x, y) |
| 준동형의 텐서곱 | $\varphi \otimes \psi$ | `tensor-product-of-module-homomorphisms` |
| 텐서 기저 | $\mathcal{B} \otimes \mathcal{C}$ | `tensor-product-of-free-modules`. **b_i ⊗ c_j 가 (i − 1)n + j 번째** |
| 크로네커 곱 | $A \otimes D$ | 같은 항목. 행렬이다. a_{i,k} 자리에 블록 a_{i,k}D 를 놓는다 |
| 벡터공간의 텐서곱으로 가는 동형 | $\theta_{V,W}$ | 같은 항목 (6). V ⊗_F W → V ⊗ W |
| 자리 바꾸기와 결합 | $c_{M,N}$, $a_{M,N,P}$ | `symmetry-and-associativity-of-tensor-product` |
| 유한 받침 함수의 가군 | $N^{(X)}$, $\iota_x(y)$, $\psi^{(X)}$ | `tensor-product-and-direct-sums`. N = R 이면 R^{(X)}. X 는 무한집합이어도 된다 |
| 텐서–Hom 수반 | $\Phi_{M,P}$, $\operatorname{ev}_P$, $\gamma_M$ | `tensor-hom-adjunction`. ev_P 가 쌍대단위, γ_M 이 단위 |
| 스칼라의 확대 | $S \otimes_R M$, $u_M$, $\eta(A)$ | `extension-of-scalars`. **S 는 환**이고 η : R → S. u_M(x) = 1 ⊗ x, η(A) 는 성분을 옮긴 행렬 |
| 분수가군과의 동형 | $\theta_M$, $h_{M,N}$ | `tensor-product-and-fractions`. 여기서 **S 는 곱셈에 닫힌 집합**. θ_M : S⁻¹R ⊗_R M → S⁻¹M |
| 대수의 텐서곱 | $A \otimes_R B$, $j_A$, $j_B$, $K^e$ | `tensor-product-of-commutative-algebras`. 곱은 (a ⊗ b)(a′ ⊗ b′) = aa′ ⊗ bb′ |
| 멱등행렬 | $EE = E$ | `projective-modules-and-idempotent-matrices`. 정사각행렬만 |
| 평탄성을 재는 준동형 | $k_I$, $\mu_I$ | `ideal-criterion-for-flatness`. k_I : I → R 는 포함, μ_I : I ⊗_R M → M |
| 쌍대와 텐서곱에서 준동형으로 | $\tau_{P,M}$ | `finitely-presented-flat-module`. P^∨ ⊗_R M → ModHom_R(P, M) |
| 텐서 거듭제곱 | $\mathsf{T}^k_R(M)$, $\tau_k$, $\mu_{k,l}$ | `tensor-power-of-a-module`. 𝖳⁰ = R, 𝖳¹ = M, 왼쪽부터 묶는다. τ_k 는 순수 텐서를 주는 사상, μ_{k,l} 은 이어 붙이기 |
| 텐서 대수 | $\mathsf{T}_R(M)$, $\iota_k$, $\hat{f}$ | `tensor-algebra`. ι_k 는 k차 성분으로 넣는 준동형, f̂ 은 f : M → A 가 정하는 R-대수 준동형 |
| 대칭 거듭제곱, 대칭 대수 | $\operatorname{Sym}^k_R(M)$, $\operatorname{Sym}_R(M)$, $Q_k(M)$, $q_k$ | `symmetric-algebra-of-a-module`. **𝖳^k(M) 의 몫**. x_1 ⋯ x_k 는 이 몫의 원소이고 R 의 곱이 아니다 |
| 외거듭제곱 | $\bigwedge^k_R M$, $E_k(M)$, $\pi_k$ | `exterior-power-of-a-module`. **𝖳^k(M) 의 몫**. x_1 ∧ ⋯ ∧ x_k 는 π_k(x_1 ⊗ ⋯ ⊗ x_k) |
| 번호로 고른 원소 | $x_I$, $x_\emptyset = 1$ | 같은 항목. I 의 크기순 나열로 만든 x_{i_1} ∧ ⋯ ∧ x_{i_k}. 기저 ℬ 에서는 b_I |
| 외대수와 그 곱 | $\bigwedge_R M$, $\omega \wedge \eta$ | `exterior-algebra` |
| 자리를 고른 부호 | $\operatorname{inv}(J, J^c)$ | `exterior-powers-of-sums-and-quotients`. `wedge-product` 의 역전의 수 그대로 |
| 부호를 R 에서 읽기 | $\operatorname{sgn} \sigma$ | `exterior-power-of-a-module`, `determinant-product-and-transpose-over-a-commutative-ring`. R 의 원소 사이의 식에서는 R 의 1 또는 −1 |
| 항등치환 | $i_n$ | 같은 행렬식 항목. {1, …, n} 의 항등함수. 가군의 항등함수 i_M 과 첨자로 가린다 |
| 번호의 집합으로 고른 부분행렬 | $u_I$, $A[I, J]$, $\operatorname{sum} I$ | `cauchy-binet-over-a-commutative-ring`. A[I, J] = A[u_I, u_J]. **det A[∅, ∅] = 1 은 기호의 약속**이고 행렬 A[∅, ∅] 는 두지 않는다 |
| 블록 대각으로 놓기 | $A \oplus B$ | 같은 항목 (8). 직사각행렬이어도 된다 |
| 수반행렬 | $\operatorname{adj} A$, $A_k(w)$ | `adjugate-over-a-commutative-ring`. **n = 1 이면 adj A = (1).** A_k(w) 는 k번째 열을 w 로 바꾼 행렬 |
| 자기준동형의 행렬식 | $\det f$ | `exterior-powers-of-a-free-module` (5). 길이 n ≥ 1 인 기저가 있을 때. **영가군에는 정의하지 않는다** |
| 피팅 아이디얼 | $\operatorname{Fitt}_j(M)$, $\operatorname{Fitt}_j(x)$ | `fitting-ideals`. j ≥ 0, M 은 유한생성. Fitt_j(x) 는 생성하는 열 x 로 정한 것이고 (2)에 의해 x 에 상관없다 |
| 평탄 표시, 표준 표시 | $\varepsilon$, $\varepsilon_M$ | `first-tor-module`. 0 → K → F → M → 0, F 는 평탄. ε_M 은 F = R^{(M)} 인 것 |
| 첫째 꼬임곱 | $\operatorname{Tor}_1^R(M, N)$, $\operatorname{Tor}_\varepsilon(N)$ | 같은 항목. Tor_ε(N) = Ker(j ⊗ i_N), **Tor₁^R(M, N) 은 표준 표시의 것** |
| 꼬임곱 사이의 준동형 | $u^N_{\varepsilon,\varepsilon_1}$, $\operatorname{Tor}_\varepsilon(\psi)$, $c_\varepsilon$, $\sigma_{M,N}$ | 같은 항목. c_ε : Tor₁^R(M, N) → Tor_ε(N) 는 비교 동형, σ 는 자리 바꾸기 |
| 연결 준동형 (Tor) | $\delta_\varepsilon$, $\delta_M$, $\delta'_L$ | `six-term-sequence-for-tor`. δ_M 은 표준 표시의 것, δ′_L 은 첫째 자리의 것 |
| 유한 자유 표시 | $\varepsilon$ | `first-ext-module`. F 에 길이가 유한한 기저가 있는 짧은 완전열. **K 는 유한생성이 아니어도 된다** |
| 표시마다의 Ext¹ | $\operatorname{Ext}_\varepsilon(N)$, $[f]_\varepsilon$, $u^*_{\varepsilon_1,\varepsilon}$ | 같은 항목. Coker j\* 와 그 류. 비교 동형은 (i_M)\*_{ε′,ε} |
| Ext¹ 이라는 글자 | $\operatorname{Ext}^1_R(M, N)$ | 같은 항목. **동형인 가군에서 함께 참·거짓인 말 안에서만** 쓰고, 가군 하나의 이름으로 쓰지 않는다 |
| 확대와 그 류 | $\xi$, $[\xi]_\varepsilon$, $\xi_f$ | `extensions-of-modules`. ξ_f 는 f : K → N 에서 만든 확대 |
| 계수 가군을 바꾼 사슬 복합체 | $C(K; D) \otimes_D N$, $H_q(C \otimes N)$ | `universal-coefficient-theorem`. D 는 유클리드 정역 |
| 보편 계수 완전열의 사상 | $\lambda$, $\tau$ | 같은 항목 (2). τ 는 μ 뒤에 비교 동형 c_ε 의 역을 합성한 것 |
| m 을 곱해 0 이 되는 원소 | $A[m]$ | `universal-coefficient-examples`. {x ∈ A : mx = 0} |

항목 안에서만 쓰는 이름(다른 항목에서 인용할 때는 뜻을 다시 적는다):

- 1–2단원: E_N(기저로 준동형을 읽는 동형, `module-of-homomorphisms` (3)), κ_α·λ_α(뱀 보조정리의 자연성), Θ(`bilinear-map-of-modules` (2)), ρ_M(R/I ⊗_R M ≅ M/IM, `tensor-product-with-a-quotient-ring`), t = X ⊗ Y − Y ⊗ X(`tensor-product-of-modules-examples`).
- 3–5단원: λ_N(R^{(X)} ⊗_R N ≅ N^{(X)}), h_K(핵 사이의 준동형, `schanuel-lemma` (5)), q̄ = q + ℤ 와 규칙 γ(`divisible-module`).
- 6–7단원: w_k(텐서 거듭제곱의 스칼라의 확대), ρ·b^α(기저가 있을 때의 대칭 대수), u_k·D_k·Φ_k·(i, k − i) 성분(`exterior-powers-of-sums-and-quotients`), θ_I(⋀^k ℝⁿ 의 좌표, dx_I 에 대응, `exterior-powers-of-a-free-module` (7)).
- 8단원: (ε, η)-쌍과 σ_{ε,η}, κ_N(`tor-of-cyclic-modules`), ε-쌍 (g, f), W_f, E_f, Z_q·B_q·j_q·k_q·ρ_q·∂′_q, Φ_q, m_s(`universal-coefficient-theorem`), 복합체 T, P, N, Ξ_k(`universal-coefficient-examples`).

## 용어

- **뱀 그림**, **뱀 준동형**, **여핵**(`snake-lemma`), **가환인 세로 준동형**, 네 항·**다섯 보조정리**(`five-lemma`).
- **단면**과 **갈라진다**(`split-exact-sequence`): 단면은 ψ ∘ s = i_{M″} 인 준동형 s 이다.
- **유한 표시 가군**(`finitely-presented-module`): 핵이 유한생성인 전사 R^m → M 이 있는 가군. "유한 자유 표시가 있다"는 유한생성과 같은 말이므로 둘을 섞지 않는다.
- **쌍선형사상**, **쌍선형 관계**, **텐서곱**, **순수 텐서**. **세 자리 선형사상**, **k자리 선형사상**(`tensor-power-of-a-module`): k = 0 이면 모든 함수 M⁰ → P 이다.
- **유한 증거**(`tensor-product-of-modules` (7)): 텐서의 등식은 유한생성 부분가군 안에서 이미 성립한다는 뜻의 이름이다.
- **자명하게 0 이 된다**(`vanishing-of-tensors`, 두 열에 대한 말)와 **자명한 관계**(`equational-criterion-for-flatness`)는 둘째에서 M = R 로 둔 같은 조건이다.
- **스칼라의 확대**는 환을 S 로 옮긴 가군 S ⊗_R M 이고, **스칼라의 제한**(`restriction-of-scalars`)은 거꾸로 가는 것이다.
- **올림**(lift)은 전사 쪽으로 준동형을 들어 올린 ψ(π ∘ ψ = φ), **확장**(extension)은 부분가군에서 정해진 준동형을 전체로 넓힌 g 이다.
- **사영 가군**, **쌍대기저 쌍**(x_k 가 기저일 필요가 없다), **멱등행렬**, **가역 아이디얼**(IJ = aD, a ≠ 0), **바에르 조건**, **나눌 수 있는 가군**(정역 위에서만).
- **평탄 가군**, **평탄하다**. 충실한 평탄성에는 이름을 두지 않았다.
- **R-대수**(`tensor-algebra`)는 가환이 아니어도 되고 구조 사상의 상이 모든 원소와 교환한다. **가환 R-대수**는 가환대수 입문의 것이다. **열의 직합** ⊕_{k≥0} A_k 는 0 이 아닌 성분이 유한 개인 열 전체이다.
- **대칭인**·**교대**·**반대칭인** k자리 선형사상: 교대는 "두 자리가 같으면 0", 반대칭은 "두 자리를 맞바꾸면 −1배"이다. 교대이면 반대칭이고 거꾸로는 2 에 관한 조건이 든다(`exterior-power-of-a-module` (6)).
- **외거듭제곱**, **외대수**, **대칭 거듭제곱**, **대칭 대수**, **텐서 대수**.
- 원소가 아이디얼을 **없앤다**(`injective-matrices-and-minor-ideals`): 모든 a ∈ I 에서 ra = 0.
- **관계**(`fitting-ideals`): 생성하는 열 x 에 대해 Σ c_i x_i = 0 인 c ∈ R^m.
- **평탄 표시**, **표준 표시**, **첫째 꼬임곱**, **유한 자유 표시**, **확대**, 확대의 **동치**와 **류**.
- 군 코호몰로지 입문(`group-cohomology-intro.md`)과 겹치는 것: 그 강의의 확대의 **단면**은 함수이고 여기의 단면(`split-exact-sequence`)은 준동형이다. E(f)(2-코사이클로 만든 군)와 여기의 E_f, 군의 **바에르 합**과 가군의 확대, **사영 표현**과 사영 가군은 서로 다르다. 연결 준동형 δⁿ 은 차수를 올린다.
- 퀴버의 표현론 입문(`quiver-representations-intro.md`)과 겹치는 것: Ext¹_Q(V, W)(`first-extension-space-of-representations`)는 식으로 정해진 벡터공간이고, 표시를 골라 만드는 여기의 Ext¹_R(M, N)(`first-ext-module`)과 정의가 따로이다. **피팅 분해**(`fitting-lemma-for-modules`)는 피팅 아이디얼과 이름만 같다.
- 리만 기하 입문(`riemannian-geometry-intro.md`)과 겹치는 것: **평탄**한 계량은 리만 곡률이 0 이라는 뜻이고(`local-isometry-of-constant-curvature`) 평탄 가군·평탄 표시와 다르다.

## 다른 강의와 겹치는 이름과 기호

- **유한군의 표현론 2**: `tensor-product-of-vector-spaces` 의 V ⊗ W 는 쌍선형 범함수의 공간이고 이 강의의 V ⊗_F W 는 몫가군이다. `symmetric-and-alternating-tensors` 의 Sym²V 와 ∧²V 는 V ⊗ V 의 **부분공간**, 이 강의의 Sym²_R(M) 과 ⋀²_R M 은 **몫**이다. ℂ 위에서 잇는 진술은 `symmetric-algebra-of-a-module` (8)과 `exterior-power-of-a-module` (8)에 있다. 예를 모은 두 항목의 id 가 비슷하다: `tensor-product-examples`(표현)와 `tensor-product-of-modules-examples`(가군).
- **미분형식과 스토크스 정리**: `alternating-form` 의 교대형식은 (ℝⁿ)^k 에서 ℝ 로 가는 함수이고, 이 강의의 교대 사상은 아무 가군으로 간다. `wedge-product` 의 α ∧ β 는 함수, 이 강의의 ω ∧ η 는 외대수의 원소이다. 잇는 진술은 `exterior-power-of-a-module` (7)과 `exterior-powers-of-a-free-module` (7). 실행렬의 `cauchy-binet-formula` 는 `cauchy-binet-over-a-commutative-ring` (2)의 특수한 경우이다.
- **선형대수 2**: `adjugate-matrix` 는 n ≥ 2 인 실행렬에서만 정하고, 이 강의는 n = 1 도 정한다. 일치는 `adjugate-over-a-commutative-ring` (7). **라플라스 전개**는 그 강의에서 한 행이나 한 열의 전개(`cofactor-expansion` 의 별칭)이고, 이 강의에서는 여러 행을 한꺼번에 고른 전개(`cauchy-binet-over-a-commutative-ring` (6))이다. `determinant-and-trace-of-linear-map` 의 행렬식은 실벡터공간의 것이다.
- **복소 선형대수**: 가환환 위의 행렬식의 정의와 행렬식 함수의 조건은 그 강의의 `determinant-over-a-commutative-ring` 것이다. 그 강의가 체 위에서만 진술한 곱과 전치를 이 강의가 모든 가환환에서 증명한다.
- **가군과 유클리드 정역 위의 구조 정리**: 행렬의 여핵(`cokernel-of-a-matrix`)과 준동형의 여핵, **제시**(행렬)와 **표시**(짧은 완전열, 유한 표시 가군)를 구별한다. 𝒵(d; r) 는 그 강의의 기호 그대로이고 피팅 아이디얼은 `properties-of-fitting-ideals` (7)에서 셈한다. 꼬임 부분가군과 Tor₁ 은 `tor-of-cyclic-modules` (5)에서 이어진다.
- **매듭 이론 입문**: 색칠 행렬과 알렉산더 행렬도 행이 생성원, 열이 관계이다. `minor-ideals-over-a-domain` (6)만 열의 개수에서 센다. 알렉산더 아이디얼 𝔣_j(D)(`alexander-ideal-is-invariant`)는 행의 개수에서 센 𝔡_{|E_D|−j} 이므로 Fitt_j 와 꼴이 같다. 다이어그램의 행렬식(`determinant-of-a-link-diagram`)은 det f 와 다른 말이다. 카우프만 괄호 ⟨D⟩ 와 ⟨E⟩_R 도 다르다.
- **단체 호몰로지 입문**: 호몰로지의 긴 완전열의 **연결 준동형** δ_p(`long-exact-homology-sequence`)는 첨자가 차수이다. 이 강의의 δ, δ_ε, δ_M, δ′_L 은 뱀 보조정리와 Tor·Ext 의 것이다. 체 계수의 `field-coefficients-detect-torsion` 은 보편 계수 정리 없이 직접 셈한 것이고, 두 셈의 일치는 `universal-coefficient-examples` (2)에 있다.
- **범주론 입문**: `tensor-hom-adjunction` (4)는 그 강의의 수반(`adjunction`)의 예이다. 그 강의의 ev_C, γ_A(`currying-adjunction`)는 집합의 것이고 이 강의의 ev_P, γ_M 은 가군의 것이다. 범주의 곱의 **사영**은 사영 가군과 관계없다.
- **가환대수 입문**: **환의 확대**(`integral-element-over-a-ring`)는 부분환을 품는 환, 이 강의의 **확대**는 짧은 완전열, **스칼라의 확대**는 텐서곱이다. S 는 그 강의에서 곱셈에 닫힌 집합이고 이 강의에서는 대개 환이다. `flat-module` 은 곱셈에 닫힌 집합을 U 로 쓴다.
- **다항식환과 체, 체론 2**: **확대체**, 유한 확대(`extension-field`)는 체의 말이고 가군의 확대와 다르다.
- **군론 3**: 군의 확대와 갈라짐(`split-extension`)에서는 갈라져도 직합이 아니라 반직곱이다. **피팅 부분군** Fit(G)(`fitting-subgroup`)와 피팅 아이디얼 Fitt_j(M) 은 사람 이름만 같다.
- **군론 2**: A[m] 은 `torsion-subsets-of-abelian-groups` 의 T_m(A) 를 덧셈으로 적은 것이다. 이 강의의 m 은 정수이고 0 이어도 된다. ⟨E⟩_R 는 생성한 부분군 ⟨S⟩(`subgroup-generated-by-a-subset`)에 환을 첨자로 붙인 꼴이다.
- **자유군과 피복 공간**: 군의 **유한 표시**(`group-presentation`)와 유한 표시 가군은 다른 정의이다. 생성나무 𝖳(`edge-path-group`)와 텐서 거듭제곱 𝖳^k, 텐서 대수 𝖳(M) 은 글꼴이 같다. 이 강의의 것에는 늘 지수나 가군이 붙는다.
- **푸리에 변환과 제타 함수**: 세타 함수 𝖳(t) 는 양의 실수 t 의 함수이다. 텐서 대수 𝖳(M) 의 인자는 가군이다.
- **정보이론 입문, 모형론 입문**: Ext_n(u)(`kraft-mcmillan-inequality`)는 기호열의 집합, Ext_{m,n}(`extension-axioms-for-graphs`)은 문장이다. 이 강의의 Ext_ε(N) 은 가군이다. 모형론의 큰 ⋀ 은 "모두 그리고"이고 외거듭제곱이 아니다.
- **양자 정보와 양자 계산 입문**: `joint-register` 의 A ⊗ B 는 ℂ^{X×Y} 위의 작용소이고 번호를 매기지 않는다. 이 강의의 크로네커 곱은 번호의 순서까지 정한 행렬이다.
- **이차 수체**: 류군(`ideal-class-group`)의 "aI = bJ 인 관계"와 `projective-ideals` (4)의 "I ≅ I′" 은 정역의 0 이 아닌 아이디얼에서 같은 조건이다. **가역 아이디얼**은 이 강의에서 IJ 가 주 아이디얼이 된다는 뜻이고 분수 아이디얼을 쓰지 않는다.
- **집합론 기초, 볼록다포체**: 전사의 **단면**(`section-of-a-surjection`)은 함수일 뿐이고 이 강의의 단면은 준동형이다. 다포체의 단면(`sections-of-a-polytope`)은 초평면과의 교집합이다. 부분함수의 **확장**(`extension-order-on-partial-functions`)과 티체의 확장(`tietze-extension-in-metric-spaces`)도 준동형의 확장과 다르다.
- **집합론 2**(`set-theory-2.md`): 정수의 b진 표현의 "밑을 바꾸는 함수"(`hereditary-base-representation`)는 밑 바꾸기(`extension-of-scalars`)와 다르다.
- **반사군과 콕세터 군**: 브루하트 순서의 **올림 성질**(`bruhat-lifting-property`)과 피복의 들어올림(`homotopy-lifting`)은 사영 가군의 올림과 다르다.

이 강의 안에서 겹치는 글자:

- **S**: `extension-of-scalars` 에서는 환, `tensor-product-and-fractions` 에서는 곱셈에 닫힌 집합이다.
- **τ**: 순수 텐서의 사상 τ_k, 준동형 τ_{P,M}, 보편 계수 완전열의 τ. **θ**: θ_M, θ_{V,W}, θ_I. **μ**: μ_I, μ_{k,l}, 보편 계수 정리의 μ. **ρ**: ρ_M, 대칭 대수의 ρ, 표준 준동형 ρ_q.
- **κ**: κ(f, y), κ_α, κ_N. **ι**: 유한 직합의 포함 ι_k, 열의 직합의 ι_k, N^{(X)} 의 ι_x, 분수체의 ι_D.
- **E**: 멱등행렬 E, 부분집합 E, 부분가군 E_k(M), 확대의 가운데 가군 E, 바에르 조건의 가군 E.
- **N**: 가군과 클라인 병 모양 복합체(`universal-coefficient-examples` (2)). **π**: 표준 준동형 π_Q, π_k, 외대수의 π.
- **ε**: 전사 R^m → M(`finitely-presented-module`)과 짧은 완전열의 이름(8단원).
- **대수적 위상수학**(`algebraic-topology.md`): 유한 자유 표시로 정한 Tor 를 거기서도 쓴다. 코호몰로지의 보편 계수 정리는 `universal-coefficient-theorem-for-cohomology`, 퀴네트 정리는 `algebraic-kunneth-theorem` 이고 이 강의의 `universal-coefficient-theorem` 은 호몰로지의 것이다.

## 증명되어 번호로 인용하는 것

가군 2 1단원(완전열과 준동형 가군)에서 증명되어 번호로 인용하는 것: `snake-lemma`의 (1)–(7) ((1)(i)–(iii) 여핵 (2) 핵과 여핵 사이의 준동형 f₀, g₀, h̄, k̄ (3)(i)–(iii) δ (4)(i)–(iv) 여섯 항 완전열 (5) 양 끝 (6) 자연성 (7)(i)–(iii) 세로 하나가 동형일 때), `five-lemma`의 (1)–(4) ((1) 네 항, 전사 (2) 네 항, 단사 (3) 다섯 항 (4)(i)–(iii) 짧은 완전열), `split-exact-sequence`의 (1)–(5) ((1)(i)–(iv) 갈라짐의 네 표현 (2)(i)–(iii) 단면과 왼쪽 역의 짝 (3)(i)(ii) 단면의 차이 (4) M″ 에 기저가 있으면 갈라진다 (5)(i)(ii) 예), `finitely-presented-module`의 (1)–(6) ((1)(i)–(iii) 같은 말 셋 (2) 기저가 있는 가군에서의 들어 올림 (3)(i)–(v) 짧은 완전열 (4) 생성원의 선택에 관계없다 (5) 직합 (6)(i)–(iii) 예. (ii) R/I 는 I 가 유한생성일 때 (iii) 극대 조건), `module-of-homomorphisms`의 (1)–(8) ((1) 가군 (2)(i)–(iv) 합성 (3)(i)–(iii) 기저에서 나가는 준동형 (4) 유한 직합 (5)(i)–(iii) R/I 에서, ℤ_m 에서 ℤ_n 으로 (6) 행렬 (7)(i) 쌍대기저 (ii) 전치행렬 (iii) η_M (iv) κ(f, y) (8) 체 위의 일치), `left-exactness-of-hom`의 (1)–(8) ((1) 첫째 변수 (2) 둘째 변수 (3)(4) 거꾸로 (5) 갈라지는 열 (6)(i)(ii) 기저가 있는 M (7) 유한생성 M 의 ModHom (8)(i)(ii) 오른쪽 끝의 전사가 깨지는 예).

가군 2 2단원(텐서곱의 구성)에서 증명되어 번호로 인용하는 것: `bilinear-map-of-modules`의 (1)–(7) ((1) 계산 (2)(i)(ii) 가군과 Θ (3)(i)(ii) 합성·자리 바꾸기 (4) 생성원에서 같으면 같다 (5) 유한 기저 (6)(i)–(iii) 자주 쓰는 것 (7) 체 위의 일치), `tensor-product-of-modules`의 (1)–(7) ((1)(i)–(iv) ⟨E⟩_R (2) 순수 텐서의 계산 (3) 유한 합으로 쓰기 (4) **보편 성질** (5) 유일성 (6) 생성원 (7)(i)(ii) **유한 증거**), `tensor-product-of-module-homomorphisms`의 (1)–(6) ((1) 정의 (2) 합성 (3) 쌍선형성 (4) 상과 전사 (5)(i)(ii) 한쪽 역·동형 (6) 쌍선형사상과의 합성), `tensor-product-with-a-quotient-ring`의 (1)–(6) ((1) R ⊗ M (2) R/I ⊗ M ≅ M/IM (3) 자연성 (4) R/I ⊗ R/J (5) ℤ_m ⊗ ℤ_n (6) I ⊗ M → IM), `tensor-product-of-free-modules`의 (1)–(6) ((1) 한쪽 기저 (2) 텐서 기저 (3)(i)(ii) 크로네커 곱 (4) M^∨ ⊗ N (5) 정역 (6)(i)(ii) 벡터공간의 텐서곱과의 일치), `tensor-product-of-modules-examples`의 (1)–(5) ((1) 단사가 보존되지 않는다 (2)(i)(ii) ℚ (3)(i)–(iii) X ⊗ Y − Y ⊗ X (4) ℂ (5) 순수 텐서가 아닌 원소).

가군 2 3단원(텐서곱의 성질)에서 증명되어 번호로 인용하는 것: `symmetry-and-associativity-of-tensor-product`의 (1)–(5) ((1) c_{M,N} (2) 세 자리의 보편 성질 (3) 결합 (4) 가운데 두 자리 바꾸기 (5) c_{M,M}), `tensor-product-and-direct-sums`의 (1)–(6) ((1)(i) 가군 (ii) 합으로 쓰기 (iii) 핵·상·완전 (2) 유한 직합 (3) R^{(X)} ⊗ N ≅ N^{(X)} (4) R^{(X)} 는 단사와 완전열을 보존 (5) R^{(X)} ⊗ R^{(Y)} (6)(i) 갈라지는 열 (ii) 내부 직합), `tensor-hom-adjunction`의 (1)–(5) ((1) Φ (2) 자연성 (3) 단위와 쌍대단위 (4)(i)(ii) 범주의 수반 (5)(i) (M ⊗ N)^∨ (ii) M 과 N 바꾸기), `right-exactness-of-tensor-product`의 (1)–(5) ((1)(i)(ii) 오른쪽 완전, 핵과 여핵 (2) 양쪽을 나눈 몫 (3) 왼쪽 끝 (4) 기저가 있는 가군 (5) 제시 행렬과 유한 표시), `vanishing-of-tensors`의 (1)–(7) ((1) 충분 (2) x_i 가 생성할 때 (3)(i)(ii) 부분가군 (4)(i)–(iii) 일반 (5) 순수 텐서 하나 (6) 자리를 바꾼 꼴 (7) 가정을 뺄 수 없다), `extension-of-scalars`의 (1)–(10) ((1) S-가군 구조 (2)(i)–(iii) 준동형과 오른쪽 완전 (3) 보편 성질 (4) 생성원과 유한 직합 (5) 기저와 행렬 (6) 여핵·제시·유한 표시 (7)(i) S = R (ii) S = R/I (8) (S ⊗_R M) ⊗_S P (9) 추이 (10) 텐서곱과 바꾸기), `tensor-product-and-fractions`의 (1)–(6) ((1) S⁻¹R ⊗ M ≅ S⁻¹M (2) 완전열과 단사 (3) 텐서곱의 분수가군 (4)(i)(ii) S⁻¹R-가군과의 텐서곱 (5)(i)–(iii) ModHom 의 분수가군 (6) 반례), `tensor-product-of-commutative-algebras`의 (1)–(8) ((1) 곱셈 (2)(i)–(iii) 영환의 판정과 구조 사상 (3) 보편 성질 (4) 준동형·교환·결합 (5)(i)–(iii) 다항식환 (6)(i)(ii) 몫환 (7) 유한생성 (8) ℂ ⊗_ℝ ℂ).

가군 2 4단원(사영 가군과 단사성)에서 증명되어 번호로 인용하는 것: `finitely-generated-projective-module`의 (1)–(8) ((1)(i)–(iv) 같은 말 넷 (2) 동형 (3) 자유 가군 (4)(i)(ii) 직합 (5)(i) 유한 표시 (ii) 갈라짐 (iii) 가운데 가군 (6)(i)–(iv) ModHom(P, −) (7) ℤ_6 위의 자유가 아닌 예 (8) ℤ_n 은 사영이 아니다), `projective-modules-and-idempotent-matrices`의 (1)–(6) ((1)(i)–(iv) 쌍대기저 쌍 (2)(i)(ii) 행렬 E (3)(i)(ii) 멱등행렬의 상 (4) 판정 (5) 동형 조건 (6)(i)–(iii) 쌍대), `schanuel-lemma`의 (1)–(5) ((1)(i)(ii) K ⊕ P′ ≅ K′ ⊕ P (2) 사영 (3) 핵의 유한생성 (4) 핵의 사영 (5)(i)–(iii) 핵 사이의 준동형), `projective-modules-over-special-rings`의 (1)(2) ((1)(i)(ii) 국소환 (2)(i)–(iv) 주 아이디얼 정역), `projective-ideals`의 (1)–(6) ((1)(i)–(iii) 사영 ⇔ 가역 (2) 자유 ⇔ 주 아이디얼 (3)(i)(ii) 곱과 소거 (4) 동형 (5) 데데킨트 정역 (6) 사영이 아닌 아이디얼), `baer-condition`의 (1)–(8) ((1) 원소로 읽기 (2) 원소 하나 덧붙이기 (3)(4) 확장 (5)(i)–(iii) 유한생성 M 과 ModHom(−, E) (6) 동형과 직합 (7) 갈라짐 (8)(i)–(iii) 예), `divisible-module`의 (1)–(6) ((1) 바에르 조건과의 관계 (2)(i)–(iii) 만드는 법 (3) 유한생성이면 (4)(i) ℚ/ℤ 로의 준동형이 원소를 가른다 (ii) 유한 아벨군에서의 개수 (5)(i)(ii) 규칙 γ 로 넓히기 (6) 반례).

가군 2 5단원(평탄 가군)에서 증명되어 번호로 인용하는 것: `flat-module`의 (1)–(9) ((1)(i)–(iv) 같은 말 (2) 동형과 유한 직합 (3) R^{(X)} 와 사영 가군 (4) 텐서곱과 M^{(X)} (5) 평탄한 부분가군으로 덮기 (6)(i)–(iv) 스칼라의 확대 (7)(i)–(iii) 분수가군 (8)(i) I ⊗ M ≅ IM (ii) (I ∩ J)M (iii) 영인자가 아닌 원소 (9) 평탄하지 않은 예), `ideal-criterion-for-flatness`의 (1)–(5) ((1)(i)(ii) 원소 덧붙이기 (2)(i)–(v) **판정** (3) 주 아이디얼 (4) 유한생성 아이디얼이 모두 주 아이디얼일 때 (5) 체), `equational-criterion-for-flatness`의 (1)–(5) ((1)(2) 판정 (3) FA = 0, x = Ay (4) Rⁿ → M (5) 유한 표시 가군에서 오는 준동형), `finitely-presented-flat-module`의 (1)–(3) ((1) 사영 ⇔ 유한 표시이고 평탄 (2) 극대 조건 (3)(i)–(iv) τ_{P,M}), `flat-modules-over-special-rings`의 (1)–(6) ((1) 국소환에서 일차독립의 올림 (2) 평탄 = 사영 = 자유 (3) 정역 위에서는 꼬임이 없다 (4) 주 아이디얼 정역 (5)(i)–(iii) 분수체, ℚ, ℚ/ℤ (6) F[X, Y]), `flatness-in-exact-sequences`의 (1)–(5) ((1)(i)(ii) M″ 이 평탄할 때 (2) M ⇔ M′ (3) ℤ_n 반례 (4)(i)(ii) 극대 아이디얼마다의 판정 (5)(i)(ii) 국소화하면 자유).

가군 2 6단원(텐서 대수, 대칭 대수, 외대수)에서 증명되어 번호로 인용하는 것: `tensor-power-of-a-module`의 (1)–(5) ((1)(i)–(iii) 보편 성질 (2)(i)(ii) 이어 붙이기 (3)(i) 생성원 (ii) 기저 (4)(i)–(iii) 𝖳^k(φ) 와 전사의 핵 (5) 스칼라의 확대), `tensor-algebra`의 (1)–(7) ((1)(i)–(iv) R-대수와 유한 곱 (2)(i)–(iii) 열의 직합 (3)(i)–(iii) 곱셈과 생성 (4) **보편 성질** (5) 𝖳(φ) (6)(i)–(iii) 작은 기저 (7)(i)–(iii) 차수별 몫), `symmetric-algebra-of-a-module`의 (1)–(8) ((1)(i)–(iii) 대칭의 판정과 보편 성질 (2)(i)(ii) 가환 R-대수 (3) 보편 성질 (4)(i)–(iii) 기저가 있으면 다항식환 (5)(i)(ii) 준동형과 완전열 (6) 직합 (7) 스칼라의 확대 (8) ℂ 의 대칭 텐서), `exterior-power-of-a-module`의 (1)–(8) ((1)(i) 이웃한 두 자리 (ii) 맞바꾸기 (iii) sgn σ (iv) 일차결합이면 0 (2)(i)–(iii) 보편 성질 (3)(i)(ii) 생성원, k > n 이면 0 (4)(i)(ii) ⋀^k φ 와 전사의 핵 (5) 스칼라의 확대 (6)(i)–(iii) 반대칭 (7) Alt^k(ℝⁿ) (8) ℂ 의 ∧²V), `exterior-algebra`의 (1)–(5) ((1)(i)–(iii) 곱·대수·핵 (2)(i) (−1)^{kl} (ii) 홀수 차의 제곱 (iii) ℤ⁴ (3) 보편 성질 (4) 유한생성 (5)(i)(ii) ⋀φ), `exterior-powers-of-sums-and-quotients`의 (1)–(6) ((1) 몫 (2)(i) 직합 (ii) 역사상 (iii) N 이 순환 가군일 때 (3) 사영 (4) 유한 표시 (5) ⋀ⁿ(⊕R/I_i) (6) 분수가군).

가군 2 7단원(외거듭제곱과 행렬식)에서 증명되어 번호로 인용하는 것: `determinant-product-and-transpose-over-a-commutative-ring`의 (1)–(8) ((1) 행의 재배열 (2) 행의 결합의 전개 (3) 라이프니츠 공식과 유일성 (4) **전치** (5)(i)–(iii) 열 (6) **곱** (7) 행과 열의 전개 (8) 블록 삼각), `cauchy-binet-over-a-commutative-ring`의 (1)–(8) ((1) 재배열 (2) **코시–비네** (3) 곱의 소행렬식 (4) 𝔡_k(AB) (5)(i)–(iii) 𝔡_k 가 바뀌지 않는 경우 (6) 라플라스 전개 (7) 𝔡_{k+l} ⊆ 𝔡_k𝔡_l (8) 블록 대각), `adjugate-over-a-commutative-ring`의 (1)–(7) ((1) A adj A (2) 전치와 환 준동형 (3) 가역 ⇔ det A ∈ R^× (4) 한쪽 역이면 충분 (5) 크라메르 (6) 관계식과 행렬식 (7) 실행렬의 일치), `injective-matrices-and-minor-ideals`의 (1)–(6) ((1) **매코이** (2)(i)–(iii) 전사 (3) 왼쪽 역 (4)(i)(ii) 크기 (5)(i)(ii) 정사각 (6) 정역), `exterior-powers-of-a-free-module`의 (1)–(7) ((1) 기저 b_I, C(n, k)개 (2) 좌표는 소행렬식 (3) 준동형의 행렬 (4) 가장 높은 외거듭제곱 (5)(i)–(iv) det f (6) 기저의 곱 (7) dx_I), `fitting-ideals`의 (1)–(5) ((1) 아이디얼, 유한 개는 행렬 하나에서 (2)(i)(ii) 생성원에 상관없다 (3)(i)–(iii) 제시에서 읽기 (4) 커지는 열 (5) 관계가 적을 때), `properties-of-fitting-ideals`의 (1)–(8) ((1) 소멸 아이디얼 (2) 몫가군 (3)(i)(ii) 완전열과 직합 (4)(i)(ii) 스칼라의 확대와 분수가군 (5)(i)–(iii) 기본 계산 (6)(i)(ii) 국소환 (7)(i)(ii) 유클리드 정역 (8) 유한생성 아벨군).

가군 2 8단원(Tor 와 Ext 의 입문)에서 증명되어 번호로 인용하는 것: `first-tor-module`의 (1)–(7) ((1) 표시에 관계없다 (2)(i)(ii) (ε, η)-쌍과 σ (3)(i)–(vi) 준동형, 공통 표시, 계산 법칙, 비교 동형 c_ε (4)(i)–(iv) 함자와 자연성 (5) 유한 직합 (6) 스칼라 (7) 유한생성), `six-term-sequence-for-tor`의 (1)–(5) ((1)(i) δ_ε (ii) **여섯 항** (iii)(iv) 자연성 (2) 첫째 자리의 열 (3)(i)–(iv) 평탄 ⇔ Tor₁ = 0 (4)(i)(ii) 왼쪽 끝이 단사인 경우 (5) ℤ₄ 반례), `tor-of-cyclic-modules`의 (1)–(6) ((1) R/I (2) R/aR (3) (I ∩ J)/IJ (4)(i)–(iii) 아벨군 (5) 꼬임 부분가군 (6)(i)–(iii) ℤ₄), `first-ext-module`의 (1)–(8) ((1) 표시와 류 (2)(i)–(iii) 첫째 자리 (3)(i)–(iii) 둘째 자리 (4)(i)(ii) 직합 (5)(i)–(iii) 여섯 항 (6)(i)–(iii) 사영 가군 (7)(i)–(iii) 순환 가군과 아벨군 (8)(i)–(iii) 바에르 조건), `extensions-of-modules`의 (1)–(6) ((1) 동치 (2)(i)–(iv) 확대의 류 (3) 판정 (4) 모든 류가 나온다 (5) 갈라지는 확대 (6)(i)–(iii) ℤ_p 의 ℤ_p 에 의한 확대), `universal-coefficient-theorem`의 (1)–(7) ((1)(i)(ii) 계수 가군 (2)(i)–(iii) **보편 계수 완전열** (3)(i)(ii) 자연성 (4) 갈라진다 (5)(i)–(iii) 계수환 바꾸기 (6) Tor₁ 이 사라질 때 (7) 체 계수), `universal-coefficient-examples`의 (1)–(4) ((1)(i)(ii) 정수 호몰로지에서 읽기 (2)(i)(ii) 네 복합체 (3)(i)(ii) 계수 ℚ 와 ℚ/ℤ (4)(i)–(iv) 원소의 개수에서 정수 호몰로지 읽기).

## 다루지 않은 것과 조심할 것

- 싣지 않은 것: 번호가 2 이상인 Tor 와 Ext, 사영 분해와 단사 분해, 유한생성이 아닌 사영 가군, 단사 가군, 유한생성이 아닌 가군의 Ext¹, 가군의 확대의 바에르 합(군의 확대의 바에르 합은 군 코호몰로지 입문 `operations-on-extension-classes` (5)에 있다), 코호몰로지의 보편 계수 정리, 퀴네트 정리, 비가환환 위의 텐서곱, 충실한 평탄성, 피카르 군, 유한 표시 대수.
- **텐서곱은 단사를 보존하지 않는다.** N′ ⊆ N 이어도 N′ ⊗_R M 을 N ⊗_R M 의 부분가군으로 쓰지 않는다. 평탄할 때나 갈라질 때만 단사이다.
- **R^{(X)} 가 평탄하다는 것과 사영 가군이라는 것을 섞지 않는다.** X 가 무한집합이면 이 강의의 사영 가군이 아니다.
- **유한 자유 표시와 유한 표시**: 앞의 것은 F 만 유한하다. Ext¹ 은 앞의 것으로 정하므로 M 은 유한생성이면 된다.
- **Tor₁^R(M, N) 은 정해진 가군이고 Ext¹_R(M, N) 은 글자이다.** Tor₁ 의 원소를 다른 표시로 셈할 때는 c_ε 를 밝힌다. Ext¹ 의 원소는 언제나 Ext_ε(N) 에서 말한다.
- **보편 계수 완전열의 갈라짐은 자연스럽다고 주장하지 않는다**(`universal-coefficient-theorem` (4)). 자연스러운 것은 λ 와 τ 이다. D 는 유클리드 정역이고 일반 주 아이디얼 정역이 아니다.
- **확대는 가운데 가군만으로 정해지지 않는다.** 가운데가 동형이어도 동치가 아닐 수 있다(`extensions-of-modules` (6)).
- **나눌 수 있는 가군과 바에르 조건**은 주 아이디얼 정역에서 같은 말이다(`divisible-module` (1)). 아무 정역에서나 같은 말은 아니다((6)의 반례).
- **매코이의 정리는 r ≠ 0 하나가 𝔡_n(A) 를 없애는지를 묻는다.** 정역이 아니면 det A ≠ 0 이어도 T_A 가 단사가 아닐 수 있다.
- **Fitt_j 는 j 가 커질수록 커지고 𝔡_k 는 k 가 커질수록 작아진다.**

## 책마다 다른 것

- **영환**: Stacks project 의 장들과 Lombardi–Quitté 의 책은 영환을 환으로 본다. 이 사이트는 뺀다.
- **사영 가군·단사 가군**: Stacks project 는 유한생성을 가정하지 않고 ModHom(P, −) 의 완전성으로 사영 가군을 정한다. 단사 가군에 관한 그 책의 증명은 초른의 보조정리를 쓴다.
- **Tor 와 Ext**: Stacks project 의 Commutative Algebra 장은 자유 분해로 모든 번호를 정하고, Homological Algebra 장은 확대의 동형류로 Ext 를 정한다. 이 강의는 짧은 완전열 하나로 첫째 것만 정하고 확대 전체를 집합으로 모으지 않는다. Postol 의 책은 아벨군에서만 다루며 Tor 의 정의가 이 강의의 표준 표시와 같은 꼴이다.
- **보편 계수 정리**: Postol 의 책은 ℤ 위의 자유 사슬 복합체에서 증명 없이 진술한다. 이 강의는 단체 복합체의 사슬 복합체만 다루고 계수를 유클리드 정역으로 넓혔다.
- **외거듭제곱**: Stacks project 는 텐서 대수를 양쪽 아이디얼로 나눈 외대수를 먼저 정하고, Lombardi–Quitté 의 책은 보편 성질로 정한다. 이 강의는 차수마다 𝖳^k(M) 을 이웃한 두 항이 같은 순수 텐서로 나눈다.
- **정리 번호**: Lombardi–Quitté 의 번호는 장마다 새로 시작하므로 장을 함께 적는다.
- **비가환환 입문**(`noncommutative-algebra-intro.md`)과 겹치는 이름: 체 위의 대수의 텐서곱과 A_K 는 그 강의에 있다. 여기의 스칼라의 확대는 가환환 위의 가군의 것이다.

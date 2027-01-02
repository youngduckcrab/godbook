# 대수적 위상수학 (`algebraic-topology`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 이 사이트에 없는 도구는 `missing-tools.md`. 유한 단체 복합체의 호몰로지는 '단체 호몰로지 입문'과 '단체 호몰로지 2'(`simplicial-homology.md`, `simplicial-homology-2.md`), 매끄러운 다양체의 코호몰로지는 '매끄러운 다양체'(`smooth-manifolds.md`)의 것이다.

## 강의 전체에서 지킨 것

- 대수적 위상수학(대학원, 8개 단원 60개 항목. 분야는 모두 algebraic-topology). **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택과 의존 선택 포함)를 쓰지 않았다.** 그래서 "경계가 되는 사슬을 고른다"고 하지 않고 뿔 작용소의 식으로 그 사슬을 적는다(`cone-operator-on-convex-sets`, `natural-chain-operators`).
- **계수 R 는 단위원을 갖는 가환환**이고 R = ℤ 이면 적지 않는다. 꼬임이 나오는 정리(보편 계수, 퀴네트)의 계수는 **유클리드 정역 D** 이다. 체는 F 이다. 7단원의 이중 덮개와 실사영공간은 ℤ₂ 계수이고 항목 첫머리에서 밝힌다.
- **세포 복합체는 세포가 유한 개인 것만** 있다(`finite-cw-complex`). "CW 복합체"라고만 쓰지 않고 "유한 CW 복합체"라고 쓴다.
- **코경계에는 부호가 없다**: d^pf = f ∘ ∂_{p+1}. 위첨자를 늘 적는다.
- **캡곱은 뒤 면에서 코사슬의 값을 재고 앞 면을 남긴다**: f ⌢ σ = f(σ_{≥n−p})σ_{≤n−p}. 컵곱은 앞 면에 f, 뒤 면에 g 이다. 부호가 책마다 다르므로 남의 식을 옮기지 말고 `cap-product` 의 것을 쓴다.
- **낮은 차원의 약속**: 𝔹⁰ 은 한 점, 𝕊^{−1} = ∅, 𝕊⁰ = {1, −1}, p < 0 이면 C_p = 0. 공집합에는 축약 호몰로지를 두지 않는다. 코호몰로지 환은 공집합이 아닌 공간에서만 말한다.
- **위상다양체의 차원은 n ≥ 1 이고 가산인 기저를 요구하지 않는다**(`topological-manifold`). 공집합은 모든 n 에서 n차원 위상다양체이다. 연결이나 공집합이 아니라는 가정은 쓸 때마다 적는다.
- **이 강의의 연결 준동형은 δ 에 첨자를 붙인다**: 호몰로지는 δ_p, 코호몰로지는 δ^p. 면 사상 δ^p_i 에는 첨자가 둘 있다.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 표준 단체와 꼭짓점, 항등 | $\Delta^p$, $v_i$, $\iota_p$ | `singular-simplex-and-chain-complex`. 좌표는 **0부터** t = (t_0, …, t_p) |
| 아핀 단체, 면 사상 | $[w_0, \dots, w_p]$, $\delta^p_i$ | 같은 항목. 꼭짓점은 겹쳐도 된다. 경우에 따라 곱공간의 점도 꼭짓점이다 |
| 특이 단체, 사슬, 유도 사상 | $\operatorname{Sing}_p(X)$, $C_p(X; R)$, $\partial_p$, $f_\sharp$ | 같은 항목. 단체 복합체의 C_p(K; R) 과는 괄호 안이 공간인지 복합체인지로 가른다. γ̂ 은 경로가 주는 1-단체 |
| 특이 호몰로지, 첨가 사상, 축약 | $H_p(X; R)$, $\varepsilon$, $\tilde{H}_p(X; R)$ | `singular-homology`. 류는 [z] |
| 경로 성분으로 가는 함수 | $\kappa_X$, $\bar\kappa_X$ | `singular-homology-and-path-components`. **κ 는 이 강의에서 네 뜻이다**(아래) |
| 뿔, 모형 사슬 | $\operatorname{cone}_F$, $\operatorname{cone}_b$, $\Theta^m$ | `cone-operator-on-convex-sets`, `natural-chain-operators` |
| 각기둥 작용소, 후레비치 사상 | $P$, $\chi$ | `homotopy-invariance-of-singular-homology` (1) ∂P + P∂ = (j_1)_♯ − (j_0)_♯. `first-singular-homology-and-fundamental-group`. χ 는 오일러 지표 χ(X) 와 글자가 같다 |
| 상대 호몰로지, 연결 준동형 | $H_p(X, A; R)$, $\delta_p[c] = [\partial c]$ | `relative-singular-homology` |
| 세분 작용소 | $\operatorname{Sd}$, $T$, $T_m$ | `singular-subdivision`. ∂T + T∂ = Sd − i, **T_m = T(Sd^{m−1} + ⋯ + i)**. 단체 복합체의 무게중심 세분 Sd K 와 다르다 |
| 작은 사슬 | $C^{\mathcal{U}}_p(X; R)$, $m(\sigma)$, $\rho$ | `small-singular-chains`. 코사슬은 아래첨자 C_𝒰^p |
| 마이어–비토리스 | $\mu_p$, $\nu_p$, $\delta_p$ | `singular-mayer-vietoris-sequence`. **μ_p(ξ) = (ξ 의 상, −ξ 의 상)**, ν_p 는 합, δ_p[a + b] = [∂a] |
| 비교 사상 | $\Lambda^K$ | `singular-and-simplicial-homology-agree`. 단체 사슬에서 특이 사슬로 |
| 표준 생성원 | $\zeta_n$, $\omega_n$ | `singular-homology-of-sphere-maps`. 구면과 (𝔹ⁿ, 𝕊^{n−1}) 의 것. δ_nω_n = ζ_{n−1} |
| 표준 국소 생성원, 국소 차수 | $\tau_x$, $\tau^E_x$, $\deg(f, a)$ | `local-homology-and-dimension`, `local-degree`. E 는 ℝⁿ 이나 𝕊ⁿ |
| 세포 구조 | $\Phi_j$, $\mathsf{e}_j$, $\mathring{\mathbb{B}}^n$, $X_k$ | `finite-cw-complex`. 특성 사상, 세포, 열린 공, k-뼈대. X_K(실현)와 다르다 |
| 세포의 류 | $[\mathsf{e}_j]$, $\bar\psi_k$, $s_k$ | `homology-of-skeleta`. **특성 사상 Φ_j 에 달려 있다** |
| 세포 사슬 복합체 | $C^{\mathrm{cell}}_k(X, A; R)$, $d_k$, $\Theta_k$ | `cellular-homology` |
| 뭉개는 함수와 사상도 | $\kappa_i$, $a_{ij}$ | `cellular-boundary-formula`. a_ij 는 κ_i ∘ Φ_j 의 사상도 |
| 사영공간, 렌즈공간 | $\mathbb{R}\mathrm{P}^n$, $\mathbb{C}\mathrm{P}^n$, $L(m; q_1, \dots, q_n)$ | `homology-of-projective-spaces`, `homology-of-lens-spaces`. ℂPⁿ 은 𝕊^{2n+1} 의 몫공간, L 의 차원은 2n − 1 |
| 변을 붙인 다각형 | $P(w)$ | `polygon-quotients-and-their-homology`. w 는 a_i^{±1} 의 낱말 |
| 오일러 지표 | $\chi(X)$, $\chi(M)$ | `euler-characteristic-of-a-finite-cw-complex`, 닫힌 다양체는 `compact-manifold-is-a-retract-of-a-finite-complex` (5) |
| 보편 계수의 두 사상 | $\lambda$, $\tau$ | `universal-coefficients-for-torsion-free-complexes`. 퀴네트는 λ_n, τ_n(`algebraic-kunneth-theorem`) |
| 류의 텐서곱 | $\kappa_{p,q}$, $c_{C,E}$ | `tensor-product-of-chain-complexes` (6), 자리 바꿈 |
| 섞기 사상, 알렉산더–휘트니 사상 | $\operatorname{EZ}$, $\operatorname{AW}$, $\operatorname{sw}$, $\ell$ | `shuffle-and-alexander-whitney-maps`. (p, q)-계단 ω 와 그 넓이 A(ω) |
| 공간의 퀴네트 | $\alpha \times \beta$, $\Lambda_n$, $\Theta_n$ | `kunneth-theorem-for-spaces`. **호몰로지 교차곱** |
| 체 계수의 차원을 모은 다항식 | $P(X, A; F)$ | 같은 항목. 매끄러운 다양체의 푸앵카레 다항식과 뜻이 비슷하나 특이 호몰로지의 것이다 |
| 원환면, 생성원 | $\mathbb{T}^n$, $\theta$, $\mathbf{M}_m$ | `kunneth-examples`. **𝕋ⁿ⁺¹ = 𝕋ⁿ × 𝕋**(왼쪽부터 묶는다). 𝐌_m 은 원에 원판을 m바퀴로 붙인 공간 |
| 코사슬, 코경계, 코호몰로지 | $C^p(X, A; N)$, $d^p$, $H^p(X, A; N)$ | `singular-cohomology`. N 은 R-가군. f^♯, f^\*, 포함함수의 값은 a\|_A |
| 평가 | $\langle a, \xi \rangle$, $h$ | 같은 항목 (6). 내적이 아니다 |
| 집합족에서 사라지는 코사슬 | $C^p(X, \mathcal{A}; N)$ | `exact-sequences-in-singular-cohomology` (3) |
| 컵곱, 교차곱 | $a \smile b$, $1_X$, $a \times b$, $\operatorname{diag}$ | `cup-product`. 앞 면 σ_{≤p}, 뒤 면 σ_{≥p} |
| 캡곱 | $a \frown \xi$ | `cap-product` |
| 상대 교차곱이 주는 준동형 | $\Lambda^n$ | `cohomology-ring-of-a-product`. 호몰로지의 Λ_n 과 첨자의 자리로 가른다 |
| 구면과 원환면의 류 | $u_k$, $x_i$, $x_I$ | `cohomology-rings-of-tori-and-sphere-products`. ⟨u_k, ζ_k⟩ = 1 |
| 이중 덮개 | $(q, \tau)$, $\lambda$, $q_!$, $w_q$, $w_n$ | `double-cover-cohomology-sequence`. **λ 는 판 고르기, q_! 은 전이 준동형** |
| 국소 호몰로지, 제한 | $H_n(M, M - x; R)$, $\xi\vert_L$ | `homology-near-compact-sets`. M − {x} 를 M − x 로 줄인다 |
| 격자 근사 | $Q_j(a)$, $K_j$ | 같은 항목. 한 변이 2^{−j} 인 격자 정육면체 |
| 단면, 방향, 기본류 | $\Gamma(M; R)$, $\mu$, $s_K$, $\mu_K$, $[M]$ | `orientation-of-a-topological-manifold` |
| 방향 이중 덮개 | $\tilde{M}$ | 같은 항목 (5) |
| 체흐 코호몰로지 | $\check{H}^p(K; R)$, $[U, a]$ | `cech-cohomology-of-a-compact-subset`. 콤팩트 K ⊆ X 의 열린 근방 U 에서의 류 a 로 나타낸다 |
| 쌍대성 준동형 | $D_K$ | `duality-for-compact-subsets`. D_K[U, a] = a ⌢ μ_K |
| 사상의 차수 | $\deg f$ | `poincare-duality-for-topological-manifolds` (6). f_\*[M] = d[P] |
| 호프 사상, 호프 불변량 | $\eta$, $C_f$, $\alpha_f$, $\beta_f$, $H(f)$ | `cohomology-ring-of-complex-projective-space` (5), `hopf-invariant`. α_f ⌣ α_f = H(f)β_f |

## 용어

- **사상도**는 구면 사이의 사상(`degree-of-a-sphere-map`, 단체 호몰로지 2)에만, **국소 차수**는 ℝⁿ 이나 𝕊ⁿ 안의 열린집합에서 정한 함수에, **차수**는 방향을 준 연결인 닫힌 다양체 사이의 사상에 쓴다. 구면에서는 차수와 사상도가 같다(`poincare-duality-for-topological-manifolds` (6)(iii)).
- **단면**은 점마다 국소 호몰로지의 원소를 둔 것(Γ(M; R)), **국소 생성원**은 점에서의 생성원, **R-방향**은 모든 값이 국소 생성원인 단면이다. R = ℤ 이면 R 를 적지 않는다.
- **닫힌 다양체**는 콤팩트인 위상다양체이다. 닫힌집합이라는 말이 아니다.
- **이중 덮개**는 (q, τ) 에 판 고르기를 준 것이다. 판 고르기는 연속이 아니어도 된다.
- **홀사상**, **짝사상**은 구면 사이의 f(−x) = ∓f(x) 인 연속함수이다. 두 변수마다 홀인 것은 **쌍홀사상**이다.
- **영인자가 없다**는 쌍선형사상 μ 가 x ≠ 0, y ≠ 0 에서 μ(x, y) ≠ 0 이라는 말이다(`nonsingular-bilinear-maps`). 환의 영인자와 같은 꼴이지만 곱셈의 결합법칙을 요구하지 않는다.
- **X 안에서 축약된다**(`cup-length-and-contractible-covers`)는 포함함수가 상수함수와 호모토픽하다는 말이다. 부분집합 자신이 축약가능하다는 말보다 약하다.
- **둥근 열린집합**(`local-homology-and-dimension`)은 ℝⁿ 의 열린 공이나 𝕊ⁿ 의 열린 뚜껑이다.
- **제 합집합을 내부로 덮는다**(`exact-sequences-in-singular-cohomology`)는 집합족의 원소들의, 합집합에서 본 내부가 합집합을 덮는다는 말이다.
- 쓰지 않는 말: "좋은 쌍"(그 대신 `excision-theorem` (3)(4)의 가정을 적는다), "위상적 현수"(정의하지 않았다), "CW 쌍"(유한 CW 복합체와 그 부분 복합체라고 쓴다).

### 다른 강의와 겹치는 이름

- **κ 는 네 뜻이다**: 1단원의 κ_X(경로 성분), 4단원의 κ_i(세포를 구면으로 뭉개는 함수), 5단원의 κ_{p,q}(호몰로지류의 텐서곱), 8단원의 κ(ℤ 계수에서 R 계수로 바꾸기). 매끄러운 다양체의 κ_p(옮기기)·κ_n(공의 부피)과도 다르다.
- **Λ 와 Θ**: Λ^K 는 비교 사상, Λ_n 과 Λⁿ 은 교차곱이 주는 준동형(호몰로지와 코호몰로지)이다. Θ^m 은 모형 사슬이 정하는 작용소, Θ_k 는 세포 호몰로지의 동형, Θ_n 은 퀴네트 완전열의 둘째 사상이다.
- **τ**: 국소 생성원 τ_x, 보편 계수의 τ, 퀴네트의 τ_n, 이중 덮개의 τ(y). **λ**: 보편 계수의 λ, λ_n, 판 고르기. **μ**: 마이어–비토리스의 μ_p, 방향 μ, 쌍선형사상 μ.
- **⌢ 는 이 강의에서 캡곱**이다. 다변수 해석(u ⌢ v), 매끄러운 다양체, 낱말과 유한열(수리논리, 자유군)에서는 이어 붙이기이다. 한 항목에서 둘을 같이 쓰지 않는다.
- **교차곱**: 코호몰로지류의 a × b. 호몰로지류의 것은 **호몰로지 교차곱**, 쌍의 것은 **상대 교차곱**이라 부른다. 비가환 대수의 `crossed-product-algebra` 도 교차곱이라는 별칭이 있고, ℝ³ 의 외적(cross product)과 영어 이름이 같다.
- **전이 준동형 q_!** 은 마르코프 연쇄의 전이행렬, 곡면의 전이 사상과 관계없다.
- **코사슬, 코사이클, 코경계**는 군 코호몰로지(`group-cohomology-intro.md`)와 같은 꼴의 말이다. 군의 것은 H^n(G, A), 공간의 것은 H^p(X; N) 이다. 둘을 잇는 진술은 없다.
- **H^p(X; R) 과 드람 코호몰로지 H^k(M)** 은 다른 정의이고, 둘이 동형이라는 진술(드람 정리)은 없다. 계수를 적지 않은 H^k(M) 이 어느 쪽인지 첫머리에 밝힌다.
- **오일러 지표**(이 강의와 단체 호몰로지. 둘은 같다: `euler-characteristic-of-a-finite-cw-complex` (2))와 **오일러 표수**(매끄러운 다양체, 드람 코호몰로지의 것)를 가른다. 둘을 잇는 진술은 없다.
- **방향**: 위상다양체의 방향은 국소 호몰로지의 단면, 매끄러운 다양체의 방향은 차트나 부피형식으로 정한 것이다. **방향 이중 덮개**(이 강의, `orientation-of-a-topological-manifold` (5))와 **방향 두 겹 피복**(`smooth-orientation-double-cover`)은 기호가 모두 M̃ 이고 잇는 진술이 없다.
- **차수**: 매끄러운 다양체의 deg(고유 사상, `top-cohomology-and-degree`)와 이 강의의 deg f 를 잇는 진술이 없다. 구면의 매끄러운 사상에서는 브라우어 차수 = 사상도이다(`local-degree-computations` (5)).
- **ω_n** 은 1의 거듭제곱근이 아니고 **ζ_n** 은 제타 함수나 원분체의 것이 아니다. **η** 는 호프 사상이다. **H(f)** 는 호프 불변량이고 호몰로지가 아니다.
- **사영 공식**(φ_\*(φ^\*a ⌢ ξ) = a ⌢ φ_\*ξ)은 삼각형의 제1 코사인 법칙의 별칭과 이름이 같다.
- **매장**은 상으로의 위상동형사상이다(`compact-manifold-is-a-retract-of-a-finite-complex`). 매끄러운 매장과 체의 매장이 아니다.

## 증명되어 번호로 인용하는 것

1단원(특이 호몰로지)에서 증명되어 번호로 인용하는 것: `singular-simplex-and-chain-complex`의 (1)–(6) ((1) 면의 관계 (2) ∂∂ = 0 (3) f_♯ (4) 아핀 단체의 경계 (5) 부분공간의 사슬, C_p(A) ∩ C_p(B) = C_p(A ∩ B) (6) 경로), `singular-homology`의 (1)–(5) ((1) 축약 호몰로지의 꼴 (2) 함자성 (3) 공집합과 한 점 (4) 0차의 분해 (5) 서로소인 두 열린집합), `singular-homology-and-path-components`의 (1)–(4) ((1) **H_0 은 경로 성분 위의 자유 가군** (2) 자연성 (3) 경로연결의 판정 (4) 성분마다의 직합), `cone-operator-on-convex-sets`의 (1)–(6) ((2) 뿔의 경계 (3) 순환은 경계 (4) 아핀 단체 (5) 자연성 (6) 곱), `natural-chain-operators`의 (1)–(4) ((1) 자연성 (2) 사슬 사상 판정 (3) 사슬 호모토피 판정 (4) 만들기), `homotopy-invariance-of-singular-homology`의 (1)–(4) ((1) 각기둥 (2) **호모토피 불변성** (3) 호모토피 동치, 축약가능, 변형 수축 (4) 수축사상), `first-singular-homology-and-fundamental-group`의 (1)–(5) ((1) 경로와 사슬 (2) **H_1 은 기본군의 아벨화** (3) 자연성과 밑점 (4) 경로연결이 아닐 때 (5) 원, 단일연결).

2단원(상대 호몰로지와 절제)에서 증명되어 번호로 인용하는 것: `relative-singular-homology`의 (1)–(7) ((1) 상대 순환 (2) **쌍의 긴 완전열** (3) 쌍의 사상 (4) 세 쌍 (5) 축약 (6) 콤팩트 받침 (7) 서로소인 열린 조각), `singular-subdivision`의 (1)–(4) ((1) ∂T + T∂ = Sd − i (2) 되풀이 (3) 크기 (4) 부분공간), `small-singular-chains`의 (1)–(5) ((3) **작은 사슬 정리** (4) 쌍 (5) 두 조각), `excision-theorem`의 (1)–(4) ((1) **절제** (2) 두 조각 (3) 열린 근방을 거치기 (4) 닫힌집합의 근방만), `singular-mayer-vietoris-sequence`의 (1)–(4) ((1) **완전열** (2) 축약 (3) 상대 꼴: ∂c = u + v 이면 δ_p[c] = [v] (4) 자연성), `singular-homology-of-balls-and-spheres`의 (1)–(5) ((1) **구면** (2) 공과 그 경계 (3) 원점을 뺀 공간 (4) 생성원 [ι_n] (5) 쌍의 자기 사상).

3단원(구면과 영역의 불변성)에서 증명되어 번호로 인용하는 것: `singular-and-simplicial-homology-agree`의 (1)–(6) ((2) **일치** (3) 부분 복합체와의 쌍 (4) 연속함수의 자연성 (5) 기본군 (6) 삼각화된 공간), `singular-homology-of-sphere-maps`의 (1)–(4) ((2) **사상도 d 이면 f_\*x = d·x** (3) ω_n (4) **n = 1 에서 사상도 = 감는 수**), `local-homology-and-dimension`의 (1)–(5) ((1) 근방에만 달렸다 (2) ℝⁿ 과 구면 (3) 근방의 생성원 (4) **차원의 불변성** (5) 경계점), `local-degree`의 (1)–(5) ((2) **국소 차수의 합 = 사상도** (3) 합성 (4) 호모토피 (5) 위상동형이면 ±1), `local-degree-computations`의 (1)–(6) ((1) 선형사상은 행렬식의 부호 (2) ℝⁿ 의 미분가능한 함수 (3) 구면 (4) **모든 정수의 사상도** f_k (5) **매끄러우면 사상도 = 브라우어 차수** (6) 다항함수), `complements-of-balls-and-spheres`의 (1)–(4) ((2) 공과 위상동형인 집합의 여집합 (3) 구면과 위상동형인 집합의 여집합은 H̃_{n−k−1} ≅ R (4) 같은 차원), `topological-jordan-brouwer-theorem`의 (1)–(4) ((1) **성분은 둘** (2) 공통의 경계 (3) ℝⁿ (4) n = 1), `invariance-of-domain`의 (1)–(4) ((1) **영역의 불변성** (2) 차원을 낮추는 연속인 단사는 없다 (3) 내부는 내부로 (4) 구면).

4단원(세포 호몰로지)에서 증명되어 번호로 인용하는 것: `finite-cw-complex`의 (1)–(8) ((1) 콤팩트, 연속의 판정 (2) 부분 복합체 (3) 세포의 위상 (4) 세포 붙이기 (5) 중심을 뺀 공간 (6) 곱 (7) 구면 (8) 단체 복합체), `homology-of-skeleta`의 (1)–(3) ((2) 세포의 류는 기저 (3) 뼈대), `cellular-homology`의 (1)–(6) ((2) **세포 호몰로지 = 특이 호몰로지** (3) 자연성 (4) 세포의 수 (5) 계수 (6) 단체 복합체), `cellular-boundary-formula`의 (1)–(6) ((2) **경계 공식**, k ≥ 2 (3) 1-세포 (4) 다 덮지 않으면 0 (5) 2-세포의 둘레 읽기 (6) 부분 복합체), `homology-of-projective-spaces`의 (1)–(5) ((2)(3) ℝPⁿ (4)(5) ℂPⁿ), `homology-of-lens-spaces`의 (1)–(5) ((4) 호몰로지 (5) q_i 에 따르지 않는다), `polygon-quotients-and-their-homology`의 (1)–(5) ((4) 낱말의 예 (5) 정해 준 호몰로지), `euler-characteristic-of-a-finite-cw-complex`의 (1)–(5) ((1) **세포 구조에 따르지 않는다** (2) 단체 복합체의 것과 같다 (3) 곱과 합집합 (4) 유한 피복 (5) 짝수 차원 구면의 작용).

5단원(계수와 곱공간)에서 증명되어 번호로 인용하는 것: `universal-coefficients-for-torsion-free-complexes`의 (1)–(7) ((2) **보편 계수 완전열** (3) 자연성 (4) 갈라지는 조건 (5) Tor₁ 이 사라질 때 (6) 모든 계수 (7) 체 계수), `tensor-product-of-chain-complexes`의 (1)–(8) ((6) κ_{p,q} 와 부호 (−1)^{pq} (7) 축소한 자료 (8) 짧은 완전열), `algebraic-kunneth-theorem`의 (1)–(6) ((1) **완전열** (3) 동형인 경우 (4) 갈라짐 (5) 호몰로지의 동형 (6) 보편 계수와의 관계), `shuffle-and-alexander-whitney-maps`의 (1)–(7) ((5) 자리 바꿈과 결합 (6) EZ(σ ⊗ ι_1) = (−1)^pP(σ)), `eilenberg-zilber-theorem`의 (1)–(6) ((3) **곱공간의 호몰로지** (4) 유일성 (5) 자리 바꿈 (6) 쌍), `kunneth-theorem-for-spaces`의 (1)–(5) ((2) 교차곱의 성질, 연결 준동형은 첫 자리 부호 없음·둘째 자리 (−1)^p (3) **퀴네트 완전열** (4) 교차곱만 남는 경우 (5) 갈라짐), `kunneth-examples`의 (1)–(6) ((2) 원환면 (3) 구면의 곱 (4) 𝐌_m 둘의 곱, ℝP² × ℝP² (5) 렌즈공간 (6) 𝕊² × 𝕊⁴ 와 ℂP³).

6단원(코호몰로지와 곱)에서 증명되어 번호로 인용하는 것: `singular-cohomology`의 (1)–(7) ((1) 쌍대 복합체 (2) 함자성 (3) 호모토피 (4) 0차 (5) 한 점 (6) 평가 (7) 서로소인 조각), `exact-sequences-in-singular-cohomology`의 (1)–(8) ((1) **긴 완전열** (2)(3) 작은 코사슬, 집합족 (4) 절제 (5) **마이어–비토리스**: (a\|_A, a\|_B), 차, δ^p[f] 는 A 쪽 연장 g 의 d^pg (6) 상대 꼴: f = g − k (7) 자연성 (8) **평가와 연결 준동형, 부호 없음**), `universal-coefficient-theorem-for-cohomology`의 (1)–(5) ((2) 세포 코호몰로지 (3) **유한 CW 복합체와 그 수축에서 갈라진다** (4) 꼬임, 체 (5) 정수), `cup-product`의 (1)–(6) ((1) 라이프니츠 (2) 결합, 단위원, 자연성 (3) 환 (4) 0차 (5) 서로소인 조각 (6) 교차곱), `graded-commutativity-of-cup-product`의 (1)–(6) ((2) **a ⌣ b = (−1)^{pq}b ⌣ a** (3) 교차곱의 부호 (4) 상대 류 (5) 홀수 차의 제곱 (6) 교차곱의 평가, 부호 없음), `relative-cup-product`의 (1)–(5) ((4) 사라지는 곱 (5) 연결 준동형, δ(b\|_A ⌣ a) = (−1)^q b ⌣ δa), `cap-product`의 (1)–(8) ((1) **∂(f ⌢ c) = f ⌢ ∂c + (−1)^{n−p}(d^pf) ⌢ c** (3) **(f ⌣ g) ⌢ c = f ⌢ (g ⌢ c)**, ⟨f ⌣ g, c⟩ = ⟨f, g ⌢ c⟩ (4) 사영 공식 (5) 쌍 (6) 첨가 사상 (7)(i) 부호 없음 (ii) (−1)^{n−p+1} (8) 닫힌집합의 근방), `cohomology-ring-of-a-product`의 (1)–(5) ((2) **교차곱이 동형인 조건** (3) 환 (4) 기저 (5) 자리를 바꾼 꼴).

7단원(코호몰로지 환과 응용)에서 증명되어 번호로 인용하는 것: `cohomology-rings-of-tori-and-sphere-products`의 (1)–(5) ((1) **원환면은 외대수** (2) 구면의 곱 (3) 쐐기공간과 다르다 (4) 원환면으로 가는 사상 (5) 자기사상의 행렬식), `double-cover-cohomology-sequence`의 (1)–(7) ((2) 전이 준동형 (3) 류 w_q (4) **긴 완전열** (5) 자연성 (6) 들어올림 (7) w_n), `cohomology-ring-of-real-projective-space`의 (1)–(4) ((1) **ℤ₂[T]/(T^{n+1})** (3) 수축이 아니다 (4) ℝP³ 과 ℝP² ∨ 𝕊³), `odd-maps-and-projective-spaces`의 (1)–(4) ((1) 유도하는 사상 (2) **홀사상의 사상도는 홀수** (3) 짝사상은 짝수 (4) ℝP^m → ℝPⁿ, m > n), `cup-length-and-contractible-covers`의 (1)–(4) ((1) 덮개의 수 > 컵 길이 (2) 실사영공간), `nonsingular-bilinear-maps`의 (1)–(5) ((1) 필요조건 (2) **r = s = n 이면 n 은 2의 거듭제곱** (3) 이항계수의 홀짝 (4) 다항식의 곱 (5) 작은 경우).

8단원(다양체와 쌍대성)에서 증명되어 번호로 인용하는 것: `topological-manifold`의 (1)–(7) ((1) 차트의 공 (2) 국소 호몰로지와 차원 (3) 곱 (4) 콤팩트 집합 나누기 (5) 성분 (6) 피복 (7) 예), `homology-near-compact-sets`의 (1)–(5) ((4) p > n 이면 0 (5) **n차의 류는 점에서 정해진다**), `orientation-of-a-topological-manifold`의 (1)–(7) ((2) **μ_K 가 하나 있다** (3) 닫힌 연결인 경우 (4) ℤ₂-방향은 늘 하나 (5) 방향 이중 덮개 (6) 최고 차수 (7) 예), `cech-cohomology-of-a-compact-subset`의 (1)–(6) ((1) 가군 (2) 연속함수와 제한 (3) 줄어드는 열 (4) 볼록 (5) 근방 맞추기 (6) 마이어–비토리스), `duality-for-compact-subsets`의 (1)–(4) ((2) **사다리: 둘째 성분에 −D_B, 연결 준동형은 (−1)^{n−p}** (3) **쌍대성** (4) ℤ₂), `compact-manifold-is-a-retract-of-a-finite-complex`의 (1)–(5) ((1) **ℝᴺ 으로의 매장** (2) 근방의 수축 (3) **유한 CW 복합체의 수축** (4) 성질 옮기기 (5) 유한생성과 χ(M)), `poincare-duality-for-topological-manifolds`의 (1)–(6) ((1) **a ⌢ [M] 은 동형** (2) 체 계수의 짝짓기 (3) 정수 계수 (4) 베티 수와 꼬임의 대칭 (5) χ(M) 의 제약 (6)(i)–(iv) 차수), `cohomology-ring-of-complex-projective-space`의 (1)–(5) ((2) **R[T]/(T^{n+1})**, T 는 2차 (3) 사상 (4) 몫사상은 영호모토픽이 아니다 (5) 호프 사상의 식), `alexander-duality`의 (1)–(4) ((1) **Ȟ^p(K; R) ≅ H̃_{n−p−1}(ℝⁿ − K; R)** (2) 성분의 수 (3) 근방의 수축이면 보통 코호몰로지 (4) 한 차원 낮은 다양체, 방향 가능), `hopf-invariant`의 (1)–(5) ((2) 호모토피 불변, n 홀수이면 0 (3) 합성하면 cd²H(f) (4) 호프 사상은 ±1 (5) n 짝수이면 모든 짝수).

## 다루지 않은 것과 조심할 것

- **다루지 않은 것**: 드람 정리, 세포가 무한히 많은 복합체, 콤팩트 받침 특이 코호몰로지, 이차 이상의 호모토피 군, 스틴로드 연산, 벡터다발, 국소계수, 경계가 있는 위상다양체의 쌍대성, 위상적 현수.
- **쌍대성은 닫힌 다양체와 그 콤팩트 부분집합에서만** 말한다. 콤팩트가 아닌 M 전체의 쌍대성은 없다(매끄러운 경우는 `de-rham-poincare-duality`, 실수 계수).
- **닫힌 위상다양체가 CW 복합체이거나 삼각화된다고 쓰지 않는다.** 유한 CW 복합체의 수축이라는 것만 있다. 유한생성과 보편 계수는 그것에서 나온다.
- **단체 복합체의 차원이 위상 불변이라는 진술은 없다.** 열린집합과 위상다양체의 차원은 `local-homology-and-dimension` (4), `topological-manifold` (2)에 있다.
- **코호몰로지의 퀴네트에는 조건이 있다**(`cohomology-ring-of-a-product` (2)): H^q(Y; R) 이 평탄하고 X 가 유한 CW 복합체이거나 그 수축. "언제나 환의 텐서곱"이라고 쓰지 않는다.
- **체흐 코호몰로지 Ȟ^p(K; R) 는 보통 코호몰로지와 다를 수 있다.** 근방의 수축이면 같다(`alexander-duality` (3)).
- **팔원수가 이 사이트에 없다.** `nonsingular-bilinear-maps` 의 예는 n = 1, 2, 4 이고, 영인자 없는 쌍선형사상이 그 밖의 n 에 있는지는 "2의 거듭제곱이어야 한다"까지만 말한다.
- **H(f) = 1 인 사상이 어느 n 에 있는지는 말하지 않는다.** n = 2 의 호프 사상과, n 이 짝수일 때의 모든 짝수만 있다.
- **렌즈공간의 분류는 없다.** 호몰로지가 q_i 에 따르지 않는다는 것만 있다.

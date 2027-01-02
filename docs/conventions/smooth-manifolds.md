# 매끄러운 다양체 (`smooth-manifolds`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 이 사이트에 없는 도구는 `missing-tools.md`. ℝᴺ 안의 다양체는 '미분위상 입문'(`differential-topology-intro.md`), 유클리드 공간의 형식은 '미분형식과 스토크스 정리'(`differential-forms-and-stokes.md`), 행렬군은 '행렬군과 리 대수 입문'(`matrix-groups-and-lie-algebras.md`)의 것을 잇는다.

## 강의 전체에서 지킨 것

- 매끄러운 다양체(대학원, 8개 단원 56개 항목. 1단원은 low-dimensional-topology, 리 군 항목은 lie-groups, 나머지는 differential-geometry). **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택과 의존 선택 포함)를 쓰지 않았다.**
- **다양체는 하우스도르프 공간에, 번호를 붙인(ℕ 의 부분집합으로) 차트들로 덮이는 극대 아틀라스를 준 것이다**(`abstract-smooth-manifold`). 이 강의의 말로는 "가산 아틀라스를 포함하는 극대 아틀라스"가 **매끄러운 구조**이다. 둘째 가산은 정의가 아니라 정리이다((3)(i)). 거꾸로 가산인 기저에서 시작할 때에는 차트를 고르는 함수 Θ 가 주어져야 한다((4)). "둘째 가산이면 다양체이다"라고 쓰지 않는다. 새 다양체를 만들 때에는 **가산 개의 차트에 번호를 붙여 준다**(`manifold-from-charts` 의 (가)).
- **차원은 하나로 정해져 있고 0 도 된다.** ℝ⁰ = {0} 에서 나가거나 들어오는 함수는 모두 매끄럽다. 좌표 접벡터를 쓰는 식에는 m ≥ 1 을 적는다. 공집합이 아니라는 것과 연결이라는 것은 가정으로 쓸 때마다 적는다.
- **"다양체"는 경계가 없는 것이다.** 6단원부터 "경계가 있는 다양체"라고 밝히고, 그것은 경계가 비어 있어도 된다. 7단원과 8단원의 코호몰로지는 경계가 없는 다양체에서만 정한다.
- **고르는 일은 정해진 자료로 한다.** 공의 열 하나를 정하면 콤팩트 소진과 국소 유한한 공의 덮개가 그 자료에서 정해진다(`compact-exhaustion-of-a-manifold` (2)(4)).
- **쌍대, 퀴네트, 일반적인 유한차원은 "유한한 볼록한 좋은 덮개를 가지면"이라는 가정 아래에서만** 말한다. 콤팩트하면 그런 덮개가 있다(`convex-good-cover` (2)). 모든 다양체에서 성립한다고 쓰지 않는다.
- **ℝᴺ 안의 다양체의 정리를 가져올 때에는 옮기기 원리를 쓴다**(`embedded-and-abstract-manifolds-agree` (6)). 매장은 `whitney-embedding-theorem` 이 준다.
- **드람 쪽 수는 "오일러 표수" χ(M), 단체 복합체와 특이 호몰로지 쪽 수는 "오일러 지표"이다.** 둘이 같다는 진술은 이 강의에 없다. 지표합 I(M) 과 오일러 표수가 같다는 것은 있다(`morse-inequalities-and-euler-characteristic` (4)).

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 차트, 아틀라스가 정하는 구조 | $(U, x)$, $\mathcal{A}$, $\widehat{\mathcal{A}}$ | `abstract-smooth-manifold`. **x 는 사상**이고 x_i 는 성분 함수이다 |
| 곱의 차트 | $x \times y$, $u \frown v$ | 같은 항목 (2)(ii). ⌢ 은 벡터를 이어 붙인 것이다. 대수적 위상수학의 캡곱과 기호가 같다 |
| 열린 공, 닫힌 공, 좌표 공 | $B(c, r)$, $C(c, r)$, $x^{-1}(B(c, r))$ | 같은 항목 (3). 공의 열에서는 B_k, B′_k(반지름 r_k, 2r_k) |
| 매끄러운 함수의 대수, 받침 | $C^\infty(M)$, $\operatorname{supp} f$ | `smooth-map-between-abstract-manifolds`. f 의 정의역은 M 전체 |
| 그라스만 다양체, 동차좌표 | $\operatorname{Gr}(k, n)$, $[v]$, $\mathbb{R}\mathrm{P}^n$ | `real-projective-space-and-grassmannian`. [v] 는 코호몰로지류의 대괄호와 다르다 |
| 몫다양체 | $\Gamma \backslash M$, $q$ | `quotient-by-a-free-action`. 왼쪽 작용이므로 왼쪽에 쓴다. 리 군의 몫은 G/H |
| 콤팩트 소진 | $(K_j)$ | `compact-exhaustion-of-a-manifold`. K_j ⊆ Int K_{j+1} |
| 접공간, 성분 | $T_pM$, $v^x$, $\frac{\partial}{\partial x_i}\big\vert_p$ | `tangent-space-as-derivations`. 원소는 **p 에서의 도함수**이다. v^x ∈ ℝᵐ 은 차트 x 에 관한 성분이다(거듭제곱이 아니다) |
| 미분, 속도 | $d_pF$, $\gamma'(t)$ | `differential-and-curves`. T_aℝ^P 는 ℝ^P 와 같은 것으로 본다. ℝᴺ 안의 접공간(속도의 집합)은 비교할 때 E_pM 으로 쓴다 |
| 접다발, 여접다발 | $TM$, $T^*M$, $Tx$, $TF$, $\pi$ | `tangent-bundle-of-an-abstract-manifold`. 수반작용소 T\* 가 아니다 |
| ℝᴺ 안의 접공간과의 동형 | $\kappa_p : E_pM \to T_pM$ | `embedded-and-abstract-manifolds-agree` (3). 역은 d_pι. 공의 부피 κ_n(`integration-on-manifolds-examples`)과 다르다 |
| 벡터장의 공간, 함수에 작용 | $\mathfrak{X}(M)$, $Xf$, $fX$ | `vector-field-as-derivation`. Xf 는 함수, fX 는 벡터장. 지표군 𝔛_q 와 글꼴이 같다 |
| 밀기, 당기기 | $F_*X$, $\theta_t^*Y$ | 밀기는 F 가 **미분동형일 때만**(같은 항목 (4)(ii)). 당기기는 `lie-derivative-of-a-vector-field` |
| 흐름 | $\theta_t$, $J_p$, $M_t$, $\mathcal{D}$ | `flow-on-an-abstract-manifold`. M_t = {p : t ∈ J_p}. 마팅게일의 M_n 이 아니다 |
| 시간에 따르는 벡터장의 해 | $\varphi_{t,s}$, $J_{s,p}$, $M_{t,s}$ | `isotopy-and-time-dependent-fields`. **시각 s 에서 시각 t 로** |
| 리 괄호, 리 미분 | $[X, Y]$, $L_XY$, $L_X\omega$ | [X, Y]f = X(Yf) − Y(Xf), **L_XY = [X, Y]**. 리 군의 왼쪽 곱셈 L_g 와 글자가 같다 |
| 접분포, 평평한 차트, 판 | $D$, $(U, z)$, $z'$, $z''$, $P_c$ | `distribution-on-a-manifold`. z′ 은 앞의 k 개, z″ 은 뒤의 m − k 개 성분 |
| 리 군 | $L_g$, $R_g$, $X^v$, $\mathfrak{g}$, $G_0$ | `lie-group`. X^v 는 v ∈ T_eG 가 정하는 **왼쪽 불변** 벡터장. [v, w] = [X^v, X^w]_e |
| 지수사상, 딸림 표현 | $\exp_G$, $\gamma_v$, $\operatorname{Ad}$, $\operatorname{ad}$ | `exponential-map-of-a-lie-group`. 리만 다양체의 지수사상과 다르다 |
| 교대형식, 형식 | $\operatorname{Alt}^k(V)$, $\Omega^k(M)$, $\omega_I$ | `differential-form-on-a-manifold`. Ω^k(M) 의 원소는 늘 매끄럽다. Alt⁰(V) = ℝ |
| 끼워 넣기 | $X \lrcorner \omega$ | `interior-product-and-lie-derivative-of-forms`. **첫 자리**에 넣는다. 0-형식에서는 0 |
| 왼쪽 불변 형식 | $\alpha^L$, $\delta\alpha$ | `invariant-forms-on-a-lie-group`. δ 는 Alt^k(𝔤) 위의 사상이다. 연결 준동형 δ 와 다르다 |
| 반공간, 경계 | $\mathbb{H}^m$, $\operatorname{bdry} M$, $x^\partial$, $j$ | `abstract-manifold-with-boundary`. ℍ^m = {u : **u₁ ≥ 0**}. 지수를 꼭 붙인다. j 는 경계의 포함사상 |
| 콤팩트 받침 형식 | $\Omega^k_c(M)$ | 같은 항목 |
| 방향, 차트의 부호 | $o_p$, $o^\mu$, $o^\partial$, $-o$, $s_x$ | `abstract-oriented-manifold`. s_x 는 방향 o 에 관한 차트 x 의 부호. 차원이 0 이면 방향은 점마다 1 이나 −1 |
| 방향 두 겹 피복 | $\widetilde{M}$, $\pi$, $\tau$ | `smooth-orientation-double-cover`. 원소는 (p, o). **연결이 아닐 수 있다** |
| 리만 부피형식, 경계의 것, 발산 | $dV_g$, $dS$, $\operatorname{div} X$, $\operatorname{Vol}_g(M)$ | `riemannian-volume-form`. dV_g 의 d 는 외미분이 아니다 |
| 구면의 부피형식 | $\omega_n$ | `integration-on-manifolds-examples`. 적분은 (n + 1)κ_{n+1} |
| 닫힌 형식, 완전 형식, 코호몰로지 | $Z^k(M)$, $B^k(M)$, $H^k(M)$, $[\omega]$ | `de-rham-cohomology`. **괄호 안에 다양체 하나만 적은 H^k(M) 은 드람 코호몰로지**이다. 특이 코호몰로지는 계수를 적어 H^p(X; R) |
| 호모토피 연산자 | $K$, $i_t$, $\partial_t$ | `homotopy-invariance-of-de-rham-cohomology`. **시간이 앞자리**: i_t(p) = (t, p) |
| 마이어–비토리스의 사상 | $r$, $s$, $\delta$, $\sigma_U$, $\sigma_V$ | `mayer-vietoris-for-de-rham-cohomology`. s(a, b) = a − b. δ[w] 는 U 에서 d(σ_V w) |
| 원의 각 형식 | $\lambda$, $\lambda_I$ | `de-rham-cohomology-of-spheres`. 원환면은 (𝕊¹)ⁿ. 몫 ℤⁿ∖ℝⁿ 의 형식 θ_i(`integration-on-manifolds-examples` (4))와 다르다 |
| 평균, 불변 부분 | $\operatorname{A}(\omega)$, $H^k(M)^\Gamma$ | `cohomology-of-a-finite-quotient` |
| 콤팩트 받침 코호몰로지 | $H^k_c(M)$, $[\omega]_c$, $j_*$ | `compactly-supported-cohomology`. j_\* 는 열린집합에서 0 으로 늘리기이고 포함사상과 **같은 방향**이다 |
| 올을 따른 적분 | $\pi_*$, $e_*$, $K$ | 같은 항목. **여기서는 시간이 뒷자리**: M × ℝ, i_t(p) = (p, t). K 도 앞 단원의 것과 다르다 |
| 콤팩트 받침 마이어–비토리스 | $\iota$, $\Sigma$, $d_*$ | `mayer-vietoris-with-compact-supports`. ι(α) = (α, −α), Σ(a, b) = a + b |
| 쌍대 사상 | $D_M : H^k(M) \to H^{m-k}_c(M)^\vee$ | `de-rham-poincare-duality`. D_M[ω]([η]_c) = ∫ ω ∧ η. 위상다양체의 D_K 와 다르다 |
| 차수 | $\deg f$ | `top-cohomology-and-degree`. f 는 매끄러운 고유 사상. 두 다양체에 방향이 있고 공역은 공집합이 아닌 연결 다양체 |
| 바깥곱, 푸앵카레 다항식 | $a \times b$, $P_M(x)$ | `de-rham-kunneth-formula`. a × b = π\*a ∧ ρ\*b |
| 오일러 표수, 지표합 | $\chi(M)$, $I(M)$, $c_k$, $b_k$ | `de-rham-euler-characteristic`, `morse-inequalities-and-euler-characteristic`. c_k 는 모스 지수가 k 인 임계점의 수, b_k = dim H^k(M) |
| 전체 부피 | $\operatorname{vol}(\mu)$ | `moser-theorem`. μ 가 스스로 정하는 방향으로 적분하므로 늘 양수 |

## 용어

- **도함수**(derivation)는 점 p 에서의 것(접벡터)과 C^∞(M) 전체의 것(벡터장)이 있다(`tangent-space-as-derivations`, `vector-field-as-derivation` (2)). 미분해서 얻는 함수도 도함수라 하므로 "p 에서의", "C^∞(M) 의"를 붙인다.
- **미분동형**은 C^∞ 이다. **국소 미분동형**은 모든 d_pF 가 동형사상인 것과 같다(`differential-and-curves` (4)).
- **잠김**(immersion), **잠수**(submersion), **매장**(embedding)은 `constant-rank-theorem`. 매장은 상이 닫혀 있을 것을 요구하지 않는다. **고유 사상**(`smooth-partition-of-unity-on-a-manifold`)인 단사 잠김은 상이 닫힌 매장이다.
- **부분다양체**는 조각 차트로 정하고 부분공간위상을 갖는다. **잠긴 부분다양체**는 위상이 다를 수 있다. **초기 성질**은 "M 으로 매끄럽고 상이 L 에 들면 L 로도 매끄럽다"는 것이다(`submanifold-of-an-abstract-manifold`).
- **정칙값**은 역상이 비어 있어도 된다.
- **국소 유한**은 부분집합의 가족의 성질이다(`compact-exhaustion-of-a-manifold`). 그래프의 국소 유한과 다르다.
- **완비**인 벡터장은 모든 적분곡선이 모든 시각에서 정의되는 것이고 거리의 완비와 다르다.
- **등위이동**(isotopy, `isotopy-and-time-dependent-fields`)은 열린구간으로 번호 붙인 미분동형의 족이고 φ₀ 이 항등사상이다.
- **접분포**(distribution), **대합적**, **적분다양체**, **잎**(최대 적분다양체)은 4단원. 적분다양체는 연결이 아니어도 되고, 잎은 연결이다.
- **리 부분군**은 잠긴 부분다양체인 것까지 넣는다(`lie-subgroup-correspondence`). 닫힌 것은 정확히 부분다양체인 것이다(`closed-subgroups-of-lie-groups` (1)).
- **부피형식**은 어느 점에서도 0 이 아닌 최고 차수의 형식이고, **리만 부피형식**은 계량과 방향이 정하는 하나이다.
- **경계의 방향**은 **바깥쪽 벡터를 맨 앞에** 둔다. ℍ^m 이 u₁ ≥ 0 이라 바깥쪽이 −e₁ 쪽이고, 그래서 차트의 부호는 s_{x^∂} = −s_x 이다(`abstract-oriented-manifold` (4)(i)).
- **볼록한 좋은 덮개**는 유한 교집합이 공집합이거나 ℝᵐ 의 **볼록 열린집합과 미분동형**인 열린 덮개이다(`convex-good-cover`). 책의 "좋은 덮개"(good cover)는 조건을 다르게 적으므로 이 사이트의 말로는 "볼록한"을 빼지 않는다.
- **연속사상이 유도하는 f\*** 는 콤팩트한 다양체 사이에서만 정했다(`de-rham-cohomology-of-continuous-maps`).
- **M 위의 모스 함수**, **영점의 지표**, **지표합**은 차트로 다시 정했고 ℝᴺ 안의 것과 같다(`morse-inequalities-and-euler-characteristic` (1)). M 은 콤팩트이다.
- **심플렉틱 형식**은 모든 점에서 비퇴화인 닫힌 2-형식이다(`moser-theorem`).

### 다른 강의와 겹치는 이름

- **판**: 평평한 차트의 판(plaque)과 피복 사상의 판(sheet)은 다르다. **잎**은 나무의 잎(차수 1 인 꼭짓점)과 다르다.
- **ℍ**: ℍ^m 은 닫힌 반공간이다. ℍ_c(소수 정리의 오른쪽 반평면), ℌ·𝔥(상반평면), 사원수(이 사이트는 𝐇)와 다르다.
- **지수사상**: 리 군의 exp_G, 리만 기하 입문의 측지선의 지수사상, 행렬 지수. 리 군의 것은 GL_n(F) 에서 행렬 지수와 같다(`exponential-map-of-a-lie-group` (4)).
- **차수**: 여기의 deg f 는 M 이 콤팩트할 때 미분위상 입문의 **브라우어 차수**와 같다(`top-cohomology-and-degree` (4)(iii)). 대수적 위상수학에서 특이 호몰로지로 정한 차수와 같다는 진술은 이 강의에 없다.
- **방향**: 접공간의 방향으로 정한 이 강의의 방향과 대수적 위상수학의 **R-방향**(국소 호몰로지)은 정의가 다르고 이 강의에 잇는 진술이 없다. 방향 두 겹 피복 M̃ 과 대수적 위상수학의 **방향 이중 덮개**도 따로 정의했다.
- **쌍대와 퀴네트**: `de-rham-poincare-duality` 와 `poincare-duality-for-topological-manifolds`, `de-rham-kunneth-formula` 와 `kunneth-theorem-for-spaces` 는 다른 정리이다. 제목으로 구별해 인용한다.
- **푸앵카레 다항식**: 콕세터 군의 것(길이를 센다)과 이름만 같다.
- **H^k**: 군 코호몰로지 H^n(G, A) 는 군과 계수를 적는다.
- **심플렉틱 형식**: 고전역학의 수학의 ω₀ 은 짝수 차원 유클리드 공간의 표준 형식이다. 모저의 정리의 ω₀ 은 두 형식 가운데 첫째일 뿐이다.
- **접분포**는 확률분포와 다르다. "분포"로 줄이지 않는다.

## 증명되어 번호로 인용하는 것

1단원(다양체와 단위분할)에서 증명되어 번호로 인용하는 것: `abstract-smooth-manifold`의 (1)–(6) ((1) 아틀라스가 정하는 구조, 차트의 제한 (2)(i) 열린 부분집합 (ii) 곱 (iii) 번호 붙은 서로소 합집합 (3)(i) **좌표 공은 가산 기저** (4) **둘째 가산에서 거꾸로** (5) 차원 (6)(i)–(iii) 열린집합, 벡터공간, 구면), `manifold-from-charts`의 (가)–(다)와 (1)–(3) ((1) 위상 (2) **구조** (3) 하우스도르프의 확인), `smooth-map-between-abstract-manifolds`의 (1)–(7) ((1)(i)–(iv) 차트에 따르지 않음 (2)(i)–(iii) 합성, 제한, 붙이기 (3) 곱 (4)(i)–(iv) 미분동형과 차트 (5) 대수 (6) **범프 함수** (7)(i)(ii) 0 으로 늘리기), `real-projective-space-and-grassmannian`의 (1)–(5) ((1) 콤팩트 다양체 (2) 사영 행렬 (3) 차트 읽기 (4) 실사영공간 (5) 직교 여공간), `quotient-by-a-free-action`의 (가)(나)와 (1)–(6) ((1) **몫다양체** (2) 몫에서 나가는 사상 (3) (나) ⇔ 하우스도르프 (4) 유한군 (5) ℤᵐ∖ℝᵐ (6) 실사영공간), `compact-exhaustion-of-a-manifold`의 (1)–(5) ((1) 공의 열 (2) **소진** (3) 콤팩트 집합을 삼킨다 (4) 국소 유한한 공의 덮개 (5) 국소 유한한 가족), `smooth-partition-of-unity-on-a-manifold`의 (1)–(5) ((1) 국소 유한한 합 (2)(i)(ii) **단위분할** (3) 닫힌집합에서 1 (4) 매끄러운 상계 (5) 고유한 함수).

2단원(접공간과 부분다양체)에서 증명되어 번호로 인용하는 것: `tangent-space-as-derivations`의 (1)–(5) ((1) 국소성 (2) 열린 부분집합 (3) **기저** (4) 좌표 바꾸기 (5) 차트마다의 벡터로 본 접공간), `differential-and-curves`의 (1)–(6) ((1) 연쇄법칙 (2) 좌표 (3)(i)–(iii) 곡선 (4) **역함수 정리** (5) 미분이 0 (6) 곱), `tangent-bundle-of-an-abstract-manifold`의 (1)–(5) ((1) 다양체 (2) TF (3) 열린 부분집합과 곱 (4) 단면의 성분 (5) **평행화 가능**), `constant-rank-theorem`의 (1)–(6) ((1) **계수 정리** (2) 계수는 줄지 않는다 (3) 잠김 (4)(i) 잠수는 열린 사상 (ii) 국소 단면 (iii) **전사인 잠수에서 내려오기** (5) 단사이고 계수가 일정하면 잠김 (6) 고유 사상), `submanifold-of-an-abstract-manifold`의 (1)–(5) ((1) 구조 (2)(i) 초기 성질 (ii) 확장 (3) 매장의 상 (4) **정칙값의 역상** (5) 유일성), `embedded-and-abstract-manifolds-agree`의 (1)–(6) ((1) 집합 (2) 사상과 매개화 (3) **접공간 κ_p** (4) 미분 (5) 접다발과 벡터장 (6) **옮기기 원리**), `whitney-embedding-theorem`의 (1)–(4) ((1) 차원이 낮은 상의 여집합은 조밀 (2) 차원 낮추기 (3) **콤팩트이면 ℝ^{2m+1}** (4) **고유 매장 ℝ^{4m+3}**).

3단원(벡터장과 흐름)에서 증명되어 번호로 인용하는 것: `vector-field-as-derivation`의 (1)–(5) ((1) 매끄러움 (2) **도함수** (3) 리 괄호 (4)(i)(ii) F-관련과 밀기 (5) 넓히기), `flow-on-an-abstract-manifold`의 (1)–(7) ((1) 최대 적분곡선 (2) **흐름** (3) 고정한 시각 (4) 끝나면 콤팩트 집합을 벗어난다 (5)(i)(ii) 완비 (6) 관련된 벡터장 (7) 접하는 닫힌 부분다양체), `isotopy-and-time-dependent-fields`의 (1)–(5) ((1)(i)–(iv) 최대 해 (2) 벗어난다 (3) 모든 시각에서 정의될 때 (4) **등위이동과 벡터장** (5) **연결이면 점을 옮긴다**), `lie-derivative-of-a-vector-field`의 (1)–(4) ((1) **L_XY = [X, Y]** (2) 모든 시각 (3) 보존 (4) 시간에 따르는 경우), `commuting-flows`의 (1)–(5) ((1) 바꿀 수 있는 범위 (2) 국소 (3) **완비일 때** (4)(5) 여럿의 흐름), `straightening-vector-fields`의 (1)–(4) ((1) 하나 (2) **교환하는 여럿** (3) 가로지르는 부분다양체 (4) 흐름의 꼴).

4단원(프로베니우스 정리와 리 군)에서 증명되어 번호로 인용하는 것: `distribution-on-a-manifold`의 (1)–(5) ((1) 국소 틀로 판정 (2) 판 (3) 필요조건 (4) 차원 0, 1, m (5) 계수가 일정한 사상의 핵), `frobenius-theorem`의 (1)–(4) ((1) **세 조건의 동치** (2) 번호 붙은 평평한 차트 (3) 평평한 차트 안의 적분다양체 (4) 두 차트의 판), `maximal-integral-manifold`의 (1)–(7) ((1) **잎** (2) 분할 (3) 적분다양체와 잎 (4) 만나는 판은 가산 개 (5) **초기 성질** (6) 미분동형 (7) 양 끝의 차원), `lie-group`의 (1)–(8) ((1) 왼쪽 불변 벡터장, 평행화 가능 (2) **리 대수** (3) 전단사이고 계수가 일정하면 미분동형 (4)(i)–(iii) 준동형 (5) G₀ (6) 곱 (7)(i)(ii) 부분다양체인 부분군 (8) GL_n(F)), `exponential-map-of-a-lie-group`의 (1)–(8) ((1) 한 매개변수 부분군, 흐름 g exp(tv) (2) 매끄러움 (3) 준동형 (4) 행렬 (5)(i)–(iii) **Ad 와 ad** (6) 합의 지수 (7) 교환 (8) **연결 아벨 리 군은 𝕋^d × ℝ^{n−d}**), `lie-subgroup-correspondence`의 (1)–(5) ((1) 왼쪽 불변 접분포 (2)(i)(ii) 리 부분군은 적분다양체 (3) **대응** (4) 포함 (5) 정규부분군과 아이디얼), `closed-subgroups-of-lie-groups`의 (1)–(5) ((1) **닫힌 부분군 정리** (2) **연속 준동형은 매끄럽다** (3)(i)(ii) 안정자와 중심 (4) 닫힌 행렬군 (5)(i)–(iii) **몫 G/H**), `lifting-lie-algebra-homomorphisms`의 (1)–(4) ((1) 피복인 준동형 (2) **단일연결이면 올림** (3) 국소 준동형 (4) 단일연결인 리 군의 비교).

5단원(다양체 위의 미분형식)에서 증명되어 번호로 인용하는 것: `differential-form-on-a-manifold`의 (1)–(7) ((1) 교대형식의 기저 (2)(i)–(iv) 계수 (3) 연산 (4)(i)(ii) 당김 (5)(i)(ii) ℝᵐ 의 형식과의 일치 (6)(i)–(iii) 붙이기와 늘리기 (7) **텐서 판정**), `exterior-derivative-on-a-manifold`의 (가)–(라)와 (1)–(5) ((1) 차트 (2) 국소성 (3) 당김 (4) 함수로 만든 형식 (5) **불변 공식**), `interior-product-and-lie-derivative-of-forms`의 (1)–(6) ((1)(i)–(iii) 끼워 넣기 (2) 모든 시각 (3) 규칙, d 와 바뀐다 (4) 벡터장을 넣은 함수 (5) 보존 (6) 관련된 벡터장), `cartan-formula`의 (1)–(3) ((1) **L_Xω = X ⌟ dω + d(X ⌟ ω)** (2)(i)–(iii) 교환 공식 (3) **시간에 따르는 경우**), `frobenius-by-forms`의 (1)–(5) ((1)(i)–(iii) 형식과 접분포 (2)(i)–(iv) 대합성의 판정 (3) 함수로 적기 (4) **형식 하나와 적분인자** (5) 적분다양체), `invariant-forms-on-a-lie-group`의 (1)–(6) ((1)(i)–(iii) 항등원에서의 값 (2) 쐐기곱과 외미분 (3) **마우러–카르탕 방정식** (4) 야코비 항등식 (5) 준동형 (6) 행렬군).

6단원(방향과 적분)에서 증명되어 번호로 인용하는 것: `abstract-manifold-with-boundary`의 (1)–(7) ((1)(i)–(iii) 경계는 차트에 따르지 않는다 (2) 경계와 그 나머지 (3)(i)–(vi) **그대로 쓰는 진술** (4) 안쪽과 바깥쪽 (5) 받침 (6) **0 이상인 쪽** (7) ℝᴺ 안의 것과의 일치), `abstract-oriented-manifold`의 (1)–(8) ((1) 부호 (2)(i)–(iii) **방향 ⇔ 부피형식** (3) 연결이면 없거나 둘 (4)(i)(ii) 경계의 방향 (5) 곱의 방향 (6) 미분의 부호 (7) 평행화 가능, 정칙값의 역상 (8) 일치와 구면의 표준 방향), `smooth-orientation-double-cover`의 (1)–(6) ((1) 구조 (2) 방향은 단면 (3) **연결이면 방향이 있다 ⇔ M̃ 이 연결이 아니다** (4) 알아보기 (5) **지표 2 인 부분군이 없으면 방향이 있다** (6) ℝPⁿ), `integral-of-a-form-on-a-manifold`의 (1)–(5) ((1) 잘 정해진다 (2)(i)–(iii) 성질과 변수변환 (3) 유클리드 공간 (4) **상자로 나누어 계산하기** (5) 곱), `stokes-theorem-on-a-manifold`의 (1)–(7) ((1) **스토크스 정리** (2) 경계가 없을 때 (3) 곡선 (4) 부분적분 (5) 닫힌 형식 (6) **경계로의 매끄러운 수축사상은 없다** (7) 호모토피), `riemannian-volume-form`의 (1)–(6) ((1) 계량의 존재 (2) dV_g (3) 발산 (4) **발산 정리** (5) 부피를 보존하는 흐름 (6) 부피), `integration-on-manifolds-examples`의 (1)–(5) ((1) 구면 (2) **부피형식은 외미분이 아니다** (3) 대척 사상 (4) 원환면 (5)(i)–(iii) 콤팩트 리 군의 불변 적분).

7단원(드람 코호몰로지)에서 증명되어 번호로 인용하는 것: `de-rham-cohomology`의 (1)–(7) ((1) 사슬 복합체 (2) 당김 (3) **곱** (4) 0차 (5) 서로소 합집합 (6) **푸앵카레 보조정리** (7) 유클리드 공간의 형식과의 관계), `homotopy-invariance-of-de-rham-cohomology`의 (1)–(4) ((1) **dK + Kd = i₁\* − i₀\*** (2) 불변성 (3) 호모토피 만들기 (4)(i)–(v) 동치, ℝⁿ × M, 변형 수축, 한 점, 원점을 뺀 공간), `mayer-vietoris-for-de-rham-cohomology`의 (1)–(7) ((1) 형식의 짧은 완전열 (2) 연결 준동형 (3) **긴 완전열** (4) 자연성 (5) 순서를 바꾸면 −δ (6) 곱 (7) 차원), `de-rham-cohomology-of-spheres`의 (1)–(5) ((1) **구면** (2) 적도 (3) 원과의 곱 (4) 원환면 (5) 점을 뺀 공간), `cohomology-of-a-finite-quotient`의 (1)–(5) ((1) 몫 위의 형식 (2) **H^k(Γ∖M) 과 H^k(M)^Γ** (3) 대척 사상 (4) ℝPⁿ (5) 클라인 병), `convex-good-cover`의 (1)–(5) ((1) 작은 공의 상은 볼록 (2) **콤팩트이면 있다** (3) 예와 곱 (4) **마이어–비토리스 귀납 원리** (5) 유한차원), `de-rham-cohomology-of-continuous-maps`의 (1)–(4) ((1) 매끄러운 사상으로 바꾸기 (2) f\* (3) **위상 불변성** (4) 호모토피 동치가 아닌 다양체).

8단원(쌍대와 차수)에서 증명되어 번호로 인용하는 것: `compactly-supported-cohomology`의 (1)–(4) ((1)(i)–(v) 기본 성질 (2) **직선과의 곱** (3) ℝⁿ (4) 볼록 열린집합), `mayer-vietoris-with-compact-supports`의 (1)–(4) ((1) 형식의 짧은 완전열 (2) 연결 준동형 (3) 긴 완전열 (4) 유한차원), `de-rham-poincare-duality`의 (1)–(5) ((1)(iii) **사다리의 부호 D_M(δu)(c) = (−1)^{k+1}D_W(u)(d_\*c)**, u ∈ H^k(W) (2) **쌍대** (3) 콤팩트, 홀수 차원, 4r + 2 차원 (4) 콤팩트가 아닌 경우 (5) 3차원), `top-cohomology-and-degree`의 (1)–(6) ((1)–(3) **최고 차수** (4)(i)–(iii) **차수, 정칙값으로 계산, 브라우어 차수와의 일치** (5)(i)–(iv) 성질 (6) 차수가 0 이 아니면 f\* 는 단사), `de-rham-kunneth-formula`의 (1)–(4) ((1)(2) **퀴네트** (3) 푸앵카레 다항식 (4) 곱의 부호), `de-rham-euler-characteristic`의 (1)–(5) ((1) 더하기 (2) 곱 (3) **피복** (4) 홀수 차원이면 0 (5) 값), `morse-inequalities-and-euler-characteristic`의 (1)–(6) ((1) ℝᴺ 으로 옮기기 (2)(3) **모스 부등식** (4) **χ(M) = Σ(−1)^k c_k = I(M)** (5) 벡터장의 영점 (6) 호모토피 불변), `moser-theorem`의 (1)–(3) ((1) **모저의 정리** (2) 부피형식의 분류 (3) 심플렉틱 형식).

## 다루지 않은 것과 조심할 것

- **다루지 않은 것**: 드람 정리(드람 코호몰로지와 특이 코호몰로지의 비교), 2m 차원까지 낮추는 휘트니 정리, 일반 벡터다발과 접속, 리의 셋째 정리(모든 유한차원 리 대수가 어떤 리 군의 것이라는 것)와 아도의 정리, 리 군의 보편 피복군, 유한한 볼록한 좋은 덮개가 없는 다양체의 푸앵카레 쌍대, 호지 이론, 밀도와 방향 없는 적분, 횡단성과 엽층의 일반론, 콤팩트 리 군의 불변 형식과 드람 코호몰로지의 비교, 콤팩트가 아닌 다양체 사이의 연속사상이 유도하는 f\*.
- **추상 다양체에 대한 사드 정리는 번호 붙은 진술이 없다.** 쓸 수 있는 것은 차수를 정할 때의 "정칙값이 있다"(`top-cohomology-and-degree` (4)(ii). 차원이 같고 고유 사상일 때)와 `whitney-embedding-theorem` (1)(차원이 낮은 다양체의 상의 여집합은 조밀하다)이다.
- **휘트니 정리의 차원**: 콤팩트하면 2m + 1, 일반은 4m + 3 이다. "모든 다양체가 ℝ^{2m+1} 에 매장된다"는 진술에 없다.
- **시간의 자리가 단원마다 다르다.** 7단원은 ℝ × M, 8단원의 `compactly-supported-cohomology` 는 M × ℝ 이다. K 의 식도 다르다: dKω + Kdω = i₁\*ω − i₀\*ω, 그리고 ω − e_\*π_\*ω = (−1)^{k−1}(dKω − Kdω).
- **H^k 와 H^k_c 는 방향이 다르다.** 열린집합의 포함에서 H^k 는 제한, H^k_c 는 j_\* 이다. H^k_c 의 당기기는 고유 사상에서만 된다. H^k_c(ℝⁿ) 이 n 에 따르므로 H^k_c 는 호모토피 불변이 아니다((3)).
- **D_M 은 H^k → (H^{m−k}_c)^∨ 이다.** 반대쪽 H^{m−k}_c → (H^k)^∨ 를 쓰려면 유한차원이라는 가정을 밝힌다.
- **위상 불변성은 콤팩트할 때만 진술했다**(`de-rham-cohomology-of-continuous-maps` (3)).
- **경계가 있는 다양체 둘의 곱은 정하지 않는다.** 한쪽은 경계가 없어야 한다(`abstract-oriented-manifold` (5)).
- **부분적분의 부호**: ∫ dω ∧ η = ∫_{bdry M} j\*(ω ∧ η) + (−1)^{k+1}∫ ω ∧ dη. k 는 ω 의 차수이다(`stokes-theorem-on-a-manifold` (4)).

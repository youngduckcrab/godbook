# 프랙털 기하 입문 (`fractal-geometry-intro`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 이 사이트에 없는 도구는 `missing-tools.md`.

## 강의 전체에서 지킨 것

- 8단원 57개 항목. 분야는 measure-theory 36개, dynamical-systems 16개(1단원의 뒤 넷, `strongly-separated-attractors`, `visit-frequencies-of-the-chaos-game`, 8단원 전부), topology 3개(`hausdorff-distance`, `completeness-of-hausdorff-distance`, `blaschke-selection-theorem`), real-analysis 2개(`takagi-function`, `weierstrass-function`). **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택·의존 선택 포함)를 쓰지 않았다.** "선택 없이는 안 된다"고 쓰지 않는다.
- **하우스도르프 측도의 임의의 가산 합집합은 진술하지 않는다.** 있는 것은 유한 개(`hausdorff-measure-of-unions` (1)), 덮개열의 족이 함수로 주어진 열((2)), 가산집합((3)), 유계 기저열이 있는 공간의 콤팩트 집합열(`hausdorff-measure-of-compact-sets` (3)(ii))이다. 차원은 `hausdorff-dimension` (4).
- **보렐 측도와 측도의 확장을 쓰지 않는다.** 질량은 집합대수 위의 유한 가법 질량이나 이진 질량이다. 그래서 질량 분포 원리, 프로스트만, 에너지, 사영, 곱의 아래 어림은 모두 **콤팩트 집합**에 대한 것이다.
- **정규화 상수를 곱하지 않는다.** ℋⁿ 과 부피는 같지 않고 vol(R) ≤ ℋⁿ(R) ≤ (√n)ⁿ vol(R) 만 있다(`hausdorff-measure-and-volume` (3)). ℋ¹ 은 구간의 길이와 같다((1)).
- **공집합과 유계가 아닌 집합**: dim_H 는 모든 부분집합에 정하고 값이 [0, ∞] 에 있으며 dim_H ∅ = 0 이다. **상자 차원은 공집합이 아닌 유계집합에만** 정한다. 공간은 ℝⁿ 과 ℝ 이고, **ℂ 의 부분집합의 상자 차원은 `open-set-condition` 이 ℝ² 로 옮겨 정한다.** 덮개 수 cvn 은 아무 거리공간의 공집합이 아닌 완전유계 집합에 정한다.
- **ℝ 과 ℝ¹ 을 구별한다.** ℝ 의 부분집합은 E\* = {te₁ : t ∈ E} 로 옮긴다: `box-dimension` (5), `hausdorff-measure-under-lipschitz-maps` (5)(iii), `mass-distribution-principle` (5). 이진 정육면체와 이진 질량은 ℝⁿ 의 것이라 ℝ 에 바로 쓰지 않는다.
- **축소사상계의 축소 상수는 0 도 된다**(`iterated-function-system`). 상수는 사상과 함께 정해 둔 수이고 가장 작은 것일 필요가 없다. **축소비의 지수는 상수가 모두 양수일 때만** 있다(0 이 섞이면 `similarity-exponent` (4)). 닮음사상의 닮음비는 늘 양수이다.
- **J_c = ∂K_c 로 정의한다**(`julia-set`). 출처(Milnor, Fornæss)는 구면 값의 정규족으로 정의하고 이 사이트의 정규족은 ℂ 값이다. K_c 의 밖에서도 (f_cⁿ) 은 이 사이트의 정규족이 아니므로 "J_c 는 정규족이 아닌 점의 집합"이라고 쓰지 않는다((2)(ii)).
- "칸토어 집합"이라는 일반 이름을 쓰지 않는다. **"칸토어의 삼분 집합"**(`cantor-set-is-null` 의 C)만 쓴다.
- **싣지 않은 것**: 카라테오도리의 정리와 보렐 측도로 본 ℋ^s, 보렐집합의 프로스트만·사영·곱, 정확한 부피 상수, 채우기 차원, 자기아핀 집합, 바이어슈트라스 함수의 미분불가능성과 그 그래프의 하우스도르프 차원, 가케야 집합의 하우스도르프 차원, 사영의 길이가 양수라는 정리, 밀어내는 주기점의 조밀성(일반의 c), 유리함수의 줄리아 집합, 망델브로 집합의 연결성.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 콤팩트 집합의 공간, 하우스도르프 거리 | $\mathscr{K}(X)$, $\operatorname{hdist}(A, B)$ | `hausdorff-distance`. 𝒦(X) 의 원소는 **공집합이 아니다**. 해밍 거리 $d_{\mathrm H}$ 와 헷갈리지 않게 d_H 를 쓰지 않는다. `hanging-chain` 의 𝒦 는 곡선의 집합이다 |
| 축소사상계, 허친슨 연산자 | $\mathbf{f} = (f_1, \dots, f_N)$, $c$, $\operatorname{Hut}_{\mathbf f}$ | `iterated-function-system`. 공집합이 아닌 완비 거리공간 위. c = max c_i |
| 낱말의 합성 | $f_u$, $c_u$, $r_u$ | f_u = f_{u₁} ∘ ⋯ ∘ f_{u_n}. **마지막 글자의 사상을 먼저 적용한다.** 빈 낱말이면 항등과 1. 낱말, [u], S^ℕ 는 에르고딕 이론 입문 `probability-on-infinite-sequences` 의 것. 상수가 양수이면 r_i, r_u 로 쓴다 |
| 주소 사상, 끌개 | $\operatorname{adr}$, $K$, $D_a$ | `address-map`, `attractor-of-an-iterated-function-system`. adr : S^ℕ → X, K = adr(S^ℕ). 동역학계의 여정 h(점에서 열로)와 방향이 반대이다. D_a = max d(a, f_i(a)) |
| 자릿수 집합, 격자 집합 | $K_D$ | `digit-sets-as-attractors`. D 가 숫자의 집합이면 [0, 1] 의, 숫자의 쌍의 집합이면 ℝ² 의 부분집합. **글자 i 의 숫자는 δ_i** 이고 글자는 1 부터, 숫자는 0 부터이다 |
| 덮개 수 | $\operatorname{cvn}(E, \delta)$, $\operatorname{cvn}_k(E)$ | `covering-number-at-a-scale`. 지름이 δ **이하**인 집합의 최소 개수. cvn_k = cvn(·, 2^{−k}) |
| 격자·이진 정육면체 | $Q_\delta(m)$, $\mathcal{D}(\delta)$, $\mathcal{D}_k$, $\mathcal{D}$ | 같은 항목(𝒟 는 `mass-distribution-principle`: 모든 𝒟_k, k ≥ 0 의 합집합). **반열린** 정육면체이고 k ≥ 0. ℤⁿ 은 여기서 좌표가 정수인 ℝⁿ 의 점 전체(ℤ-가군이 아니다). 유도 나무 𝒟_G, 모닉 약수 𝒟(f) 와 다르다 |
| 격자·공·떨어진 점의 개수 | $G(E, \delta)$, $U(E, \delta)$, $P(E, \delta)$ | `box-dimension-by-grids`. G 는 7단원이 그대로 쓴다. P 의 점들은 거리가 δ **보다 크다** |
| 상자 차원 | $\underline{\dim}_{\mathrm B}$, $\overline{\dim}_{\mathrm B}$, $\dim_{\mathrm B}$ | `box-dimension`. dim_B 는 둘이 같을 때만 쓴다. 벡터공간의 dim 과 다르다 |
| 이어 붙인 집합 | $A \frown B$ | `box-dimension-of-products`. {x ⌢ y}. ℝ^{n+m} 의 부분집합이고 순서쌍의 곱집합 A × B 와 구별한다 |
| 축소비의 지수, 멈춤 낱말 | $s$, $r_{\min}$, $W_\delta$, $u^-$ | `similarity-exponent`. Σ r_i^s = 1. W_δ = {u : r_u ≤ δ < r_{u⁻}}, **0 < δ < 1**. u⁻ 는 끝 글자를 뗀 낱말 |
| 지름값, 하우스도르프 측도 | $\operatorname{dm}_s$, $\mathscr{H}^s_\delta$, $\mathscr{H}^s$ | `hausdorff-measure`. dm_s 는 **s = 0 이면 공집합이 아닌 집합에서 1**, s > 0 이면 한 점 집합에서 0, ∅ 에서는 늘 0. 덮는 집합의 지름은 δ 이하. `huffman-coding` 의 ℋ_i 와 다르다 |
| 하우스도르프 차원 | $\dim_{\mathrm H}$ | `hausdorff-dimension`. 하첨자는 로만체 H |
| 이진 질량, 이진 함량 | $\mu$, $M_{K,s}$, $T_{K,s}$, $\sigma_{K,s}$, $\mu_{K,s}$ | (DM1)–(DM3)은 `mass-distribution-principle`, 나머지는 `frostman-lemma-for-compact-sets`. μ 는 𝒟 위의 함수이고 총합이 1. μ_{K,s} 와 상수 1/T_{K,s} 는 K, s 만으로 **식으로** 정해진다 |
| 이진 에너지 합 | $e_k(\mu)$, $\mathcal{E}_t(\mu)$, $R_{t,k_0}(\mu)$ | `dyadic-energy-bound`. 값은 [0, ∞]. 변분법의 초과함수 𝓔_L 과 글자만 같다. "에너지"라고만 쓰지 않는다(덧셈 에너지, 파동방정식·회로망·뉴턴 방정식의 에너지와 다르다) |
| 끌개 위의 확률과 평균 | $\mathcal{A}_K$, $\nu_\rho$, $\mathrm{E}_\rho(g)$ | `natural-probability-on-an-attractor`. ν_ρ 는 집합대수 𝒜_K 위의 것이고 **콤팩트 집합이나 조각이 늘 𝒜_K 에 들지는 않는다**(강한 분리이면 조각이 든다). E_ρ 는 이산 확률의 기댓값 𝔼 와 다르고, 적분이 아니라 유한 합의 극한이다. 덧셈 에너지 E₊ 와도 다르다 |
| 가장 가까운 정수까지의 거리 | $\delta_{\mathbb{Z}}(t)$ | `takagi-function`. 스펙트럼 그래프 이론 `cosine-inequality-for-shears` 의 것과 같은 함수를 다시 정했다 |
| 타카기 함수 | $\operatorname{tak}$, $\operatorname{tak}_n$, $c_{n,j}$ | 같은 항목. tak_n 은 k = 0, …, n − 1 의 합 |
| 바이어슈트라스 함수 | $W$, $\lambda$, $b$, $\alpha$ | `weierstrass-function`. b ≥ 2 는 정수, 1/b < λ < 1, α = −ln λ/ln b. 퍼텐셜 W, 멈춤 낱말 W_δ 와 다르다 |
| 그래프 | $\Gamma_f$, $\Gamma_W$ | `graph-of-the-takagi-function`. [0, 1] 위의 연속함수의 그래프 |
| 사영 | $p_\theta$, $Z_K$ | `projections-of-compact-plane-sets`. **p_θ : ℝ² → ℝ**(직선 위의 좌표)이고 평면으로 가는 직교사영이 아니다. θ ∈ [0, π). Z_K 는 예외인 방향의 영집합 |
| 이차다항식, 채워진 줄리아 집합, 줄리아 집합 | $f_c$, $\mathrm{K}_c$, $\mathrm{J}_c$ | `filled-julia-set`, `julia-set`. **로만체.** f_c(z) = z² + c, f_cⁿ 은 반복, f_c(z)ⁿ 은 거듭제곱. 계산 가능성 2 의 K, K_{=i} 와 야코비 행렬 J 와 다르다 |
| 원판의 역상 | $D_m$, $\rho$ | `filled-julia-set` (2). D_m = {\|f_c^m(z)\| < ρ}, ρ > 2 이고 ρ > \|c\|. 7·8번째 항목(`connected-filled-julia-sets`, `cantor-julia-sets`)이 그대로 쓴다. 5단원의 ρ(글자의 확률)와 다르다 |
| 탈출 속도 함수 | $\operatorname{grn}_c$, $\ln^{+}$, $A_c$ | `escape-rate-function`. ln⁺ r = ln max{1, r}. "그린 함수"는 별칭일 뿐이다 |
| 망델브로 집합 | $\operatorname{Mand}$ | `mandelbrot-set`. **c 의 평면**의 부분집합 |
| 심장형과 원판 | $\mathrm{M}_1$, $\mathrm{M}_2$ | `shape-of-the-mandelbrot-set`. 끌어당기는 고정점, 끌어당기는 주기 2 인 궤도가 있는 c 전체 |

**항목 안에서만 쓰는 이름**: 끈질긴 열(`blaschke-selection-theorem`), Δ·λ_i(y)·a_i(u)(`sierpinski-triangle`), γ·π(x)·p_i·P_n·V(`koch-curve`. π 는 원주율이 아니다. γ 는 6단원도 쓴다), T(`strongly-separated-attractors` 의 펴는 사상), 𝓕^s_δ(`hausdorff-measure-of-compact-sets`), 𝒥_m·N_m(α, β)(`hausdorff-measure-of-the-cantor-set`), M_n(g, a)(`natural-probability-on-an-attractor`), rev(u)(`visit-frequencies-of-the-chaos-game` 의 증명. 뒤집은 낱말이고 오토마타와 형식언어의 rev 와 같은 뜻), q·ℓ·h(`open-set-condition`. q 는 `moran-hutchinson-theorem` 도 쓴다), C_s(`compact-sets-of-prescribed-dimension`. `annulus`, `multivariate-division` 의 C_s 와 글자만 같다), B·τ_i·y(a, t)(`besicovitch-set`), P_n(c) = f_cⁿ(0)(`mandelbrot-set`), d_\*·A(`cantor-julia-sets`), R(`filled-julia-set` (5), `dimension-of-cantor-julia-sets`).

## 용어

- **끌개**는 축소사상계의 것이다. **끌어당기는** 주기 궤도와 다른 말이고, 8단원에서 "끌개"는 `cantor-julia-sets`, `dimension-of-cantor-julia-sets` 의 두 역가지로 된 축소사상계에만 쓴다.
- **곱셈인자·끌어당긴다·밀어낸다**(`julia-set`)는 복소 도함수로 정한 f_c 의 주기 궤도의 말이고, **절댓값이 1 보다 작다·크다가 정의**이다. 동역학계 입문 `attracting-periodic-orbits` 는 구간 위의 함수의 것이고, 가까운 점이 다가온다·떠난다가 정의이며 곱셈인자는 판정이다. 서로 인용하지 않는다.
- **닮음사상·닮음비**(`similarity-of-rn`)는 ℝⁿ 의 것이고, ℂ 에서는 유클리드 평면기하 `similarity-of-the-plane` 과 같다((4)). ℝ 의 것은 `open-set-condition` 이 정한다. 행렬의 닮음과 다르다.
- **자기닮음 집합**은 닮음사상으로 된 축소사상계의 끌개이다. 겹침이 있어도, N = 1(한 점)이어도 자기닮음 집합이라 한다.
- **강한 분리 조건**(`strongly-separated-attractors`)은 **모든 f_i 가 단사**일 때 끌개의 조각이 서로소라는 것이다. 볼록집합의 엄격한 분리 정리(`strict-separation-theorem`. 별칭 "강한 분리")와 다르다. "조건"을 떼지 않는다.
- **열린집합 조건**(`open-set-condition`)의 V 는 **공집합이 아니고 유계**인 열린집합이다. 출처는 유계를 적지 않는다. 닮음사상에만 정했다. 강한 분리 ⇒ 열린집합 조건((6)).
- **완전한 겹침**(`self-similar-sets-with-overlaps`)은 서로 다른 두 낱말에서 f_u = f_v 인 것이다. 길이가 같을 필요는 없다.
- **축소비의 지수**(줄여서 **지수**)는 문헌의 닮음 차원이다. **차원이라 부르지 않는다**: 겹침이 있으면 차원보다 클 수 있다.
- **δ-덮개열**(`hausdorff-measure`)은 집합**열**이고 공집합인 항이 있어도 된다. 르베그 강의의 영 덮개열, 열린 덮개와 다르다. **유계 기저열**은 `hausdorff-measure-of-compact-sets`.
- **유한 가법 질량**은 총합이 1 이고 (SP2)를 요구하지 않는다. 집합대수 위의 확률은 유한 가법 질량이다. 이산 확률의 확률 질량 함수와 다르다. **"K 위에 놓인다"**는 질량이 양수인 정육면체가 모두 K 와 만난다는 뜻이고 K 의 밖에서 질량이 0 이라는 말이 아니다.
- **이진 함량**은 덮개의 하한이고 "부피가 0"(content zero)의 content 와 다르다.
- **낱말의 비율이 ρ 를 따른다**(`visit-frequencies-of-the-chaos-game`)는 무한 열의 성질이다. 정규수의 b진 낱말과 달리 글자가 1 부터이다.
- **무게중심좌표**(`sierpinski-triangle`)는 ℝ² 의 점에서 정한 (λ₁, λ₂, λ₃)이고 `barycentric-coordinates-of-a-triangle` 과 같은 수이다.
- **가케야 집합**(`besicovitch-set`)은 콤팩트이고 모든 방향의 길이 1 인 선분을 담는다(넓이를 묻지 않는다). **베시코비치 집합**은 그 가운데 부피가 0 인 것이다.
- **마스트랜드의 사영 정리**는 끝까지 적는다. "사영 정리"는 힐베르트 공간의 두 항목(`closest-point-in-a-hilbert-space`, `orthogonal-decomposition-of-a-hilbert-space`)의 별칭에 있다.
- **격자 정육면체·격자 집합**의 격자는 바둑판이고, 격자와 수의 기하의 격자 𝔏 나 순서격자가 아니다.
- **심장형**은 M₁ 을 부르는 말이고 정의된 이름은 M₁ 이다.
- 미분위상 입문(`differential-topology-intro.md`)과 겹치는 것: 법 2 감음수 W₂(f, z)(`mod-2-winding-number`)는 바이어슈트라스 함수 W 와 글자만 비슷하다. 멈춤 낱말 W_δ 도 다르다. 그 강의의 π(`tangent-fields-with-nondegenerate-zeros`)와 `koch-curve` 의 π 는 둘 다 원주율이 아니다.
- 퀴버의 표현론 입문(`quiver-representations-intro.md`)과 겹치는 것: 차원벡터 \underline{\dim} V(`representation-of-a-quiver`)는 아래 상자 차원 \underline{\dim}_B 와 꼴만 같다.

## 증명되어 번호로 인용하는 것

1단원(끌개): `hausdorff-distance`의 (1)–(7) ((1) 점으로 읽기 (2) 거리 (3) 유한 합집합 (4) 립시츠 상 (7) 지름), `completeness-of-hausdorff-distance`의 (1)–(4) ((1)(3) **닫힌 공이 모두 콤팩트일 때** (2) 감소열은 교집합으로, 아무 거리공간 (4) 연결집합의 극한은 연결), `blaschke-selection-theorem`(번호 없음. ℝⁿ 의 상자 안의 콤팩트 집합열), `iterated-function-system`의 (1)–(3) ((1) Hut 는 c-축소 (2) 낱말과 반복 (3) 자신 안으로 가는 닫힌 공), `address-map`의 (1)–(4) ((1) 정의와 오차 (2) adr(ux) = f_u(adr(x)) (3) 고른 연속 (4) 되풀이되는 열), `attractor-of-an-iterated-function-system`의 (1)–(7) ((1) 존재·유일 (2) 수렴 (3) 콜라주 어림 (4) 바깥에서 줄이기 (5) 조각 (6) 고정점의 조밀 (7) S^m 의 축소사상계), `chaos-game`의 (1)–(3) ((1) 모든 낱말이 나오는 열 (3) 거의 모든 열. ρ 의 값이 모두 양수).

2단원(고전적인 예): `similarity-of-rn`의 (1)–(5) ((1) rQx + b (3) 부피 rⁿ (5) 축소사상계), `digit-sets-as-attractors`의 (1)–(7) ((1)–(5) 수직선, (4) 칸토어의 삼분 집합, (5) 두 가지로 쓰이는 수, (6)(7) 평면), `strongly-separated-attractors`의 (1)–(3) ((1) adr 가 단사, (i) 위상동형 (ii) 조각은 열려 있고 닫혀 있다 (iii) 조각 사이의 거리 (2) 모양 (3) 시프트와 켤레), `sierpinski-triangle`의 (1)–(5), `koch-curve`의 (1)–(5) ((1) 매개변수 γ (3) γ 는 단사 (4) 횔더 지수 ln 3/ln 4 (5) 삼각형 V 와 네 조각).

3단원(상자 차원): `covering-number-at-a-scale`의 (1)–(7) ((1)(v) 떨어진 점 (4)(iii) 2ⁿ 개 (6) 포개짐), `box-dimension`의 (1)–(5) ((1) **수열의 지수** (i)–(vi) (3) 모든 눈금과 밑 b (4) 기본 값 (5) ℝ 과 ℝ¹), `box-dimension-by-grids`의 (1)–(6) ((4) G, U, P 로 재기 (5) 모든 눈금), `properties-of-box-dimension`의 (1)–(7) ((3) 유한 합집합. **아래 상자 차원은 부등식뿐** (4) 횔더 (5) 립시츠 (7) 내부가 있으면 n), `box-dimension-of-countable-sets`의 (1)–(4) ((1) {0} ∪ {1/m} 은 1/2 (2) 유리수는 1), `box-dimension-of-products`의 (1)–(4) ((1) G 는 곱해진다 (3) 한쪽에 상자 차원이 있을 때), `similarity-exponent`의 (1)–(4) ((1) 지수 (2) 멈춤 낱말의 셈 (3) K 의 위 상자 차원 ≤ min{n, s} (4) 상수가 0 인 사상).

4단원(하우스도르프 측도와 차원): `hausdorff-measure`의 (1)–(8) ((1) 지름값 (4) 지수의 비교 (5) s = 0 이면 개수 (6) 덮는 집합의 제한 (7) 측도 0), `hausdorff-measure-of-unions`의 (1)–(4) ((4) 떨어진 집합), `hausdorff-measure-of-compact-sets`의 (1)–(3) ((2) 유한 열린 덮개, (iii) 측도 0 의 판정 (3) 콤팩트 집합열), `hausdorff-dimension`의 (1)–(5) ((1) 문턱값 (2) 판정 (3)(ii) ≤ n (4) 합집합 (5) 가산이면 0), `hausdorff-measure-under-lipschitz-maps`의 (1)–(5) ((1) 횔더 (2) 립시츠 (3) 양쪽 (4) 닮음 r^s (5) 예), `hausdorff-measure-and-volume`의 (1)–(5) ((2)(4) 영집합·부피 0 과의 관계. **거꾸로는 콤팩트일 때**), `hausdorff-and-box-dimension`의 (1)–(4) ((2)(ii) dim_H ≤ 아래 상자 차원 (3) 두 차원이 같을 조건 (4) 다른 예), `connected-sets-and-hausdorff-measure`의 (1)–(4) ((1) 지름 ≤ ℋ¹ (2) ℋ¹ = 0 이면 완전 비연결 (3) 두 점 이상이면 dim_H ≥ 1).

5단원(질량 분포): `mass-distribution-principle`의 (1)–(5) ((1) 집합대수 꼴 (2) **사상 꼴** (3) 이진 꼴, 상수 1/(2^{n+s}c) (4) 이진 질량 (5) ℝ), `hausdorff-measure-of-the-cantor-set`의 (1)–(3) ((2) ℋ^s_δ(C) = ℋ^s(C) = 1), `natural-probability-on-an-attractor`의 (1)–(4) ((2) 조각의 확률은 강한 분리일 때 (3) 평균 (4)(ii) 사상마다 나누기), `visit-frequencies-of-the-chaos-game`의 (1)–(3) ((1) 연속함수, 모든 z₀ ∈ X (2) 조각, z₀ ∈ K 와 강한 분리), `frostman-lemma-for-compact-sets`의 (1)–(4) ((3) μ_{K,s} (4) 동치), `dyadic-energy-bound`의 (1)–(3) ((1)(ii) 에너지가 유한하면 ℋ^t = ∞ (3) 차원의 식), `hausdorff-dimension-of-products`의 (1)–(4) ((1) 아래, 콤팩트 (2) 위, dim_H + 위 상자 차원 (3) 등식 (4) ℝ 의 두 집합).

6단원(자기닮음 집합의 차원): `open-set-condition`의 (1)–(8) ((4) 만나는 조각은 q 개 이하 (5) s ≤ n (7) 콤팩트 집합으로 판정 (8) 앞의 예), `moran-hutchinson-theorem`의 (1)–(4) ((1) **겹쳐도** ℋ^s(K) ≤ dm_s(K) (2) 1/q ≤ ℋ^s(K), 두 차원은 s (3) 조각 (4) 모양), `dimensions-of-self-similar-examples`의 (1)–(4) ((1) ln N/ln b (2) ln 3/ln 2 (3) ln 4/ln 3 (4) **네 귀 집합**), `bi-lipschitz-iterated-function-systems`의 (1)–(4) ((1) 두 지수 α ≤ dim_H K ≤ β (3) 아무 완비 거리공간의 정확한 비 (4) 긴 낱말. 강한 분리를 가정한다), `compact-sets-of-prescribed-dimension`의 (1)–(3), `self-similar-sets-with-overlaps`의 (1)–(4) ((1) 두 차원은 언제나 같다 (3) 완전한 겹침이면 s 보다 작다 (4) 그때 ℋ^s(K) = 0).

7단원(그래프, 사영, 가케야 집합): `takagi-function`의 (1)–(5) ((4) 미분불가능 (5)(ii) h(log₂(1/h) + 2)), `graph-of-the-takagi-function`의 (1)–(3) ((1) 진동으로 칸 세기, 아무 연속함수 (2) 1 ≤ dim_H (3) 두 차원은 1), `weierstrass-function`의 (1)–(5) ((2) 횔더 (4) 진동의 합 (5) 더 매끄럽지 않다. **미분불가능하다고 진술하지 않는다**), `box-dimension-of-the-weierstrass-graph`의 (1)–(3) ((2) 2 − α. 상자 차원만), `projections-of-compact-plane-sets`의 (1)–(3) ((3) 마스트랜드의 사영 정리), `besicovitch-set`의 (1)–(3), `dimension-of-plane-kakeya-sets`의 (1)–(3) ((2) **상자** 차원이 2).

8단원(줄리아 집합과 망델브로 집합): `filled-julia-set`의 (1)–(7) ((1) 탈출 (2) D_m (5) 반지름 R (6) 여집합은 연결 (7) c = 0, −2), `julia-set`의 (1)–(5) ((2) 정규족과의 관계 (3) 고르게 멀어진다 (5) 주기 궤도의 자리), `escape-rate-function`의 (1)–(5) ((1) 오차 2^{−n}A_c (2) 두 배 (3) 영점은 K_c), `preimages-are-dense-in-the-julia-set`의 (1)–(5) ((2) 역상의 조밀성 (3) 고립점이 없다 (4)(5) 추이성과 조밀한 궤도), `periodic-points-near-the-julia-set`의 (1)–(3) (J_c 의 점마다 가까이에 주기점. **그 주기점이 J_c 의 점이라거나 밀어낸다고 하지 않는다**), `mandelbrot-set`의 (1)–(5) ((1) 2 로 판정 (4) 실수인 점은 [−2, 1/4] (5) 여집합은 연결), `connected-filled-julia-sets`의 (1)–(3) ((3) c ∈ Mand 이면 K_c 는 연결), `cantor-julia-sets`의 (1)–(6) ((4) 시프트와 켤레 (5) K_c = J_c 는 완전 비연결, 주기 궤도는 모두 밀어낸다 (6)(i) **c ∈ Mand ⇔ K_c 가 연결** (ii) 곱셈인자로 판정), `dimension-of-cantor-julia-sets`의 (1)–(4) ((1) \|c\| > 2 의 두 역가지 (2) \|c\| > 5/4 + √5/2 의 두 어림 (3) \|c\| ≥ 6), `shape-of-the-mandelbrot-set`의 (1)–(4) ((1) M₁ (2) M₂ (3) 만나는 곳 (4) 내부와 경계).

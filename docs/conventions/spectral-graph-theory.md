# 스펙트럼 그래프 이론 (`spectral-graph-theory`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 이 사이트에 없는 도구는 `missing-tools.md`.

## 강의 전체에서 지킨 것

- 8단원 57개 항목. 분야는 combinatorics 53개, linear-algebra 4개(`ordered-eigenvalues`, `courant-fischer-theorem`, `cauchy-interlacing-theorem`, `weyl-inequalities-for-eigenvalues`)이다. **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택·의존 선택 포함)를 쓰지 않았다.**
- **그래프를 새로 정의하지 않는다.** 그래프는 조합론과 그래프 이론의 것(꼭짓점이 유한, 고리·겹친 변·방향 없음)이고, 고리나 여러 겹의 변이 필요한 곳은 랜덤워크와 전기회로망의 회로망 (V, c) 로 쓴다. 둘을 한꺼번에 다루는 말이 **대칭 무게** a : V × V → ℝ 이다. 대칭 무게는 값이 음수여도 되고 a_x = 0 이어도 된다. 회로망은 c_x > 0 이다.
- **고윳값은 행렬이 아니라 ℝ^V 위의 사상 M_a, L_a 의 것이다.** ℝ^V 의 내적은 언제나 ⟨f, g⟩ = Σf(x)g(x) 이다(전도도로 무게를 주지 않는다). 라플라스 사상을 차수로 나눈 꼴을 두지 않는다. 행렬 A_G 와 L_G 는 꼭짓점 집합이 {1, …, n} 일 때만 쓰고, 일치는 `symmetric-weight-operators` (4)가 진술한다.
- **고윳값은 겹친 만큼 되풀이해 센다.** 인접 쪽은 큰 것부터(λ^↓), 라플라스 쪽은 작은 것부터(λ^↑) 번호를 붙인다. 그래프를 인자로 쓰는 줄임 λ^↓_k(G) 는 **인접 사상에만** 쓴다.
- **가정을 항목마다 적는다**: 연결인지, 무게가 0 이상인지, |V| ≥ 2 인지, 정칙인지. 바탕 출처(Nica)는 8장부터 그래프가 연결이고 꼭짓점이 셋 이상이라고 약속하지만 이 강의는 그런 약속을 두지 않는다.
- **존재만 알려진 그래프와 정해지지 않은 값은 출처의 말로만 적는다**(k = 7 의 호프만–싱글턴 그래프, k = 57). "미해결"이라 쓰지 않는다. 상한이나 하한으로 정한 Θ(G), ϑ(G) 에 그 값을 주는 k 나 표현이 있다고 쓰지 않는다.
- 싣지 않은 것: 대칭이 아닌 행렬의 페론–프로베니우스 정리, 무한 그래프의 스펙트럼, 차수로 나눈 라플라스 사상, 라마누잔 그래프의 구성과 지그재그 곱, 알론–보파나 어림의 가장 좋은 꼴, 꼭짓점 7개인 사이클 그래프의 섀넌 용량, 로바스 수의 곱셈성, 강한 정칙 그래프의 크레인 조건.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 대칭 무게 | $a(x, y)$, $a_x$, $a(S, T)$ | `symmetric-weight-operators`. a_x = Σ_y a(x, y)(고리 a(x, x) 도 한 번), a(S, T) 는 x ∈ S, y ∈ T 인 순서쌍에 걸친 합이라 **a(S, S) 는 S 안의 변을 두 번 센다** |
| 그래프의 무게 | $a^G$ | 같은 항목 (4). 변이면 1, 아니면 0. 차수가 모두 1 이상이면 회로망의 c^G 와 같다. 강한 정칙 그래프의 매개변수 a 와 다르다 |
| 인접 사상, 라플라스 사상 | $\mathrm{M}_a$, $\mathrm{L}_a$ | 같은 항목. L_a = a_x f − M_a f. **부호가 편미분방정식 입문의 lap 과 반대**이고 회로망의 L_c 와 같다((4)(iii)). 단체 호몰로지의 "인접한 단체 사상", 곱셈 작용소 𝖬_a, 마팅게일의 M_t 와 다르다 |
| 지시함수 | $e_x$, $e_S$, $e_V$ | 같은 항목. **아래첨자가 점인지 부분집합인지 밝힌다.** e_V 는 모든 값이 1 인 함수. 측도의 χ_S, 부분가군의 e 와 다르다 |
| 부분집합 위의 함수 | $\hat{g}$, $\mathbb{R}^V_S$ | 같은 항목 (5). S 밖에서 0 으로 늘린 것과 그런 함수의 공간. 푸리에 계수·지표군의 모자와 다르다 |
| 인접행렬 | $A_G$ | `adjacency-matrix-and-walks`. V = {1, …, n} 일 때만. 라플라스 행렬 L_G 는 그래프 이론 2 의 것 |
| k번째로 큰/작은 고윳값 | $\lambda^\downarrow_k(T)$, $\lambda^\uparrow_k(T)$ | `ordered-eigenvalues`. T 는 자기수반(또는 대칭행렬 A). λ^↑_k = λ^↓_{n+1−k} |
| 그래프의 k번째로 큰 고윳값 | $\lambda^\downarrow_k(G)$ | `spectrum-closed-walks-and-diameter`. M_{a^G} 의 것. 라플라스 쪽은 λ^↑_k(L_{a^G}) 로 줄이지 않고 쓴다 |
| 부분공간으로 줄인 사상 | $T_U$ | `courant-fischer-theorem`. U 가 T-불변이 아니어도 된다. proj_U(Tx). 불변이면 제한 T\|_U 와 같다. 행렬의 사상 T_A 와 첨자로 구별한다 |
| 그래프의 거리, 지름 | $\operatorname{dist}_G(x, y)$, $\operatorname{diam}(G)$ | `spectrum-closed-walks-and-diameter`. 거리는 **이어져 있을 때만**, 지름은 **연결 그래프일 때만** 정한다. 거리공간의 부분집합의 지름 diam 과 글자가 같고 괄호 안이 그래프이다. 복소해석 3 의 dist(p, ℂ − U) 와 다르다 |
| 데카르트 곱, 강한 곱 | $G \mathbin{\square} G'$, $G \boxtimes G'$, $G^{\boxtimes k}$ | `cartesian-product-of-graphs`, `strong-product-of-graphs`. ⊠ 는 유한군의 표현론 2 의 외부 텐서곱과 글자가 같고 양쪽이 그래프이면 이 뜻이다. V^k 는 {1, …, k} 에서 V 로의 함수의 집합 |
| 자리마다 곱한 함수 | $f \diamond f'$ | `cartesian-product-of-graphs` |
| 초입방체 | $\mathsf{Cu}_n$, $x^{(i)}$, $f_T$ | `hypercube-graph`. 출처의 Q_n 은 사원수군 Q₈, 로빈슨 산술 𝖰 와 겹쳐 쓰지 않는다. x^{(i)} 는 i 번째 항만 바꾼 열. T 는 {1, …, n} 의 부분집합이고 사상이 아니다 |
| 케일리 그래프, 군 위의 무게 | $\operatorname{Cay}(H, S)$, $a^c$ | `cayley-graph`. **군은 H** 로 쓴다(G 는 그래프). e ∉ S, S = S⁻¹ 이고 S 가 생성하지 않아도 된다. 복소해석 3 의 케일리 변환 Cay_p 와 다르다. c 는 H 위의 함수 |
| 복소숫값 함수 위의 인접 사상 | $\mathrm{M}_a^{\mathbb{C}}$ | 같은 항목. ℂ^V 위의 사상 |
| 지표로 쓴 고윳값 | $\theta_\psi$, $\theta_\chi$ | `spectra-of-abelian-cayley-graphs`(ψ ∈ Ĥ), `spectra-of-conjugation-invariant-cayley-graphs`(χ ∈ Irr(H)). 실수이다. 소수 판정의 θ_k, 체론 2 의 θ_n 과 다르다 |
| 무게의 그래프, 절댓값 함수 | $G_a$, $\lvert f \rvert$ | `perron-theorem-for-symmetric-weights`. a 는 **0 이상인 대칭 무게**. 유한한 회로망의 G_c 와 같다 |
| 강한 정칙 그래프의 매개변수 | $(n, k, a, c)$ | `strongly-regular-graph`. 1 ≤ k ≤ n − 2. **출처에 따라 a, c 를 λ, μ 로 쓴다.** a, c 는 인접한/인접하지 않은 두 점의 공통 이웃의 수 |
| 강한 정칙 그래프의 고윳값 | $r$, $s$, $m_r$, $m_s$, $D$, $N$ | `eigenvalues-of-strongly-regular-graphs`. D = (a − c)² + 4(k − c), N = 2k + (n − 1)(a − c). r > s 이고 m_r, m_s 는 e_V 에 수직인 쪽의 차원 |
| 유한체의 제곱의 부호 | $s_F(z)$ | 타원곡선 입문의 `squares-in-a-finite-field` 의 것. `paley-graph` 가 쓴다 |
| 변 확장 상수 | $\operatorname{h}(V, a)$, $h$ | `edge-expansion-constant`. a 는 0 이상, \|V\| ≥ 2. **\|S\| 로 나눈다**(차수의 합으로 나누지 않는다). 이진 엔트로피 h(t), 훅 길이 h_λ(i, j) 와 글자가 같고 인자로 구별한다 |
| 문턱에서 나누기 | $S_t$, $q_t$, $s$, $\mathcal{T}$ | `spectral-partitioning` 안. q_t 는 자른 무게를 작은 쪽의 크기로 나눈 것 |
| 둘째부터의 고윳값의 크기 | $\sigma(V, c)$, $\sigma(G)$ | `expander-mixing-lemma`. max(λ^↓_2, −λ^↓_n). **d-정칙 회로망에만**(\|V\| ≥ 2) 정한다. 치환 σ, 생성한 σ-대수 σ(𝒞), 약수의 합 σ₁ 과 다르다. 괄호를 생략한 σ 는 항목 안에서만 |
| 머무는 걷기 | $A_k(x)$, $\beta$, $\rho$ | `walks-staying-in-a-set` 안. β = \|S\|/n, ρ = β + (σ/d)(1 − β) |
| 유한 푸리에 변환 | $\mathsf{DF}f$, $\operatorname{ex}_n$ | `finite-fourier-transform-on-zn-squared`. **ℤ_n × ℤ_n 위의 복소숫값 함수에만** 정한다. 앞에 1/n 을 붙이지 않는다. ex_n([k]) = ω_n^k. 푸리에 변환 𝖥f, 푸리에 계수 f̂(n) 과 다르다. 아무 유한 아벨군 위의 것은 덧셈 조합론의 f̂(`fourier-transform-on-finite-abelian-group`)이다 |
| 가장 가까운 정수까지의 거리 | $\delta_{\mathbb{Z}}(t)$, $\gamma(u, v)$, $W$, $R$ | `cosine-inequality-for-shears`. δ_ℤ 밖의 셋은 그 항목의 이름. 덧셈 조합론의 `bohr-set` 이 같은 기호 δ_ℤ 를 같은 뜻으로 쓴다 |
| 마굴리스–가버–갈릴 회로망과 그 그래프 | $\mathsf{mgg}_n$, $\mathsf{Mg}_n$ | `margulis-gabber-galil-expander`(8-정칙 회로망의 전도도, 고리가 있다), `explicit-expander-family`(n ≥ 2, 고리와 겹침을 버린 그래프. 정칙이 아니고 차수는 2 이상 8 이하) |
| 섀넌 용량 | $\Theta(G)$ | `shannon-capacity-of-a-graph`. **늘 그래프 인자와 함께.** 채널 용량 Cap(W) 와 다른 수이고, 채널의 말로는 ln Θ 이다((7)). 계산 가능성의 Θ_Γ, 모듈러 형식의 𝚯 와 다르다 |
| 로바스 수 | $\vartheta(G)$ | `lovasz-theta-bound`. 늘 그래프 인자와 함께. 체비쇼프 함수 ϑ(x), 각 형식 ϑ, 단위 사원수의 ϑ 와 글자가 같다 |
| 채널의 혼동 그래프 | $\operatorname{Conf}(W)$ | `shannon-capacity-of-a-graph`. W 는 정보이론 입문의 유한 채널 |
| 정규직교 표현, 손잡이 | $u_v$, $c$, $\mathsf{m}(a, b)$ | `orthonormal-representation-of-a-graph`. **서로 다르고 인접하지 않는 두 점의 벡터가 직교**한다. 인접한 두 점에는 조건이 없다. 군의 표현이 아니다. 𝗆(a, b) 는 (i, j) 성분이 a_i b_j 인 행렬((4)) |
| 불 함수의 계수, 차수, 감도 | $c_g(T)$, $\deg g$, $\operatorname{sens}(g)$ | `sensitivity-of-boolean-functions`. deg 는 **영함수에서 0** 으로 정한다(영다항식의 차수가 없는 것과 다르다). 꼭짓점의 차수 deg_G 와 첨자로 구별한다 |
| 부호 붙인 초입방체의 무게 | $\varepsilon(x, y)$, $s_i(x)$, $\mathrm{id}$ | `signed-hypercube-and-huang-theorem`. 여기서만 항등함수를 id 로 쓴다(다른 항목은 i) |

- **항목 안에서만 쓰는 이름**: `motzkin-straus-theorem` 의 D; `hoffman-ratio-bound` 와 `theta-bound-for-regular-graphs` 의 τ(가장 작은 고윳값); `inertia-bound-for-stable-sets` 의 p, q; `graham-pollak-theorem` 의 F_k; `spectral-characterization-of-bipartite-graphs` 의 R; `friendship-theorem` 의 v, m; `margulis-gabber-galil-expander` 의 φ_1, …, φ_4; `expander-family` 의 μ_j.

## 용어

- **정의가 두 곳에 있는 말**: **닫힌 걸음**은 조합론과 그래프 이론 `bipartite-iff-no-odd-cycle` 과 이 강의 `adjacency-matrix-and-walks` 에 같은 뜻으로 적혀 있다. 시작점이 다르면 다른 닫힌 걸음이고 길이 0 도 센다. **페테르센 그래프**는 램지 강의 `girth` 의 예시와 같은 그래프이고 번호로는 `strongly-regular-graph-examples` (2)를 인용한다. **룩 그래프**는 K_m □ K_m(m ≥ 2)이다(같은 항목 (3)).
- **d-정칙 그래프**(`adjacency-matrix-and-walks`)는 모든 꼭짓점의 차수가 d 인 그래프이고 연결이 아니어도 되며 d = 0 도 된다. **d-정칙 회로망**(`expander-mixing-lemma`)은 모든 x 에서 c_x = d > 0 인 유한한 회로망이다. 정칙함수, 정칙 연쇄, 정칙 표현, 정칙 소수의 "정칙"과 다르다.
- **스펙트럼**은 이 강의에서 고윳값을 겹친 만큼 크기순으로 늘어놓은 열을 가리키는 말이고 힐베르트 공간의 Sp(T) 가 아니다. **스펙트럼이 같다**(`cospectral-graphs`)는 인접 사상에만 쓴다. **크기순 고윳값이 μ(j)(j ∈ I)를 늘어놓은 것이다**, **r번 나온다**(`spectra-of-complete-graphs-and-complements`)는 차례 없이 개수만 맞춘다는 정의된 말이다.
- **안정집합**이라 하고 "독립집합"이라 하지 않는다(램지 강의의 약속). 여그래프, ω(G), α(G) 도 그 강의 `graph-homogeneous-set` 의 것이다.
- **대칭 무게가 연결되어 있다**(`perron-theorem-for-symmetric-weights`)는 0 이상인 무게에만 쓴다. **대칭 무게의 페론 정리**라 부르고 "페론–프로베니우스 정리"라고만 부르지 않는다.
- **쿠란트–피셔 정리**(`courant-fischer-theorem`)는 고윳값의 최소최대 원리이고 행렬 게임의 최소최대 정리와 다르다. **바일 부등식**(`weyl-inequalities-for-eigenvalues`)은 등분포의 바일 판정법과 다르다. **코시의 끼임 정리**의 "끼임"은 함수의 조임 정리와 다르다.
- **호프만의 이름이 붙은 것 셋**: 안정집합 한계(`hoffman-ratio-bound`), 채색수 한계(`hoffman-chromatic-bound`), 호프만–싱글턴 정리(`hoffman-singleton-theorem`).
- **치거 부등식**(`cheeger-inequality-for-networks` (4))은 정리의 이름으로만 쓰고 h 는 "변 확장 상수"라 한다. "치거 상수"는 별칭이다.
- **확장 그래프족**, **확장 회로망족**(`expander-family`)은 그래프 하나가 아니라 **열**에 대한 말이다. "확장 그래프"만으로 쓰지 않는다. 체의 확대, 이론의 확장과 다르다.
- **두 쪽으로 갈라진다**(`convergence-rate-of-walks-from-eigenvalues`)는 회로망에 쓰고 그래프의 "이분"에 해당한다.
- **섞임 보조정리**(`expander-mixing-lemma` (3))는 집합 사이의 무게의 어림이고 마르코프 연쇄의 섞이는 시간이 아니다.
- **비인접을 지킨다**(`strong-product-of-graphs`)는 서로 다르고 인접하지 않는 두 점을 그런 두 점으로 보낸다는 뜻이다. 그래프의 준동형을 정의하지 않는다.
- **섀넌 용량**(그래프)과 **채널 용량**(정보이론 입문), **섀넌 부호**는 서로 다르다. 이름은 "샤논"이 아니라 "섀넌"으로 쓴다.
- **완전 이분 분할**(`graham-pollak-theorem`)은 변 집합의 분할이고 꼭짓점의 이분할이 아니다. **바람개비 그래프**(`friendship-theorem`)는 날개가 0개여도 된다. **경로 그래프**(`spectra-of-cycles-and-paths`)는 그래프 안의 경로와 구별해 늘 이렇게 쓴다.
- **전단 사상**(`finite-fourier-transform-on-zn-squared`)은 ℤ_n × ℤ_n 의 네 꼴의 함수이고 "단사이면서 전사"인 전단사와 다른 말이다.
- **대수적 연결도**, **피들러 값**은 λ^↑_2(L_{a^G}) 의 별칭일 뿐이고 기호나 정의된 이름을 두지 않는다. 꼭짓점 연결도 κ(G) 와의 비교는 `algebraic-connectivity-bound` 이다.
- 볼록다포체와 격자점 세기(`convex-polytopes-and-lattice-points.md`)와 겹치는 것: 초입방체는 그래프이고 **d차원 정육면체** [0, 1]^d(`polytope-face-examples` (2))는 다포체이다.
- 양자 정보와 양자 계산 입문(`quantum-information-intro.md`)과 겹치는 것: 그 강의의 𝖥_N(`quantum-fourier-transform`)은 상수가 N^{-1/2} 이고 ℤ_N 위의 것이다. 이 강의의 𝖣𝖥 는 순서쌍 위의 것이다.
- 계산 복잡도 입문(`computational-complexity-intro.md`)과 겹치는 것: 그 강의는 "불 함수"를 쓰지 않고 {0, 1}^n 에서 {0, 1} 로 가는 함수라 한다. 그 함수를 계산하는 **불 회로**(`boolean-circuit`)의 크기와 이 강의의 감도는 서로 인용하지 않는다.
- 블록 설계와 유한기하(`block-designs-and-finite-geometry.md`)와 겹치는 것: **페일리 차이집합**(`paley-difference-set`)은 q ≡ 3 (mod 4)이고 페일리 그래프는 q ≡ 1 (mod 4)이다. 그 강의의 n 은 k − λ, k 는 블록의 크기이고 강한 정칙 그래프의 n, k 와 다르다. 설계와 직교 배열에서 얻는 강한 정칙 그래프는 `strongly-regular-graphs-from-designs` 에 있다.
- 에르고딕 이론 입문(`ergodic-theory-intro.md`)과 겹치는 것: 그 강의의 **섞임**(`mixing-map`)과 **약한 섞임**(`weakly-mixing-map`)은 확률을 보존하는 변환의 성질이고 섞임 보조정리와 관계없다.
- 프랙털 기하 입문(`fractal-geometry-intro.md`)과 겹치는 것: δ_ℤ 는 그 강의의 `takagi-function` 이 다시 정한 같은 함수(가장 가까운 정수까지의 거리)이다.
- 미분위상 입문(`differential-topology-intro.md`)과 겹치는 것: **지표합** I(M)(`poincare-hopf-theorem`)은 벡터장의 지표(index)의 합이고, `spectra-of-abelian-cayley-graphs` 의 지표합은 지표(character)의 값의 합이다.
- 수리생물학 입문(`mathematical-biology-intro.md`)과 겹치는 것: 대칭이 아닌 기약 비음행렬의 정리는 **페론–프로베니우스 정리**(`perron-frobenius-theorem`)이고 여기의 것은 대칭 무게의 페론 정리이다.
- 약해와 소볼레프 공간 입문(`sobolev-spaces-intro.md`)과 겹치는 것: 그 강의의 **최소최대 원리**(`min-max-and-domain-monotonicity` (1))는 콤팩트하게 들어가는 힐베르트 공간의 것이고, 고윳값을 작은 것부터 센다.
- 위상미분 입문(`topological-derivative-intro.md`)과 겹치는 것: **용량** cap_Ω(z, ε)(`capacity-of-a-small-disc`)은 에너지의 최솟값이고 섀넌 용량이 아니다.

## 증명되어 번호로 인용하는 것

스펙트럼 그래프 이론 1단원(크기순 고윳값)에서 증명되어 번호로 인용하는 것: `symmetric-weight-operators`의 (1)–(7) (**대칭 무게**·**인접 사상**·**라플라스 사상**. (1) 내적과 정규직교 기저 (i)–(iii) (2) 자기수반 (i)–(iii) (3) 이차식 (i)–(iii) (4) 그래프·행렬·회로망 (i)–(iii) (5) 부분집합으로 줄이기 (i)–(iii) (6) 이름 바꾸기 (7) 무게에 대한 선형성과 대각합), `adjacency-matrix-and-walks`의 (1)–(4) (**인접행렬**·**d-정칙 그래프**·**닫힌 걸음**. (1) 걸음의 개수 (2) 길이 2 와 공통 이웃 (3) 닫힌 걸음의 개수 = tr M^k (4) 무게가 있을 때), `ordered-eigenvalues`의 (1)–(7) (**크기순 고윳값 기저**·**k번째로 큰 고윳값**. (1) 존재 (2)(i)(ii) 유일성 (3) 이차식의 범위와 등호 (4) 상수를 곱하고 더하기 (i)–(iii) (5) 거듭제곱과 대각합 (6) 고유벡터 하나를 떼기 (i)–(iv) (7) 이차식의 어림과 노름의 어림 (i)–(iii)), `courant-fischer-theorem`의 (1)–(6) (T_U. (1) 공통의 벡터 (2) 아래에서 어림하기 (3) 위에서 어림하기 (4) **쿠란트–피셔 정리** (5)(i)(ii) 작은 쪽에서 세기 (6) 엄격한 부등호), `cauchy-interlacing-theorem`의 (1)–(3) ((1)(i)(ii) **코시의 끼임 정리** (2) 부분집합으로 줄일 때 (3) 조각으로 묶을 때), `weyl-inequalities-for-eigenvalues`의 (1)–(3) ((1) **바일 부등식** (2) 같은 번호의 고윳값 (i)–(iii) (3) 계수가 작은 사상을 더하기), `spectrum-closed-walks-and-diameter`의 (1)–(5) (**거리**·**지름**, λ^↓_k(G). (1) 거리의 성질 (i)–(v) (2) 닫힌 걸음의 개수 (i)–(iii) (3)(i)(ii) 거리와 인접 고윳값 (4)(i)(ii) 거리와 라플라스 고윳값 (5) 서로 다른 고윳값이 둘일 때).

스펙트럼 그래프 이론 2단원(작은 그래프의 스펙트럼)에서 증명되어 번호로 인용하는 것: `spectra-of-complete-graphs-and-complements`의 (1)–(5) (**늘어놓은 것**. (1) 고유벡터를 찾아 늘어놓기 (2)(i)(ii) 완전그래프 (3)(i)(ii) 완전 이분 그래프 (4) 조각으로 나누기 (5) 여그래프 (i)–(iii)), `cartesian-product-of-graphs`의 (1)–(5) (**데카르트 곱**. (1) 차수와 변의 개수 (2) 동형 (3) 스펙트럼 (i)–(iii) (4) 연결 (5) 거리와 지름), `hypercube-graph`의 (1)–(6) (**초입방체**. (1) 크기 (2) 거리 (3) 이분할 (4) 차원을 하나 올리기 (5) 고유함수 f_T (6) 스펙트럼), `cayley-graph`의 (1)–(6) (**케일리 그래프**. (1) 차수 (2) 왼쪽 곱 (3) 연결 성분 (4) 군의 합으로 쓴 인접 사상 (5)(i)(ii) 복소숫값 고유함수로 찾기 (6) 예 (i)–(iii)), `spectra-of-abelian-cayley-graphs`의 (1)–(5) ((1) 지표는 고유함수 (2) 모든 고윳값 (3)(i)(ii) 케일리 그래프 (4) ℤ_n (5) 두 군의 직곱), `spectra-of-cycles-and-paths`의 (1)–(6) (**경로 그래프**. (1)(i)(ii) 사이클의 인접 고윳값 (2) 사이클의 라플라스 고윳값 (3) 경로 그래프의 인접 고윳값 (4) 경로 그래프의 라플라스 고윳값 (5) 둘째 고유함수는 순감소 (6) 꼭짓점 3–6개의 표), `spectra-of-conjugation-invariant-cayley-graphs`의 (1)–(5) ((1) 행렬 성분은 고유함수 (2) χ 마다 d_χ² 번 (3) 케일리 그래프 (4) 아벨군 (5) 정수일 조건).

스펙트럼 그래프 이론 3단원(가장 큰 고윳값과 라플라스 고윳값)에서 증명되어 번호로 인용하는 것: `perron-theorem-for-symmetric-weights`의 (1)–(5) (**0 이상인 대칭 무게**·**a 의 그래프**·**연결되어 있다**. (1) 절댓값 씌우기 (i)–(iii) (2) 연결되어 있을 때 (i)–(iii) (3)(i)(ii) 양수인 함수로 가장 큰 고윳값 알아내기 (4) 무게를 줄이기 (5) −λ 가 고윳값일 때), `largest-eigenvalue-and-degrees`의 (1)–(6) ((1) **2|E|/n ≤ λ^↓_1(G) ≤ Δ(G)** (2)(i)(ii) 등호 (3) √Δ(G) 이상 (4) 부분그래프 (5) 변의 개수로 위 어림 (6) 무게가 있을 때), `spectral-characterization-of-bipartite-graphs`의 (1)–(3) ((1) 한쪽의 부호 바꾸기 (2) 이분 ⇔ 스펙트럼이 0 에 대하여 대칭 (i)–(iii) (3) 연결 그래프일 때), `laplacian-eigenvalues-of-a-graph`의 (1)–(6) ((1) 고윳값 0 과 연결 성분 (2)(i)(ii) 위 어림 (3) 합 (4) 둘째로 작은 고윳값 (i)–(iii) (5) 차수에 의한 어림 (6) 회로망), `eigenvalues-under-deletion`의 (1)–(4) ((1) 변을 여럿 지우기 (2) 변 하나 (i)–(iii) (3) 꼭짓점을 여럿 지우기 (4) 꼭짓점 하나), `spanning-trees-from-laplacian-eigenvalues`의 (1)–(4) ((1) **n·t = λ_2⋯λ_n** (2) 같은 값을 모으기 (3) 차수가 일정할 때 (4) 완전 이분 그래프, 초입방체, 코사인의 곱 (i)–(iii)).

스펙트럼 그래프 이론 4단원(안정집합, 색칠, 분해)에서 증명되어 번호로 인용하는 것: `wilf-chromatic-bound`의 (1)–(4) ((1) 차수가 큰 유도 부분그래프 (2) **윌프의 정리** (3) 최대 차수의 한계와 견주기 (4) 연결 그래프의 등호), `motzkin-straus-theorem`의 (1)–(5) ((1) 무게 옮기기 (2) **모츠킨–스트라우스 정리** (3) 합이 1 이 아닐 때 (4) 변의 개수 (5) λ^↓_1(G) ≤ (1 − 1/ω)n), `hoffman-ratio-bound`의 (1)–(4) ((1) 무게에 대한 꼴 (2) 등호 (3) **호프만의 한계** (i)–(iii) (4) 절반인 경우), `hoffman-chromatic-bound`의 (1)–(3) ((1) 무게에 대한 꼴 (2) **호프만의 채색수 한계** (3) 정칙 그래프), `inertia-bound-for-stable-sets`의 (1)–(3) ((1) **관성 한계** (2) 점의 집합 하나 (3) 관성지수로 쓰기), `graham-pollak-theorem`의 (1)–(4) (**완전 이분 분할**. (1) 합의 곱 (2) **그레이엄–폴락 정리** (3) 등호 (4) 아무 그래프), `signed-hypercube-and-huang-theorem`의 (1)–(5) ((1) 대칭 무게 (2) 제곱 = n·id (3) 고윳값 ±√n (4) **황의 정리** (5)(i)(ii) 줄일 수 없는 것), `sensitivity-of-boolean-functions`의 (1)–(4) (**차수**·**감도**. (1) 계수로 적기 (2) 다항식의 차수와 같다 (3) deg g ≤ sens(g)² (4) 상수함수).

스펙트럼 그래프 이론 5단원(강한 정칙 그래프)에서 증명되어 번호로 인용하는 것: `strongly-regular-graph`의 (1)–(5) (**강한 정칙 그래프**. (1) 매개변수의 관계 (2) 여그래프 (3) 인접 사상의 제곱과 그 역 (4) 연결 그래프인지 (i)–(iii) (5) 그래프가 매개변수를 정한다), `eigenvalues-of-strongly-regular-graphs`의 (1)–(4) ((1) 두 수 r, s (2) 고윳값은 k, r, s (3) 겹침 (4) **정수 조건** (i)–(iii)), `strongly-regular-graph-examples`의 (1)–(5) (**페테르센 그래프**·**룩 그래프**·**삼각 그래프**. (1) 꼭짓점 다섯의 사이클 (i)–(iii) (2) 페테르센 그래프 (i)–(iv) (3) 룩 그래프 (4) 삼각 그래프 (5) K_{m,m}), `graphs-with-three-eigenvalues`의 (1)–(3) ((1) 연결인 정칙 그래프에서 강한 정칙 ⇔ 서로 다른 고윳값이 셋 (2) 매개변수 되찾기 (3) 연결 그래프가 아닐 때), `paley-graph`의 (1)–(5) (**페일리 그래프**. (1) 그래프와 차수 (2) 여그래프와 동형 (3) 제곱의 부호의 합 (4) 매개변수와 고윳값 (5) ω = α ≤ √q), `friendship-theorem`의 (1)–(3) (**바람개비 그래프**. (1) **우정 정리** (2) 바람개비 그래프뿐이다 (3) 개수), `hoffman-singleton-theorem`의 (1)–(4) ((1) 짧은 사이클과 공통 이웃 (i)–(iii) (2) |V| ≥ k² + 1 과 등호 (i)–(iii) (3) **k 는 2, 3, 7, 57 가운데 하나** (4)(i)(ii) k = 2, 3), `cospectral-graphs`의 (1)–(4) (**스펙트럼이 같다**·**슈리칸데 그래프**. (1) 스펙트럼이 정하는 것 (i)–(iv) (2)(i)(ii) 강한 정칙 그래프 (3) 완전 이분 그래프와 고립된 꼭짓점 (4) 매개변수가 같고 동형이 아닌 두 그래프).

스펙트럼 그래프 이론 6단원(치거 부등식)에서 증명되어 번호로 인용하는 것: `edge-expansion-constant`의 (1)–(9) (**변 확장 상수**. (1) 어림 (2) 두 쪽에 대해 대칭인 꼴 (3) 범위 (4) 무게의 비교 (5) 그래프에서 세는 것 (6)(i)(ii) 0 이 되는 때 (7) 바깥 이웃의 수 (8) 이름 바꾸기 (9)(i)(ii) 완전그래프와 사이클), `edge-expansion-from-spectral-gap`의 (1)–(3) ((1) h ≥ λ_2/2 (2) a_x 가 모두 같을 때 (3) 값이 1 과 −1 뿐인 고유함수), `cheeger-inequality-for-networks`의 (1)–(6) (**문턱 집합**. (1) 문턱 집합으로 나누기 (2) 이차식의 어림 (3) 고유함수의 양수 부분 (4) **치거 부등식** (5) 고유함수의 문턱에서 자르기 (6) 서로 어림한다 (i)–(iii)), `spectral-partitioning`의 (1)–(4) ((1) 나누는 방법의 수 (2) 치거 부등식만큼의 어림 (3)(i)(ii) 경로 그래프 (4) 제곱근을 없앨 수 없다), `algebraic-connectivity-bound`의 (1)–(4) ((1) 꼭짓점 절단 집합 (2) λ ≤ κ(G)(완전그래프가 아닐 때) (3) 완전그래프 (4) 꼭짓점을 지워도 연결).

스펙트럼 그래프 이론 7단원(확장 그래프)에서 증명되어 번호로 인용하는 것: `expander-mixing-lemma`의 (1)–(4) (**d-정칙 회로망**, σ(V, c). (1) 가장 큰 고윳값과 σ (i)–(iv) (2) 두 함수에서의 꼴 (3) **섞임 보조정리** (4) 그래프에서), `consequences-of-mixing-lemma`의 (1)–(4) ((1)(i)(ii) 안에 전도도가 없는 집합 (2) 큰 두 집합 (3) 짧은 경로와 지름 (i)–(iii) (4) 바깥으로 나가는 전도도), `convergence-rate-of-walks-from-eigenvalues`의 (1)–(5) (**두 쪽으로 갈라진다**. (1) 사상으로 적기 (2) 한 점에서의 어림 (3) 모든 점을 한꺼번에 (4) σ < d 인 회로망 (i)–(iii) (5) 머물 수도 있는 걷기), `walks-staying-in-a-set`의 (1)–(4) ((1) 이차식의 어림 (2) 고르게 고른 시작점 (3) 정해진 시작점 (4) ρ 의 범위), `alon-boppana-bound`의 (1)–(3) ((1) 먼 두 변 (2)(i)(ii) 지름과 꼭짓점의 개수 (3) **알론–보파나 정리**), `expander-family`의 (1)–(6) (**확장 그래프족**·**확장 회로망족**. (1) 고윳값으로 바꾸어 말하기 (i)–(iii) (2) 퍼짐 (3)(i)(ii) 그래프와 회로망 (4) 지름 (5) 정칙 그래프의 한계 (6) 확장 그래프족이 아닌 열 (i)–(iii)), `finite-fourier-transform-on-zn-squared`의 (1)–(7) (**유한 푸리에 변환**·**전단 사상**. (1) ex_n 의 계산 (2) 한 좌표의 합 (3) 파스발 등식 (4) 합과 원점에서의 값 (5) 전단 사상 (6) 1 + ex_n 의 크기 (7) 전단 둘의 합), `cosine-inequality-for-shears`의 (1)–(6) ((1) δ_ℤ 의 특징 (2) 무게 (3) 대칭 (4) 코사인 부등식 (5) 무게를 단 합의 어림 (6) **전단 넷의 합의 어림**), `margulis-gabber-galil-expander`의 (1)–(4) ((1) 모양 (i)–(iii) (2) 이차식의 어림 5√2 (3) **σ ≤ 5√2 < 8** (4) 바깥으로 나가는 전도도), `explicit-expander-family`의 (1)–(5) ((1) 모양 (2)(i)(ii) 퍼짐 (3) 확장 그래프족이다 (4) 무작위 걷기 (5) 지름).

스펙트럼 그래프 이론 8단원(섀넌 용량)에서 증명되어 번호로 인용하는 것: `strong-product-of-graphs`의 (1)–(6) (**강한 곱**·**강한 거듭제곱**·**비인접을 지키는 함수**. (1)(i)(ii) 인접 (2) 곱을 묶는 방법 (i)–(iv) (3)(i)(ii) 안정집합의 곱 (4) 비인접을 지키는 함수로 견주기 (i)–(iii) (5) 여그래프의 색칠 (6) 원소가 |V| 개인 안정집합), `shannon-capacity-of-a-graph`의 (1)–(7) (**섀넌 용량**·**혼동 그래프**. (1) 범위 (2) 판정 (3) 거듭제곱 (4) 강한 곱 (5) 견주기 (6) 두 끝의 경우와 여그래프 (i)–(iii) (7) 오류 확률이 0 인 채널 부호 (i)–(iii)), `orthonormal-representation-of-a-graph`의 (1)–(6) (**정규직교 표현**·**손잡이**·**값**. (1) 언제나 있는 표현 (2)(i)(ii) 안정집합의 어림 (3) ℝ^d 로 옮기기 (4) 강한 곱의 표현 (5) 비인접을 지키는 함수로 당겨 오기 (6) 여그래프의 색칠이 주는 표현), `lovasz-theta-bound`의 (1)–(7) (**로바스 수**. (1) 위에서 어림하는 방법 (2) **Θ(G) ≤ ϑ(G)** (3) 강한 곱 (4) 사이에 끼우기 (5) 견주기 (6)(i)(ii) 두 끝의 경우 (7) 여그래프), `theta-bound-for-regular-graphs`의 (1)–(5) ((1) 무게로 만드는 표현 (2) 정칙 그래프 (i)–(iii) (3) 안정집합이 한계에 닿을 때 (4) 아래에서 어림하기 (5) 두 어림이 같을 때), `shannon-capacity-examples`의 (1)–(5) ((1)(i)(ii) 여그래프와 동형인 그래프 (2) **5-사이클의 섀넌 용량은 √5** (3)(i)(ii) 페일리 그래프 (4) 안정집합의 크기가 섀넌 용량인 그래프 (i)–(iv) (5)(i)(ii) 사이클 그래프).

# 덧셈 조합론 (`additive-combinatorics-intro`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 이 사이트에 없는 도구는 `missing-tools.md`.

## 강의 전체에서 지킨 것

- 8단원 60개 항목. 분야는 combinatorics 53개, number-theory 6개(`sumsets-of-integers`, `erdos-ginzburg-ziv-theorem`, `sum-product-theorem`, `roth-theorem`, `behrend-construction`, `freiman-theorem`), convex-geometry 1개(`short-independent-lattice-vectors`)이다. **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택·의존 선택 포함)를 쓰지 않았다.**
- **군은 덧셈 표기로 쓰는 아벨군 G** 이고 항등원은 0, 정수배는 k·g(`power-in-a-group` (4))이다. 앞 강의의 군론 항목은 곱으로 적혀 있으므로 e, gh, g⁻¹, g^k 를 0, g + h, −g, k·g 로 읽는다. 이 약속은 `fourier-transform-on-finite-abelian-group` 의 "읽는 약속"에 적혀 있다. **지표군 Ĝ 만은 그대로 곱셈**이고(항등원 u_G, 역원은 켤레) λ^c 는 거듭제곱이다.
- **A − B 는 언제나 차집합이다.** a − b 꼴의 원소 전체는 A + (−B) 로 쓴다. 출처의 A − A, kA, kA − lA 는 A + (−A), A^{+k}, A^{+k,−l} 로 옮긴다. kA 는 정수배 nℤ 와 겹쳐 쓰지 않는다.
- **집합의 유한·공집합 조건은 항목마다 다르다.** 덧셈집합·여러 겹 덧셈집합·안정자는 아무 부분집합에, 크기를 말하는 것은 유한집합에 정한다. 공집합을 허락하는 것(루자 삼각부등식, 덧셈 에너지)과 뺀 것(루자 거리, 크네저 정리, 코시–대븐포트 정리)을 진술에서 확인하고 인용한다. G 는 5단원까지 무한군이어도 되고, 6단원의 푸리에 해석은 유한군에서만 한다.
- **K 는 거의 언제나 |A + A| ≤ K|A| 같은 가정의 실수**이고 항목마다 다시 선언한다. 예외는 2단원이다: `kneser-theorem`, `kneser-theorem-consequences` 의 K 는 부분군 Stab(A + B), `small-doubling-below-three-halves` 의 K 도 부분군이다.
- 상수는 모두 숫자로 적었다(큰 O, ≪ 를 쓰지 않는다). 좋은 값이 아니며, 여러 상수는 이 사이트가 계산한 것이다. "가장 좋다"고 쓰지 않는다.
- examples 로 끝나는 id 도 kind 는 proposition 이고 번호 붙은 진술과 증명을 갖춘다.
- 싣지 않은 것은 아래 "다루지 않은 것"에 있다.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 덧셈집합, 평행이동 | $A + B$, $-A$, $x + A$ | `sumset`. 군론 2 `product-of-subsets-of-a-group` 의 AB 를 덧셈으로 적은 A + B 와 같은 집합이다. 부분군이면 x + A 는 잉여류. 선형대수의 부분공간의 합과도 같은 식이다 |
| 여러 겹 덧셈집합 | $A^{+k}$, $A^{+k,-l}$, $A_1 + \cdots + A_k$ | `iterated-sumset`. **위첨자 +k 는 거듭제곱이 아니다.** A^{+0} = {0}(A = ∅ 이어도), A^{+k,−l} = A^{+k} + (−A^{+l}) |
| 집합의 안정자 | $\operatorname{Stab}(A)$ | `stabilizer-of-a-set`. {g : g + A = A}. 군의 작용 `stabilizer-and-fixed-points` 의 G_x 를 부분집합 전체에 대한 평행이동의 작용에 쓴 것이고, 이 기호는 이 강의에서만 쓴다. Stab(∅) = G |
| e-변환 | $(A_{(e)}, B_{(e)})$ | `e-transform`. A ∪ (e + B), B ∩ ((−e) + A). **e 는 군의 원소이고 항등원이 아니다.** B₍ₑ₎ 는 공집합일 수 있다((3)) |
| 정수의 등차수열 | 길이 m, 공차 d | `sumsets-of-integers`. 판데르바르던 정리의 것이고 **공차는 1 이상**이다. 이 강의에서는 항 전체의 집합을 등차수열이라 한다 |
| ℤ_p 의 등차수열 | $\{a + i \cdot d\}$ | `adding-a-progression-modulo-p`. **d ≠ [0]**, 길이 1 ≤ k ≤ p. 한 점, p − 1개인 집합, ℤ_p 도 등차수열이다. 공차는 집합 하나에 여럿일 수 있다(d 와 −d). **공차가 같다**는 두 집합이 함께 공차 d 인 d 가 있다는 것(`vosper-theorem`) |
| 임계쌍 | $(A, B)$ | `critical-pairs-modulo-p`. \|A\|, \|B\| ≥ 2, \|A + B\| = \|A\| + \|B\| − 1 **이고 \|A + B\| ≤ p − 2**. 마지막 조건까지가 정의이다. 제타 함수의 임계선·임계띠와 다른 말이다 |
| 어떤 n 에서 정리가 성립한다는 명제 | $\mathrm{E}(n)$ | `erdos-ginzburg-ziv-theorem` 의 증명 안의 이름. 유클리드 군 E(n)(`euclidean-group`), 오일러 판정을 통과하는 밑의 군 E(n)(`euler-liars-subgroup`), 에너지 E₊ 와 다르다 |
| 계수, 전체 차수 | $\operatorname{coef}_t(f)$, $\operatorname{tdeg} f$ | 그뢰브너 기저 강의의 것 그대로(`polynomial-ring-in-several-variables`, `total-degree-and-homogeneous-polynomials`). t 는 지수 벡터. 멱급수의 coef_n 은 첨자가 정수이다 |
| 제한된 덧셈집합 | $A \dotplus B$ | `erdos-heilbronn-theorem`. a ≠ b 인 합만. 직합이 아니다 |
| 아핀 초평면 | $\{x \in F^n : a_1x_1 + \cdots + a_nx_n = c\}$ | `hyperplanes-covering-the-cube`. 아무 체 F 위. 볼록집합 강의의 **초평면** H(a, β)(`half-space`)는 ℝⁿ 의 내적으로 쓴 것이라 "아핀"을 붙여 구별한다. 기호는 두지 않는다 |
| 공통 영점의 개수 | $N$ | `chevalley-warning-theorem`. 공통 영점은 그뢰브너 기저 강의 `algebraic-set` 과 같은 뜻이고 𝐙(S) 를 쓰지 않는다. 이 강의의 다른 항목에서 N 은 대개 법이나 구간의 길이이다 |
| 루자 거리 | $d(A, B)$ | `ruzsa-distance`. ln(\|A + (−B)\|/√(\|A\|\|B\|)). **거리공간의 거리가 아니다**: d(A, A) = 0 은 A 가 잉여류일 때뿐((5)). 출처의 "유사거리"도 쓰지 않는다. 약수의 개수 d(n), 차원 d 와 글자가 같다 |
| 최소 비율 | (말로 쓴다) | `petridis-lemma`. X 가 **B 에 대하여 최소 비율을 갖는다**: ∅ ≠ Z ⊆ X 에서 \|X + B\|\|Z\| ≤ \|Z + B\|\|X\| |
| 배증 상수 | $\lvert A + A \rvert / \lvert A \rvert$ | `ruzsa-calculus-examples` 의 진술 첫 문단에서 정한다. 기호는 없다 |
| 표현의 수 | $r_{A,B}(s)$ | `additive-energy`. a + b = s 인 쌍의 개수. 차는 r_{A,−B}. (χ_A ∗ χ_B)(s) 와 같다. 표현론의 표현, 제곱수의 합의 r_s(n)(`theta-function-on-upper-half-plane`), r_AP 와 다르다 |
| 덧셈 에너지, 곱셈 에너지 | $E_{+}(A, B)$, $E_{\times}(A, B)$ | 같은 항목. a + b = a′ + b′ (ab = a′b′)인 순서 있는 묶음의 개수. **"에너지"라고만 쓰지 않는다**: 파동방정식의 𝔈, 디리클레 에너지 𝔍₀, 회로망의 En(f), 뉴턴 방정식의 에너지가 따로 있다 |
| 곱셈집합 | $A \cdot B$ | 같은 항목. 부분집합의 곱 AB 와 같은 집합. 곱셈 에너지는 0 이 아닌 실수의 군에서만 정하고, `sum-product-theorem` 의 A·A 는 0 ∈ A 도 허락한다. **아이디얼의 곱과 다르다** |
| 이진 자릿수 | $L(n)$ | `solymosi-multiplicative-energy` (1). 2^{L−1} ≤ n < 2^L. L(1) = 1. L-함수 L(1, χ), 분할의 생성함수의 로그 L(t), 구간의 길이 L 과 다르다 |
| 유한 아벨군 위의 푸리에 변환 | $\widehat{f}(\lambda)$ | `fourier-transform-on-finite-abelian-group`. Σ f(x)·λ(x)의 켤레. **앞에 1/\|G\| 이 없고 지표에 켤레가 붙는다.** 역변환에 1/\|G\| 이 붙는다. `detecting-elements-with-characters` (3)의 c_λ 는 f̂(λ)/\|G\|. 푸리에 급수의 f̂(n)(1/2π 가 붙는다), 실직선의 𝖥f, ℤ_n × ℤ_n 의 𝖣𝖥f(여기의 변환의 특별한 경우를 순서쌍의 함수로 적은 것)와 다르다. Ĝ 의 모자는 군에 씌운 것 |
| 법 N 의 지표 | $\lambda_r$, $\omega_N$ | 지표군의 예(`dual-group-examples`)의 (1). λ_r([k]) = ω_N^{rk}. **첨자 r 는 정수**이고 N 을 더해도 같다. 고윳값의 열 λ₁, …, λ_r 과 다르다 |
| ℤ_p 위의 n차원 공간의 지표 | $\psi_r$, $r \cdot x$ | `fourier-transform-on-finite-abelian-group` (7). **첨자 r 는 벡터.** r·x 는 ℤ_p 의 원소이고 정수배가 아니다 |
| 자명한 지표 | $u_G$ | 지표군의 항등원(값이 모두 1). f̂(u_G) = Σf(x) |
| 유한 아벨군 위의 합성곱 | $f \ast g$ | `parseval-and-convolution-on-finite-abelian-group`. Σ_y f(y)g(x − y), 1/\|G\| 없음. ℝ 위의 합성곱, 디리클레 곱, 분포의 합성곱, 수열의 합성곱과 다른 정의이고, 섞이면 이름을 다 적는다 |
| 지시함수 | $\chi_A$ | `indicator-function`. 1_A 를 쓰지 않는다. 지표를 χ 로 쓰는 강의(표현론, 디리클레 지표)와 함께 쓸 때 조심한다. 이 강의의 지표는 λ, ρ, ψ_r 뿐이다 |
| 네 원소로 쓰는 방법의 수 | $R(x)$ | `energy-and-fourier-transform` (1) 안의 이름. a + b − a′ − b′ = x |
| 큰 스펙트럼 | $\Lambda_\eta(A)$ | `large-spectrum`. **지표의 집합**이고 문턱은 η\|A\|. 작용소나 그래프의 스펙트럼, 폰 망골트 Λ(n), 이중수의 환 Λ 와 다르다 |
| 부분군에서 자명한 지표 | $H^{\perp}$ | **`finite-fourier-examples` 안에서만.** 내적공간의 직교 여공간, 쌍대 부호 C^⊥ 와 다르다. 다른 항목에서 필요하면 그 자리에서 다시 정한다 |
| x + y = 2·z 의 해, 자명한 해 | $(x, y, z)$ | `three-term-progression-free-sets`. 자명한 해는 x = y = z. 0 이 아닌 g 가 2·g = 0 을 만족하는 군에서는 자명하지 않은 해의 세 원소가 서로 다르지 않을 수 있다. 집합 A 안의 해는 순서쌍으로 센다 |
| 세 항 등차수열이 없는 집합의 최대 크기 | $\mathrm{r}_{\mathrm{AP}}(N)$, $\mathrm{r}_{\mathrm{AP}}(G)$ | 같은 항목. **괄호 안이 수이면 {1, …, N}, 유한군이면 그 군**이다. 로만체. 문헌의 r₃(N) 은 세 제곱수의 합의 개수 r_s(n) 의 s = 3 과 같은 글자라 쓰지 않는다 |
| (ℤ₃)ⁿ 의 최댓값 | $R_n$ | `meshulam-theorem` 안의 이름. r_AP((ℤ₃)ⁿ). 반복 부호 R_n(부호 이론), 1 의 n제곱근 집합 R_n(w) 와 다르다 |
| 지수 벡터와 다항식 공간 | $E_n$, $\mathrm{m}_n(t)$, $\mathrm{S}_n(d)$ | `cap-set-polynomial-lemma`. E_n = {0, 1, 2}ⁿ, m_n(t) 는 \|α\| ≤ t 인 것의 개수(t 는 실수), S_n(d) 는 변수마다 차수 2 이하, 전체 차수 d 이하인 다항식의 공간. **대칭군 S_n 이 아니다.** m_n(t) 만 `cap-set-theorem` 이 다시 쓴다 |
| 처음 N개의 자연수 | $[N]$ | `fourier-coefficient-of-progression-free-set` 안에서만. ℤ_n 의 동치류 [k], 분할의 그림 [λ] 와 다르다. 다른 항목은 {1, …, N} 으로 쓴다 |
| 밀도 | $\delta$ | 7단원의 \|A\| = δN. **"밀도"는 이름으로 정의하지 않고** 식으로 쓴다. δ_ℤ 와 다르다 |
| 프라이만 준동형 | $\varphi : A \to G'$, $\varphi_{k,l}$ | `freiman-homomorphism`. **집합 A 위의 함수**이고 군 준동형이 아니다. φ_{k,l} : A^{+k,−l} → G′ 는 (3)의 것 |
| 일반화 등차수열 | 시작점 $x_0$, 공차 $v_i$, 길이 $L_i$, 차원 $d$ | `generalized-arithmetic-progression`. **0 ≤ l_i < L_i, L_i ≥ 1.** 공차는 아무 원소(0 도 된다). 차원 0 은 한 점 |
| 보어 집합 | $\operatorname{Bohr}(\Gamma, \rho)$ | `bohr-set`. ℤ_N 의 부분집합. **법 N 이 기호에 없으므로** 쓸 때마다 밝힌다. Γ 는 정수의 집합(무한집합도 된다), 부등호는 ≤, ρ ≥ 0. 감마함수, 이산 부분군 Γ 와 다르다 |
| 가장 가까운 정수까지의 거리 | $\delta_{\mathbb{Z}}(t)$ | 스펙트럼 그래프 이론 `cosine-inequality-for-shears` 의 것. 성질은 `bohr-set` (1)에 다시 있다 |
| 격자, 여부피 | $\mathfrak{L}$, $\operatorname{covol}(\mathfrak{L})$ | 수체 강의 `lattice-in-rn` 의 것 |
| 프라이만 정리의 세 수 | $k(K)$, $c(K)$, $d(K)$ | `freiman-theorem` 안의 이름. K 만으로 정해진다 |

**항목 안에서만 쓰는 이름**(다른 항목에서 인용하지 않는다): P, d, m(`cauchy-davenport-examples`. P 는 k제곱 전체), "좋다"(`kneser-theorem` 의 증명), 나쁜 쌍(`paths-of-length-two-in-dense-graphs`), P(x, y)(`paths-of-length-three-in-dense-graphs`), M, c_ε(`sum-product-theorem`), S, T(`counting-solutions-with-fourier-transform`), D, w(r)(`finite-fourier-examples`), Γ = {r : …}(`bogolyubov-lemma`. 큰 스펙트럼의 번호를 정수로 적은 것).

## 용어

- **덧셈집합**은 sumset 이다. "합집합"(union), "합의 집합"이라 하지 않는다. 별칭에만 민코프스키 합이 있다.
- **"○○의 잉여류들의 합집합"**은 `sumset` (8)(iii)에서 정한 말이다. H ⊆ Stab(A) 와 같다(`stabilizer-of-a-set` (1)(ii)).
- **크네저 정리**(`kneser-theorem`)는 덧셈집합의 것이다. 크네저 그래프(그래프 항목들의 출처 메모에 이름이 나온다), 네 꼭짓점 정리의 역사에 나오는 크네저와 다르다.
- **Chowla의 정리**(`kneser-theorem-consequences` (3))는 한글로 적지 않는다. `bruck-ryser-theorem` 의 역사 글은 브루크–라이저 정리를 넓힌 사람을 "촐라(Chowla)"로 적는다. 같은 사람이라고도 다른 사람이라고도 확인하지 않았으므로 두 글을 잇지 않는다.
- **프라이만 정리**라는 이름은 둘이다: 정수의 `freiman-theorem`, **꼬임이 유계인 군의 프라이만 정리** `freiman-theorem-for-bounded-torsion`. 뒤의 것은 이름을 다 적는다. 별칭 "프라이만–루자 정리"는 뒤의 것에만 있다. torsion 은 "꼬임"이라 쓴다(가군 강의 `torsion-submodule`, 타원곡선 입문의 꼬임점과 같은 말).
- **루자**의 이름이 붙은 것: 삼각부등식, 거리, 덮기 보조정리, 모형 보조정리, 플뤼네케–루자 부등식. "덮기", "모형"만으로 부르지 않는다(위상의 덮개, 논리의 모형이 있다).
- **차원**(일반화 등차수열)은 벡터공간의 차원이 아니고 "계수"라 하지 않는다. **겹침 없는**(proper), 시작점, 공차, 길이, 차원은 모두 **집합이 아니라 자료의 성질**이다. "길이의 곱"은 |P| 이상이고, 겹침 없을 때만 같다.
- **세 걸음**(`paths-of-length-three-in-dense-graphs`)은 겹치는 것도 센다. 그래프의 걸음과 같은 생각이지만 관계 R ⊆ X × Y 로 적는다. **공통 이웃**은 그래프 항목들과 같은 뜻이다.
- **로스 정리**는 세 항 등차수열에 관한 것이다. 소수 판정의 "프로스 정리"와 글자가 겹치므로 검색할 때 조심한다. 디오판토스 근사의 로스 정리는 이 사이트에 항목이 없다.
- **캡 집합**은 (ℤ₃)ⁿ 의 세 항 등차수열이 없는 집합이다. 램지 이론의 l-캡(`cups-and-caps`)과 다르다.
- **보고류보프의 보조정리**, **메슐럼의 정리**, **베렌트의 구성**, **페트리디스 보조정리**, **발로그–세메레디–가워스 정리**, **엘런버그–헤이스베이트**(정리 이름은 캡 집합 정리), **크루트–레브–파흐 보조정리**(별칭), **앨런–퓌레디 정리**(별칭), **셰발리–워닝 정리**, **솔리모시**.
- 연습문제에서 정한 말 둘: **시돈 집합**(5단원 '시돈 집합의 에너지'. a + b = a′ + b′ 이면 {a, b} = {a′, b′})은 항목이 없다. 본문에서 쓰려면 그 자리에서 정의한다. **합이 없는 집합**(6단원. 유한 아벨군)은 정수의 것이 램지 이론 `sum-free-subset` 에 이미 있고 뜻이 같다(x = y 를 허락한다).
- 볼록다포체와 격자점 세기(`convex-polytopes-and-lattice-points.md`)와 겹치는 것: nX 는 {nx : x ∈ X} 이고 덧셈집합 X^{+n} 이 아니다.
- 양자 정보와 양자 계산 입문(`quantum-information-intro.md`)과 겹치는 것: 그 강의의 𝖥_N 은 상수가 N^{-1/2} 이고 지수의 부호가 + 이다. 이 강의의 f̂ 와의 관계는 `quantum-fourier-transform` (4), 아다마르 변환과의 관계는 `hadamard-transform-on-qubits` (6)에 있다. **안정자 부호**는 집합의 안정자 Stab(A) 와 다르다.
- 블록 설계와 유한기하(`block-designs-and-finite-geometry.md`)와 겹치는 것: 그 강의의 **차이집합**(`difference-set`)은 0 이 아닌 원소마다 차로 나오는 횟수가 같은 부분집합이고 차집합도 A + (−B) 도 아니다. 그 강의의 mD 는 {m·d : d ∈ D} 이고 거듭 덧셈집합 A^{+m} 이 아니다. 그 강의의 브루크–라이저–촐라 정리의 "촐라"와 이 강의의 Chowla 도 잇지 않는다. 합성곱 f∗g 와 χ_A 는 이 강의의 것을 그대로 쓴다.
- 프랙털 기하 입문(`fractal-geometry-intro.md`)과 겹치는 것: δ_ℤ 는 그 강의의 `takagi-function` 이 다시 정한 같은 함수이다. **이진 에너지 합** 𝓔_t(μ)(`dyadic-energy-bound`)는 덧셈 에너지 E₊ 와 다르다.
- 함수해석(`functional-analysis.md`)과 겹치는 것: ℓ¹(ℤ) 의 합성곱 a ∗ b(`banach-algebra` (4)(iv))는 상수를 곱하지 않은 ℤ 위의 합이다.
- 알고리즘 입문(`algorithms-intro.md`)과 겹치는 것: 정수 로그 L(n)(`integer-logarithm`)은 2^{L(n)} ≤ n < 2^{L(n)+1} 이라 여기의 L(n)보다 1 작다.

## 증명되어 번호로 인용하는 것

덧셈 조합론 1단원(덧셈집합과 코시–대븐포트 정리)에서 증명되어 번호로 인용하는 것: `sumset`의 (1)–(8) (**덧셈집합**·**평행이동**. (1)(i)–(iii) 계산 법칙 (2)(i)–(iii) 포함·합집합·교집합 (3)(i)–(iii) 평행이동과 크기 (4) max{|A|, |B|} ≤ |A + B| ≤ |A||B| (5) 준동형 (6) 원소의 판정 (7)(i)(ii) **비둘기집** — |A| + |B| > |G| 이면 A + B = G (8)(i)–(iii) 부분군·몫군, |A + H| = |π(A)||H|), `iterated-sumset`의 (1)–(6) (A^{+k}, A^{+k,−l}. (1) 여러 집합 (2) 계산 법칙 (3)(i)–(iii) 평행이동·준동형·부분군 (4)(i)–(iii) 포함과 크기 (5)(i)–(iii) 더하기와 빼기 (6) C(n + k − 1, k) 이하), `sumsets-of-integers`의 (1)–(3) ((1) **|A + B| ≥ |A| + |B| − 1** (2)(i)–(iii) 등호는 공차가 같은 등차수열 (3) 여러 겹), `stabilizer-of-a-set`의 (1)–(5) (**Stab(A)**. (1)(i)–(iv) 부분군, |Stab(A)| 는 |A| 를 나눈다, 유한이면 g + A ⊆ A 로 충분 (2)(i)–(iii) 덧셈집합 (3)(i)–(iii) **|A + B| = |A| 인 경우** (4)(i)–(iii) 몫군에서 (5)(i)(ii) 위수가 소수인 군과 ℤ), `e-transform`의 (1)–(5) ((1)(i)(ii) 포함 (2)(i)(ii) **크기의 합은 그대로** (3) 공집합이 아닌 e (4) 그대로인 e (5) 실제로 작아지는 e), `cauchy-davenport-theorem`의 (1)–(4) ((1) **정리** (2) 여러 집합 (3) 같은 집합 (4) 합성수에서는 거짓), `erdos-ginzburg-ziv-theorem`의 (1)–(3) ((1) **정수 2n − 1개** (2) ℤ_n (3) 2n − 2개의 반례), `cauchy-davenport-examples`의 (1)–(3) ((1)(i)–(iii) **k제곱 gcd(k, p − 1)개의 합** (2)(i)–(iii) 필요한 개수 (3) 등호).

덧셈 조합론 2단원(등호의 경우와 크네저 정리)에서 증명되어 번호로 인용하는 것: `critical-pairs-modulo-p`의 (1)–(3) (**임계쌍**. (1)(i)(ii) 크기와 옮기기, p ≥ 5 (2)(i)–(iii) 여집합 (3) e-변환), `adding-a-progression-modulo-p`의 (1)–(5) (ℤ_p 의 **등차수열**. (1)(i)–(v) 기본 성질, (iii) 여집합 (2) 덧셈집합 (3) {[0], d} 를 더해 판정 (4) 한 집합이 등차수열인 경우 (5) 덧셈집합이 등차수열인 경우), `vosper-theorem`의 (1)–(4) ((1) **보스퍼 정리** (2) 역 (3)(i)–(iii) |A + B| < p 에서 등호의 모든 경우 (4) 여러 겹), `vosper-examples`의 (1)–(4) ((1) p ≥ 7 의 {[0], [1], [3]} (2) 하나만 빠진 덧셈집합 (3)(i)(ii) 나머지 두 조건 (4) ℤ₆), `small-doubling-below-three-halves`의 (1)–(3) ((1)(i)–(iii) **|A + A| < (3/2)|A| 이면 부분군의 잉여류** (2) 역 (3) 3/2 는 바꿀 수 없다), `kneser-theorem`의 (1)·(2) ((1) **|A + B| ≥ |A + K| + |B + K| − |K|** (2)(i) |A| + |B| − |K| (ii) 등호 (iii) 몫군), `kneser-theorem-consequences`의 (1)–(4) ((1) 여러 집합 (2) 안정자의 크기 (3) **Chowla의 정리** (4)(i)–(iii) 가장 작은 부분군, 가장 작은 소인수, 꼬임이 없는 군).

덧셈 조합론 3단원(다항식 방법)에서 증명되어 번호로 인용하는 것: `combinatorial-nullstellensatz`의 (1)·(2) ((1) **0 이 아닌 값** — tdeg f = |t|, coef_t(f) ≠ 0, |S_i| > t_i (2) 계수로 쓴 꼴), `erdos-heilbronn-theorem`의 (1)–(3) (**제한된 덧셈집합**. (1) |A| ≠ |B| 이면 |A| + |B| − 2 (2) **언제나 |A| + |B| − 3** (3) 코시–대븐포트의 다른 증명), `hyperplanes-covering-the-cube`의 (1)–(3) (**아핀 초평면**. (1) **n개 이상** (2) n개로 충분 (3) 원점까지 덮으면 두 개), `power-sums-over-a-finite-field`의 (1)–(3) ((1) 한 변수, 0⁰ = 1 (2) 단항식 (3) **tdeg f < n(q − 1) 이면 값의 합은 0**), `chevalley-warning-theorem`의 (1)–(3) (**공통 영점**. (1) **p ∣ N** (2) 셰발리 (3) 동차다항식 하나), `polynomial-method-examples`의 (1)–(4) ((1) 세 제곱의 합 (2) 두 제곱의 합 (3) 소수의 EGZ (4)(i)(ii) 에르되시–하일브론의 등호).

덧셈 조합론 4단원(루자의 계산)에서 증명되어 번호로 인용하는 것: `ruzsa-triangle-inequality`의 (1)–(3) ((1) **삼각부등식** (2)(i)(ii) 부호를 바꾼 꼴 (3)(i)(ii) |B||A + (−A)| ≤ |A + B|²), `ruzsa-distance`의 (1)–(5) (d(A, B). (1) 범위 (2) 대칭과 평행이동 (3) 삼각부등식 (4)(i)(ii) d(A, ±A) (5) **0 인 것은 같은 부분군의 잉여류일 때**), `petridis-lemma`의 (1)·(2) (**최소 비율**. (1) 보조정리 (2)(i)–(iii) 그런 X ⊆ A 가 있다), `plunnecke-inequality`의 (1)·(2) ((1)(i)(ii) X 하나로 모든 k 와 C (2)(i)–(iii) **|B^{+k}| ≤ K^k|A|**), `plunnecke-ruzsa-inequality`의 (1)–(4) ((1)(i)(ii) **|B^{+k,−l}| ≤ K^{k+l}|A|** (2) **한 집합** — 가정은 A + A 나 A + (−A) (3)(i)(ii) 모두 더하기인 삼각부등식 (4) 루자 거리), `ruzsa-covering-lemma`의 (1)·(2) ((1)(i)–(iii) **|T| ≤ K, A ⊆ T + S + (−S)** (2) 빼기의 꼴), `freiman-theorem-for-bounded-torsion`의 (1)–(3) ((1) |⟨T⟩| ≤ r^{|T|} (2)(i)(ii) **|⟨A⟩| ≤ K² r^{⌊K⁴⌋}|A|** (3) 역), `ruzsa-calculus-examples`의 (1)–(5) (**배증 상수**. (1) 등차수열 (2) 격자꼴 (3) 2의 거듭제곱 (4)(i)(ii) 부분군과 한 점 (5) 생성하는 부분군이 큰 예).

덧셈 조합론 5단원(에너지와 합곱 현상)에서 증명되어 번호로 인용하는 것: `additive-energy`의 (1)–(4) (**표현의 수**·**덧셈 에너지**·**곱셈 에너지**·**곱셈집합**. (1)(i)–(iv) 표현의 수로 쓰기 (2)(i)–(iv) 바꾸어도 같은 것 (3)(i)–(iii) 가장 작은 값과 가장 큰 값 (4) {1, …, n}. (1)–(3)은 곱셈으로도 읽는다), `energy-and-sumset-size`의 (1)–(4) ((1) 합의 제곱 (2)(i)–(iii) **|A|²|B|² ≤ |A + B|E₊(A, B)** (3) 자주 나오는 합 (4) 에너지와 덧셈집합이 함께 큰 예), `paths-of-length-two-in-dense-graphs`의 (1)·(2) ((1) X′ 의 크기 (2) 나쁜 쌍은 ε|X′|² 개 이하), `paths-of-length-three-in-dense-graphs`의 (1)·(2) ((1) X′, Y′ 의 크기 (2) 세 걸음은 c⁵|X||Y|/2¹² 개 이상), `balog-szemeredi-gowers-theorem`의 (1)–(3) ((1) **|A| = |B| = n 인 두 집합** (2) 합과 차 (3)(i)(ii) 한 집합과 역), `solymosi-multiplicative-energy`의 (1)·(2) ((1) L(n) (2) **E_×(A, A) ≤ 4L(n)|A + A|²**), `sum-product-theorem`의 (1)·(2) ((1)(i)(ii) 양의 실수 (2)(i)–(iii) **일반 실수, n^{4/3 − ε}**), `energy-examples`의 (1)–(4) ((1) {1, …, n} 의 곱셈 (2) 2의 거듭제곱 (3) 직곱 (4) 0과 1로 된 벡터).

덧셈 조합론 6단원(유한 아벨군의 푸리에 해석)에서 증명되어 번호로 인용하는 것: `fourier-transform-on-finite-abelian-group`의 (1)–(7) (f̂. (1) 선형·전단사 (2) **역변환** (3) u_G 에서의 값 (4)(i)–(iv) 옮기기와 켤레 (5) 크기의 어림 (6) ℤ_N, λ_r (7)(i)(ii) (ℤ_p)ⁿ, ψ_r 와 그 등위집합), `parseval-and-convolution-on-finite-abelian-group`의 (1)–(5) (**합성곱**. (1) **파스발 등식** (2) 합성곱의 변환 (3) 계산 법칙 (4) 표현의 개수 (5) 곱의 변환), `energy-and-fourier-transform`의 (1)–(4) ((1) R(x) (2) **E₊ = |G|⁻¹Σ|χ̂_A|²|χ̂_B|²** (3) 아래 어림과 등호 (4)(i)(ii) 계수의 크기와 에너지), `counting-solutions-with-fourier-transform`의 (1)–(5) ((1) **일반식** (2) x + y = 2·z (3) x + y + z = 0 (4) 한 함수의 계수로 누르기 (5) 예상값과의 차이), `large-spectrum`의 (1)–(5) (Λ_η(A). (1) **|G|/(η²|A|) 개 이하** (2) 자명한 지표와 문턱 (3) 켤레와 옮기기 (4)(i)(ii) 나머지 계수 (5) ℤ_N 의 번호), `finite-fourier-examples`의 (1)–(4) ((1) 한 점과 전체 (2)(i)(ii) **부분군과 잉여류** (3) 구간 (4) 0과 좌표벡터).

덧셈 조합론 7단원(세 항 등차수열)에서 증명되어 번호로 인용하는 것: `three-term-progression-free-sets`의 (1)–(7) (**자명한 해**·**세 항 등차수열이 없는 집합**·**캡 집합**·r_AP. (1) 해의 모양 (2)(i)–(iv) 옮기기 (3)(i)–(iii) r_AP(N) 의 단조성과 r_AP(M + N) ≤ r_AP(M) + r_AP(N) (4) 유한군 (5) 해는 꼭 |A|개 (6) 법 3 (7) N ≤ 8. **(1)과 (5)는 0 이 아닌 g 에서 2·g ≠ 0 일 때**), `meshulam-theorem`의 (1)·(2) ((1) 차원 사이의 부등식, n ≥ 2 (2) **|A| ≤ 2·3ⁿ/n**), `cap-set-polynomial-lemma`의 (1)·(2) ((1) dim S_n(d) = m_n(d) 와 대칭 (2) **보조정리**), `cap-set-theorem`의 (1)·(2) ((1) |A| ≤ 3m_n(2n/3) (2) **|A| ≤ 3·2.756ⁿ**), `fourier-coefficient-of-progression-free-set` (번호 없음. N ≥ 4/δ² 이면 θ = r/(2N + 1) 에서 합이 δ²N/4 이상), `density-increment-on-a-progression` (번호 없음. Q ≥ 103L/δ², N ≥ LQ 이면 길이 L 이상 2L − 1 이하인 등차수열 위에서 δ + δ²/16), `roth-theorem`의 (1)–(3) ((1) **N ≥ (21/δ)^{6·3^{17/δ}}** (2) r_AP(N) ≤ 22N/ln ln N, N ≥ 3 (3) **r_AP(N)/N → 0**), `behrend-construction`의 (1)·(2) ((1) 구면의 구성, (2M)^d ≤ N (2) **r_AP(N) ≥ N·2^{−5√(log₂N)}**).

덧셈 조합론 8단원(프라이만 정리)에서 증명되어 번호로 인용하는 것: `freiman-homomorphism`의 (1)–(4) (**프라이만 s-준동형**·**s-동형**. (1)(i)–(v) 기본 성질 (2) 군 준동형에서 나오는 것, Ker ψ ∩ A^{+s,−s} (3) **φ_{k,l}** — m(k + l)-준동형이면 m-준동형 (4) 2-동형이 보존하는 것), `generalized-arithmetic-progression`의 (1)–(7) (**일반화 등차수열**·**차원**·**겹침 없다**. (1) 크기 (2)(i)–(iii) **|P + P| ≤ 2^d|P|, 겹침이 있어도** (3) 두 개를 더하기 (4) 유한집합을 담기 (5) 2-준동형으로 옮기기 (6) 대칭인 꼴 (7) 차원 늘리기), `bohr-set`의 (1)–(4) (**Bohr(Γ, ρ)**. (1) δ_ℤ (2)(i)–(iv) 기본 성질 (3) 더하기 (4) Re λ_γ 로 읽기), `bogolyubov-lemma`의 (1)–(3) ((1) |Γ| ≤ 1/α² (2) **Bohr(Γ, 1/4) ⊆ B^{+2,−2}** (3) 쓰는 방법의 수), `short-independent-lattice-vectors`의 (1)–(3) ((1) 일차독립 (2) 차례로 가장 짧은 것 (3) **길이의 곱 ≤ (√k)^k covol(𝔏)**), `progression-in-a-bohr-set`의 (1)·(2) (N 은 소수, 0 < ρ < 1/2. (1) N 의 배수가 아닌 진동수 (2) **|Γ| ≤ k 인 아무 Γ**), `ruzsa-modelling-lemma`의 (1)·(2) ((1) **|A′| ≥ |A|/s 와 ℤ_N 으로의 s-동형**, N ≥ |A^{+s,−s}| (2) N ≥ K^{2s}|A|), `freiman-theorem`의 (1)·(2) ((1) A^{+2,−2} 안의 등차수열 (2) **프라이만 정리**), `freiman-theorem-examples`의 (1)–(4) ((1) **역**, |A + A| ≤ 2^d C|A| (2)(i)(ii) 격자꼴 (3) 두 구간 (4) 상수의 하한).

## 다루지 않은 것과 인용할 때 조심할 것

- **다루지 않은 것**: 프라이만의 3|A| − 4 정리, 창의 정리와 차원이 배증 상수의 다항식 크기로 눌리는 프라이만 정리, 일반 아벨군의 프라이만 정리(정수와 꼬임이 유계인 군만 있다), 유한체의 합곱 정리, 세메레디–트로터 정리와 엘레케시의 어림, 코너 정리, 네 항 이상의 세메레디 정리, 엘킨의 하한과 켈리–메카의 상한, 민코프스키의 둘째 정리(그 약한 꼴만 있다), 하미둔의 방법. 디아스 다 실바–하미둔 정리는 두 집합의 경우만 증명했고 여러 겹의 꼴은 없다.
- **p − 1 에서는 보스퍼 정리가 없다.** 결론은 |A + B| ≤ p − 2 일 때이고, p − 1 이면 `vosper-theorem` (3)(ii)의 경우가 있다.
- **플뤼네케 부등식의 A 와 B 의 자리.** 가정은 |A + B| ≤ K|A|, 결론은 B 의 여러 겹이다. |X + B^{+k}| ≤ K^k|X| 는 부분집합 X 의 것이고 A 자신의 것이 아니다.
- **발로그–세메레디–가워스 정리의 (1)은 |A| = |B| 일 때만** 진술했다. 결론은 A 전체가 아니라 부분집합 A′ 의 것이다.
- **`counting-solutions-with-fourier-transform` (5)** 의 가정은 λ^{c₃} 의 계수이다. c₃ 과 |G| 가 서로소일 때만 "모든 자명하지 않은 계수"로 바꿀 수 있다. (ℤ₂)ⁿ 에서 x + y = 2·z 에 쓰지 않는다.
- **`meshulam-theorem`, `cap-set-theorem` 은 (ℤ₃)ⁿ 만** 다룬다. 3·2.756ⁿ 이 2·3ⁿ/n 보다 작아지는 것은 n ≥ 52 부터이다(작은 n 에서 "더 좋다"고 쓰지 않는다).
- **`fourier-coefficient-of-progression-free-set` 의 N ≥ 4/δ²** 은 뺄 수 없다(N = 1, 2 에서 거짓).
- **`freiman-theorem` (2)의 P 는 겹침 없다고 주장하지 않는다.** (1)의 Q 는 겹침 없다. 역(`freiman-theorem-examples` (1))에는 겹침이 있어도 된다.
- **`progression-in-a-bohr-set` 은 N 이 소수일 때만**이고, `bohr-set`, `bogolyubov-lemma`, `ruzsa-modelling-lemma` 의 N 은 아무 자연수이다. 보고류보프의 보조정리는 네 원소(B^{+2,−2})의 것이고 B + (−B) 로 바꾸면 거짓이다(N = 6, B = {[0], [1], [2]}).
- **모형 보조정리는 A 전체가 아니라 |A|/s 이상인 부분집합** A′ 을 옮긴다. s-동형이므로 A′^{+k,−l} 의 크기가 그대로라고 할 수 있는 것은 1 ≤ k + l ≤ s 일 때이고, 그 위의 함수 φ_{k,l} 이 m-동형이라고 할 수 있는 것은 m(k + l) ≤ s 일 때이다(`freiman-homomorphism` (3)).
- **`additive-energy` 의 곱셈 에너지에는 0 이 들지 않는다.** 0 이 든 실수의 집합은 `sum-product-theorem` (2)처럼 0 을 떼고 쓴다.
- 등차수열을 쓰는 뒤 강의는 네 뜻 가운데 어느 것인지 밝힌다: 정수(공차 ≥ 1), ℤ_p(공차 ≠ [0]), 일반화 등차수열(공차는 아무 원소), 디리클레 정리의 무한한 등차수열.

## 출처의 잘못이나 판에 따라 다른 것

- Sanders 의 Lemma 3.4 의 증명(9쪽)은 두 성분을 더하면 a(s) − c(s) 인 것을 a(s) + c(s) 로 적었다. 진술은 맞고 `plunnecke-ruzsa-inequality` (3)(i)이다.
- Freed 의 Theorem 4(3쪽)의 판정은 ℤ₃ 의 x² + y² 에 영점의 개수가 3 의 배수라고 답하지만 실제는 1개이다(`polynomial-method-examples` (2)). 쓰지 않는다.
- Solymosi 는 등급의 개수를 ⌈log|A|⌉ 로 적어 |A| = 1 에서 0 이 된다. 이 사이트는 L(n) 으로 바꾸었다.
- Petridis 의 몇 진술은 집합이 공집합이 아니라는 조건을 적지 않는다.
- **푸리에 변환의 켤레**: Green 의 개관과 Green–Ruzsa 는 정의에 켤레를 붙이지 않고 Zhang 은 붙인다. Green–Ruzsa 의 텍스트 추출은 켤레 막대를 빠뜨리므로 PDF 그림으로 확인한다.
- **보어 집합의 반지름**: Green–Ruzsa 는 편각/2π ≤ ρ(이 사이트와 같은 척도), Sanders 는 |γ(x) − 1| ≤ δ 이다. **일반화 등차수열의 범위**: Green 의 개관은 0 ≤ λ_i ≤ L_i 로 끝을 품는다. **시돈 집합**: Bajnok 은 덧셈집합의 크기가 가장 큰 것으로 정한다.
- Green 의 개관의 제목은 PDF(v1)에 "arithmetic combinatorics", arXiv 서지에 "additive combinatorics"이다. 이 사이트는 서지를 따른다.
- Bajnok 의 보스퍼 정리와 크네저 정리, Green–Ruzsa 의 민코프스키 둘째 정리(Prop 4.1)에는 증명이 없다. 이 사이트의 보스퍼 정리의 증명과 BSG·로스 정리의 상수는 이 사이트가 쓴 것이다.

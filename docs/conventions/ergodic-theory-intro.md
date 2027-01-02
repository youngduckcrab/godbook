# 에르고딕 이론 입문 (`ergodic-theory-intro`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 이 사이트에 없는 도구는 `missing-tools.md`.

## 강의 전체에서 지킨 것

- 8단원 54개 항목이다. 분야는 dynamical-systems 34개, measure-theory 8개(1단원 7개와 `product-of-set-algebra-probabilities`), number-theory 7개(5단원의 `normal-number`, `borel-normal-number-theorem` 과 7단원의 뒤 다섯), functional-analysis 2개(`averages-of-a-contraction`, `von-neumann-ergodic-theorem`), real-analysis 2개(`zero-density-lemma`, `fekete-lemma`), probability 1개(`strong-law-of-large-numbers`)이다.
- **확률은 집합대수 위에 둔다.** 집합대수 𝒜 는 X 를 원소로 갖고 여집합과 두 집합의 합집합에 닫힌 집합족이고, σ-가법성은 **합집합이 𝒜 에 드는** 서로소인 집합열에서만 요구한다(`set-algebra-probability` 의 (SA1)–(SA3), (SP1)–(SP2)). ℝ 위의 르베그 측도를 두지 않으므로(`missing-tools.md`) 이렇게 했다. 전체의 측도가 1 인 측도공간은 𝒜 가 σ-대수인 경우이다(같은 항목 (5)).
- **두 뜻을 밝힌다.** "μ-거의 어디서나", "적분가능", ∫f dμ, ‖f‖₁ 은 집합대수의 뜻과 측도공간의 뜻이 있다. 측도공간에서 함께 쓸 때는 "집합대수의 뜻으로", "측도공간의 뜻으로"라고 적는다. 가측인 실숫값 함수에서는 두 뜻이 같다(`set-algebra-probability-from-a-measure-space` (1)–(3)). 가측이라고 가정하지 않은 함수는 (4)를 본다.
- **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택·의존 선택 포함)를 쓰지 않았다.** 고를 것이 있으면 가장 작은 번호나 정해진 식으로 정한다. **가산 개의 μ-영집합의 합집합이 μ-영집합이라는 말에는 늘 "덮개열의 족이 주어진"을 붙인다**(`null-sets-for-a-set-algebra` (3)). 유한 개이면 붙이지 않는다((2)). 가산 개의 함수에 버코프 정리를 한꺼번에 쓸 때는 덮개열을 식으로 준 `time-average-equals-space-average` (3)을 인용한다. "선택 없이는 안 된다"고 쓰지 않는다. 르베그 측도에 관한 말은 `kanovei-katz-positive-function-vanishing-integral` 의 말로만 적는다.
- **에르고딕의 정의가 흔한 것과 다르다.** 상관의 평균으로 정의한다. 𝒜 의 원소 가운데 T⁻¹(A) = A 인 것의 확률이 0, 1 뿐이라는 조건은 집합대수에서는 더 약하다(반례 `ergodic-map-examples` (4)). σ-대수에서는 같다(`invariant-sets-of-an-ergodic-map` (3)). 유일 에르고딕도 보렐 측도가 아니라 불변 평균으로 정의하고, 두 정의가 같다고 말하지 않는다.
- 보측변환은 단사나 전사라고 가정하지 않는다. 그래서 늘 역상 T^{-k}(A) 로 쓴다.
- 엔트로피는 **자연로그**로 잰다(정보이론 입문과 같다).

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 집합대수, 집합대수 확률공간 | 𝒜, (X, 𝒜, μ) | `set-algebra-probability`. "확률공간"만 쓰면 이산 확률공간(`discrete-probability-space`)과 섞이므로 줄이지 않는다. 오토마톤 𝒜, 범주 𝒜, 직교 배열 𝒜 와 다르다 |
| 구간들의 집합대수, 길이 | 𝓘, λ(A), λ | `algebra-of-intervals-in-unit-interval`. 𝓘 는 [0, 1) 에 드는 [a, b) 유한 개의 합집합 전체. **한 점 집합은 𝓘 에 없다**((1)(iv)), λ(A) = 0 ⇔ A = ∅((2)(iii)). `maximal-ergodic-inequality` 의 λ, λ_k 는 실수이고, λ_ℕ 은 아래의 길이 확률이다 |
| 구간 조각 | [a_1, b_1), …, [a_r, b_r) | 같은 항목 (1)(iii). A ∈ 𝓘 만으로 정해지는 유한 개. 르베그 강의의 **표준 조각열**(무한 열), 분할의 조각과 다르다 |
| 단순함수의 짝과 크기 | ⟨f, g⟩, ‖f‖₁, ‖f‖₂, ‖f‖_∞ | `simple-functions-on-a-set-algebra`. **준내적**이고 내적이 아니다. 적분가능한 함수에서는 ‖f‖₁ 만 쓴다(`integral-on-a-set-algebra`) |
| μ-영 덮개열과 총합 | (A_n), Σ μ(A_n) | `null-sets-for-a-set-algebra`. Σ μ(A_n) < ∞ 이고 E 의 점이 A_n 에 **끝없이 많은 n 에서** 든다. 이 합을 **총합**이라 한다. ℝ 의 영 덮개열은 실수열의 쌍 ((c_n), (d_n))이다. 서로 바꾸는 식은 (5) |
| 급수 표현 | (φ_j) | `integral-on-a-set-algebra`. 단순함수열이고 Σ‖φ_j‖₁ < ∞, μ-거의 모든 x 에서 f(x) = Σφ_j(x). 르베그 강의의 계단함수의 급수 Φ, 군의 표현과 다르다 |
| ∫_A f dμ | | 같은 항목 (3)(iv). A ∈ 𝒜 에서 ∫ fχ_A dμ |
| 고른 확률 | P(A) = \|A\|/\|X\| | `set-algebra-probability-from-a-measure-space` (6). 유한집합 위에서만. `factor-map-and-entropy` 의 κ 는 글자 집합 {1, …, b} 위의 것이다 |
| 글자, 낱말, 이어 붙이기 | S, Sⁿ, S^\*, u, v, uv | `probability-on-infinite-sequences`. **S 는 {1, …, N} 이거나 ℕ.** 낱말은 u, v 로 쓰고 **w 는 고정 확률벡터에 남긴다**. S^\* 는 빈 낱말을 포함한다. 수반작용소, 쌍대공간의 \* 와 다르다 |
| 기둥집합 | [W]_n, [u], 𝒞_S | 같은 항목. [W]_n 은 앞 n 자리가 W 에 드는 열 전체, [u] = [{u}]_n, 𝒞_S 는 앞 유한 개의 자리로 정해지는 집합 전체. 동역학계 입문의 [w] 와 같다. 동치류 [m] 과 다르다. **S = ℕ 이면 x ↦ x₁ 은 단순함수가 아니다**((4)(ii)) |
| 일관된 함수 | p : S^\* → [0, 1] | 같은 항목. p(빈 낱말) = 1, p(u) = Σ_a p(ua). **정상**은 p(u) = Σ_a p(au)(`stationary-measure-on-sequences`). 앞에 붙이는지 뒤에 붙이는지가 다르다 |
| 보측계, 반복의 역상 | (X, 𝒜, μ, T), T^{-k}(A) | `measure-preserving-map`. T^{-k}(A) = {x : T^k(x) ∈ A} 이고 역함수가 없어도 쓴다 |
| 시간 평균 | Av_n f, Av_n^T f | 같은 항목. (1/n)Σ_{k=0}^{n−1} f(T^k(x)). **군 위의 평균 Av(T)**(`averaging-over-a-group`)와 다르다. χ_A 의 것은 A 의 **방문 비율** |
| 작용소의 평균 | Av_n^U f | `averages-of-a-contraction`, `von-neumann-ergodic-theorem`. (1/n)Σ U^k f, ‖Ux‖ ≤ ‖x‖. 위 첨자가 작용소이다 |
| 처음 N 개의 평균의 최댓값 | Av^\*_N g | `maximal-ergodic-inequality`. 1 ≤ n ≤ N 에서의 Av_n g 의 최댓값. 별표는 수반이 아니다 |
| 시간 평균의 극한 | Av_∞ f | `birkhoff-theorem-for-simple-functions`. **모든 점에서 정한다: 수렴하지 않는 점에서는 0.** `invariant-sets-of-an-ergodic-map` (1)의 h 는 상극한으로 정한 것이고 둘은 거의 어디서나 같다(`time-average-equals-space-average` (4)) |
| 회전, b배 사상 | R_α, T_b | `measure-preserving-map-examples`. **[0, 1) 위의 함수**이다. 원 𝕋 위의 회전은 rot_α 이고 e(R_α(x)) = rot_α(e(x))((1)(iv)). 원 위에서 b제곱하는 사상은 S_b(`uniquely-ergodic-examples`). 양자 강의의 R_x(t) 와 다르다 |
| 이동 사상 | shift, shift^k | `stationary-measure-on-sequences`. 글자가 유한 개이면 `shift-map` 의 것과 같다. **S = ℕ 이면 이 항목을 인용한다** |
| 베르누이 확률, 마르코프 확률 | p_ρ, μ_ρ, p_{w,P}, μ_{w,P}, P_{i,j} | 같은 항목 (3)(4). **전이행렬의 성분을 P_{i,j} 로 쓴다**(마르코프 연쇄 강의는 p_{i,j}). μ_{i,j} 는 그 강의의 평균 첫 도달 시간이다 |
| 돌아오지 않는 점 | A_{>N}, A_∞ | `poincare-recurrence-theorem`. 시각 1, …, N 에 A 로 돌아오지 않는 A 의 점. **시각은 1 부터** 센다 |
| 귀환 시각 | ret_A, ret_{A,N}, ret_A° | `return-time-formula`. ret_A 는 A 에서만 정하고 값이 ∞ 일 수 있다. ret_{A,N} 과 ret_A° 는 X 위의 실숫값 함수이다. V_N 은 시각 0, …, N − 1 에 A 를 지나는 점, v 는 그 확률의 극한 |
| 대칭차 | A △ A′ | `mixing-map`, `kolmogorov-sinai-entropy`, `factor-map-and-entropy` 가 저마다 정한다. 닫힌 삼각형 Δ, 극쌍대 P^△ 와 다르다 |
| 숫자, 나오는 횟수 | d_n, t_k, occ(N; u), m(u) | `normal-number`. d_n 은 n번째 b진 숫자(0, …, b − 1), occ(N; u) 는 자리 n ≤ N 에서 **시작하는** u 의 개수, m(u) = Σ u_j b^{l−j}. 거리 d, 약수의 개수 d(n) 과 다르다 |
| 불변 평균 | L, (IM1)–(IM4), C(X), L_{x,d} | `uniquely-ergodic-map`. X 는 콤팩트 거리공간. L 은 선형, 양, L(1) = 1, L(f∘T) = L(f) |
| 원 위의 평균 | I(f) = ∫₀¹ f(e(x)) dx | `uniquely-ergodic-examples` 안에서만 |
| 곱 | 𝒜 ⊗ ℬ, μ × ν, T × S, D_x, D^y | `product-of-set-algebra-probabilities`. **𝒜 ⊗ ℬ 는 직사각형 유한 개의 합집합 전체이고 σ-대수의 곱이 아니다.** 텐서곱 M ⊗_R N, 크로네커 곱과 다르다. D_x = {y : (x, y) ∈ D}, D^y = {x : (x, y) ∈ D} |
| 낱말의 구간 | h_u, α_u, β_u, J_u, L(u) | `gauss-measure-on-digit-sequences`. h_u : [0, 1] → [0, 1], J_u = (α_u, β_u), L(u) 는 그 길이. 글자는 자연수. h_u 는 이진 엔트로피 h 와 다르다 |
| 길이 확률, 가우스 확률 | λ_ℕ, g(u), γ, γ_X | 같은 항목과 `gauss-transformation`. γ([u]) = g(u) 이고 γ 는 **숫자 열** ℕ^ℕ 위, γ_X 는 **무리수의 집합** X 위. 오일러–마스케로니 상수 γ_E 와 다르다 |
| 가우스 변환 | G : X → X, θ(a), ub, 𝒜_X | `gauss-transformation`. **X 는 0 < x < 1 인 무리수 전체**, G(x) = 1/x − ⌊1/x⌋, θ(a) = [0; a₁, a₂, …], G∘θ = θ∘shift |
| 연분수의 숫자 | a_k(x), N_n(x, u) | `digit-frequencies-of-continued-fractions`. 0번째 항 0 은 숫자로 세지 않는다. N_n 은 자리 k + 1(0 ≤ k < n)에서 시작하는 u 의 개수. 숫자 열 위에서는 p_k(a), q_k(a)(`product-formula-for-denominators`) |
| 힌친 상수 | K₀ | `khinchin-constant`. exp(Σ_k γ([k]) ln k). 이차형식 강의의 곳 K₀ 와 다르다 |
| 유한 분할 | ξ : X → J, {ξ = j}, p_ξ | `entropy-of-a-partition`. **집합족이 아니라 유한집합 J 로 가는 함수**이다. 조각이 비어도, 확률이 0 이어도 된다. 구간의 분할, 자연수의 분할과 다르다 |
| 두 분할을 함께 본 것 | (ξ, η), H(ξ, η) | 같은 항목. 문헌의 ξ ∨ η 이다. ∨ 는 쓰지 않는다 |
| 분할의 엔트로피 | H(ξ), H_μ(ξ), H(ξ \| η) | 같은 항목. H(ξ) = H(p_ξ). **유한 가법 확률이면 된다.** 이산 확률공간이면 정보이론의 것과 같다((2)) |
| 이름의 분할 | ξ_{T,n} | `entropy-of-a-map-and-a-partition`. i번째 항이 ξ(T^{i−1}(x)) 인 길이 n 의 열. 문헌의 ξ ∨ T⁻¹ξ ∨ … ∨ T^{−(n−1)}ξ |
| 변환의 엔트로피 | ent(T, ξ), ent(T), ent_μ | 같은 항목과 `kolmogorov-sinai-entropy`. 문헌의 h_μ(T, ξ), h_μ(T). **h 를 쓰지 않는다**(h 는 이진 엔트로피 함수). ent(T) 는 [0, ∞] 의 원소이다 |
| 첫 글자 분할, 첫 숫자 분할 | β, δ_b | `entropy-of-shifts`, `entropy-of-rotations-and-multiplication`. β(x) = x₁ 이고 S 가 유한할 때만. **δ_b(x) = ⌊bx⌋ + 1 이라 글자 j 가 숫자 j − 1 이다.** 그래서 그 항목의 m(u) 는 u_i − 1 로 정하고 `normal-number` 의 m(u) 와 하나씩 어긋난다. β_u, 디랙 측도와 다르다 |
| 외측도와 넓힌 집합대수 | μ^\*, 𝒜̄, μ̄ | `factor-map-and-entropy`. μ̄ 는 유한 가법 확률이다((1)(iii)) |
| 숫자 사상 | D_b, V_b | 같은 항목 (4). T_b 에서 시프트로 가는 인자 사상 |

**항목 안에서만 쓰는 이름**: M_k·u_k·g_k·E_{k,m}·D_{k,m}(`birkhoff-theorem-for-simple-functions`), Z_i(`time-average-equals-space-average` (2)), r_n(A, B)(`ergodicity-criterion-by-correlations`. 완전몫 r_n 이 아니다), M = Ker(i_H − U)(`von-neumann-ergodic-theorem`), F̄_n(`strong-law-of-large-numbers`), s_k(`rotation-is-not-weakly-mixing`), D(x)·Φ·c(`logarithmic-integral-for-gauss-measure`), C_m(`fekete-lemma`), t(x)(`factor-map-and-entropy`). **글자 D 는 뜻이 여럿이다**: D_{k,m}, D_m, D_x, D^y, D(x), D_b. **L 도 그렇다**: 낱말의 길이 L(u), 불변 평균 L, 극한값 L, 글자 집합 L.

## 용어

- **에르고딕**은 보측변환의 성질이다. **에르고딕 연쇄**(`ergodic-and-regular-chains`)는 전이행렬의 성질이다. 둘은 고정 확률벡터 w 의 성분이 모두 양수일 때 `markov-shift-ergodicity` (2)가 잇는다. "에르고딕 정리"는 폰 노이만의 것(평균)과 버코프의 것(점마다)을 구별해 부른다.
- **섞임**, **약한 섞임**은 보측변환의 성질이고 **섞임 보조정리**(`expander-mixing-lemma`)와 관계없다. 약한 섞임은 **차 \|μ(A ∩ T^{-k}(B)) − μ(A)μ(B)\| 의 평균이 0 으로 수렴한다**로 정의한다. `weak-mixing-by-products` 의 T × T 에 관한 동치는 집합대수 𝒜 ⊗ 𝒜 위의 말이다.
- **상관**은 수 μ(A ∩ T^{-k}(B)) 이다. 상관계수 Corr(X, Y), "상관없다", 게임의 상관 균형과 다르다. 확률의 곱을 빼지 않은 것이다.
- **T-불변**은 T(A) ⊆ A 이다(`iterates-of-a-map`). 문헌의 불변집합 T⁻¹(A) = A 는 말로 줄이지 않고 **늘 식으로 적는다**.
- 집합론 2(`set-theory-2.md`)와 겹치는 것: 그 강의의 T_b(`hereditary-base-representation`)는 정수를 서수로 보내는 함수이고 여기의 b배 사상 T_b 와 다르다.
- 고전역학의 수학(`classical-mechanics-intro.md`)과 겹치는 것: 그 강의의 **되돌아오는 점**(`recurrence-in-bounded-invariant-sets`)은 유클리드 공간의 부피를 보존하는 사상에서 처음 자리에 가까이 돌아오는 것이고, 여기의 `poincare-recurrence-theorem` 은 보측계에서 집합으로 돌아오는 것이다.
- **정상**(stationary)은 일관된 함수의 성질이다. 변분법의 정상(`lagrange-multiplier-rule`), 정상 진동, 정상상태, 정규와 다르다. 마르코프 연쇄 강의는 stationary distribution 을 "고정 확률벡터"라 한다.
- **귀환 시각**은 점마다의 ret_A(x), **평균 귀환 시각**은 A 위의 평균 1/μ(A)(`kac-lemma`)이다. 마르코프 연쇄의 **평균 귀환 시간** ρ_j 와 값이 이어진다(`markov-shift-ergodicity` (4)(i)).
- **정규수**, **b진 정규**, **b진 단순 정규**(`normal-number`)는 정규부분군, 정규분포, 정규형과 관계없다. 음수와 1 이상인 수에도 정하며 정수 부분은 상관없다((4)).
- **거의 모든 x**: [0, 1) 에서는 "λ-거의 모든 x"(𝓘 의 뜻), 연분수에서는 "**0 < x < 1 인 거의 모든 x**"(`digit-frequencies-of-continued-fractions`: ℝ 의 영집합 E 밖의 모든 실수가 무리수이고 조건을 만족한다)를 쓴다. 앞의 것과 ℝ 의 영집합은 `null-sets-for-a-set-algebra` (5)가, 뒤의 것과 γ-거의 모든 열은 `gauss-transformation` (2)가 잇는다.
- **밀도가 0 이다**(`zero-density-lemma`)는 ℕ 의 부분집합의 말이다. 확률 밀도, 덧셈 조합론의 부분집합의 밀도와 다르다. 일반 밀도는 정하지 않았다.
- **준가법**, **초가법**(`fekete-lemma`)은 실수열의 말이다. 초가법인 협조 게임, 엔트로피의 준가법성, 측도의 가산 준가법성과 다르다.
- **힌친 상수**는 K₀, **레비 상수**는 q_n^{1/n} 의 극한 exp(π²/(12 ln 2)) 이다(`levy-constant` (1)). 그 로그 π²/(12 ln 2) 를 레비 상수라 하는 문헌이 있으므로 수를 함께 적는다.
- **가우스 변환**은 1/x 의 소수 부분, **가우스 사상**(`gauss-map-and-integral-of-curvature`)은 곡면의 단위 법벡터가 정하는 것이다. 영어로는 둘 다 Gauss map 이라 불린다.
- **생성 분할**(`kolmogorov-sinai-entropy`)은 "모든 유한 분할 ζ 와 ε > 0 에 H(ζ \| ξ_{T,n}) < ε 인 n 이 있다"로 정한다. σ-대수를 생성한다는 말이 아니다. 둘의 관계는 (3)(ii)를 본다. 집합족이 생성한 σ-대수, 생성원과도 구별한다.
- **인자 사상**, **인자**(`factor-map-and-entropy`)는 확률의 말이고 연속이라고 가정하지 않는다. `topological-conjugacy` (4)의 연속인 전사와 다르다.
- **유한 가법 확률**은 8단원에서만 쓴다. 집합대수 위의 **확률**은 늘 (SP2)를 만족한다. "μ 를 보존한다"는 유한 가법 확률까지 넓힌 말이고, 확률이면 보측변환과 같다(`entropy-of-a-map-and-a-partition`).
- **눈금**, **칸**(`entropy-of-rotations-and-multiplication`)은 [0, 1) 의 유한 부분집합과 그것이 자른 구간이다. `multiplication-by-b-is-mixing` (1)의 "눈금 구간"은 [i/b^m, (i + 1)/b^m) 이다.
- **이름**(`entropy-of-a-map-and-a-partition`)은 name 의 번역으로 조각의 번호를 늘어놓은 열이다.
- **길이**: λ(A) 는 집합의 길이, 낱말의 길이는 글자의 개수, L(u) 는 구간 J_u 의 길이이다.

## 다른 강의와 겹치는 이름과 기호

- 강의 확률과정 입문(`stochastic-processes-intro.md`)은 무한 열의 공간을 가산 시각의 경로 공간 𝒞_{T,S} 로 넓힌다(`path-space-over-countable-times` (7)). 여기의 **정상**은 일관된 함수의 성질이고 그 강의의 정상분포와의 관계는 `stationary-distribution` (4)(ii)이다. 그 강의의 **평균 귀환 시각** m_i 는 상태의 것이고, 이동 sh_m 은 여기의 shift 와 첫 글자의 번호가 다르다.
- **동역학계 입문**(`dynamical-systems-intro.md`): 낱말, [w], shift, rot_α, e(t), 법 1로 등분포, f-불변을 그대로 쓴다. 그 강의는 낱말을 w 로 쓰고 여기서는 u, v 로 쓴다. b진 낱말(`normal-number`)의 글자는 0 부터이고 무한 열의 글자는 1 부터이다.
- **마르코프 연쇄**(`markov-chains.md`): 에르고딕 연쇄, 정칙 연쇄, w, P 를 그대로 쓴다. 성분은 P_{i,j}(그 강의는 p_{i,j}), 무한 열의 첫 글자의 번호는 1(그 강의의 시각은 0 부터)이다. 그 강의의 V_y 는 방문 횟수, 여기의 V_N 은 집합이다.
- **이산 확률**(`discrete-probability.md`): 분포 ρ 는 확률 질량 함수이다. 약한 큰 수의 법칙은 n 마다 다른 확률공간 위의 것이고, `strong-law-of-large-numbers` 는 무한 열의 집합대수 확률공간 하나 위의 것이다. `no-infinite-independent-family-on-discrete-space` 와 어긋나지 않는다(이산 확률공간이 아니다).
- **정보이론 입문**(`information-theory-intro.md`): H(p), nlog, h(t), PM(J) 를 그대로 쓴다. H(ξ \| η) 는 확률이 0 인 조각을 더하지 않는다. ent 는 이 강의의 것이다.
- **정수론 3**(`number-theory-3.md`): p_n, q_n, 완전몫 r_n, F_n 을 그대로 쓴다. 낱말 u 의 p_k(u), q_k(u) 는 0, u₁, …, u_n 의 것이다.
- **르베그 적분과 측도론**(`lebesgue-integration.md`): 영집합, 영 덮개열, 단순함수, 표현, 조각열의 이름이 나란하다. 접두사 "μ-", "𝒜-", "급수"를 떼지 않는다.
- **유한군의 표현론**(`representation-theory-of-finite-groups.md`): Av(T) 는 군 위의 평균이다. 여기의 Av 에는 늘 아래 첨자 n, N, ∞ 가 있다.
- **매트로이드의 𝓘_M, 이차 수체의 𝓘_d, 극한의 모양 𝓘**(범주론)와 구간들의 집합대수 𝓘 는 글자만 같다.
- **θ** 는 열의 값 θ(a) 이고 각이나 텐서곱의 동형 θ 가 아니다. **κ₁, κ₂** 는 조합론의 짝짓기이고 κ 는 고른 확률이다. **G** 는 그래프나 군이 아니라 가우스 변환이다.
- **프랙털 기하 입문**(`fractal-geometry-intro.md`): 낱말 u, v, [u], μ_ρ, p_ρ, 𝒞_S, 방문 비율을 그대로 쓴다. 그 강의의 ν_ρ, 𝒜_K, E_ρ(g)(`natural-probability-on-an-attractor`)는 S^ℕ 가 아니라 끌개 위의 것이다.
- **위상미분 입문**(`topological-derivative-intro.md`): 거기의 T_b(`disc-in-a-uniform-field`)는 벡터 b 에 대한 보정 함수이고 b배 사상이 아니다.
- **함수해석**(`functional-analysis.md`): `invariant-positive-functional` (3), (5)는 불변인 L ∈ 𝖬(Z) 가 있다는 것이고 `uniquely-ergodic-map` 의 불변 평균과 같은 조건이다. 콤팩트 거리공간이 가분이면 수열을 주지 않아도 되고, 교환하는 사상 여럿에도 통한다. 보렐 측도로는 적지 않는다.
- **측도론적 확률론**(`measure-theoretic-probability.md`): 여기의 집합대수 위의 확률은 선택함수가 있으면 σ-대수로 확장된다(`measure-extension-theorem` (2)). μ^\* 는 그 강의의 P₀^\* 와 같은 수이다. 기호 ⊗ 는 여기서 집합대수의 곱, 그 강의에서 곱 σ-대수이다. 일반 확률공간의 강법칙은 `etemadi-strong-law`, `exchangeable-strong-law` 이다.

## 증명되어 번호로 인용하는 것

에르고딕 이론 입문 1단원(집합대수 위의 확률)에서 증명되어 번호로 인용하는 것: `set-algebra-probability`의 (1)–(5) ((2) 유한 가법성과 단조성 (i)–(v), (3) (i) 덮기 (ii) 증가하는 열 (iii) 감소하는 열 (iv) 안에 든 서로소인 열, (4) **판정**: 유한 가법이고 교집합이 ∅ 인 감소열에서 0 으로 간다, (5) 측도공간과 작은 집합대수), `algebra-of-intervals-in-unit-interval`의 (1)–(3) ((1)(iii) 구간 조각 (iv) 한 점 집합은 없다, (2)(iii) λ(A) = 0 ⇔ A = ∅, (3) λ 는 확률), `simple-functions-on-a-set-algebra`의 (1)–(6) ((1)(ii) 두 함수로 만든 함수 (iii) χ_A, (2) 선형·단조·절댓값, (3)(ii) 코시–슈바르츠 (iv) 크기의 비교, (4) 마르코프, (5) 급수와 단조 수렴), `null-sets-for-a-set-algebra`의 (1)–(6) ((1) 꼬리와 작은 덮개의 족, (2) 부분집합과 유한 합집합, (3) 족이 주어진 가산 합집합, (4)(i) 𝒜 의 원소에서는 확률 0 과 같다 (iii) 보렐–칸텔리, (5) ℝ 의 영집합, (6) 적분의 비교), `integral-on-a-set-algebra`의 (1)–(7) ((2) 표현에 관계없음과 단조, (3) 연산, (4) 부분합으로 근사·마르코프, (5) ‖f‖₁ = 0, (6) 항별 적분(표현의 족이 주어진다), (7) 고른 극한), `set-algebra-probability-from-a-measure-space`의 (1)–(6) ((1)–(4) 두 뜻의 비교, (5) 이산 확률공간, (6) 유한집합), `probability-on-infinite-sequences`의 (1)–(4) ((1) 앞 n 자리로 정해지는 집합, (2)(ii) **일관된 함수는 확률을 하나 정한다**, (3) 거꾸로 모든 확률이 그렇다. (ii) 글자가 유한 개이면 유한 가법만으로 확률이다, (4) 앞 n 자리의 함수).

2단원(보측변환과 재귀)에서 증명되어 번호로 인용하는 것: `measure-preserving-map`의 (1)–(6) ((1) 합성·반복·역, (2) 간단한 집합으로 판정, (3) 단순함수, (4) 영집합의 역상과 궤도, (5) 적분가능한 함수, (6) 시간 평균), `measure-preserving-map-examples`의 (1)–(3) ((1) R_α, (2) T_b, (3) 유한집합: 고른 확률이면 보측변환 ⇔ 전단사), `stationary-measure-on-sequences`의 (1)–(4) ((1) shift 의 역상, (2) 보측변환 ⇔ 정상, (3) 베르누이, (4) 마르코프. (ii) 정상 ⇔ wP = w), `poincare-recurrence-theorem`의 (1)–(5) ((1)(ii) (N + 1)μ(A_{>N}) ≤ 1, (2) 1/μ(A) 이하인 시각, (3) 거의 모든 점이 돌아온다, (4) 끝없이 많이, (5) 집합열에 한꺼번에), `return-time-formula`의 (1)–(4) ((2) ∫ret_{A,N} dμ = μ(V_N), (4) ∫ret_A° dμ = v. 에르고딕을 가정하지 않는다).

3단원(평균 에르고딕 정리와 에르고딕성)에서 증명되어 번호로 인용하는 것: `averages-of-a-contraction`의 (1)–(5) ((1) 준내적의 계산, (2) 평균의 계산, (3) 노름의 극한은 하한, (4) **코시 열이다**, (5) 내적. 완비라고 가정하지 않는다), `von-neumann-ergodic-theorem`의 (1)–(4) ((1) U 와 U\* 의 고정벡터가 같다, (2) Av_n^U f → proj_M f, (3) M^⊥, (4) 수반), `ergodic-map`의 (1)–(5) ((1) 시간 평균은 코시 열, (2) 동치 (a)–(e), (3) 간단한 집합으로 판정, (4)(i) L¹ 수렴 (ii) f∘T = f 이면 상수 (iii) T⁻¹(A) = A 이면 확률 0 이나 1, (5) 확률이 0, 1 뿐인 경우), `ergodic-map-examples`의 (1)–(4) ((1) 유한집합, (2) 항등함수, (3) 유리수 회전, (4) 불변집합으로 보이지 않는 예), `invariant-sets-of-an-ergodic-map`의 (1)–(3) (σ-대수에서만. (3) 표준 정의와의 동치 (a)–(e)), `kac-lemma`의 (1)–(4) ((2) 거의 모든 점이 A 를 지난다, (3) 평균 귀환 시각 1/μ(A), (4) σ-대수에서의 역), `ergodicity-criterion-by-correlations`의 (1)–(3) ((1) 하극한이 cμ(A)μ(B) 이상이면 에르고딕, (2) 안에서 채우는 집합들, (3) 항마다).

4단원(버코프의 에르고딕 정리)에서 증명되어 번호로 인용하는 것: `maximal-ergodic-inequality`의 (1)–(4) ((2) λμ(E) ≤ ∫_E f dμ, (3) 커지는 단순함수열, (4) 그런 열의 열), `birkhoff-theorem-for-simple-functions`의 (1)–(5) ((1) 모든 점에서 Av_∞f∘T = Av_∞f, (3) 총합이 1 이하인 덮개열, (5) 하나뿐), `birkhoff-ergodic-theorem`의 (1)–(5) ((1) **거의 어디서나 수렴**, (2)(i)–(iv) 극한의 성질, (3) 하나뿐, (4) T⁻¹(A) = A 위의 적분, (5) 측도공간), `time-average-equals-space-average`의 (1)–(4) ((1) 동치 (a)–(e): **적분가능한 함수는 (c)**, (2) 단순함수 하나의 덮개, (3) 가산 개의 단순함수, (4) 상극한과의 비교), `birkhoff-theorem-examples`의 (1)–(4) ((1) 결국 되풀이되는 점, (2) 유리수 회전, (3) T_b, (4) 두 동전).

5단원(회전, b배 사상과 정규수)에서 증명되어 번호로 인용하는 것: `ergodicity-of-circle-rotation`의 (1)–(3) ((1) 고른 수렴, (3) α 가 무리수 ⇔ 에르고딕), `mixing-map`의 (1)–(6) ((1) 가까운 집합의 상관, (3) 섞임이면 (i) 에르고딕 (ii) T^m 도 섞임, (4) 판정 (i)–(iii), (5)(ii) 회전은 섞임이 아니다), `multiplication-by-b-is-mixing`의 (1)–(3) ((2) 오차, (3) b ≥ 2 ⇔ 섞임 ⇔ 에르고딕), `normal-number`의 (1)–(5) ((2) bⁿx 의 등분포, (3) 유리수는 아니다, (5) 단순 정규이지만 정규가 아닌 1/3), `borel-normal-number-theorem`의 (1)–(3) ((1) 밑 하나, (2) 모든 밑, (3) 구간마다 있다), `uniquely-ergodic-map`의 (1)–(4) ((2) 고르게 수렴하면 유일, (3) 조밀한 수열이 주어지면 있다 (ii) 유일하면 고르게 수렴), `uniquely-ergodic-examples`의 (1)–(3) ((1)(ii) rot_α 가 유일 에르고딕 ⇔ α 가 무리수).

6단원(시프트와 약한 섞임)에서 증명되어 번호로 인용하는 것: `bernoulli-shift-is-mixing`의 (1)–(3) ((2) 섞임, (3) 에르고딕이면 모든 낱말의 비율), `strong-law-of-large-numbers`의 (1)–(4) ((2) **큰 수의 강법칙**, (4) 기댓값이 ∞ 일 때), `markov-shift-ergodicity`의 (1)–(4) (w 의 성분이 모두 양수. (2) 에르고딕 ⇔ 에르고딕 연쇄, (3) 섞임 ⇔ 정칙 연쇄), `zero-density-lemma`의 (1)–(5) ((2) 동치 (a)–(d), (3) 극한 L, (4) 수렴하는 수열의 평균, (5) 번호가 0 부터), `weakly-mixing-map`의 (1)–(6) ((1) 한 쌍의 집합에서 동치, (2) 섞임 ⇒ 약한 섞임 ⇒ 에르고딕, (3)(i) T^m, (4) 판정), `product-of-set-algebra-probabilities`의 (1)–(4) ((1)(iii) 집합대수, (3) 곱확률은 하나뿐, (4) T × S), `weak-mixing-by-products`의 (1)(2) ((1) 동치 (a)–(d), (2) 곱과 두 인수), `rotation-is-not-weakly-mixing`의 (1)–(3) (모든 실수 α 에서 (3)).

7단원(가우스 변환과 연분수)에서 증명되어 번호로 인용하는 것: `gauss-measure-on-digit-sequences`의 (1)–(4) ((1)(iv) 길이 1/(q(q + q′)), (2) 두 확률, (3)(ii) γ 는 정상 (iii) λ_ℕ 은 아니다, (4)(ii) 두 확률의 비교), `gauss-transformation`의 (1)–(3) ((1) θ 는 전단사, G∘θ = θ∘shift, (2) 두 영집합, (3) G 는 보측변환), `gauss-transformation-is-ergodic`의 (1)–(4) ((1) L(uv) 와 L(u)L(v), (2)(3) 상수 (ln 2)/4 와 8 ln 2, (4) 에르고딕), `digit-frequencies-of-continued-fractions`의 (1)–(4) ((1) 모든 낱말의 빈도, (3) 한 숫자, (4) 모든 낱말이 끝없이 나온다), `khinchin-constant`의 (1)(2) ((1)(iii) 기하평균, (2) 산술평균은 끝없이 커진다), `product-formula-for-denominators`의 (1)–(3) (**거의 모든 열이 아니라 모든 열에서**), `logarithmic-integral-for-gauss-measure`의 (1)(2) ((2)(ii) 적분 π²/(12 ln 2)), `levy-constant`의 (1)–(3) ((1) (ln q_n)/n, (2) 수렴분수의 오차 −π²/(6 ln 2), (3) 구간의 길이).

8단원(엔트로피)에서 증명되어 번호로 인용하는 것: `fekete-lemma`의 (1)–(4) ((2) 극한은 하한, (3) 아래로 유계가 아니면 −∞, (4) 초가법), `entropy-of-a-partition`의 (1)–(7) ((2) 정보이론과의 관계, (4) 연쇄 법칙, (5) 조건 걸기와 준가법성, (6) 보존하는 함수, (7) 거의 같은 분할), `entropy-of-a-map-and-a-partition`의 (1)–(6) ((2)(ii) 극한이 있고 하한이다, (3) 조건부 엔트로피의 극한, (4)(i) ent(T, ξ) ≤ ent(T, η) + H(ξ \| η), (6) 반복), `kolmogorov-sinai-entropy`의 (1)–(4) ((2)(ii) **생성 분할이면 ent(T) = ent(T, ξ)**, (3) 생성 분할의 판정, (4)(i) ent(T^m) = m ent(T)), `entropy-of-shifts`의 (1)–(3) (글자가 유한 개. (2) H(ρ), (3) 마르코프), `entropy-of-rotations-and-multiplication`의 (1)–(3) ((2)(iii) ent(R_α) = 0, (3)(iii) ent(T_b) = ln b), `factor-map-and-entropy`의 (1)–(5) ((1) 외측도와 넓힌 집합대수, (2) 넓혀도 엔트로피는 같다, (3) 인자의 엔트로피는 크지 않다, (4) 숫자 사상, (5) 구별하기).

## 다루지 않은 것과 조심할 것

- 르베그 측도 위의 σ-대수 판, σ-대수에 대한 조건부 기댓값과 에르고딕 분해, 불변인 보렐 측도의 존재, 약한 섞임의 고유함수 판정, 약한 섞임이지만 섞임이 아닌 변환의 예, 가우스 변환의 섞임, 가산 분할과 가우스 변환의 엔트로피, 섀넌–맥밀런–브라이먼 정리, 오른스타인의 정리(엔트로피가 같은 베르누이 시프트는 동형), 위상 엔트로피, 양쪽으로 무한한 시프트는 없다.
- 정해진 수(π, e, √2)가 정규수인지, 그 연분수 숫자의 빈도가 어떤지에 대해 정리로 말하지 않는다.
- `invariant-sets-of-an-ergodic-map` 과 `kac-lemma` (4), `time-average-equals-space-average` (4)는 σ-대수일 때만이다. 𝓘, 𝒞_S(S ≠ {1}), 𝒜_X 는 σ-대수가 아니므로 이것들에 쓰지 않는다.
- 적분가능한 f 에서 {f > c} 가 𝒜 에 든다고 하지 않는다. 단순함수에서만 든다.
- `entropy-of-shifts` 는 글자가 유한 개일 때만이다. γ 의 시프트(S = ℕ)에 쓰지 않는다.

## 책마다 다른 것

- **에르고딕의 정의**: Kocsard, Shi, Landsman(Definition C.1), Ryzhikov 는 불변집합의 확률이 0 이나 1 이라는 것으로 정의한다. 이 강의는 상관의 평균이다.
- **가역**: Ryzhikov 는 가역인 변환만 다루어 T^i A 로 쓴다. 여기서는 T^{-k}(A) 이다.
- **약한 섞임**: Ryzhikov 는 "어떤 n_i → ∞ 에서 모든 A, B 의 상관이 수렴한다"로, Landsman 은 (C.10)에서 차의 절댓값의 평균으로 정의한다. 이 강의는 뒤의 것이다.
- **분할**: Shi 는 분할을 집합족으로 보고 ξ ∨ η 를 쓴다. 여기서는 함수의 쌍 (ξ, η) 이다.
- **레비 상수**: Hazard 는 lim (1/n) log q_n 을 레비 상수라 한다((1.1)). 이 강의의 레비 상수의 로그이다. 그 부록의 (A.7), (A.10), (A.11)은 (1.2)와 부호가 맞지 않으므로 (1.2)의 값을 쓴다.
- **가우스 변환**: Sun 은 N/x 의 소수 부분 T_N 을 다룬다. N = 1 이 여기의 것이다. Sun 의 정의역은 0 을 포함한 [0, 1) 이다.
- **빈도의 로그**: Jin 은 밑이 2 인 로그로, 이 강의는 ln 을 ln 2 로 나누어 적는다.
- **유한 가법**: Neri 는 유한 가법 확률에서 다룬다. 이 강의의 1–7단원은 (SP2)를 가정한다.

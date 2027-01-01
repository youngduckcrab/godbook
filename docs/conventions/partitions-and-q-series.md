# 정수 분할과 q-급수 (`partitions-and-q-series`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 이 사이트에 없는 도구는 `missing-tools.md`.

## 강의 전체에서 지킨 것

- 8단원 57개 항목. 분야는 combinatorics 42개, number-theory 8개(`generalized-pentagonal-numbers`, `power-series-congruences-modulo-a-prime`, `ramanujan-congruence-modulo-5`·`-7`·`-11`, `two-squares-lambert-identity`, `jacobi-two-square-theorem`, `products-for-discriminant-and-theta`), ring-theory 5개(1단원의 앞 다섯), linear-algebra 1개(`number-of-subspaces-over-finite-field`), complex-analysis 1개(`values-of-formal-infinite-products`)이다. **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택·의존 선택 포함)를 쓰지 않았다.**
- **q 는 부정원이다.** 등식은 R[[q]](R 은 단위원을 갖는 가환환, 1 ≠ 0)의 등식이고 수렴을 묻지 않는다. 부정원에 수를 넣는 것은 7단원의 `values-of-formal-infinite-products` 부터이고, 그때 수는 q 가 아니라 x, 𝗋, exp(−t) 로 쓴다. 정수론과 모듈러 형식 입문의 q = exp(2πiz), 유한체의 원소의 개수 q 와 섞지 않는다(이 강의에서 유한체의 원소의 개수는 |F| 로 쓴다).
- **형식적 멱급수환은 본문에서 `$R[[{q}]]$` 로 적는다.** `$R[[q]]$` 로 적으면 이중 대괄호가 위키링크로 읽힌다. 머리말의 메모와 summary 에는 이중 대괄호를 쓰지 않는다(이 문서처럼 docs 에서는 상관없다).
- **무한 합과 무한곱은 형식적으로만 쓴다**: 합은 합산 가능한 족, 곱은 "(인수 − 1) 이 합산 가능한 족"일 때만. 부분합·부분곱이 계수별로 수렴하기만 하는 것에는 Σ_{i∈I}, ∏_{i∈I} 를 쓰지 않고 극한으로 적는다.
- **z 는 부정원이 아니라 R 의 원소**이고 삼중곱과 랭크의 생성함수에서는 가역원이다. 로랑 급수환, 두 변수 멱급수환, 형식적 미분을 두지 않는다. q ∈ R[[q]] 는 가역이 아니므로 "z 에 q 를 넣는다"는 유한한 꼴에서 먼저 하거나(`finite-jacobi-triple-product` (1), `jacobi-triple-product` (3)·(4)), 두 원소 꼴(`q-binomial-series` (1))로 한다. z = 1 에서 미분하는 대신 이중수의 환을 쓴다(`jacobi-cube-identity`).
- **출처가 |q| < 1 인 수렴하는 급수로 적은 것**(Gasper 등)을 형식적 등식으로 옮겼다. 항목을 인용할 때 수렴 조건을 덧붙이지 않는다. 함수의 등식이 필요하면 `values-of-formal-infinite-products` 로 옮긴다.
- **하디–라마누잔 점근식은 출처의 말로만 적는다**(`logarithmic-growth-of-partition-numbers` 의 역사). 이 강의가 증명한 것은 pt(n) ≤ exp(π√(2n/3)) 와 (ln pt(n))/√n → π√(2/3) 까지이다. 다이슨의 추측(법 5, 7)과 크랭크도 `rank-of-a-partition` 에서 출처의 말로만 나오고, 크랭크는 이름만 있고 정의가 없다.
- "초등적으로는 증명할 수 없다", "전단사가 알려져 있지 않다" 같은 말을 쓰지 않는다. ∼, 큰 O 도 쓰지 않는다.
- 싣지 않은 것: 하디–라마누잔 점근식의 증명과 라데마허의 급수, 크랭크, 법 5·7 에서 랭크가 고르게 나뉜다는 것, Σpt(5n + 4)qⁿ 을 곱으로 쓰는 라마누잔의 등식과 5·7·11 의 거듭제곱을 법으로 한 합동식, 모의 세타 함수, 슈어의 분할 정리, 높이까지 제한한 상자 안의 평면 분할의 공식과 대칭 평면 분할, 베일리 쌍, 양쪽으로 무한한 q-급수의 합 공식(₁ψ₁), 데데킨트 에타 함수.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 형식적 멱급수환 | $R[[{q}]]$, $\operatorname{coef}_n(f)$ | 조합론과 그래프 이론 `formal-power-series` 의 R[[X]] 에서 부정원을 q 로 쓴 것. 다항식환 ℤ[q] 도 같다 |
| 계수가 N차까지 같다 | (말로 쓴다) | `coefficientwise-limit`. 0 ≤ n ≤ N 에서 coef_n(f) = coef_n(g) |
| 계수별 극한 | $\lim_{k \to \infty} f_k$ | 같은 항목. 형식적 멱급수의 열에서 각 계수가 어느 번호부터 일정할 때의 극한. **실수열·복소수열의 극한과 다른 정의**이고 있을 때만 쓴다. 값의 수렴과의 관계를 말하지 않는다 |
| 옮긴 멱급수 | $f^{\varphi}$ | 같은 항목 (8). 계수를 φ 로 옮긴 것. φ 는 덧셈군의 준동형이면 되고 환 준동형이면 곱도 지킨다. 다항식이면 `evaluation-homomorphism` 의 f^φ 와 같다. 거듭제곱 f^k 와 섞이지 않게 φ, ρ, π 같은 함수의 이름에만 쓴다 |
| 합산 가능한 족의 합 | $\sum_{i \in I} f_i$, $\sum_{i \geq m} f_i$ | `summable-family-of-power-series`. I 는 아무 집합이고 차례가 없다: n 마다 coef_n(f_i) ≠ 0 인 i 가 유한 개. 급수의 합 Σ_{n=1}^∞(`sum-of-a-series`), 절대합가능한 함수의 합과 **다른 정의**이다. 조합론의 이름 Σ_{n≥0}a_nqⁿ 과는 (2)(iii)에서 맞는다. 푸리에 급수의 양쪽 유한 합 Σ_{−N}^{N}, ℤ 위의 합 Σ_{n∈ℤ} 는 (6)이 잇는다 |
| 형식적 무한곱 | $\prod_{i \in I} a_i$, $\prod_{i \geq m} a_i$ | `formal-infinite-product`. (a_i − 1) 이 합산 가능한 족일 때 **곱할 수 있다**고 한다. 복소해석 3 의 ∏_{n=1}^∞ c_n(`infinite-product`, 복소수의 절대수렴하는 곱)과 **두 뜻**이고, 아래에 i ≥ m 이나 i ∈ I 를 적으면 형식적, 위에 ∞ 를 적으면 해석학의 것이다. 둘을 잇는 것은 `values-of-formal-infinite-products` (3). 인수 하나가 0 이면 곱은 0((1)). 출처 Grinberg 의 multipliable 보다 좁은 조건이다. "계수가 N차까지 통한다"는 그 항목의 말 |
| 대입 | $f(cq^k)$, $f(q^k)$, $f(-q)$ | `rescaling-substitution-of-power-series`. c ∈ R, **k ≥ 1**. 일반 멱급수의 합성은 두지 않는다 |
| 번호를 곱하는 연산자 | $\operatorname{idx}(f)$ | `index-operator-on-power-series`. Σ n·coef_n(f)qⁿ. 이름은 이 사이트가 붙였다. 문헌의 qf′, q(d/dq)f 이고 다항식이면 qf′ 와 같다((6)). 부분군의 지표나 매듭 강의의 번호와 상관없다 |
| q-포흐하머 기호 | $(x; Q)_n$, $(a; q^m)_\infty$ | `q-shifted-factorial`. (x; Q)_n = ∏_{i=0}^{n−1}(1 − xQ^i) 는 아무 가환환의 원소 x, Q 에서, (a; q^m)_∞ 는 a ∈ R[[q]], m ≥ 1 에서. **0번 인수 1 − x 부터**이고 (x; Q)_0 = 1. 짧은 꼴 (q)_n, (a)_n, "오일러 함수", 데데킨트 η 를 쓰지 않는다. (a, b; q)_∞ 처럼 줄여 쓰지 않는다 |
| 분할의 개수 | $\operatorname{pt}(n)$ | `partition-generating-function`. 문헌의 p(n). n < 0 이면 0, pt(0) = 1. p 는 소수·확률의 글자라 쓰지 않는다 |
| 길이가 k 인 분할의 개수 | $\operatorname{pt}_k(n)$ | `partitions-with-bounded-length`. 길이가 **정확히** k. k 이하인 것에는 기호가 없다 |
| 항이 서로 다른 분할 전체 | $\mathscr{D}$ | `partition-generating-function` (4), `franklin-involution`. 범주론 입문에서 같은 글꼴(\mathscr)은 범주의 이름이고, 다른 강의의 \mathcal{D} 와는 글꼴이 다르다 |
| d진 자릿수 | $c_i(m)$ | `glaisher-bijection`. m = Σ c_i(m)dⁱ, 0 ≤ c_i(m) < d. d 는 기호에 없다. 중심극한정리의 역전표 c_k(σ), 해석적 정수론의 c_p(x) 와 다르다 |
| 더피 정사각형의 한 변 | $\operatorname{dur}(\lambda)$ | `durfee-square-identity`. dur(∅) = 0 |
| 상자에 드는 분할 | $\operatorname{Part}(a, b)$ | `q-binomial-coefficient`. 길이 ≤ a, 가장 큰 항 ≤ b. a 나 b 가 음수이면 ∅ |
| q-이항계수 | $\genfrac{[}{]}{0pt}{}{n}{k}$ | 같은 항목. **ℤ[q] 의 다항식**이고 상자에 드는 분할의 생성함수로 정의한다(몫의 꼴은 `q-binomial-product-formula` (3)). k < 0 이나 k > n 이면 0. 이항계수 C(n, k), 일반화한 이항계수 \binom{α}{k} 와 괄호가 다르다. q-정수 [n]_q 와 q-계승을 두지 않는다. 반사군과 콕세터 군의 g_k = 1 + q + ⋯ + q^{k−1} 은 `q-binomials-and-inversions` (4)의 g_i 와 같은 식이다 |
| q-이항계수의 값 | $\genfrac{[}{]}{0pt}{}{n}{k}_{Q}$ | 같은 항목. 가환환 S 의 원소 Q 를 넣은 값. **아래첨자는 늘 넣은 원소이고 다항식 자신에는 아래첨자를 붙이지 않는다.** Q = 1 이면 C(n, k)·1_S, 유한체에서는 Q = \|F\| |
| 단어의 역전의 수 | $\operatorname{inv}(w)$ | `q-binomials-and-inversions`. 글자 1, 2 의 단어의 역전. 순열의 inv(σ)(중심극한정리 `inversion-code-of-permutation`)와 잇는 것은 (4). 미분형식 강의의 두 집합 사이의 inv(I, J) 와 다르다 |
| 부분공간 전체의 개수 | $G_n$ | `gauss-alternating-q-binomial-sum` (3). 원소가 \|F\| 개인 체 위의 n차원 공간의 부분공간의 개수. 같은 항목의 H_n(t) 는 q-이항계수로 만든 다항식이고 조화수, 호몰로지 군과 다르다 |
| 오각수 | $\omega(j)$ | `generalized-pentagonal-numbers`. ω(j) = j(3j − 1)/2, **j 는 모든 정수**. 오각수라 하면 0 과 음수 j 의 값까지 품는다. 1 의 n제곱근 ω_n, 표본점 ω, 미분형식 ω 와 다르다 |
| 이중수의 환 | $\Lambda$, $\varepsilon$ | `jacobi-cube-identity`. Λ = R[X]/(X²), ε² = 0. 폰 망골트 함수 Λ(n), 콤팩트 작용소의 고윳값 등 다른 Λ 와 상관없고 이 항목 밖에서 쓰지 않는다. **그 항목의 π : Λ → R 은 함수이다** |
| 멱급수의 합동 | $f \equiv g \pmod m$ | `power-series-congruences-modulo-a-prime`. ℤ[[q]] 의 원소의 **계수마다의** 합동. 정수의 합동, 다항식이나 아이디얼을 법으로 한 합동과 구별한다 |
| 나머지 r 부분 | $f_{\langle r \rangle}$ | 같은 항목. n ≡ r (mod m) 인 차수만 남긴 멱급수. **법 m 은 기호에 없으므로** 쓸 때마다 밝힌다 |
| 분할의 랭크 | $\operatorname{Rk}(\lambda)$ | `rank-of-a-partition`. λ₁ − ℓ(λ), 음수도 된다. **자유군의 랭크와 행렬의 계수(rank)와 다르다.** 늘 "분할의 랭크"라 한다 |
| 두 제곱수로 쓰는 방법의 수 | $r_2(n)$ | `jacobi-two-square-theorem`. 모듈러 형식 입문의 r_s(n)(`theta-function-on-upper-half-plane`)에서 s = 2. 순서와 부호를 구별해 센다 |
| 나머지가 정해진 약수의 개수 | $d_1(n)$, $d_3(n)$ | 같은 항목. 4 로 나눈 나머지가 1, 3 인 양의 약수의 개수. 약수의 개수 d(n)(`divisor-functions`), 교란순열의 수 d_n, 부호의 거리와 다르다 |
| 절댓값의 급수 | $M_r(f)$ | `values-of-formal-infinite-products`. Σ\|coef_n(f)\|rⁿ ∈ [0, ∞]. 모듈러 형식의 공간 𝐌_k 와 다르다 |
| 형식적 멱급수의 값 | $\operatorname{val}_x(f)$ | 같은 항목. M_{\|x\|}(f) < ∞ 일 때만 쓰는 복소수. 다항식의 값 f(x) 나 p의 지수(valuation)가 아니다 |
| r | $\mathsf{r} = \exp(\pi i z)$ | `products-for-discriminant-and-theta`. 모듈러 형식 입문 8단원의 𝗋 와 같다. **그 강의의 q = exp(2πiz) 는 여기서 𝗋² 로 쓴다**(q 는 부정원) |
| 분할의 생성함수의 로그 | $L(t)$ | `growth-of-partition-generating-function`. t > 0 에서 ln Σpt(m)exp(−tm). **디리클레 L-함수, L(1, χ) 와 다르다** |
| 분할의 개수의 지수 | $c = \pi\sqrt{2/3}$ | `logarithmic-growth-of-partition-numbers`. 그 항목 안의 이름 |
| 평면 분할 | $\pi$, $D_\pi$, $\lvert \pi \rvert$, $\pi^{(k)}$ | `plane-partition`. π : ℕ × ℕ → ℤ_{≥0} 는 **함수이고 원주율이 아니다.** D_π 는 받침(값이 1 이상인 칸), π^{(k)} 는 k번째 층(값이 k 이상인 칸의 분할). 첨자는 1 부터 |
| 평면 분할의 개수 | $\operatorname{pp}(n)$ | 같은 항목. pp(0) = 1. 문헌의 pl(n), PL(n) |
| 정수표, 역평면분할 | $\operatorname{Arr}(\lambda)$, $\operatorname{RPP}(\lambda)$ | 같은 항목. Arr(λ) 는 [λ] → ℤ_{≥0} 인 함수 전체, RPP(λ) 는 행과 열을 따라 **커지거나 같은** 것 전체(0 을 허락). 대칭군의 표현론의 준표준 타블로는 열에서 진짜로 커지고 1 이상이다 |
| 대각선의 합, 토글 | $\operatorname{ds}_t(T)$, $\operatorname{Tog}_c(S, x)$ | `toggle-on-diagonals`. t 는 열 번호 − 행 번호 |
| 표와 역평면분할의 전단사 | $\Psi_\lambda$ | `local-transformation-bijection`. Arr(λ) → RPP(λ). 다른 강의의 Ψ(자유군의 사상 등)와 상관없다 |
| 테두리 칸, 직사각형의 합 | $\operatorname{Rim}(\lambda)$, $\operatorname{rs}_{a,b}(T)$ | `diagonal-sums-and-rectangle-sums`. Rim(λ) 는 (i + 1, j + 1) ∉ [λ] 인 칸 전체. **대칭군의 표현론의 테두리 띠 R_λ(i, j)**(`rim-hooks`)는 그 한 토막이다 |
| 약수의 제곱의 합 | $\sigma_2(n)$ | 모듈러 형식 입문 `divisor-power-sums` 의 σ_r. σ₁ 은 해석적 정수론 입문 `divisor-functions` |

**항목 안에서만 쓰는 이름**(다른 항목에서 인용하지 않는다):

- 2단원: s(n), e(λ)(`self-conjugate-partition-counts`), pt_A, σ_A(`partition-numbers-and-divisor-sums`).
- 3단원: W(a, b), h_r, s(J)(`q-binomials-and-inversions`), I_K(`q-vandermonde-identity`), H_n(t)(`gauss-alternating-q-binomial-sum`).
- 4단원: a(λ), b(λ), 예외, 𝒟°, Φ, η_j(`franklin-involution` — 데데킨트 에타 함수나 표준정규 누적함수가 아니다), ι(r), π, δ(`jacobi-cube-identity`).
- 5단원: Σ_r(`power-series-congruences-modulo-a-prime` (4)(ii)의 첨자의 집합).
- 7단원: D(`products-for-discriminant-and-theta` 의 q(q; q)_∞^{24}).
- 8단원: c_r, λ^{≤r}(`local-transformation-bijection`), w_λ(`reverse-plane-partitions-and-hook-lengths`), pp_S, pp_B(`macmahon-formula`).

## 용어

- **분할**은 이 강의에서 수의 분할(`integer-partition`)이다. 구간의 분할, 집합의 분할, 조각으로 나누기와 섞이는 자리에서는 "수의 분할"이라 적는다. **평면 분할**은 수의 분할이 아니라 두 방향으로 줄어드는 함수이다.
- **q-이항정리**(`q-binomial-theorem`)는 유한 곱을 q-이항계수로 전개하는 것이고, **q-이항급수의 합 공식**(`q-binomial-series`)은 무한 급수 Σ(a; q)_m/(q; q)_m·z^m q^m 을 곱으로 쓰는 것이다(부정원과 섞이지 않게 z 대신 zq 꼴로 진술한다. 문헌의 z 는 여기의 zq). 문헌은 뒤의 것도 q-binomial theorem 이라 부르므로 이름을 바꾸어 쓰지 않는다. 확률·해석의 "이항급수"(`binomial-series`)와도 다르다.
- **맥마흔의 공식**(`macmahon-formula`)은 평면 분할의 생성함수이고, **맥마흔의 등식**은 유한한 삼중곱(`finite-jacobi-triple-product`)의 별칭이다.
- **하이네의 변환 공식**(`heine-transformation`), **치글러의 보조정리**(`cigler-lemma-on-q-binomial-sums`).
- 오일러의 이름이 붙은 셋: **오일러의 분할 정리**(`odd-and-distinct-parts`), **오일러의 오각수 정리**(`euler-pentagonal-number-theorem`), **오일러의 두 q-급수**(`euler-q-exponential-identities`).
- 야코비의 이름이 붙은 것: **야코비 삼중곱**, **야코비의 세제곱 등식**, **야코비의 두 제곱수 정리**. 정수론 2 의 야코비 기호, 모듈러 형식 입문의 야코비의 네 제곱수 정리와 구별한다. 두 제곱수의 합**인지**의 판정은 환론 2 `sum-of-two-squares-theorem` 이다.
- 가우스의 이름이 붙은 것: **가우스의 교대합**(`gauss-alternating-q-binomial-sum`)과 **가우스의 제곱수와 삼각수 등식**(`gauss-square-and-triangular-identities`). 정수론 2 의 가우스 합 𝔤_a 가 아니다.
- **라마누잔 합동식**은 pt(5n + 4), pt(7n + 5), pt(11n + 6) 의 셋이다. 모듈러 형식 입문의 𝛕 의 법 691 의 합동식과 다르다.
- **역평면분할**은 "평면 분할의 역"이 아니라 행과 열을 따라 커지는 정수표의 이름이다. **토글**과 Ψ_λ 에 RSK 라는 이름을 붙이지 않는다. 로빈슨–셴스테드 대응(대칭군의 표현론)과의 관계는 진술하지 않는다.
- 형식적 급수 Σ_{n∈ℤ} q^{n²} 에는 이름과 기호를 두지 않고 식으로 쓴다. 𝚯 는 상반평면의 함수에만 쓴다.
- **받침**은 평면 분할 π 의 D_π 이다. 치환의 받침, 함수의 받침과 말이 같다.
- 가역행렬의 개수는 `number-of-subspaces-over-finite-field` (3)과 군론 3 의 `order-of-general-linear-group-over-a-finite-field` (2)에 모두 있다. 부분공간을 셀 때는 앞의 것을, GLₙ 의 위수로는 뒤의 것을 인용한다. 일차독립인 열의 개수도 두 항목의 (1)에 있다.
- 볼록다포체와 격자점 세기(`convex-polytopes-and-lattice-points.md`)와 겹치는 것: p_{a,b}(n)(`popoviciu-formula`)은 ax + by = n 의 0 이상인 정수해의 개수이다. pt(n) 과 다르다.
- 특수함수 입문(`special-functions-intro.md`)과 겹치는 것: **맥마흔 전개**는 베셀 함수의 영점의 식(`asymptotics-of-bessel-zeros`)의 별칭이고 맥마흔의 공식과 관계없다. 올림 계승 a^{\overline{n}}(`rising-factorial`)은 q-올림 계승이 아니다.

## 증명되어 번호로 인용하는 것

정수 분할과 q-급수 1단원(형식적 무한합과 무한곱)에서 증명되어 번호로 인용하는 것: `coefficientwise-limit`의 (1)–(8) (**계수가 N차까지 같다**·**계수별 극한**·**옮긴 멱급수**. (1) 유일성과 존재의 판정 (2) 0차부터 N차까지 한꺼번에 고른 번호 (3)(i)(ii) 열을 바꾸기 (4) 합과 곱 (5) 역원 (6) 0 으로 가는 열 (7) 다항식의 극한 (8)(i)–(iii) 계수 옮기기), `summable-family-of-power-series`의 (1)–(8) (**합산 가능한 족**과 그 합. (1) 유한집합에서 계산하기 (2) 판정 — (ii) 무게로 나눈 합 (iii) Σa_nqⁿ 이라는 이름과의 일치 (3)(i)(ii) 첨자 바꾸기와 부분족 (4) **묶기**와 이중합 (5)(i)–(iii) 합과 곱 (6) 부분합의 극한, ℤ 위의 합 (7) 항별 극한 (8) 계수 옮기기), `formal-infinite-product`의 (1)–(8) (**곱할 수 있는 족**·**형식적 무한곱**. (1) 유한 곱과의 일치, 0 인 인수 (2) 부분곱의 극한 (3)(i)(ii) 첨자 바꾸기와 부분족 (4) 묶기 (5) 항별 곱 (6) 역원 (7)(i)(ii) **전개** (8) 계수 옮기기), `rescaling-substitution-of-power-series`의 (1)–(6) (f(cq^k). (1) 환 준동형 (2)(i)–(iv) 극한·합·곱·역원 (3) 단사 (4) 거듭 넣기 (5) 다항식 (6) 계수 옮기기), `index-operator-on-power-series`의 (1)–(7) (idx. (1) 곱의 규칙 등 (2) 극한과 합 (3) 역원 (4) **무한곱의 로그 도함수** (5) 상수 (6) 다항식의 qf′ (7) 대입과 계수 옮기기), `q-shifted-factorial`의 (1)–(7) ((x; Q)_n, (a; q^m)_∞. (1) 이어 붙이기 (2) 극한 (3) 가역인지 (4) 나머지로 묶기 (5) 제곱, **(−q; q)_∞(q; q²)_∞ = 1** (6) q 바꾸기 (7) 환 준동형), `partition-generating-function`의 (1)–(6) (pt(n), 𝒟. (1) 항마다 무게를 단 분할의 합 (2) **Σpt(n)qⁿ = 1/(q; q)_∞** (3)(i)–(iii) 항을 고르는 집합 (4) 길이까지 세기 (5) 같은 항이 d개 미만 (6) pt(0), …, pt(10)).

정수 분할과 q-급수 2단원(분할의 전단사)에서 증명되어 번호로 인용하는 것: `odd-and-distinct-parts`의 (1)–(3) ((1) **오일러의 분할 정리** (2) 생성함수 (3) 작은 값), `glaisher-bijection`의 (1)–(5) ((1) k = jdⁱ 꼴 (2) d진 자릿수 (3) **전단사** (4) 개수와 생성함수 (5) d = 2), `partitions-with-bounded-length`의 (1)–(5) (pt_k(n). (1) **길이 ≤ k 는 1/(q; q)_k** (2) 길이 = k, 가장 큰 항 = k (3) 이웃한 항의 차와 가장 작은 항의 하한 (4)(i)–(iii) 지수 k(k + 1)/2, k², k² + k (5) 점화식), `durfee-square-identity`의 (1)–(4) (dur(λ). (1) 들어가는 가장 큰 정사각형 (2)(i)–(iii) 세 조각으로 나누는 전단사 (3) 한 변을 정한 분할 (4) **더피 정사각형 항등식**), `self-conjugate-partition-counts`의 (1)–(6) ((1) **서로 다른 홀수 항**, (−q; q²)_∞ (2) 급수 꼴 (3) 부호를 붙인 개수 (4) 홀짝 (5) n ≥ 2 에서 대칭군의 표현론 `split-classes-and-self-conjugate-partitions` (5)의 p₀, p₁, s 와의 관계 (6) 작은 값), `partition-numbers-and-divisor-sums`의 (1)–(4) ((1) 같은 항이 j개 이상인 분할 (2) 항을 고르는 집합이 있는 점화식 (3) **n·pt(n) = Σσ₁(k)pt(n − k)** (4) idx 로 쓴 꼴), `elementary-bounds-for-partition-numbers`의 (1)–(6) ((1) 단조 (2) pt(n) ≤ pt(n − 1) + pt(n − 2) (3) 피보나치 수 이하 (4) 2^{m−1} 이상 (5) 제곱근 크기의 지수, **n ≠ 1** (6) k!·pt_k(n) ≥ C(n − 1, k − 1)).

정수 분할과 q-급수 3단원(q-이항계수)에서 증명되어 번호로 인용하는 것: `q-binomial-coefficient`의 (1)–(6) (Part(a, b), **q-이항계수**와 값. (1)(i)–(iv) 계수와 값, 환 준동형 (2) 끝의 값 (3) 대칭 (4) 차수 k(n − k) 와 계수의 앞뒤 대칭 (5) n = 4, k = 2 (6)(i)–(iii) 작은 차수의 계수는 분할의 개수), `q-pascal-identities`의 (1)–(4) ((1)(i)(ii) **두 점화식** (2) 점화식이 값을 정한다 (3) q = 1 이면 C(n, k) (4) 작은 값), `q-binomial-product-formula`의 (1)–(4) ((1)(i)(ii) **곱의 등식** (2)(i)–(iii) 이웃한 q-이항계수 (3)(i)(ii) **몫의 꼴** (4) 1 − Q 의 거듭제곱 떼기), `q-binomials-and-inversions`의 (1)–(4) ((1)(i)(ii) 격자 경로와 분할 (2) **단어의 역전의 수** (3) 부분집합의 원소의 합 (4) 순열의 역전의 수), `number-of-subspaces-over-finite-field`의 (1)–(4) ((1) 일차독립인 열 (2) **부분공간의 개수는 q-이항계수의 \|F\| 에서의 값** (3) 가역행렬의 개수 (4) 차원이 k 와 n − k 인 것의 개수), `q-binomial-theorem`의 (1)–(4) ((1) 동차 꼴 (2) y = 1 (3) 교대합 (4)(i)–(iii) 역원의 전개), `q-vandermonde-identity`의 (1)–(4) ((1)(2) 두 꼴 (3) 차가 일정한 두 번호 (4) **제곱의 합**), `gauss-alternating-q-binomial-sum`의 (1)–(4) ((1) 점화식 (2) **가우스의 교대합** (3) 부분공간 전체의 개수 G_n (4) Q² 에서의 값), `limits-of-q-binomial-coefficients`의 (1)–(4) ((1)(i)(ii) 계수가 같은 차수의 범위 (2)(i)(ii) **극한 1/(q; q)_k 와 1/(q; q)_∞** (3) 가운데에서 일정한 거리 (4) 밑이 q^d 인 꼴).

정수 분할과 q-급수 4단원(오각수 정리와 야코비 삼중곱)에서 증명되어 번호로 인용하는 것: `generalized-pentagonal-numbers`의 (1)–(5) (ω(j), **오각수**. (1) 간단한 식 (2) 이어지는 정수의 합 (3) 크기순 (4) 서로 다르다 (5) 판정 — 24m + 1 이 제곱수), `franklin-involution`의 (1)–(3) ((1) **대합** (2) 예외의 목록 (3) 길이가 짝수인 것과 홀수인 것의 개수의 차), `euler-pentagonal-number-theorem`의 (1)–(3) ((1) **(q; q)_∞ = Σ(−1)^j q^{ω(j)}** (2) 계수 (3) 밑이 q^k 인 꼴), `pentagonal-recurrences`의 (1)·(2) ((1) **pt(n) 의 점화식** (2) σ₁(n) 의 점화식, n ≥ 1), `finite-jacobi-triple-product`의 (1)–(3) ((1) 두 원소의 꼴 (2) 가역원의 꼴 (3) l = m), `jacobi-triple-product`의 (1)–(4) (z 는 **R 의 가역원**. (1) **삼중곱** (2) 부호를 바꾼 꼴 (3) 밑이 q^k 이고 −k ≤ l ≤ 0 (4) 곱이 q^k 인 두 원소), `gauss-square-and-triangular-identities`의 (1)–(4) ((1) Σ(−1)ⁿq^{n²} (2) Σq^{n²} (3) 삼각수 (4) (1)과 (2)는 −q 를 넣어 옮겨 간다), `jacobi-cube-identity`의 (1)–(3) (Λ. (1)(i)–(v) 이중수의 셈 (2) **(q; q)_∞³ = Σ_{n≥0}(−1)ⁿ(2n + 1)q^{n(n+1)/2}** (3) 정수 전체에 걸친 꼴).

정수 분할과 q-급수 5단원(라마누잔 합동식)에서 증명되어 번호로 인용하는 것: `power-series-congruences-modulo-a-prime`의 (1)–(6) (**멱급수의 합동**·**나머지 r 부분**. (1) ℤ_m[[q]] 로 줄여서 비교하기 (2)(i)–(iii) 합동과 계산 (3) **f^ℓ ≡ f(q^ℓ) (mod ℓ)** (4)(i)–(iii) 나머지로 가르기 — 아무 가환환 R (5) h^ℓ 을 곱해도 바뀌지 않는 성질 (6) pt(n) 의 합동을 (q; q)_∞^{ℓk−1} 로 옮기기), `ramanujan-congruence-modulo-5`의 (1)·(2) ((1) **5 ∣ pt(5n + 4)** (2) (q; q)_∞^{5k−1} 의 계수), `ramanujan-congruence-modulo-7`의 (1)·(2) ((1) **7 ∣ pt(7n + 5)** (2) (q; q)_∞^{7k−1} 의 계수), `ramanujan-congruence-modulo-11`의 (1)·(2) ((1) **11 ∣ pt(11n + 6)** (2) (q; q)_∞^{11k−1} 의 계수), `rank-of-a-partition`의 (1)–(4) (**분할의 랭크** Rk(λ). (1) 켤레 분할이면 부호가 바뀐다 (2) 생성함수 (3) 고르게 나뉘는 작은 예 (4) 법 11 에서는 고르지 않다).

정수 분할과 q-급수 6단원(q-급수와 로저스–라마누잔 항등식)에서 증명되어 번호로 인용하는 것: `euler-q-exponential-identities`의 (1)–(3) ((1) **곱의 역원의 전개** (2) **곱의 전개** (3) 부호가 번갈아 붙는 꼴. 인수는 zq 꼴), `q-binomial-series`의 (1)–(3) ((1) 두 원소의 꼴 (2) **q-이항급수의 합 공식** (3) 끝나는 급수), `heine-transformation`의 (1)·(2) ((1) **변환 공식** (2) 합이 곱이 되는 경우), `cigler-lemma-on-q-binomial-sums`의 (1)–(4) ((1) 위 번호가 같은 꼴 (2) 둘째 인수의 위 번호가 1 큰 꼴 (3) 둘째 인수의 두 번호가 모두 1 큰 꼴 (4) j 와 −j 를 모은 꼴), `finite-rogers-ramanujan-identities`의 (1)·(2) (두 등식의 유한한 꼴), `rogers-ramanujan-identities`의 (1)–(3) ((1) 교대합의 꼴 (2) 교대합을 삼중곱으로 (3) **로저스–라마누잔 항등식**), `rogers-ramanujan-partition-theorem`의 (1)–(3) ((1) 차가 2 이상인 분할과 5 로 나눈 나머지가 1, 4 인 항 (2) 1 을 항으로 갖지 않는 것과 나머지가 2, 3 인 항 (3) 생성함수).

정수 분할과 q-급수 7단원(두 제곱수의 합과 분할의 수의 크기)에서 증명되어 번호로 인용하는 것: `two-squares-lambert-identity`의 (1)·(2) ((1) **(Σq^{n²})²** 을 분수의 합으로 (2) 부호가 번갈아 나오는 꼴), `jacobi-two-square-theorem`의 (1)–(4) ((1) 생성함수 (2) **r₂(n) = 4(d₁(n) − d₃(n))** (3) 홀수인 소수 (4)(i) 두 제곱수의 합인 것은 d₁ > d₃ 일 때 (ii) r₂(2n) = r₂(n) (iii) n ≡ 3 (mod 4)), `values-of-formal-infinite-products`의 (1)–(5) (M_r(f), **값** val_x(f). (1) 환의 연산 (2) 합산 가능한 족의 합 (3) **무한곱** (4) q-포흐하머 기호 (5) 분할의 생성함수, \|x\| < 1), `products-for-discriminant-and-theta`의 (1)–(4) ((1) **𝚫 의 곱, 𝛕(n) 은 정수** (2) 𝚯(z), 𝚯(z + 1) 의 곱 (3) **𝚯(z) ≠ 0** (4) 𝚯² 의 전개), `upper-bound-for-partition-numbers`의 (1)–(3) ((1) 생성함수의 값의 상한 (2) t 가 든 상한 (3) **pt(n) ≤ exp(π√(2n/3))**), `growth-of-partition-generating-function`의 (1)–(3) (L(t). (1) 급수 (2) 어림 (3) tL(t) 의 어림), `logarithmic-growth-of-partition-numbers`의 (1)–(3) ((1) 위에서 (2) 아래에서 (3) **극한 π√(2/3)**).

정수 분할과 q-급수 8단원(평면 분할)에서 증명되어 번호로 인용하는 것: `plane-partition`의 (1)–(7) (**평면 분할**·**받침**·**정수표**·**역평면분할**. (1) 단조성 (2) 크기의 제한과 유한성 (3) 층 (4) pp(0), …, pp(4) (5) 한 행짜리 (6) 정수표의 개수 (7) 직사각형 안의 평면 분할과 역평면분할), `toggle-on-diagonals`의 (1)–(3) (ds_t, Tog_c. (1) 두 한계 (2) 전단사 (3) 대각선의 합의 변화), `local-transformation-bijection`의 (1)–(5) (Ψ_λ. (1) 정의의 확인 (2) 마지막 칸 (3) **전단사** (4) 한 행과 한 열 (5) 두 행 두 열), `diagonal-sums-and-rectangle-sums`의 (1)–(4) (Rim(λ), rs_{a,b}. (1) 대각선과 테두리 칸 (2) 대각선의 합은 직사각형의 합 (3) 칸을 덮는 직사각형의 개수는 훅 길이 (4) **크기**), `reverse-plane-partitions-and-hook-lengths`의 (1)·(2) ((1) 무게가 m 인 정수표 (2) **∏1/(1 − q^{훅 길이})**), `macmahon-formula`의 (1)–(3) ((1) 직사각형 안의 평면 분할 (2) **맥마흔의 공식** (3) 행의 수를 제한한 꼴), `plane-partition-recurrence`의 (1)–(3) ((1) idx 로 쓴 꼴 (2) **n·pp(n) = Σσ₂(k)pp(n − k)** (3) pp(5), …, pp(10)).

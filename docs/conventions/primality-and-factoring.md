# 소수 판정과 소인수분해 알고리즘 (`primality-and-factoring`)

이 강의의 항목을 쓰거나 인용할 때 읽는다. 모든 강의에 통하는 약속은 `docs/conventions.md`, 이 사이트에 없는 도구는 `missing-tools.md`.

## 강의 전체에서 지킨 것

- 8단원 52개 항목. 분야는 number-theory 47개, field-theory 5개(8단원의 `squarefree-polynomial-test`, `product-of-irreducibles-over-finite-field`, `distinct-degree-factorization`, `berlekamp-subalgebra`, `cantor-zassenhaus-splitting`)이다. **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택·의존 선택 포함)를 쓰지 않았다.**
- **계산량은 식으로 센 횟수만 정리이다.** 걸음, 곱셈, 견주기의 횟수를 정확한 부등식으로 적는다. "다항 시간", "효율적", "빠르다", "안전하다"와 O 기호는 정리에 쓰지 않는다. 비트 연산의 모형이 없으므로 출처의 실행 시간은 출처의 말로만 적는다.
- **확률은 밑이나 다항식이나 함수를 고르게 고를 때의 확률뿐이다.** 유한한 균등 확률공간과 그 곱에서 셈한다. n 은 확률변수가 아니므로 "판정을 통과했으니 소수일 확률"이라고 쓰지 않는다. 판정의 출력은 "합성수"(그때 정말 합성수이다)와 "통과"이다.
- **정수의 나눗셈 기호를 쓰지 않는다.** (n − 1)/2 는 n = 2m + 1 인 m 으로, (n − 1)/q 는 n − 1 = q·m 인 m 으로 쓴다. 정수의 거듭제곱 a⁰ = 1 은 `prime-power-divisors` 의 것이다.
- **기호를 두지 않는 것**: 2ᵐ − 1 꼴의 수(메르센 수), 2^{2^k} + 1 꼴의 수(`fermat-prime` 의 약속), 서로 다른 소인수의 개수(`distinct-prime-factors-bound` (1)의 s 는 그 항목의 글자이다), n 에서 p 의 지수, k제곱근의 바닥, 밑이 2 인 로그(ln n/ln 2 로 쓴다), 원소가 q 개인 체.
- 싣지 않은 것: 절차의 실행 시간, 일반화된 리만 가설에 기대는 판정, 카마이클 수가 무한히 많다는 것과 그 개수의 어림, 원분체와 타원곡선으로 하는 소수 판정, 이차 체의 체질과 수체 체, 폴리그–헬먼 방법, 프라트 증명서, 암호의 안전성.
- **빌려 쓰는 절차**: 유클리드 호제법(`euclidean-algorithm`), 두 배와 더하기(`double-and-add`), 폴라드의 p − 1 방법과 렌스트라의 방법(타원곡선 입문), 이산로그를 차례로 찾기(`discrete-logarithm-problem` (3)), 작은 수를 나누어 보는 소수 판정(`quadratic-residue` (8))은 다시 두지 않았다.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 걸음 수 | $k$ | `euclidean-algorithm-step-count`. 호제법의 나눗셈을 한 번 하는 것이 한 **걸음**이다. 그래프의 걸음, 회로망의 n걸음 경로와 다르다. F_n 은 피보나치 수 |
| 이진 자리와 반복 제곱 | $r$, $k_i$, $\varepsilon_i$, $s$ | `power-by-repeated-squaring-in-a-ring`. r, k_i, ε_i 는 `double-and-add` 의 것(2^r ≤ k < 2^{r+1}), s 는 (나)의 이름으로 맨 위 자리 ε_r 을 뺀 ε_0, …, ε_{r−1} 가운데 1 인 것의 개수이다. 곱셈은 정확히 r + s 번 |
| 법 n 에서의 해의 집합 | $X_n(k, c)$ | `square-roots-modulo-n`. 0 ≤ x ≤ n − 1 이고 x^k ≡ c (mod n) 인 **정수** x 의 집합. 확률변수 X_n 이 아니다 |
| 페르마 판정을 통과하는 밑의 군 | $F(n)$ | `fermat-liars-subgroup`. U(n) 의 **동치류**의 집합이고 언제나 부분군이다. 피보나치 수 F_n, 체 F, 포클링턴 판정의 F, 회로망의 F(o) 와 다르다 |
| 오일러 판정을 통과하는 밑의 군 | $E(n)$ | `euler-liars-subgroup`. n 은 3 이상인 홀수. 타원곡선의 E, 확대체 E 와 다르다. 유클리드 군 E(n)(`euclidean-group`), `erdos-ginzburg-ziv-theorem` 의 증명 속 명제 E(n) 과도 다르다 |
| 강한 판정을 통과하는 밑의 집합 | $B(n)$ | `strong-probable-prime` (1). **부분군이 아닐 수 있다**(B(65), `miller-rabin-examples` (4)). B(n) ⊆ E(n) ⊆ F(n) |
| n − 1 = 2^k m | $k$, $m$ | 3단원. m 은 홀수, k ≥ 1. 오일러 판정에서는 n = 2m + 1 이라 m 의 뜻이 다르다 |
| 강한 판정의 밑을 가두는 군 | $D_u(n)$, $l$, $N_i$, $\varphi_i$ | `miller-rabin-bound`. u 는 홀수인 자연수, l 은 모든 i 에서 2^l 이 p_i − 1 을 나누는 가장 큰 정수. 이면체군 D_n, 회로망의 D_r(o) 와 다르다 |
| 포클링턴의 조건 | $N - 1 = F \cdot R$ | `pocklington-criterion`. F, R 은 자연수. "N 이 F 에 대하여 포클링턴의 조건을 만족한다"가 정의된 말이다 |
| 프로스 정리, 페팽 판정의 수 | $N$, $m$ | `proth-theorem`: N = h·2^k + 1, h < 2^k, m = h·2^{k−1}. `pepin-test`: N = 2^{2^k} + 1, **k ≥ 1**(k = 0 인 3 을 뺀다), m = 2^{2^k−1} |
| 법 n 의 정수에 제곱근을 붙인 환 | $R_{n,D} = \mathbb{Z}_n[X]/I$, $\xi$ | `quadratic-extension-ring-modulo-n`. ξ² = D. **언제나 체인 것은 아니다**((6)). 원소는 u + vξ 로 하나씩 적힌다. 정수를 쓰면 그 상을 뜻한다. 램지 수 R(s, t), 1 의 n제곱근 집합 R_n(w) 와 다르다. 다른 항목의 ξ 는 다른 것이다 |
| 켤레 | $\bar{z}$ | 같은 항목 (3). z = u + vξ 이면 u − vξ. 복소수의 켤레, 이차 수체의 σ_d 와 다르다 |
| 루카스–레머 수열 | $s_k$, $\alpha = 2 + \xi$ | `lucas-lehmer-sequence`. **첨자는 0 부터**이고 s_0 = 4. α, ᾱ 는 R_{n,3} 의 원소. 판정은 s_{p−2} 를 본다. 걷기의 s_t, 푸리에 급수의 s_N(f; x) 와 다르다 |
| ln n/ln 2 | $L$ | `aks-modulus-exists`, `aks-theorem`, `aks-algorithm` 에서 항목마다 밝혀 쓴다. 라플라스 사상 L_a, 라플라스 행렬 L_G, 언어 L_A 와 다르다 |
| 이진 자릿수 | $b$ | `aks-algorithm`, `aks-examples`. 2^{b−1} ≤ n < 2^b. 판정의 문턱은 b² 이다(출처의 (log n/log 2)² 이 아니다) |
| 1 의 r제곱근을 붙인 환 | $A_{n,r} = \mathbb{Z}_n[X]/P\,\mathbb{Z}_n[X]$, $\zeta$, $f(\zeta)$ | `aks-cyclotomic-quotient-ring`. r 은 소수, P = 1 + X + ⋯ + X^{r−1}. **체가 아닐 수 있다.** ζ 는 X 의 잉여류이고 제타 함수, 복소수의 1 의 거듭제곱근 ω_n 과 다르다. 원분다항식 Φ_r 의 기호를 쓰지 않는다. 교대군 A_n 과 첨자로 구별한다 |
| 자기동형 ζ ↦ ζ^k | $\theta_k$ | 같은 항목 (3). r ∤ k 일 때. 체론 2 의 θ_n : Gal → U(n), 스털링 공식의 θ_n, 체비쇼프 함수 ϑ 와 다르다 |
| AKS 증명의 군 | $G$, $H$, $\Gamma$, $t$, $K$, $\pi$ | `aks-group-size-bounds` 의 이름. Γ 는 p 와 m 이 만드는 U(r) 의 부분군, t = \|Γ\|, s = \|H\|. 감마함수 Γ, 원주율 π 가 아니다 |
| 인수 짝, 제곱의 차 표현 | $(d, e)$, $(t, s)$ | `fermat-factorization-method`. d ≤ e, de = n; t² − s² = n, t ≥ 1, s ≥ 0. 앞의 것에는 약수가 **작은 것부터** 온다 |
| 법 2 의 지수 벡터 | $v_i \in \mathbb{Z}_2^k$ | `square-product-from-exponent-vectors`. 그뢰브너 기저 강의의 지수 벡터(`exponent-vectors`, 0 이상인 정수의 열)를 법 2 로 줄인 것과 같은 꼴이지만 항목은 다르다. 정의된 이름은 "법 2의 지수 벡터"이다 |
| √n 의 연분수 자료 | $a_k$, $P_k$, $Q_k$, $p_k$ | `continued-fraction-factoring-congruence`. 모두 정수론 3 의 것(d = n). p_{−1} = 1 |
| 꼬리의 길이, 주기, 번호 | $\mu$, $\lambda$, $\nu$ | `eventually-periodic-iteration`. 유한집합 S 위의 함수 f 를 x₀ 에서 되풀이한 수열의 것. ν 는 x_ν = x_{2ν} 인 가장 작은 자연수. 함수를 바꿀 때는 μ(f), λ(f), ν(f)(`random-function-first-repeat`). 뫼비우스 μ(n), 군론 2 의 ν_{p,k}, 고윳값 λ 와 다르다 |
| 겹치지 않는 함수의 집합 | $A_k$ | `random-function-first-repeat`. Ω = S^S 의 부분집합. 그 진술의 **P(N, k) 는 내림 곱, P(A_k) 는 확률**이다 |
| 다항식의 모닉 최대공약원 | $\gcd(f, g)$ | `squarefree-polynomial-test`. **둘 다 영다항식은 아닐 때**만. 정수의 gcd 와 같은 글자이고 괄호 안이 F[X] 의 원소이면 이 뜻이다 |
| 모닉 기약 인수 전체의 집합 | $\operatorname{Fac}(f)$ | 같은 항목. 겹침을 세지 않는다 |
| 버를캠프 부분환 | $A = F[X]/fF[X]$, $B = \{y : y^q = y\}$ | `berlekamp-subalgebra`. f 는 제곱 인수가 없는 모닉 다항식. 출처의 이름은 subalgebra 이다. 강한 판정의 B(n) 과 다르다 |
| 칸토어–차센하우스 분리의 자료 | $u_h$, $Q = q^d = 2m + 1$ | `cantor-zassenhaus-splitting`. q 는 홀수. u_h = gcd(f, h^m − 1) |

- **항목 안에서만 쓰는 이름**: `perfect-power-test` 의 w, r; `strong-probable-prime` (3)의 N, K, u; `solovay-strassen-test` 의 J, n_i, a_i, j_i; `lucas-lehmer-necessity` 의 r_j; `aks-algorithm` 의 r_0; `fermat-factorization-method` 의 t_0; `pollard-rho-method` 의 d_i, f_p, ν_p, ν_n; `factoring-from-exponent-multiple` 의 b_i, g; `distinct-degree-factorization` 의 e_h; `tonelli-shanks-algorithm` 의 e, m, l, u, z, g; `cipolla-algorithm` 의 t, D; `baby-step-giant-step` 의 R_j, S_i, C, s.

## 용어

- **통과한다**: 밑 a 의 **페르마 판정**(`fermat-pseudoprime`), **오일러 판정**(`euler-liars-subgroup`), **강한 판정**(`strong-probable-prime`)을 통과한다는 말이다. 합성수이면서 통과하는 것이 **페르마 유사소수**, **오일러 유사소수**, **강한 유사소수**이다. "유사소수"만 쓰지 않고, 출처의 "거짓말쟁이(liar)"·"증인(witness)"이라는 말도 쓰지 않는다.
- **페르마의 이름이 붙은 것 넷**: 페르마의 소정리(`fermats-little-theorem`), 페르마 판정, 페르마의 인수분해 방법(`fermat-factorization-method`), 페르마 소수(`fermat-prime`).
- **루카스의 이름이 붙은 것 둘**: **루카스의 소수 판정**(`lucas-primality-test`. n − 1 의 인수를 쓴다)과 **루카스–레머 판정**(`lucas-lehmer-necessity` (2). 2^p − 1 꼴에만 쓴다). 루카스–레머 판정의 충분성은 `lucas-lehmer-sufficiency` (2)이다.
- **카마이클 수**(`carmichael-number`)는 **서로소인 밑**으로 정의했다. "모든 정수 a 에서 aⁿ ≡ a"와 같다는 것은 `korselt-criterion` (3)이다.
- **완전 거듭제곱**(`perfect-power-test`)은 b ≥ 2, k ≥ 2 인 b^k 이다. 1 은 완전 거듭제곱이 아니다. "완전수", "제곱수"와 다르다.
- **반복 제곱**이 두 항목에 있다: 군에서는 `double-and-add` (마), 환에서는 `power-by-repeated-squaring-in-a-ring`. 가역원에서 두 절차가 같다는 것은 뒤의 것의 (다)이다.
- **메르센 수**는 `mersenne-numbers` 의 별칭으로만 있고 본문은 "2ᵐ − 1 꼴의 수"라 한다.
- **주기**: 되풀이한 수열의 주기 λ 이고 연분수의 주기, 함수의 주기, 구간 사상의 주기점의 주기와 다르다. **꼬리**는 되풀이가 시작되기 전의 토막이고 급수의 꼬리, 확률의 꼬리와 다르다.
- **거듭제곱 되돌리기**(`power-map-on-squarefree-modulus`)는 암호의 복호화를 정수의 합동으로 말한 것이다. 서로소인 밑의 것은 정수론 2 `unique-kth-roots-modulo-n` 이다.
- **제곱 인수가 없는 다항식**(`squarefree-polynomial-test`)은 정수의 "제곱 인수가 없는 수"와 다른 정의이다. "근이 서로 다르다"(다항식환과 체, 기약 다항식에만)와도 다르다.
- **진짜 인수**는 8단원의 다항식에서 1 도 아니고 f 도 아닌 모닉 인수를 가리킨다. 정수에서는 "1 과 n 이 아닌 약수"라고 풀어 쓴다. **차수별 인수분해**는 차수가 같은 기약 인수의 곱으로 나누는 것이고 인수 하나하나를 주지 않는다.
- **실패하는 밑**은 `factoring-from-exponent-multiple` (2)의 절차가 약수를 내지 못하는 밑이다. 강한 판정을 통과하는 밑과 조건이 다르다.
- **아기걸음–거인걸음**의 "걸음"은 군의 연산이고 호제법의 걸음이 아니다.
- 양자 정보와 양자 계산 입문(`quantum-information-intro.md`)과 겹치는 것: 그 강의의 **위수에서 실패하는 밑**(`factoring-from-the-order`)은 그 밑의 위수로 약수를 내지 못하는 밑이고, 모든 단원에 통하는 지수를 쓰는 이 강의의 **실패하는 밑**과 다르다.
- 계산 복잡도 입문(`computational-complexity-intro.md`)과 겹치는 것: **"다항 시간"의 뜻은 그 강의에서 정의되었다**(`polynomial-time-function`). 이진 표기로 적은 수의 셈과 법 거듭제곱이 다항 시간이라는 것은 `polynomial-time-binary-arithmetic` (2)(5), 강한 판정으로 합성수의 언어가 𝖱𝖯 에 속한다는 것은 `compositeness-is-in-rp` 에 있다. 이 강의의 정리는 그대로 횟수로만 말한다. 소수의 언어가 𝖯 에 속한다는 것은 두 강의 모두 증명하지 않았다. 튜링 기계의 **걸음**, `ladner-theorem` 의 **꼬리**, `search-and-decision-for-sat` 의 "확인을 **통과한다**"는 이 강의의 말과 다르다.

## 증명되어 번호로 인용하는 것

소수 판정과 소인수분해 알고리즘 1단원(걸음 수와 법 n의 제곱근)에서 증명되어 번호로 인용하는 것: `euclidean-algorithm-step-count`의 (1)–(4) ((1)(i)(ii) 걸음 수의 되풀이 (2) **라메의 어림** b ≥ F_{k+1} (3) 등호가 되는 입력 (4) b < 2^{r+1} 이면 k ≤ 2r + 1), `power-by-repeated-squaring-in-a-ring`의 (가)–(마) ((가) 중간값과 출력 (나) 곱셈은 2r 번 이하 (다) 군의 절차와의 관계 (라) 법 n 의 나머지로 셈하기 (마) 지수가 2^e m 일 때), `perfect-power-test`의 (1)–(5) ((1) 지수의 범위 (2) k제곱근의 바닥 (3) 이분법 (4) 판정과 견주기의 횟수 (5) 소수의 거듭제곱), `distinct-prime-factors-bound`의 (1)–(4) ((1) 소인수의 집합은 유한 (2) 2^t ≤ p_1⋯p_t ≤ N (3) 개수는 ln N/ln 2 이하 (4) 소수의 거듭제곱의 곱), `square-roots-modulo-n`의 (1)–(6) ((1) 서로소인 두 법 (2) 둘씩 서로소인 법 (3) 홀수인 소수의 거듭제곱 (4) 홀수인 법에서 해는 0 개나 2^s 개 (5)(i)(ii) 1 의 제곱근 (6) 1 의 제곱근에서 나오는 인수).

소수 판정과 소인수분해 알고리즘 2단원(페르마 판정과 카마이클 수)에서 증명되어 번호로 인용하는 것: `fermat-pseudoprime`의 (1)–(5) (**밑 a 의 페르마 판정을 통과한다**·**페르마 유사소수**. (1) 통과하는 밑은 n 과 서로소 (2) 위수로 말하기 (3) 밑의 동치류 (i)–(iv) (4) 소수와 합성수 (i)–(iii) (5) 341), `fermat-liars-subgroup`의 (1)–(5) (F(n). (1) 부분군 (2) 크기는 φ(n) 을 나눈다 (3) 진부분군 H 이면 2|H| ≤ φ(n) (4) 밑을 고르는 확률 (i)–(iii) (5)(i)(ii) 페르마 판정의 확률), `infinitely-many-fermat-pseudoprimes`의 (1)–(3) ((1) 만드는 식 (2) 유사소수이다 (3) 밑마다 한없이 큰 것이 있다), `carmichael-number`의 (1)–(3) ((1)(가)–(라) 동치 조건 (2) 카마이클 수가 아닌 합성수 (3) 통과할 확률), `korselt-criterion`의 (1)–(3) ((1) 모든 단원에 통하는 지수 (2) 소인수마다 보기 (3)(가)–(다) **코르셀트의 판정법**), `properties-of-carmichael-numbers`의 (1)–(3) ((1) 홀수 (2) 소인수와 나머지 몫 (3) 소인수는 셋 이상), `carmichael-number-examples`의 (1)–(4) ((1) 561, 1105, 1729 (2)(i)(ii) 가장 작은 것은 561 (3) (6k + 1)(12k + 1)(18k + 1) (4) 서로소가 아닌 밑).

소수 판정과 소인수분해 알고리즘 3단원(솔로베이–슈트라센 판정과 밀러–라빈 판정)에서 증명되어 번호로 인용하는 것: `euler-liars-subgroup`의 (1)–(4) (**오일러 유사소수**, E(n). (1) 밑의 동치류 (2) 부분군이고 E(n) ⊆ F(n) (3) 소수 (4) 합성수이면 2|E(n)| ≤ φ(n)), `solovay-strassen-test`의 (가)–(라) ((가) 출력의 뜻 (나) 합성수가 통과할 확률 (다) 곱셈의 횟수 (라)(i)(ii) 야코비 기호 구하기), `strong-probable-prime`의 (1)–(6) (**강한 유사소수**, B(n). (1) 밑의 동치류 (2) 부호 (3) 통과하지 못하는 밑에서 나오는 약수 (4) 소수 (5) −1 이 나오는 자리 (6) **B(n) ⊆ E(n) ⊆ F(n)**), `miller-rabin-bound`의 (1)–(6) ((1) 1 ≤ l ≤ k (2)(i)(ii) D_u(n) 에 가두기 (3) 원소의 개수 (4) 소인수가 둘 이상일 때 (5) **n > 9 이면 넷 가운데 하나 이하** (6) n = 9 와 4|B(n)| ≤ n − 1), `miller-rabin-test`의 (가)–(마) ((가) 출력의 뜻 (나) 합성수가 통과할 확률은 1/4 이하 (다) 곱셈의 횟수 (라) 약수가 나오는 경우 (마) 솔로베이–슈트라센 판정과의 비교), `miller-rabin-examples`의 (1)–(4) ((1) p(2p − 1) 꼴 (2) 2047 (3)(i)(ii) 561 (4) B(65) 는 부분군이 아니다).

소수 판정과 소인수분해 알고리즘 4단원(n − 1의 인수로 하는 판정)에서 증명되어 번호로 인용하는 것: `lucas-primality-test`의 (1)–(3) ((1) φ(n) = n − 1 ⇔ 소수 (2) 판정 (3) 필요충분조건), `pocklington-criterion`의 (1)–(3) (**포클링턴의 조건**. (1) 소인수는 1 과 합동(법 F) (2) (F + 1)² > N 이면 소수 (3) 역), `proth-theorem`의 (1)–(4) ((1) 판정 (2) 소수일 때 통하는 a 는 m 개 (3) 필요충분조건 (4) 야코비 기호가 −1 인 a 하나로), `pepin-test`의 (1)–(4) ((1) 3 과 5 의 야코비 기호 (2) **페팽 판정** (3) 제곱의 되풀이로 (4) 작은 k).

소수 판정과 소인수분해 알고리즘 5단원(루카스–레머 판정)에서 증명되어 번호로 인용하는 것: `quadratic-extension-ring-modulo-n`의 (1)–(6) (R_{n,D}, ξ. (1) 원소 (2) 계산 (3) 켤레와 가역원의 판정 (4) 가역원은 n² − 1 개 이하 (5) 소수 제곱 (6)(i)(ii) 원소가 q² 개인 체), `mersenne-numbers`의 (1)–(4) ((1) 지수의 약수 (2) 지수가 소수여도 합성수일 수 있다 (3) 나머지와 기호 (4) 소인수의 꼴), `lucas-lehmer-sequence`의 (1)–(4) ((1) 처음 몇 항 (2) s_k = α^{2^k} + ᾱ^{2^k} (3) 나누어떨어질 조건 (4) 나머지로 셈하기), `lucas-lehmer-sufficiency`의 (1)(2) ((1) α 의 위수 (2) 나누어떨어지면 소수이고 지수도 소수), `lucas-lehmer-necessity`의 (1)–(3) ((1) 필요성 (2) **루카스–레머 판정** (3) 나머지로 하는 판정), `lucas-lehmer-examples`의 (1)–(3) ((1) p = 5, 7, 13, 17, 19 (i)–(v) (2) p = 11 (3) 19 이하의 목록).

소수 판정과 소인수분해 알고리즘 6단원(AKS 판정)에서 증명되어 번호로 인용하는 것: `binomial-congruence-primality`의 (1)–(4) ((1) 소수이면 성립 (2) 성립할 조건 (3) 서로소인 a 하나로 판정 (4) 나누어떨어지지 않는 이항계수), `aks-modulus-exists`의 (1)–(3) ((1) 위수의 조건 (2) 소수 r 이 있다 (3) n ≥ 3 이면 L⁷ 이하에 있다), `aks-cyclotomic-quotient-ring`의 (1)–(7) (A_{n,r}, ζ. (1) 원소의 꼴 (2) ζ 의 거듭제곱 (3)(i)(ii) 자기동형 θ_k (4) 법을 약수로 줄이기 (5) 소수 제곱 (6) 체로 가는 사상 (i)–(iii) (7) 가역원), `aks-group-size-bounds`의 (1)–(7) ((1) 군 G (2) Γ 의 거듭제곱 (3) 지수를 법 r 에서 법 s 로 (4) 위 어림 (5) |G| ≥ 2^{r−1} (6) s ≥ 2^t (7) 지수의 크기), `aks-theorem`의 (1)–(3)과 조건 (i)–(iii) ((1) 소수의 거듭제곱 (2) 소수 (3) 판정), `aks-algorithm`의 (가)–(라) (**AKS 판정**. (가) 끝난다 (나) 답이 맞다 (다) r 의 크기 (라) 셈의 횟수), `aks-examples`의 (1)–(4) ((1) 31 (2) 4단계로 가는 n 의 크기 (3) 95477 (4) 251).

소수 판정과 소인수분해 알고리즘 7단원(정수의 인수분해)에서 증명되어 번호로 인용하는 것: `fermat-factorization-method`의 (가)–(라) ((가) 인수 짝과 제곱의 차 표현의 대응 (나) 끝난다 (다) 처음 나오는 것은 가장 가까운 두 인수 (라) 횟수), `congruence-of-squares-factoring`의 (1)–(3) ((1) x² ≡ y² 에서 인수 (2) 쓸 수 있는 해의 개수 (3) 확률), `square-product-from-exponent-vectors`의 (1)–(3) ((1) 일차종속 (2) 제곱의 합동 (3) 인수), `continued-fraction-factoring-congruence`의 (1)–(4) ((1) p_{k−1}² ≡ (−1)^k Q_k (2) 0 < Q_k < 2√n (3) 정수만으로 셈하기 (4) 나머지가 제곱수일 때), `eventually-periodic-iteration`의 (1)–(4) ((1) 꼬리의 길이와 주기 (2) 수열의 모양 (i)–(iv) (3) ν 의 범위 (4) 두 수열로 찾기), `random-function-first-repeat`의 (1)–(4) ((1) 개수 (2) 확률 (3) 꼬리와 주기의 분포 (4) ν 의 어림), `pollard-rho-method`의 (가)–(다) ((가) 출력은 1 과 n 이 아닌 약수 (나) 법 p 의 수열과 멈추는 번호 (다) 찾지 못하고 멈추는 때), `factoring-from-exponent-multiple`의 (1)–(5) ((1) φ(n) 에서 (2) 절차와 실패하는 밑 (3) 실패할 확률은 1/2 이하 (4) 소수의 거듭제곱 (5) 거듭제곱을 되돌리는 지수에서), `power-map-on-squarefree-modulus`의 (1)–(4) ((1) a^e ≡ a (2) 두 지수 (3) 모든 정수의 k제곱근 (4) 제곱 인수가 있으면 거짓).

소수 판정과 소인수분해 알고리즘 8단원(유한체 위의 인수분해와 제곱근)에서 증명되어 번호로 인용하는 것: `squarefree-polynomial-test`의 (1)–(5) (**모닉 최대공약원**·**제곱 인수가 없는 다항식**, Fac(f). (1)(i)(ii) 모닉 최대공약원 (2) 모닉 기약 인수 (i)–(iv) (3) f′ = 0 ⇔ p제곱(유한체) (4) gcd(f, f′) = 1 ⇔ 제곱 인수가 없다 (5)(i)(ii) 제곱 인수 없애기), `product-of-irreducibles-over-finite-field`의 (1)–(4) ((1) 나눌 조건 (2) **X^{q^d} − X 는 차수가 d 의 약수인 모닉 기약 다항식의 곱** (3) d 가 소수일 때의 개수 (4) 확대체의 원소), `distinct-degree-factorization`의 (가)–(바) ((가) 나머지로 셈하기 (나) 출력 (다) 일찍 멈추기 (라) 기약 판정 (마) 앞의 인수를 나누지 않을 때 (바) 곱셈의 횟수), `berlekamp-subalgebra`의 (1)–(5) ((1) 부분공간이고 부분환 (2) **차원은 기약 인수의 개수** (3) f 를 나누는 식 (4) 연립일차방정식 (5) 기저로 모두 가르기), `cantor-zassenhaus-splitting`의 (1)–(6) ((1) 세 경우 (2) 정확한 개수 (3) 갈라질 확률은 4/9 이상 (4) 서로소인 h 만 (5) gcd(f, h) 도 볼 때 (6) 되풀이), `tonelli-shanks-algorithm`의 (가)–(바) ((가) 지켜지는 식 (나) 답이 맞다 (다) g 의 위수 (라) p ≡ 3 (mod 4) (마) 곱셈의 횟수 (바) 비잉여를 고를 확률), `cipolla-algorithm`의 (가)–(다) ((가) 답이 맞다 (나) 쓸 수 있는 t 의 개수 (다) 곱셈의 횟수), `baby-step-giant-step`의 (가)–(마) ((가) 표의 값 (나) 답이 맞다 (다) 덧셈의 횟수 (라) 위수를 모를 때 (마) 곱셈 표기).

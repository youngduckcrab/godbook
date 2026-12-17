---
title: 실 지표의 L(1, χ) 는 0 이 아니다
title_en: Nonvanishing of L(1, χ) for Real Characters
aliases: ["실 지표의 L(1, χ) ≠ 0", "실수값 지표의 L(1, χ) 는 양수이다", "nonvanishing of L(1, chi) for a real character", "L(1, chi) is positive for real characters"]
kind: theorem
field: number-theory
msc: ["11M20", "11N13"]
level: undergrad
summary: 법 q 의 주 지표가 아닌 실수값 디리클레 지표 χ 에서 L(1, χ) 는 양의 실수 c 를 ι 로 옮긴 것이고, c 는 exp(6φ(q) + 3) 의 2배의 역수보다 크다. 그래서 L(1, χ) ≠ 0 이다. r(n)/√n 의 합이 ½ ln x 보다 크다는 아래 어림과, 그 합이 2√x c 에서 6φ(q) + 2 보다 덜 떨어져 있다는 쌍곡선 어림을 x = exp(12φ(q) + 6) 에서 맞대어 얻는다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, natural-logarithm, laws-of-logarithm, exponential-function, complex-number, complex-field, modulus-of-complex-number, euler-phi-function, dirichlet-character, real-dirichlet-characters, dirichlet-l-value-at-one, divisor-sum-of-real-character, lower-bound-for-real-character-divisor-sums, hyperbola-estimate-for-real-character, harmonic-series-diverges, l-value-of-character-mod-4]
proof: full
sources:
  - ref: metamath-set-mm
    loc: "set.mm:415235, dchrisum0; set.mm:415302, dchrisumn0; set.mm:414734, dchrisum0re; 가정 dchrisum0.b 414729"
    checked: original
    note: "출처의 dchrisum0(415235)은 주 지표가 아닌 디리클레 지표 X 에서 Σ_{n∈ℕ} X(n)/n = 0 이라는 가정(X ∈ W, 414729)이 모순이라는 정리이고, 주석은 Shapiro 의 책의 Lemma 9.4.4(p.382)라 적는다. Shapiro 의 번호와 쪽은 set.mm 의 주석이 적는 것이고 확인하지 않았다. dchrisumn0(415302)은 그것을 합 T 가 0 이 아니라는 꼴로 적은 것이다. 출처는 지표를 실수값과 아닌 것으로 먼저 나누지 않고, 같은 가정에서 dchrisum0re(414734, 주석 'Part of Lemma 9.4.4')로 X 가 실수값임을 먼저 끌어낸 뒤 약수 합의 어림으로 모순을 얻는다. 이 항목은 실수값 지표만 다루고(실수값이 아닌 지표는 5단원), 출처의 결론 ≠ 0 을 c > 0 과 명시적인 아래 어림 c > 1/(2 exp(6φ(q) + 3)) 의 꼴로 진술한다. 이 상수는 이 사이트가 6단원의 두 어림에서 정한 것이다."
  - ref: veklych-nonvanishing-real-characters
    loc: "main.tex:24 (p.1)"
    checked: original
    note: "출처(main.tex:24, p.1)는 디리클레 정리의 증명에서 가장 어려운 단계가 주 지표가 아닌 실수값 지표 χ 에서 L(s, χ) 가 1 에서 0 이 되지 않음을 보이는 것이라고 적고, 복소해석을 쓰는 자기 증명을 소개하며 그것을 피하는 증명으로 Monsky 와 Apostol 의 것을 든다. 이 항목은 출처의 L(s, χ) 대신 s = 1 의 값 L(1, χ) 만 다루고, 증명은 출처의 복소해석 대신 6단원의 두 유한 합 어림으로 한다."
  - ref: avigad-morris-dirichlet-character
    loc: "3.4절 Contemporary proofs of Dirichlet's theorem, main.tex:363–365 (p.19); 6.6절 Kronecker, main.tex:834–837 (p.42)"
    checked: original
    note: "출처(main.tex:365, p.19)는 지표의 세 부류 가운데 적어도 한 값이 실수가 아닌 셋째 부류에서는 결과가 어렵지 않지만, 주 지표가 아닌 실수값 지표인 둘째 부류에서는 'much harder' 이고 디리클레가 이차 형식의 이론을 썼으며, 그 뒤 다른 수학자들이 더 간단한 길을 찾았지만 지금의 서술에서도 이 경우가 증명에서 가장 큰 부분이라고 적는다. 이 항목이 둘째 부류의 그 결과이다. 반례 '주 지표에는 이 정리가 말하는 것이 없다' 의 주 지표는 출처가 L(s, χ_0) 가 s = 1 에서 단순극을 갖는다고 적는 첫째 부류(main.tex:363, p.19)이다. 예시 '법 4 의 지표에서 어림과 참값' 의 참값 π/4 는 출처가 크로네커의 말을 옮기며 적는 라이프니츠 급수 π/4 = 1 − 1/3 + 1/5 − 1/7 + ⋯ (6.6절, main.tex:834–837, p.42)의 값이고, 이 급수가 법 4 의 주 지표가 아닌 지표의 L(1, χ) 이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 아래 한계의 유도와 set.mm·Avigad·Veklych 근거 줄을 확인"
updated: 2026-12-17
---

:::statement
$q$는 자연수이고 $\chi$는 법 $q$의 주 지표가 아닌 실수값 디리클레 지표이다. $\varphi$는 [[euler-phi-function|오일러 피 함수]], $L(1, \chi)$는 [[dirichlet-l-value-at-one|L(1, χ)]], $\exp$는 [[exponential-function|지수함수]]의 것이다. [[real-dirichlet-characters|실수값 디리클레 지표]]의 (2)의 $s$로 $\chi = \iota \circ s$이고, L(1, χ)의 (4)에 의해 $L(1, \chi) = \iota(c)$인 실수 $c = \sum_{n=1}^{\infty} s(n)/n$이 있다. 다음이 성립한다.

1. (양수이고 0 에서 떨어져 있다)
   $$
   \begin{aligned}
   c &> \frac{1}{2\exp\bigl(6\varphi(q) + 3\bigr)} \\
   &= \frac{\exp\bigl(-6\varphi(q) - 3\bigr)}{2} > 0
   \end{aligned}
   $$
   이다.
2. ($0$이 아니다) $L(1, \chi) \ne 0$이고, $|L(1, \chi)| = c$이다. 따라서
   $$
   |L(1, \chi)| > \frac{1}{2\exp\bigl(6\varphi(q) + 3\bigr)}
   $$
   이다.
:::

:::english
Let $q$ be a natural number and $\chi$ a non-principal real Dirichlet character modulo $q$, with $\chi = \iota \circ s$ and $L(1, \chi) = \iota(c)$ for the real number $c = \sum_{n=1}^{\infty} s(n)/n$.

1. (Positive and bounded away from $0$) $c > 1/\bigl(2\exp(6\varphi(q) + 3)\bigr) = \exp(-6\varphi(q) - 3)/2 > 0$.
2. (Nonvanishing) $L(1, \chi) \ne 0$ and $|L(1, \chi)| = c$; hence $|L(1, \chi)| > 1/\bigl(2\exp(6\varphi(q) + 3)\bigr)$.
:::

## 직관

같은 합 $\sum_{n \le x} r(n)/\sqrt{n}$을 두 방향에서 어림했습니다. 아래에서는 $r(n) \ge 0$과 $r(m^2) \ge 1$ 덕분에 $\tfrac12 \ln x$보다 크고, 위에서는 쌍곡선 나누기로 $2\sqrt{x}\,c + 6\varphi(q) + 2$보다 작습니다. $c \le 0$이면 오른쪽은 상수 이하인데 왼쪽의 로그는 끝없이 커지므로 모순입니다. 왼쪽이 $6\varphi(q) + 3$이 되는 $x$를 골라 두 어림을 맞대면, 모순을 넘어 $c$가 얼마나 큰지까지 나옵니다.

## 증명

:::idea
$u = 6\varphi(q) + 3$, $x = \exp(2u)$로 두면 $\tfrac12 \ln x = u$이고 $\sqrt{x} = \exp(u)$입니다. 두 어림을 이으면 $u < 2\exp(u)\,c + u - 1$입니다.
:::

:::proof
$u = 6\varphi(q) + 3$으로 두고 $x = \exp(2u)$로 둔다. $u > 0$이므로 $2u > 0$이고, [[exponential-function|지수함수]]의 (1)과 (2)에 의해 $x > \exp(0) = 1$이며 $\ln x = 2u$이다. [[laws-of-logarithm|로그의 법칙]]의 (4)에 의해 $\ln \sqrt{x} = \tfrac12 \ln x = u$이고, 지수함수의 (1)에 의해 $\sqrt{x} = \exp(u)$이다.

$r(n)$을 [[divisor-sum-of-real-character|실수값 디리클레 지표의 약수 합]]의 것이라 하고 $S = \sum_{n=1}^{\lfloor x \rfloor} r(n)/\sqrt{n}$으로 둔다. [[lower-bound-for-real-character-divisor-sums|r(n)/√n 의 합의 아래 어림]]의 (2)에 의해 $S > \tfrac12 \ln x = u$이다. [[hyperbola-estimate-for-real-character|실 지표의 약수 합과 쌍곡선 나누기]]의 (4)와 [[absolute-value|절댓값]]의 (6)에 의해 $S - 2\sqrt{x}\,c < 6\varphi(q) + 2 = u - 1$이다. 두 부등식을 이으면
$$
u < S < 2\exp(u)\,c + u - 1
$$
이고, 따라서 $1 < 2\exp(u)\,c$이다. $2\exp(u) > 0$이므로 $c > 1/(2\exp(u))$이고, 지수함수의 (5)에 의해 $\exp(u)\exp(-u) = 1$이므로 $1/\exp(u) = \exp(-u)$이다. 지수함수의 (1)에 의해 $\exp(-u) > 0$이다. 이것이 (1)이다.

(2)의 증명. (1)에 의해 $c \ne 0$이고, [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 단사인 환 준동형이므로 $\iota(c) \ne \iota(0) = 0$이다. [[modulus-of-complex-number|복소수의 절댓값]]의 (5)에 의해 $|L(1, \chi)| = |\iota(c)| = |c|$이고, $c > 0$이므로 $|c| = c$이다. $\blacksquare$
:::

## 예시와 반례

:::example[법 4 의 지표에서 어림과 참값]
법 $4$의 주 지표가 아닌 지표에서 $\varphi(4) = 2$이고 (1)의 아래 어림은 $1/(2\exp(15)) \approx 1.53 \times 10^{-7}$입니다. 참값은 $c = \pi/4 \approx 0.785$입니다([[l-value-of-character-mod-4|법 4 의 L(1, χ)]]의 (2)). 어림은 참값보다 훨씬 작지만, $0$보다 크다는 것과 $\varphi(q)$만으로 정해지는 아래 한계가 있다는 것이 이 강의가 쓰는 전부입니다.
:::

:::counterexample[주 지표에는 이 정리가 말하는 것이 없다]
주 지표 $\chi_0$에서는 $\chi_0(n)/n$의 급수가 수렴하지 않으므로 $L(1, \chi_0)$가 정의되지 않습니다. 예컨대 법 $1$의 주 지표에서는 그 급수가 조화급수이고 [[harmonic-series-diverges|조화급수의 발산]]의 (2)에 의해 발산합니다. 이 항목에서 주 지표가 아니라는 가정은 $c$를 정하는 데와 쌍곡선 어림에서 쓰이고, 아래 어림은 주 지표에서도 성립합니다.
:::

## 확인 질문

:::check[증명에서 $x = \exp(2u)$ 대신 $x$를 더 크게 잡으면 무엇이 나옵니까?]
$x \ge 1$인 모든 $x$에서 $\tfrac12 \ln x < S < 2\sqrt{x}\,c + 6\varphi(q) + 2$이므로 $c > (\tfrac12 \ln x - 6\varphi(q) - 2)/(2\sqrt{x})$입니다. $\tfrac12 \ln x > 6\varphi(q) + 2$인 $x$이면 어느 것이든 $c > 0$을 줍니다. $x = \exp(2u)$는 오른쪽 분자를 $1$로 만드는 한 가지 선택입니다.
:::

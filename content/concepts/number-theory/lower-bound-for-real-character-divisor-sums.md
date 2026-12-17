---
title: r(n)/√n 의 합의 아래 어림
title_en: A Lower Bound for the Sum of r(n)/√n
aliases: [실 지표의 약수 합의 아래 어림, 약수 합을 √n 으로 나눈 합은 발산한다, lower bound for divisor sums of a real character, divergence of the sum of r(n)/sqrt n]
kind: theorem
field: number-theory
msc: ["11N37", "11M20"]
level: undergrad
summary: 법 q 의 실수값 디리클레 지표 χ 의 약수 합 r(n) 은 0 이상이고 제곱수에서 1 이상이므로, 1 이상인 실수 x 에서 r(n)/√n 을 n ≤ x 에서 더한 합은 제곱수 m² ≤ x 의 항만 남겨도 줄어들 뿐이고, 그 항들은 1/m 이상이다. 그래서 그 합은 1/m 의 합 이상이고 ln(⌊√x⌋ + 1) 보다 크며, 따라서 ½ ln x 보다 크다.
requires: [function, real-number-arithmetic, order-properties-of-reals, floor-function, square-root-exists, mathematical-induction, finite-sum-of-reals, linearity-and-order-of-finite-sums, sum-over-a-finite-set, natural-logarithm, laws-of-logarithm, dirichlet-character, real-dirichlet-characters, divisor-sum-of-real-character, rearranging-sums-over-hyperbola-region]
proof: full
sources:
  - ref: metamath-set-mm
    loc: "set.mm:414542, dchrisum0fno1 (가정 dchrisum0fno1.a 414537–414538, 주석 414539–414541)"
    checked: original
    note: "출처의 dchrisum0fno1(set.mm:414542)은 약수 합 F 에 대해, 양의 실수 x 에서 값이 Σ_{k=1}^{⌊x⌋} F(k)/√k 인 함수가 O(1) 이라는 가정(dchrisum0fno1.a)에서 모순을 끌어내는 정리이고, 주석은 이 합이 'divergent (i.e. not eventually bounded)' 라 하며 Shapiro 의 책의 Equation 9.4.30(p.383)이라 적는다. Shapiro 의 번호는 set.mm 의 주석이 적는 것이고 확인하지 않았다. 이 항목은 같은 합이 ½ ln x 보다 크다는 아래 어림으로 진술하고, 상수 ½ 은 이 사이트가 정한 것이다."
  - ref: veklych-nonvanishing-real-characters
    loc: "main.tex:30–33 (p.2)"
    checked: original
    note: "출처(main.tex:33, p.2)는 c_n ≥ 0 이므로 Σ c_n n^{−1/2} 가 n = m² 인 항만의 합 이상이고, c_{m²} ≥ 1 이므로 그것이 1 + 1/2 + 1/3 + ⋯ 이상이라 발산한다고 적는다. 이 항목의 증명이 같은 길이고, 출처의 무한 합 대신 x 까지의 유한 합에서 ln(⌊√x⌋ + 1) 로 어림한다. 반례 '제곱수가 아닌 n 에서는 r(n) = 0 일 수 있다' 의 r(n) = 0 은 출처(main.tex:30, p.2)가 지수 a 가 홀수일 때 소수 p 의 기여로 0 을 드는 것과 같은 경우이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 아래 한계의 유도와 set.mm·Avigad·Veklych 근거 줄을 확인"
updated: 2026-12-17
---

:::statement
$q$는 자연수이고 $\chi$는 법 $q$의 실수값 디리클레 지표이다(주 지표여도 된다). $s$와 약수 합 $r(n)$은 [[divisor-sum-of-real-character|실수값 디리클레 지표의 약수 합]]의 것이다. 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]], 제곱근은 [[square-root-exists|제곱근의 존재]], 실수의 유한 합은 [[finite-sum-of-reals|실수의 유한 합]], $\ln$은 [[natural-logarithm|자연로그]]의 것이다. 정수 $r(n)$은 실수로 읽는다.

다음이 성립한다.

1. (조화수의 아래 어림) 모든 자연수 $K$에서
   $$
   \sum_{m=1}^{K} \frac{1}{m} > \ln(K + 1)
   $$
   이다.
2. (아래 어림) $x$가 $1 \le x$인 실수이고 $K = \lfloor \sqrt{x} \rfloor$이면 $K$는 자연수이고
   $$
   \begin{aligned}
   \sum_{n=1}^{\lfloor x \rfloor} \frac{r(n)}{\sqrt{n}} &\ge \sum_{m=1}^{K} \frac{1}{m} \\
   &> \ln(K + 1) > \frac12 \ln x
   \end{aligned}
   $$
   이다.
:::

:::english
Let $q$ be a natural number and $\chi$ a real Dirichlet character modulo $q$ (possibly principal), with $s$ and the divisor sum $r(n)$ as in the entry on the divisor sum of a real Dirichlet character.

1. (A lower bound for harmonic numbers) $\sum_{m=1}^{K} 1/m > \ln(K + 1)$ for every natural number $K$.
2. (Lower bound) If $x \ge 1$ and $K = \lfloor \sqrt{x} \rfloor$, then $K$ is a natural number and $\sum_{n=1}^{\lfloor x \rfloor} r(n)/\sqrt{n} \ge \sum_{m=1}^{K} 1/m > \ln(K + 1) > \frac12 \ln x$.
:::

## 직관

약수 합 $r(n)$은 음수가 아니므로, 합에서 아무 항이나 빼면 합이 줄거나 그대로입니다. 제곱수 $n = m^2$의 항만 남기면 $r(m^2) \ge 1$이고 $\sqrt{m^2} = m$이므로 각 항이 $1/m$ 이상이고, 남은 합은 조화수 이상입니다. 조화수는 로그처럼 자라므로 합은 $x$가 커지면 끝없이 커집니다.

이 어림은 $\chi$가 주 지표인지와 상관없이 성립합니다. 6단원의 다음 항목은 $\chi$가 주 지표가 아닐 때 같은 합을 $2\sqrt{x}$에 $L(1, \chi)$를 곱한 것으로 어림하고, 두 어림을 맞대어 $L(1, \chi) > 0$을 얻습니다.

## 증명

:::idea
(1)은 $\ln((K+2)/(K+1)) < 1/(K+1)$을 쌓는 귀납입니다. (2)는 음수가 아닌 항을 버리고 제곱수의 항만 남긴 뒤 (1)을 씁니다.
:::

:::proof
**1의 증명.** $K$에 대한 [[mathematical-induction|수학적 귀납법]]이다. [[natural-logarithm|자연로그]]의 (6)에 의해 $\ln 2 < 1$이므로 $K = 1$에서 성립한다. 어떤 $K$에서 성립한다고 하자. $y = (K + 2)/(K + 1)$은 $1$이 아닌 양의 실수이므로 자연로그의 (6)에 의해 $\ln y < y - 1 = 1/(K + 1)$이고, [[laws-of-logarithm|로그의 법칙]]의 (1)에 의해 $\ln(K + 2) = \ln(K + 1) + \ln y$이다. 따라서
$$
\begin{aligned}
&\sum_{m=1}^{K+1} \frac{1}{m} = \sum_{m=1}^{K} \frac{1}{m} + \frac{1}{K + 1} \\
&\quad > \ln(K + 1) + \ln y = \ln(K + 2)
\end{aligned}
$$
이다.

**2의 증명.** $N = \lfloor x \rfloor$로 둔다. [[rearranging-sums-over-hyperbola-region|곱이 x 이하인 쌍 위의 복소수 합]]의 (2)의 (i)에 의해 $K$는 자연수이고 $K \le \sqrt{x} < K + 1$, $K \cdot K \le x$, $K \le N$이다.

$I = \{n \in \mathbb{Z} : 1 \le n \le N\}$, $E = \{m \cdot m : m \in \mathbb{Z},\ 1 \le m \le K\}$로 둔다. $1 \le m \le K$이면 $1 \le m \cdot m \le K \cdot K \le x$이고 $m \cdot m$은 정수이므로 [[floor-function|바닥 함수]]의 (1)에 의해 $m \cdot m \le N$이다. 따라서 $E \subseteq I$이다. $I$에서의 값이 $f(n) = r(n)/\sqrt{n}$인 함수 $f$는 [[divisor-sum-of-real-character|실수값 디리클레 지표의 약수 합]]의 (4)에 의해 $r(n) \ge 0$이고 $\sqrt{n} > 0$이므로 $0$ 이상이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)의 (i)과 (5)의 (iii)에 의해
$$
\sum_{n=1}^{N} f(n) = \sum_{n \in I} f(n) \ge \sum_{n \in E} f(n)
$$
이다. $\{m \in \mathbb{Z} : 1 \le m \le K\}$에서 $E$로 가고 $m$에서의 값이 $m \cdot m$인 함수는 전사이고, $1 \le m < m'$이면 $m \cdot m < m' \cdot m'$이므로 단사이다. 유한집합 위의 합의 (3)과 (2)의 (i)에 의해
$$
\sum_{n \in E} f(n) = \sum_{m=1}^{K} \frac{r(m \cdot m)}{\sqrt{m \cdot m}}
$$
이다. [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{m \cdot m} = m$이고, 약수 합의 (4)에 의해 $r(m \cdot m) \ge 1$이므로 각 항은 $1/m$ 이상이다. [[linearity-and-order-of-finite-sums|유한 합의 선형성과 순서]]의 (3)에 의해 이 합은 $\sum_{m=1}^{K} 1/m$ 이상이다.

(1)에 의해 이 합은 $\ln(K + 1)$보다 크다. $0 < \sqrt{x} < K + 1$이므로 자연로그의 (3)에 의해 $\ln \sqrt{x} < \ln(K + 1)$이고, 로그의 법칙의 (4)에 의해 $\ln \sqrt{x} = \tfrac12 \ln x$이다. $\blacksquare$
:::

## 예시와 반례

:::example[법 4 의 지표에서 x = 9]
법 $4$의 주 지표가 아닌 지표에서 $r(1), \dots, r(9)$는 $1, 1, 0, 1, 2, 0, 0, 1, 1$입니다(약수 합 항목의 (3)과 (2)로 계산합니다. 예컨대 $5 \equiv 1 \pmod 4$이므로 $r(5) = 2$, $3 \equiv 3 \pmod 4$이므로 $r(3) = 0$). $K = \lfloor \sqrt{9} \rfloor = 3$이고 제곱수의 항은 $r(1)/1 + r(4)/2 + r(9)/3 = 1 + \tfrac12 + \tfrac13 = \tfrac{11}{6}$입니다. 전체 합은
$$
\begin{aligned}
&1 + \frac{1}{\sqrt{2}} + \frac{1}{2} + \frac{2}{\sqrt{5}} + \frac{1}{\sqrt{8}} + \frac{1}{3} \\
&\quad \approx 3.7884
\end{aligned}
$$
이고, $11/6 \approx 1.8333 > \ln 4 \approx 1.3863 > \tfrac12 \ln 9 \approx 1.0986$입니다.
:::

:::counterexample[제곱수가 아닌 n 에서는 r(n) = 0 일 수 있다]
법 $4$의 지표에서 $r(3) = 0$이므로, $r(n) \ge 1$은 모든 $n$에서 성립하지 않습니다. 증명이 제곱수의 항만 남기는 것은 이 때문입니다. 법 $3$의 지표에서도 $r(2) = 1 + s(2) = 1 - 1 = 0$입니다.
:::

## 확인 질문

:::check[(2)에서 $x$가 $1 \le x < 4$이면 어림은 무엇을 말합니까?]
$K = 1$이므로 가운데 합은 $1$이고, (2)는 $\sum_{n \le x} r(n)/\sqrt{n} \ge 1 > \ln 2 > \tfrac12 \ln x$를 말합니다. 실제로 $n = 1$의 항 $r(1) = 1$만으로 $1$이 됩니다.
:::

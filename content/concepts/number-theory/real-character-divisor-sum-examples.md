---
title: 실 지표의 약수 합의 예
title_en: Examples of Divisor Sums of Real Characters
aliases: [법 3 과 법 4 의 약수 합, 실 지표의 약수 합 계산, examples of divisor sums of real characters, divisor sums for the characters mod 3 and mod 4]
kind: proposition
field: number-theory
msc: ["11N37", "11M20"]
level: undergrad
summary: 법 3 과 법 4 의 주 지표가 아닌 지표에서 약수 합 r(1), …, r(16) 을 소수의 거듭제곱의 값과 곱셈성으로 구한다. 법 3 의 지표에서 x = 4 일 때 쌍곡선 나누기의 두 조각이 1 + 1/√3 과 1/2 이고 그 합이 r(n)/√n 의 합과 같다는 것, x = 16 일 때 제곱수의 항의 합이 25/12 라 아래 어림이 ln 5 를 넘는다는 것, 그리고 L(1, χ) 의 일반 아래 한계가 이 지표의 계산으로 얻은 한계 7/20 보다 훨씬 작다는 것을 본다.
requires: [real-number-arithmetic, order-properties-of-reals, floor-function, square-root-exists, finite-sum-of-reals, natural-logarithm, laws-of-logarithm, exponential-function, euler-phi-function, dirichlet-character, real-dirichlet-characters, dirichlet-characters-examples, dirichlet-l-value-at-one, dirichlet-l-values-examples, divisor-sum-of-real-character, rearranging-sums-over-hyperbola-region, lower-bound-for-real-character-divisor-sums, hyperbola-estimate-for-real-character, nonvanishing-for-real-characters]
proof: full
sources:
  - ref: metamath-set-mm
    loc: "set.mm:414504, dchrisum0flb (가정 dchrisum0flb.a 414499)"
    checked: original
    note: "출처의 dchrisum0flb(414504)는 실수값 디리클레 지표의 약수 합 F 가 자연수 A 에서, √A 가 자연수이면 1 이상이고 아니면 0 이상이라는 정리이고, 주석은 'lower bounded by zero everywhere and one at the squares' 이며 Shapiro 의 책의 Equation 9.4.29(p.382)라 적는다. Shapiro 의 번호는 set.mm 의 주석이 적는 것이고 확인하지 않았다. 이 항목의 (1)의 값들은 법 3 과 법 4 에서 그 정리의 두 부등식이 n ≤ 16 에서 어떻게 채워지는지 보여 준다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 아래 한계의 유도와 set.mm·Avigad·Veklych 근거 줄을 확인"
updated: 2026-12-17
---

:::statement
약수 합 $r(n)$과 $s$는 [[divisor-sum-of-real-character|실수값 디리클레 지표의 약수 합]]의 것이고, 법 $3$, $4$의 지표의 값은 [[dirichlet-characters-examples|디리클레 지표의 예]]의 (1), (2)의 것이다. $\chi_3$은 법 $3$의 주 지표가 아닌 지표, $\chi_4$는 법 $4$의 주 지표가 아닌 지표이고, 둘 다 실수값 디리클레 지표이다. $H(x)$는 [[rearranging-sums-over-hyperbola-region|곱이 x 이하인 쌍 위의 복소수 합]]의 것이다. 다음이 성립한다.

1. (약수 합의 값)
   - (i) $\chi_3$의 약수 합 $r(1), r(2), \dots, r(16)$은 차례로
     $$
     \begin{aligned}
     &1, 0, 1, 1, 0, 0, 2, 0, \\
     &1, 0, 0, 1, 2, 0, 0, 1
     \end{aligned}
     $$
     이다.
   - (ii) $\chi_4$의 약수 합 $r(1), r(2), \dots, r(16)$은 차례로
     $$
     \begin{aligned}
     &1, 1, 0, 1, 2, 0, 0, 1, \\
     &1, 2, 0, 0, 2, 0, 0, 1
     \end{aligned}
     $$
     이다.
2. (법 $3$, $x = 4$의 쌍곡선 나누기) $\chi_3$과 $x = 4$에서 [[hyperbola-estimate-for-real-character|실 지표의 약수 합과 쌍곡선 나누기]]의 (1)의 $K$, $A$, $B$는 $K = 2$, $A = 1 + 1/\sqrt{3}$, $B = 1/2$이다. 또
   $$
   \sum_{n=1}^{4} \frac{r(n)}{\sqrt{n}} = \frac32 + \frac{1}{\sqrt{3}} = A + B
   $$
   이다.
3. (법 $3$, $x = 16$의 아래 어림) $\chi_3$에서
   $$
   \begin{aligned}
   \sum_{n=1}^{16} \frac{r(n)}{\sqrt{n}} = \frac{25}{12} &+ \frac{1}{\sqrt{3}} + \frac{2}{\sqrt{7}} \\
   &+ \frac{1}{\sqrt{12}} + \frac{2}{\sqrt{13}}
   \end{aligned}
   $$
   이고, 이것은 $25/12$보다 크며 $25/12 > \ln 5 > \ln 4 = \tfrac12 \ln 16$이다.
4. (일반 아래 한계와 계산한 한계) $\varphi(3) = 2$이고, [[nonvanishing-for-real-characters|실 지표의 L(1, χ) 는 0 이 아니다]]의 (1)이 $\chi_3$에 주는 아래 한계 $1/(2\exp(15))$는 $1/32$ 이하이다. 이것은 [[dirichlet-l-values-examples|L(1, χ) 의 예]]의 (1)의 아래 한계 $7/20$보다 작다.
:::

:::english
Let $\chi_3$, $\chi_4$ be the non-principal characters modulo $3$ and $4$, with divisor sums $r(n)$.

1. (Values) (i) For $\chi_3$, $r(1), \dots, r(16)$ are $1, 0, 1, 1, 0, 0, 2, 0, 1, 0, 0, 1, 2, 0, 0, 1$. (ii) For $\chi_4$ they are $1, 1, 0, 1, 2, 0, 0, 1, 1, 2, 0, 0, 2, 0, 0, 1$.
2. (Hyperbola splitting for $\chi_3$, $x = 4$) $K = 2$, $A = 1 + 1/\sqrt{3}$, $B = 1/2$, and $\sum_{n=1}^{4} r(n)/\sqrt{n} = 3/2 + 1/\sqrt{3} = A + B$.
3. (Lower bound for $\chi_3$, $x = 16$) $\sum_{n=1}^{16} r(n)/\sqrt{n} = 25/12 + 1/\sqrt{3} + 2/\sqrt{7} + 1/\sqrt{12} + 2/\sqrt{13}$, which exceeds $25/12$, and $25/12 > \ln 5 > \ln 4 = \frac12 \ln 16$.
4. (General versus computed bound) $\varphi(3) = 2$; the lower bound $1/(2\exp(15))$ from the nonvanishing theorem is at most $1/32$, smaller than the bound $7/20$ obtained by computation.
:::

## 직관

약수 합은 소수의 거듭제곱에서의 값만 알면 곱셈성으로 모두 정해집니다. 법 $3$에서는 $2$, $5$, $11$처럼 $3$으로 나눈 나머지가 $2$인 소수가 홀수 번 들어가면 $r(n) = 0$이 되고, 법 $4$에서는 나머지가 $3$인 소수가 그런 역할을 합니다. 제곱수에서는 그런 소수도 짝수 번 들어가므로 $r(n) \ge 1$이 됩니다.

(2)는 쌍곡선 나누기가 합을 실제로 둘로 나누는 모습을, (3)은 아래 어림이 제곱수의 항만으로 얻어진다는 것을, (4)는 6단원의 일반 한계가 작은 법의 계산보다 훨씬 약하다는 것을 보여 줍니다.

## 증명

:::proof
**1의 증명.** 디리클레 지표의 예의 (1), (2)에 의해 $\chi_3$에서 $s(n)$은 $n \equiv 1, 2, 0 \pmod 3$일 때 각각 $1, -1, 0$이고, $\chi_4$에서는 $n \equiv 1, 3 \pmod 4$일 때 $1, -1$이며 짝수에서 $0$이다. $16$ 이하의 소수에서 $s$의 값은 다음과 같다.

- $\chi_3$: $s(2) = -1$, $s(3) = 0$, $s(5) = -1$, $s(7) = 1$, $s(11) = -1$, $s(13) = 1$.
- $\chi_4$: $s(2) = 0$, $s(3) = -1$, $s(5) = 1$, $s(7) = -1$, $s(11) = -1$, $s(13) = 1$.

약수 합의 (2)에 의해 $r(1) = 1$이다. 소수와 소수의 거듭제곱 $2, 3, 4, 5, 7, 8, 9, 11, 13, 16$에서는 약수 합의 (3)으로 구한다. 예컨대 $\chi_3$에서 $s(2) = -1$이므로 $r(2) = 0$, $r(4) = 1$, $r(8) = 0$, $r(16) = 1$이고, $s(7) = 1$이므로 $r(7) = 2$이며, $s(3) = 0$이므로 $r(3) = r(9) = 1$이다. $\chi_4$에서 $s(2) = 0$이므로 $r(2) = r(4) = r(8) = r(16) = 1$이고, $s(3) = -1$이므로 $r(3) = 0$, $r(9) = 1$이며, $s(5) = 1$이므로 $r(5) = 2$이다. 나머지 수 $6 = 2 \cdot 3$, $10 = 2 \cdot 5$, $12 = 4 \cdot 3$, $14 = 2 \cdot 7$, $15 = 3 \cdot 5$는 서로소인 두 수의 곱이므로 약수 합의 (2)로 $r(6) = r(2)r(3)$처럼 구한다. $\chi_3$에서 $r(6) = 0 \cdot 1$, $r(10) = 0 \cdot 0$, $r(12) = 1 \cdot 1$, $r(14) = 0 \cdot 2$, $r(15) = 1 \cdot 0$이고, $\chi_4$에서 $r(6) = 1 \cdot 0$, $r(10) = 1 \cdot 2$, $r(12) = 1 \cdot 0$, $r(14) = 1 \cdot 0$, $r(15) = 0 \cdot 2$이다.

**2의 증명.** $\sqrt{4} = 2$이므로 $K = 2$이고, $\lfloor 4/1 \rfloor = 4$, $\lfloor 4/2 \rfloor = 2$이다. 정의에 의해
$$
\begin{aligned}
A &= s(1)\Bigl(1 + \frac{1}{\sqrt{2}} + \frac{1}{\sqrt{3}} + \frac12\Bigr) \\
&\quad + \frac{s(2)}{\sqrt{2}}\Bigl(1 + \frac{1}{\sqrt{2}}\Bigr)
\end{aligned}
$$
이고, $s(1) = 1$, $s(2) = -1$이므로 $A = 1 + 1/\sqrt{3}$이다. $B$에서 $b = 1$의 안쪽 합은 $a = 3, 4$의 $s(3)/\sqrt{3} + s(4)/2 = 0 + 1/2$이고, $b = 2$의 안쪽 합은 $\lfloor 4/2 \rfloor = 2 = K$이므로 빈 합 $0$이다. 따라서 $B = 1/2$이다. (1)의 (i)에 의해 왼쪽의 합은 $1 + 0 + 1/\sqrt{3} + 1/2$이다.

**3의 증명.** (1)의 (i)에서 $r(n) \ne 0$인 $n \le 16$은 $1, 3, 4, 7, 9, 12, 13, 16$이고, 그 가운데 제곱수 $1, 4, 9, 16$의 항은 $1 + \tfrac12 + \tfrac13 + \tfrac14 = \tfrac{25}{12}$이다([[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{m \cdot m} = m$). 나머지 네 항은 양수이므로 합은 $25/12$보다 크다. [[lower-bound-for-real-character-divisor-sums|r(n)/√n 의 합의 아래 어림]]의 (1)을 $K = 4$에 쓰면 $25/12 > \ln 5$이고, [[natural-logarithm|자연로그]]의 (3)에 의해 $\ln 5 > \ln 4$이다. 로그의 법칙의 (4)에 의해 $\tfrac12 \ln 16 = \ln \sqrt{16} = \ln 4$이다.

**4의 증명.** $\gcd(1, 3) = \gcd(2, 3) = 1$이고 $\gcd(3, 3) = 3$이므로 $\varphi(3) = 2$이고, $6 \cdot 2 + 3 = 15$이다. 자연로그의 (6)을 $\exp(15)$에 쓰면 $\ln \exp(15) \le \exp(15) - 1$이고, [[exponential-function|지수함수]]의 (1)에 의해 $\ln \exp(15) = 15$이므로 $\exp(15) \ge 16$이다. 따라서 $1/(2\exp(15)) \le 1/32 < 7/20$이다. $\blacksquare$
:::

## 확인 질문

:::check[(1)의 (ii)에서 $r(n) = 0$인 $n$에는 어떤 공통점이 있습니까?]
$3, 6, 7, 11, 12, 14, 15$는 모두 $4$로 나눈 나머지가 $3$인 소수($3$, $7$, $11$)를 정확히 한 번 인수로 가집니다. 그런 소수 $p$에서는 $s(p) = -1$이므로 약수 합의 (3)의 (iii)에 의해 $r(p) = 0$이고, 곱셈성으로 $r(n)$ 전체가 $0$이 됩니다. $9 = 3^2$처럼 짝수 번 들어가면 $r(9) = 1$입니다.
:::

---
title: √n의 연분수에서 얻는 합동
title_en: Congruences from the Continued Fraction of √n
aliases: [연분수 인수분해, 연분수 방법, 수렴분수의 제곱의 나머지, CFRAC, continued fraction factorization, continued fraction method]
kind: theorem
field: number-theory
msc: ["11Y05", "11A55"]
level: undergrad
summary: 제곱수가 아닌 자연수 n 에 대하여 √n 의 수렴분수의 분자 p_{k−1} 의 제곱은 법 n 으로 (−1)^k Q_k 와 합동이고, 0 < Q_k < 2√n 이다. 곧 제곱의 나머지가 작은 수를 차례로 만든다. a_k, P_k, Q_k 는 정수의 셈만으로 구할 수 있고, 짝수 k 에서 Q_k 가 제곱수이면 제곱의 합동을 얻는다.
proof: full
requires: [prime-number, divisibility, congruence-modulo-n, real-number-arithmetic, real-order-axioms, order-properties-of-reals, power-of-a-real-number, floor-function, division-theorem, irrationality-of-square-root-of-nonsquare, continued-fraction-convergents, lagrange-continued-fraction-theorem, continued-fraction-of-square-root, square-root-convergent-norm-identity, congruence-of-squares-factoring]
sources:
  - ref: elia-continued-fractions-and-factoring
    loc: "2 Preliminaries, 첫째·둘째 항목(식 (2)), p.2–3; 넷째·다섯째 항목, p.3; 여덟째 항목, p.3; 3 Factorization, 셋째 항목, p.5"
    checked: original
    note: "출처는 c_0 = a_0, r_0 = N − a_0^2 에서 시작하는 점화식 (2) a_{m+1} = ⌊(a_0 + c_m)/r_m⌋, c_{m+1} = a_{m+1} r_m − c_m, r_{m+1} = (N − c_{m+1}^2)/r_m 으로 정수의 셈만으로 항을 구한다고 적는다. 출처의 c_m, r_m 은 이 항목의 P_{m+1}, Q_{m+1} 이고, (3)이 그 점화식이다. 여덟째 항목은 'No an or rn can be greater than 2a0' 와 'a0 − cn < rn ≤ 2a0' 를 적는다. (2)의 앞부분이다. 다섯째 항목은 ∆_m = A_m^2 − N B_m^2 을 두고 'c_{m+1} = |Ω_m| and r_{m+1} = |∆_m|' 이라고 적는데, 출처의 r_0 = N − a_0^2 = −∆_0 과 식 (2)로 계산하면 |∆_m| = r_m, |Ω_m| = c_m 이다(N = 1037 에서 ∆_1 = 49 = r_1, Ω_1 = −20, c_1 = 20). (1)의 합동은 |∆_m| = r_m 쪽과 맞는다. 3 Factorization 의 셋째 항목은 ∆ 에서 제곱수 d^2 을 찾으면 A_m^2 − N B_m^2 = d^2 에서 인수를 얻을 수 있다고 하고 이 방법을 Shanks 에게 돌린다. (4)가 이것이다."
  - ref: tordable-mapreduce-for-integer-factorization
    loc: "3 Quadratic Sieve, p.2"
    checked: original
    note: "출처는 제곱의 나머지가 작은 소수로만 이루어진 수를 찾으려고 x^2 − n 꼴의 수를 체로 거른다. 이 항목은 같은 목적의 수를 √n 의 수렴분수로 만든다. 두 길은 다르다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, $(-1)^k$는 [[power-of-a-real-number|실수의 거듭제곱]]의 것이다. 합동은 [[congruence-modulo-n|합동]]의 것이다.

**설정.** $n$을 제곱수가 아닌 자연수라 하자. $a_0$, $\sqrt{n}$의 연분수 전개의 항 $a_k$, $(0, 1, n)$에서 시작한 $\sqrt{n}$의 $P_k$, $Q_k$는 [[continued-fraction-of-square-root|√d 의 연분수]]의 설정에서 $d = n$으로 둔 것이고, $p_k$, $q_k$($k \ge -1$)는 $\sqrt{n}$의 연분수 전개의 수렴분수의 분자와 분모([[continued-fraction-convergents|수렴분수와 점화식]]의 (6))이다. 따라서 $p_{-1} = 1$, $p_0 = a_0$이고 $k \ge 1$이면 $p_k = a_k p_{k-1} + p_{k-2}$이다.

1. (합동) $0$ 이상인 모든 $k$에서 $p_{k-1}$은 정수이고
   $$
   p_{k-1}^2 \equiv (-1)^k Q_k \pmod n
   $$
   이다. $(-1)^k$는 $k$가 짝수이면 $1$, 홀수이면 $-1$이다.
2. (작은 나머지) $a_0$은 $a_0^2 < n < (a_0 + 1)^2$인 자연수이다. $0$ 이상인 모든 $k$에서 $Q_k$는 $1 \le Q_k \le 2a_0$인 정수이고 $Q_k^2 < 4n$이다. 따라서 $0 < Q_k < 2\sqrt{n}$이다.
3. (정수만으로 하는 계산) $P_0 = 0$, $Q_0 = 1$이고, $0$ 이상인 모든 $k$에서
   $$
   \begin{gathered}
   P_{k+1} = a_k Q_k - P_k, \\
   Q_{k+1} Q_k = n - P_{k+1}^2
   \end{gathered}
   $$
   이며, $a_{k+1}$은 $P_{k+1} + a_0$을 $Q_{k+1}$로 나눈 [[division-theorem|나눗셈 정리]]의 몫이다. 곧 $a_{k+1}$은 $b\,Q_{k+1} \le P_{k+1} + a_0$인 정수 $b$ 가운데 가장 큰 것이다.
4. (제곱인 나머지) $k$가 짝수이고 $Q_k = y^2$인 자연수 $y$가 있으면 $p_{k-1}^2 \equiv y^2 \pmod n$이다. 더해서 $p_{k-1} \not\equiv y$, $p_{k-1} \not\equiv -y \pmod n$이면 $1 < \gcd(p_{k-1} - y, n) < n$이다.
:::

:::english
Arithmetic and order of real numbers are those of the entries on the arithmetic of real numbers, the order axioms and the properties of order, and $(-1)^k$ is that of the entry on powers of a real number. Congruences are those of the entry on congruence.

**Setting.** Let $n$ be a natural number that is not a perfect square. $a_0$, the terms $a_k$ of the continued fraction expansion of $\sqrt{n}$, and $P_k$, $Q_k$ of $\sqrt{n}$ starting from $(0, 1, n)$ are those of the setting of the entry on the continued fraction of $\sqrt{d}$ with $d = n$, and $p_k$, $q_k$ ($k \ge -1$) are the numerators and denominators of the convergents of the continued fraction expansion of $\sqrt{n}$ ((6) of the entry on convergents and recurrences). Thus $p_{-1} = 1$, $p_0 = a_0$, and $p_k = a_k p_{k-1} + p_{k-2}$ for $k \ge 1$.

1. (Congruence) For every $k \ge 0$, $p_{k-1}$ is an integer and
   $$
   p_{k-1}^2 \equiv (-1)^k Q_k \pmod n.
   $$
   Here $(-1)^k$ is $1$ if $k$ is even and $-1$ if $k$ is odd.
2. (Small residues) $a_0$ is the natural number with $a_0^2 < n < (a_0 + 1)^2$. For every $k \ge 0$, $Q_k$ is an integer with $1 \le Q_k \le 2a_0$ and $Q_k^2 < 4n$; that is, $0 < Q_k < 2\sqrt{n}$.
3. (Computation with integers only) $P_0 = 0$, $Q_0 = 1$, and for every $k \ge 0$
   $$
   \begin{gathered}
   P_{k+1} = a_k Q_k - P_k, \\
   Q_{k+1} Q_k = n - P_{k+1}^2,
   \end{gathered}
   $$
   and $a_{k+1}$ is the quotient in the division theorem of $P_{k+1} + a_0$ by $Q_{k+1}$; that is, $a_{k+1}$ is the largest integer $b$ with $b\,Q_{k+1} \le P_{k+1} + a_0$.
4. (Square residues) If $k$ is even and $Q_k = y^2$ for a natural number $y$, then $p_{k-1}^2 \equiv y^2 \pmod n$. If moreover $p_{k-1} \not\equiv y$ and $p_{k-1} \not\equiv -y \pmod n$, then $1 < \gcd(p_{k-1} - y, n) < n$.
:::

## 직관

수렴분수 $p_{k-1}/q_{k-1}$는 $\sqrt{n}$에 아주 가까우므로 $p_{k-1}^2$은 $n q_{k-1}^2$에 아주 가깝습니다. 그 차가 바로 $\pm Q_k$이고, (2)에 의해 $2\sqrt{n}$보다 작습니다. 법 $n$으로 보면 $p_{k-1}^2$의 나머지가 $n$에 비해 아주 작은 수(또는 그 음수)가 되는 것입니다. 아무 $x$를 제곱해서는 나머지가 $n$ 정도의 크기인 것이 보통이므로, 작은 나머지는 작은 소수로만 이루어질 가능성이 더 큽니다. 이것이 [[square-product-from-exponent-vectors|지수 벡터로 제곱수인 곱 찾기]]에 넣을 수를 연분수로 만드는 까닭입니다. 다만 이 항목은 그 가능성이 얼마인지는 말하지 않습니다.

계산은 정수만으로 됩니다((3)). $\sqrt{n}$이 무리수여도 $a_{k+1}$을 정하는 데 필요한 것은 $\sqrt{n}$의 정수 부분 $a_0$뿐이기 때문입니다. $p_{k-1}$도 점화식을 법 $n$으로 줄여 가며 구하면 되므로 큰 수를 다룰 필요가 없습니다.

$k$가 홀수이면 합동의 오른쪽이 $-Q_k$입니다. (4)를 짝수 $k$에서만 말하는 까닭입니다.

## 증명

:::idea
(1)은 노름 등식 $p_{k-1}^2 - n q_{k-1}^2 = (-1)^k Q_k$를 법 $n$으로 본 것이다. (2)는 $Q_k \le 2a_0$과 $a_0 < \sqrt{n}$이다. (3)의 마지막 부분은 $\sqrt{n}$ 대신 $a_0$을 써도 바닥이 같다는 것이다.
:::

:::hint
(3)에서 정수 $c$가 $c \le \sqrt{n}$을 만족하면 $c \le a_0$인가?
:::

:::proof
(K7)은 [[real-number-arithmetic|실수의 계산 법칙]]의 것이고, 정수는 실수로 본다. (Z1)은 [[prime-number|소수]]의 진술의 것이다. 설정에서 $a_0$은 [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (3)의 $m < \sqrt{n} < m + 1$인 자연수 $m$이고, 같은 항목의 (3)에 의해 $a_0^2 < n < (a_0 + 1)^2$이다. 이것이 (2)의 첫 문장이다. $k \ge 1$에서 $a_k$는 자연수이므로([[continued-fraction-of-square-root|√d 의 연분수]]의 설정에서 전개는 무한 단순 연분수이다) 수렴분수와 점화식의 (6)의 마지막 문장에 의해 $k \ge -1$에서 $p_k$, $q_k$는 정수이다. $(-1)^k$의 값은 [[power-of-a-real-number|실수의 거듭제곱]]의 (5)이다.

**(1)** [[square-root-convergent-norm-identity|√d 의 수렴분수와 노름 등식]]의 (1)에 의해 $0$ 이상인 모든 $k$에서 $p_{k-1}^2 - n q_{k-1}^2 = (-1)^k Q_k$이다. 따라서 $p_{k-1}^2 - (-1)^k Q_k = n q_{k-1}^2$이고, $q_{k-1}^2$이 정수이므로 $n$이 $p_{k-1}^2 - (-1)^k Q_k$를 나눈다([[divisibility|나누어떨어짐]]). 곧 합동이 성립한다.

**(2)** √d 의 수렴분수와 노름 등식의 (2)에 의해 $Q_0 = 1$이고 $k \ge 1$이면 $1 \le Q_k \le 2a_0$이다. $a_0 \ge 1$이므로 $1 \le 2a_0$이고 $k = 0$에서도 $1 \le Q_0 \le 2a_0$이다. $0 < Q_k \le 2a_0$이므로 [[order-properties-of-reals|실수의 순서의 성질]]에 의해 $Q_k^2 \le (2a_0)^2 = 4a_0^2 < 4n$이다. $0 \le Q_k$와 $0 \le 2\sqrt{n}$에서 $Q_k^2 < 4n = (2\sqrt{n})^2$이므로 $Q_k < 2\sqrt{n}$이다(음이 아닌 두 실수에서 제곱의 순서는 수의 순서와 같다).

**(3)** 앞의 두 등식은 [[lagrange-continued-fraction-theorem|라그랑주의 연분수 정리]]의 (2)를 $D = n$, $(P_0, Q_0) = (0, 1)$에 쓴 것이다. 같은 항목의 (2)를 $k + 1$에 쓰면
$$
a_{k+1} = \left\lfloor \frac{P_{k+1} + \sqrt{n}}{Q_{k+1}} \right\rfloor
$$
이다. $Q = Q_{k+1}$, $P = P_{k+1}$이라 쓰자. (2)에 의해 $Q \ge 1$이다. 정수 $b$에 대하여 $bQ \le P + \sqrt{n}$인 것과 $bQ \le P + a_0$인 것이 같음을 보인다. $a_0 < \sqrt{n}$이므로 뒤의 것이면 앞의 것이다. 앞의 것이 성립하면 $c = bQ - P$는 $c \le \sqrt{n} < a_0 + 1$인 정수이므로 (Z1)에 의해 $c \le a_0$이고, 뒤의 것이 성립한다.

[[floor-function|바닥 함수]]의 (1)의 (i)에 의해 정수 $b$가 $b \le a_{k+1}$인 것은 정확히 $b \le (P + \sqrt{n})/Q$일 때, 곧 ($Q > 0$이므로) $bQ \le P + \sqrt{n}$일 때이다. 앞 문단에 의해 이것은 $bQ \le P + a_0$일 때, 곧 $b \le (P + a_0)/Q$일 때이고, 다시 바닥 함수의 (1)의 (i)에 의해 $b \le \lfloor (P + a_0)/Q \rfloor$일 때이다. 모든 정수 $b$에서 두 조건이 같으므로 $b = a_{k+1}$과 $b = \lfloor (P + a_0)/Q \rfloor$을 넣으면 두 정수는 서로 이하이고 같다. 바닥 함수의 (4)에 의해 이것은 $P + a_0$을 $Q$로 나눈 몫이고, 바닥 함수의 (1)에 의해 $bQ \le P + a_0$인 가장 큰 정수 $b$이다.

**(4)** $k$가 짝수이면 $(-1)^k = 1$이므로 (1)에 의해 $p_{k-1}^2 \equiv Q_k = y^2 \pmod n$이다. 나머지는 [[congruence-of-squares-factoring|제곱의 합동에서 얻는 인수]]의 (1)이다.
:::

## 예시와 반례

:::example[$n = 1037$의 처음 몇 단계]
$32^2 = 1024 < 1037 < 1089 = 33^2$이므로 $a_0 = 32$이고 $2a_0 = 64$입니다. (3)으로 계산하면 다음과 같습니다. 마지막 열은 $p_{k-1}$을 $1037$로 나눈 나머지입니다.

| $k$ | $P_k$ | $Q_k$ | $a_k$ | $p_{k-1}$의 나머지 |
|---|---|---|---|---|
| $0$ | $0$ | $1$ | $32$ | $1$ |
| $1$ | $32$ | $13$ | $4$ | $32$ |
| $2$ | $20$ | $49$ | $1$ | $129$ |
| $3$ | $29$ | $4$ | $15$ | $161$ |
| $4$ | $31$ | $19$ | $3$ | $470$ |
| $5$ | $26$ | $19$ | $3$ | $534$ |
| $6$ | $31$ | $4$ | $15$ | $1035$ |

예를 들어 $P_2 = 4 \cdot 13 - 32 = 20$, $Q_2 = (1037 - 400)/13 = 49$이고, $a_2$는 $20 + 32 = 52$를 $49$로 나눈 몫 $1$입니다. $Q_k$는 모두 $64$ 이하입니다. $k = 2$에서 $129^2 = 16641 = 16 \cdot 1037 + 49$이고 $49 = 7^2$입니다. $129$는 $\pm 7$과 합동이 아니므로 (4)에 의해 $\gcd(129 - 7, 1037) = \gcd(122, 1037) = 61$이고, $1037 = 17 \cdot 61$입니다. 홀수인 $k = 3$에서는 $161^2 = 25921 = 25 \cdot 1037 - 4$로, 나머지가 $-Q_3$입니다.
:::

:::counterexample[제곱인 $Q_k$에서 약수가 나오지 않는 경우]
위의 표에서 $k = 6$도 짝수이고 $Q_6 = 4 = 2^2$입니다. 그러나 $p_5$의 나머지는 $1035 \equiv -2 \pmod{1037}$이어서 $p_5 \equiv -y$이고, $\gcd(1035 - 2, 1037) = 1$입니다. (4)의 뒷부분의 가정은 빼면 결론이 거짓일 수 있습니다.
:::

## 확인 질문

:::check[$n = 1037$에서 $k = 1$의 합동은 무엇입니까?]
$p_0 = 32$이고 $Q_1 = 13$이므로 $32^2 \equiv -13 \pmod{1037}$입니다. 실제로 $1024 = 1037 - 13$입니다. $k = 1$은 홀수이므로 오른쪽에 $-1$이 붙습니다.
:::

:::check[(2)에서 $Q_k \le 2a_0$은 $Q_k < 2\sqrt{n}$보다 강한 말입니까?]
더 강할 수 있습니다. $a_0 < \sqrt{n}$이므로 $2a_0 < 2\sqrt{n}$이어서 앞의 것이면 뒤의 것입니다. 거꾸로는 아닙니다. $n = 1060$이면 $a_0 = 32$이고 $65^2 = 4225 < 4240 = 4n$이므로 $65 < 2\sqrt{1060}$입니다. 곧 $2\sqrt{n}$보다 작은 정수에는 $65$가 들지만 $2a_0 = 64$입니다. $n = 1037$에서는 $4n = 4148 < 65^2$이어서 두 범위가 같습니다.
:::

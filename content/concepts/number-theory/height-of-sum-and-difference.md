---
title: 합과 차의 높이
title_en: Heights of the Sum and the Difference
aliases: [합의 높이의 어림, 평행사변형 법칙의 위쪽 어림, height of a sum of points, upper bound for the height of P + Q, approximate parallelogram law]
kind: lemma
field: number-theory
msc: ["11G50", "11G05"]
level: undergrad
proof: full
summary: 정수 계수 타원곡선의 두 유리점 P, Q 에서 P + Q 와 P − Q 의 높이의 곱이, a 와 b 만으로 정해지는 상수에 P 와 Q 의 높이의 제곱을 곱한 것 이하임을 보인다. 따라서 Q 를 고정하면 P + Q 의 높이는 P 의 높이의 제곱의 상수배 이하이다.
requires: [greatest-common-divisor, prime-number, common-divisor-divides-gcd, absolute-value, triangle-inequality, order-properties-of-reals, rational-numbers-field, ring-homomorphism, unique-factorization-domain, euclidean-domain, euclidean-domain-is-a-ufd, divisibility-in-integral-domains, universal-property-of-field-of-fractions, height-of-a-rational-number, height-of-a-rational-point, elliptic-curve, points-of-an-elliptic-curve, group-law-on-elliptic-curve, x-coordinates-of-sum-and-difference]
sources:
  - ref: li-mordell-weil
    loc: "2.2절 The Descent Procedure and Height Function on Q, Lemma 2.2.1 (a) 와 그 증명, p.17–18; 2.4절 Heights on Elliptic Curves, Theorem 2.4.1 과 그 증명, p.27–29, Corollary 1 (a), p.30"
    checked: original
    note: "(3)의 부등식에 로그를 취하면 Lemma 2.2.1 (a)의 h_x(P + P₀) ≤ 2h_x(P) + C₁ 꼴이 되고, (2)의 부등식에 로그를 취하면 Theorem 2.4.1 의 h_f(P + Q) + h_f(P − Q) = 2h_f(P) + 2h_f(Q) + O(1) 의 한쪽 부등식이 된다. (a)의 출처 증명은 P 와 P₀ 의 좌표를 분모가 d² 과 d³ 인 분수로 적고 x(P + P₀) 의 분자와 분모를 직접 어림하며, 상수가 P₀ 에도 달려 있다. (a)의 증명의 마지막 식(p.18) H(x(P + P₀)) ≤ C₁max{|a|², |d|⁴} = C₁H(x(P)) 에서 가운데의 최댓값은 H(x(P)) 의 제곱이다. 이 항목은 Theorem 2.4.1 의 증명처럼 P + Q 와 P − Q 의 x좌표를 한꺼번에 다루고, 상수를 a 와 b 의 식으로 적는다. (1)은 그 증명이 p.29 에서 쓰는 h(α₁) + h(α₂) − log 4 ≤ h([1, α₁ + α₂, α₁α₂]) 의 로그를 취하기 전의 꼴에 해당하고, 상수가 4 대신 2 이다. (2)에서 (3)을 얻는 길은 출처의 Corollary 1 (a)와 같다. 출처는 P − Q 의 높이가 0 이상이라는 것을 써서 h_f(P + Q) ≤ 2h_f(P) + O(1) 을 얻는다. 확인 질문 '증명의 정수 k 의 절댓값이 크면 부등식은 어떻게 될까요?'의 답은 출처가 p.17 에서 분자와 분모의 약분은 높이를 줄이기만 한다고 적는 것과 같은 내용이다."
  - ref: mathlib4-elliptic-curves
    loc: "정리 approx_parallelogram_law, Height/EllipticCurve.lean:81–94; 보조정리 abs_logHeight_sym2x_sub_le, Height/EllipticCurve.lean:51–61; 정리 CommGroup.fg_of_descent', Descent.lean:131–154"
    checked: original
    note: "출처는 로그 높이 h 에서 |h(P + Q) + h(P − Q) − 2(h(P) + h(Q))| ≤ C 인 상수 C 가 있다고 진술하고, 주석에서 'approximate parallelogram law' 라 부른다. (2)는 그 위쪽 부등식에 해당한다. (1)은 두 x좌표의 비에서 만든 세쌍의 로그 높이를 두 로그 높이의 합과 비교하는 보조정리 abs_logHeight_sym2x_sub_le 의 한쪽 부등식에 해당한다. (2)에서 (3)을 얻는 것처럼 한 점의 높이만의 부등식을 끌어내는 일은 fg_of_descent' 의 증명(Descent.lean:153)에 있다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$a$, $b$가 정수이고 $(a, b)$가 [[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위의 [[elliptic-curve|타원곡선]]이라 하자. $E_{a,b}(\mathbb{Q})$, $\mathbf{o}$, 좌표를 갖는 점은 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것, 덧셈과 $P - Q$는 [[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 것, 점의 높이 $H(P)$는 [[height-of-a-rational-point|유리점의 높이]]의 것이다. $|\cdot|$와 두 수의 최대는 [[absolute-value|절댓값]]의 것이다. 자연수 $C_0$을
$$
C_0 = 4(1 + |a| + |b|)^2
$$
으로 정한다.

1. (세 수로 어림하기) $A$, $B$, $C$, $D$가 실수이면
   $$
   \begin{aligned}
   &\max\{|A|, |B|\} \\
   &\qquad \cdot \max\{|C|, |D|\} \le 2K
   \end{aligned}
   $$
   이다. 여기서 $K$는 세 수 $|BD|$, $|AD + BC|$, $|AC|$ 가운데 가장 큰 것이다.
2. (합과 차의 높이의 곱) 모든 $P, Q \in E_{a,b}(\mathbb{Q})$에 대하여
   $$
   \begin{aligned}
   &H(P + Q)\,H(P - Q) \\
   &\qquad \le 2C_0\,H(P)^2 H(Q)^2
   \end{aligned}
   $$
   이다. $P$나 $Q$가 $\mathbf{o}$이거나 $Q = P$, $Q = -P$인 경우도 포함한다.
3. (합의 높이) 모든 $P, Q \in E_{a,b}(\mathbb{Q})$에 대하여 $H(P + Q)$와 $H(P - Q)$는 모두 $2C_0\,H(P)^2 H(Q)^2$ 이하이다.
:::

:::english
Let $a$, $b$ be integers such that $(a, b)$ is an elliptic curve over the field $\mathbb{Q}$ of rational numbers. $E_{a,b}(\mathbb{Q})$, $\mathbf{o}$ and points with coordinates are as in the entry on the points of an elliptic curve, addition and $P - Q$ are as in the entry on the group law, and the height $H(P)$ of a point is as in the entry on the height of a rational point. $|\cdot|$ and the maximum of two numbers are as in the entry on absolute values. Define the natural number $C_0$ by
$$
C_0 = 4(1 + |a| + |b|)^2.
$$

1. (Estimate by three numbers) If $A$, $B$, $C$, $D$ are real numbers, then
   $$
   \begin{aligned}
   &\max\{|A|, |B|\} \\
   &\qquad \cdot \max\{|C|, |D|\} \le 2K.
   \end{aligned}
   $$
   Here $K$ is the largest of the three numbers $|BD|$, $|AD + BC|$, $|AC|$.
2. (Product of the heights of the sum and the difference) For all $P, Q \in E_{a,b}(\mathbb{Q})$,
   $$
   \begin{aligned}
   &H(P + Q)\,H(P - Q) \\
   &\qquad \le 2C_0\,H(P)^2 H(Q)^2.
   \end{aligned}
   $$
   This includes the cases where $P$ or $Q$ is $\mathbf{o}$ and where $Q = P$ or $Q = -P$.
3. (Height of the sum) For all $P, Q \in E_{a,b}(\mathbb{Q})$, both $H(P + Q)$ and $H(P - Q)$ are at most $2C_0\,H(P)^2 H(Q)^2$.
:::

## 직관

두 점을 더하면 좌표가 얼마나 복잡해질까요? 이 항목은 위쪽 한계를 줍니다. 점 $Q$를 하나 정해 두고 $P$를 바꾸면, $P + Q$의 높이는 $P$의 높이의 제곱에 상수를 곱한 것을 넘지 못합니다. 숫자의 길이로 말하면, 더하기 한 번에 길이가 많아야 두 배쯤에 상수만큼 더해집니다.

$P + Q$의 $x$좌표 하나만 보고 어림하려면 $y$좌표가 끼어들고, $P = \pm Q$이거나 $\mathbf{o}$가 나오는 경우를 따로 다루어야 합니다. $P + Q$와 $P - Q$를 함께 보면 두 불편이 다 사라집니다. 두 $x$좌표의 분모의 곱, 합의 분자, 곱의 분자는 $P$와 $Q$의 $x$좌표의 다항식이기 때문입니다. 그 값은 어렵지 않게 어림할 수 있습니다.

남는 일은 세 수의 크기에서 원래 두 점의 높이를 되찾는 것입니다. 이것이 (1)입니다. $AD$와 $BC$가 둘 다 큰데 서로 지워져 $AD + BC$가 작을 수도 있습니다. 하지만 그때는 $AC$와 $BD$의 곱이 $AD$와 $BC$의 곱과 같으므로 $AC$와 $BD$ 가운데 하나는 큽니다.

## 증명

:::idea
서로소인 정수로 적은 $x$좌표의 비를 쓴다. $\mathbb{Z}$가 유일 인수분해 정역이므로, 합과 차에서 나오는 세 수의 절댓값은 $P$와 $Q$의 비로 만든 세 식의 절댓값 이하이다. 세 식은 삼각부등식으로 어림한다.
:::

:::hint
(1)에서 왼쪽이 $|AD|$이면 $|BC|$가 $|AD|$의 반 이하인 경우와 아닌 경우로 나눕니다.
:::

:::hint
$|f|, |g| \le H(P)$이고 $|f'|, |g'| \le H(Q)$이면, $ff'$, $fg'$, $f'g$, $gg'$의 절댓값은 모두 $H(P)H(Q)$ 이하입니다.
:::

:::proof
**(1)의 증명.** [[absolute-value|절댓값]]의 (10)에 의해 왼쪽은 $|A||C|$, $|A||D|$, $|B||C|$, $|B||D|$ 가운데 하나이고, 절댓값의 (4)에 의해 이것은 차례로 $|AC|$, $|AD|$, $|BC|$, $|BD|$이다. $|AC|$나 $|BD|$이면 그것은 $K$ 이하이고 $K \ge 0$이므로 $2K$ 이하이다.

왼쪽이 $|AD|$라 하자. $|BC| \le |AD|/2$이면 [[triangle-inequality|삼각부등식]]의 2에 의해
$$
\begin{aligned}
|AD + BC| &\ge |AD| - |BC| \\
&\ge |AD|/2
\end{aligned}
$$
이므로 $|AD| \le 2K$이다. $|BC| > |AD|/2$라 하자. $|AD| = 0$이면 $0 \le 2K$이다. $|AD| > 0$이면
$$
\begin{aligned}
|AC|\,|BD| &= |AD|\,|BC| \\
&> |AD|^2/2 \\
&> (|AD|/2)^2
\end{aligned}
$$
이다. $|AC|$와 $|BD|$가 모두 $|AD|/2$ 이하이면 그 곱은 $(|AD|/2)^2$ 이하여서([[order-properties-of-reals|실수의 순서의 성질]]의 (11)) 모순이므로, 둘 가운데 하나는 $|AD|/2$보다 크다. 따라서 $|AD| \le 2K$이다.

왼쪽이 $|BC|$이면 $(A, B)$와 $(C, D)$의 이름을 서로 바꾼다. $K$는 그대로이고 $|BC|$가 $|AD|$의 자리에 오므로 앞의 경우가 된다.

**(2)의 증명.** [[height-of-a-rational-point|유리점의 높이]]의 (2)에 의해 $P$, $Q$, $P + Q$, $P - Q$의 $x$좌표의 비 $(f, g)$, $(f', g')$, $(A, B)$, $(C, D)$를 각각 최대공약수가 $1$인 두 정수로 잡을 수 있고,
$$
\begin{gathered}
H(P) = \max\{|f|, |g|\}, \\
H(Q) = \max\{|f'|, |g'|\}, \\
H(P + Q) = \max\{|A|, |B|\}, \\
H(P - Q) = \max\{|C|, |D|\}
\end{gathered}
$$
이다. [[x-coordinates-of-sum-and-difference|합과 차의 x좌표]]의 세 식 $U$, $V$, $W$는 정수이고, 그 (4)에 의해 $BD = cU$, $AD + BC = cV$, $AC = cW$인 $0$이 아닌 유리수 $c$가 있다.

*약분.* [[euclidean-domain|유클리드 정역]]의 (2)와 [[euclidean-domain-is-a-ufd|유클리드 정역은 유일 인수분해 정역이다]]의 (2)에 의해 $\mathbb{Z}$는 [[unique-factorization-domain|유일 인수분해 정역]]이다. 모든 유리수는 정수의 몫이므로, 포함 관계로 정한 [[ring-homomorphism|환 준동형]] $j : \mathbb{Z} \to \mathbb{Q}$에 대하여 $(\mathbb{Q}, j)$는 [[universal-property-of-field-of-fractions|분수체의 보편 성질]]의 (4)의 뜻으로 $\mathbb{Z}$의 분수체 꼴의 쌍이다. $\mathbb{Z}$의 기약원 $\pi$가 $A$와 $B$를 함께 나눈다면, [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (9)의 (iii)에 의해 $\pi$나 $-\pi$는 [[prime-number|소수]]이고, 그 소수가 $\gcd(A, B) = 1$을 나누어([[common-divisor-divides-gcd|공약수는 최대공약수를 나눈다]]의 1) 모순이다. $C$와 $D$도 그렇다. 그러므로 합과 차의 x좌표의 (6)의 (ii)에 의해 $U = kBD$, $V = k(AD + BC)$, $W = kAC$인 $0$이 아닌 정수 $k$가 있다. $|k| \ge 1$이므로
$$
\begin{aligned}
|BD| &\le |U|, \\
|AD + BC| &\le |V|, \\
|AC| &\le |W|
\end{aligned}
$$
이다.

*세 식의 어림.* $h = H(P)H(Q)$라 하자. $ff'$, $fg'$, $f'g$, $gg'$의 절댓값은 모두 $h$ 이하이다. 따라서 삼각부등식의 1과 3에 의해
$$
\begin{aligned}
|fg' - f'g| &\le 2h, \\
|fg' + f'g| &\le 2h, \\
|ff' \pm agg'| &\le (1 + |a|)h
\end{aligned}
$$
이고
$$
\begin{aligned}
|U| &\le 4h^2, \\
|V| &\le 4(1 + |a|)h^2 + 4|b|h^2, \\
|W| &\le (1 + |a|)^2h^2 + 8|b|h^2
\end{aligned}
$$
이다. $s = 1 + |a|$라 하면 $s \ge 1$이고 $C_0 = 4(s + |b|)^2 = 4s^2 + 8s|b| + 4|b|^2$이다. 이 수는 $4$ 이상이고, $4s + 4|b|$ 이상이며($s \le s^2$이고 $|b| \le s|b|$), $s^2 + 8|b|$ 이상이다. 따라서 $|U|$, $|V|$, $|W|$는 모두 $C_0h^2$ 이하이다.

*마무리.* $|BD|$, $|AD + BC|$, $|AC|$ 가운데 가장 큰 것은 $C_0h^2$ 이하이므로 (1)에 의해 $H(P + Q)H(P - Q) \le 2C_0h^2 = 2C_0H(P)^2H(Q)^2$이다.

**(3)의 증명.** 유리점의 높이의 (1)에 의해 $H(P + Q) \ge 1$이고 $H(P - Q) \ge 1$이므로, 두 수는 각각 곱 $H(P + Q)H(P - Q)$ 이하이다. (2)를 쓴다.
:::

## 예시와 반례

:::example[y² = x³ + 1 에서 (2, 3) 과 (0, 1)]
$P = (2, 3)$, $Q = (0, 1)$이면 $P + Q = (-1, 0)$이고 $P - Q = (2, -3)$입니다. 비를 $(2, 1)$, $(0, 1)$, $(-1, 1)$, $(2, 1)$로 잡으면 $U = 4$, $V = 4$, $W = -8$이고 $BD = 1$, $AD + BC = 1$, $AC = -2$입니다. 증명의 $k$는 $4$입니다. 높이의 곱은 $1 \cdot 2 = 2$이고, $C_0 = 4 \cdot 2^2 = 16$이므로 (2)의 오른쪽은 $2 \cdot 16 \cdot 4 \cdot 1 = 128$입니다.
:::

:::example[Q = 𝐨 이거나 Q = P 일 때]
$Q = \mathbf{o}$이면 (2)는 $H(P)^2 \le 2C_0H(P)^2$입니다. $Q = P$이면 $P - Q = \mathbf{o}$이므로 (2)는 $H(2 \cdot P) \le 2C_0H(P)^4$입니다. 두 배를 하면 높이는 많아야 네제곱의 상수배입니다. $y^2 = x^3 - 25x$의 $P = (-4, 6)$에서 $2 \cdot P$의 $x$좌표는 $1681/144$이므로 $H(2 \cdot P) = 1681$이고, $H(P)^4 = 256$, $C_0 = 2704$입니다.
:::

:::counterexample[(1)에서 가운데 수를 뺄 때]
$K$를 $|BD|$와 $|AC|$ 가운데 큰 것으로만 잡으면 (1)은 성립하지 않습니다. $A = D = 10$, $B = C = 1$이면 $|BD| = |AC| = 10$이지만 왼쪽은 $10 \cdot 10 = 100$입니다. 이때 $AD + BC = 101$이 큰 수를 맡습니다.
:::

:::counterexample[높이의 곱만으로 어림할 때]
$H(P + Q)$는 $H(P)H(Q)$ 이하라고 할 수 없습니다. $y^2 = x^3 - 25x$의 $P = (-4, 6)$과 $Q = (0, 0)$에서 $H(P)H(Q) = 4$이지만, $P + Q = (25/4, 75/8)$의 높이는 $25$입니다.
:::

## 확인 질문

:::check[P + Q = (25/4, 75/8) 을 직접 계산해 보세요.]
$P = (-4, 6)$, $Q = (0, 0)$의 기울기는 $\lambda = \frac{0 - 6}{0 + 4} = -\frac{3}{2}$입니다. $x_3 = \frac{9}{4} + 4 - 0 = \frac{25}{4}$이고 $y_3 = -6 + \frac{3}{2}\left(\frac{25}{4} + 4\right) = -6 + \frac{123}{8} = \frac{75}{8}$입니다.
:::

:::check[증명의 정수 k 의 절댓값이 크면 부등식은 어떻게 될까요?]
$|BD| = |U|/|k|$처럼 왼쪽의 세 수가 더 작아지므로 부등식은 더 여유 있게 성립합니다. 위에서 어림할 때는 약분이 많이 될수록 이롭습니다. 그래서 $k$의 크기를 몰라도 됩니다. 아래에서 어림할 때는 사정이 반대입니다.
:::

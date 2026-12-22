---
title: 나겔–루츠 정리
title_en: Nagell–Lutz Theorem
aliases: [나겔-루츠 정리, 루츠–나겔 정리, Nagell-Lutz theorem, Lutz-Nagell theorem, 유리 꼬임점의 판정]
kind: theorem
field: number-theory
msc: ["11G05"]
level: undergrad
proof: full
summary: 정수 a, b 에 대한 타원곡선 y² = x³ + ax + b 에서 무한원점이 아닌 유리 꼬임점 (x, y) 는 두 좌표가 정수이고, y = 0 이거나 y² 이 4a³ + 27b² 을 나눈다. 이런 정수점은 유한 개이므로 꼬임점은 유한 개이고, 꼬임점인지는 배수를 유한 번 계산해 판정할 수 있다.
requires: [divisibility, finite-set, adding-or-removing-an-element, subset-of-finite-set, pigeonhole-principle, number-of-elements-is-unique, number-of-elements-of-finite-vector-space, prime-number, absolute-value, triangle-inequality, rational-numbers-field, order-of-an-element, elliptic-curve, points-of-an-elliptic-curve, group-law-on-elliptic-curve, doubling-formula, points-of-order-three, group-law-examples, torsion-points-are-integral]
sources:
  - ref: mondal-chalil-banerjee-nagell-lutz
    loc: "1절 Introduction and statement of results, 첫 두 문단과 Theorem 1, p.1–2; 2절, Proposition 1, p.7; 3.1절 Torsion of a family of elliptic curves over Q(i), p.14"
    checked: original
    note: "출처는 류수가 1 인 허이차 수체로 넓힌 꼴(Theorem 1, 'Extended Nagell-Lutz Theorem')을 진술하고, 유리수의 경우를 'The Nagell-Lutz theorem' 이라 부른다. Theorem 1 은 2-꼬임점이 아닌 꼬임점의 두 좌표가 ℤ(√D) 에 속한다는 것이고, Proposition 1 은 정수환 𝒪_K 에 속한다는 것이다. y² 이 4a³ + 27b² 을 나눈다는 부분은 Theorem 1 과 Proposition 1 의 진술에 들어 있지 않은데, 3.1절은 ℚ(i) 위의 곡선 y² = x³ + (a + ib)x 에 'By the Nagell-Lutz theorem proved in the previous section' 이라며 y² ∣ 4(a + ib)³ 을 쓴다. 이 항목은 앞부분을 앞 항목 '꼬임점의 좌표는 정수'의 (2)로 인용하고, 뒷부분은 배점 공식과 다항식의 항등식으로 보인다. p.1 은 이 정리가 'a finite set of possibilities' 를 준다고 적으며, 이것은 (2)에 해당한다."
  - ref: li-mordell-weil
    loc: "2.2절 The Descent Procedure and Height Function on Q, Sublemma 2.2.1, p.18"
    checked: original
    note: "(1)의 증명에 쓰는 항등식 (3x² + 4a)ψ(x) − (3x³ − 5ax − 27b)f(x) = 4a³ + 27b² 은 이 보조정리의 첫째 항등식에서 Z = 1 로 두고 4 로 나눈 것이다. 출처는 이 항등식을 높이의 어림에 쓴다."
  - ref: dalawat-congruent-numbers
    loc: "§6 Elliptic curves : results and conjectures, p.14 의 마지막 문단"
    checked: original
    note: "출처는 주어진 E 에서 E(ℚ) 의 꼬임 부분군은 'easy to determine (É. Lutz)' 라고 증명 없이 적는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$a$, $b$가 정수이고 $(a, b)$가 [[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위의 [[elliptic-curve|타원곡선]]이라 하자. $D = 4a^3 + 27b^2$으로 두면 $D$는 $0$이 아닌 정수이다. $E_{a,b}(\mathbb{Q})$, $\mathbf{o}$, 좌표를 갖는 점은 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것, 덧셈군과 정수배는 [[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 것, 꼬임점과 $E_{a,b}(\mathbb{Q})_{\mathrm{tor}}$는 [[torsion-points-are-integral|꼬임점의 좌표는 정수]]의 것이다.

$\mathbf{o}$와, 다음 두 조건을 만족하는 좌표를 갖는 점 $(x, y) \in E_{a,b}(\mathbb{Q})$ 전체로 이루어진 집합을 $L_{a,b}$로 쓴다.

- $x$와 $y$가 정수이다.
- $y = 0$이거나 $y^2 \mid D$이다([[divisibility|나누어떨어짐]]).

다음이 성립한다.

1. (나겔–루츠 정리) $E_{a,b}(\mathbb{Q})_{\mathrm{tor}} \subseteq L_{a,b}$이다. 곧 $(x, y)$가 좌표를 갖는 꼬임점이면 $x$와 $y$는 정수이고, $y = 0$이거나 $y^2$이 $4a^3 + 27b^2$을 나눈다.
2. (유한성) $L_{a,b}$는 [[finite-set|유한집합]]이다. 따라서 $E_{a,b}(\mathbb{Q})_{\mathrm{tor}}$는 유한군이다.
3. (판정) $M = |L_{a,b}|$를 원소의 개수([[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]])라 하자. $P \in E_{a,b}(\mathbb{Q})$에 대하여 다음 세 조건은 서로 동치이다.
   - (i) $P$는 꼬임점이다.
   - (ii) 모든 자연수 $n$에서 $n \cdot P \in L_{a,b}$이다.
   - (iii) $1 \le n \le M + 1$인 모든 정수 $n$에서 $n \cdot P \in L_{a,b}$이다.

   이때 $P$의 위수는 $M$ 이하이다.
:::

:::english
Let $a$, $b$ be integers such that $(a, b)$ is an elliptic curve over the field $\mathbb{Q}$ of rational numbers. Put $D = 4a^3 + 27b^2$; then $D$ is a nonzero integer. The set $E_{a,b}(\mathbb{Q})$, the point $\mathbf{o}$ and points with coordinates are as in the entry on the points of an elliptic curve, the group and its integer multiples are as in the entry on the group law, and torsion points and $E_{a,b}(\mathbb{Q})_{\mathrm{tor}}$ are as in the entry on the integrality of torsion points.

Write $L_{a,b}$ for the set consisting of $\mathbf{o}$ and all points $(x, y) \in E_{a,b}(\mathbb{Q})$ with coordinates that satisfy the following two conditions.

- $x$ and $y$ are integers.
- $y = 0$ or $y^2 \mid D$.

The following hold.

1. (Nagell–Lutz theorem) $E_{a,b}(\mathbb{Q})_{\mathrm{tor}} \subseteq L_{a,b}$. That is, if $(x, y)$ is a torsion point with coordinates, then $x$ and $y$ are integers, and $y = 0$ or $y^2$ divides $4a^3 + 27b^2$.
2. (Finiteness) $L_{a,b}$ is a finite set. Hence $E_{a,b}(\mathbb{Q})_{\mathrm{tor}}$ is a finite group.
3. (Test) Let $M = |L_{a,b}|$. For $P \in E_{a,b}(\mathbb{Q})$ the following three conditions are equivalent.
   - (i) $P$ is a torsion point.
   - (ii) $n \cdot P \in L_{a,b}$ for every natural number $n$.
   - (iii) $n \cdot P \in L_{a,b}$ for every integer $n$ with $1 \le n \le M + 1$.

   In this case the order of $P$ is at most $M$.
:::

## 직관

앞 항목은 꼬임점의 좌표가 정수라고만 말합니다. 정수점이 얼마나 많은지는 모르므로 그것만으로는 꼬임점을 다 찾을 수 없습니다. 이 정리는 $y$를 유한 개로 줄여 줍니다. $y$는 $0$이거나, 제곱이 정해진 정수 $4a^3 + 27b^2$을 나누는 정수입니다. $y$마다 $x$는 삼차방정식 $x^3 + ax + b = y^2$의 정수 해이므로 하나씩 찾을 수 있습니다.

나누어떨어지는 까닭은 $P$와 $2 \cdot P$가 **둘 다** 꼬임점이라는 데 있습니다. $2 \cdot P$의 $x$좌표는 $\psi(x)/(4y^2)$ 꼴의 분수인데, 이것도 정수여야 하므로 $y^2$은 $\psi(x)$를 나눕니다. 또 $y^2 = x^3 + ax + b$이므로 $y^2$은 $x^3 + ax + b$도 나눕니다. 두 다항식 $\psi$와 $x^3 + ax + b$를 섞으면 $x$가 사라지고 $4a^3 + 27b^2$만 남으므로, $y^2$은 이 수도 나눕니다.

정리는 후보를 줄 뿐입니다. 후보가 실제로 꼬임점인지는 배수를 계산해 확인해야 하고, (3)은 그 확인이 유한 번에 끝난다는 것을 말합니다. 후보 밖으로 나가는 배수가 하나라도 나오면 꼬임점이 아니고, 배수가 끝까지 유한집합 안에 머물면 같은 점이 두 번 나와서 꼬임점입니다.

## 증명

:::idea
$y \ne 0$이면 $2 \cdot P$도 $\mathbf{o}$가 아닌 꼬임점이라 그 $x$좌표가 정수이다. 배점 공식과 항등식으로 $y^2 \mid 4a^3 + 27b^2$을 얻는다. $L_{a,b}$에서는 $|y|$와 $|x|$가 모두 정해진 수 이하이므로 유한집합이고, (3)은 비둘기집 원리이다.
:::

:::hint
$2 \cdot P$의 $x$좌표를 $X$라 하면 $\psi(x) = 4y^2X$이고 $X$는 정수입니다.
:::

:::hint
(2)에서는 $|x|$가 $|a| + |b| + |D|$보다 크면 $|x|^3$이 너무 커진다는 것을 보입니다.
:::

:::proof
$D$는 정수의 합과 곱이므로 정수이고, $(a, b)$가 타원곡선이므로 $D \ne 0$이다.

**(1)의 증명.** $\mathbf{o} \in L_{a,b}$이다. $P = (x, y)$가 좌표를 갖는 꼬임점이라 하자. [[torsion-points-are-integral|꼬임점의 좌표는 정수]]의 (2)에 의해 $x$와 $y$는 정수이다. $y \ne 0$이라 하자. [[doubling-formula|배점 공식]]의 (1)에 의해 $2 \cdot P$는 좌표를 갖는 점이고, 그 $x$좌표를 $X$라 하면
$$
\begin{aligned}
4y^2X &= \psi(x) \\
&= x^4 - 2ax^2 - 8bx + a^2
\end{aligned}
$$
이다. 꼬임점 전체는 부분군이므로 $2 \cdot P$도 꼬임점이고, 다시 꼬임점의 좌표는 정수의 (2)에 의해 $X$는 정수이다. 배점 공식의 (3)의 둘째 등식을 환 $\mathbb{Z}$에서 $c = x$로 두고 쓰면, $x^3 + ax + b = y^2$이므로
$$
\begin{aligned}
D &= (3x^2 + 4a)\,\psi(x) \\
&\qquad - (3x^3 - 5ax - 27b)\,y^2 \\
&= y^2\bigl(4(3x^2 + 4a)X \\
&\qquad - (3x^3 - 5ax - 27b)\bigr)
\end{aligned}
$$
이다. 마지막 괄호 안은 정수이므로 $y^2 \mid D$이다. 따라서 $P \in L_{a,b}$이다.

**(2)의 증명.** $B = |a| + |b| + |D|$라 하자. $D \ne 0$이므로 $B$는 자연수이다. $(x, y)$가 $L_{a,b}$의 좌표를 갖는 점이라 하자. $y = 0$이면 $y^2 = 0 \le |D|$이고, $y \ne 0$이면 $y^2$은 $|D|$의 양의 약수이므로 [[prime-number|소수]]의 진술에 의해 $y^2 \le |D|$이다. $y$가 정수이므로 $|y| \le y^2 \le |D| \le B$이다. $|x| \le B$임을 보이자. $|x| > B$라 하면 $|x| > 1$이고, [[absolute-value|절댓값]]의 (4)와 [[triangle-inequality|삼각부등식]]의 (5), (3)에 의해
$$
\begin{aligned}
|x|^3 &= |y^2 - b - ax| \\
&\le |D| + |b| + |a|\,|x| \\
&\le (|D| + |b| + |a|)\,|x| \\
&= B|x|
\end{aligned}
$$
이다. $|x| > 0$으로 나누면 $|x|^2 \le B < |x|$이고, 다시 나누면 $|x| < 1$이 되어 모순이다. 그러므로 $-B$ 이상 $B$ 이하인 정수 전체의 집합을 $I$라 하면
$$
L_{a,b} \subseteq (I \times I) \cup \{\mathbf{o}\}
$$
이다. $I$는 원소가 $2B + 1$개인 유한집합이고, [[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (1)에 의해 $I \times I$는 유한집합이다. $\mathbf{o}$ 하나를 더한 집합도 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 유한집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $L_{a,b}$와 그 부분집합 $E_{a,b}(\mathbb{Q})_{\mathrm{tor}}$는 유한집합이다.

**(3)의 증명.** (i)이면 (ii)이다. 꼬임점 전체는 부분군이므로 $n \cdot P$는 꼬임점이고, (1)에 의해 $L_{a,b}$의 원소이다. (ii)이면 분명히 (iii)이다. (iii)이면 (i)이다. $n$에 $n \cdot P$를 대응시키는 함수 $\{1, \dots, M + 1\} \to L_{a,b}$를 생각하자. $M + 1 > M = |L_{a,b}|$이므로 [[pigeonhole-principle|비둘기집 원리]]의 2에 의해 $1 \le i < j \le M + 1$이고 $i \cdot P = j \cdot P$인 정수 $i$, $j$가 있다. 그러면 $(j - i) \cdot P = \mathbf{o}$이고 $1 \le j - i \le M$이므로, [[order-of-an-element|원소의 위수]]의 정의에 의해 $P$의 위수는 유한하고 $M$ 이하이다.
:::

## 예시와 반례

:::example[y² = x³ + 4 의 유리 꼬임점]
$4a^3 + 27b^2 = 27 \cdot 16 = 432 = 2^4 \cdot 3^3$입니다. $y^2 \mid 432$인 $y$에서 $y^2$은 $1$, $4$, $9$, $16$, $36$, $144$ 가운데 하나입니다. $y^2 - 4$는 $y = 0$일 때 $-4$이고, 나머지에서는 차례로 $-3$, $0$, $5$, $12$, $32$, $140$입니다. 이 가운데 정수의 세제곱은 $0$뿐이므로 $L_{0,4} = \{\mathbf{o}, (0, 2), (0, -2)\}$입니다. [[points-of-order-three|위수가 3인 점]]의 (1)에서 $\delta = 3X^4 + 48X$이고 $\delta(0) = 0$이므로 $(0, \pm 2)$의 위수는 $3$입니다. 따라서 꼬임점은 이 세 점이 전부입니다.
:::

:::counterexample[조건을 만족하지만 꼬임점이 아닌 점]
(1)의 역은 성립하지 않습니다. $y^2 = x^3 + x + 1$에서 $4a^3 + 27b^2 = 31$이고 점 $P = (0, 1)$은 $1^2 \mid 31$이므로 $L_{1,1}$의 원소입니다. 그러나 배점 공식의 (1)에서 $2 \cdot P$의 $x$좌표는 $\frac{\psi(0)}{4} = \frac{1}{4}$로 정수가 아니므로, (3)의 (ii)가 성립하지 않고 $P$는 꼬임점이 아닙니다.
:::

:::counterexample[좌표는 정수이지만 y² 이 나누지 않는 점]
$y^2 = x^3 - 2$의 점 $(3, 5)$에서 $4a^3 + 27b^2 = 108$이고 $25 \nmid 108$입니다. (1)에 의해 이 점은 꼬임점이 아닙니다. $2 \cdot (3, 5)$를 계산하지 않고도 알 수 있습니다. 실제로 $2 \cdot (3, 5)$는 좌표가 정수가 아닙니다([[group-law-examples|타원곡선의 덧셈의 예]]의 (2)).
:::

## 확인 질문

:::check[y² = x³ − 2 의 유리 꼬임점을 모두 구하라.]
$4a^3 + 27b^2 = 108 = 2^2 \cdot 3^3$이고 $y^2 \mid 108$이면 $y^2$은 $1$, $4$, $9$, $36$ 가운데 하나입니다. $x^3 = y^2 + 2$는 $y = 0$일 때 $2$, 나머지에서는 $3$, $6$, $11$, $38$이고 정수의 세제곱이 없습니다. $L_{0,-2} = \{\mathbf{o}\}$이므로 꼬임점은 $\mathbf{o}$뿐입니다.
:::

:::check[증명에서 y = 0 인 경우를 따로 두는 까닭은?]
$y = 0$이면 $2 \cdot P = \mathbf{o}$라서 $2 \cdot P$에 $x$좌표가 없고, 배점 공식을 쓸 수 없습니다. 결론도 다릅니다. $D \ne 0$이므로 $0 \mid D$는 거짓이고, $y = 0$인 점에서는 $y^2 \mid D$가 성립하지 않습니다. 예를 들어 $y^2 = x^3 + 1$의 $(-1, 0)$은 위수가 $2$인 꼬임점입니다.
:::

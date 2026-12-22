---
title: 유리점의 높이
title_en: Height of a Rational Point
aliases: [점의 높이, 타원곡선의 점의 높이, height of a point, height on an elliptic curve, naive height]
kind: definition
field: algebraic-geometry
msc: ["11G50", "11G05"]
level: undergrad
summary: 유리수체 위의 타원곡선의 점의 높이를 x좌표의 높이로 정하고, 무한원점의 높이는 1 로 정한다. x좌표를 약분하지 않은 정수의 비로 적었을 때 높이를 읽는 법과, 높이가 정해진 자연수 이하인 점이 유한 개뿐이라는 것을 보인다.
requires: [finite-set, number-of-elements-is-unique, disjoint-union-count, subset-of-finite-set, image-of-finite-set, injective-surjective-bijective, inverse-function, greatest-common-divisor, euclids-lemma, squarefree-number, common-divisor-divides-gcd, order-properties-of-reals, absolute-value, rational-numbers-field, height-of-a-rational-number, elliptic-curve, points-of-an-elliptic-curve, group-law-on-elliptic-curve, x-coordinates-of-sum-and-difference, denominators-of-rational-points]
sources:
  - ref: li-mordell-weil
    loc: "2.2절 The Descent Procedure and Height Function on Q, Definiton 2.2.2 와 Lemma 2.2.1 (c), p.17, Lemma 2.2.1 의 증명, p.17–19; 2.4절 Heights on Elliptic Curves, Theorem 2.4.1 의 증명의 첫머리, p.27"
    checked: original
    note: "출처 Definiton 2.2.2(원문의 철자)는 P ≠ O 이면 h_x(P) = log H(x(P)), P = O 이면 0 으로 정한다. 이 항목의 높이는 로그를 취하기 전의 값이고, 로그가 0 인 것은 높이가 1 인 것에 해당한다. (3)의 등식은 출처가 p.18 첫머리에서 H(x(P)) = max{|a|, |d|²} 으로 적는 것이다. (4)는 Lemma 2.2.1 (c)이며, 출처는 p.19 에서 높이가 C 이하인 유리수의 집합이 'obviously finite' 라 하고, x 마다 y 가 많아야 둘이라는 것을 더해 결론을 얻는다. p.17 의 (c)의 진술에는 부등호가 h_x(P) ≥ C₃ 으로 적혀 있고, p.19 의 증명에는 ≤ 로 적혀 있다. 유한한 것은 ≤ 인 집합이다. (1)의 H(−P) = H(P) 와 H(𝐨) = 1 은 출처가 p.27 에서 h_x(−P) = h_x(P), h_x(O) = 0 으로 적는 것이다. (2)에서 최대공약수로 나누는 것과 관련하여 출처는 p.17 에서 분자와 분모의 약분은 높이를 줄이기만 한다고 적는다."
  - ref: mathlib4-elliptic-curves
    loc: "정의 Point.naiveHeight, Height/EllipticCurve.lean:36–38; Northcott 성질의 instance, Height/EllipticCurve.lean:100–106; 보조정리 finite_naiveHeight_le, Height/EllipticCurve.lean:110–114"
    checked: original
    note: "출처는 점의 x좌표의 비의 로그 높이를 'naïve logarithmic height' 라 부르고, 무한원점도 같은 식으로 다룬다. (4)와 같은 유한성은 finite_naiveHeight_le 이다. 그 근거인 100–106 줄은 x좌표가 같은 점이 유한 개라는 것으로 유리수 쪽의 유한성을 점으로 옮기며, (4)의 증명과 같은 발상이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$(a, b)$가 [[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위의 [[elliptic-curve|타원곡선]]이라 하자. $E_{a,b}(\mathbb{Q})$, 무한원점 $\mathbf{o}$, 좌표를 갖는 점, $-P$는 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것이고, 유리수 $x$의 높이 $H(x)$는 [[height-of-a-rational-number|유리수의 높이]]의 것이다.

**정의.** $P \in E_{a,b}(\mathbb{Q})$의 **높이**(height) $H(P)$를 다음과 같이 정한다. $P = (x, y)$가 좌표를 갖는 점이면 $H(P) = H(x)$이고, $H(\mathbf{o}) = 1$이다. 괄호 안에 있는 것이 유리수인지 점인지로 두 기호를 구별한다.

다음이 성립한다. $P \in E_{a,b}(\mathbb{Q})$이다.

1. (자연수와 부호) $H(P)$는 자연수이고 $H(-P) = H(P)$이다. $H(P) = 1$인 것은 정확히 $P = \mathbf{o}$이거나 $P$의 $x$좌표가 $0$, $1$, $-1$ 가운데 하나일 때이다.
2. (정수로 적은 비) $f$, $g$가 정수이고 $(f, g)$가 [[x-coordinates-of-sum-and-difference|합과 차의 x좌표]]의 뜻으로 $P$의 $x$좌표의 비이면
   $$
   \begin{aligned}
   &\max\{|f|, |g|\} \\
   &\quad = \gcd(f, g) \cdot H(P)
   \end{aligned}
   $$
   이다. 특히 $\gcd(f, g) = 1$이면 $H(P) = \max\{|f|, |g|\}$이다. $\gcd(f, g) = 1$인 정수 $f$, $g$로 된 $P$의 $x$좌표의 비는 언제나 있다. 여기서 $\gcd$는 [[greatest-common-divisor|최대공약수]]이다.
3. (분모의 꼴) $a$, $b$가 정수이고 $P = (m/e^2, n/e^3)$이 [[denominators-of-rational-points|유리점의 좌표의 분모]]의 (2)의 꼴이면 $H(P) = \max\{|m|, e^2\}$이다.
4. (유한성) $B$가 자연수이면 $H(P) \le B$인 점 $P \in E_{a,b}(\mathbb{Q})$ 전체의 집합은 [[finite-set|유한집합]]이고, 원소의 개수는 $2B(2B + 1) + 1$ 이하이다.
:::

:::english
Let $(a, b)$ be an elliptic curve over the field $\mathbb{Q}$ of rational numbers. $E_{a,b}(\mathbb{Q})$, the point at infinity $\mathbf{o}$, points with coordinates and $-P$ are as in the entry on the points of an elliptic curve, and the height $H(x)$ of a rational number $x$ is as in the entry on the height of a rational number.

**Definition.** The **height** $H(P)$ of $P \in E_{a,b}(\mathbb{Q})$ is defined as follows. If $P = (x, y)$ is a point with coordinates, then $H(P) = H(x)$, and $H(\mathbf{o}) = 1$. The two uses of the symbol are told apart by whether a rational number or a point stands in the parentheses.

The following hold. Let $P \in E_{a,b}(\mathbb{Q})$.

1. (Natural number and sign) $H(P)$ is a natural number and $H(-P) = H(P)$. $H(P) = 1$ exactly when $P = \mathbf{o}$ or the $x$-coordinate of $P$ is one of $0$, $1$, $-1$.
2. (Ratios written with integers) If $f$, $g$ are integers and $(f, g)$ is a ratio for the $x$-coordinate of $P$ in the sense of the entry on the $x$-coordinates of the sum and the difference, then
   $$
   \begin{aligned}
   &\max\{|f|, |g|\} \\
   &\quad = \gcd(f, g) \cdot H(P).
   \end{aligned}
   $$
   In particular, if $\gcd(f, g) = 1$ then $H(P) = \max\{|f|, |g|\}$. There is always a ratio for the $x$-coordinate of $P$ made of integers $f$, $g$ with $\gcd(f, g) = 1$. Here $\gcd$ is the greatest common divisor.
3. (Form of the denominators) If $a$, $b$ are integers and $P = (m/e^2, n/e^3)$ is in the form of (2) of the entry on the denominators of the coordinates of rational points, then $H(P) = \max\{|m|, e^2\}$.
4. (Finiteness) If $B$ is a natural number, the set of all points $P \in E_{a,b}(\mathbb{Q})$ with $H(P) \le B$ is a finite set, and its number of elements is at most $2B(2B + 1) + 1$.
:::

## 직관

타원곡선의 점을 여러 번 더하면 좌표를 적는 데 드는 숫자가 빠르게 길어지는 일이 많습니다. 점의 높이는 그 길이를 $x$좌표로 재는 자입니다. $y$좌표를 따로 재지 않는 까닭은 $x$를 알면 $y$는 부호만 남기 때문입니다. 그래서 높이가 $B$ 이하인 $x$가 유한 개이면 점도 많아야 그 두 배와 $\mathbf{o}$ 하나입니다.

무한원점에는 $x$좌표가 없습니다. 하지만 $x$좌표를 분자와 분모의 비로 적으면 $\mathbf{o}$의 자리는 분모가 $0$인 비 $(1, 0)$이고, 두 수의 절댓값 가운데 큰 것은 $1$입니다. $H(\mathbf{o}) = 1$은 이 읽기에 맞춘 값입니다. 덕분에 (2)는 $\mathbf{o}$를 예외로 두지 않고 성립하고, 뒤에서 점을 더하고 빼며 높이를 어림할 때 경우를 나누지 않아도 됩니다.

(2)는 약분의 문제이기도 합니다. 공식으로 계산한 분자와 분모에는 공약수가 남아 있을 수 있습니다. 그 최대공약수만큼 나누어야 비로소 높이가 됩니다. 높이를 위에서 어림할 때는 약분을 잊어도 되지만, 아래에서 어림할 때는 약분이 얼마나 되는지를 알아야 합니다.

## 증명

:::idea
(1)–(3)은 유리수의 높이의 성질을 $x$좌표에 쓴 것이다. (4)는 $y \ge 0$인 점에서 $x$좌표만 보는 함수가 단사라는 것을 쓴다.
:::

:::hint
$f$가 $0$이 아닌 정수이면 $\gcd(f, 0) = |f|$입니다.
:::

:::hint
$x$좌표가 같은 두 점은 서로 같거나 부호만 다릅니다. $y$좌표가 둘 다 $0$ 이상이면 어떻게 될까요?
:::

:::proof
**(1)의 증명.** $-P$는 $P = \mathbf{o}$이면 $\mathbf{o}$이고, 아니면 $P$와 $x$좌표가 같은 점이므로 $H(-P) = H(P)$이다. 나머지는 [[height-of-a-rational-number|유리수의 높이]]의 (1)과 $H(\mathbf{o}) = 1$에서 나온다.

**(2)의 증명.** $P = \mathbf{o}$이면 비의 정의에 의해 $f \ne 0$, $g = 0$이다. [[greatest-common-divisor|최대공약수]]의 (iii), (iv)에 의해 $\gcd(f, 0) = |f|$이므로 $\max\{|f|, 0\} = |f| = \gcd(f, g) \cdot 1$이다. $P = (x, y)$이면 $g \ne 0$이고 $f = xg$이므로 $x = f/g$이다. 유리수의 높이의 (3)의 (i)에 의해 $\max\{|f|, |g|\} = \gcd(f, g) \cdot H(x)$이다.

$P = \mathbf{o}$이면 $(1, 0)$이 $\gcd(1, 0) = 1$인 비이다. $P = (x, y)$이면 [[rational-numbers-field|유리수체]]의 (2)의 (ii)의 기약분수 꼴 $x = k/l$에 대하여 $l \ne 0$, $k = xl$이므로 $(k, l)$이 $\gcd(k, l) = 1$인 비이다.

**(3)의 증명.** $\gcd(m, e) = 1$이다. 소수 $p$가 $m$과 $e^2$을 함께 나누면 [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $p \mid e$이고, [[common-divisor-divides-gcd|공약수는 최대공약수를 나눈다]]의 1에 의해 $p \mid 1$이 되어 모순이다. $2$ 이상인 자연수는 소인수를 가지므로([[squarefree-number|제곱 인수가 없는 수]]의 (1)의 (iii)) $\gcd(m, e^2) = 1$이다. $m = x e^2$이고 $e^2 \ne 0$이므로 $(m, e^2)$은 $P$의 $x$좌표의 비이고, (2)에 의해 $H(P) = \max\{|m|, e^2\}$이다.

**(4)의 증명.** $H(x) \le B$인 유리수 $x$ 전체의 집합을 $X$라 하자. 유리수의 높이의 (4)에 의해 $X$는 유한집합이고 $|X| \le B(2B + 1)$이다. $H(P) \le B$이고 좌표를 갖는 점 $P = (x, y)$ 가운데 $y \ge 0$인 것 전체의 집합을 $E^{+}$라 하자. $P \in E^{+}$에 $x$를 대응시키는 함수 $\pi : E^{+} \to X$는 단사이다. 실제로 $P, Q \in E^{+}$의 $x$좌표가 같으면 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 (2)에 의해 $Q = P$이거나 $Q = -P$이다. 뒤의 경우 $y$와 $-y$가 모두 $0$ 이상이므로 $y = 0$이고 $Q = P$이다.

$\pi(E^{+})$는 $X$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 원소가 $B(2B + 1)$개 이하인 유한집합이다. $\pi$는 $E^{+}$에서 $\pi(E^{+})$로의 전단사이므로 그 역함수의 상인 $E^{+}$는 [[image-of-finite-set|유한집합의 상]]의 1에 의해 원소가 $B(2B + 1)$개 이하인 유한집합이다. $P$에 $-P$를 대응시키는 함수에 의한 $E^{+}$의 상을 $E^{-}$라 하면 $E^{-}$도 그렇다.

$H(P) \le B$인 점은 $\mathbf{o}$이거나, $y \ge 0$이어서 $E^{+}$에 들거나, $y < 0$이어서 $-P \in E^{+}$, 곧 $P \in E^{-}$이다. 따라서 문제의 집합은 $E^{+} \cup E^{-} \cup \{\mathbf{o}\}$이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 3을 두 번 쓰면 이 집합은 유한집합이고 원소의 개수는 $2B(2B + 1) + 1$ 이하이다.
:::

## 예시와 반례

:::example[y² = x³ − 25x 의 몇 점의 높이]
$P = (-4, 6)$은 $36 = -64 + 100$이므로 이 곡선의 점이고 $H(P) = 4$입니다. $(25/4, 75/8)$의 높이는 $25$이고, 이때 $m = 25$, $e = 2$라서 $\max\{25, 4\} = 25$입니다. $(-5/9, 100/27)$에서는 $m = -5$, $e = 3$이므로 높이는 분모 쪽인 $9$입니다. $(0, 0)$의 높이는 $x$좌표의 기약분수 꼴 $0/1$에서 $1$입니다.
:::

:::example[두 배 한 점의 높이를 비로 읽기]
$y^2 = x^3 + 1$의 점 $P = (2, 3)$에서 합과 차의 x좌표의 (3)에 $(f, g) = (2, 1)$을 넣으면 $2 \cdot P$의 $x$좌표의 비 $(16 - 16,\ 4 \cdot 9) = (0, 36)$을 얻습니다. $\gcd(0, 36) = 36$이므로 (2)에서 $36 = 36 \cdot H(2 \cdot P)$, 곧 $H(2 \cdot P) = 1$입니다. 실제로 $2 \cdot P$의 $x$좌표는 $0$입니다.
:::

:::counterexample[높이가 같은 두 점의 x좌표]
높이만으로 $x$좌표가 정해지지는 않습니다. $y^2 = x^3 - 25x$에서 $(-5, 0)$과 $(5, 0)$은 높이가 모두 $5$이지만 $x$좌표가 다르고, 부호만 다른 두 점도 아닙니다.
:::

:::counterexample[x좌표의 절댓값으로 세기]
(4)는 높이에 관한 진술이고 $x$좌표의 절댓값에 관한 진술이 아닙니다. $y^2 = x^3 - 25x$의 $(-4, 6)$과 $(-5/9, 100/27)$은 $x$좌표의 절댓값이 모두 $5$ 이하이지만 높이는 $4$와 $9$입니다. (4)의 증명은 분자와 분모가 모두 $B$ 이하라는 데 기대는데, 절댓값만 묶으면 분모에는 상한이 생기지 않습니다.
:::

## 확인 질문

:::check[H(P) = 1 이고 𝐨 가 아닌 점이 y² = x³ + 1 에 몇 개 있을까요?]
(1)에 의해 $x$좌표는 $0$, $1$, $-1$ 가운데 하나입니다. $x = 0$이면 $y^2 = 1$이라 두 점, $x = -1$이면 $y^2 = 0$이라 한 점이고, $x = 1$이면 $y^2 = 2$인 유리수 $y$가 없습니다. 모두 세 점입니다.
:::

:::check[(4)의 증명에서 점을 y 의 부호로 나누는 까닭은?]
$P$를 $x$좌표로 보내는 함수는 $P$와 $-P$에서 값이 같아서, $y \ne 0$인 점이 있으면 전체 점에서는 단사가 아닙니다. $y \ge 0$인 점만 모으면 단사가 되고, 나머지는 부호를 바꾼 것입니다. 그래서 개수의 상한에 $2$가 곱해집니다.
:::

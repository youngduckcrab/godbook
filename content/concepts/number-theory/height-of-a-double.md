---
title: 두 배 한 점의 높이
title_en: Height of the Double of a Point
aliases: [두 배인 점의 높이의 아래 어림, height of a double, lower bound for the height of 2P]
kind: lemma
field: number-theory
msc: ["11G50", "11G05"]
level: undergrad
proof: full
summary: 정수 계수 타원곡선의 유리점을 두 배 하면 높이가 처음 높이의 네제곱을 정해진 상수로 나눈 것 이상으로 커진다. 배점 공식의 분자와 분모의 최대공약수가 4(4a³ + 27b²) 의 약수라는 것을 두 항등식으로 보여 약분을 다스린다. 위수가 유한한 점의 높이의 상한도 얻는다.
requires: [divisibility, greatest-common-divisor, bezout-identity, prime-number, euclids-lemma, squarefree-number, common-divisor-divides-gcd, absolute-value, triangle-inequality, order-properties-of-reals, power-of-a-real-number, finite-set, image-of-finite-set, maximum-of-finite-set, rational-numbers-field, order-of-an-element, height-of-a-rational-number, height-of-a-rational-point, elliptic-curve, points-of-an-elliptic-curve, group-law-on-elliptic-curve, doubling-formula, x-coordinates-of-sum-and-difference]
sources:
  - ref: li-mordell-weil
    loc: "2.2절 The Descent Procedure and Height Function on Q, Lemma 2.2.1 (b) 의 증명과 Sublemma 2.2.1, p.17–19; 2.4절 Heights on Elliptic Curves, Theorem 2.4.1 의 증명 속의 등식, p.28"
    checked: original
    note: "(2)의 부등식에 로그를 취하면 출처의 h_x([2]P) ≥ 4h_x(P) − C₂ 가 되고, 증명의 길이 같다. (1)의 공약수에 관한 부분은 출처가 δ = gcd(F(a, b), G(a, b)) 로 두고 δ 가 4Δ 를 나눈다고 하는 것이다(p.18–19). 출처는 [2]P = O 인 점을 상수를 크게 잡아 먼저 빼고, 이 항목은 x좌표의 비로 적어 그런 점도 함께 다룬다. Sublemma 2.2.1 의 둘째 등식은 출처에 f₂F − g₂G = 4ΔX⁷ 로 적혀 있는데, 출처가 적은 f₂, g₂, F, G 로는 성립하지 않고 가운데 부호를 + 로 바꾼 것이 성립한다. p.18 의 마지막 식에서 a, b 를 넣은 꼴도 − 로 적혀 있다. 첫째 등식에서 Z = 1 로 둔 것은 p.28 에도 나온다. 이 항목은 + 인 등식을 전개하여 증명한다. 출처의 상수 C 는 f₁, g₁, f₂, g₂ 의 어림에서 나온다고만 적혀 있고 식으로 주어지지 않는다(p.19 의 그 부등식은 ≥ 로 적혀 있으며, 다음 줄에서 쓰는 것은 ≤ 이다). 이 항목은 상수를 식으로 적는다."
  - ref: mathlib4-elliptic-curves
    loc: "정리 finite_torsion, Height/EllipticCurve.lean:118–122; 정리 Monoid.finite_set_isOfFiniteOrder_of_descent, Descent.lean:156–181; 정리 CommGroup.finite_torsion_of_descent, Descent.lean:183–199; 정리 CommGroup.finite_torsion_of_descent', Descent.lean:201–218"
    checked: original
    note: "출처는 높이의 성질에서 꼬임점이 유한 개라는 것을 끌어낸다. Descent.lean:170–181 의 증명은 위수가 유한한 원소의 거듭제곱 전체에서 높이의 최댓값을 잡고 그 원소에 h(xⁿ) ≥ b·h(x) − c₀ 을 써서 최댓값이 c₀/(b − 1) 이하임을 보인다. (3)의 증명과 같은 논법이다. (3)은 그 상한을 곡선의 a, b 로 정한 상수로 적는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$a$, $b$가 정수이고 $(a, b)$가 [[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위의 [[elliptic-curve|타원곡선]]이라 하자. $D = 4a^3 + 27b^2$으로 두면 $D$는 $0$이 아닌 정수이다. $E_{a,b}(\mathbb{Q})$와 $\mathbf{o}$는 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것, $2 \cdot P$는 [[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 것, 점의 높이 $H(P)$는 [[height-of-a-rational-point|유리점의 높이]]의 것이다. 최대공약수 $\gcd$는 [[greatest-common-divisor|최대공약수]]의 것이다. $C_1$을 다음 네 자연수 가운데 가장 큰 것으로 정한다.

- $12 + 16|a|$
- $3 + 5|a| + 27|b|$
- $4|D| + 4a^2|b| + 4|a(3a^3 + 22b^2)| + 12|b(a^3 + 8b^2)|$
- $a^2|b| + |a(5a^3 + 32b^2)| + 2|b(13a^3 + 96b^2)| + 3a^2|a^3 + 8b^2|$

다음이 성립한다.

1. (약분의 상한) $f$, $g$가 $\gcd(f, g) = 1$인 정수이고
   $$
   \begin{aligned}
   \varphi &= f^4 - 2af^2g^2 \\
   &\quad - 8bfg^3 + a^2g^4, \\
   \gamma &= 4g(f^3 + afg^2 + bg^3)
   \end{aligned}
   $$
   이라 하자. 그러면 $\varphi$와 $\gamma$는 둘 다 $0$은 아니고, $\gcd(\varphi, \gamma)$는 $4D$를 나누며,
   $$
   \begin{aligned}
   &2|D| \cdot \max\{|f|, |g|\}^4 \\
   &\qquad \le C_1 \max\{|\varphi|, |\gamma|\}
   \end{aligned}
   $$
   이다.
2. (두 배 한 점의 높이) 모든 $P \in E_{a,b}(\mathbb{Q})$에 대하여
   $$
   H(P)^4 \le 2C_1\,H(2 \cdot P)
   $$
   이다. $2 \cdot P = \mathbf{o}$인 점도 포함한다.
3. (위수가 유한한 점의 높이) $P \in E_{a,b}(\mathbb{Q})$의 [[order-of-an-element|위수]]가 유한하면 $H(P)^3 \le 2C_1$이다.
:::

:::english
Let $a$, $b$ be integers such that $(a, b)$ is an elliptic curve over the field $\mathbb{Q}$ of rational numbers. Put $D = 4a^3 + 27b^2$; then $D$ is a nonzero integer. $E_{a,b}(\mathbb{Q})$ and $\mathbf{o}$ are as in the entry on the points of an elliptic curve, $2 \cdot P$ is as in the entry on the group law, and the height $H(P)$ of a point is as in the entry on the height of a rational point. The greatest common divisor $\gcd$ is as in the entry on the greatest common divisor. Let $C_1$ be the largest of the following four natural numbers.

- $12 + 16|a|$
- $3 + 5|a| + 27|b|$
- $4|D| + 4a^2|b| + 4|a(3a^3 + 22b^2)| + 12|b(a^3 + 8b^2)|$
- $a^2|b| + |a(5a^3 + 32b^2)| + 2|b(13a^3 + 96b^2)| + 3a^2|a^3 + 8b^2|$

The following hold.

1. (Bound for the cancellation) Let $f$, $g$ be integers with $\gcd(f, g) = 1$ and put
   $$
   \begin{aligned}
   \varphi &= f^4 - 2af^2g^2 \\
   &\quad - 8bfg^3 + a^2g^4, \\
   \gamma &= 4g(f^3 + afg^2 + bg^3).
   \end{aligned}
   $$
   Then $\varphi$ and $\gamma$ are not both $0$, $\gcd(\varphi, \gamma)$ divides $4D$, and
   $$
   \begin{aligned}
   &2|D| \cdot \max\{|f|, |g|\}^4 \\
   &\qquad \le C_1 \max\{|\varphi|, |\gamma|\}.
   \end{aligned}
   $$
2. (Height of the double) For every $P \in E_{a,b}(\mathbb{Q})$,
   $$
   H(P)^4 \le 2C_1\,H(2 \cdot P).
   $$
   This includes the points with $2 \cdot P = \mathbf{o}$.
3. (Height of points of finite order) If $P \in E_{a,b}(\mathbb{Q})$ has finite order, then $H(P)^3 \le 2C_1$.
:::

## 직관

점을 두 배 하면 $x$좌표의 분자와 분모는 처음 분자와 분모의 네제곱쯤 되는 크기의 수로 계산됩니다. 약분이 일어나지 않는다면 높이는 네제곱으로 뜁니다. 그런데 분자와 분모에 큰 공약수가 숨어 있다면 약분한 뒤의 높이는 훨씬 작을 수도 있습니다. 이 항목은 그런 일이 상수배 이상으로는 일어나지 않는다고 말합니다.

약분을 막는 것은 $4a^3 + 27b^2$입니다. 분자 $\varphi$와 분모 $\gamma$를 알맞은 식으로 곱해 더하면 $f$나 $g$ 하나가 사라지고 $4Dg^7$이나 $4Df^7$만 남습니다. $\varphi$와 $\gamma$를 함께 나누는 수는 이 둘도 나누는데, $f$와 $g$는 서로소이므로 $4D$를 나눌 수밖에 없습니다. 곡선이 정해지면 $4D$는 정해진 수이므로 약분의 크기에 상한이 생깁니다.

같은 두 등식을 한 번 더 씁니다. 왼쪽이 크면 오른쪽의 $\varphi$와 $\gamma$ 가운데 하나도 커야 합니다. 약분은 작고 약분하기 전의 수는 크므로, 약분한 뒤의 높이도 큽니다.

이 어림은 [[height-of-sum-and-difference|합과 차의 높이]]와 방향이 반대입니다. 정해 둔 점을 더하면 높이는 많아야 제곱쯤으로 커지고, 높이가 큰 점을 두 배 하면 높이는 네제곱쯤으로 커집니다. 거꾸로 읽으면, 높이가 큰 점이 다른 점의 두 배일 때 반으로 나눈 점의 높이는 훨씬 작습니다. 이 단원의 하강 논법은 이 차이로 움직입니다.

## 증명

:::idea
$f$와 $g$의 $7$차식으로 된 두 항등식을 만든다. 하나는 배점 공식의 항등식에 $g^7$을 곱한 것이고, 다른 하나는 직접 전개한다. 두 등식에서 공약수의 상한과 크기의 아래 어림을 함께 얻는다.
:::

:::hint
$\varphi$와 $\gamma$를 함께 나누는 정수는 $4Df^7$과 $4Dg^7$을 나눕니다. $f^7$과 $g^7$이 서로소라는 것과 베주 항등식을 쓰세요.
:::

:::hint
$M = \max\{|f|, |g|\}$이면 $f$, $g$의 삼차식의 절댓값은 계수의 절댓값의 합에 $M^3$을 곱한 것 이하입니다.
:::

:::proof
$D$는 정수이고 $(a, b)$가 타원곡선이므로 $D \ne 0$이다.

**두 항등식.** 정수 $f$, $g$에 대하여
$$
\begin{aligned}
s_1 &= 12f^2g + 16ag^3, \\
t_1 &= 3f^3 - 5afg^2 - 27bg^3, \\
s_2 &= 4Df^3 - 4a^2bf^2g \\
&\quad + 4a(3a^3 + 22b^2)fg^2 \\
&\quad + 12b(a^3 + 8b^2)g^3, \\
t_2 &= a^2bf^3 \\
&\quad + a(5a^3 + 32b^2)f^2g \\
&\quad + 2b(13a^3 + 96b^2)fg^2 \\
&\quad - 3a^2(a^3 + 8b^2)g^3
\end{aligned}
$$
이라 하자. 다음 두 등식을 보이자.
$$
\begin{aligned}
s_1\varphi - t_1\gamma &= 4Dg^7, \\
s_2\varphi + t_2\gamma &= 4Df^7
\end{aligned}
$$

*첫째 등식.* $g = 0$이면 $s_1 = 0$, $\gamma = 0$이므로 양변이 $0$이다. $g \ne 0$이면 $c = f/g$라 하자. [[doubling-formula|배점 공식]]의 (3)의 둘째 등식을 $\mathbb{Q}$에서 $c$에 대하여 쓰고 양변에 $4g^7$을 곱한다.
$$
\begin{gathered}
4g^3(3c^2 + 4a) = s_1, \\
g^3(3c^3 - 5ac - 27b) = t_1, \\
g^4(c^4 - 2ac^2 - 8bc + a^2) = \varphi, \\
4g^4(c^3 + ac + b) = \gamma
\end{gathered}
$$
이므로 첫째 등식이 나온다.

*둘째 등식.* 왼쪽을 전개하여 $f^{7-i}g^i$의 계수를 차례로 적는다. $\gamma = 4f^3g + 4afg^3 + 4bg^4$이다.

- $f^7$: $4D$이다.
- $f^6g$: $-4a^2b + 4a^2b = 0$이다.
- $f^5g^2$: $4a(3a^3 + 22b^2) - 8aD + 4a(5a^3 + 32b^2)$이다. $a^4$의 계수는 $12 - 32 + 20 = 0$이고 $ab^2$의 계수는 $88 - 216 + 128 = 0$이다.
- $f^4g^3$: $a^3b$의 계수는 $12 + 8 - 128 + 104 + 4 = 0$이고 $b^3$의 계수는 $96 - 864 + 768 = 0$이다.
- $f^3g^4$: $a^5$의 계수는 $-24 + 16 - 12 + 20 = 0$이고 $a^2b^2$의 계수는 $-176 + 32 + 108 - 96 + 128 + 4 = 0$이다.
- $f^2g^5$: $a^4b$의 계수는 $-24 - 96 - 4 + 104 + 20 = 0$이고 $ab^3$의 계수는 $-192 - 704 + 768 + 128 = 0$이다.
- $fg^6$: $a^6$의 계수는 $12 - 12 = 0$, $a^3b^2$의 계수는 $-96 + 88 - 96 + 104 = 0$, $b^4$의 계수는 $-768 + 768 = 0$이다.
- $g^7$: $12a^2b(a^3 + 8b^2) - 12a^2b(a^3 + 8b^2) = 0$이다.

따라서 둘째 등식이 성립한다.

**(1)의 증명.** $f$와 $g$는 둘 다 $0$은 아니고 $D \ne 0$이므로 $4Df^7$과 $4Dg^7$ 가운데 하나는 $0$이 아니다. 두 항등식에 의해 $\varphi$와 $\gamma$가 둘 다 $0$일 수는 없다.

$d = \gcd(\varphi, \gamma)$라 하면 두 항등식에 의해 $d$는 $4Df^7$과 $4Dg^7$을 나눈다. $\gcd(f^7, g^7) = 1$이다. 그렇지 않으면 이 수의 소인수 $p$가 있고([[squarefree-number|제곱 인수가 없는 수]]의 (1)의 (iii)), [[euclids-lemma|유클리드 보조정리]]의 2에 의해 [[prime-number|소수]] $p$는 $f$와 $g$를 함께 나누어 $\gcd(f, g) = 1$을 나누므로([[common-divisor-divides-gcd|공약수는 최대공약수를 나눈다]]의 1) 모순이다. [[bezout-identity|베주 항등식]]에 의해 $uf^7 + vg^7 = 1$인 정수 $u$, $v$가 있고
$$
4D = u \cdot 4Df^7 + v \cdot 4Dg^7
$$
이므로 $d \mid 4D$이다([[divisibility|나누어떨어짐]]).

$M = \max\{|f|, |g|\}$, $N = \max\{|\varphi|, |\gamma|\}$라 하자. $f$와 $g$는 둘 다 $0$은 아닌 정수이므로 $M \ge 1$이다. $f^3$, $f^2g$, $fg^2$, $g^3$의 절댓값은 모두 $M^3$ 이하이므로, [[triangle-inequality|삼각부등식]]에 의해 $s_1$, $t_1$, $s_2$, $t_2$의 절댓값은 각각 계수의 절댓값의 합에 $M^3$을 곱한 것 이하이고, 그 합은 $C_1$ 이하이다. $M$은 $|f|$이거나 $|g|$이므로 두 항등식 가운데 하나에서
$$
\begin{aligned}
4|D|M^7 &\le C_1M^3|\varphi| + C_1M^3|\gamma| \\
&\le 2C_1M^3N
\end{aligned}
$$
이다. 양수 $2M^3$으로 나누면 $2|D|M^4 \le C_1N$이다.

**(2)의 증명.** [[height-of-a-rational-point|유리점의 높이]]의 (2)에 의해 $P$의 $x$좌표의 비 $(f, g)$로서 $f$, $g$가 정수이고 $\gcd(f, g) = 1$인 것이 있으며, $H(P) = \max\{|f|, |g|\}$이다. [[x-coordinates-of-sum-and-difference|합과 차의 x좌표]]의 (3)에 의해 $(\varphi, \gamma)$는 $2 \cdot P$의 $x$좌표의 비이다. $P = \mathbf{o}$이거나 $2 \cdot P = \mathbf{o}$일 때도 그렇다. 다시 유리점의 높이의 (2)와 (1)의 $d$에 의해
$$
\begin{aligned}
\max\{|\varphi|, |\gamma|\} &= d \cdot H(2 \cdot P) \\
&\le 4|D| \cdot H(2 \cdot P)
\end{aligned}
$$
이다. $d$는 $4|D|$의 양의 약수이므로 $d \le 4|D|$임을 썼다. (1)의 부등식과 합치면
$$
\begin{aligned}
2|D|\,H(P)^4 &\le C_1 \max\{|\varphi|, |\gamma|\} \\
&\le 4|D|\,C_1\,H(2 \cdot P)
\end{aligned}
$$
이고, 양수 $2|D|$로 나누면 (2)를 얻는다.

**(3)의 증명.** $P$의 위수를 $n$이라 하자. 원소의 위수의 (3)에 의해 모든 정수 $k$에서 $k \cdot P$는 $i \in \{1, \dots, n\}$인 어떤 $i$의 $i \cdot P$와 같다. 따라서 $P$의 정수배 전체의 집합 $S$는 [[finite-set|유한집합]] $\{1, \dots, n\}$의 상이고 [[image-of-finite-set|유한집합의 상]]의 1에 의해 유한집합이다. $S$의 점의 높이 전체의 집합도 공집합이 아닌 유한집합이므로 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 최댓값을 갖는다. 그 값이 $H(R)$인 $R \in S$를 잡자. $2 \cdot R \in S$이므로 $H(2 \cdot R) \le H(R)$이고, (2)에 의해
$$
\begin{aligned}
H(R)^4 &\le 2C_1\,H(2 \cdot R) \\
&\le 2C_1\,H(R)
\end{aligned}
$$
이다. $H(R) \ge 1$로 나누면 $H(R)^3 \le 2C_1$이고, $P \in S$이므로 $H(P)^3 \le H(R)^3 \le 2C_1$이다.
:::

## 예시와 반례

:::example[y² = x³ − 25x 의 점 (−4, 6)]
$f = -4$, $g = 1$이면 $\varphi = 256 + 800 + 625 = 1681$이고 $\gamma = 4(-64 + 100) = 144$입니다. $1681 = 41^2$이고 $144 = 2^4 \cdot 3^2$이므로 공약수가 $1$뿐이어서 $H(2 \cdot P) = 1681$입니다. $H(P)^4 = 256$보다 훨씬 큽니다. 이 곡선에서 $C_1 = 31250000$입니다. 증명이 주는 상수는 실제로 필요한 것보다 매우 클 수 있지만, 쓰임에는 곡선만으로 정해진다는 것이면 충분합니다.
:::

:::example[약분이 일어나는 점]
$y^2 = x^3 + 1$의 점 $P = (2, 3)$에서 $f = 2$, $g = 1$이면 $\varphi = 16 - 16 = 0$, $\gamma = 4 \cdot 9 = 36$이고 $\gcd(0, 36) = 36$입니다. $4D = 4 \cdot 27 = 108$이고 $36 \mid 108$입니다. $2 \cdot P$의 $x$좌표는 $0$, 높이는 $1$입니다. 네 자연수는 $12$, $30$, $204$, $192$이므로 $C_1 = 204$이고, (2)는 $16 \le 408$입니다.
:::

:::counterexample[(2)에서 상수를 뺄 때]
$H(P)^4 \le H(2 \cdot P)$는 성립하지 않을 수 있습니다. 앞의 예시의 $P = (2, 3)$에서 $H(P)^4 = 16$이지만 $H(2 \cdot P) = 1$입니다. 두 배를 했는데 높이가 줄었습니다.
:::

:::counterexample[4a³ + 27b² = 0 일 때의 공약수]
$D \ne 0$이라는 가정이 없으면 약분에 상한이 없을 수 있습니다. $a = b = 0$이면 $\varphi = f^4$, $\gamma = 4gf^3$이므로 $f^3$이 둘을 함께 나눕니다. $f$가 커지면 공약수도 끝없이 커집니다. 이때 $(0, 0)$은 타원곡선이 아닙니다.
:::

## 확인 질문

:::check[P = 𝐨 일 때 (2)의 증명은 무엇을 말하나요?]
비 $(f, g) = (1, 0)$에서 $\varphi = 1$, $\gamma = 0$입니다. $\gcd(1, 0) = 1$이고 $(1, 0)$은 $2 \cdot \mathbf{o} = \mathbf{o}$의 비이므로, (2)는 $1 \le 2C_1$입니다.
:::

:::check[(3)에서 y² = x³ + 1 의 위수가 유한한 점의 높이는 얼마 이하인가요?]
$C_1 = 204$이므로 $H(P)^3 \le 408$이고, $7^3 = 343$, $8^3 = 512$이므로 $H(P) \le 7$입니다. 위수가 $6$인 점 $(2, 3)$의 높이는 $2$입니다. 상한은 실제 값보다 크지만, 유한 개의 점만 확인하면 된다는 것을 알려 줍니다.
:::

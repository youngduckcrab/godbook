---
title: 두 배를 빼면 유한 개만 남는다
title_en: Finiteness Modulo Doubling
aliases: [약한 모델 정리의 특수한 경우, "E(Q)/2E(Q) 의 유한성", weak Mordell theorem with rational two-torsion, 2-descent with full rational two-torsion]
kind: theorem
field: number-theory
msc: ["11G05", "11D25"]
level: undergrad
proof: full
summary: 정수 계수이고 x³ + ax + b 의 세 근이 모두 유리수인 타원곡선에서는, 유한 개의 점을 잘 정하면 모든 유리점이 어떤 유리점의 두 배에 그 유한 개 가운데 하나를 더한 것이 된다. 점마다 x좌표에서 세 근을 뺀 값의 제곱 인수를 떼어 낸 세 정수를 대응시키고, 나타날 수 있는 세 정수가 유한 가지뿐임을 보인다.
requires: [prime-number, divisibility, squarefree-number, euclids-lemma, greatest-common-divisor, common-divisor-divides-gcd, exponent-of-a-prime-is-additive, absolute-value, order-properties-of-reals, finite-set, subset-of-finite-set, disjoint-union-count, image-of-finite-set, number-of-elements-of-finite-vector-space, finite-preimages-lemma, cartesian-product, polynomial-ring, evaluation-homomorphism, gauss-lemma, rational-numbers-field, torsion-subsets-of-abelian-groups, left-coset, quotient-group, elliptic-curve, points-of-an-elliptic-curve, addition-on-elliptic-curve, group-law-on-elliptic-curve, points-of-order-two, denominators-of-rational-points, halving-a-point]
sources:
  - ref: li-mordell-weil
    loc: "2.1절 Weak Mordell-Weil Theorem, Theorem 2.1.1, p.6, Lemma 2.1.3 과 증명, p.12–13, Lemma 2.1.4, p.13, 특수한 경우의 증명이 쓴 사실 (a)–(c), p.14"
    checked: original
    note: "(5)는 출처 Theorem 2.1.1(약한 모델–베유 정리)에서 체가 유리수체이고 m = 2 이며 위수가 2 인 점의 좌표가 모두 유리수인 경우이다. 출처는 두 가지로 증명하는데, 둘째 증명은 위수가 2 인 점의 좌표가 모두 유리수인 경우를 Lemma 2.1.3 에서 먼저 다룬다. 거기서도 유리수의 제곱을 무시한 두 수로 분류하고, 나타날 수 있는 소수가 2Δ 를 나누는 것뿐이어서 가짓수가 유한하다고 한다. 출처는 갈루아 코호몰로지와 셀머 군으로 말하고, 이 항목은 유리수의 소수의 지수와 두 배인 점의 판정으로 같은 생각을 적었다. 반례 '근이 하나만 유리수인 곡선에서 (2)의 증명'과 관련하여, 출처는 p.14 에서 위의 특수한 경우의 증명이 쓴 사실로 위수가 2 인 점의 좌표가 모두 유리수라는 것을 들고, Lemma 2.1.4 로 큰 체 L 로 옮겨 일반적인 경우를 증명한다."
  - ref: dalawat-congruent-numbers
    loc: "§6 Elliptic curves : results and conjectures, Theorem 17 과 그 뒤의 두 문단, p.14"
    checked: original
    note: "출처는 모델 정리의 증명이 두 부분으로 되어 있고 첫 부분이 'the group E(Q)/2E(Q) is finite' 임을 보이는 것이라고 적는다. (5)는 근이 모두 유리수인 곡선에서 그 첫 부분이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$a$, $b$가 정수이고 $(a, b)$가 [[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위의 [[elliptic-curve|타원곡선]]이라 하자. $E_{a,b}(\mathbb{Q})$, $\mathbf{o}$, 좌표를 갖는 점은 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것, 덧셈과 $2 \cdot P$는 [[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 것이다. [[polynomial-ring|다항식환]] $\mathbb{Q}[X]$의 $X^3 + aX + b$의 [[evaluation-homomorphism|근]]이 $\mathbb{Q}$ 안에 셋 있다고 하고, 그 순서를 정하여 $e_1$, $e_2$, $e_3$이라 하자.

1. (세 근은 정수) $e_1$, $e_2$, $e_3$은 서로 다른 정수이다. 따라서
   $$
   \begin{aligned}
   N &= |(e_1 - e_2)(e_1 - e_3) \\
   &\qquad \cdot (e_2 - e_3)|
   \end{aligned}
   $$
   은 자연수이다.
2. (제곱을 떼어 낸 세 정수) $P = (m/e^2, n/e^3)$이 $y$좌표가 $0$이 아닌 $E_{a,b}(\mathbb{Q})$의 점을 [[denominators-of-rational-points|유리점의 좌표의 분모]]의 (2)의 꼴로 쓴 것이라 하자. $i = 1, 2, 3$에 대하여 $m - e_ie^2$은 $0$이 아닌 정수이고
   $$
   m - e_ie^2 = b_iw_i^2
   $$
   이며 $|b_i|$가 [[squarefree-number|제곱 인수가 없는 수]]인 정수 $b_i$와 자연수 $w_i$가 있다. $w_i$를 그 제곱이 $|m - e_ie^2|$을 나누는 가장 큰 자연수로 정하면 $b_i$와 $w_i$는 $P$로 정해진다. 이렇게 정한 세 정수의 순서쌍을
   $$
   \beta(P) = (b_1, b_2, b_3)
   $$
   으로 쓴다. $|b_1|$, $|b_2|$, $|b_3|$의 소인수는 모두 $N$의 소인수이다.
3. (세 정수가 같은 두 점) $P$와 $P'$이 $y$좌표가 $0$이 아닌 $E_{a,b}(\mathbb{Q})$의 점이고 $\beta(P) = \beta(P')$이면, $P + P' = 2 \cdot R$인 $R \in E_{a,b}(\mathbb{Q})$가 있다.
4. (유한 개의 대표) $E_{a,b}(\mathbb{Q})$의 유한 부분집합 $S$로서 다음을 만족하는 것이 있다. 모든 $P \in E_{a,b}(\mathbb{Q})$에 대하여
   $$
   P = 2 \cdot R + Q
   $$
   인 $R \in E_{a,b}(\mathbb{Q})$와 $Q \in S$가 있다.
5. (몫군) $P_2(E_{a,b}(\mathbb{Q})) = \{2 \cdot R : R \in E_{a,b}(\mathbb{Q})\}$를 [[torsion-subsets-of-abelian-groups|아벨군의 m-꼬임 부분군과 m제곱 부분군]]의 부분군이라 하면, [[quotient-group|몫군]] $E_{a,b}(\mathbb{Q})/P_2(E_{a,b}(\mathbb{Q}))$는 유한군이다.
:::

:::english
Let $a$, $b$ be integers such that $(a, b)$ is an elliptic curve over the field $\mathbb{Q}$ of rational numbers. $E_{a,b}(\mathbb{Q})$, $\mathbf{o}$ and points with coordinates are as in the entry on the points of an elliptic curve, and addition and $2 \cdot P$ are as in the entry on the group law. Suppose that $X^3 + aX + b$ in the polynomial ring $\mathbb{Q}[X]$ has three roots in $\mathbb{Q}$; fix an order and call them $e_1$, $e_2$, $e_3$.

1. (The three roots are integers) $e_1$, $e_2$, $e_3$ are distinct integers. Hence
   $$
   \begin{aligned}
   N &= |(e_1 - e_2)(e_1 - e_3) \\
   &\qquad \cdot (e_2 - e_3)|
   \end{aligned}
   $$
   is a natural number.
2. (Three integers left after removing squares) Let $P = (m/e^2, n/e^3)$ be a point of $E_{a,b}(\mathbb{Q})$ with nonzero $y$-coordinate, written in the form of (2) of the entry on the denominators of the coordinates of rational points. For $i = 1, 2, 3$ the integer $m - e_ie^2$ is nonzero, and there are an integer $b_i$ with $|b_i|$ squarefree and a natural number $w_i$ such that
   $$
   m - e_ie^2 = b_iw_i^2.
   $$
   If we take $w_i$ to be the largest natural number whose square divides $|m - e_ie^2|$, then $b_i$ and $w_i$ are determined by $P$. We write
   $$
   \beta(P) = (b_1, b_2, b_3)
   $$
   for the ordered triple of integers defined in this way. All prime factors of $|b_1|$, $|b_2|$, $|b_3|$ are prime factors of $N$.
3. (Two points with the same three integers) If $P$ and $P'$ are points of $E_{a,b}(\mathbb{Q})$ with nonzero $y$-coordinates and $\beta(P) = \beta(P')$, then there is $R \in E_{a,b}(\mathbb{Q})$ with $P + P' = 2 \cdot R$.
4. (Finitely many representatives) There is a finite subset $S$ of $E_{a,b}(\mathbb{Q})$ such that for every $P \in E_{a,b}(\mathbb{Q})$ there are $R \in E_{a,b}(\mathbb{Q})$ and $Q \in S$ with
   $$
   P = 2 \cdot R + Q.
   $$
5. (Quotient group) Let $P_2(E_{a,b}(\mathbb{Q})) = \{2 \cdot R : R \in E_{a,b}(\mathbb{Q})\}$ be the subgroup from the entry on torsion subsets of abelian groups. Then the quotient group $E_{a,b}(\mathbb{Q})/P_2(E_{a,b}(\mathbb{Q}))$ is a finite group.
:::

## 직관

[[halving-a-point|두 배인 점의 판정]]에 따르면 어떤 점이 두 배인지는 $x - e_1$, $x - e_2$, $x - e_3$이 제곱인지에 달려 있습니다. 제곱이 아니라면 얼마나 모자랄까요? 각 값에서 제곱을 떼어 내고 남는 정수 $b_1$, $b_2$, $b_3$이 그 답입니다. 셋이 모두 $1$이면 점은 두 배입니다.

이 세 정수로 점을 분류하면 두 가지가 좋습니다. 첫째, 같은 분류에 드는 두 점을 더하면 세 값이 모두 제곱이 되어 합이 두 배가 됩니다. 곱셈에서 $b \cdot b$가 제곱인 것과 같은 일입니다. 둘째, 분류의 가짓수가 유한합니다. 세 값의 곱이 제곱이므로, 한 값에 홀수 번 들어 있는 소수는 다른 값에도 들어 있어야 합니다. 분모를 없앤 값으로 계산하면 그런 소수는 두 값의 차를 나누고, 따라서 근의 차를 나눕니다. 근의 차는 곡선이 정해지면 정해진 정수이므로 그런 소수는 유한 개뿐입니다.

그러니 분류마다 점을 하나씩 정해 두면, 아무 점이나 같은 분류의 정해 둔 점과 더해 두 배로 만들 수 있습니다. $y = 0$인 점은 세 값 가운데 $0$이 있어 분류하지 않습니다. 그런 점은 셋뿐이므로 $\mathbf{o}$와 함께 그대로 목록에 넣습니다.

이 정리는 점이 유한 개라고 말하지 않습니다. 두 배인 점을 구별하지 않을 때 유한 개라는 뜻입니다. 정수에서 짝수를 구별하지 않으면 $0$과 $1$만 남지만 정수가 무한히 많은 것과 같습니다.

## 증명

:::idea
$m - e_1e^2$, $m - e_2e^2$, $m - e_3e^2$의 곱은 $n^2$이다. $b_i$의 소인수는 이 셋 가운데 다른 하나도 나누므로 근의 차를 나눈다. (3)은 세 $x$좌표에서 한 근을 뺀 값의 곱이 제곱이라는 등식에서, (4)는 유한 개의 존재를 하나의 함수로 모으는 보조정리에서 나온다.
:::

:::hint
소수 $q$가 $|b_1|$을 나누면 $m - e_1e^2$에서 $q$의 지수는 홀수입니다. 세 수의 곱에서 $q$의 지수는 짝수입니다.
:::

:::hint
소수 $q$가 $m - e_1e^2$과 $m - e_2e^2$을 모두 나누면 $q$는 $(e_1 - e_2)e^2$을 나눕니다. $q$가 $e$를 나눌 수 있을까요?
:::

:::proof
$f = X^3 + aX + b$라 하자. [[points-of-order-two|위수가 2인 점]]의 (3)에 의해 $f = (X - e_1)(X - e_2)(X - e_3)$이다.

**(1)의 증명.** $f$는 최고차계수가 $1$인 정수 계수의 다항식이므로 [[gauss-lemma|가우스 보조정리]]의 (3)에 의해 유리수 근은 정수이다. 셋은 서로 다르므로 $N$은 $0$이 아닌 정수의 절댓값이다.

**(2)의 증명.** $x = m/e^2$, $y = n/e^3$이라 하고 $z_i = m - e_ie^2 = e^2(x - e_i)$라 하자. $y^2 = f(x)$의 양변에 $e^6$을 곱하면
$$
z_1z_2z_3 = n^2
$$
이고 $n \ne 0$이므로 $z_1$, $z_2$, $z_3$은 $0$이 아닌 정수이다. $w_i$를 그 제곱이 $|z_i|$를 나누는 가장 큰 자연수라 하면, 제곱 인수가 없는 수의 (2)의 (i)에 의해 $|z_i| = c_iw_i^2$이고 $c_i$는 제곱 인수가 없는 수이다. $z_i > 0$이면 $b_i = c_i$, $z_i < 0$이면 $b_i = -c_i$라 하면 된다. $b_iw_i^2 = z_i$이고 $w_i \ne 0$이므로 $w_i$를 정하면 $b_i$는 하나뿐이다. 유리점의 좌표의 분모의 (2)에 의해 $m$, $n$, $e$는 $P$로 정해지므로 $b_i$, $w_i$도 그렇다.

소수 $q$가 $|b_i|$를 나눈다고 하자. $|b_i|$는 제곱 인수가 없으므로 $|b_i|$에서 $q$의 지수는 $1$이고, [[exponent-of-a-prime-is-additive|곱에서 소수의 지수]]의 (1)에 의해 $|z_i|$에서 $q$의 지수는 홀수이다. 같은 (1)에 의해 $|z_1||z_2||z_3| = n^2$에서 $q$의 지수는 짝수이므로, $j \ne i$이고 $|z_j|$에서 $q$의 지수가 홀수인 $j$가 있다. 따라서 $q$는 $z_i$와 $z_j$를 모두 나누고
$$
z_j - z_i = (e_i - e_j)e^2
$$
도 나눈다. $q \mid e$이면 $q$는 $m = z_i + e_ie^2$도 나누어 $\gcd(m, e) = 1$을 나누므로([[common-divisor-divides-gcd|공약수는 최대공약수를 나눈다]]의 1) 모순이다. 따라서 $q \nmid e$이고, [[euclids-lemma|유클리드 보조정리]]에 의해 $q \mid e_i - e_j$이다. 그러므로 $q \mid N$이다.

**(3)의 증명.** $P' = -P$이면 $P + P' = \mathbf{o} = 2 \cdot \mathbf{o}$이다. $P' \ne -P$라 하자. $P = (x, y)$, $P' = (x', y')$이고 $P + P' = (x'', y'')$이라 하자. 두 점에 (2)를 써서 $x - e_i = b_i(w_i/e)^2$이고 $x' - e_i = b_i(w_i'/e')^2$이라 하면
$$
\begin{aligned}
&(x - e_i)(x' - e_i) \\
&\qquad = \left(\frac{b_iw_iw_i'}{ee'}\right)^2
\end{aligned}
$$
이고 이것은 $0$이 아닌 유리수의 제곱이다. 두 배인 점의 판정의 (1)에 의해 $(x - e_i)(x' - e_i)(x'' - e_i)$도 유리수의 제곱이므로, 나누면 $x'' - e_i$는 유리수의 제곱이다. $i = 1, 2, 3$에서 모두 그러므로 그 항목의 (2)에 의해 $P + P' = 2 \cdot R$인 $R \in E_{a,b}(\mathbb{Q})$가 있다.

**(4)의 증명.** *나타나는 세 정수는 유한 가지이다.* $N$의 소인수는 모두 $N$ 이하이므로 그 전체의 집합 $\Pi$는 $\{1, \dots, N\}$의 부분집합이고, [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 유한집합이다. 소인수가 모두 $\Pi$에 드는 제곱 인수가 없는 수 전체의 집합 $Q_\Pi$는 제곱 인수가 없는 수의 (3)의 (ii)에 의해 유한집합이다. $B = Q_\Pi \cup \{-c : c \in Q_\Pi\}$도 유한집합이다([[image-of-finite-set|유한집합의 상]]의 1과 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 3). [[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (1)을 두 번 쓰면 $B \times B \times B$는 유한집합이다. $y$좌표가 $0$이 아닌 점 $P$ 전체에 대한 $\beta(P)$의 집합을 $I$라 하면 (2)에 의해 $I \subseteq B \times B \times B$이므로 $I$는 유한집합이다. 그런 점이 없으면 $I = \emptyset$이다.

*나타나는 세 정수마다 점 하나.* $I$의 정의에 의해, 모든 $t \in I$에 대하여 $y$좌표가 $0$이 아니고 $\beta(P) = t$인 점 $P \in E_{a,b}(\mathbb{Q})$가 있다. $I$는 유한집합이므로 [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (2)에 의해, 모든 $t \in I$에서 $\xi(t)$의 $y$좌표가 $0$이 아니고 $\beta(\xi(t)) = t$인 함수 $\xi : I \to E_{a,b}(\mathbb{Q})$가 있다. 여기서 쓰는 것은 유한 번의 존재를 귀납으로 모으는 것뿐이고 선택 공리는 쓰지 않는다.

*목록.* $S$를 $\mathbf{o}$, $(e_1, 0)$, $(e_2, 0)$, $(e_3, 0)$과 $t \in I$에 대한 $-\xi(t)$ 전체로 이루어진 집합이라 하자. 유한집합의 상과 유한집합의 합집합이므로 $S$는 유한집합이다. $P \in E_{a,b}(\mathbb{Q})$라 하자. $P = \mathbf{o}$이거나 $P$의 $y$좌표가 $0$이면, $P$는 $\mathbf{o}$이거나 $(e_i, 0)$ 가운데 하나이므로 $P \in S$이고 $P = 2 \cdot \mathbf{o} + P$이다. $P$의 $y$좌표가 $0$이 아니면 $t = \beta(P) \in I$이고 $\beta(\xi(t)) = t$이므로, (3)에 의해 $P + \xi(t) = 2 \cdot R$인 $R$이 있다. 따라서 $P = 2 \cdot R + (-\xi(t))$이고 $-\xi(t) \in S$이다.

**(5)의 증명.** $H = P_2(E_{a,b}(\mathbb{Q}))$라 하고, $Q \in S$에 [[left-coset|잉여류]] $Q + H$를 대응시키는 함수 $S \to E_{a,b}(\mathbb{Q})/H$를 생각하자. $P \in E_{a,b}(\mathbb{Q})$이면 (4)에 의해 $P = 2 \cdot R + Q$, $Q \in S$이고 $-Q + P = 2 \cdot R \in H$이므로 $P + H = Q + H$이다. 따라서 이 함수는 전사이고, 유한집합의 상의 1에 의해 몫군은 유한집합이다.
:::

## 예시와 반례

:::example[y² = x³ − 25x 의 점들의 세 정수]
$(e_1, e_2, e_3) = (-5, 0, 5)$로 두면 $N = |(-5)(-10)(-5)| = 250 = 2 \cdot 5^3$이므로 $b_i$의 소인수는 $2$나 $5$입니다.

- $(-4, 6)$: $1$, $-4$, $-9$이므로 $\beta = (1, -1, -1)$입니다.
- $(45, 300)$: $50 = 2 \cdot 5^2$, $45 = 5 \cdot 3^2$, $40 = 10 \cdot 2^2$이므로 $\beta = (2, 5, 10)$입니다.
- $(25/4, 75/8)$: $e = 2$이고 $45 = 5 \cdot 3^2$, $25 = 5^2$, $5$이므로 $\beta = (5, 1, 5)$입니다.
- $(-5/9, 100/27)$: $e = 3$이고 $40$, $-5$, $-50$이므로 $\beta = (10, -5, -2)$입니다.

$45$는 $3$으로 나누어떨어지지만 $3$은 제곱으로만 들어 있어 $b_i$에 남지 않습니다.
:::

:::example[세 정수가 모두 1 인 점]
$y^2 = x^3 - 25x$의 $(1681/144, 62279/1728)$에서는 $e = 12$이고 $1681 + 720 = 49^2$, $1681 = 41^2$, $1681 - 720 = 31^2$이므로 $\beta = (1, 1, 1)$입니다. 두 배인 점의 판정에 의해 이 점은 두 배이고, 실제로 $2 \cdot (-4, -6)$입니다.
:::

:::counterexample[유리점이 무한히 많은 곡선]
(4)와 (5)에서 유리점이 유한 개라는 결론은 나오지 않습니다. $y^2 = x^3 - 25x$는 이 정리의 가정을 모두 만족하지만, 뒤의 [[mordell-theorem-with-rational-two-torsion|모델 정리의 한 경우]]에서 보듯이 $(-4, 6)$의 정수배는 모두 서로 다릅니다.
:::

:::counterexample[근이 하나만 유리수인 곡선에서 (2)의 증명]
(2)의 증명은 세 근이 모두 유리수라는 데 기댑니다. $y^2 = x^3 + 1$에서 유리수 근은 $-1$뿐이고, $x^3 + 1 = (x + 1)(x^2 - x + 1)$의 뒤 인수는 유리수 계수의 일차식 둘로 갈라지지 않습니다. 그래서 정수 셋을 정할 수 없고 두 배인 점의 판정도 그대로 쓸 수 없습니다. 출처 항목 `li-mordell-weil`의 글은 이런 곡선까지 포함한 정리를 유리수체보다 큰 체로 옮겨 증명합니다. 이 강의는 그 증명을 다루지 않습니다.
:::

## 확인 질문

:::check[b₁ 과 b₂ 를 알면 b₃ 는 얼마나 정해지나요?]
완전히 정해집니다. $z_1z_2z_3 = n^2$이므로 $b_1b_2b_3$은 $0$이 아닌 정수의 제곱입니다. 그래서 $b_3$의 부호는 $b_1b_2$의 부호와 같고, $|b_3|$의 소인수는 $|b_1|$과 $|b_2|$ 가운데 정확히 하나만 나누는 소수들입니다. $b_1 = 2$, $b_2 = 5$이면 $b_3 = 10$입니다.
:::

:::check[P 와 P′ 의 세 정수가 같으면 P − P′ 도 두 배일까요?]
그렇습니다. $P + P' = 2 \cdot R$이면 $P - P' = 2 \cdot R - 2 \cdot P' = 2 \cdot (R - P')$입니다. 그래서 증명에서 $-\xi(t)$ 대신 $\xi(t)$를 $S$에 넣어도 됩니다.
:::

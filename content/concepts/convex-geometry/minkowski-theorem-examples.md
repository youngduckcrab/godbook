---
title: 민코프스키 정리로 얻는 정수해
title_en: Integer Solutions from Minkowski's Theorem
aliases: [민코프스키 일차형식 정리, 민코프스키 정리의 응용, 격자로 보는 두 제곱수의 합, Minkowski's linear forms theorem, two squares theorem via Minkowski]
kind: proposition
field: convex-geometry
msc: ["11H06", "11E25"]
level: undergrad
summary: "민코프스키 볼록체 정리에 상자와 원판을 넣어 정수해를 얻는다. 연립 일차식의 절댓값을 정해진 크기 아래로 만드는 0 이 아닌 정수점이 있고, −1 이 법 p 의 제곱과 합동인 소수 p 는 두 제곱수의 합이다."
proof: full
requires: [set, subset, function, prime-number, congruence-modulo-n, congruence-arithmetic, integers-modulo-n, legendre-symbol-of-minus-one, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, square-root-exists, finite-product-of-reals, definition-of-pi, matrix, matrix-vector-product, determinant, group-homomorphism, homomorphism-kernel-and-image, first-isomorphism-theorem, lagrange-theorem, quotient-group, euclidean-metric-on-rn, open-ball, convex-set, heine-borel-in-rn, closed-box-in-rn, jordan-measurable-set, area-of-a-disc, sum-of-two-squares-for-primes, lattice-in-rn, minkowski-convex-body-theorem]
sources:
  - ref: stein-algebraic-number-theory
    loc: "7.1절 The Class Group, Lemma 7.1.5 (p.80)"
    checked: original
    note: "이 항목의 (1)과 (3)이 쓰는 정리가 Lemma 7.1.5 이다. 어떤 집합과 격자에 쓰는지는 이 항목이 정했다."
  - ref: stein-elementary-number-theory
    loc: "5.7절 Sums of Two Squares, Theorem 5.7.1 (p.117), Lemma 5.7.5 와 Theorem 5.7.1 (⇐) 의 증명 (pp.119–120)"
    checked: original
    note: "(3)의 결론은 Theorem 5.7.1 을 소수에 읽은 것의 한쪽이다. 출처의 증명은 연분수의 Lemma 5.7.5 로 0 < b² + c² < 2p 이고 p 가 b² + c² 을 나누는 b, c 를 얻는다. 이 항목은 같은 부등식을 원판에 쓴 민코프스키 정리로 얻고, p 의 배수이면서 0 과 2p 사이에 있는 수는 p 뿐이라는 마지막 단계는 출처와 같다."
  - ref: wright-theory-of-algebraic-numbers
    loc: "17장 Structure of the Group of Units in a Number Ring, Theorem 104 (p.112), 증명 pp.115–117"
    checked: original
    note: "(1)이 Theorem 104 이다. 출처는 이것을 수의 기하학에 있는 민코프스키의 고전적인 정리라고 소개하고, 가역원군을 다루는 Lemma 103 의 증명에 쓴 뒤 pp.115–117 에서 증명한다. 출처는 평행다면체를 정수점만큼 옮긴 것들의 부피를 큰 정육면체와 견주고, 등호인 경우는 조금 키운 평행다면체의 극한으로 얻는다. 이 항목은 격자와 닫힌 상자에 볼록체 정리를 써서 증명한다."
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, 장 끝의 문제, alg-NT/classgrp.tex:1162–1174"
    checked: original
    note: "4 로 나눈 나머지가 1 인 소수 p 에 대하여 a² + b² = p 이고 a > b > 0 인 정수 a, b 가 하나씩뿐임을 보이라는 문제이다. 있다는 부분이 (3)의 결론이다. 힌트는 ℚ(i) 에서 분해하라는 것으로, 이 항목의 마지막 확인 질문이 견주는 가우스 정수의 길이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$의 격자와 여부피 $\operatorname{covol}$은 [[lattice-in-rn|ℝⁿ 의 격자와 여부피]]의 것이고, $\det$는 [[determinant|행렬식]]의 것이다. 행렬 $M$과 벡터의 곱 $Mx$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 것이고, 실수의 열의 곱은 [[finite-product-of-reals|실수의 유한 곱]]의 것이다. 합동은 [[congruence-modulo-n|합동]], 소수는 [[prime-number|소수]]의 것이다. $\mathbb{Z}^n$은 값이 모두 정수인 $\mathbb{R}^n$의 점 전체의 집합이다.

1. (일차식의 크기) $M$이 $\det M \ne 0$인 $n \times n$ 행렬이고 $c_1, \dots, c_n$이 양수이며 $c_1 c_2 \cdots c_n \ge |\det M|$이라 하자. 그러면 모든 $i \in \{1, \dots, n\}$에서 $|(Mx)_i| \le c_i$인 $0$이 아닌 $x \in \mathbb{Z}^n$이 있다.
2. (합동식이 정하는 격자) $m$이 자연수이고 $u$가 정수이면
   $$
   \begin{aligned}
   &\mathfrak{L}_{m,u} = \{x \in \mathbb{Z}^2 : \\
   &\quad x_1 \equiv u x_2 \!\!\pmod m\}
   \end{aligned}
   $$
   은 $\mathbb{R}^2$의 격자이고 여부피는 $m$이다. $u^2 \equiv -1 \pmod m$이면 모든 $x \in \mathfrak{L}_{m,u}$에서 $x_1^2 + x_2^2$은 $m$의 배수이다.
3. (두 제곱수의 합) $p$가 소수이고 $u^2 \equiv -1 \pmod p$인 정수 $u$가 있으면, $x_1^2 + x_2^2 = p$인 $x \in \mathfrak{L}_{p,u}$가 있다. 특히 $p = 2$이거나 $p \equiv 1 \pmod 4$인 소수 $p$는 두 정수의 제곱의 합이다.
:::

:::english
$n$ is a natural number. Lattices in $\mathbb{R}^n$, the covolume, $\det$, the product $Mx$ of a matrix and a vector, finite products of reals, congruences and primes are as in the corresponding entries. $\mathbb{Z}^n$ is the set of points of $\mathbb{R}^n$ all of whose values are integers.

1. (Size of linear forms) Let $M$ be an $n \times n$ matrix with $\det M \ne 0$ and let $c_1, \dots, c_n$ be positive numbers with $c_1 c_2 \cdots c_n \ge |\det M|$. Then there is a nonzero $x \in \mathbb{Z}^n$ with $|(Mx)_i| \le c_i$ for every $i \in \{1, \dots, n\}$.
2. (The lattice of a congruence) If $m$ is a natural number and $u$ is an integer, then
   $$
   \begin{aligned}
   &\mathfrak{L}_{m,u} = \{x \in \mathbb{Z}^2 : \\
   &\quad x_1 \equiv u x_2 \!\!\pmod m\}
   \end{aligned}
   $$
   is a lattice in $\mathbb{R}^2$ of covolume $m$. If $u^2 \equiv -1 \pmod m$, then $x_1^2 + x_2^2$ is a multiple of $m$ for every $x \in \mathfrak{L}_{m,u}$.
3. (Sums of two squares) If $p$ is a prime and there is an integer $u$ with $u^2 \equiv -1 \pmod p$, then there is $x \in \mathfrak{L}_{p,u}$ with $x_1^2 + x_2^2 = p$. In particular every prime $p$ with $p = 2$ or $p \equiv 1 \pmod 4$ is a sum of two integer squares.
:::

## 직관

민코프스키 정리를 쓰는 방법은 늘 같습니다. 원하는 정수해가 격자의 점이 되도록 격자를 고르고, 원하는 부등식이 볼록집합이 되도록 집합을 고른 뒤, 부피와 여부피를 견줍니다.

(3)에서는 두 조건을 나누어 맡깁니다. $x_1^2 + x_2^2$이 $p$의 배수라는 것은 격자가 보장합니다. $x_1^2 + x_2^2$이 작다는 것은 원판이 보장합니다. $p$의 배수이면서 $0$보다 크고 $2p$보다 작은 수는 $p$뿐이므로 등식이 나옵니다. 부등식 하나로 등식을 얻는 셈입니다.

여유는 아주 넉넉하지는 않습니다. 원판으로 얻는 어림은 $x_1^2 + x_2^2 \le \frac{4}{\pi}p$이고, $\frac{4}{\pi}$가 $2$보다 작다는 것이 꼭 필요합니다.

## 증명

:::idea
(1)은 격자 $\{Mx : x \in \mathbb{Z}^n\}$과 닫힌 상자에, (3)은 격자 $\mathfrak{L}_{p,u}$와 넓이가 $4p$인 원판에 민코프스키 볼록체 정리의 콤팩트 꼴을 씁니다.
:::

:::hint
(2)의 여부피는 $\mathbb{Z}$-기저를 찾지 않고도 $\mathbb{Z}^2$ 안에서의 지표로 알 수 있습니다. $x$를 법 $m$의 $x_1 - ux_2$로 보내 보십시오.
:::

:::proof
"격자 ($n$)"은 [[lattice-in-rn]], "볼록체 ($n$)"은 [[minkowski-convex-body-theorem]]의 번호이다.

**1의 증명.** 격자 (1)의 (iii)에 의해 $\mathfrak{L} = \{Mx : x \in \mathbb{Z}^n\}$은 여부피가 $|\det M|$인 격자이다. $S$를 $(-c_1, \dots, -c_n)$과 $(c_1, \dots, c_n)$이 정하는 닫힌 상자라 하자. [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (3)과 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (4)에 의해 $S$는 콤팩트이고 볼록이며 조르당 가측이고, 모든 $i$에서 $|y_i| \le c_i$인 $y$ 전체이므로 원점에 대해 대칭이다. 부피는 $2^n c_1 \cdots c_n \ge 2^n |\det M|$이다. 볼록체 (2)에 의해 $S$에 $0$이 아닌 $\mathfrak{L}$의 점 $Mx$가 있다. $Mx \ne 0$이므로 $x \ne 0$이다.

**2의 증명.** $x \in \mathbb{Z}^2$를 $[x_1 - ux_2] \in \mathbb{Z}_m$으로 보내는 함수 $\theta : \mathbb{Z}^2 \to \mathbb{Z}_m$은 덧셈군의 준동형이다. 모든 정수 $a$에서 $\theta(ae_1) = [a]$이므로 $\theta$는 전사이고, 그 핵은 $\mathfrak{L}_{m,u}$이다. [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 $\mathbb{Z}^2/\mathfrak{L}_{m,u} \cong \mathbb{Z}_m$이므로 $[\mathbb{Z}^2 : \mathfrak{L}_{m,u}] = m$이다. $\mathbb{Z}^2$은 여부피가 $1$인 격자이므로 격자 (2)의 (i)에 의해 $\mathfrak{L}_{m,u}$는 여부피가 $m$인 격자이다. $u^2 \equiv -1 \pmod m$이고 $x \in \mathfrak{L}_{m,u}$이면 [[congruence-arithmetic|합동은 덧셈, 곱셈과 양립한다]]의 (1), (2)에 의해
$$
\begin{aligned}
x_1^2 + x_2^2 &\equiv u^2 x_2^2 + x_2^2 \\
&\equiv -x_2^2 + x_2^2 = 0 \pmod m
\end{aligned}
$$
이다.

**3의 증명.** $R = \sqrt{4p/\pi}$라 하고 $S = C(0, R) \subseteq \mathbb{R}^2$이라 하자. [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)과 [[convex-set|볼록집합]]의 (3)에 의해 $S$는 콤팩트이고 볼록이며, $\lVert -x \rVert = \lVert x \rVert$이므로 원점에 대해 대칭이다. [[area-of-a-disc|원판의 넓이]]의 (1)에 의해 $S$는 조르당 가측이고 넓이는 $\pi R^2 = 4p$이다. 이것은 $2^2 \operatorname{covol}(\mathfrak{L}_{p,u})$와 같다. 볼록체 (2)에 의해 $S$에 $0$이 아닌 $x \in \mathfrak{L}_{p,u}$가 있다. [[definition-of-pi|원주율]]의 (4)에 의해 $\pi > 2$이므로
$$
0 < x_1^2 + x_2^2 \le \frac{4p}{\pi} < 2p
$$
이다. (2)에 의해 $x_1^2 + x_2^2$은 $p$의 배수이므로 $p$와 같다.

$p = 2$이면 $u = 1$이 $u^2 \equiv -1 \pmod 2$를 만족하고, $p \equiv 1 \pmod 4$이면 [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (3)에 의해 그런 $u$가 있다.
:::

## 예시와 반례

:::example[$p = 13$에서 격자와 원판]
$5^2 = 25 \equiv -1 \pmod{13}$이므로 $u = 5$로 잡습니다. $\mathfrak{L}_{13,5}$는 $x_1 - 5x_2$가 $13$의 배수인 정수점 전체입니다. $x_2 = 1$이면 $x_1 = 5$나 $-8$ 등이고 $5^2 + 1^2 = 26$은 아직 큽니다. $x_2 = 2$이면 $x_1 = 10$이나 $-3$ 등이고, $(-3, 2)$에서 $9 + 4 = 13$입니다. 정리의 원판은 $x_1^2 + x_2^2 \le \frac{52}{\pi}$인 점 전체이고 $\frac{52}{\pi} < 26$이므로, 원판에 드는 $0$이 아닌 격자의 점은 모두 $x_1^2 + x_2^2 = 13$을 만족합니다.
:::

:::example[두 일차식을 함께 작게 만들기]
$M$이 첫째 행이 $(1, \sqrt{2})$, 둘째 행이 $(1, -\sqrt{2})$인 행렬이면 $|\det M| = 2\sqrt{2}$입니다. $c_1 c_2 = 2\sqrt{2}$인 양수 $c_1$, $c_2$를 어떻게 잡아도 (1)에 의해 $|x_1 + \sqrt{2}x_2| \le c_1$이고 $|x_1 - \sqrt{2}x_2| \le c_2$인 $0$이 아닌 정수점이 있습니다. 두 식을 곱하면 $|x_1^2 - 2x_2^2| \le 2\sqrt{2}$입니다. $c_2$를 아주 작게 잡으면 $x_1 - \sqrt{2}x_2$가 $0$에 가까운 해를 얻습니다.
:::

:::counterexample[$-1$이 제곱과 합동이 아닌 $p = 3$]
$u^2 \equiv -1 \pmod 3$인 정수 $u$는 없습니다. $u^2$은 법 $3$으로 $0$이나 $1$과 합동이기 때문입니다. $\mathfrak{L}_{3,1}$은 여부피가 $3$인 격자이지만 $(1, 1)$에서 $x_1^2 + x_2^2 = 2$가 $3$의 배수가 아닙니다. 원판에서 작은 점을 얻는 데까지는 되지만 마지막 단계가 막힙니다. 실제로 $3$은 두 정수의 제곱의 합이 아닙니다.
:::

## 확인 질문

:::check[(1)에서 $M$이 단위행렬이고 $c_i$가 모두 $1$이면 어떤 말이 되는가?]
모든 성분의 절댓값이 $1$ 이하인 $0$이 아닌 정수점이 있다는 말입니다. $e_1$이 그런 점입니다. $c_i$를 모두 $1$보다 작은 수로 바꾸면 그런 점은 없습니다. $c_1 \cdots c_n \ge |\det M|$이라는 가정이 이때 깨집니다.
:::

:::check[(3)과 가우스 정수로 하는 증명은 무엇이 같고 무엇이 다른가?]
[[sum-of-two-squares-for-primes|페르마의 두 제곱수 정리]]의 (1)도 $u^2 \equiv -1 \pmod p$인 $u$에서 시작합니다. 그 뒤에 가우스 정수의 증명은 $p$가 $\mathbb{Z}[i]$에서 쪼개진다는 것을 쓰고, 여기서는 작은 격자의 점이 있다는 것을 씁니다. 두 증명 모두 $u$가 있다는 사실이 필요합니다.
:::

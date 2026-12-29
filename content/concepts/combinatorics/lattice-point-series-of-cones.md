---
title: 격자점의 형식 급수
title_en: Formal Series over Lattice Points
aliases: [격자점 급수, 격자점의 생성함수, 여러 변수의 로랑 다항식, 형식적 로랑 급수, formal Laurent series, multivariate Laurent polynomial, integer point generating function, lattice point series]
kind: definition
field: combinatorics
msc: ["52B20", "05A15"]
level: undergrad
summary: "격자점마다 정수를 하나씩 매긴 함수를 형식 급수로 본다. 0 이 아닌 값이 유한 개인 것들은 정역을 이루고, 형식 급수 전체는 그 위의 가군이다. 집합 하나를 그 안의 격자점을 세는 급수로 적으면, 반열린 단체 뿔의 급수는 유한 개의 인수를 곱해 유한하게 만들 수 있고, 격자 방향의 평행이동으로 변하지 않는 집합의 급수는 0 이 아닌 인수를 곱해 없앨 수 있다."
requires: [function, set-operations, finite-set, subset-of-finite-set, disjoint-union-count, image-of-finite-set, recursion-theorem, maximum-of-finite-set, group, group-homomorphism, ring, ring-examples, ring-homomorphism, integral-domain, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, product-over-a-finite-set-in-a-commutative-ring, module, submodule, laurent-polynomial-ring, formal-power-series, linear-independence, lattice-points-on-a-segment, lattice-in-rn, compact-metric-closed-and-bounded, lattice-points-of-a-half-open-cone]
sources:
  - ref: beck-haase-sottile-brion
    loc: "'Proofs' 절, 식 (6), p.6; Theorem 7 앞의 문단, Theorem 7과 그 증명, Lemma 8과 그 증명, p.7; 첫머리의 식 (1), p.1; 'Proofs' 절의 뿔의 예, p.4; 단체 뿔의 생성함수, p.5"
    checked: original
    note: "출처는 여러 변수의 복소수 계수 로랑 다항식환 위에서 형식적 로랑 급수들이 이루는 가군을 쓴다. 이 항목은 계수를 정수로 하고, 급수와 로랑 다항식을 격자점 전체에서 정수로의 함수로 정의한다. (6)의 등식은 Theorem 7의 증명 첫머리의 등식을 반열린 뿔로 넓힌 것이고, 출처 p.5는 뿔을 평행육면체의 평행이동으로 덮어 같은 식을 얻는다. 여기서는 인수를 하나씩 곱하며 증명한다. (5)의 (ii)의 둘째 문장은 Lemma 8의 증명에 나오는 등식이다. 출처는 이어서 급수를 유리함수로 보내는 가군 준동형을 만들지만 이 항목은 유리함수를 쓰지 않는다. 예시 '반직선의 급수' 는 p.1 의 식 (1)과, 예시 '평면의 뿔' 은 p.4 의 뿔 ℝ≥0(0, 1) + ℝ≥0(2, 1) 의 계산과 같은 발상이고, 반례 '없어지는 전체 직선' 은 Lemma 8 에서 뿔이 직선 하나인 경우이다."
  - ref: koppe-verdoolaege-half-open
    loc: "3.1 절, 식 (27)과 그 뒤의 문단, p.11–12"
    checked: original
    note: "출처의 식 (27)은 단체 뿔의 생성함수를 평행육면체의 격자점의 합을 분자로, 생성원마다의 인수의 곱을 분모로 한 분수로 적은 것이고, p.12는 뿔의 조건 가운데 몇 개가 순부등식일 때 평행육면체를 어떻게 바꾸면 같은 식이 성립하는지 적는다. (6)은 이것을 분모를 곱한 꼴로 적은 것이다. 출처의 뿔의 끝점은 격자점이 아니어도 된다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$N$은 자연수이다. 격자점과 $\mathbb{Z}^N$은 [[lattice-points-on-a-segment|선분 위의 격자점]]의 것이다. 격자점의 합과 차, 정수배는 $\mathbb{R}^N$에서의 것이고 다시 격자점이다. $w \in \mathbb{R}^N$과 $X \subseteq \mathbb{R}^N$에 대하여 $w + X = \{w + x : x \in X\}$로 쓴다. 유한집합 위의 합 $\sum$은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군에서의 유한집합 위의 합]], 유한집합 위의 곱 $\prod$는 [[product-over-a-finite-set-in-a-commutative-ring|가환환에서의 유한집합 위의 곱]]의 것이다.

**형식 급수.** $\mathbb{Z}^N$에서 $\mathbb{Z}$로의 [[function|함수]]를 $\mathbb{Z}^N$ 위의 **형식 급수**(formal series)라 하고, 그 전체의 집합을 $\mathcal{S}_N$으로 쓴다. $s \in \mathcal{S}_N$의 **받침**(support)은 $\operatorname{supp} s = \{m \in \mathbb{Z}^N : s(m) \ne 0\}$이다. 받침이 유한집합인 형식 급수 전체의 집합을 $\mathcal{A}_N$으로 쓴다. 형식 급수의 덧셈은 값마다의 덧셈이다. 곧 $(s + t)(n) = s(n) + t(n)$이다. 이름은 급수이지만 무한히 많은 수를 더하지 않는다.

**곱.** $f \in \mathcal{A}_N$이고 $s \in \mathcal{S}_N$일 때 $fs \in \mathcal{S}_N$을 모든 $n \in \mathbb{Z}^N$에서
$$
(fs)(n) = \sum_{k \in \operatorname{supp} f} f(k)\,s(n - k)
$$
로 정한다. 유한 개의 항의 합이다. $\mathcal{A}_N$에 들지 않는 두 형식 급수의 곱은 정하지 않는다.

**격자점 하나와 집합의 급수.** $m \in \mathbb{Z}^N$에 대하여 $m$에서 값이 $1$이고 다른 격자점에서 값이 $0$인 $\mathcal{A}_N$의 원소를 $z^m$으로 쓴다. $z^m$은 한 덩어리의 기호이고, $z^0$을 $1$로도 쓴다. $X \subseteq \mathbb{R}^N$에 대하여 $X \cap \mathbb{Z}^N$의 점에서 값이 $1$이고 다른 격자점에서 값이 $0$인 형식 급수를 $[X]$로 쓰고 $X$의 **격자점 급수**(lattice point series)라 한다. 이 항목의 대괄호는 동치류나 행렬을 뜻하지 않는다.

다음이 성립한다. 아래에서 $f, g \in \mathcal{A}_N$, $s \in \mathcal{S}_N$, $m, n, w \in \mathbb{Z}^N$이다.

1. (환) $fg \in \mathcal{A}_N$이고, 위의 덧셈과 곱셈으로 $\mathcal{A}_N$은 단위원 $1 = z^0$을 갖는 가환환([[ring|환]]의 뜻)이다. $z^m z^n = z^{m+n}$이다.
2. (가군) $\mathcal{S}_N$은 위의 덧셈과 곱 $fs$를 스칼라배로 하여 환 $\mathcal{A}_N$ 위의 [[module|가군]]이고, $\mathcal{A}_N$은 그 [[submodule|부분가군]]이다. $(z^m s)(n) = s(n - m)$이다.
3. (정역)
   - (i) $\mathcal{A}_N$은 [[integral-domain|정역]]이다.
   - (ii) $w \ne 0$이면 $1 - z^w \ne 0$이다. $J$가 유한집합이고 $j \in J$마다 $w_j \in \mathbb{Z}^N$, $w_j \ne 0$이 정해져 있으면 $\prod_{j \in J} (1 - z^{w_j}) \ne 0$이다.
4. (변수가 하나인 경우) $N = 1$이라 하고 $1$에서의 값이 $1$인 $\mathbb{Z}^1$의 점을 $e_1$이라 하자. $f \in \mathcal{A}_1$을 모든 정수 $k$에서 $k$차 계수가 $f(ke_1)$인 [[laurent-polynomial-ring|로랑 다항식]]으로 보내는 함수는 $\mathcal{A}_1$에서 $\mathbb{Z}[t^{\pm 1}]$로의 [[ring-homomorphism|환 동형사상]]이고, $z^{ke_1}$을 $t^k$으로 보낸다.
5. (집합의 급수) $X \subseteq \mathbb{R}^N$이라 하자.
   - (i) $J$가 유한집합이고 $X$가 $X_j$($j \in J$)들의 서로소인 합집합이면 $[X] = \sum_{j \in J} [X_j]$이다.
   - (ii) $z^w [X] = [w + X]$이다. $w + X = X$이면 $(1 - z^w)[X] = 0$이다.
   - (iii) $X$가 [[compact-metric-closed-and-bounded|유계]]이면 $[X] \in \mathcal{A}_N$이다.
6. (반열린 단체 뿔) $r \ge 0$이 정수이고 $w_0, \dots, w_r \in \mathbb{Z}^N$이 $\mathbb{R}^N$에서 [[linear-independence|일차독립]]이며 $D = \{0, \dots, r\}$, $I \subseteq D$라 하자. $K_I$와 $\Pi_I$는 이들이 정하는 [[lattice-points-of-a-half-open-cone|반열린 단체 뿔과 반열린 평행육면체]]이다. $v \in \mathbb{Z}^N$이면
   $$
   \begin{aligned}
   &\Bigl(\,\prod_{i \in D} (1 - z^{w_i})\Bigr)\,[v + K_I] \\
   &\quad = [v + \Pi_I]
   \end{aligned}
   $$
   이고, 이것은 $\mathcal{A}_N$의 원소이다.
:::

:::english
$N$ is a natural number. Lattice points and $\mathbb{Z}^N$ are as in the entry on lattice points on a segment. Sums, differences and integer multiples of lattice points are taken in $\mathbb{R}^N$ and are again lattice points. For $w \in \mathbb{R}^N$ and $X \subseteq \mathbb{R}^N$ write $w + X = \{w + x : x \in X\}$. The sum $\sum$ over a finite set is the one in an abelian group, and the product $\prod$ over a finite set is the one in a commutative ring.

**Formal series.** A function from $\mathbb{Z}^N$ to $\mathbb{Z}$ is called a **formal series** on $\mathbb{Z}^N$, and the set of all of them is written $\mathcal{S}_N$. The **support** of $s \in \mathcal{S}_N$ is $\operatorname{supp} s = \{m \in \mathbb{Z}^N : s(m) \ne 0\}$. The set of all formal series with finite support is written $\mathcal{A}_N$. Formal series are added value by value, that is, $(s + t)(n) = s(n) + t(n)$. Despite the name, no infinite collection of numbers is ever added.

**Product.** For $f \in \mathcal{A}_N$ and $s \in \mathcal{S}_N$, define $fs \in \mathcal{S}_N$ by
$$
(fs)(n) = \sum_{k \in \operatorname{supp} f} f(k)\,s(n - k)
$$
for all $n \in \mathbb{Z}^N$. This is a sum of finitely many terms. The product of two formal series neither of which lies in $\mathcal{A}_N$ is not defined.

**Series of a lattice point and of a set.** For $m \in \mathbb{Z}^N$, let $z^m$ denote the element of $\mathcal{A}_N$ with value $1$ at $m$ and $0$ at all other lattice points. The symbol $z^m$ is a single unit, and $z^0$ is also written $1$. For $X \subseteq \mathbb{R}^N$, let $[X]$ denote the formal series with value $1$ at the points of $X \cap \mathbb{Z}^N$ and $0$ at all other lattice points; it is called the **lattice point series** of $X$. The brackets in this entry do not denote an equivalence class or a matrix.

The following hold. Below, $f, g \in \mathcal{A}_N$, $s \in \mathcal{S}_N$ and $m, n, w \in \mathbb{Z}^N$.

1. (Ring) $fg \in \mathcal{A}_N$, and with the above addition and multiplication $\mathcal{A}_N$ is a commutative ring with identity $1 = z^0$. We have $z^m z^n = z^{m+n}$.
2. (Module) $\mathcal{S}_N$ is an $\mathcal{A}_N$-module with the above addition and with the product $fs$ as scalar multiplication, and $\mathcal{A}_N$ is a submodule of it. We have $(z^m s)(n) = s(n - m)$.
3. (Integral domain)
   - (i) $\mathcal{A}_N$ is an integral domain.
   - (ii) If $w \ne 0$, then $1 - z^w \ne 0$. If $J$ is a finite set and $w_j \in \mathbb{Z}^N$ with $w_j \ne 0$ is given for each $j \in J$, then $\prod_{j \in J} (1 - z^{w_j}) \ne 0$.
4. (One variable) Let $N = 1$ and let $e_1$ be the point of $\mathbb{Z}^1$ whose value at $1$ is $1$. The function sending $f \in \mathcal{A}_1$ to the Laurent polynomial whose coefficient of degree $k$ is $f(ke_1)$ for every integer $k$ is a ring isomorphism from $\mathcal{A}_1$ to $\mathbb{Z}[t^{\pm 1}]$, and it sends $z^{ke_1}$ to $t^k$.
5. (Series of sets) Let $X \subseteq \mathbb{R}^N$.
   - (i) If $J$ is a finite set and $X$ is the disjoint union of the sets $X_j$ ($j \in J$), then $[X] = \sum_{j \in J} [X_j]$.
   - (ii) $z^w [X] = [w + X]$. If $w + X = X$, then $(1 - z^w)[X] = 0$.
   - (iii) If $X$ is bounded, then $[X] \in \mathcal{A}_N$.
6. (Half-open simplicial cones) Let $r \ge 0$ be an integer, let $w_0, \dots, w_r \in \mathbb{Z}^N$ be linearly independent in $\mathbb{R}^N$, and let $D = \{0, \dots, r\}$ and $I \subseteq D$. Let $K_I$ and $\Pi_I$ be the half-open simplicial cone and the half-open parallelepiped they determine. If $v \in \mathbb{Z}^N$, then
   $$
   \begin{aligned}
   &\Bigl(\,\prod_{i \in D} (1 - z^{w_i})\Bigr)\,[v + K_I] \\
   &\quad = [v + \Pi_I],
   \end{aligned}
   $$
   and this is an element of $\mathcal{A}_N$.
:::

## 직관

격자점마다 정수가 하나씩 적힌 장부를 생각합시다. 형식 급수는 이런 장부이고, 집합 $X$의 장부 $[X]$에는 $X$에 든 격자점에 $1$, 나머지에 $0$이 적혀 있습니다. 두 장부를 더하는 것은 같은 자리의 수를 더하는 것입니다. $z^m$을 곱하는 것은 장부를 통째로 $m$만큼 미는 것이고, 받침이 유한한 $f$를 곱하는 것은 유한 번 밀어서 정수배한 장부들을 더하는 것입니다.

두 장부가 모두 무한하면 곱을 정하지 않습니다. $s$와 $t$가 모두 값이 $1$인 상수함수라면 곱의 값으로 적을 합에 $1$이 무한히 많이 나오기 때문입니다. 그래서 곱의 왼쪽에는 받침이 유한한 것만 옵니다.

뿔의 장부는 무한하지만 규칙적입니다. 뿔을 생성원 $w_i$만큼 밀어 원래 것에서 빼면 $w_i$ 방향으로 처음 한 칸만 남습니다. 모든 생성원에 대해 이렇게 하면 평행육면체 하나만 남습니다. 이것이 (6)입니다.

전체 직선처럼 격자 방향으로 밀어도 그대로인 집합은 사정이 다릅니다. 민 것을 원래 것에서 빼면 아무것도 남지 않습니다. 정역인 $\mathcal{A}_N$ 안에서는 $0$이 아닌 것끼리 곱해 $0$이 되지 않지만, $\mathcal{S}_N$의 원소에 곱할 때는 이렇게 $0$이 될 수 있습니다. $0$이 아니고 받침이 유한한 장부에는 끝이 있어서 밀면 끝자리가 겹치지 않고 남지만, 끝이 없는 장부는 사라질 수 있습니다.

## 증명

:::idea
(1)과 (2)는 합의 순서를 바꾸는 계산이다. (3)은 받침에서 첫째 좌표가 가장 큰 점들을 고르고, 그 가운데 둘째 좌표가 가장 큰 점들을 고르는 일을 되풀이해 얻은 점 하나를 본다. 두 원소의 그런 점들의 합에서는 곱의 합에 항이 하나만 남는다. (6)은 생성원을 하나씩 곱하면서 그 방향의 계수가 한 칸으로 줄어드는 것을 본다.
:::

:::hint
$\operatorname{supp} f$를 그것을 품는 유한집합으로 바꾸어 더해도 $(fs)(n)$의 값은 같습니다. 이것을 먼저 확인해 두면 (1)과 (2)의 계산이 짧아집니다.
:::

:::hint
(6)에서 $K_I$를 $w_0$만큼 밀면, $w_0$의 계수에 대한 조건만 $1$만큼 밀립니다. $K_I$에서 이것을 빼면 무엇이 남습니까?
:::

:::proof
정수마다, 격자점마다 식으로 값을 정한 함수는 [[recursion-theorem|재귀 정리]]의 (1)의 것이다. "합의 ($n$)"은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군에서의 유한집합 위의 합]]의 번호이다. 유한집합의 부분집합, 두 유한집합의 합집합, 유한집합의 상이 유한집합이라는 것은 차례로 [[subset-of-finite-set|유한집합의 부분집합]]의 1, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3), [[image-of-finite-set|유한집합의 상]]에 의한다.

**준비.** (가) $f \in \mathcal{A}_N$이고 $X \subseteq \mathbb{Z}^N$이 $\operatorname{supp} f \subseteq X$인 유한집합이면, 합의 (7)의 (iii)에 의해
$$
(fs)(n) = \sum_{k \in X} f(k)\,s(n - k)
$$
이다. $k \in X - \operatorname{supp} f$이면 항이 $0$이기 때문이다.

(나) 격자점 $n$을 정하면, $s$를 $s(n)$으로 보내는 함수는 덧셈군 $\mathcal{S}_N$에서 $(\mathbb{Z}, +)$로의 [[group-homomorphism|군 준동형]]이다. 따라서 합의 (5)의 (i)에 의해 형식 급수의 유한집합 위의 합의 $n$에서의 값은 값들의 합이다.

덧셈은 값마다의 덧셈이므로 $\mathcal{S}_N$은 [[group|아벨군]]이다. 영원은 모든 값이 $0$인 함수이고 $-s$는 값이 $-s(n)$인 함수이다. $\operatorname{supp}(f + g) \subseteq \operatorname{supp} f \cup \operatorname{supp} g$이고 $\operatorname{supp}(-f) = \operatorname{supp} f$이므로 $\mathcal{A}_N$은 그 부분군이다.

**(1)과 (2)의 증명.** $X = \operatorname{supp} f$, $Y = \operatorname{supp} g$로 두고 $W = \{k + l : k \in X,\ l \in Y\}$라 하자. $W$는 유한집합 $X \times Y$(합의 (9))의 상이므로 유한집합이다. $(fg)(n) \ne 0$이면 $g(n - k) \ne 0$인 $k \in X$가 있고, $n = k + (n - k) \in W$이다. 곧 $\operatorname{supp}(fg) \subseteq W$이고 $fg \in \mathcal{A}_N$이다.

*결합.* $f(gs) = (fg)s$를 보이자. (가)와 합의 (6)의 (i), (9)에 의해
$$
\begin{aligned}
&((fg)s)(n) \\
&\quad = \sum_{j \in W} \Bigl(\sum_{k \in X} f(k)g(j - k)\Bigr) s(n - j) \\
&\quad = \sum_{k \in X} f(k) \sum_{j \in W} g(j - k)s(n - j)
\end{aligned}
$$
이다. $k \in X$라 하자. $j - k \notin Y$이면 $g(j - k) = 0$이므로, 합의 (7)의 (iii)에 의해 안쪽 합은 $j - k \in Y$인 $j \in W$ 위의 합과 같다. $l$을 $k + l$로 보내는 함수는 $Y$에서 그런 $j$ 전체의 집합으로의 전단사이므로, 합의 (3)에 의해 안쪽 합은
$$
\sum_{l \in Y} g(l)\,s(n - k - l) = (gs)(n - k)
$$
이다. 따라서 전체는 $(f(gs))(n)$이다.

*분배.* (가)에서 $X \cup Y$ 위의 합을 쓰면 합의 (4)의 (i)에 의해 $(f + g)s = fs + gs$이다. $t \in \mathcal{S}_N$이면 같은 번호에 의해 $f(s + t) = fs + ft$이다.

*$z^m$.* $\operatorname{supp} z^m = \{m\}$이므로 합의 (1)의 (iii)에 의해 $(z^m s)(n) = s(n - m)$이다. 특히 $z^0 s = s$이다. $s = z^{m'}$으로 두면 $s(n - m)$이 $1$인 것은 정확히 $n = m + m'$일 때이므로 $z^m z^{m'} = z^{m + m'}$이다.

이로써 $\mathcal{S}_N$이 [[module|가군]]이 되기 위한 스칼라배의 조건 (i)–(iv)가 모두 나왔다. 남은 것은 $\mathcal{A}_N$이 단위원을 갖는 가환환이라는 것이다.

*교환.* 고정한 $n$에서 $f(k)g(n - k) \ne 0$인 $k$는 $X' = \{k \in X : n - k \in Y\}$에 들고, $g(l)f(n - l) \ne 0$인 $l$은 $Y' = \{l \in Y : n - l \in X\}$에 든다. $k$를 $n - k$로 보내는 함수는 $X'$에서 $Y'$으로의 전단사이다. 합의 (7)의 (iii)과 (3)에 의해
$$
\begin{aligned}
(fg)(n) &= \sum_{k \in X'} f(k)\,g(n - k) \\
&= \sum_{l \in Y'} g(l)\,f(n - l) \\
&= (gf)(n)
\end{aligned}
$$
이다.

결합과 분배에서 $s$, $t$를 $\mathcal{A}_N$의 원소로 두면 $\mathcal{A}_N$에서의 결합법칙과 분배법칙이고, $z^0 f = f$이며 $z^0$은 $0$에서 값이 $1$이므로 영원이 아니다. 따라서 $\mathcal{A}_N$은 단위원 $z^0$을 갖는 가환환이고 $\mathcal{S}_N$은 $\mathcal{A}_N$-가군이다. $\mathcal{A}_N$은 덧셈의 부분군이고 $f, g \in \mathcal{A}_N$이면 $fg \in \mathcal{A}_N$이므로 [[submodule|부분가군]]이다.

**(3)의 증명.** (i) $X \subseteq \mathbb{Z}^N$이 공집합이 아닌 유한집합이라 하자. $X_0 = X$로 두고, $i = 1, \dots, N$에서 차례로 $X_i$를 $i$째 좌표가 $X_{i-1}$에서 가장 큰 $X_{i-1}$의 점 전체의 집합으로 둔다. [[maximum-of-finite-set|유한집합의 최댓값]]의 1에 의해 $X_i$는 모두 공집합이 아니다. $X_N$의 점들은 모든 좌표가 서로 같으므로 $X_N$은 한 점 집합이다. 그 점을 $M(X)$라 하자. 다음이 성립한다.

(다) $k \in X$이고 $k \ne M(X)$이면, $k$와 $M(X)$의 좌표가 다른 가장 작은 자리를 $i$라 할 때 $k_i < M(X)_i$이다. 실제로 $i$보다 앞의 좌표는 $M(X)$와 같으므로 $k \in X_{i-1}$이고, $M(X)_i$는 $X_{i-1}$의 점들의 $i$째 좌표의 최댓값이다.

$f, g \in \mathcal{A}_N$이 $0$이 아니라 하자. $X = \operatorname{supp} f$, $Y = \operatorname{supp} g$는 공집합이 아닌 유한집합이다. $p = M(X)$, $q = M(Y)$로 두고 $(fg)(p + q)$를 계산하자. $k \in X$이고 $k \ne p$이면 $l = p + q - k$는 $Y$에 들지 않는다. $l \in Y$라 하고 (다)의 $i$를 잡으면, $i$보다 앞의 자리에서 $l$의 좌표는 $q$의 좌표와 같고 $l_i = q_i + (p_i - k_i) > q_i$이다. 그러면 $l \ne q$이고 두 점의 좌표가 다른 가장 작은 자리가 $i$인데 $l_i > q_i$이므로 $Y$에 대한 (다)에 어긋난다. 따라서 $k \ne p$인 항은 모두 $0$이고, 합의 (4)의 (iv)에 의해 $(fg)(p + q) = f(p)g(q)$이다. $f(p) \ne 0$, $g(q) \ne 0$이고 $\mathbb{Z}$가 정역이므로([[integral-domain|정역]]의 (2)) 이 값은 $0$이 아니다. 곧 $fg \ne 0$이다.

(ii) $w \ne 0$이면 $1 - z^w = z^0 - z^w$의 $0$에서의 값은 $1$이므로 $1 - z^w \ne 0$이다. 둘째 문장은 (i)과 [[product-over-a-finite-set-in-a-commutative-ring|가환환에서의 유한집합 위의 곱]]의 (8)에서 나온다.

**(4)의 증명.** $k$를 $ke_1$로 보내는 함수는 $\mathbb{Z}$에서 $\mathbb{Z}^1$로의 전단사이고 합을 합으로 보낸다. $f \in \mathcal{A}_1$에 대응하는 함수를 $\Phi(f)$라 하자. $f(ke_1) \ne 0$인 정수 $k$는 유한 개이므로 정수 $a \le b$가 있어 그런 $k$는 모두 $a \le k \le b$를 만족한다. 그런 $k$가 없으면 $a = b = 0$으로, 있으면 그 최솟값과 최댓값으로 둔다. 따라서 $\Phi(f)$는 로랑 다항식이다. 거꾸로 로랑 다항식의 $0$이 아닌 계수는 유한 개이므로 $\Phi$는 전단사이다. 덧셈은 양쪽 모두 값마다의 덧셈이다. 곱에서는 (가)와 합의 (3), (2)의 (i)에 의해
$$
\begin{aligned}
&(fg)(ne_1) \\
&\quad = \sum_{j=a}^{b} f(je_1)\,g((n - j)e_1)
\end{aligned}
$$
이고, 이것은 [[laurent-polynomial-ring|로랑 다항식환]]의 곱 $\Phi(f)\Phi(g)$의 $n$차 계수이다. $\Phi(z^{ke_1})$은 $k$차 계수가 $1$이고 나머지 계수가 $0$이므로 그 항목의 (3)에 의해 $t^k$이다.

**(5)의 증명.** (i) $n \in \mathbb{Z}^N$이라 하자. $n \in X$이면 $n \in X_j$인 $j$가 정확히 하나이므로 합의 (4)의 (iv)에 의해 $\sum_{j \in J} [X_j](n) = 1$이고, $n \notin X$이면 모든 항이 $0$이다. (나)에 의해 등식을 얻는다. (ii) (2)에 의해 $(z^w[X])(n) = [X](n - w)$이고, $n$이 격자점일 때 $n - w \in X$인 것은 정확히 $n \in w + X$일 때이다. $w + X = X$이면 $(1 - z^w)[X] = [X] - [w + X] = 0$이다. (iii) [[lattice-in-rn|ℝⁿ 의 격자와 여부피]]의 (1)의 (iii)과 (3)에 의해 $\mathbb{Z}^N$은 격자이고 $X \cap \mathbb{Z}^N$은 유한집합이다.

**(6)의 증명.** $j \in \{0, \dots, r + 1\}$에 대하여 $B_j$를 다음을 만족하는 실수 $\lambda_0, \dots, \lambda_r$로 $\sum_{i=0}^{r} \lambda_i w_i$로 쓰이는 점 전체의 집합이라 하자.

- $i < j$이면, $i \notin I$일 때 $0 \le \lambda_i < 1$이고 $i \in I$일 때 $0 < \lambda_i \le 1$이다.
- $i \ge j$이면, $i \notin I$일 때 $\lambda_i \ge 0$이고 $i \in I$일 때 $\lambda_i > 0$이다.

$B_0 = K_I$이고 $B_{r+1} = \Pi_I$이다. $0 \le j \le r$이라 하자. $w_0, \dots, w_r$이 일차독립이므로 점마다 계수는 하나로 정해진다. $B_j$의 점 가운데, $j \notin I$이면 $\lambda_j \ge 1$, $j \in I$이면 $\lambda_j > 1$인 점 전체의 집합은 $\lambda_j - 1$이 $B_j$의 $j$째 조건을 만족하는 점 전체의 집합이므로 $w_j + B_j$이다. $B_j$의 나머지 점 전체의 집합은 $B_{j+1}$이다. 따라서 $B_j$는 $B_{j+1}$과 $w_j + B_j$의 서로소인 합집합이고, (5)의 (i)과 (ii)에 의해 $[B_j] = [B_{j+1}] + z^{w_j}[B_j]$, 곧 $(1 - z^{w_j})[B_j] = [B_{j+1}]$이다. $j = 0, 1, \dots, r$에서 차례로 쓰면
$$
\Bigl(\,\prod_{i \in D} (1 - z^{w_i})\Bigr)\,[K_I] = [\Pi_I]
$$
이다. 양변에 $z^v$를 곱하고 (5)의 (ii)를 쓰면 구하는 등식이다. 반열린 단체 뿔의 격자점의 (2)에 의해 $\Pi_I \cap \mathbb{Z}^N$은 유한집합이므로 $[\Pi_I] \in \mathcal{A}_N$이고 $[v + \Pi_I] = z^v[\Pi_I] \in \mathcal{A}_N$이다.
:::

## 예시와 반례

:::example[반직선의 급수]
$N = 1$이고 $\mathbb{Z}^1$의 점 $ke_1$을 정수 $k$로, $z^{ke_1}$을 $z^k$으로 적겠습니다. $X = \{x : x \ge 3\}$은 $v = 3$, $w_0 = 1$, $I = \emptyset$인 $v + K_I$입니다. $\Pi_\emptyset$의 격자점은 $0$뿐이므로 (6)에 의해 $(1 - z)[X] = z^3$입니다. 직접 보면, $[X]$의 값은 $3$부터 모두 $1$이고 $z[X]$의 값은 $4$부터 모두 $1$이므로 차는 $3$에서만 $1$입니다.

생성원을 $w_0 = 2$로 잡아도 같은 $X$가 나옵니다. 이때 $\Pi_\emptyset$의 격자점은 $0$과 $1$이고 $(1 - z^2)[X] = z^3 + z^4$입니다. 이것은 앞의 등식에 $1 + z$를 곱한 것입니다.
:::

:::example[평면의 뿔]
$N = 2$, $v = 0$, $w_0 = (1, 0)$, $w_1 = (1, 3)$이라 하겠습니다. $x = \lambda_0 w_0 + \lambda_1 w_1$이면 $\lambda_1 = \tfrac{x_2}{3}$, $\lambda_0 = x_1 - \tfrac{x_2}{3}$입니다. $I = \emptyset$이면 $\Pi_I$의 격자점은 $x_2 = 0, 1, 2$에서 하나씩 $(0, 0)$, $(1, 1)$, $(1, 2)$이고
$$
\begin{aligned}
&(1 - z^{(1,0)})(1 - z^{(1,3)})\,[K_\emptyset] \\
&\quad = 1 + z^{(1,1)} + z^{(1,2)}
\end{aligned}
$$
입니다. $I = \{0\}$이면 $0 < \lambda_0 \le 1$이므로 격자점은 $(1, 0)$, $(1, 1)$, $(1, 2)$로 바뀝니다.
:::

:::counterexample[없어지는 전체 직선]
$N = 1$에서 $s = [\mathbb{R}^1]$은 모든 값이 $1$인 형식 급수입니다. $1 + \mathbb{R}^1 = \mathbb{R}^1$이므로 (5)의 (ii)에 의해 $(1 - z)s = 0$입니다. $1 - z \ne 0$이고 $s \ne 0$이지만 곱은 $0$입니다. (3)과 어긋나지 않습니다. (3)은 두 원소가 모두 $\mathcal{A}_1$에 들 때의 말이고 $s$의 받침은 무한집합입니다.

그래서 $\mathcal{S}_1$에서는 $(1 - z)s = (1 - z)t$에서 $s = t$를 얻을 수 없습니다. $s$ 대신 $0$을 넣어도 왼쪽은 같습니다.
:::

:::counterexample[둘 다 무한한 곱]
$N = 1$에서 $s = [\mathbb{R}^1]$일 때 $s$와 $s$의 곱을 같은 식으로 적으면, $0$에서의 값이 모든 정수 $k$에 걸친 $s(k)s(-k) = 1$의 합이어야 합니다. 유한 합이 아니므로 뜻이 없습니다. 받침이 한쪽으로만 무한한 두 급수라면 자리마다 유한 개의 항만 남아 뜻을 줄 수 있는 경우도 있지만([[formal-power-series|형식적 멱급수환]]의 곱이 그런 것입니다), 이 항목은 그런 곱을 쓰지 않습니다.
:::

## 확인 질문

:::check[두 반직선의 합]
$N = 1$에서 $X = \{x : x \ge 0\}$, $Y = \{x : x \le -1\}$이면 $(1 - z)[X]$와 $(1 - z)[Y]$는 무엇입니까? 둘을 더하면 $0$이 되는 까닭은 무엇입니까?

---

$(1 - z)[X] = z^0 = 1$입니다. $[Y]$의 값은 $-1$ 이하에서 $1$이고 $z[Y]$의 값은 $0$ 이하에서 $1$이므로 $(1 - z)[Y] = -z^0 = -1$입니다. 격자점마다 $X$와 $Y$ 가운데 정확히 하나에 들므로 $[X] + [Y] = [\mathbb{R}^1]$이고, $(1 - z)[\mathbb{R}^1] = 0$입니다.
:::

:::check[받침이 유한한 급수를 없애는 것]
$f \in \mathcal{A}_N$이고 $w \in \mathbb{Z}^N$이 $0$이 아니며 $(1 - z^w)f = 0$이라 합시다. $f$는 무엇입니까? $w + X = X$인 유계집합 $X$에는 격자점이 있을 수 있습니까?

---

$1 - z^w \ne 0$이고 $\mathcal{A}_N$이 정역이므로 $f = 0$입니다. $X$가 유계이고 $w + X = X$이면 (5)의 (iii)에 의해 $[X] \in \mathcal{A}_N$이고 (ii)에 의해 $(1 - z^w)[X] = 0$이므로 $[X] = 0$입니다. 곧 $X$에는 격자점이 없습니다.
:::

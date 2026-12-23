---
title: 갈라이의 닮은 복사 정리
title_en: Gallai's Theorem on Homothetic Copies
aliases: [갈라이 정리, 갈라이-비트 정리, 다차원 판데르바르던 정리, Gallai-Witt theorem, homothetic copy]
kind: theorem
field: combinatorics
msc: ["05D10"]
level: undergrad
summary: 격자점의 유한집합 S 와 색의 개수 r 이 주어지면, 격자점 전체를 어떻게 r 색으로 칠해도 S 를 자연수 배로 늘려 옮긴 한 색의 복사가 있다. 칠하는 점은 S 와 r 로 정해지는 유한집합의 것이면 충분하다. 헤일스–주잇 정리에서 이끌어 낸다.
requires: [set, subset, function, image-and-preimage, finite-set, number-of-elements-is-unique, image-of-finite-set, well-ordering-principle, prime-number, even-and-odd, real-number-arithmetic, sum-over-a-finite-set, number-of-functions, number-of-subsets-of-given-size, combinatorial-line, hales-jewett-theorem, van-der-waerden-theorem]
proof: full
sources:
  - ref: mathlib4-ramsey-and-extremal
    loc: "HalesJewett.lean:34–37 (머리말), 461–489 (exists_mono_homothetic_copy)"
    checked: original
    note: "출처는 가환 모노이드 M 의 유한 부분집합 S 에 대하여 a > 0 인 자연수 a 와 M 의 원소 b 가 있어 모든 s ∈ S 에서 a·s + b 의 색이 같다고 진술한다. (2)는 이것을 ℤ^d 에 쓴 것이고 증명의 길도 같다. 출처의 a, b 가 이 사이트의 λ, p 이다. 출처는 S 가 공집합인 경우도 허락한다. (1)의 유한한 꼴은 같은 증명에서 좌표의 합으로 나오는 점만 모은 것이고 이 사이트가 진술로 적었다. 출처 머리말 54–55행은 유한한 꼴을 앞으로 할 일로 적는다. 출처는 이 정리를 판데르바르던 정리의 일반화라고 부르고 갈라이라는 이름은 쓰지 않는다."
  - ref: conlon-fox-sudakov-graph-ramsey-theory
    loc: "3.6.2 Cliques of fixed order type, p.38"
    checked: original
    note: "이름의 근거로만 쓴다. 이 논문은 'the Gallai–Witt theorem' 이라는 이름을 다른 결과의 증명에 쓰인 도구로 언급하고 진술하지는 않는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
함수 전체의 집합 $B^A$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이고, $r$-색칠은 [[combinatorial-line|조합적 직선]]의 것이다.

**격자점.** $d$가 자연수일 때 이 항목에서 $\mathbb{Z}^d$는 $\{1, \dots, d\}$에서 $\mathbb{Z}$로의 함수 전체의 집합 $\mathbb{Z}^{\{1, \dots, d\}}$을 뜻하고, 그 원소를 **격자점**이라 한다. $x \in \mathbb{Z}^d$의 $j$에서의 값 $x(j)$를 $x$의 $j$번째 성분이라 하고 $x$를 $(x(1), \dots, x(d))$로 적는다. $x, y \in \mathbb{Z}^d$와 정수 $\lambda$에 대하여 $x + y$와 $\lambda x$는 성분마다 계산한 격자점이다.

**닮은 복사.** $S \subseteq \mathbb{Z}^d$, $p \in \mathbb{Z}^d$이고 $\lambda$가 자연수일 때
$$
p + \lambda S = \{p + \lambda s : s \in S\}
$$
를 $S$의 **닮은 복사**(homothetic copy)라 한다. $S$를 $\lambda$배로 늘린 뒤 $p$만큼 옮긴 것이고, 돌리거나 뒤집은 것은 넣지 않는다.

$d$, $r$이 자연수이고 $S$가 $\mathbb{Z}^d$의 공집합이 아닌 유한 부분집합이라 하자. 다음이 성립한다.

1. (유한한 꼴) $\mathbb{Z}^d$의 유한 부분집합 $T$가 있어, $T$의 모든 $r$-색칠에 대하여 $p + \lambda S \subseteq T$이고 $p + \lambda S$의 점의 색이 모두 같은 $p \in \mathbb{Z}^d$와 자연수 $\lambda$가 있다.
2. (격자점 전체의 색칠) $\mathbb{Z}^d$의 모든 $r$-색칠에 대하여, $p + \lambda S$의 점의 색이 모두 같은 $p \in \mathbb{Z}^d$와 자연수 $\lambda$가 있다.
3. (판데르바르던 정리와의 관계) $d = 1$이고 $\mathbb{Z}^1$의 점 $(x)$를 정수 $x$로 적자. $k$가 자연수이고 $S = \{0, 1, \dots, k-1\}$이면, $S$의 닮은 복사 $p + \lambda S$는 첫 항이 $p$, 공차가 $\lambda$, 길이가 $k$인 등차수열의 항 전체의 집합이다. 따라서 이 $S$에 대한 (2)는 정수 전체를 $r$색으로 칠하면 한 색인 길이 $k$의 등차수열이 있다는 말이다.

증명에서 정수의 계산에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙을, 정수끼리의 합과 차와 곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다. [[real-number-arithmetic]]의 (K7)에 의해 정수를 실수로도 본다.
:::

:::english
The set $B^A$ of all functions is as in the entry on the number of functions, and $r$-colorings are as in the entry on combinatorial lines.

**Lattice points.** For a natural number $d$, in this entry $\mathbb{Z}^d$ means the set $\mathbb{Z}^{\{1, \dots, d\}}$ of all functions from $\{1, \dots, d\}$ to $\mathbb{Z}$, and its elements are called **lattice points**. The value $x(j)$ of $x \in \mathbb{Z}^d$ at $j$ is called the $j$-th component of $x$, and we write $x$ as $(x(1), \dots, x(d))$. For $x, y \in \mathbb{Z}^d$ and an integer $\lambda$, the lattice points $x + y$ and $\lambda x$ are computed componentwise.

**Homothetic copies.** For $S \subseteq \mathbb{Z}^d$, $p \in \mathbb{Z}^d$ and a natural number $\lambda$, the set
$$
p + \lambda S = \{p + \lambda s : s \in S\}
$$
is called a **homothetic copy** of $S$. It is $S$ enlarged by the factor $\lambda$ and then translated by $p$; rotated or reflected copies are not included.

Let $d$, $r$ be natural numbers and let $S$ be a nonempty finite subset of $\mathbb{Z}^d$. The following hold.

1. (Finite form) There is a finite subset $T$ of $\mathbb{Z}^d$ such that for every $r$-coloring of $T$ there are $p \in \mathbb{Z}^d$ and a natural number $\lambda$ with $p + \lambda S \subseteq T$ and with all points of $p + \lambda S$ of the same color.
2. (Colorings of all lattice points) For every $r$-coloring of $\mathbb{Z}^d$ there are $p \in \mathbb{Z}^d$ and a natural number $\lambda$ such that all points of $p + \lambda S$ have the same color.
3. (Relation to van der Waerden's theorem) Let $d = 1$ and write the point $(x)$ of $\mathbb{Z}^1$ as the integer $x$. If $k$ is a natural number and $S = \{0, 1, \dots, k-1\}$, then the homothetic copy $p + \lambda S$ is the set of all terms of the arithmetic progression with first term $p$, common difference $\lambda$ and length $k$. Hence (2) for this $S$ says that whenever the integers are colored with $r$ colors, there is a monochromatic arithmetic progression of length $k$.

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic from the entry on the well-ordering principle, and the accepted fact that sums, differences and products of integers are integers. By (K7) of the entry on the arithmetic of real numbers, integers are also regarded as real numbers.
:::

## 직관

모눈종이의 교차점마다 몇 가지 색 가운데 하나로 점을 찍어 놓았다고 합시다. 투명한 필름에 그려 둔 무늬 $S$를 복사기로 $1$배, $2$배, $3$배, …로 확대해 모눈종이 위에서 밀어 봅니다. 이 정리에 따르면, 색을 어떻게 찍었든 어떤 배율과 어떤 자리에서는 무늬의 점이 모두 같은 색 위에 놓입니다. 배율은 자연수이고, 필름을 돌리지는 않습니다.

[[van-der-waerden-theorem|판데르바르던 정리]]의 증명에서는 글자가 정수 $0, 1, \dots, k-1$이었습니다. 여기서는 글자가 $S$의 점 자체입니다. $S$의 점을 $n$개 늘어놓은 낱말에 그 점들의 합을 대응시키면, 조합적 직선에서 고정된 자리의 합은 옮기는 양 $p$가 되고, 움직이는 자리의 개수는 배율 $\lambda$가 됩니다. [[hales-jewett-theorem|헤일스–주잇 정리]]의 글자가 수일 필요가 없다는 것이 여기서 쓰입니다.

## 증명

:::idea
$S$를 알파벳으로 하여 헤일스–주잇 정리를 쓰고, 낱말 $w$를 $w(1) + \cdots + w(n)$의 색으로 칠한다. 직선 위의 점 $L(s)$의 합은 $p + \lambda s$이고, $\lambda$는 움직이는 자리의 개수이다.
:::

:::hint
$S = \{(0,0), (1,0), (0,1)\}$, $n = 3$이고 직선이 $(\ast, (1,0), \ast)$일 때 세 점의 합을 구해 보세요.
:::

:::proof
이 증명에서 "합의 (n)"은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (n)을 뜻한다.

**(1)의 증명.** [[hales-jewett-theorem|헤일스–주잇 정리]]의 (1)을 공집합이 아닌 유한집합 $S$와 $r$에 써서 얻은 자연수를 $n$이라 하고 $M = \{1, \dots, n\}$으로 두자. 길이 $n$인 $\mathbb{Z}^d$의 점의 열 $w : M \to \mathbb{Z}^d$에 대하여, $j$번째 성분이
$$
\sigma(w)(j) = \sum_{i \in M} w(i)(j)
$$
인 격자점을 $\sigma(w)$라 하자($1 \le j \le d$). 값이 정수인 항의 합이므로 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (4)에 의해 이 성분은 정수이다. $T = \{\sigma(w) : w \in S^{M}\}$으로 둔다. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $S^M$은 유한집합이므로, [[image-of-finite-set|유한집합의 상]]의 1에 의해 $T$는 $\mathbb{Z}^d$의 유한 부분집합이다.

$c$가 $T$의 $r$-색칠이면 $w$를 $c(\sigma(w))$로 보내는 함수는 $S^M$의 $r$-색칠이므로, 이에 대하여 한 색인 $S^M$의 조합적 직선 $L$이 있다. 움직이는 자리의 집합을 $I$, 고정된 자리의 값을 $v$라 하고 $\lambda = |I|$로 두자. $I \ne \emptyset$이므로 $\lambda$는 자연수이다. $i \in I$에서 값이 모든 성분이 $0$인 격자점이고 $i \in M - I$에서 값이 $v(i)$인 열을 $w_0$이라 하고 $p = \sigma(w_0)$으로 두자. $s \in S$이고 $1 \le j \le d$이면 $L(s)(i)(j) - w_0(i)(j)$는 $i \in I$에서 $s(j)$, $i \in M - I$에서 $0$이므로, 합의 (4)의 (i), (5)의 (iii), (4)의 (iv)에 의해
$$
\begin{aligned}
&\sigma(L(s))(j) - p(j) \\
&\quad = \sum_{i \in M} \bigl(L(s)(i)(j) - w_0(i)(j)\bigr) \\
&\quad = \sum_{i \in I} s(j) = \lambda\,s(j)
\end{aligned}
$$
이다. 따라서 모든 $s \in S$에서 $\sigma(L(s)) = p + \lambda s$이다. $L(s) \in S^M$이므로 $p + \lambda S \subseteq T$이고, $L$이 한 색이므로 $c(p + \lambda s) = c(\sigma(L(s)))$는 $s \in S$에 따라 달라지지 않는다.

**(2)의 증명.** $\mathbb{Z}^d$의 $r$-색칠을 (1)의 $T$로 제한한 색칠에 (1)을 쓴다.

**(3)의 증명.** $p + \lambda S = \{p + \lambda x : x = 0, 1, \dots, k-1\}$이고, 이것은 [[van-der-waerden-theorem|판데르바르던 정리]]에서 정한 등차수열 $p, p + \lambda, \dots, p + (k-1)\lambda$의 항 전체의 집합이다.
:::

## 예시와 반례

:::example[축에 나란한 직각이등변삼각형]
$d = 2$이고 $S = \{(0, 0), (1, 0), (0, 1)\}$이면 닮은 복사는
$$
\begin{gathered}
(x, y), \quad (x + \lambda, y), \\
(x, y + \lambda)
\end{gathered}
$$
꼴의 세 점입니다. (2)에 의해 격자점을 유한 개의 색으로 어떻게 칠해도 세 꼭짓점의 색이 같은 이런 삼각형이 있습니다. 직각의 꼭짓점은 늘 왼쪽 아래에 있습니다. $S = \{(0, 0), (1, 0), (0, 1), (1, 1)\}$로 바꾸면 변이 축에 나란하고 네 꼭짓점의 색이 같은 정사각형을 얻습니다.
:::

:::example[낱말의 합이 닮은 복사가 되는 계산]
위의 세 점짜리 $S$와 $n = 3$에서 직선 $(\ast, (1, 0), \ast)$를 봅시다. 고정된 자리의 합은 $p = (1, 0)$이고 움직이는 자리는 둘이므로 $\lambda = 2$입니다. 실제로 $\ast$에 $(0, 0)$, $(1, 0)$, $(0, 1)$을 넣고 더하면 $(1, 0)$, $(3, 0)$, $(1, 2)$이고, 이것은 $p + 2S$입니다.
:::

:::counterexample[배율을 $1$로 묶어 둘 때]
배율 $\lambda$를 미리 $1$로 정해 두면 (2)가 깨질 수 있습니다. $d = 1$, $S = \{0, 1\}$이고 정수를 짝수와 홀수의 두 색으로 칠하면, $p + S = \{p, p + 1\}$의 두 수는 늘 색이 다릅니다. $\lambda = 2$로 하면 $\{p, p + 2\}$는 늘 한 색입니다. 정리는 배율이 색칠에 따라 정해진다는 것까지만 말합니다.
:::

## 확인 질문

:::check[점 하나와 색 하나]
$S$의 원소가 하나일 때와 $r = 1$일 때 (2)는 무엇을 말합니까?

두 경우 모두 아무 $p$와 $\lambda = 1$이면 됩니다. $S = \{s\}$이면 $p + \lambda S$는 한 점이므로 한 색이고, $r = 1$이면 모든 점의 색이 같습니다.
:::

:::check[뒤집힌 삼각형도 얻는 방법]
격자점을 $r$색으로 칠할 때, 직각의 꼭짓점이 오른쪽 위에 있는 한 색의 직각이등변삼각형 $(x, y)$, $(x - \lambda, y)$, $(x, y - \lambda)$도 늘 있습니까?

있습니다. $S = \{(0, 0), (-1, 0), (0, -1)\}$에 (2)를 쓰면 됩니다. $S$의 성분이 음수여도 되므로 (2)를 다시 증명할 필요가 없습니다.
:::

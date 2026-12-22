---
title: 슈라이어 지표 공식
title_en: Schreier Index Formula
aliases: [슈라이어 공식, 닐센–슈라이어 공식, Schreier index formula, Schreier's formula, rank of a subgroup of finite index]
kind: theorem
field: group-theory
msc: ["20E05", "20E07"]
level: undergrad
summary: 랭크가 n인 자유군에서 지표가 m인 부분군은 랭크가 1 + m(n − 1)인 자유군이다. 따라서 n이 2 이상이면 지표가 유한한 진부분군의 랭크는 전체의 랭크보다 크고, 랭크가 2인 자유군은 모든 유한한 랭크의 자유군을 부분군으로 갖는다.
requires: [set, subset, cartesian-product, injective-surjective-bijective, image-and-preimage, finite-set, number-of-elements-is-unique, adding-or-removing-an-element, disjoint-union-count, double-counting, group, group-basic-properties, power-in-a-group, subgroup, subgroup-examples, number-groups, order-of-an-element, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, normal-subgroup, left-coset, lagrange-theorem, subgroup-generated-by-a-subset, free-group, universal-property-of-free-groups, free-basis-of-a-group, rank-of-a-free-group, schreier-transversal, nielsen-schreier-theorem]
proof: full
sources:
  - ref: kapovich-myasnikov-stallings-foldings
    loc: "Corollary 8.4 와 그 증명, p. 21; Lemma 8.2 와 Proposition 8.3, p. 20–21"
    checked: original
    note: "Corollary 8.4 는 유한생성 자유군 F 와 지표가 i 인 부분군 H 에서 'rk(H) − 1 = i(rk(F) − 1)' 이라는 것이고, (1)과 같은 식이다. 출처는 부분군의 그래프의 변과 꼭짓점의 개수에서 이 식을 얻고, 이 항목은 자명한 쌍의 개수를 센다. 꼭짓점이 왼쪽 대표계의 원소에, 생성나무의 변이 자명한 쌍에 해당한다."
  - ref: niu-finitely-generated-free-groups
    loc: "부록 B, Theorem 15 와 그 증명, p. 10; Theorem 3 과 그 증명, p. 3–4"
    checked: original
    note: "출처는 랭크가 n 인 자유군의 지표가 e 인 부분군이 랭크가 '1 + e(n − 1)' 인 자유군이라는 것을 Nielsen-Schreier theorem 이라는 이름으로 적고, 피복 공간의 오일러 지표로 증명한다. 이 항목은 공간을 쓰지 않는다. Theorem 3 은 F_m 이 F_n 과 동형인 정규부분군을 갖는 m, n 을 묻고, 증명에서 이 공식으로 나누어떨어진다는 조건을 얻는다. 확인 질문 '랭크가 $3$인 자유군이 랭크가 $4$인 부분군을 지표가 유한하게 가질 수 있는가?'가 같은 조건을 쓴다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "7절, Example 7.16 의 셋째 예와 Exercise 7.18, p. 25"
    checked: original
    note: "Exercise 7.18 은 랭크가 유한한 자유군 G 와 부분군 H 에서 H 가 자유군임과 |G : H|(rk(G) − 1) = rk(H) − 1 을 보이라는 문제이고, 오일러 지표를 쓰면 쉽게 풀린다고 적는다. 지표가 유한하다는 가정은 문장에 적혀 있지 않다. Example 7.16 의 셋째 예는 글자가 둘인 자유군에서 제곱을 모두 포함하는 가장 작은 부분군이고 잉여류 넷을 적는다. 예시 '랭크가 $2$이고 지표가 $4$인 부분군'의 부분군과 같다."
  - ref: mathlib4-free-groups
    loc: "GroupTheory/Schreier.lean:170–178 (rank_le_index_mul_rank)"
    checked: original
    note: "출처는 유한생성 군의 지표가 유한한 부분군을 생성하는 원소의 최소 개수가 지표와 전체의 최소 개수의 곱 이하라는 부등식이다. 자유군에서는 (1)이 정확한 값을 준다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
자유군인 군과 자유 기저는 [[free-basis-of-a-group|자유 기저]]의 것이고, 랭크는 [[rank-of-a-free-group|자유군의 랭크]]의 것이다. 지표 $[G : H]$와 "지표가 유한하다"는 [[lagrange-theorem|라그랑주 정리]]의 것이다.

$n \ge 0$이 정수이고 $G$가 랭크가 $n$인 자유군이라 하자.

1. (지표 공식) $H$가 $G$의 지표가 유한한 부분군이고 $m = [G : H]$이면, $H$는 랭크가 유한한 자유군이고 그 랭크는
   $$
   nm - (m - 1) = 1 + m(n - 1)
   $$
   이다.
2. (랭크가 작은 경우)
   - (i) $n = 0$이면 $G$의 부분군은 $G = \{e\}$ 하나이고, 그 지표는 $1$, 랭크는 $0$이다.
   - (ii) $n = 1$이면 지표가 유한한 부분군의 랭크는 모두 $1$이다.
3. (지표와 랭크) $n \ge 2$이고 $H$와 $H'$이 $G$의 지표가 유한한 부분군이라 하자.
   - (i) $H$의 랭크는 $n$ 이상이고, $n$과 같은 것은 정확히 $H = G$일 때이다. 따라서 $H \ne G$이면 $H$의 랭크는 $G$의 랭크보다 크다.
   - (ii) $H$와 $H'$이 동형인 것은 정확히 $[G : H] = [G : H']$일 때이다.
4. (있는 랭크)
   - (i) $n \ge 1$이고 $m \ge 1$이면 $G$는 지표가 $m$인 정규부분군을 갖는다.
   - (ii) $n = 2$이면, 모든 정수 $k \ge 0$에 대하여 $G$는 랭크가 $k$인 자유군인 부분군을 갖는다. $k \ge 2$이면 지표가 $k - 1$인 정규부분군이 그런 것이다.
:::

:::english
Free groups and free bases are as in the entry on free bases, rank is as in the entry on the rank of a free group, and the index $[G : H]$ is as in the entry on Lagrange's theorem.

Let $n \ge 0$ be an integer and let $G$ be a free group of rank $n$.

(1) If $H$ is a subgroup of finite index $m = [G : H]$ in $G$, then $H$ is a free group of finite rank, and its rank is $nm - (m - 1) = 1 + m(n - 1)$.

(2) (i) If $n = 0$, then the only subgroup of $G$ is $G = \{e\}$; its index is $1$ and its rank is $0$. (ii) If $n = 1$, then every subgroup of finite index has rank $1$.

(3) Let $n \ge 2$ and let $H$, $H'$ be subgroups of finite index in $G$. (i) The rank of $H$ is at least $n$, with equality if and only if $H = G$. Hence if $H \ne G$, the rank of $H$ is greater than the rank of $G$. (ii) $H$ and $H'$ are isomorphic if and only if $[G : H] = [G : H']$.

(4) (i) If $n \ge 1$ and $m \ge 1$, then $G$ has a normal subgroup of index $m$. (ii) If $n = 2$, then for every integer $k \ge 0$ the group $G$ has a subgroup that is a free group of rank $k$. For $k \ge 2$ a normal subgroup of index $k - 1$ is such a subgroup.
:::

## 직관

[[nielsen-schreier-theorem|닐센–슈라이어 정리]]의 그림으로 셉시다. 점은 대표계의 원소이므로 $m$개이고, 점마다 글자 $n$개가 화살을 하나씩 내보내므로 화살은 모두 $nm$개입니다. 이 가운데 나무를 이루는 화살은 출발점을 뺀 점마다 하나씩, 모두 $m - 1$개입니다. 남은 $nm - (m - 1)$개의 화살이 자유 기저의 원소입니다.

벡터공간에서는 부분공간의 차원이 전체의 차원을 넘지 않습니다. 자유군에서는 반대로, 랭크가 $2$ 이상이고 지표가 유한하면 지표가 커질수록 랭크도 커집니다. 식 $1 + m(n - 1)$에서 $n - 1$이 양수이기 때문입니다. $n = 1$이면 $n - 1 = 0$이어서 지표가 랭크에 나타나지 않습니다. 정수의 덧셈군에서 $m$의 배수 전체가 다시 정수의 덧셈군과 동형인 것이 이 경우입니다.

## 증명

:::idea
슈라이어 대표계 $T$의 쌍 $S \times T$는 $nm$개이고, 그 가운데 자명한 쌍은 $T - \{\varepsilon\}$의 원소와 하나씩 짝을 이룬다.
:::

:::hint
$G$를 $F(B)$로 바꾸어 세고 나서 $G$로 돌아온다. $B$는 원소가 $n$개인 자유 기저이다.
:::

:::hint
(4)에는 자유 기저의 원소 하나를 $1$로, 나머지를 $0$으로 보내는 준동형 $G \to \mathbb{Z}$를 쓴다.
:::

:::proof
$B$를 $G$의 자유 기저라 하자. $B$는 원소가 $n$개인 유한집합이다. "대표계의 ($n$)"은 [[schreier-transversal|슈라이어 대표계]], "닐센–슈라이어의 ($n$)"은 [[nielsen-schreier-theorem|닐센–슈라이어 정리]]의 번호이다.

**(1)** $\lambda_B : F(B) \to G$는 동형사상이다. $H_0 = \{g \in F(B) : \lambda_B(g) \in H\}$라 하면 $\lambda_B$를 제한한 것은 동형사상 $H_0 \to H$이다. $a^{-1}b \in H_0$인 것은 $\lambda_B(a)^{-1}\lambda_B(b) \in H$인 것과 같으므로 $aH_0$을 $\lambda_B(a)H$로 보내는 함수 $F(B)/H_0 \to G/H$는 전단사이고, $[F(B) : H_0] = m$이다.

대표계의 (4)에 의해 $H_0$의 슈라이어 대표계 $T$가 있고, 대표계의 (1)의 (iv)에 의해 $|T| = m$이다. [[double-counting|두 가지로 세기 (곱의 원리)]]의 (4)에 의해 $|B \times T| = nm$이다. $\varepsilon \in T$이므로 $T - \{\varepsilon\}$은 원소가 $m - 1$개이고, 닐센–슈라이어의 (2)에 의해 $T$의 자명한 쌍도 $m - 1$개이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 자명하지 않은 쌍의 집합 $\mathcal{B}_T$는 원소가 $nm - (m - 1)$개인 유한집합이다. 닐센–슈라이어의 (1)에 의해 $H_0$은 랭크가 $nm - (m - 1)$인 자유군이고, 자유군의 랭크의 (3)의 (i)에 의해 $H$도 그렇다. $nm - (m - 1) = 1 + m(n - 1)$이다.

**(2)** (i) 자유군의 랭크의 (5)의 (i)에 의해 $G = \{e\}$이고 그 부분군은 자신뿐이다. (ii) $n = 1$을 (1)의 식에 넣으면 $1 + m \cdot 0 = 1$이다.

**(3)** (i) $m = [G : H] \ge 1$이고 $n - 1 \ge 1$이다. (1)에 의해
$$
\begin{aligned}
&(H\text{의 랭크}) - n \\
&\quad = 1 + m(n - 1) - n \\
&\quad = (m - 1)(n - 1) \ge 0
\end{aligned}
$$
이고, 등호가 성립하는 것은 정확히 $m = 1$일 때이다. $m = 1$이면 왼쪽 잉여류가 $H$ 하나뿐이고 모든 $g \in G$는 $gH = H$에 속하므로 $H = G$이다. 거꾸로 $[G : G] = 1$이다. (ii) 자유군의 랭크의 (3)의 (ii)에 의해 $H$와 $H'$이 동형인 것은 두 랭크가 같은 것과 같다. $n - 1 \ne 0$이므로 $1 + [G : H](n - 1)$과 $1 + [G : H'](n - 1)$이 같은 것은 두 지표가 같은 것과 같다.

**(4)** (i) $n \ge 1$이므로 $c \in B$를 하나 잡을 수 있다. 자유 기저의 (4)의 (나)에 의해 $f(c) = 1$이고 $c$가 아닌 $b \in B$에서 $f(b) = 0$인 준동형 $f : G \to (\mathbb{Z}, +)$가 있다. $N = \{g \in G : f(g) \in m\mathbb{Z}\}$는 $G$의 부분군이고([[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (5)), $g \in G$이고 $x \in N$이면 $f(gxg^{-1}) = f(g) + f(x) - f(g) = f(x)$이므로 정규부분군이다. $a, b \in G$에 대하여 $a^{-1}b \in N$인 것은 $-f(a) + f(b) \in m\mathbb{Z}$인 것과 같으므로 $aN$을 $f(a) + m\mathbb{Z}$로 보내는 함수 $G/N \to \mathbb{Z}/m\mathbb{Z}$가 잘 정의되고 단사이다. 정수 $j$에 대하여 $f(c^j) = j$이므로 이 함수는 전사이다. 라그랑주 정리의 (5)에 의해 $[G : N] = [\mathbb{Z} : m\mathbb{Z}] = m$이다.

(ii) $k = 0$이면 $\{e\}$이다. $k = 1$이면 $c \in B$에 대하여 $\langle \{c\} \rangle$이다. $\{c\}$는 자유로우므로 자유군의 랭크의 (2)의 (ii)에 의해 그 랭크는 $1$이다. $k \ge 2$이면 (i)에 의해 지표가 $k - 1$인 정규부분군이 있고, (1)에 의해 그 랭크는 $1 + (k - 1)(2 - 1) = k$이다.
:::

## 예시와 반례

:::example[랭크가 $2$이고 지표가 $4$인 부분군]
$x \ne y$일 때 $F(\{x, y\})$에서 $x$의 지수의 합과 $y$의 지수의 합이 모두 짝수인 원소 전체는 지표가 $4$인 부분군입니다. 식에 $n = 2$, $m = 4$를 넣으면 랭크는 $1 + 4 \cdot 1 = 5$입니다. 닐센–슈라이어 정리의 예시에서 실제로 구한 자유 기저의 원소도 다섯 개입니다.
:::

:::example[작은 $n$과 $m$에서의 랭크]
지표가 $m$인 부분군의 랭크는 $n = 2$이면 $m + 1$, $n = 3$이면 $2m + 1$입니다. 그래서 랭크가 $2$인 자유군의 지표가 $4$인 부분군과 랭크가 $3$인 자유군의 지표가 $2$인 부분군은 둘 다 랭크가 $5$이고, 서로 동형입니다. 부분군만 보고 전체의 랭크나 지표를 알아낼 수는 없습니다.
:::

:::counterexample[지표가 무한한 부분군의 랭크가 전체의 랭크보다 작은 경우]
$x \ne y$이고 $G = F(\{x, y\})$이면 $\langle \{x\} \rangle$의 랭크는 $1$이고 $\{\varepsilon\}$의 랭크는 $0$입니다. 둘 다 $G$의 랭크 $2$보다 작습니다. (3)의 (i)에 의해 두 부분군의 지표는 유한하지 않습니다. (3)에서 지표가 유한하다는 가정을 뺄 수 없습니다.
:::

:::counterexample[$n = 1$에서는 지표가 달라도 동형이다]
$G = (\mathbb{Z}, +)$는 랭크가 $1$인 자유군입니다. $2\mathbb{Z}$와 $3\mathbb{Z}$는 지표가 $2$와 $3$으로 다르지만 둘 다 랭크가 $1$이므로 동형입니다. (3)의 (ii)는 $n = 1$에서 성립하지 않습니다. 또 $2\mathbb{Z}$는 진부분군인데 랭크가 $G$와 같으므로 (3)의 (i)도 $n = 1$에서 성립하지 않습니다.
:::

## 확인 질문

:::check[랭크가 $3$인 자유군이 랭크가 $4$인 부분군을 지표가 유한하게 가질 수 있는가?]
없습니다. $n = 3$이면 지표가 유한한 부분군의 랭크는 $2m + 1$이므로 홀수입니다. 랭크가 $4$인 부분군이 있다면 그 지표는 무한합니다. 실제로 그런 부분군이 있습니다. 자유 기저의 두 원소가 생성하는 부분군은 랭크가 $2$인 자유군이고, (4)의 (ii)에 의해 그 안에 랭크가 $4$인 자유군이 있습니다.
:::

:::check[$H$가 랭크가 $n \ge 2$인 자유군 $G$의 지표가 유한한 부분군이고 $G$와 동형이면 $H = G$인가?]
그렇습니다. 동형이면 랭크가 같으므로 (3)의 (i)에 의해 $H = G$입니다. 지표가 유한하다는 가정이 없으면 그렇지 않을 수 있습니다. $G = F(\{x, y\})$에서 $x^2$과 $y$의 줄인 곱에서 $x^2$을 $xx$로, $x^{-2}$을 $x^{-1}x^{-1}$로 풀어 쓰면 이미 줄인 낱말이므로, $\{x^2, y\}$는 자유롭습니다. 그래서 $x^2$과 $y$가 생성하는 부분군은 랭크가 $2$이고 $G$와 동형이지만, 모든 원소에서 $x$의 지수의 합이 짝수이므로 $x$를 원소로 갖지 않습니다.
:::

:::check[$G$에 지표가 $1$인 부분군과 지표가 $m$인 부분군이 있을 때 (1)의 식은 $m = 1$에서도 맞는가?]
맞습니다. 지표가 $1$인 부분군은 $G$뿐이고 식은 $1 + 1 \cdot (n - 1) = n$입니다. $n = 0$이면 지표는 $1$일 수밖에 없고 식의 값은 $0$입니다. $n = 0$이고 $m \ge 2$이면 식의 값이 $1 - m < 0$이 되지만, 그런 부분군이 없으므로 모순이 아닙니다.
:::

---
title: 부분공간의 열에 맞춘 ℤ-기저
title_en: Bases Adapted to a Chain of Subspaces
aliases: [일차독립인 격자 벡터에 맞춘 기저, 격자의 기저로 늘리기, 원시 벡터, 격자의 원시 벡터, adapted lattice basis, primitive vector, primitive lattice vector, extending to a lattice basis]
kind: theorem
field: convex-geometry
msc: ["11H06"]
level: undergrad
summary: "격자의 일차독립인 원소 v₁, …, v_k 가 주어지면, 처음 i 개가 생성하는 부분공간이 모든 i 에서 v 의 것과 같은 ℤ-기저가 있다. 격자를 자른 것의 ℤ-기저는 전체의 ℤ-기저로 늘어난다. 어떤 원소의 2 이상인 자연수 배도 아닌 원소를 원시 벡터라 하고, 이것이 ℤ-기저의 첫 항이 될 수 있는 원소와 같다는 것을 증명한다."
proof: full
requires: [real-function-space, norm-in-inner-product-space, subspace, linear-combination-and-span, linear-independence, basis, basis-iff-independent-and-spanning, dimension, dimension-of-subspace, independent-and-spanning-bounds, linear-map, well-ordering-principle, division-theorem, divisibility, lagrange-theorem, order-divides-group-order, quotient-group, generated-submodule, independence-and-basis-of-modules, lattice-in-rn, discrete-subgroup-has-basis, lattice-in-a-subspace]
sources:
  - ref: henk-successive-minima-and-lattice-points
    loc: "2절, 식 (2.1)의 앞 문단 (p.3)"
    checked: original
    note: "(1)의 앞부분, 곧 처음 i 개의 생성이 같은 기저가 있다는 것을 다른 책을 가리키며 증명 없이 쓴다. 이 항목은 v_i 의 계수가 가장 작은 양수인 원소를 차례로 고르는 증명을 적었고, 부분공간의 격자에 대하여 진술한다."
  - ref: hahnle-lattices-and-convex-bodies
    loc: "1장 The existence of bases 절, Lemma(격자의 기저의 존재), chapter01-basics.tex:460–567"
    checked: original
    note: "원시 벡터를 0 과 1 사이의 실수를 곱하면 격자에 들지 않는 원소로 정하고, 원시 벡터 b₁ 에 수직인 부분공간으로 사영하는 귀납으로 b₁ 에서 시작하는 기저를 만든다. 원시 벡터의 예로 가장 짧은 벡터를 드는데, 이것이 (3)의 (iii)이다. 이 항목은 원시 벡터를 자연수 배로 정하고 (3)의 (i)에서 이것이 span(v) 로 자른 것이 ℤv 라는 조건과 같음을 보인다."
  - ref: schulze-pillot-quadratic-forms
    loc: "3.1절 Minkowski reduced forms and successive minima, Lemma 3.3 의 증명, p.34"
    checked: original
    note: "정수점 x 와 앞쪽의 표준기저 벡터들이 ℤⁿ 의 원시 부분격자를 생성하는 것은 뒤쪽 성분들의 최대공약수가 1 일 때라고 적는다. 앞쪽 벡터가 없는 경우가 M = ℤⁿ 에서의 (3)의 (iv)이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $W$는 $k = \dim W \ge 1$인 $\mathbb{R}^n$의 [[subspace|부분공간]]이며, $M$은 $W$의 [[lattice-in-a-subspace|격자]]이다. $W = \mathbb{R}^n$이면 $M$은 그 항목의 (2)에 의해 [[lattice-in-rn|ℝⁿ 의 격자]]이다. $\mathbb{Z}$-기저와, 부분공간이 $M$의 원소로 생성된다는 것도 이 두 항목의 것이다. $\operatorname{span}$은 [[linear-combination-and-span|생성]]의 것이고 [[norm-in-inner-product-space|노름]]은 표준내적의 것이다.

**원시 벡터.** $v \in M$이 $M$의 **원시 벡터**(primitive vector)인 것은 정확히 $v = mw$인 자연수 $m$과 $w \in M$이 있으면 언제나 $m = 1$일 때이다. $0 = 2 \cdot 0$이므로 $0$은 원시 벡터가 아니다.

다음이 성립한다.

1. (열에 맞춘 $\mathbb{Z}$-기저) $M$의 원소의 열 $v_1, \dots, v_k$가 $W$의 [[basis|기저]]이면, $M$의 $\mathbb{Z}$-기저 $b_1, \dots, b_k$가 있어 모든 $i \in \{1, \dots, k\}$에서 다음이 성립한다.
   - (i) $\operatorname{span}(b_1, \dots, b_i) = \operatorname{span}(v_1, \dots, v_i)$이다.
   - (ii) $b_1, \dots, b_i$는 $M \cap \operatorname{span}(v_1, \dots, v_i)$의 $\mathbb{Z}$-기저이다.
2. (늘리기) $U$가 $W$에 포함되는 $l$차원 부분공간이고 $M$의 원소로 생성된다고 하자.
   - (i) $M \cap U$의 모든 $\mathbb{Z}$-기저 $g_1, \dots, g_l$에 대하여, $g_1, \dots, g_l$을 앞부분으로 하는 $M$의 $\mathbb{Z}$-기저가 있다.
   - (ii) $b_1, \dots, b_k$가 $M$의 $\mathbb{Z}$-기저이고 $\operatorname{span}(b_1, \dots, b_l) = U$이면 $b_1, \dots, b_l$은 $M \cap U$의 $\mathbb{Z}$-기저이다.
3. (원시 벡터)
   - (i) $v \in M$이고 $v \ne 0$일 때 다음 셋은 서로 동치이다. (가) $v$는 원시 벡터이다. (나) $M \cap \operatorname{span}(v) = \{mv : m \in \mathbb{Z}\}$이다. (다) $v$를 첫 항으로 하는 $M$의 $\mathbb{Z}$-기저가 있다.
   - (ii) $x \in M$이고 $x \ne 0$이면 $x = mv$인 자연수 $m$과 원시 벡터 $v$가 정확히 한 쌍 있다.
   - (iii) $v \in M$, $v \ne 0$이고, $0$이 아닌 모든 $x \in M$에서 $\lVert v \rVert \le \lVert x \rVert$이면 $v$는 원시 벡터이다.
   - (iv) $b_1, \dots, b_k$가 $M$의 $\mathbb{Z}$-기저이고 $v = m_1 b_1 + \cdots + m_k b_k$($m_1, \dots, m_k \in \mathbb{Z}$)라 하자. $v$가 원시 벡터인 것은 정확히 $m_1, \dots, m_k$를 모두 나누는 자연수가 $1$뿐일 때이다.
:::

:::english
$n$ is a natural number, $W$ is a subspace of $\mathbb{R}^n$ with $k = \dim W \ge 1$, and $M$ is a lattice in $W$. If $W = \mathbb{R}^n$, then $M$ is a lattice in $\mathbb{R}^n$. $\mathbb{Z}$-bases, and what it means for a subspace to be spanned by elements of $M$, are as in the entries on lattices. The norm is that of the standard inner product.

**Primitive vector.** An element $v \in M$ is a **primitive vector** of $M$ if and only if $m = 1$ whenever $v = mw$ with a natural number $m$ and $w \in M$. Since $0 = 2 \cdot 0$, the vector $0$ is not primitive.

The following hold.

1. (A $\mathbb{Z}$-basis adapted to a sequence) If the sequence $v_1, \dots, v_k$ of elements of $M$ is a basis of $W$, then $M$ has a $\mathbb{Z}$-basis $b_1, \dots, b_k$ such that for every $i \in \{1, \dots, k\}$:
   - (i) $\operatorname{span}(b_1, \dots, b_i) = \operatorname{span}(v_1, \dots, v_i)$;
   - (ii) $b_1, \dots, b_i$ is a $\mathbb{Z}$-basis of $M \cap \operatorname{span}(v_1, \dots, v_i)$.
2. (Extension) Let $U$ be an $l$-dimensional subspace contained in $W$ and spanned by elements of $M$.
   - (i) Every $\mathbb{Z}$-basis $g_1, \dots, g_l$ of $M \cap U$ is the initial part of some $\mathbb{Z}$-basis of $M$.
   - (ii) If $b_1, \dots, b_k$ is a $\mathbb{Z}$-basis of $M$ and $\operatorname{span}(b_1, \dots, b_l) = U$, then $b_1, \dots, b_l$ is a $\mathbb{Z}$-basis of $M \cap U$.
3. (Primitive vectors)
   - (i) For $v \in M$ with $v \ne 0$ the following are equivalent. (a) $v$ is primitive. (b) $M \cap \operatorname{span}(v) = \{mv : m \in \mathbb{Z}\}$. (c) $M$ has a $\mathbb{Z}$-basis whose first term is $v$.
   - (ii) If $x \in M$ and $x \ne 0$, there is exactly one pair of a natural number $m$ and a primitive vector $v$ with $x = mv$.
   - (iii) If $v \in M$, $v \ne 0$ and $\lVert v \rVert \le \lVert x \rVert$ for every nonzero $x \in M$, then $v$ is primitive.
   - (iv) Let $b_1, \dots, b_k$ be a $\mathbb{Z}$-basis of $M$ and $v = m_1 b_1 + \cdots + m_k b_k$ with $m_1, \dots, m_k \in \mathbb{Z}$. Then $v$ is primitive if and only if $1$ is the only natural number that divides all of $m_1, \dots, m_k$.
:::

## 직관

격자 안에서 일차독립인 원소를 $k$개 골랐다고 그것이 $\mathbb{Z}$-기저가 되지는 않습니다. $\mathbb{Z}^2$에서 $(1, 1)$과 $(1, -1)$은 일차독립이지만 $(1, 0)$을 만들지 못합니다. 그래도 고른 원소들이 뻗는 방향은 살릴 수 있습니다. 첫 원소의 직선 위에서 다시 고르고, 다음에는 처음 둘이 생성하는 평면 위에서 다시 고르는 식으로, 부분공간을 하나씩 넓혀 가며 고르면 됩니다.

$i$번째 단계에서 할 일은 하나입니다. 이미 채운 부분공간에서 새 방향으로 가장 조금 벗어난 원소를 $b_i$로 잡습니다. 격자의 다른 원소가 벗어난 정도는 모두 그것의 정수배이므로, $b_i$를 알맞게 빼면 앞 단계의 부분공간으로 돌아옵니다.

원시 벡터는 $0$이 아니면서, 원점에서 그 원소까지의 선분 위에 두 끝점 말고는 격자의 점이 없는 원소입니다. (3)은 이런 원소라면 언제나 $\mathbb{Z}$-기저의 첫 항으로 쓸 수 있다고 말합니다. 그러나 원시 벡터 둘을 골라 함께 $\mathbb{Z}$-기저에 넣을 수 있다는 말은 아닙니다. 둘이면 둘이 생성하는 평면 위에서 $\mathbb{Z}$-기저가 되는지를 따로 보아야 하고, 그 조건이 (2)입니다.

## 증명

:::idea
(1)은 $v_i$의 계수를 재는 함수로 증명합니다. 지표가 유한하므로 그 계수들의 분모가 한 수로 통일되고, 가장 작은 양의 계수가 있습니다. (2)는 $M \cap U$의 $\mathbb{Z}$-기저에서 시작하는 열에 (1)을 쓰고 앞부분을 바꾸어 얻고, (3)은 $U = \operatorname{span}(v)$인 경우입니다.
:::

:::hint
$M_i = M \cap \operatorname{span}(v_1, \dots, v_i)$에서 $\operatorname{span}_{\mathbb{Z}}(v_1, \dots, v_i)$의 지표를 $N$이라 하면, $x \in M_i$의 $v_i$의 계수에 $N$을 곱한 수는 왜 정수입니까?
:::

:::hint
$x \in M_i$의 계수를 가장 작은 양의 계수로 나눈 나머지는 어떤 원소의 계수입니까?
:::

:::proof
"부분격자 ($n$)"은 [[lattice-in-a-subspace]], "이산 ($n$)"은 [[discrete-subgroup-has-basis]], "길이 ($n$)"은 [[independent-and-spanning-bounds]]의 번호이다.

**1의 증명.** $W_0 = \{0\}$이라 하고 $1 \le i \le k$에서 $W_i = \operatorname{span}(v_1, \dots, v_i)$, $0 \le i \le k$에서 $M_i = M \cap W_i$라 하자. $v_1, \dots, v_i$는 $M$의 원소로 된 $W_i$의 기저이므로 부분격자 (5)에 의해 $M_i$는 $W_i$의 격자이다. $W_k = W$이고 $M_k = M$이다. $i$에 대한 귀납으로, 다음을 만족하는 $b_1, \dots, b_i \in M$을 만든다.

- (ㄱ) 모든 $j \le i$에서 $b_1, \dots, b_j$는 $W_j$의 기저이고 $M_j$의 $\mathbb{Z}$-기저이다.

$i = 0$이면 빈 열이 $W_0$의 기저이고 $M_0 = \{0\}$의 $\mathbb{Z}$-기저이다. $1 \le i \le k$이고 $b_1, \dots, b_{i-1}$을 만들었다고 하자. $x \in W_i$에서의 값이 기저 $v_1, \dots, v_i$에 관한 $x$의 좌표의 $i$번째 항인 함수를 $\chi : W_i \to \mathbb{R}$라 하자. $\chi$는 [[linear-map|선형사상]]이고, $\chi(x) = 0$인 것은 정확히 $x \in W_{i-1}$일 때이며, $\chi(v_i) = 1$이다.

이산 (2)의 (i)에 의해 $M_i$에서 $H = \operatorname{span}_{\mathbb{Z}}(v_1, \dots, v_i)$의 지표는 유한하다. 그것을 $N$이라 하면 [[quotient-group|몫군]]의 (5)와 [[order-divides-group-order|원소의 위수와 군의 위수]]의 (2)에 의해 모든 $x \in M_i$에서 $Nx \in H$이고, 따라서 $N\chi(x) = \chi(Nx) \in \mathbb{Z}$이다. $\{N\chi(x) : x \in M_i\}$에 드는 자연수의 집합은 $N\chi(v_i) = N$을 담으므로 공집합이 아니고, [[well-ordering-principle|정렬 원리]]의 2에 의해 최소 원소 $a$가 있다. $N\chi(b_i) = a$인 $b_i \in M_i$를 하나 잡자.

$x \in M_i$라 하자. [[division-theorem|나눗셈 정리]]에 의해 $N\chi(x) = qa + r$, $0 \le r < a$인 정수 $q$, $r$이 있다. $x - qb_i \in M_i$이고 $N\chi(x - qb_i) = r$이므로, $a$를 정한 방법에 의해 $r = 0$이다. 곧 $\chi(x - qb_i) = 0$이고 $x - qb_i \in W_{i-1} \cap M = M_{i-1}$이다. (ㄱ)에 의해 $x - qb_i$는 $b_1, \dots, b_{i-1}$의 정수 계수 일차결합이므로, $x$는 $b_1, \dots, b_i$의 정수 계수 일차결합이다. 따라서
$$
M_i = \operatorname{span}_{\mathbb{Z}}(b_1, \dots, b_i)
$$
이다. $v_1, \dots, v_i \in M_i$이므로 $b_1, \dots, b_i$는 $W_i$를 생성하고, 길이가 $i = \dim W_i$이므로 길이 (4)에 의해 $W_i$의 기저이다. 부분격자 (1)의 (ii)에 의해 $M_i$의 $\mathbb{Z}$-기저이다. 이로써 (ㄱ)이 $i$에서 성립한다. $i = k$에서 멈추면 (i)과 (ii)를 모두 얻는다. $b_i$를 잡는 일은 $k$번뿐이다.

**2의 증명.** (i) 부분격자 (5)에 의해 $M \cap U$는 $U$의 격자이고, 부분격자 (1)의 (i)에 의해 $g_1, \dots, g_l$은 $U$의 기저이다. 먼저 $g_1, \dots, g_l$을 앞부분으로 하고 모든 항이 $M$의 원소인 $W$의 기저를 만든다. $M$의 원소로 된 $W$의 기저 $w_1, \dots, w_k$를 하나 잡고, 열 $g_1, \dots, g_l$에서 시작하여 $j = 1, \dots, k$의 차례로, $w_j$가 그때까지의 열의 생성에 들지 않으면 열의 끝에 덧붙이고 들면 그대로 둔다. 열은 언제나 일차독립이다. 실제로 일차독립인 열 $u_1, \dots, u_r$과 그 생성에 들지 않는 $w$에 대하여 $\alpha_1 u_1 + \cdots + \alpha_r u_r + \beta w = 0$이면, $\beta \ne 0$일 때 $w$가 $u_1, \dots, u_r$의 일차결합이 되어 모순이므로 $\beta = 0$이고, 나머지 계수도 $0$이다. 마지막 열의 생성은 모든 $w_j$를 담으므로 $W$이다. 따라서 마지막 열은 $W$의 기저이고([[basis-iff-independent-and-spanning|기저와 일차독립·생성]]) 길이가 $k$이다. 그것을 $v_1, \dots, v_k$라 하자. $v_1, \dots, v_l$은 $g_1, \dots, g_l$이다.

이 열에 (1)을 써서 얻은 $\mathbb{Z}$-기저를 $b_1, \dots, b_k$라 하자. (1)의 (ii)에 의해, $l \ge 1$이면 $b_1, \dots, b_l$은 $M \cap U$의 $\mathbb{Z}$-기저이므로 모두 $g_1, \dots, g_l$의 정수 계수 일차결합이다. 따라서 길이 $k$인 열 $g_1, \dots, g_l, b_{l+1}, \dots, b_k$는 $\mathbb{Z}$ 위에서 $M$을 생성하고 $\mathbb{R}$ 위에서 $W$를 생성한다. 길이 (4)에 의해 $W$의 기저이고, 부분격자 (1)의 (ii)에 의해 $M$의 $\mathbb{Z}$-기저이다. $l = 0$이면 $b_1, \dots, b_k$ 자신이 구하는 것이다.

(ii) $x \in M \cap U$라 하고 $x = m_1 b_1 + \cdots + m_k b_k$($m_j \in \mathbb{Z}$)로 쓰자. $x \in U$이므로 $x$는 $b_1, \dots, b_l$의 실수 계수 일차결합이기도 하다. $b_1, \dots, b_k$가 $W$의 기저이므로 좌표의 유일성에 의해 $j > l$이면 $m_j = 0$이다. 따라서 $b_1, \dots, b_l$은 $\mathbb{Z}$ 위에서 $M \cap U$를 생성한다. 이 열은 기저의 앞부분이므로 일차독립이고 $U$의 기저이다. 부분격자 (1)의 (ii)에 의해 $M \cap U$의 $\mathbb{Z}$-기저이다.

**3의 증명.** (i) $U = \operatorname{span}(v)$라 하자. $v$가 $U$의 기저이므로 $U$는 $M$의 원소로 생성되고 $\dim U = 1$이다. 부분격자 (5)와 (1)의 (i)에 의해 $M \cap U$에는 길이 $1$인 $\mathbb{Z}$-기저 $g$가 있다.

(가)이면 (나): $v = mg$인 정수 $m$이 있고 $v \ne 0$이므로 $m \ne 0$이다. $-g$도 $M \cap U$의 $\mathbb{Z}$-기저이므로 필요하면 바꾸어 $m \ge 1$이라 해도 된다. $v$가 원시 벡터이므로 $m = 1$이고 $v = g$이다. (나)이면 (다): $v$는 $M \cap U$를 생성하고 $0$이 아니므로 $M \cap U$의 $\mathbb{Z}$-기저이고, (2)의 (i)에 의해 늘어난다. (다)이면 (가): $v, b_2, \dots, b_k$가 $M$의 $\mathbb{Z}$-기저이고 $v = mw$, $m$은 자연수, $w \in M$이라 하자. $w$를 이 $\mathbb{Z}$-기저로 쓸 때 $v$의 계수를 $j \in \mathbb{Z}$라 하면, $v = mw$에서 $v$의 계수를 견주어 $1 = mj$이다. $m$은 자연수이므로 $m = 1$이다.

(ii) $U = \operatorname{span}(x)$로 두고 위와 같이 $M \cap U$의 $\mathbb{Z}$-기저 $g$를 $x = mg$, $m \ge 1$이 되게 잡자. $M \cap \operatorname{span}(g) = M \cap U = \{jg : j \in \mathbb{Z}\}$이므로 (i)에 의해 $g$는 원시 벡터이다. $x = m'v'$, $m'$은 자연수, $v'$은 원시 벡터라 하자. $v' \in U$이고 $\operatorname{span}(v') = U$이므로 (i)에 의해 $\{jv' : j \in \mathbb{Z}\} = M \cap U = \{jg : j \in \mathbb{Z}\}$이다. 따라서 $v' = jg$, $g = j'v'$인 정수 $j$, $j'$이 있고 $jj' = 1$이므로 $j$는 $1$이거나 $-1$이다. $mg = m'jg$에서 $m = m'j$이고 $m$, $m'$이 양수이므로 $j = 1$이다. 곧 $v' = g$이고 $m' = m$이다.

(iii) $v = mw$, $m$은 자연수, $w \in M$이라 하자. $v \ne 0$이므로 $w \ne 0$이고, 가정에 의해 $\lVert v \rVert \le \lVert w \rVert = \lVert v \rVert / m$이다. $\lVert v \rVert > 0$이므로 $m \le 1$, 곧 $m = 1$이다.

(iv) 자연수 $m$에 대하여, $v = mw$인 $w \in M$이 있는 것은 정확히 $m$이 $m_1, \dots, m_k$를 모두 [[divisibility|나눌]] 때이다. $w = j_1 b_1 + \cdots + j_k b_k$이면 계수의 유일성에 의해 $v = mw$는 모든 $i$에서 $m_i = mj_i$라는 말과 같기 때문이다. 따라서 $v$가 원시 벡터인 것은 정확히 그런 자연수가 $1$뿐일 때이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}^3$의 벡터 $(6, 10, 15)$]
$6$, $10$, $15$는 둘씩 보면 모두 공약수가 있지만 셋을 함께 나누는 자연수는 $1$뿐입니다. (3)의 (iv)를 표준기저에 쓰면 $(6, 10, 15)$는 $\mathbb{Z}^3$의 원시 벡터이고, (3)의 (i)에 의해 $\mathbb{Z}^3$의 $\mathbb{Z}$-기저의 첫 항이 됩니다. 예를 들어 행렬
$$
\begin{pmatrix} 6 & 1 & 0 \\ 10 & 2 & 1 \\ 15 & 2 & -1 \end{pmatrix}
$$
의 행렬식은 $1$이므로 세 열 $(6, 10, 15)$, $(1, 2, 2)$, $(0, 1, -1)$은 $\mathbb{Z}^3$의 $\mathbb{Z}$-기저입니다.
:::

:::example[$v_1 = (2, 4)$, $v_2 = (1, 1)$에 맞춘 $\mathbb{Z}^2$의 $\mathbb{Z}$-기저]
$\mathbb{Z}^2 \cap \operatorname{span}(v_1)$은 $(1, 2)$의 정수배 전체이므로 $b_1$은 $(1, 2)$이거나 $(-1, -2)$입니다. $b_1 = (1, 2)$로 잡고 $b_2 = (1, 1)$로 두면 행렬식이 $-1$이어서 $\mathbb{Z}$-기저입니다. $b_2 = (0, 1)$로 두어도 됩니다. $(0, 1) = \frac{1}{2}v_1 - v_2$이므로 $v_2$의 계수는 $-1$입니다. $b_2$는 하나로 정해지지 않습니다. 부호를 바꾸거나 $b_1$의 정수배를 더해도 됩니다.
:::

:::counterexample[원시 벡터 둘을 함께 $\mathbb{Z}$-기저에 넣지 못하는 $(1, 1)$과 $(1, -1)$]
$(1, 1)$과 $(1, -1)$은 각각 $\mathbb{Z}^2$의 원시 벡터이고 일차독립입니다. 그러나 두 벡터를 열로 하는 행렬의 행렬식이 $-2$이므로 $\mathbb{Z}^2$의 $\mathbb{Z}$-기저가 아닙니다. (2)의 (i)과 어긋나지 않습니다. 이 둘은 $U = \mathbb{R}^2$에서 $\mathbb{Z}^2 \cap U$의 $\mathbb{Z}$-기저가 아니기 때문입니다.
:::

## 확인 질문

:::check[(1)에서 언제나 $b_i$를 $v_i$ 자신으로 잡을 수 있는가?]
아닙니다. 그러려면 $v_1, \dots, v_k$가 $M$의 $\mathbb{Z}$-기저여야 합니다. $k = 1$, $M = \mathbb{Z}^1$, $v_1 = 2e_1$이면 $b_1$은 $e_1$이거나 $-e_1$입니다.
:::

:::check[$v$가 $M$의 원시 벡터이면 $2M = \{2x : x \in M\}$의 원시 벡터는 무엇인가?]
$x$를 $2x$로 보내는 함수는 $M$에서 $2M$으로의 전단사이고 자연수 배를 지킵니다. 그래서 $2v$가 $2M$의 원시 벡터이고, $2M$의 원시 벡터는 모두 이런 꼴입니다. $2v$는 $M$에서는 원시 벡터가 아닙니다. 어느 격자에서 말하는지를 밝혀야 합니다.
:::

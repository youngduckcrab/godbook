---
title: 체 위의 부분공간의 합과 교집합
title_en: Sum and Intersection of Subspaces over a Field
aliases: [체 위의 두 부분공간의 합, 부분공간의 합의 차원, 교집합이 영공간인 두 부분공간, sum of subspaces over a field]
kind: proposition
field: linear-algebra
msc: ["15A03"]
level: undergrad
summary: 체 F 위의 벡터공간에서 두 부분공간의 교집합과 합 U + W 가 부분공간이라는 것, 두 열을 이어 붙인 열의 생성이 생성의 합이라는 것, 교집합이 영벡터뿐인 것이 합의 원소를 나타내는 방법이 하나뿐인 것과 같다는 것, 그때 기저를 이어 붙이면 합의 기저가 되어 차원이 더해진다는 것, 차원이 더해 전체의 차원이 되면 합이 전체라는 것을 증명한다.
requires: [set, subset, set-operations, function, finite-set, prime-number, recursion-theorem, group, group-basic-properties, finite-product-in-a-group, ring, field, finite-sums-in-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, matrix-over-a-ring, vector-space, subspace, subspace-intersection-and-sum, dimension, concatenating-bases, complex-number, complex-field, integers-modulo-n, finite-integral-domain-is-a-field]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "1장 7절 Subspaces 와 그 연습문제 7.1, 7.2, 7.5, pp.30–31; 4장 2.4절 Bases of subspaces (AKA direct sums of subspaces) 의 정의와 Theorem 2.6, Lemma 2.7 과 그 증명, pp.109–111; 4장 2.7.2절, p.113; 4장 2절 연습문제 2.14, p.116"
    checked: original
    note: "출처는 두 부분공간의 교집합이 부분공간이라는 것과, 합 X + Y 를 'v = x + y (x ∈ X, y ∈ Y) 로 쓸 수 있는 벡터 전체'로 정해 부분공간임을 보이는 것을 연습문제 7.1, 7.2 로 둔다(p.31). 이 항목의 (1)과 (2)의 앞 부분이 그 두 문제이다. 연습문제 7.5(p.31)는 4 × 4 행렬의 공간에서 위삼각행렬 전체와 대칭행렬 전체를 모두 포함하는 가장 작은 부분공간을 묻고, 이 항목의 (2)의 뒤 부분(두 부분공간을 모두 포함하는 가장 작은 부분공간은 합이다)이 그런 물음의 일반적인 답이다. 출처 4장 2.4절은 부분공간들의 열이 일차독립이라는 것을 v_1 + ⋯ + v_p = 0 (v_k ∈ V_k) 이 자명한 해만 갖는 것으로 정의하고(p.109), Lemma 2.7(p.110)에서 일차독립인 부분공간들에서 일차독립인 계를 하나씩 모으면 일차독립이라고, Theorem 2.6(p.110)에서 부분공간들의 기저(모든 벡터의 표현이 하나뿐)에서 각 기저를 모으면 기저라고 진술하며, 증명은 번호를 한 줄로 늘어놓는 '평평한 기호'로 쓴다(pp.110–111). 이 항목은 부분공간 두 개만 다루고, 기저의 합집합 대신 두 열을 이어 붙인 열을 쓴다. (5)의 (i)이 Lemma 2.7, (5)의 (ii)가 Theorem 2.6 을 두 부분공간에 대해 진술한 것이고, (4)의 (i)과 (ii)가 같다는 것은 출처 연습문제 2.14(p.116, 두 부분공간이 일차독립인 것은 정확히 교집합이 {0} 일 때)이다. 출처의 1장과 4장은 F 를 ℝ 또는 ℂ 로 두고(p.2–3), 이 항목은 아무 체 F 위에서 증명한다. 예시 '복소 평면 $\\mathbb{C}^2$의 두 직선' 의 벡터 (1, i) 는 출처 4장 2.7.2절(p.113)에서 행렬 (1 2; −2 1) 의 고윳값 1 + 2i 에 속하는 고유공간을 생성하는 벡터로 나온다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자 확인(출처 주장 표본 대조, n·m 경계, C-선형이 아닌 켤레 예). 독립 검토 없음"
added: 2026-11-29
---

:::statement
$F$가 [[field|체]]이고 $V$가 $F$ 위의 [[vector-space-over-a-field|벡터공간]]이라 하자. 영벡터 $0_V$, 스칼라배, 벡터의 열, 합의 기호 $\sum$은 [[vector-space-over-a-field|체 위의 벡터공간]]의 것이고, 부분공간, 생성 $\operatorname{span}_F$, 생성한다, 일차독립은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것이며, 기저는 [[basis-over-a-field|체 위의 기저와 좌표]], 유한차원과 $\dim_F$는 [[dimension-over-a-field|체 위의 차원]]의 것이다. 부분공간은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (1)의 (ii)의 연산으로 벡터공간으로 보고, 그 기저, 유한차원, 차원은 이 벡터공간에 대해 말한다. 두 열을 **이어 붙인 열**은 [[finite-product-in-a-group|군의 유한 곱]]의 (3)에서 덧셈군 $(V, +)$의 원소의 열에 대해 정한 것이다.

$U$, $W$가 $V$의 부분공간이라 하자. $U$와 $W$의 **합**(sum)을
$$
U + W = \{u + w : u \in U,\ w \in W\}
$$
로 정한다. 곧 $x \in V$가 $U + W$의 원소인 것은 정확히 $x = u + w$인 $u \in U$와 $w \in W$가 있을 때이다.

다음이 성립한다. $u_1, \dots, u_r$과 $w_1, \dots, w_s$는 길이 $r \ge 0$, $s \ge 0$인 $V$의 열이고, $c$는 두 열을 이어 붙인 길이 $r + s$인 열, 곧 $1 \le i \le r$에서 $c_i = u_i$이고 $1 \le j \le s$에서 $c_{r+j} = w_j$인 열 $u_1, \dots, u_r, w_1, \dots, w_s$이다.

1. (교집합) [[set-operations|교집합]] $U \cap W$는 $V$의 부분공간이다.
2. (합) $U + W$는 $V$의 부분공간이고 $U \subseteq U + W$, $W \subseteq U + W$이다. $X$가 $V$의 부분공간이고 $U \subseteq X$, $W \subseteq X$이면 $U + W \subseteq X$이다. 곧 $U + W$는 $U$와 $W$를 모두 포함하는 부분공간 가운데 가장 작다.
3. (생성의 합) $\operatorname{span}_F(c) = \operatorname{span}_F(u_1, \dots, u_r) + \operatorname{span}_F(w_1, \dots, w_s)$이다.
4. (교집합이 영벡터뿐인 두 부분공간) 다음 셋은 서로 같다.
   - (i) $U \cap W = \{0_V\}$이다.
   - (ii) $u \in U$, $w \in W$이고 $u + w = 0_V$이면 $u = 0_V$이고 $w = 0_V$이다.
   - (iii) $U + W$의 모든 원소 $x$에 대하여, $x = u + w$인 $u \in U$와 $w \in W$의 쌍은 하나뿐이다.
5. (이어 붙인 기저) $U \cap W = \{0_V\}$이고, 열 $u$의 모든 항이 $U$에, 열 $w$의 모든 항이 $W$에 속한다고 하자.
   - (i) $u$와 $w$가 일차독립이면 $c$는 일차독립이다.
   - (ii) $u$가 $U$의 기저이고 $w$가 $W$의 기저이면 $c$는 $U + W$의 기저이다.
   - (iii) $U$와 $W$가 유한차원이면 $U + W$는 유한차원이고 $\dim_F(U + W) = \dim_F U + \dim_F W$이다.
6. (전체를 채우는 두 부분공간) $V$가 유한차원이고 $U \cap W = \{0_V\}$이며 $\dim_F U + \dim_F W = \dim_F V$이면 $U + W = V$이다. 따라서 모든 $v \in V$는 $v = u + w$ ($u \in U$, $w \in W$)로 쓸 수 있고, 그런 쌍 $(u, w)$는 하나뿐이다.
7. (실수의 경우) $V$가 [[vector-space|벡터공간]]이고 [[vector-space-over-a-field|체 위의 벡터공간]]의 (2)에 의해 $\mathbb{R}$ 위의 벡터공간으로 본다고 하자. $V$의 [[subspace|부분공간]] $U$, $W$에 대하여, 이 항목의 $U + W$와 $U \cap W$는 [[subspace-intersection-and-sum|부분공간의 교집합과 합]]의 $U + W$와 $U \cap W$와 같다. 그 항목과 [[concatenating-bases|이어 붙인 기저]]의 (1)의 (iv)는 이 항목의 (1), (2), (5)의 (iii)을 $F = \mathbb{R}$에 쓴 것과 같은 내용이다.
:::

:::english
Let $F$ be a field and $V$ a vector space over $F$. The zero vector $0_V$, scalar multiplication, sequences of vectors and the summation sign $\sum$ are those of the entry on vector spaces over a field; subspaces, the span $\operatorname{span}_F$, spanning and linear independence are those of the entry on span and independence over a field; bases are those of the entry on bases over a field, and finite-dimensionality and $\dim_F$ those of the entry on dimension over a field. A subspace is regarded as a vector space with the operations of (1)(ii) of the entry on span and independence over a field, and its bases, finite-dimensionality and dimension refer to this vector space. The **concatenation** of two sequences is that of (3) of the entry on finite products in a group, for sequences of elements of the additive group $(V, +)$.

Let $U$, $W$ be subspaces of $V$. The **sum** of $U$ and $W$ is
$$
U + W = \{u + w : u \in U,\ w \in W\}.
$$
Thus $x \in V$ lies in $U + W$ exactly when $x = u + w$ for some $u \in U$ and $w \in W$.

The following hold. Here $u_1, \dots, u_r$ and $w_1, \dots, w_s$ are sequences in $V$ of lengths $r \ge 0$ and $s \ge 0$, and $c$ is their concatenation of length $r + s$, namely the sequence $u_1, \dots, u_r, w_1, \dots, w_s$ with $c_i = u_i$ for $1 \le i \le r$ and $c_{r+j} = w_j$ for $1 \le j \le s$.

1. (Intersection) The intersection $U \cap W$ is a subspace of $V$.
2. (Sum) $U + W$ is a subspace of $V$, and $U \subseteq U + W$, $W \subseteq U + W$. If $X$ is a subspace of $V$ with $U \subseteq X$ and $W \subseteq X$, then $U + W \subseteq X$. That is, $U + W$ is the smallest subspace containing both $U$ and $W$.
3. (Sum of spans) $\operatorname{span}_F(c) = \operatorname{span}_F(u_1, \dots, u_r) + \operatorname{span}_F(w_1, \dots, w_s)$.
4. (Two subspaces meeting only in the zero vector) The following three are equivalent.
   - (i) $U \cap W = \{0_V\}$.
   - (ii) If $u \in U$, $w \in W$ and $u + w = 0_V$, then $u = 0_V$ and $w = 0_V$.
   - (iii) For every element $x$ of $U + W$, the pair $u \in U$, $w \in W$ with $x = u + w$ is unique.
5. (Concatenated bases) Suppose $U \cap W = \{0_V\}$, all terms of $u$ lie in $U$ and all terms of $w$ lie in $W$.
   - (i) If $u$ and $w$ are linearly independent, then $c$ is linearly independent.
   - (ii) If $u$ is a basis of $U$ and $w$ is a basis of $W$, then $c$ is a basis of $U + W$.
   - (iii) If $U$ and $W$ are finite-dimensional, then $U + W$ is finite-dimensional and $\dim_F(U + W) = \dim_F U + \dim_F W$.
6. (Two subspaces filling the space) If $V$ is finite-dimensional, $U \cap W = \{0_V\}$ and $\dim_F U + \dim_F W = \dim_F V$, then $U + W = V$. Hence every $v \in V$ can be written as $v = u + w$ ($u \in U$, $w \in W$), and such a pair $(u, w)$ is unique.
7. (The real case) Let $V$ be a vector space, regarded as a vector space over $\mathbb{R}$ by (2) of the entry on vector spaces over a field. For subspaces $U$, $W$ of $V$, $U + W$ and $U \cap W$ of this entry are the same as $U + W$ and $U \cap W$ of the entry on intersections and sums of subspaces. That entry and (1)(iv) of the entry on concatenated bases have the same content as (1), (2) and (5)(iii) of this entry for $F = \mathbb{R}$.
:::

## 직관

두 부분공간의 합은 한쪽의 벡터와 다른 쪽의 벡터를 더해 얻는 벡터 전체입니다. 두 부분공간을 모두 담는 부분공간은 그 합을 다 담아야 하므로, 합은 그런 부분공간 가운데 가장 작습니다((2)). 합집합 $U \cup W$는 일반적으로 덧셈에 닫혀 있지 않아서 합이 그 자리를 대신합니다.

비유하자면 $U$와 $W$는 두 가지 재료이고 $U + W$의 원소는 두 재료를 하나씩 섞어 만든 음식입니다. 두 재료에 같은 성분(영이 아닌 공통 벡터)이 없으면, 완성된 음식을 보고 두 재료가 각각 얼마나 들어갔는지 하나로 알아낼 수 있습니다((4)). 이때 두 재료의 기저를 이어 붙이면 합의 기저가 되고 차원이 그대로 더해집니다((5)). 공통 벡터 $v \ne 0_V$가 있으면 $v = v + 0_V = 0_V + v$처럼 같은 벡터를 두 가지로 나눌 수 있습니다.

(6)은 교집합이 영벡터뿐인 두 부분공간의 차원이 더해 전체의 차원이 되면 전체를 채운다는 것입니다. 전체를 생성하는지 따로 확인하지 않아도 됩니다.

## 증명

:::idea
(1)–(4)는 부분공간의 정의와 덧셈군의 계산이다. (5)는 $c$의 일차결합을 앞의 $r$개와 뒤의 $s$개로 쪼개 (4)의 (ii)를 쓰는 것이고, (6)은 합의 차원이 전체의 차원과 같다는 것에서 나온다.
:::

:::hint
(4)의 (iii)에서 (i)로 갈 때는 $x \in U \cap W$를 $x + 0_V$와 $0_V + x$의 두 가지로 나누어 본다.
:::

:::hint
(5)의 (i)에서 $\sum_{i=1}^{r+s} \gamma_i c_i$를 $\sum_{i=1}^{r} \gamma_i u_i$와 $\sum_{j=1}^{s} \gamma_{r+j} w_j$의 합으로 쪼갠다. 앞의 것은 $U$에, 뒤의 것은 $W$에 속한다.
:::

:::proof
**쓰는 사실.** [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]을 "생성 항목", [[vector-space-over-a-field|체 위의 벡터공간]]을 "벡터공간 항목", [[dimension-over-a-field|체 위의 차원]]을 "차원 항목", [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]를 "늘리기 항목"으로 줄여 부르고 그 번호로 인용한다. 부분공간의 판정은 생성 항목의 정의의 (i)–(iii)이다. 부분공간 $U$는 군 $(V, +)$의 부분군이고(생성 항목의 (1)의 (ii)), 따라서 $u \in U$이면 $-u \in U$이며, 항이 모두 $U$에 속하는 일차결합은 $U$에 속한다(같은 곳). 합의 성질은 [[finite-sums-in-a-ring|환의 유한 합]]의 번호로 인용한다.

**1의 증명.** $0_V$는 $U$와 $W$에 모두 속하므로 $U \cap W$에 속한다. $x, y \in U \cap W$이고 $\alpha \in F$이면, $U$와 $W$가 각각 덧셈과 스칼라배에 닫혀 있으므로 $x + y$와 $\alpha x$는 $U$에도 $W$에도 속한다.

**2의 증명.** $0_V = 0_V + 0_V$이고 $0_V \in U$, $0_V \in W$이므로 $0_V \in U + W$이다. $x = u + w$, $x' = u' + w'$($u, u' \in U$, $w, w' \in W$)이면 군 $(V, +)$의 결합법칙과 교환법칙에 의해 $x + x' = (u + u') + (w + w')$이고 $u + u' \in U$, $w + w' \in W$이다. 스칼라배의 조건 (iii)에 의해 $\alpha x = \alpha u + \alpha w$이고 $\alpha u \in U$, $\alpha w \in W$이다. 따라서 $U + W$는 부분공간이다. $u \in U$이면 $u = u + 0_V$이므로 $u \in U + W$이고, $w \in W$이면 $w = 0_V + w$이므로 $w \in U + W$이다. $X$가 $U$와 $W$를 포함하는 부분공간이면, $u + w$는 $X$의 두 원소의 합이므로 $X$에 속한다.

**3의 증명.** 먼저 쪼개는 식을 적는다. 길이 $r + s$인 스칼라의 열 $\gamma$에 대하여 환의 유한 합의 (4)와 (5)(첨자를 $r$만큼 옮긴다)에 의해
$$
\begin{aligned}
\sum_{i=1}^{r+s} \gamma_i c_i &= \sum_{i=1}^{r} \gamma_i c_i + \sum_{i=r+1}^{r+s} \gamma_i c_i \\
&= \sum_{i=1}^{r} \gamma_i u_i + \sum_{j=1}^{s} \gamma_{r+j} w_j
\end{aligned}
$$
이다(둘째 줄은 $c_i = u_i$, $c_{r+j} = w_j$와 환의 유한 합의 (3)). 이것을 (가)라 부른다. 따라서 $\operatorname{span}_F(c)$의 원소는 $\operatorname{span}_F(u_1, \dots, u_r)$의 원소와 $\operatorname{span}_F(w_1, \dots, w_s)$의 원소의 합이다. 거꾸로 길이 $r$인 스칼라의 열 $\alpha$와 길이 $s$인 스칼라의 열 $\beta$에 대하여, 두 열을 이어 붙인 길이 $r + s$인 스칼라의 열 $\gamma$(군 $(F, +)$에서 [[finite-product-in-a-group|군의 유한 곱]]의 (3)의 것)는 $\gamma_i = \alpha_i$, $\gamma_{r+j} = \beta_j$이므로 (가)에 의해 $\sum_{i} \alpha_i u_i + \sum_{j} \beta_j w_j = \sum_{i} \gamma_i c_i \in \operatorname{span}_F(c)$이다.

**4의 증명.** (i)이면 (ii): $u + w = 0_V$이면 $u = -w$이고, $W$가 부분군이므로 $-w \in W$이다. 따라서 $u \in U \cap W = \{0_V\}$이고 $u = 0_V$, $w = -u = 0_V$이다.

(ii)이면 (iii): $x = u + w = u' + w'$($u, u' \in U$, $w, w' \in W$)이면 군 $(V, +)$의 계산으로 $(u - u') + (w - w') = 0_V$이고, $u - u' \in U$, $w - w' \in W$이다. (ii)에 의해 $u - u' = 0_V$, $w - w' = 0_V$이고, [[group-basic-properties|군의 기본 성질]]에 의해 $u = u'$, $w = w'$이다.

(iii)이면 (i): $x \in U \cap W$이면 $x = x + 0_V$($x \in U$, $0_V \in W$)이고 $x = 0_V + x$($0_V \in U$, $x \in W$)이다. $x \in U + W$의 두 표현이므로 (iii)에 의해 첫째 성분이 같아 $x = 0_V$이다. 또 $0_V \in U \cap W$이므로 $U \cap W = \{0_V\}$이다.

**5의 증명.** (i) 길이 $r + s$인 스칼라의 열 $\gamma$에 대하여 $\sum_{i} \gamma_i c_i = 0_V$라 하자. (가)에 의해 $p + q = 0_V$이고, 여기서 $p = \sum_{i=1}^{r} \gamma_i u_i \in U$, $q = \sum_{j=1}^{s} \gamma_{r+j} w_j \in W$이다. (4)의 (ii)에 의해 $p = 0_V$, $q = 0_V$이고, $u$와 $w$가 일차독립이므로 $1 \le i \le r$에서 $\gamma_i = 0$이고 $1 \le j \le s$에서 $\gamma_{r+j} = 0$이다. $\{1, \dots, r + s\}$의 모든 번호는 $i \le r$이거나 어떤 $j \in \{1, \dots, s\}$로 $r + j$이므로 모든 $\gamma$의 항이 $0$이다. 따라서 $c$는 일차독립이다.

(ii) [[basis-over-a-field|체 위의 기저와 좌표]]의 정의와 생성 항목의 (5)에 의해, 모든 항이 $U$에 속하는 열이 $U$의 기저인 것은 정확히 그 열이 ($V$에서) 일차독립이고 그 생성이 $U$일 때이다. 따라서 $u$, $w$는 일차독립이고 $\operatorname{span}_F(u_1, \dots, u_r) = U$, $\operatorname{span}_F(w_1, \dots, w_s) = W$이다. (i)에 의해 $c$는 일차독립이고, (3)에 의해 $\operatorname{span}_F(c) = U + W$이다. $c$의 모든 항은 (2)에 의해 $U + W$에 속하므로, 생성 항목의 (5)에 의해 $c$는 벡터공간 $U + W$의 기저이다.

(iii) 차원 항목의 (4)에 의해 길이 $\dim_F U$인 $U$의 기저 $u$와 길이 $\dim_F W$인 $W$의 기저 $w$가 있다. (ii)에 의해 이어 붙인 길이 $\dim_F U + \dim_F W$인 열은 $U + W$의 기저이므로, 차원 항목의 (4)에 의해 $U + W$는 유한차원이고 $\dim_F(U + W) = \dim_F U + \dim_F W$이다.

**6의 증명.** 늘리기 항목의 (5)에 의해 $U$, $W$는 유한차원이다. (5)의 (iii)에 의해 $U + W$는 유한차원이고 $\dim_F(U + W) = \dim_F U + \dim_F W = \dim_F V$이다. $U + W$는 (2)에 의해 $V$의 부분공간이므로, 늘리기 항목의 (5)에 의해 $U + W = V$이다. 따라서 모든 $v \in V$가 $U + W$에 속하고, (4)의 (i)에서 (iii)으로 쌍이 하나뿐이다.

**7의 증명.** 생성 항목의 (6)에 의해 $V$의 부분집합이 이 항목의 뜻에서 부분공간인 것은 정확히 [[subspace|부분공간]]의 뜻에서 부분공간일 때이고, 벡터공간 항목의 (2)에 의해 두 쪽의 덧셈은 같다. [[subspace-intersection-and-sum|부분공간의 교집합과 합]]의 $U + W$는 $\{u + w : u \in U,\ w \in W\}$이므로 이 항목의 것과 같은 집합이고, 교집합은 어느 쪽에서나 집합의 교집합이다. 차원 항목의 (7)에 의해 $\dim_{\mathbb{R}}$은 [[dimension|차원]]의 $\dim$과 같으므로, [[concatenating-bases|이어 붙인 기저]]의 (1)의 (iv)의 등식은 (5)의 (iii)의 등식과 같다.
:::

## 예시와 반례

:::example[복소 평면 $\mathbb{C}^2$의 두 직선]
$V = \mathbb{C}^2$([[matrix-over-a-ring|환 위의 행렬]]의 (1)의 (v)에 의해 $\mathbb{C}$ 위의 벡터공간)에서 $U = \operatorname{span}_{\mathbb{C}}((1, i))$, $W = \operatorname{span}_{\mathbb{C}}((i, 1))$이라 하자. $a(1, i) = b(i, 1)$이면 첫째 성분에서 $a = bi$, 둘째 성분에서 $ai = b$이고, 앞의 식을 뒤에 넣으면 $b(ii) = b$, 곧 $-b = b$이다. 따라서 $2b = 0$이고 $\mathbb{C}$에서 $2 \ne 0$이므로 $b = 0$, $a = 0$이다. 곧 $U \cap W = \{0\}$이다. $(1, i)$와 $(i, 1)$은 영벡터가 아니므로 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (3)의 (iii)에 의해 각각 길이 $1$인 일차독립인 열이고 $U$, $W$를 생성하므로, [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 $\dim_{\mathbb{C}} U = \dim_{\mathbb{C}} W = 1$이다. 또 $\dim_{\mathbb{C}} \mathbb{C}^2 = 2$([[dimension-over-a-field|체 위의 차원]]의 (6))이므로 (6)에 의해 $U + W = \mathbb{C}^2$이다. 실제로 $(1, 0)$을 나누면 $a(1, i) + b(i, 1) = (1, 0)$에서 $a + bi = 1$, $ai + b = 0$이고, $b = -ai$를 앞의 식에 넣으면 $a + a = 1$이므로 $a = 1/2$, $b = -i/2$이다. 검산하면 $\tfrac{1}{2}(1, i) + \bigl(-\tfrac{i}{2}\bigr)(i, 1) = \bigl(\tfrac{1}{2} + \tfrac{1}{2},\ \tfrac{i}{2} - \tfrac{i}{2}\bigr) = (1, 0)$이다.
:::

:::counterexample[F³의 두 좌표 평면]
$V = F^3$에서 $U = \operatorname{span}_F(e_1, e_2)$, $W = \operatorname{span}_F(e_2, e_3)$이라 하자. $e_2 \in U \cap W$이고 $e_2 \ne 0$이므로 $U \cap W \ne \{0\}$이다. 이어 붙인 열 $e_1, e_2, e_2, e_3$은 같은 벡터가 두 자리에 있으므로 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (3)의 (ii)에 의해 일차종속이고, (3)에 의해 그 생성은 $U + W$이다. 이 열의 생성은 $F^3$을 생성하는 $e_1, e_2, e_3$([[basis-over-a-field|체 위의 기저와 좌표]]의 (4))을 모두 포함하므로 생성과 일차독립의 (2)의 (ii)에 의해 $U + W = F^3$이고, [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $\dim_F(U + W) = 3$이다. 한편 $a e_1 + b e_2 = (a, b, 0)$과 $a e_2 + b e_3 = (0, a, b)$가 $0$이면 $a = b = 0$이므로 두 열은 일차독립이고 각각 $U$, $W$를 생성하므로 $\dim_F U + \dim_F W = 2 + 2 = 4$이다. 또 영벡터를 $e_2 + (-e_2)$($e_2 \in U$, $-e_2 \in W$)와 $0 + 0$의 두 가지로 나눌 수 있어 (4)의 (ii)와 (iii)이 깨진다.
:::

:::counterexample[차원은 맞지만 같은 직선인 두 부분공간]
$V = F^2$에서 $U = W = \operatorname{span}_F(e_1)$이면 $\dim_F U + \dim_F W = 1 + 1 = 2 = \dim_F V$이다. 그러나 $U + W = U$이고 $e_2 \notin U$이므로 $U + W \ne V$이다. (6)의 가정 $U \cap W = \{0_V\}$가 깨져 있다($U \cap W = U$).
:::

## 확인 질문

:::check[$\mathbb{Z}_2^2$에서 $U = \operatorname{span}_{\mathbb{Z}_2}(([1], [1]))$, $W = \operatorname{span}_{\mathbb{Z}_2}(([1], [0]))$일 때 $([0], [1])$을 $u + w$로 나누어라.]
$U = \{([0], [0]), ([1], [1])\}$, $W = \{([0], [0]), ([1], [0])\}$이고 두 집합이 공유하는 것은 영벡터뿐이다. $([1], [1]) + ([1], [0]) = ([2], [1]) = ([0], [1])$이므로 $u = ([1], [1])$, $w = ([1], [0])$이다. (4)에 의해 이 쌍은 하나뿐이다. 실제로 가능한 네 쌍의 합은 차례로 $([0], [0])$, $([1], [0])$, $([1], [1])$, $([0], [1])$로 모두 다르다.
:::

:::check[$F$ 위에서 유한차원인 $V$의 부분공간 $U$, $W$가 $U + W = V$이고 $\dim_F U + \dim_F W = \dim_F V$를 만족하면 $U \cap W$는 무엇인가?]
$\{0_V\}$이다. $U$, $W$의 기저 $u$, $w$를 이어 붙인 열 $c$는 (3)에 의해 $U + W = V$를 생성하고 길이가 $\dim_F V$이므로, [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (3)에 의해 $V$의 기저이고 특히 일차독립이다. $x \in U \cap W$이면 $x = \sum_{i=1}^{r} \alpha_i u_i = \sum_{j=1}^{s} \beta_j w_j$인 스칼라의 열 $\alpha$, $\beta$가 있다. 앞의 $r$개 항이 $\alpha_i$이고 뒤의 $s$개 항이 $-\beta_j$인 스칼라의 열로 만든 $c$의 일차결합은 [[finite-sums-in-a-ring|환의 유한 합]]의 (4), (5)로 앞뒤를 쪼개면 $x + \sum_{j} (-\beta_j) w_j = x - x = 0_V$이다([[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (iii)과 환의 유한 합의 (6)의 (ii)). $c$가 일차독립이므로 모든 계수가 $0$이고, 따라서 $x = \sum_{i} 0 u_i = 0_V$이다. 곧 $\dim_F U + \dim_F W = \dim_F V$이면 $U \cap W = \{0_V\}$와 $U + W = V$ 가운데 하나에서 다른 하나가 나온다((6)과 이 답).
:::

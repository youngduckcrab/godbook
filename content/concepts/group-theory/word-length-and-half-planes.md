---
title: 낱말의 길이와 반쪽들
title_en: Word Length and Half-Spaces
aliases: [생성원에 관한 낱말의 길이, 반쪽 정리, 반사로 생성된 군과 낱말의 길이, word length, half-spaces and word length]
kind: theorem
field: group-theory
msc: ["20F05", "20F55"]
level: undergrad
summary: "제곱이 1 인 유한 개의 원소로 생성된 군이 집합에 작용하고, 생성원마다 그 원소가 반대쪽으로 보내는 반쪽이 하나씩 있다고 하자. 생성원 두 개씩의 군에서 반쪽과 낱말의 길이가 맞물리면 군 전체에서도 그렇다. 따라서 반쪽들의 교집합을 옮긴 조각들은 서로 겹치지 않는다."
requires: [set, set-operations, function, finite-set, order-properties-of-reals, well-ordering-principle, mathematical-induction, group, group-basic-properties, finite-product-in-a-group, subgroup, subgroup-generated-by-a-subset, homomorphism-kernel-and-image, group-action]
proof: full
sources:
  - ref: mathlib4-upper-half-plane
    loc: "CoxeterSystem.length, length_eq_zero_iff, length_inv, length_mul_le, Mathlib/GroupTheory/Coxeter/Length.lean:71–118; length_simple_mul, 185–187; IsLeftDescent, exists_leftDescent_of_ne_one, isLeftDescent_iff, not_isLeftDescent_iff, 246–295"
    checked: original
    note: "출처는 콕세터 체계의 군에서 생성원을 곱해 원소를 쓰는 데 드는 최소 개수를 길이로 정하고, 길이가 0 인 원소가 항등원뿐이라는 것, 역원의 길이, 곱의 길이의 부등식을 보인다. (1)이 이 사실들이다. 생성원 하나를 왼쪽에 곱하면 길이가 정확히 1 바뀐다는 것(length_simple_mul)을 출처는 길이의 홀짝을 주는 준동형으로 얻고, 이 항목의 (2)는 반쪽에 관한 가정에서 얻는다. 길이가 1 줄어드는 생성원을 left descent 라 부르는 것이 (2)의 (나)의 경우이다."
  - ref: martelli-coxeter-polyhedra
    loc: "4.2 Coxeter polyhedron, p.18, Theorem 27, p.19"
    checked: original
    note: "출처는 콕세터 다면체의 면의 반사로 생성된 군이 다면체를 옮긴 조각들로 공간을 겹침 없이 채운다는 것과 그 군의 표시를, 조각을 이어 붙인 공간이 원래 공간의 피복이라는 것으로 보이는 증명의 줄거리를 적는다. 이 항목은 피복을 쓰지 않고, 조각이 겹치지 않는다는 부분을 낱말의 길이에 대한 귀납으로 얻기 위한 군론의 진술이다. 출처는 실수 직선의 선분도 콕세터 다면체로 치며, 그 양 끝점의 반사가 생성하는 군이 예시 '직선 위의 두 거울'의 군이다."
  - ref: kahle-stump-inversions-descents
    loc: "2 Probability distributions from Coxeter group statistics, Inv 와 Des 의 정의 p.3–4, 식 (2.2) p.4"
    checked: original
    note: "출처는 순열의 역전과 내림을 유한 콕세터 군의 양의 근으로 다시 정의하고, 역전의 수의 생성함수가 [d₁]_z ⋯ [d_n]_z 라고 적는다. 예시 '좌표 네 개의 순서'에서 길이마다 센 원소의 개수 1, 3, 5, 6, 5, 3, 1 은 대칭군 S₄ 에서의 이 곱 [2]_z[3]_z[4]_z 의 계수이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
군과 항등원 $e$, 곱과 역원은 [[group|군]], 군의 유한 곱과 빈 곱은 [[finite-product-in-a-group|군의 유한 곱]], 부분집합이 생성하는 부분군 $\langle \cdot \rangle$과 "생성한다"는 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]], 작용과 값 $g \cdot x$는 [[group-action|군의 작용]]의 것이다. $W$가 집합 $X$에 작용할 때 $w \in W$와 $Y \subseteq X$에 대하여 $w \cdot Y = \{w \cdot x : x \in Y\}$로 쓴다.

$k$가 자연수, $W$가 군이고, $s_1, \dots, s_k$가 $W$의 원소의 열이라 하자. 같은 원소가 되풀이되어도 된다. 다음을 가정한다.

- (가) $\{s_1, \dots, s_k\}$는 $W$를 생성하고, 모든 $i$에서 $s_i^2 = e$이다.

**낱말의 길이.** (가)에서 $s_i^{-1} = s_i$이므로 $W$의 모든 원소는 $0$ 이상인 정수 $n$과 $\{1, \dots, k\}$의 원소의 열 $i_1, \dots, i_n$으로 $w = s_{i_1} \cdots s_{i_n}$으로 쓸 수 있다($n = 0$이면 빈 곱 $e$이다). 이런 $n$ 가운데 가장 작은 것을 $s_1, \dots, s_k$에 관한 $w$의 **낱말의 길이**(word length)라 하고 $\operatorname{wl}(w)$로 쓴다.

**두 생성원의 군.** $i \ne j$인 $i$, $j \in \{1, \dots, k\}$에 대하여 $W_{i,j} = \langle \{s_i, s_j\} \rangle$로 쓰고, 군 $W_{i,j}$에서 $s_i$, $s_j$에 관한 낱말의 길이를 $\operatorname{wl}_{i,j}$로 쓴다. $W_{i,j} = W_{j,i}$이고 $\operatorname{wl}_{i,j} = \operatorname{wl}_{j,i}$이다.

이제 $W$가 집합 $X$에 작용하고 $A_1, \dots, A_k$가 $X$의 부분집합이라 하자.
$$
\begin{aligned}
C &= A_1 \cap \dots \cap A_k, \\
B_{i,j} &= A_i \cap A_j \quad (i \ne j)
\end{aligned}
$$
로 두고, 다음 셋을 더 가정한다.

- (나) 모든 $i$에서 $A_i \cap (s_i \cdot A_i) = \emptyset$이다.
- (다) $C \ne \emptyset$이다.
- (라) $i \ne j$인 모든 $i$, $j$와 모든 $u \in W_{i,j}$에서 다음 둘 가운데 하나가 성립한다.
  - $u \cdot B_{i,j} \subseteq A_i$이다.
  - $u \cdot B_{i,j} \subseteq s_i \cdot A_i$이고 $\operatorname{wl}_{i,j}(s_iu) = \operatorname{wl}_{i,j}(u) - 1$이다.

$k = 1$이면 (라)에는 확인할 것이 없다. 다음이 성립한다. (1)은 (가)만 쓰고, (2)–(5)는 네 가정을 모두 쓴다.

1. (길이의 성질) $w$, $w' \in W$이고 $i \in \{1, \dots, k\}$라 하자.
   - (i) $\operatorname{wl}(w) = 0$인 것은 정확히 $w = e$일 때이다. $\operatorname{wl}(w^{-1}) = \operatorname{wl}(w)$이고 $\operatorname{wl}(ww') \le \operatorname{wl}(w) + \operatorname{wl}(w')$이다.
   - (ii) $\operatorname{wl}(w) - 1 \le \operatorname{wl}(s_iw) \le \operatorname{wl}(w) + 1$이다.
   - (iii) $w \ne e$이면 $\operatorname{wl}(s_jw) = \operatorname{wl}(w) - 1$인 $j \in \{1, \dots, k\}$가 있다. 이때 $w_1 = s_jw$로 두면 $w = s_jw_1$이다.
   - (iv) $i \ne j$이고 $u \in W_{i,j}$이면 $\operatorname{wl}(u) \le \operatorname{wl}_{i,j}(u)$이다.
2. (**조각은 어느 한쪽에 든다**) 모든 $w \in W$와 모든 $i$에서 다음 둘 가운데 정확히 하나가 성립한다.
   - (가′) $w \cdot C \subseteq A_i$이고 $\operatorname{wl}(s_iw) = \operatorname{wl}(w) + 1$이다.
   - (나′) $w \cdot C \subseteq s_i \cdot A_i$이고 $\operatorname{wl}(s_iw) = \operatorname{wl}(w) - 1$이다.

   따라서 $\operatorname{wl}(s_iw) < \operatorname{wl}(w)$인 것, $w \cdot C \subseteq s_i \cdot A_i$인 것, $w \cdot C \not\subseteq A_i$인 것은 서로 같은 말이다.
3. (**조각은 겹치지 않는다**) $w \ne w'$이면 $(w \cdot C) \cap (w' \cdot C) = \emptyset$이다. 특히 $w \cdot C$가 $C$와 만나면 $w = e$이다. 또 $X$의 모든 점 $x$에서 $w \cdot x = x$이면 $w = e$이다. 곧 작용이 정하는 준동형 $W \to S_X$는 단사이다.
4. (첫 글자 떼기) $w \ne e$이면 $w = s_iw_1$, $\operatorname{wl}(w_1) = \operatorname{wl}(w) - 1$, $w \cdot C \subseteq s_i \cdot A_i$인 $i \in \{1, \dots, k\}$와 $w_1 \in W$가 있다.
5. (두 생성원의 군) $i \ne j$라 하자.
   - (i) 모든 $w \in W$에 대하여 $w \cdot C \subseteq u \cdot B_{i,j}$이고 $\operatorname{wl}(w) = \operatorname{wl}_{i,j}(u) + \operatorname{wl}(u^{-1}w)$인 $u \in W_{i,j}$가 있다.
   - (ii) 모든 $u \in W_{i,j}$에서 $\operatorname{wl}(u) = \operatorname{wl}_{i,j}(u)$이다.
:::

:::english
Groups with identity $e$, products and inverses, finite products and the empty product, the subgroup $\langle \cdot \rangle$ generated by a subset, and actions with values $g \cdot x$ are those of their entries. When $W$ acts on a set $X$, we write $w \cdot Y = \{w \cdot x : x \in Y\}$ for $w \in W$ and $Y \subseteq X$.

Let $k$ be a natural number, $W$ a group, and $s_1, \dots, s_k$ a list of elements of $W$. Repetitions are allowed. We assume the following.

- (a) $\{s_1, \dots, s_k\}$ generates $W$, and $s_i^2 = e$ for every $i$.

**Word length.** By (a), $s_i^{-1} = s_i$, so every element of $W$ can be written $w = s_{i_1} \cdots s_{i_n}$ with an integer $n \ge 0$ and a list $i_1, \dots, i_n$ of elements of $\{1, \dots, k\}$ (the empty product $e$ if $n = 0$). The least such $n$ is called the **word length** of $w$ with respect to $s_1, \dots, s_k$ and is written $\operatorname{wl}(w)$.

**The group of two generators.** For $i \ne j$ in $\{1, \dots, k\}$ we write $W_{i,j} = \langle \{s_i, s_j\} \rangle$, and $\operatorname{wl}_{i,j}$ for the word length in $W_{i,j}$ with respect to $s_i$, $s_j$. We have $W_{i,j} = W_{j,i}$ and $\operatorname{wl}_{i,j} = \operatorname{wl}_{j,i}$.

Now let $W$ act on a set $X$ and let $A_1, \dots, A_k$ be subsets of $X$. Put
$$
\begin{aligned}
C &= A_1 \cap \dots \cap A_k, \\
B_{i,j} &= A_i \cap A_j \quad (i \ne j),
\end{aligned}
$$
and assume in addition the following three.

- (b) $A_i \cap (s_i \cdot A_i) = \emptyset$ for every $i$.
- (c) $C \ne \emptyset$.
- (d) For all $i \ne j$ and every $u \in W_{i,j}$, one of the following two holds.
  - $u \cdot B_{i,j} \subseteq A_i$.
  - $u \cdot B_{i,j} \subseteq s_i \cdot A_i$ and $\operatorname{wl}_{i,j}(s_iu) = \operatorname{wl}_{i,j}(u) - 1$.

If $k = 1$, there is nothing to check in (d). The following hold. (1) uses only (a); (2)–(5) use all four assumptions.

1. (Properties of the length) Let $w$, $w' \in W$ and $i \in \{1, \dots, k\}$.
   - (i) $\operatorname{wl}(w) = 0$ if and only if $w = e$. We have $\operatorname{wl}(w^{-1}) = \operatorname{wl}(w)$ and $\operatorname{wl}(ww') \le \operatorname{wl}(w) + \operatorname{wl}(w')$.
   - (ii) $\operatorname{wl}(w) - 1 \le \operatorname{wl}(s_iw) \le \operatorname{wl}(w) + 1$.
   - (iii) If $w \ne e$, there is $j \in \{1, \dots, k\}$ with $\operatorname{wl}(s_jw) = \operatorname{wl}(w) - 1$. With $w_1 = s_jw$ we then have $w = s_jw_1$.
   - (iv) If $i \ne j$ and $u \in W_{i,j}$, then $\operatorname{wl}(u) \le \operatorname{wl}_{i,j}(u)$.
2. (**Each piece lies on one side**) For every $w \in W$ and every $i$, exactly one of the following two holds.
   - (a′) $w \cdot C \subseteq A_i$ and $\operatorname{wl}(s_iw) = \operatorname{wl}(w) + 1$.
   - (b′) $w \cdot C \subseteq s_i \cdot A_i$ and $\operatorname{wl}(s_iw) = \operatorname{wl}(w) - 1$.

   Hence $\operatorname{wl}(s_iw) < \operatorname{wl}(w)$, $w \cdot C \subseteq s_i \cdot A_i$ and $w \cdot C \not\subseteq A_i$ are equivalent.
3. (**The pieces do not overlap**) If $w \ne w'$, then $(w \cdot C) \cap (w' \cdot C) = \emptyset$. In particular, if $w \cdot C$ meets $C$, then $w = e$. Also, if $w \cdot x = x$ for every point $x$ of $X$, then $w = e$. That is, the homomorphism $W \to S_X$ determined by the action is injective.
4. (Removing the first letter) If $w \ne e$, there are $i \in \{1, \dots, k\}$ and $w_1 \in W$ with $w = s_iw_1$, $\operatorname{wl}(w_1) = \operatorname{wl}(w) - 1$ and $w \cdot C \subseteq s_i \cdot A_i$.
5. (The group of two generators) Let $i \ne j$.
   - (i) For every $w \in W$ there is $u \in W_{i,j}$ with $w \cdot C \subseteq u \cdot B_{i,j}$ and $\operatorname{wl}(w) = \operatorname{wl}_{i,j}(u) + \operatorname{wl}(u^{-1}w)$.
   - (ii) $\operatorname{wl}(u) = \operatorname{wl}_{i,j}(u)$ for every $u \in W_{i,j}$.
:::

## 직관

벽 몇 개로 둘러싸인 방을 떠올려 봅시다. 벽 $i$는 세상을 두 쪽으로 나누고, 방이 있는 쪽이 $A_i$입니다. $s_i$는 벽 $i$에 비춘 거울상으로 옮기는 것이고, $C$는 모든 벽의 안쪽인 방입니다. 방의 거울상을 만들고, 그 거울상을 다시 비추고, 이렇게 되풀이하면 방의 사본 $w \cdot C$들이 생깁니다. 물음은 이 사본들이 서로 겹치는가입니다.

방을 나와 사본 $w \cdot C$까지 가는 데 벽을 몇 번 넘어야 하는지가 낱말의 길이 $\operatorname{wl}(w)$입니다. 사본이 벽 $i$의 바깥쪽에 있다면 그 사본까지 가는 길은 언젠가 벽 $i$를 넘었어야 하고, 세상을 벽 $i$에 비추면 한 번 덜 넘고 갈 수 있을 것입니다. (2)가 이 생각을 정확하게 적은 것입니다. 바깥쪽이면 길이가 $1$ 줄고, 안쪽이면 $1$ 늡니다. 항등원이 아닌 $w$의 사본은 어떤 벽의 바깥쪽에 있으므로 방과 겹칠 수 없습니다.

확인할 것은 벽 두 개씩에 관한 일뿐입니다. 벽 두 개가 만드는 모습은 한 점 둘레를 도는 부채꼴들이거나, 만나지 않는 두 벽 사이의 띠여서 직접 볼 수 있습니다. 그것만 맞으면 벽이 몇 개이든 사본들은 겹치지 않습니다.

## 증명

:::idea
(2)의 말을 $\operatorname{wl}(w)$에 대한 귀납으로 보인다. $w$의 첫 글자가 $s_j$이고 벽 $i$를 보고 있을 때, $i \ne j$이면 두 벽 $i$, $j$만의 군에서 일을 처리하고 싶다. 그래서 "$w$를 $W_{i,j}$의 원소와 나머지로 길이가 더해지게 나눌 수 있다"는 (5)의 (i)을 함께 귀납으로 보인다. 두 명제는 서로를 한 걸음씩 밀어 올린다.
:::

:::hint
$w = s_jw_1$이고 $w_1 \cdot C \subseteq u \cdot B_{i,j}$이면 $w \cdot C \subseteq (s_ju) \cdot B_{i,j}$이다. $s_ju \in W_{i,j}$에 (라)를 써 보라.
:::

:::hint
(3)은 $w \ne e$일 때 $w \cdot C$가 어떤 $s_i \cdot A_i$에 든다는 것에서 나온다. 그런 $i$는 $w$의 첫 글자에서 찾는다.
:::

:::proof
$Y \subseteq Z \subseteq X$이고 $w \in W$이면 $w \cdot Y \subseteq w \cdot Z$이고, $w \cdot (w' \cdot Y) = (ww') \cdot Y$이다. 군의 작용의 (1)에 의해 각 $w$는 $X$의 전단사를 주므로 $w \cdot (Y \cap Z) = (w \cdot Y) \cap (w \cdot Z)$이다. 이것들은 말없이 쓴다. 모든 $i$, $j$에서 $C \subseteq A_i$이고, $i \ne j$이면 $C \subseteq B_{i,j}$이다.

**낱말의 길이가 있다는 것.** $s_i^{-1} = s_i$이므로 $\{s_1, \dots, s_k\}$의 원소와 역원으로 된 열은 $s_1, \dots, s_k$의 항으로 된 열이고, (가)와 부분집합으로 생성한 부분군의 정의에 의해 $W$의 모든 원소는 그런 열의 곱이다. 가능한 $n$ 전체의 집합은 $0$ 이상인 정수의 공집합이 아닌 집합이므로 [[well-ordering-principle|정렬 원리]]의 (3)에 의해 최소 원소를 갖는다. 군 $W_{i,j}$와 $s_i$, $s_j$에도 같은 말이 통한다.

**1의 증명.** (i) $n = 0$인 곱은 $e$뿐이므로 첫 문장이 성립한다. $w = s_{i_1} \cdots s_{i_n}$이면 $w^{-1} = s_{i_n} \cdots s_{i_1}$이므로(군의 유한 곱의 (5)) $\operatorname{wl}(w^{-1}) \le \operatorname{wl}(w)$이고, $w^{-1}$에 다시 쓰면 등호이다. 두 열을 이어 붙인 열의 곱은 곱들의 곱이므로 세 번째 말이 성립한다.

(ii) $\operatorname{wl}(s_i) \le 1$이므로 (i)에 의해 $\operatorname{wl}(s_iw) \le \operatorname{wl}(w) + 1$이다. $w = s_i(s_iw)$이므로 $\operatorname{wl}(w) \le \operatorname{wl}(s_iw) + 1$이기도 하다.

(iii) $n = \operatorname{wl}(w)$라 하면 (i)에 의해 $n \ge 1$이다. $w = s_{i_1} \cdots s_{i_n}$으로 쓰고 $j = i_1$로 두면 $s_jw = s_{i_2} \cdots s_{i_n}$이므로 $\operatorname{wl}(s_jw) \le n - 1$이고, (ii)에 의해 등호이다. $s_j(s_jw) = w$이다.

(iv) $s_i$와 $s_j$의 항으로 된 열은 $s_1, \dots, s_k$의 항으로 된 열이다.

**두 명제의 동시 귀납.** $0$ 이상인 정수 $n$에 대하여 다음 두 명제를 생각하자.

- $(P_n)$: $\operatorname{wl}(w) = n$인 모든 $w \in W$와 모든 $i$에서, $w \cdot C \subseteq A_i$이거나, $w \cdot C \subseteq s_i \cdot A_i$이고 $\operatorname{wl}(s_iw) = n - 1$이다.
- $(Q_n)$: $\operatorname{wl}(w) = n$인 모든 $w \in W$와 $i \ne j$인 모든 $i$, $j$에 대하여, $w \cdot C \subseteq u \cdot B_{i,j}$이고 $n = \operatorname{wl}_{i,j}(u) + \operatorname{wl}(u^{-1}w)$인 $u \in W_{i,j}$가 있다.

길이가 $n$인 원소가 없으면 두 명제는 저절로 참이고, $k = 1$이면 $(Q_n)$은 저절로 참이다. $(P_0)$과 $(Q_0)$을 보이고, $(P_n)$과 $(Q_n)$에서 $(P_{n+1})$을, $(P_{n+1})$과 $(Q_n)$에서 $(Q_{n+1})$을 이끌어 내면 [[mathematical-induction|수학적 귀납법]]에 의해 모든 $n$에서 둘 다 참이다.

**$(P_0)$과 $(Q_0)$.** $\operatorname{wl}(w) = 0$이면 $w = e$이고 $e \cdot C = C \subseteq A_i$이다. 또 $u = e$로 두면 $C \subseteq B_{i,j} = u \cdot B_{i,j}$이고 $0 = 0 + 0$이다.

**$(P_n)$과 $(Q_n)$에서 $(P_{n+1})$으로.** $\operatorname{wl}(w) = n + 1$이고 $i \in \{1, \dots, k\}$라 하자. (1)의 (iii)에 의해 $w = s_jw_1$이고 $\operatorname{wl}(w_1) = n$인 $j$와 $w_1$이 있다.

*$j = i$인 경우.* $w_1$과 $i$에 $(P_n)$을 쓴다. 둘째 경우라면 $\operatorname{wl}(s_iw_1) = n - 1$인데 $s_iw_1 = w$이고 $\operatorname{wl}(w) = n + 1$이므로 어긋난다. 따라서 $w_1 \cdot C \subseteq A_i$이고, $w \cdot C = s_i \cdot (w_1 \cdot C) \subseteq s_i \cdot A_i$이다. 또 $s_iw = w_1$이므로 $\operatorname{wl}(s_iw) = n$이다. 이것이 $(P_{n+1})$의 둘째 경우이다.

*$j \ne i$인 경우.* $w_1$과 $i$, $j$에 $(Q_n)$을 쓰면 $w_1 \cdot C \subseteq u \cdot B_{i,j}$이고 $n = \operatorname{wl}_{i,j}(u) + \operatorname{wl}(u^{-1}w_1)$인 $u \in W_{i,j}$가 있다. $s_ju \in W_{i,j}$이고
$$
w \cdot C = s_j \cdot (w_1 \cdot C) \subseteq (s_ju) \cdot B_{i,j}
$$
이다. $s_ju$에 (라)를 쓴다. $(s_ju) \cdot B_{i,j} \subseteq A_i$이면 $w \cdot C \subseteq A_i$이므로 $(P_{n+1})$의 첫째 경우이다. 그렇지 않으면 $(s_ju) \cdot B_{i,j} \subseteq s_i \cdot A_i$이고
$$
\begin{aligned}
\operatorname{wl}_{i,j}(s_is_ju) &= \operatorname{wl}_{i,j}(s_ju) - 1 \\
&\le \operatorname{wl}_{i,j}(u)
\end{aligned}
$$
이다. 부등호는 (1)의 (ii)를 군 $W_{i,j}$에 쓴 것이다. 그러면 $w \cdot C \subseteq s_i \cdot A_i$이다. 또 $s_iw = s_is_jw_1 = (s_is_ju)(u^{-1}w_1)$이므로 (1)의 (i)과 (iv)에 의해
$$
\begin{aligned}
\operatorname{wl}(s_iw) &\le \operatorname{wl}(s_is_ju) + \operatorname{wl}(u^{-1}w_1) \\
&\le \operatorname{wl}_{i,j}(s_is_ju) + \operatorname{wl}(u^{-1}w_1) \\
&\le \operatorname{wl}_{i,j}(u) + \operatorname{wl}(u^{-1}w_1) \\
&= n
\end{aligned}
$$
이다. (1)의 (ii)에 의해 $\operatorname{wl}(s_iw) \ge \operatorname{wl}(w) - 1 = n$이므로 $\operatorname{wl}(s_iw) = n$이고, $(P_{n+1})$의 둘째 경우이다.

**$(P_{n+1})$과 $(Q_n)$에서 $(Q_{n+1})$로.** $\operatorname{wl}(w) = n + 1$이고 $i \ne j$라 하자. $w \cdot C \subseteq B_{i,j}$이면 $u = e$로 두면 된다. 그렇지 않으면 $w \cdot C \not\subseteq A_i$이거나 $w \cdot C \not\subseteq A_j$이다. $W_{i,j}$, $\operatorname{wl}_{i,j}$, $B_{i,j}$는 $i$와 $j$를 맞바꾸어도 같으므로 $w \cdot C \not\subseteq A_i$라 해도 된다. $(P_{n+1})$에 의해 $\operatorname{wl}(s_iw) = n$이다. $s_iw$와 $i$, $j$에 $(Q_n)$을 쓰면
$$
\begin{gathered}
(s_iw) \cdot C \subseteq v \cdot B_{i,j}, \\
n = \operatorname{wl}_{i,j}(v) + \operatorname{wl}(v^{-1}s_iw)
\end{gathered}
$$
인 $v \in W_{i,j}$가 있다. $u = s_iv$로 두자. $u \in W_{i,j}$이고 $w \cdot C = s_i \cdot \bigl((s_iw) \cdot C\bigr) \subseteq u \cdot B_{i,j}$이며 $u^{-1}w = v^{-1}s_iw$이다. $\operatorname{wl}_{i,j}(u) \le 1 + \operatorname{wl}_{i,j}(v)$이므로
$$
\begin{aligned}
n + 1 &= 1 + \operatorname{wl}_{i,j}(v) + \operatorname{wl}(u^{-1}w) \\
&\ge \operatorname{wl}_{i,j}(u) + \operatorname{wl}(u^{-1}w) \\
&\ge \operatorname{wl}(u) + \operatorname{wl}(u^{-1}w) \\
&\ge \operatorname{wl}(w) = n + 1
\end{aligned}
$$
이다. 따라서 모두 등호이고 $n + 1 = \operatorname{wl}_{i,j}(u) + \operatorname{wl}(u^{-1}w)$이다. 귀납이 끝났고, (5)의 (i)은 모든 $n$에서의 $(Q_n)$이다.

**2의 증명.** $w \in W$와 $i$를 잡자. (다)에 의해 $w \cdot C \ne \emptyset$이고 (나)에 의해 $A_i$와 $s_i \cdot A_i$는 서로소이므로 (가′)과 (나′)이 함께 성립하지는 않는다. $n = \operatorname{wl}(w)$로 $(P_n)$을 쓰면, $w \cdot C \subseteq A_i$가 아닐 때에는 (나′)이 성립한다. $w \cdot C \subseteq A_i$라 하자. 그러면 $(s_iw) \cdot C \subseteq s_i \cdot A_i$이고, $(s_iw) \cdot C$는 공집합이 아니므로 $A_i$의 부분집합이 아니다. $s_iw$와 $i$에 $(P_m)$($m = \operatorname{wl}(s_iw)$)을 쓰면 $\operatorname{wl}(s_i(s_iw)) = \operatorname{wl}(s_iw) - 1$, 곧 $\operatorname{wl}(s_iw) = \operatorname{wl}(w) + 1$이다. 그러므로 (가′)이 성립한다. 끝의 문장은 둘 가운데 정확히 하나가 성립한다는 것과 $w \cdot C \ne \emptyset$에서 나온다.

**4의 증명.** (1)의 (iii)의 $j$를 $i$로 쓰고 $w_1 = s_iw$로 두면 $\operatorname{wl}(s_iw) < \operatorname{wl}(w)$이므로 (2)에 의해 $w \cdot C \subseteq s_i \cdot A_i$이다.

**3의 증명.** $w \ne e$이면 (4)에 의해 어떤 $i$에서 $w \cdot C \subseteq s_i \cdot A_i$이고, $C \subseteq A_i$이므로 (나)에 의해 $(w \cdot C) \cap C = \emptyset$이다. $w \ne w'$이면 $w^{-1}w' \ne e$이므로
$$
\begin{aligned}
&(w \cdot C) \cap (w' \cdot C) \\
&\quad = w \cdot \bigl(C \cap (w^{-1}w') \cdot C\bigr) = \emptyset
\end{aligned}
$$
이다. $w$가 $X$의 모든 점을 고정하면 $w \cdot C = C$이고 $C \ne \emptyset$이므로 $w = e$이다. 마지막 말은 군의 작용의 (6)이다.

**5의 (ii)의 증명.** 군 $W_{i,j}$와 그 두 원소 $s_i$, $s_j$, $W_{i,j}$로 제한한 작용(군의 작용의 (4)), 두 부분집합 $A_i$, $A_j$를 생각하자. (가)와 (나)는 분명하고, $\emptyset \ne C \subseteq B_{i,j}$이므로 (다)가 성립하며, (라)는 처음의 (라)에 들어 있다. 따라서 이 자료에 (4)를 쓸 수 있고, 이때 $C$의 구실을 하는 것은 $B_{i,j}$이다.

$\operatorname{wl}(u) = \operatorname{wl}_{i,j}(u)$를 $\operatorname{wl}_{i,j}(u)$에 대한 귀납으로 보이자. $\operatorname{wl}_{i,j}(u) = 0$이면 $u = e$이므로 성립한다. $\operatorname{wl}_{i,j}(u) = n \ge 1$이고 $n - 1$에서는 성립한다고 하자. $W_{i,j}$에 쓴 (4)에 의해 $l \in \{i, j\}$가 있어 $\operatorname{wl}_{i,j}(s_lu) = n - 1$이고 $u \cdot B_{i,j} \subseteq s_l \cdot A_l$이다. $C \subseteq B_{i,j}$이므로 $u \cdot C \subseteq s_l \cdot A_l$이고, $W$에서의 (2)에 의해 $\operatorname{wl}(s_lu) = \operatorname{wl}(u) - 1$이다. 귀납 가정에 의해 $\operatorname{wl}(s_lu) = n - 1$이므로 $\operatorname{wl}(u) = n$이다.
:::

## 예시와 반례

:::example[직선 위의 두 거울]
$X = \mathbb{R}$이고 $s_1$은 $x$를 $-x$로, $s_2$는 $x$를 $2 - x$로 보내는 전단사라 합시다. $W$는 둘이 생성하는 $S_{\mathbb{R}}$의 부분군이고 $A_1 = \{x : 0 < x\}$, $A_2 = \{x : x < 1\}$입니다. 두 거울 $0$과 $1$ 사이의 방은 $C = \{x : 0 < x < 1\}$입니다. $s_1$은 구간 $(n, n + 1)$을 $(-n - 1, -n)$으로, $s_2$는 $(1 - n, 2 - n)$으로 보내므로 방의 사본은 $n$이 정수인 구간 $(n, n + 1)$입니다. $(n, n + 1)$에 가는 원소의 낱말의 길이는 $|n|$입니다. $n < 0$이면 사본이 거울 $0$의 바깥에 있고, $s_1$로 비추면 $-n - 1 = |n| - 1$번째로 가서 길이가 $1$ 줄어듭니다. $n \ge 1$이면 거울 $1$의 바깥에 있고, $s_2$로 비추면 $1 - n$번째로 가서 역시 $1$ 줄어듭니다. 이 예에서는 $k = 2$여서 (라)가 바로 이 말입니다.
:::

:::example[좌표 네 개의 순서]
좌표가 모두 다른 $\mathbb{R}^4$의 점 전체의 집합을 $X$라 하고, $s_i$($i = 1, 2, 3$)는 $i$째 좌표와 $i + 1$째 좌표를 맞바꾸는 것, $A_i$는 $x_i < x_{i+1}$인 점의 집합이라 합시다. $C$는 $x_1 < x_2 < x_3 < x_4$인 점의 집합입니다. (라)에서 확인할 군은 셋입니다. $W_{1,2}$와 $W_{2,3}$은 좌표 세 개를 섞는 원소 여섯 개의 군이고, $W_{1,3}$은 원소 네 개의 군입니다. 이 작은 군들에서 (라)가 성립하므로, 원소가 $24$개인 군 $W$에서 (2)와 (3)이 성립합니다. $C$를 옮긴 $24$개의 조각은 네 좌표의 크기 순서마다 하나씩이고, 낱말의 길이가 $0, 1, 2, 3, 4, 5, 6$인 원소는 차례로 $1, 3, 5, 6, 5, 3, 1$개입니다. (2)에 의해 $s_iw$가 $w$보다 짧은 것은 정확히 $w \cdot C$의 점에서 $i$째 좌표가 $i + 1$째 좌표보다 클 때입니다.
:::

:::counterexample[거울 사이의 각이 2π/5 일 때]
$X$를 $0$이 아닌 복소수 전체의 집합이라 합시다. $s_1$은 실수축에, $s_2$는 $0$과 $\exp(2\pi i/5)$를 지나는 직선에 비추는 것이고, $A_1$과 $A_2$는 두 직선이 나누는 쪽 가운데 부채꼴 $C = \{t\exp(i\theta) : 0 < t,\ 0 < \theta < \tfrac{2\pi}{5}\}$를 품는 쪽입니다. (가), (나), (다)는 성립합니다. 그런데 $(s_2s_1)^2$은 $\tfrac{8\pi}{5}$만큼 돌리는 것이어서 $C$를 $-\tfrac{2\pi}{5}$와 $0$ 사이의 부채꼴로 보내고, 이것은 $s_1 \cdot C$와 같습니다. $s_1$과 $(s_2s_1)^2$은 다른 원소이므로 (3)의 결론이 깨집니다. (라)는 $u = (s_2s_1)^2$, $i = 1$에서 깨집니다. $u \cdot C$는 $s_1 \cdot A_1$에 들지만, $u$의 낱말의 길이는 $4$이고 $s_1u$의 낱말의 길이는 $3$이 아니라 $5$입니다.
:::

## 확인 질문

:::check[(다)의 $C \ne \emptyset$은 어디에 쓰이는가?]
$w \cdot C$가 $A_i$와 $s_i \cdot A_i$ 가운데 한쪽에만 든다고 말할 때 쓰입니다. $C$가 공집합이면 $w \cdot C$도 공집합이어서 두 쪽에 모두 들고, (3)은 아무것도 말해 주지 않습니다. 예컨대 모든 $A_i$가 공집합이고 $W$의 원소가 모두 $X$의 모든 점을 고정하면 (가), (나), (라)는 성립하지만, $W$가 자명군이 아니면 작용이 정하는 준동형은 단사가 아닙니다.
:::

:::check[가정 (가)–(라)에서 $s_i = e$일 수 있는가?]
없습니다. $s_i = e$이면 $s_i \cdot A_i = A_i$이므로 (나)에서 $A_i = \emptyset$이고, $C \subseteq A_i$이므로 (다)와 어긋납니다. 한편 $i \ne j$인데 $s_i = s_j$인 것은 가정과 어긋나지 않습니다. 예컨대 $X = \mathbb{R}$에서 $s_1$과 $s_2$가 모두 $x$를 $-x$로 보내고 $A_1 = A_2 = \{x : 0 < x\}$이면 네 가정이 모두 성립하고 $W$의 원소는 둘입니다.
:::

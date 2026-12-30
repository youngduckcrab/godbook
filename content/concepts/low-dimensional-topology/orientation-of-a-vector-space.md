---
title: 벡터공간의 방향
title_en: "Orientation of a Vector Space"
aliases: ["양의 기저", "표준 방향", "동형사상의 부호", "oriented vector space", "positive basis", "standard orientation"]
kind: definition
field: low-dimensional-topology
msc: ["15A03", "57R15"]
level: undergrad
summary: "유한차원 실벡터공간의 두 기저를 옮기는 선형사상의 행렬식이 양수이면 같은 방향이라 하고, 그 동치류를 방향이라 한다. 방향은 언제나 두 개이고, 0차원에서는 수 1 과 −1 이다. 동형사상의 부호와, 전사 선형사상의 핵과 직합에 방향을 주는 규칙을 정한다."
requires: [vector-space, dimension, basis, linear-map-determined-by-basis, determinant-and-trace-of-linear-map, matrix-in-bases, determinant, equivalence-relation, standard-basis, isomorphism, subspace, kernel-and-range, standard-inner-product, positively-oriented-orthonormal-basis, isomorphism-and-bases, determinant-and-invertibility, determinant-of-transpose, determinant-of-product, positive-definite-matrix, block-triangular-determinant, rank-nullity-theorem, matrix-product, finite-sum-of-vectors]
proof: full
sources:
  - ref: allcock-shivkumar-differential-topology
    loc: "2.6절 Orientations (p.29–30)"
    checked: original
    note: "출처는 실벡터공간의 방향을 순서 있는 기저의 동치류로 정하고, 한 기저에 관해 쓴 다른 기저의 행렬의 행렬식이 양수일 때 같다고 하며, 방향이 둘뿐이라고 한다. V, 부분공간 A, 몫 V/A 가운데 둘의 방향이 셋째의 방향을 정한다는 것도 있다(p.29–30). (6)과 (7)은 이것을 전사 선형사상의 핵과 직합으로 적는다. 출처의 'the order of summands matters'에 해당하는 순서의 약속은 이 항목에서 핵을 앞에 두는 것이다. 0차원에는 다양체의 점의 방향으로 부호 + 또는 − 를 준다. 확인 질문 '(7)에서 $U$와 $W$의 순서를 바꾸면 $V$의 방향은 어떻게 되는가?'의 부호는 p.30 에서 두 부분공간의 기저의 순서를 바꿀 때 생기는 부호와 같다."
  - ref: benedetti-differential-topology
    loc: "2.9절, ℝᵐ 의 방향에 관한 항 (p.60); Remark 2.20 (p.61)"
    checked: original
    note: "ℝᵐ 의 두 기저가 바꿈 행렬의 행렬식이 양수일 때 co-oriented 라 하고, 표준기저의 동치류를 standard orientation 이라 한다. 0차원에서는 부호 ±1 을 준다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
[[vector-space|벡터공간]]은 실벡터공간이고 [[dimension|차원]]과 [[basis|기저]]는 그 항목들의 것이다. 기저는 순서 있는 열이다. $m$은 $0$ 이상인 정수이고 $V$는 $m$차원 벡터공간이다. $m \ge 1$이고 $a = (a_1, \dots, a_m)$과 $b = (b_1, \dots, b_m)$이 $V$의 기저이면, 모든 $k$에서 $Ta_k = b_k$인 선형사상 $T : V \to V$가 정확히 하나 있다([[linear-map-determined-by-basis|기저 위의 값으로 정해지는 선형사상]]). 그 [[determinant-and-trace-of-linear-map|행렬식]]을 $\delta(a, b) = \det T$로 쓴다.

**방향.** $m \ge 1$일 때 $V$의 기저 $a$, $b$가 **같은 방향**이라는 것은 정확히 $\delta(a, b) > 0$일 때이다. 아래 (1)에 의해 이것은 동치관계이다. 그 동치류를 $V$의 **방향**(orientation)이라 한다. $V$의 방향 $o$를 하나 정했을 때, $o$의 원소인 기저를 $o$의 **양의 기저**(positive basis), 원소가 아닌 기저를 **음의 기저**라 한다. $o$가 아닌 하나뿐인 방향을 $-o$로 쓴다. $m = 0$이면 수 $1$과 $-1$을 $V$의 방향이라 하고, $-o$는 부호를 바꾼 수이다.

다음이 성립한다.

1. (방향은 둘이다) $m \ge 1$이면 같은 방향이라는 관계는 $V$의 기저 전체의 집합 위의 [[equivalence-relation|동치관계]]이고 동치류는 정확히 두 개이다. $b_k = \sum_{j=1}^{m} d_{j,k}a_j$이고 $D$가 $(j, k)$ 성분이 $d_{j,k}$인 $m \times m$ 행렬이면 $\delta(a, b) = \det D$이다.
2. (기저를 고칠 때) $m \ge 1$이고 $a$가 $V$의 기저라 하자.
   - (i) 두 자리의 벡터를 맞바꾼 기저는 $a$와 같은 방향이 아니다.
   - (ii) $c \ne 0$이고 한 벡터 $a_k$를 $ca_k$로 바꾼 기저가 $a$와 같은 방향인 것은 정확히 $c > 0$일 때이다.
   - (iii) 한 벡터에 나머지 벡터들의 일차결합을 더한 기저는 $a$와 같은 방향이다.
   - (iv) $(-a_1, \dots, -a_m)$이 $a$와 같은 방향인 것은 정확히 $m$이 짝수일 때이다.
   - (v) $(a_2, \dots, a_m, a_1)$이 $a$와 같은 방향인 것은 정확히 $m$이 홀수일 때이다.
3. (표준 방향) $m \ge 1$일 때 $\mathbb{R}^m$의 [[standard-basis|표준기저]]가 드는 방향을 $\mathbb{R}^m$의 **표준 방향**이라 한다. 기저 $a_1, \dots, a_m$이 표준 방향의 양의 기저인 것은 정확히, $k$번째 열이 $a_k$인 행렬의 [[determinant|행렬식]]이 양수일 때이다. $m = 3$이고 $u, v, w$가 정규직교 기저이면, 이것은 $u, v, w$가 [[positively-oriented-orthonormal-basis|ℝ³ 의 양의 방향 정규직교 기저]]라는 것과 같다.
4. (내적으로 판정) $m \ge 1$이고 $V$가 $\mathbb{R}^N$의 [[subspace|부분공간]]이며 $a$, $b$가 $V$의 기저라 하자. $(j, k)$ 성분이 [[standard-inner-product|표준내적]] $\langle a_j, b_k \rangle$인 $m \times m$ 행렬 $C$의 행렬식은 $0$이 아니고, $\det C > 0$인 것은 정확히 $a$와 $b$가 같은 방향일 때이다.
5. (동형사상의 부호) $V$와 $V'$이 $m$차원 벡터공간이고 방향 $o$, $o'$이 정해져 있으며 $T : V \to V'$이 [[isomorphism|동형사상]]이라 하자. $T$의 **부호** $\operatorname{sgn} T$를, $m \ge 1$이면 $T$가 어떤 양의 기저를 양의 기저로 보낼 때 $1$, 그렇지 않을 때 $-1$로, $m = 0$이면 두 수의 곱 $oo'$으로 정한다. $\operatorname{sgn} T = 1$이면 $T$가 **방향을 지킨다**, $\operatorname{sgn} T = -1$이면 **방향을 뒤집는다**고 한다.
   - (i) $m \ge 1$이고 $\operatorname{sgn} T = 1$이면 $T$는 모든 양의 기저를 양의 기저로, 음의 기저를 음의 기저로 보낸다. $\operatorname{sgn} T = -1$이면 모든 양의 기저를 음의 기저로, 음의 기저를 양의 기저로 보낸다.
   - (ii) $S : V' \to V''$이 방향이 정해진 공간으로의 동형사상이면 $\operatorname{sgn}(S \circ T) = \operatorname{sgn} S \cdot \operatorname{sgn} T$이고, $\operatorname{sgn} T^{-1} = \operatorname{sgn} T$이다.
   - (iii) $V = V'$이고 $o = o'$이며 $m \ge 1$이면 $\operatorname{sgn} T$는 $\det T$의 부호이다.
   - (iv) $o$와 $o'$ 가운데 하나만 반대 방향으로 바꾸면 $\operatorname{sgn} T$의 부호가 바뀐다.
6. (핵의 방향) $V'$이 $n$차원 벡터공간이고 $T : V \to V'$이 전사인 선형사상이며 $V$와 $V'$에 방향이 정해져 있다고 하자. $K = \operatorname{Ker} T$는 $m - n$차원이다([[kernel-and-range|핵과 상]]). $K$의 방향을 하나 정한다.
   - (i) $m > n \ge 1$일 때. $(a_1, \dots, a_{m-n})$이 $K$의 기저이고 $u_1, \dots, u_n \in V$이며 $(Tu_1, \dots, Tu_n)$이 $V'$의 양의 기저이면, $(a_1, \dots, a_{m-n}, u_1, \dots, u_n)$은 $V$의 기저이다. 이것이 $V$의 양의 기저인 것이 정확히 $(a_1, \dots, a_{m-n})$이 $K$의 양의 기저인 것과 같게 하는 $K$의 방향이 정확히 하나 있다.
   - (ii) $m > n = 0$이면 $K = V$이다. $V'$의 방향이 $1$이면 $V$의 방향을, $-1$이면 $V$의 반대 방향을 $K$의 방향으로 한다.
   - (iii) $m = n$이면 $K = \{0\}$이고 그 방향은 $\operatorname{sgn} T$이다.

   이것을 $T$가 정하는 **핵의 방향**이라 한다. $V$와 $V'$ 가운데 하나의 방향만 반대로 바꾸면 핵의 방향도 반대로 바뀐다.
7. (직합의 방향) $U$와 $W$가 $V$의 부분공간이고 $V$의 모든 원소가 $u + w$ ($u \in U$, $w \in W$) 꼴로 정확히 한 가지로 써진다고 하자. $U$, $W$의 차원을 $k$, $\ell$이라 하고 $k, \ell \ge 1$이라 하자. $U$, $W$, $V$ 가운데 둘에 방향이 정해져 있으면, 다음을 만족하는 나머지 하나의 방향이 정확히 하나 있다: $U$의 모든 양의 기저 $(a_1, \dots, a_k)$와 $W$의 모든 양의 기저 $(b_1, \dots, b_\ell)$에 대하여 $(a_1, \dots, a_k, b_1, \dots, b_\ell)$은 $V$의 양의 기저이다. 둘 가운데 하나의 방향만 반대로 바꾸면 나머지 하나의 방향도 반대로 바뀐다.
:::

:::english
All vector spaces are real, and a basis is an ordered list. Let $m \ge 0$ be an integer and $V$ an $m$-dimensional vector space. If $m \ge 1$ and $a = (a_1, \dots, a_m)$, $b = (b_1, \dots, b_m)$ are bases of $V$, there is exactly one linear map $T : V \to V$ with $Ta_k = b_k$ for all $k$; write $\delta(a, b) = \det T$.

**Orientation.** For $m \ge 1$, two bases $a$, $b$ of $V$ have the **same orientation** exactly when $\delta(a, b) > 0$. This is an equivalence relation by (1), and an equivalence class is called an **orientation** of $V$. When an orientation $o$ is fixed, a basis in $o$ is a **positive basis** and a basis not in $o$ is a **negative basis**. The only orientation other than $o$ is written $-o$. For $m = 0$ the orientations of $V$ are the numbers $1$ and $-1$, and $-o$ is the number with the opposite sign.

The following hold.

1. (There are two orientations) If $m \ge 1$, having the same orientation is an equivalence relation on the set of bases of $V$, with exactly two classes. If $b_k = \sum_{j=1}^{m} d_{j,k}a_j$ and $D$ is the $m \times m$ matrix with entries $d_{j,k}$, then $\delta(a, b) = \det D$.
2. (Changing a basis) Let $m \ge 1$ and let $a$ be a basis of $V$.
   - (i) Exchanging the vectors in two places gives a basis that does not have the same orientation as $a$.
   - (ii) If $c \ne 0$, replacing one vector $a_k$ by $ca_k$ gives a basis with the same orientation as $a$ exactly when $c > 0$.
   - (iii) Adding to one vector a linear combination of the others gives a basis with the same orientation as $a$.
   - (iv) $(-a_1, \dots, -a_m)$ has the same orientation as $a$ exactly when $m$ is even.
   - (v) $(a_2, \dots, a_m, a_1)$ has the same orientation as $a$ exactly when $m$ is odd.
3. (Standard orientation) For $m \ge 1$ the orientation of $\mathbb{R}^m$ containing the standard basis is the **standard orientation**. A basis $a_1, \dots, a_m$ is positive for it exactly when the matrix whose $k$-th column is $a_k$ has positive determinant. If $m = 3$ and $u, v, w$ is an orthonormal basis, this means that $u, v, w$ is a positively oriented orthonormal basis of $\mathbb{R}^3$.
4. (Test by inner products) Let $m \ge 1$, let $V$ be a subspace of $\mathbb{R}^N$, and let $a$, $b$ be bases of $V$. The $m \times m$ matrix $C$ with entries $\langle a_j, b_k \rangle$ has nonzero determinant, and $\det C > 0$ exactly when $a$ and $b$ have the same orientation.
5. (Sign of an isomorphism) Let $V$ and $V'$ be $m$-dimensional with orientations $o$, $o'$, and let $T : V \to V'$ be an isomorphism. If $m \ge 1$, the **sign** $\operatorname{sgn} T$ is $1$ if $T$ takes some positive basis to a positive basis and $-1$ otherwise; if $m = 0$, it is the product $oo'$. We say that $T$ **preserves orientation** if $\operatorname{sgn} T = 1$ and **reverses orientation** if $\operatorname{sgn} T = -1$.
   - (i) Let $m \ge 1$. If $\operatorname{sgn} T = 1$, then $T$ takes every positive basis to a positive basis and every negative basis to a negative basis. If $\operatorname{sgn} T = -1$, it takes every positive basis to a negative one and every negative basis to a positive one.
   - (ii) If $S : V' \to V''$ is an isomorphism onto an oriented space, then $\operatorname{sgn}(S \circ T) = \operatorname{sgn} S \cdot \operatorname{sgn} T$, and $\operatorname{sgn} T^{-1} = \operatorname{sgn} T$.
   - (iii) If $V = V'$, $o = o'$ and $m \ge 1$, then $\operatorname{sgn} T$ is the sign of $\det T$.
   - (iv) Reversing exactly one of $o$ and $o'$ changes the sign of $\operatorname{sgn} T$.
6. (Orientation of a kernel) Let $V'$ be $n$-dimensional, $T : V \to V'$ a surjective linear map, and let $V$ and $V'$ be oriented. Then $K = \operatorname{Ker} T$ has dimension $m - n$, and we orient it as follows.
   - (i) Let $m > n \ge 1$. If $(a_1, \dots, a_{m-n})$ is a basis of $K$ and $u_1, \dots, u_n \in V$ are such that $(Tu_1, \dots, Tu_n)$ is a positive basis of $V'$, then $(a_1, \dots, a_{m-n}, u_1, \dots, u_n)$ is a basis of $V$. There is exactly one orientation of $K$ for which this basis is positive in $V$ exactly when $(a_1, \dots, a_{m-n})$ is positive in $K$.
   - (ii) If $m > n = 0$, then $K = V$. It gets the orientation of $V$ if $V'$ has orientation $1$, and the opposite one if $V'$ has orientation $-1$.
   - (iii) If $m = n$, then $K = \{0\}$ and its orientation is $\operatorname{sgn} T$.

   This is the **orientation of the kernel** determined by $T$. Reversing exactly one of the orientations of $V$ and $V'$ reverses it.
7. (Orientation of a direct sum) Let $U$ and $W$ be subspaces of $V$ such that every element of $V$ is $u + w$ with $u \in U$, $w \in W$ in exactly one way, and let their dimensions $k$, $\ell$ be at least $1$. If two of $U$, $W$, $V$ are oriented, there is exactly one orientation of the third such that for every positive basis $(a_1, \dots, a_k)$ of $U$ and every positive basis $(b_1, \dots, b_\ell)$ of $W$, the list $(a_1, \dots, a_k, b_1, \dots, b_\ell)$ is a positive basis of $V$. Reversing exactly one of the two given orientations reverses the third.
:::

## 직관

직선에서 방향을 정한다는 것은 두 쪽 가운데 하나를 고르는 일입니다. 평면에서는 두 도는 방향 가운데 하나를, 공간에서는 오른손과 왼손 가운데 하나를 고르는 일입니다. 세 경우에 모두 고를 수 있는 것이 둘입니다. 기저를 써서 말하면 하나의 정의로 묶입니다. 기저 하나를 기준으로 고르고, 그 기준에서 행렬식이 양수인 변환으로 얻는 기저를 모두 같은 편에 둡니다.

행렬식이 양수라는 조건은 "뒤집지 않고 옮긴다"는 뜻입니다. 두 벡터를 맞바꾸거나 한 벡터의 부호를 바꾸면 뒤집힙니다. 한 벡터에 다른 벡터의 배수를 더하는 것은 기저를 비스듬히 미는 일이라 뒤집히지 않습니다.

일반적인 벡터공간에는 표준이라고 부를 방향이 없습니다. 공간 안의 기울어진 평면을 생각해 보면, 어느 쪽에서 내려다보느냐에 따라 시계 방향과 반시계 방향이 바뀝니다. 어느 쪽에서 볼지 정하는 것이 그 평면의 방향을 정하는 일입니다. (7)이 이 말을 식으로 적은 것입니다.

$0$차원 공간의 기저는 길이가 $0$인 열 하나뿐이라 동치류로는 방향이 하나밖에 나오지 않습니다. 그래서 부호를 방향으로 약속합니다. 이렇게 하면 (6)의 (iii)에서 보듯 "핵의 방향"이 동형사상의 부호와 같은 것이 됩니다. 역상의 점을 부호를 붙여 셀 때 쓰는 약속입니다.

"방향"이라는 낱말은 다른 자리에서도 씁니다. $\mathbb{R}^3$의 정규직교 기저의 양의 방향은 (3)의 특별한 경우입니다. 단체의 [[ordered-simplex-symbol|방향 기호]]는 꼭짓점을 늘어놓는 순서에 치환의 부호를 붙이는 것이라 같은 생각이지만, 벡터공간이 아니라 꼭짓점의 열에 붙습니다. 방향 미분계수의 방향은 벡터 하나를 가리키는 말이고, 그래프의 방향은 변마다 시작점을 고르는 것이라 여기의 뜻과 다릅니다.

## 증명

:::idea
$\delta(a, c) = \delta(a, b)\,\delta(b, c)$라는 식 하나에서 동치관계와 두 개라는 것이 나온다. 핵과 직합의 방향은 기저를 이어 붙인 것으로 정하고, 다른 기저를 골라도 바꿈 행렬이 블록 위삼각이라 행렬식의 부호가 갈라지는 것으로 확인한다.
:::

:::hint
(4)에서 $a_j$를 열로 하는 행렬을 $A$, $b_k$를 열로 하는 행렬을 $A'$이라 하면 $A' = AD$이다. $A^TA'$은 무엇인가?
:::

:::proof
**(1).** $b_k = \sum_j d_{j,k}a_j$이고 $Ta_k = b_k$이면, 기저 $a$에 관한 $T$의 행렬의 $k$번째 열은 $b_k$의 좌표이므로([[matrix-in-bases|기저에 관한 선형사상의 행렬]]의 (2)) 그 행렬은 $D$이고 $\delta(a, b) = \det D$이다.

$a$, $b$, $c$가 $V$의 기저라 하자. $a$를 $b$로, $b$를 $c$로 보내는 두 선형사상의 합성은 $a$를 $c$로 보내므로, 선형사상의 행렬식과 대각합의 (3)에 의해
$$
\delta(a, c) = \delta(a, b)\,\delta(b, c)
$$
이고 $\delta(a, a) = 1$이다. 따라서 $\delta(b, a) = \delta(a, b)^{-1}$이고 $\delta$의 값은 $0$이 아니다. 두 양수의 곱과 양수의 역수는 양수이므로 같은 방향이라는 관계는 동치관계이다.

$V$에는 기저 $a$가 있다. $a_1$을 $-a_1$로 바꾼 기저를 $a'$이라 하면 대응하는 행렬 $D$는 대각성분이 $-1, 1, \dots, 1$인 대각행렬이므로 $\delta(a, a') = -1$이고, $a$와 $a'$은 서로 다른 동치류에 든다. $b$가 $a$와 같은 방향이 아닌 기저이면 $\delta(a', b) = \delta(a', a)\,\delta(a, b)$는 두 음수의 곱이라 양수이므로 $b$는 $a'$과 같은 방향이다. 따라서 동치류는 정확히 두 개이다.

**(2).** 새 열을 $a$로 쓴 행렬을 $D$라 하자. $D$는 단위행렬 $I_m$의 열을 같은 방법으로 고친 것이므로 [[determinant-of-transpose|전치행렬의 행렬식]]의 (6), (5)의 (b), (7)에 의해 $\det D$는 (i)에서 $-1$, (ii)에서 $c$, (iii)에서 $1$이다. (iv)는 (ii)를 $c = -1$로 $m$번 쓴 것이고 $\det D = (-1)^m$이다. (v)의 열은 $a$에서 $a_1$을 그 오른쪽 벡터와 차례로 $m - 1$번 맞바꾼 것이므로 $\det D = (-1)^{m-1}$이다. 어느 경우에나 $\det D \ne 0$이므로 $D$의 열은 $\mathbb{R}^m$의 기저이고([[determinant-and-invertibility|행렬식과 가역성]]의 (3)), 좌표를 벡터로 보내는 동형사상이 이것을 새 열로 보내므로 새 열은 $V$의 기저이다([[isomorphism-and-bases|동형사상과 기저]]의 (3), (5)).

**(3).** $\mathbb{R}^m$의 표준기저 $e$와 기저 $a$에 대하여 (1)의 $D$는 $k$번째 열이 $a_k$인 행렬이다. $m = 3$일 때의 말은 ℝ³ 의 양의 방향 정규직교 기저의 (1)이다.

**(4).** $k$번째 열이 $a_k$, $b_k$인 $N \times m$ 행렬을 각각 $A$, $A'$이라 하자. (1)의 $D$에 대하여 $A' = AD$이고, $C = A^TA' = A^TA\,D$이다. $A$의 열은 일차독립이므로 [[positive-definite-matrix|양의 정부호 행렬]]의 (9)와 (6)의 (i)에 의해 $\det(A^TA) > 0$이다. [[determinant-of-product|곱의 행렬식]]의 (1)에 의해
$$
\det C = \det(A^TA)\,\delta(a, b)
$$
이므로 $\det C$는 $0$이 아니고 그 부호는 $\delta(a, b)$의 부호이다.

**(5).** $m \ge 1$이라 하자. $a$, $b$가 $V$의 기저이고 $b_k = \sum_j d_{j,k}a_j$이면 $Tb_k = \sum_j d_{j,k}Ta_j$이고, $Ta = (Ta_1, \dots, Ta_m)$과 $Tb$는 $V'$의 기저이다([[isomorphism-and-bases|동형사상과 기저]]의 (3)). (1)에 의해 $\delta(Ta, Tb) = \delta(a, b)$이다. 따라서 $a$와 $b$가 같은 방향인 것은 정확히 $Ta$와 $Tb$가 같은 방향일 때이고, 여기서 (i)이 나온다. (ii)는 양의 기저 하나를 따라가면 되고, $\operatorname{sgn} T \cdot \operatorname{sgn} T^{-1} = 1$에서 둘째 식이 나온다. (iii)은 $\det T = \delta(a, Ta)$라는 것이고, (iv)는 (i)에서 나온다. $m = 0$이면 부호는 $1$이나 $-1$인 수의 곱이므로 (ii)와 (iv)는 계산이다.

**(6).** $\dim K = m - n$은 [[rank-nullity-theorem|차원 정리]]이다. (ii)와 (iii)은 약속이므로 (i)만 보인다. $k = m - n$으로 쓴다.

$(a_1, \dots, a_k)$가 $K$의 기저이고 $(Tu_1, \dots, Tu_n)$이 $V'$의 기저라 하자. $\sum_i \alpha_ia_i + \sum_j \beta_ju_j = 0$이면 $T$를 적용해 $\sum_j \beta_jTu_j = 0$이므로 $\beta_j$가 모두 $0$이고, 이어서 $\alpha_i$가 모두 $0$이다. 길이가 $k + n = m$인 일차독립인 열이므로 $(a, u) = (a_1, \dots, a_k, u_1, \dots, u_n)$은 $V$의 기저이다.

$a'$이 $K$의 기저이고 $(Tu'_1, \dots, Tu'_n)$도 $V'$의 기저라 하자. $a'$을 $a$로 쓴 행렬을 $D_1$, $(Tu'_j)$를 $(Tu_j)$로 쓴 행렬을 $D_2 = (d_{i,j})$라 하면 $u'_j - \sum_i d_{i,j}u_i$는 $K$의 원소이므로, $(a', u')$을 $(a, u)$로 쓴 행렬은
$$
\begin{pmatrix} D_1 & X \\ O & D_2 \end{pmatrix}
$$
꼴이다. [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 (2)에 의해
$$
\delta\bigl((a, u), (a', u')\bigr) = \det D_1 \cdot \det D_2
$$
이다. $(Tu_j)$와 $(Tu'_j)$가 모두 양의 기저이면 $\det D_2 > 0$이다. 그러므로 $(a, u)$와 $(a', u')$이 같은 방향인 것은 정확히 $a$와 $a'$이 같은 방향일 때이다. $V'$의 양의 기저와 그 원소마다 $T$로 그것에 옮겨지는 $u_j$를 유한 개 잡고 $(a, u)$가 $V$의 양의 기저인 $a$ 전체를 보면, 이것은 $K$의 방향 하나이고 고른 $u_j$에 따르지 않는다. 조건을 만족하는 방향이 이것뿐인 것은 조건이 양의 기저가 무엇인지를 정하기 때문이다.

$V$의 방향을 바꾸면 양의 기저인 $(a, u)$가 음의 기저가 되므로 $K$의 방향이 바뀐다. $V'$의 방향을 바꾸면 $u_1$을 $-u_1$로 바꾸어야 하므로 (2)의 (ii)에 의해 역시 바뀐다. $n = 0$이거나 $m = n$일 때는 (ii), (iii)과 (5)의 (iv)이다.

**(7).** $v = u + w$를 $w$로 보내는 함수 $T : V \to W$는 $U$를 핵으로 갖는 전사인 선형사상이다. $b_j \in W$이면 $Tb_j = b_j$이므로, (6)의 (i)을 $u_j = b_j$로 쓰면 다음을 얻는다. $V$와 $W$에 방향이 있으면 $U$의 핵의 방향이 조건을 만족하는 하나뿐인 방향이다. $U$와 $W$에 방향이 있으면, $V$의 두 방향 가운데 핵의 방향이 $U$의 방향과 같은 것이 정확히 하나 있다. $U$와 $V$에 방향이 있으면 $W$의 두 방향 가운데 그런 것이 정확히 하나 있다. 방향을 바꿀 때의 말도 (6)에서 나온다.
:::

## 예시와 반례

:::example[평면의 기저]
$\mathbb{R}^2$에서 $(e_1, e_2)$는 표준 방향의 양의 기저이고 $(e_2, e_1)$은 음의 기저입니다. $(e_2, -e_1)$은 행렬식이 $0 \cdot 0 - 1 \cdot (-1) = 1$이므로 양의 기저입니다. 두 벡터를 $90$도 돌린 것이기 때문입니다.

$-1$을 곱하는 사상은 $\mathbb{R}^2$에서는 행렬식이 $1$이라 방향을 지키고, $\mathbb{R}^3$에서는 행렬식이 $-1$이라 방향을 뒤집습니다. (2)의 (iv)와 맞습니다.
:::

:::example[공간 안의 평면에서 내적으로 비교하기]
$V = \{x \in \mathbb{R}^3 : x_1 + x_2 + x_3 = 0\}$의 두 기저를 봅시다.
$$
\begin{aligned}
&a = \bigl((1, -1, 0),\ (0, 1, -1)\bigr), \\
&b = \bigl((0, 1, -1),\ (1, 0, -1)\bigr)
\end{aligned}
$$
(4)의 행렬은
$$
C = \begin{pmatrix} -1 & 1 \\ 2 & 1 \end{pmatrix}
$$
이고 $\det C = -3 < 0$이므로 두 기저는 같은 방향이 아닙니다. 직접 쓰면 $b_1 = a_2$, $b_2 = a_1 + a_2$이고 $\delta(a, b) = -1$입니다. $\det(A^TA) = 3$이므로 두 값은 (4)의 증명의 식과 맞습니다.

수직인 벡터 $n = (1, 1, 1)$이 만드는 직선에 $n$이 양의 기저가 되는 방향을 주고 $\mathbb{R}^3$에 표준 방향을 주면, (7)에 의해 $V$의 방향이 하나 정해집니다. $\det[n \; a_1 \; a_2] = 3 > 0$이므로 $a$가 그 양의 기저입니다.
:::

:::counterexample[기저를 집합으로만 보면 방향이 정해지지 않는다]
$\{e_1, e_2\}$라는 집합은 $\mathbb{R}^2$의 방향을 정하지 못합니다. 이 두 벡터를 늘어놓는 두 순서가 서로 다른 방향에 듭니다. 기저를 순서 있는 열로 보아야 방향을 말할 수 있습니다.
:::

:::counterexample[방향이 없는 공간 사이의 동형사상]
$V$와 $V'$이 서로 다른 공간이고 방향이 정해져 있지 않으면 동형사상 $T : V \to V'$의 부호를 말할 수 없습니다. 위의 평면 $V$에서 $\mathbb{R}^2$로의 동형사상은 $\mathbb{R}^2$에 표준 방향을 주어도, $V$의 방향을 $a$로 정하느냐 $b$로 정하느냐에 따라 부호가 바뀝니다. $V = V'$이고 양쪽에 같은 방향을 쓰면, (5)의 (iii)에 의해 부호는 어느 방향을 쓰든 같습니다.
:::

## 확인 질문

:::check[$m = 1$이면 두 기저 $v$와 $w$가 같은 방향인 것은 언제인가?]
$w = cv$인 실수 $c \ne 0$이 있고 $\delta(v, w) = c$입니다. $c > 0$일 때, 곧 $w$가 $v$와 같은 쪽을 가리킬 때 같은 방향입니다.
:::

:::check[(7)에서 $U$와 $W$의 순서를 바꾸면 $V$의 방향은 어떻게 되는가?]
$(b_1, \dots, b_\ell, a_1, \dots, a_k)$는 $(a_1, \dots, a_k, b_1, \dots, b_\ell)$에서 이웃한 두 벡터를 $k\ell$번 맞바꾼 것입니다. 따라서 $k\ell$이 짝수이면 방향이 같고, 홀수이면 반대입니다. $k = \ell = 1$이면 반대입니다.
:::

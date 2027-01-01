---
title: 시간꼴·빛꼴·공간꼴 부분공간
title_en: Timelike, Lightlike and Spacelike Subspaces
aliases: [시간꼴 부분공간, 빛꼴 부분공간, 공간꼴 부분공간, 빛꼴 초평면, 민코프스키 형식의 직교 여공간, timelike subspace, lightlike subspace, spacelike subspace, null hyperplane]
kind: theorem
field: relativity
msc: ["83A05", "15A63"]
level: undergrad
summary: 민코프스키 공간의 부분공간을 그 안에 시간꼴 벡터나 빛꼴 벡터가 있는지에 따라 세 종류로 나눈다. η에 대한 직교 여공간을 취하면 시간꼴과 공간꼴은 서로 바뀌고 빛꼴은 빛꼴로 남는다. 빛꼴 부분공간은 자기 직교 여공간과 직선 하나를 함께 가지며, 빛꼴 초평면은 빛꼴 방향 하나로 정해진다.
requires: [minkowski-form, causal-vectors, reversed-cauchy-schwarz-inequality, subspace, dimension-of-subspace, independent-and-spanning-bounds, extension-to-a-basis, orthogonal-complement, isomorphism-and-bases]
proof: full
sources:
  - ref: giulini-rich-structure-minkowski
    loc: "2.2절, 부분공간의 종류와 식 (4), v^⊥ 에 관한 문장, p.6–7; 3.1절 Simultaneity, Lemma 9 의 증명, p.24–25"
    checked: original
    note: "출처는 부분공간을 g 의 제한이 부정부호인지, 음의 준정부호이지만 음의 정부호가 아닌지, 음의 정부호인지로 나눈다. 글자 그대로 읽으면 시간꼴 벡터가 생성하는 직선에서는 제한이 양의 정부호이므로 어느 것도 아니게 된다. 이 항목은 들어 있는 벡터의 종류로 나누므로 이런 직선도 시간꼴 부분공간이다. 출처는 v 가 빛꼴이면 v ∈ v^⊥ 이고 v^⊥ 이 v 를 포함하는 하나뿐인 빛꼴 초평면이며, v 가 시간꼴이면 v^⊥ 은 공간꼴, 공간꼴이면 시간꼴이라고 증명 없이 적는다. 이것이 (4)이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 행렬식이 1인 까닭의 근거와 경계에서 거짓이던 설명 문장 여섯을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 민코프스키 형식 $\eta$와 $q$, 행렬 $J$는 [[minkowski-form|민코프스키 공간]]의 것이다. 벡터의 종류와 평행은 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]]의 것이다. 차원은 [[dimension-of-subspace|부분공간의 차원]]의 뜻이고 $\dim \mathbb{R}^{1+n} = n + 1$이다. $W$는 $\mathbb{R}^{1+n}$의 [[subspace|부분공간]]이다.

**부분공간의 종류.**

- $W$가 **시간꼴**인 것은 정확히 $W$에 시간꼴 벡터가 있을 때이다.
- $W$가 **빛꼴**인 것은 정확히 $W$에 시간꼴 벡터가 없고 빛꼴 벡터가 있을 때이다.
- $W$가 **공간꼴**인 것은 정확히 $W$의 영이 아닌 벡터가 모두 공간꼴일 때이다.

$W$는 이 셋 가운데 정확히 하나이다. $\{0\}$은 공간꼴이다.

**$\eta$에 대한 직교 여공간.**
$$
\begin{aligned}
W^{\perp} = \{&y \in \mathbb{R}^{1+n} : \\
&\text{모든 } w \in W \text{에서 } \eta(w, y) = 0\}
\end{aligned}
$$
으로 둔다. $x \in \mathbb{R}^{1+n}$이면 $x^{\perp} = \{y : \eta(x, y) = 0\}$으로 쓴다. 이것은 $x$의 실수배 전체 $\mathbb{R}x$의 $(\mathbb{R}x)^{\perp}$과 같다. 이 강의에서 $\mathbb{R}^{1+n}$의 부분공간이나 벡터에 붙인 $\perp$은 표준내적이 아니라 늘 $\eta$에 대한 것이다.

1. (차원) $W^{\perp}$은 부분공간이고 $\dim W + \dim W^{\perp} = n + 1$이며 $(W^{\perp})^{\perp} = W$이다. $U$가 부분공간이고 $U \subseteq W$이면 $W^{\perp} \subseteq U^{\perp}$이다.
2. (종류의 바뀜) $W$가 시간꼴인 것은 정확히 $W^{\perp}$이 공간꼴일 때이다. $W$가 공간꼴인 것은 정확히 $W^{\perp}$이 시간꼴일 때이다. $W$가 빛꼴인 것은 정확히 $W^{\perp}$이 빛꼴일 때이다.
3. (분해와 공통 원소)
   - (i) $W$가 시간꼴이거나 공간꼴이면 $W \cap W^{\perp} = \{0\}$이고, 모든 $x \in \mathbb{R}^{1+n}$은 $w \in W$와 $z \in W^{\perp}$의 합 $x = w + z$로 꼭 한 가지로 쓰인다.
   - (ii) $W$가 빛꼴이면 $W \cap W^{\perp} = \mathbb{R}k$인 빛꼴 벡터 $k$가 있다. $W$의 빛꼴 벡터는 $k$의 $0$이 아닌 실수배뿐이고, $W$의 나머지 영이 아닌 벡터는 모두 공간꼴이다.
4. (벡터 하나의 직교 여공간) $x \ne 0$이면 $\dim x^{\perp} = n$이다. $x$가 시간꼴이면 $x^{\perp}$은 공간꼴, 공간꼴이면 시간꼴, 빛꼴이면 빛꼴이다. $k$가 빛꼴이면 $k \in k^{\perp}$이고, $k^{\perp}$의 벡터 가운데 $k$의 실수배가 아닌 것은 모두 공간꼴이다. 거꾸로 차원이 $n$인 빛꼴 부분공간은 모두 어떤 빛꼴 벡터 $k$의 $k^{\perp}$이고, 이런 $k$는 $0$이 아닌 실수배를 빼고 하나뿐이다.
5. (평면의 빛꼴 방향) $\dim W = 2$라 하자.
   - (i) $W$가 시간꼴이면 $W$는 평행하지 않은 두 빛꼴 벡터 $k$, $l$이 생성하고, $W$의 빛꼴 벡터는 $k$나 $l$의 $0$이 아닌 실수배뿐이다.
   - (ii) $W$가 빛꼴이면 $W$의 빛꼴 벡터는 한 벡터의 $0$이 아닌 실수배뿐이다.
   - (iii) $W$가 공간꼴이면 $W$에는 빛꼴 벡터가 없다.
6. (평행하지 않은 두 빛꼴 벡터) $k$, $l$이 평행하지 않은 빛꼴 벡터이면 $\eta(k, l) \ne 0$이고, $k$, $l$이 생성하는 평면은 시간꼴이다. $k^{\perp} \cap l^{\perp}$은 차원이 $n - 1$인 공간꼴 부분공간이고, 모든 $x \in \mathbb{R}^{1+n}$은 $k^{\perp}$의 원소와 $l^{\perp}$의 원소의 합이다.
7. ($n \ge 2$) $n \ge 2$이고 $x \ne 0$이라 하자. $x$가 시간꼴인 것은 정확히 $x$와 직교하는 빛꼴 벡터가 없을 때이다.
:::

:::english
Let $n$ be a natural number. The Minkowski form $\eta$ on $\mathbb{R}^{1+n}$, $q$ and the matrix $J$ are those of Minkowski space; types of vectors and parallelism are as defined for its vectors. We have $\dim \mathbb{R}^{1+n} = n + 1$. Let $W$ be a subspace of $\mathbb{R}^{1+n}$.

**Types of subspaces.**

- $W$ is **timelike** if and only if $W$ contains a timelike vector.
- $W$ is **lightlike** if and only if $W$ contains no timelike vector but contains a lightlike vector.
- $W$ is **spacelike** if and only if all nonzero vectors of $W$ are spacelike.

$W$ is exactly one of these three. The subspace $\{0\}$ is spacelike.

**Orthogonal complement with respect to $\eta$.** Put
$$
\begin{aligned}
W^{\perp} = \{&y \in \mathbb{R}^{1+n} : \\
&\eta(w, y) = 0 \text{ for all } w \in W\}.
\end{aligned}
$$
For $x \in \mathbb{R}^{1+n}$ write $x^{\perp} = \{y : \eta(x, y) = 0\}$, which equals $(\mathbb{R}x)^{\perp}$, where $\mathbb{R}x$ is the set of all real multiples of $x$. In this course the sign $\perp$ attached to a subspace or a vector of $\mathbb{R}^{1+n}$ always refers to $\eta$, not to the standard inner product.

1. (Dimension) $W^{\perp}$ is a subspace, $\dim W + \dim W^{\perp} = n + 1$ and $(W^{\perp})^{\perp} = W$. If $U$ is a subspace with $U \subseteq W$, then $W^{\perp} \subseteq U^{\perp}$.
2. (Exchange of types) $W$ is timelike if and only if $W^{\perp}$ is spacelike. $W$ is spacelike if and only if $W^{\perp}$ is timelike. $W$ is lightlike if and only if $W^{\perp}$ is lightlike.
3. (Decomposition and common elements)
   - (i) If $W$ is timelike or spacelike, then $W \cap W^{\perp} = \{0\}$, and every $x \in \mathbb{R}^{1+n}$ can be written in exactly one way as a sum $x = w + z$ with $w \in W$ and $z \in W^{\perp}$.
   - (ii) If $W$ is lightlike, then $W \cap W^{\perp} = \mathbb{R}k$ for some lightlike vector $k$. The lightlike vectors of $W$ are exactly the nonzero multiples of $k$, and all other nonzero vectors of $W$ are spacelike.
4. (Orthogonal complement of one vector) If $x \ne 0$, then $\dim x^{\perp} = n$. If $x$ is timelike, spacelike or lightlike, then $x^{\perp}$ is spacelike, timelike or lightlike, respectively. If $k$ is lightlike, then $k \in k^{\perp}$, and every vector of $k^{\perp}$ that is not a multiple of $k$ is spacelike. Conversely, every lightlike subspace of dimension $n$ is $k^{\perp}$ for some lightlike vector $k$, and $k$ is unique up to nonzero multiples.
5. (Lightlike directions in a plane) Let $\dim W = 2$.
   - (i) If $W$ is timelike, then $W$ is spanned by two lightlike vectors $k$, $l$ that are not parallel, and the lightlike vectors of $W$ are exactly the nonzero multiples of $k$ or of $l$.
   - (ii) If $W$ is lightlike, then the lightlike vectors of $W$ are exactly the nonzero multiples of one vector.
   - (iii) If $W$ is spacelike, then $W$ contains no lightlike vector.
6. (Two lightlike vectors that are not parallel) If $k$ and $l$ are lightlike vectors that are not parallel, then $\eta(k, l) \ne 0$ and the plane spanned by $k$ and $l$ is timelike. The intersection $k^{\perp} \cap l^{\perp}$ is a spacelike subspace of dimension $n - 1$, and every $x \in \mathbb{R}^{1+n}$ is the sum of an element of $k^{\perp}$ and an element of $l^{\perp}$.
7. ($n \ge 2$) Let $n \ge 2$ and $x \ne 0$. Then $x$ is timelike if and only if there is no lightlike vector orthogonal to $x$.
:::

## 직관

원점을 지나는 평면으로 빛의 원뿔을 잘라 봅시다. $n = 2$이면 세 가지가 있습니다. 평면이 원뿔의 안쪽을 지나가면 원뿔의 겉면과 두 직선에서 만납니다. 평면이 원뿔 바깥에만 있으면 원점에서만 만납니다. 그 사이에 평면이 원뿔에 꼭 닿는 경우가 있고, 이때는 한 직선을 따라 닿습니다. 차례로 시간꼴, 공간꼴, 빛꼴 평면입니다.

직교 여공간을 취하면 시간꼴과 공간꼴이 바뀝니다. 시간 축의 직교 여공간이 공간 전체 $\{x : x_0 = 0\}$인 것이 가장 쉬운 예입니다. 시간 축을 기울이면 직교 여공간도 따라 기울어지는데, $n = 1$일 때 그림으로 보면 둘은 빛의 직선을 사이에 두고 서로 다가갑니다. 시간 축이 빛의 직선에 가까워질수록 직교 여공간도 같은 직선에 가까워지고, 빛꼴 벡터에 이르면 $k^{\perp}$이 $k$ 자신을 품게 됩니다.

내적공간에서는 부분공간과 그 직교 여공간이 늘 영벡터에서만 만나므로 전체가 둘의 합으로 나뉩니다. 여기서는 빛꼴 부분공간에서만 이것이 깨집니다. 깨지는 정도도 꼭 직선 하나만큼입니다.

## 증명

:::idea
$\eta(w, y) = \langle w, Jy \rangle$이므로 차원에 관한 (1)은 표준내적의 직교 여공간에서 온다. 종류에 관한 것은 모두 역 코시–슈바르츠 부등식의 두 결과, "시간꼴 벡터와 직교하면 공간꼴이다"와 "직교하는 두 빛꼴 벡터는 평행하다"에서 나온다.
:::

:::hint
$W$가 공간꼴일 때 $W^{\perp}$에서 시간꼴 벡터를 찾으려면 $e_0$을 $W$의 원소와 $W^{\perp}$의 원소의 합으로 나누어 보세요.
:::

:::hint
$W$에 시간꼴 벡터가 없고 빛꼴 벡터 $k$가 있다고 합시다. $w \in W$일 때 모든 실수 $t$에서 $q(tk + w) \ge 0$입니다. 왼쪽은 $t$의 일차식입니다.
:::

:::proof
"벡터의 ($k$)"는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]], "역의 ($k$)"는 [[reversed-cauchy-schwarz-inequality|역 코시–슈바르츠 부등식]], "여공간의 ($k$)"는 [[orthogonal-complement|직교 여공간]]의 번호이다. $W$가 세 종류 가운데 정확히 하나라는 것은 벡터의 (1)에서 나온다.

**(1)의 증명.** 표준내적에 대한 $W$의 직교 여공간을 $W'$이라 하자. [[minkowski-form|민코프스키 공간]]의 (1)에 의해 $\eta(w, y) = \langle w, Jy \rangle$이므로 $y \in W^{\perp}$인 것은 정확히 $Jy \in W'$일 때이다. $J^2 = I_{n+1}$이므로 $W^{\perp} = \{Jz : z \in W'\}$이다. $\eta$가 쌍선형이므로 $W^{\perp}$은 부분공간이다. $z \in W'$을 $Jz$로 보내는 사상 $W' \to W^{\perp}$은 선형이고 전단사이므로, [[isomorphism-and-bases|동형사상과 기저]]의 (3)에 의해 $W'$의 기저를 $W^{\perp}$의 기저로 옮긴다. 따라서 $\dim W^{\perp} = \dim W'$이고, 여공간의 (4)에 의해 $\dim W + \dim W^{\perp} = n + 1$이다. $\eta$가 대칭이므로 $W \subseteq (W^{\perp})^{\perp}$이고, 방금 본 것에 의해 두 부분공간의 차원이 같으므로 [[dimension-of-subspace|부분공간의 차원]]의 (5)에 의해 둘은 같다. 마지막 문장은 정의에서 바로 나온다.

**(가) 공통 원소가 $0$뿐이면 분해된다.** $W \cap W^{\perp} = \{0\}$이라 하자. $W$의 기저와 $W^{\perp}$의 기저를 [[extension-to-a-basis|이어 붙인 열]]의 일차결합이 $0$이면, $W$의 부분은 $W^{\perp}$의 원소이기도 하므로 $0$이고 $W^{\perp}$의 부분도 $0$이다. 따라서 이 열은 일차독립이고 (1)에 의해 그 길이가 $n + 1$이므로 [[independent-and-spanning-bounds|일차독립인 열의 길이]]의 (3)에 의해 $\mathbb{R}^{1+n}$의 기저이다. 그러므로 모든 $x$는 $w \in W$와 $z \in W^{\perp}$의 합이다. $w + z = w' + z'$이면 $w - w' = z' - z$는 공통 원소이므로 $0$이다. 따라서 이렇게 쓰는 방법은 하나이다.

**(나) $W$가 시간꼴이면 $W^{\perp}$은 공간꼴이고 $W \cap W^{\perp} = \{0\}$이다.** $x \in W$가 시간꼴이라 하자. $y \in W^{\perp}$이고 $y \ne 0$이면 $\eta(x, y) = 0$이므로 역의 (2)에 의해 $y$는 공간꼴이다. $y \in W \cap W^{\perp}$이면 $q(y) = \eta(y, y) = 0$이므로 $y$는 공간꼴이 아니고, 따라서 $y = 0$이다.

**(다) $W$가 공간꼴이면 $W^{\perp}$은 시간꼴이고 $W \cap W^{\perp} = \{0\}$이다.** $y \in W \cap W^{\perp}$이면 $q(y) = 0$이고 $W$가 공간꼴이므로 $y = 0$이다. (가)에 의해 $e_0 = w + z$인 $w \in W$, $z \in W^{\perp}$가 있고, $\eta(w, z) = 0$이므로 $-1 = q(e_0) = q(w) + q(z)$이다. $q(w) \ge 0$이므로 $q(z) \le -1 < 0$이고 $z$는 시간꼴이다.

**(라) $W$가 빛꼴이면 $W^{\perp}$도 빛꼴이다.** $W^{\perp}$이 시간꼴이면 (나)와 (1)에 의해 $W = (W^{\perp})^{\perp}$은 공간꼴이고, $W^{\perp}$이 공간꼴이면 (다)와 (1)에 의해 $W$는 시간꼴이다. 둘 다 가정에 어긋난다.

**(2)의 증명.** (나), (다), (라)는 $W$의 종류가 시간꼴, 공간꼴, 빛꼴일 때 $W^{\perp}$의 종류가 각각 공간꼴, 시간꼴, 빛꼴이라는 것이다. 세 종류는 서로 겹치지 않고 $W$는 그 가운데 하나이므로 거꾸로도 성립한다.

**(3)의 증명.** (i)은 (가), (나), (다)이다. (ii) $W$가 빛꼴이고 $k \in W$가 빛꼴 벡터라 하자. $w \in W$이면 $W$에 시간꼴 벡터가 없으므로 모든 실수 $t$에서
$$
\begin{aligned}
0 &\le q(tk + w) \\
&= 2t\,\eta(k, w) + q(w)
\end{aligned}
$$
이다. $\eta(k, w) \ne 0$이면 $t = -(q(w) + 1)/(2\eta(k, w))$에서 오른쪽이 $-1$이 되므로 어긋난다. 따라서 $\eta(k, w) = 0$이고, $w$는 임의이므로 $k \in W^{\perp}$이다. 곧 $\mathbb{R}k \subseteq W \cap W^{\perp}$이다. $y \in W \cap W^{\perp}$이고 $y \ne 0$이면 $q(y) = 0$이므로 $y$는 빛꼴이고 $\eta(k, y) = 0$이다. 역의 (6)에 의해 $y$는 $k$와 평행하고, 둘 다 영벡터가 아니므로 $y$는 $k$의 실수배이다. 따라서 $W \cap W^{\perp} = \mathbb{R}k$이다. $W$의 임의의 빛꼴 벡터 $y$도 $k$ 대신 넣어 본 앞의 논증에 의해 $W \cap W^{\perp}$에 들므로 $k$의 $0$이 아닌 실수배이다. $W$에는 시간꼴 벡터가 없으므로 나머지 영이 아닌 벡터는 공간꼴이다.

**(4)의 증명.** $x \ne 0$이면 $\dim \mathbb{R}x = 1$이므로 (1)에 의해 $\dim x^{\perp} = n$이다. 벡터의 (3)에 의해 $\mathbb{R}x$의 종류는 $x$의 종류와 같으므로 (2)에 의해 $x^{\perp}$의 종류가 정해진다. $k$가 빛꼴이면 $\eta(k, k) = 0$이므로 $k \in k^{\perp}$이고, $k^{\perp}$은 빛꼴 부분공간이므로 (3)의 (ii)에 의해 $k$의 실수배가 아닌 것은 모두 공간꼴이다. $W$가 차원이 $n$인 빛꼴 부분공간이면 (1)과 (2)에 의해 $W^{\perp}$은 차원이 $1$인 빛꼴 부분공간이므로 $W^{\perp} = \mathbb{R}k$인 빛꼴 벡터 $k$가 있고 $W = (\mathbb{R}k)^{\perp} = k^{\perp}$이다. $W = l^{\perp}$인 빛꼴 벡터 $l$이 또 있으면 $\mathbb{R}l = W^{\perp} = \mathbb{R}k$이다.

**(5)의 증명.** (i) $W$의 시간꼴 벡터를 실수배하여 $q(f) = -1$인 $f \in W$를 얻는다. $\dim W = 2$이므로 $f$의 실수배가 아닌 $g_0 \in W$가 있다. $g_1 = g_0 + \eta(g_0, f) f$는 $\eta(g_1, f) = \eta(g_0, f) - \eta(g_0, f) = 0$이고 $g_1 \ne 0$이므로 역의 (2)에 의해 공간꼴이다. 이것을 실수배하여 $q(g) = 1$, $\eta(f, g) = 0$인 $g \in W$를 얻는다. $f$, $g$는 평행하지 않으므로 $W$의 기저이고, 실수 $a$, $b$에 대하여 $q(af + bg) = -a^2 + b^2$이다. 이것이 $0$인 것은 정확히 $b = a$이거나 $b = -a$일 때이므로 $W$의 빛꼴 벡터는 $k = f + g$나 $l = f - g$의 $0$이 아닌 실수배뿐이다. $k$, $l$은 평행하지 않으므로 $W$를 생성한다. (ii)는 (3)의 (ii)이고, (iii)은 정의이다.

**(6)의 증명.** 역의 (6)에 의해 $\eta(k, l) \ne 0$이다. $k$, $l$이 생성하는 평면 $W$에는 평행하지 않은 두 빛꼴 벡터가 있으므로 (5)에 의해 빛꼴도 공간꼴도 아니다. 따라서 시간꼴이다. $y$가 $k$, $l$과 모두 직교하는 것은 정확히 $W$의 모든 원소와 직교할 때이므로 $k^{\perp} \cap l^{\perp} = W^{\perp}$이고, (1)과 (2)에 의해 이것은 차원이 $n - 1$인 공간꼴 부분공간이다. $x \in \mathbb{R}^{1+n}$이면 (3)의 (i)에 의해 $x = ak + bl + z$인 실수 $a$, $b$와 $z \in W^{\perp}$가 있다. $ak + z \in k^{\perp}$이고 $bl \in l^{\perp}$이다.

**(7)의 증명.** $x$가 시간꼴이면 역의 (2)에 의해 $x$와 직교하는 빛꼴 벡터는 없다. $x$가 빛꼴이면 $x$ 자신이 $x$와 직교한다. $x$가 공간꼴이면 (4)에 의해 $x^{\perp}$은 차원이 $n \ge 2$인 시간꼴 부분공간이다. $x^{\perp}$의 시간꼴 벡터 하나와 그 실수배가 아닌 $x^{\perp}$의 원소 하나가 생성하는 평면은 시간꼴이고, (5)의 (i)에 의해 빛꼴 벡터를 포함한다.
:::

## 예시와 반례

:::example[공간의 차원이 2일 때 세 종류의 평면]
$n = 2$에서 평면을 그것과 직교하는 벡터로 나타내 봅시다. $e_2^{\perp} = \{x : x_2 = 0\}$은 $e_0$을 포함하므로 시간꼴이고, 빛꼴 방향은 $e_0 + e_1$과 $e_0 - e_1$의 둘입니다. $e_0^{\perp} = \{x : x_0 = 0\}$은 공간꼴입니다. $k = e_0 + e_1$이면 $k^{\perp} = \{x : x_0 = x_1\}$이고 그 원소는 $(a, a, b)$ 꼴이며 $q = b^2$입니다. 시간꼴 벡터는 없고 빛꼴 벡터는 $b = 0$일 때, 곧 $k$의 실수배뿐입니다.
:::

:::counterexample[빛꼴 부분공간에서는 분해가 되지 않는다]
위의 $k = e_0 + e_1$에서 $W = \mathbb{R}k$라 하면 $W \subseteq W^{\perp} = k^{\perp}$입니다. 그래서 $W$의 원소와 $W^{\perp}$의 원소를 더해도 $k^{\perp}$을 벗어나지 못합니다. $\eta(e_0, k) = -1$이므로 $e_0$은 그런 합으로 쓸 수 없습니다. 차원의 합은 (1)대로 $1 + n$이지만 두 부분공간이 겹치기 때문입니다.
:::

:::counterexample[공간의 차원이 1이면 (7)이 성립하지 않는다]
$n = 1$에서 $x = e_1$은 공간꼴이고 $x^{\perp} = \mathbb{R}e_0$입니다. 이 직선에는 빛꼴 벡터가 없으므로 $x$와 직교하는 빛꼴 벡터가 없지만 $x$는 시간꼴이 아닙니다.
:::

## 확인 질문

:::check[$n = 1$일 때 빛꼴 벡터 $k$의 $k^{\perp}$은 무엇인가?]
(4)에 의해 차원이 $1$이고 $k$를 포함하므로 $k^{\perp} = \mathbb{R}k$입니다. $k = (1, 1)$이면 $\eta(k, x) = -x_0 + x_1$이므로 $k^{\perp}$은 직선 $x_1 = x_0$입니다.
:::

:::check[차원이 2 이상인 부분공간의 벡터가 모두 시간꼴이거나 영벡터일 수 있는가?]
없습니다. 그 안의 시간꼴 벡터 하나와 그것의 실수배가 아닌 원소 하나가 생성하는 평면은 시간꼴이므로 (5)의 (i)에 의해 빛꼴 벡터를 포함합니다. 시간 방향은 하나뿐이라는 것을 이렇게도 볼 수 있고, 음의 관성지수가 $1$이라는 것과 맞습니다.
:::

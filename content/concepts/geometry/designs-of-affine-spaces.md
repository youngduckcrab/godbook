---
title: 유한체 위의 아핀공간에서 얻는 설계
title_en: Designs from Affine Spaces over Finite Fields
aliases: [유한 아핀공간, 아핀공간의 점과 초평면의 설계, "AG(d,q)", finite affine space, designs from affine geometry, boolean quadruple system]
kind: theorem
field: geometry
msc: ["51E15", "05B05", "05B07"]
level: undergrad
summary: 유한체 위의 벡터공간의 벡터를 점으로, 차원이 일정한 부분공간의 평행이동을 블록으로 삼으면 블록 설계가 된다. 체의 원소가 둘이면 서로 다른 세 점에 대해서도 고르고, 평면을 블록으로 하면 세 점마다 블록이 하나인 슈타이너계를 얻는다.
proof: full
requires: [set-operations, number-of-elements-is-unique, subset-of-finite-set, injective-surjective-bijective, image-of-finite-set, power-set, prime-number, well-ordering-principle, integer-cancellation, counting-by-fibres, field, vector-space-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, basis-extension-over-a-field, order-of-a-finite-field, number-of-subspaces-over-finite-field, block-design, t-design, finite-affine-plane, designs-of-projective-spaces]
sources:
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.1절, Example 1.4, p.8; Example 1.5와 Example 1.6, p.9; 1.7절, 연습문제 (1)과 그 풀이, p.25"
    checked: original
    note: "Example 1.4 는 점과 직선의 2-(q^d, q, 1) 설계와, 2차원이면 위수 q 인 아핀평면이라는 것이다. (3)의 (i)과 (4)이다. Example 1.6 은 𝔽₂ 위에서 점과 평면이 3-(2^d, 4, 1) 설계이고 더 큰 차원의 부분공간도 3-설계를 준다는 것이다. (5)이다. 두 예는 더 큰 차원의 부분공간에 대해서는 2-설계, 3-설계가 된다고만 적고, (2)와 (3)의 (ii), (5)의 (iii)은 매개변수까지 구한 것이다. '정육면체의 꼭짓점 여덟 개'의 설계는 Example 1.5 의 것이고, 세 종류의 블록이 6, 6, 2 개라는 것도 거기에 나온다. 블록이 모두 14개라는 것은 1.7절의 연습문제 (1)에도 있다. 이 항목은 그 블록을 벡터의 합이 0 이라는 조건으로 다시 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F$가 원소가 $q$개인 [[order-of-a-finite-field|유한체]]이고 $d$가 $2$ 이상인 정수이며 $V$가 $F$ 위의 $d$차원 [[vector-space-over-a-field|벡터공간]]이라 하자. 부분공간은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], 차원은 [[dimension-over-a-field|체 위의 차원]]의 것이다. $2$-$(v, k, \lambda)$ 설계와 $b$, $r$은 [[block-design|블록 설계]], $3$-$(v, k, \lambda)$ 설계와 슈타이너계는 [[t-design|t-설계와 슈타이너계]]의 것이다. $0$ 이상인 정수 $j$에 대하여 $v_j = 1 + q + \cdots + q^j$은 [[designs-of-projective-spaces|유한체 위의 사영공간에서 얻는 설계]]의 것이다.

**아핀공간.** $x \in V$이고 $W$가 $V$의 부분공간일 때 $x + W = \{x + w : w \in W\}$를 $W$의 **평행이동**이라 한다. $V$의 원소를 **점**이라 하고, $W$가 $1$차원일 때 $x + W$를 **직선**, $2$차원일 때 **평면**, $d - 1$차원일 때 **아핀 초평면**(affine hyperplane)이라 한다. 점과 이 집합들을 함께 $F$ 위의 $d$차원 **아핀공간**(affine space)이라 하고, $V = F^d$일 때 $AG(d, q)$로도 쓴다. $1 \le s \le d - 1$인 정수 $s$에 대하여
$$
\begin{aligned}
\mathcal{A}_s = \{x + W : {}&x \in V,\ W\text{는 } V\text{의} \\
&s\text{차원 부분공간}\}
\end{aligned}
$$
으로 쓴다. 다음이 성립한다.

1. (평행이동) $x, y \in V$이고 $W$, $W'$이 $V$의 부분공간이라 하자.
   - (i) $y \in x + W$인 것은 정확히 $y - x \in W$일 때이고, 정확히 $x + W = y + W$일 때이다.
   - (ii) $x + W = y + W'$이면 $W = W'$이다.
   - (iii) $W$가 $s$차원이면 $|x + W| = q^s$이다. 특히 $|V| = q^d$이다. $V$의 모든 점은 $W$의 평행이동 정확히 하나에 속하고, $W$의 서로 다른 평행이동은 $q^{d-s}$개이다.
2. (설계) $1 \le s \le d - 1$이면 $(V, \mathcal{A}_s)$는 $2$-$(q^d, q^s, \lambda)$ 설계이다. $V$의 $s$차원 부분공간이 $g$개이면 $r = g$, $b = q^{d-s}g$이고 $\lambda(q^d - 1) = g(q^s - 1)$이다. $\lambda$는 $V$의 한 $1$차원 부분공간을 포함하는 $s$차원 부분공간의 개수이다.
3. (직선과 아핀 초평면)
   - (i) $(V, \mathcal{A}_1)$은 $2$-$(q^d, q, 1)$ 설계이고 $r = v_{d-1}$, $b = q^{d-1}v_{d-1}$이다.
   - (ii) $(V, \mathcal{A}_{d-1})$은 $2$-$(q^d, q^{d-1}, v_{d-2})$ 설계이고 $r = v_{d-1}$, $b = q\,v_{d-1}$이다.
4. ($d = 2$인 경우) $d = 2$이면 $(V, \mathcal{A}_1)$은 위수 $q$인 [[finite-affine-plane|유한 아핀평면]]이다. $V = F^2$이면 그 직선은 유한 아핀평면의 (5)의 직선과 같다.
5. (원소가 두 개인 체) $q = 2$이고 $2 \le s \le d - 1$이라 하자.
   - (i) $(V, \mathcal{A}_s)$는 $3$-$(2^d, 2^s, \mu)$ 설계이다. $\mu$는 $V$의 한 $2$차원 부분공간을 포함하는 $s$차원 부분공간의 개수이다.
   - (ii) $s = 2$이면 $\mu = 1$이다. 곧 $(V, \mathcal{A}_2)$는 슈타이너계 $S(3, 4, 2^d)$이고, 서로 다른 세 점 $x$, $y$, $z$를 담은 평면은 $\{x, y, z, x + y + z\}$이다.
   - (iii) $s = d - 1$이면 $\mu = 2^{d-2} - 1$이다.
:::

:::english
Let $F$ be a finite field with $q$ elements, let $d \ge 2$ be an integer and let $V$ be a vector space over $F$ of dimension $d$. For an integer $j \ge 0$ write $v_j = 1 + q + \cdots + q^j$.

**Affine space.** For $x \in V$ and a subspace $W$ of $V$, the set $x + W = \{x + w : w \in W\}$ is called a **translate** of $W$. The elements of $V$ are called **points**, and $x + W$ is called a **line**, a **plane** or an **affine hyperplane** if $W$ has dimension $1$, $2$ or $d - 1$, respectively. The points together with these sets form the **affine space** of dimension $d$ over $F$, also written $AG(d, q)$ when $V = F^d$. For an integer $s$ with $1 \le s \le d - 1$ let $\mathcal{A}_s$ be the set of all $x + W$ with $x \in V$ and $W$ a subspace of $V$ of dimension $s$. The following hold.

1. (Translates) Let $x, y \in V$ and let $W$, $W'$ be subspaces of $V$.
   - (i) $y \in x + W$ if and only if $y - x \in W$, and if and only if $x + W = y + W$.
   - (ii) If $x + W = y + W'$ then $W = W'$.
   - (iii) If $W$ has dimension $s$ then $|x + W| = q^s$. In particular $|V| = q^d$. Every point of $V$ belongs to exactly one translate of $W$, and $W$ has $q^{d-s}$ distinct translates.
2. (Designs) If $1 \le s \le d - 1$, then $(V, \mathcal{A}_s)$ is a $2$-$(q^d, q^s, \lambda)$ design. If $V$ has $g$ subspaces of dimension $s$, then $r = g$, $b = q^{d-s}g$ and $\lambda(q^d - 1) = g(q^s - 1)$. The number $\lambda$ is the number of $s$-dimensional subspaces containing a given $1$-dimensional subspace of $V$.
3. (Lines and affine hyperplanes)
   - (i) $(V, \mathcal{A}_1)$ is a $2$-$(q^d, q, 1)$ design with $r = v_{d-1}$ and $b = q^{d-1}v_{d-1}$.
   - (ii) $(V, \mathcal{A}_{d-1})$ is a $2$-$(q^d, q^{d-1}, v_{d-2})$ design with $r = v_{d-1}$ and $b = q\,v_{d-1}$.
4. (The case $d = 2$) If $d = 2$, then $(V, \mathcal{A}_1)$ is a finite affine plane of order $q$. If $V = F^2$, its lines are the lines of (5) of the item on finite affine planes.
5. (The field with two elements) Let $q = 2$ and $2 \le s \le d - 1$.
   - (i) $(V, \mathcal{A}_s)$ is a $3$-$(2^d, 2^s, \mu)$ design, where $\mu$ is the number of $s$-dimensional subspaces containing a given $2$-dimensional subspace of $V$.
   - (ii) If $s = 2$ then $\mu = 1$. That is, $(V, \mathcal{A}_2)$ is a Steiner system $S(3, 4, 2^d)$, and the plane containing three distinct points $x$, $y$, $z$ is $\{x, y, z, x + y + z\}$.
   - (iii) If $s = d - 1$ then $\mu = 2^{d-2} - 1$.
:::

## 직관

사영공간에서는 원점을 지나는 부분공간만 썼습니다. 아핀공간에서는 벡터 하나하나가 점이고, 부분공간을 이리저리 밀어 놓은 것이 블록입니다. 원점이 특별할 까닭이 없어지므로, 두 점을 담은 블록을 셀 때 한 점을 원점으로 밀어 놓고 세면 됩니다. 두 점 $x$, $y$를 담은 블록은 벡터 $y - x$를 담은 부분공간 $W$와 하나씩 짝지어집니다.

세 점도 같은 방법으로 셀 수 있을까요? 한 점을 원점으로 밀면 남은 두 벡터 $y - x$, $z - x$를 담은 부분공간을 세는 일이 됩니다. 두 벡터가 한 직선에 있으면 담은 부분공간이 많고, 그렇지 않으면 적습니다. 보통은 두 경우가 모두 있어 고르지 않습니다. 그러나 원소가 두 개인 체에서는 직선에 점이 둘뿐이므로 서로 다른 세 점이 한 직선에 놓일 수 없습니다. 한 경우만 남으므로 세 점에 대해서도 고릅니다.

그때 세 점이 정하는 평면은 점이 네 개이고, 넷째 점은 $x + y + z$입니다. 네 점을 모두 더하면 $0$이 된다는 조건은 어느 점이 넷째인지를 가리지 않습니다.

## 증명

:::idea
$x$를 담은 평행이동은 부분공간 $W$만으로 정해진다. 그래서 두 점이나 세 점을 담은 블록의 개수는 정해진 $1$차원이나 $2$차원 부분공간을 포함하는 부분공간의 개수이고, 이 수는 부분공간을 어떻게 잡아도 같다.
:::

:::hint
$x \in B$인 블록 $B$는 $x + W$의 꼴로 한 가지로 적힙니다. $y \in x + W$는 $W$에 관한 어떤 조건입니까?
:::

:::hint
$q = 2$이고 $x$, $y$, $z$가 서로 다르면 $y - x$와 $z - x$는 $0$이 아니고 서로 다릅니다. 원소가 두 개인 체에서 이런 두 벡터는 일차독립입니까?
:::

:::proof
$V$의 부분집합 전체의 집합은 유한집합이므로 아래에서 세는 집합은 모두 유한집합이다. 정수의 계산과 부등식에는 [[prime-number|소수]]와 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 사실을 쓴다.

**(1)의 증명.** (i) $y = x + w$인 $w \in W$가 있는 것은 정확히 $y - x \in W$일 때이다. 이때 $y + w' = x + ((y - x) + w')$이므로 $y + W \subseteq x + W$이고, $x - y \in W$이므로 거꾸로도 포함된다. $x + W = y + W$이면 $y = y + 0 \in x + W$이다.

(ii) $x + W = y + W'$이면 $x$가 이 집합에 속하므로 (i)에 의해 $y + W' = x + W'$이다. $w \in W$이면 $x + w \in x + W'$이므로 $w \in W'$이다. $W$와 $W'$의 자리를 바꾸어도 같으므로 $W = W'$이다.

(iii) [[number-of-subspaces-over-finite-field|유한체 위 벡터공간의 부분공간의 개수]]의 (1)을 벡터공간 $W$와 길이 $1$인 열에 쓰면 $W$의 $0$이 아닌 벡터는 $q^s - 1$개이므로 $|W| = q^s$이다. $w$를 $x + w$로 보내는 함수는 단사이므로 $|x + W| = q^s$이다. (i)에 의해 $x$를 담은 $W$의 평행이동은 $x + W$ 하나이다. $x$를 $x + W$로 보내는 함수의 $W$의 평행이동 $B$ 위의 섬유는 $B$이고 원소가 $q^s$개이므로, 평행이동의 개수를 $c$라 하면 [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해 $q^d = cq^s$이다. $q^d = q^{d-s}q^s$이고 $q^s \ne 0$이므로 [[integer-cancellation|정수 곱셈의 소거 법칙]]에 의해 $c = q^{d-s}$이다.

**(2)의 증명.** $q \ge 2$이고 $1 \le s < d$이므로 $q^d > q^s \ge 2$이다. (1)에 의해 $|V| = q^d$이고 블록의 원소는 $q^s$개이다. $x \in V$를 담은 $\mathcal{A}_s$의 원소는 (1)의 (i)과 (ii)에 의해 $s$차원 부분공간 $W$마다 하나씩인 $x + W$이다. $y \ne x$이면 그 가운데 $y$를 담은 것은 정확히 $y - x \in W$인 것, 곧 $1$차원 부분공간 $\operatorname{span}_F(y - x)$를 포함하는 $W$에서 온 것이다. 사영공간에서 얻는 설계의 (2)에 의해 그런 $W$의 개수는 $x$, $y$와 무관한 수 $\lambda \ge 1$이다. 따라서 $(V, \mathcal{A}_s)$는 $2$-$(q^d, q^s, \lambda)$ 설계이고 $r = g$이다. 블록 설계의 (1)과 (2)에 의해 $g(q^s - 1) = \lambda(q^d - 1)$이고 $bq^s = q^dg$이므로 $b = q^{d-s}g$이다.

**(3)의 증명.** $V$의 $1$차원 부분공간마다 $0$이 아닌 벡터가 (1)의 (iii)에 의해 $q - 1$개 있고, $V$의 $0$이 아닌 벡터 $q^d - 1$개는 저마다 $1$차원 부분공간 정확히 하나, 곧 자신이 생성하는 것에 속한다. 사영공간에서 얻는 설계의 (1)에 의해 $q^d - 1 = (q - 1)v_{d-1}$이므로, 섬유로 나누어 세기의 (3)과 소거 법칙에 의해 $1$차원 부분공간은 $v_{d-1}$개이다. $d - 1$차원 부분공간의 개수도 부분공간의 개수의 (4)에 의해 $v_{d-1}$이다. 그러므로 두 경우 모두 $g = v_{d-1}$이고 $r$와 $b$는 (2)에서 나온다. $s = 1$이면 $\lambda(q^d - 1) = v_{d-1}(q - 1) = q^d - 1$이므로 $\lambda = 1$이다. $s = d - 1$이면 $q^{d-1} - 1 = (q - 1)v_{d-2}$이므로
$$
\begin{aligned}
\lambda(q^d - 1) &= v_{d-1}(q - 1)v_{d-2} \\
&= (q^d - 1)v_{d-2}
\end{aligned}
$$
이고 $\lambda = v_{d-2}$이다.

**(4)의 증명.** $d = 2$이면 (3)의 (i)에 의해 $2$-$(q^2, q, 1)$ 설계이므로 유한 아핀평면의 (1)에 의해 위수 $q$인 유한 아핀평면이다. $V = F^2$이라 하자. $\{(c, y) : y \in F\} = (c, 0) + \operatorname{span}_F((0, 1))$이고 $\{(x, mx + b) : x \in F\} = (0, b) + \operatorname{span}_F((1, m))$이므로 유한 아핀평면의 (5)의 직선은 모두 $\mathcal{A}_1$의 원소이다. 두 집합의 원소가 유한 아핀평면의 (1)에 의해 모두 $q^2 + q$개이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 같다.

**(5)의 증명.** $q = 2$이면 $F = \{0, 1\}$이고 $1 + 1 = 0$이므로 모든 $x \in V$에서 $-x = x$이다. $x$, $y$, $z$가 서로 다른 세 점이라 하자. $y - x \ne 0$이고 $z - x$는 $0$도 $y - x$도 아니다. $\operatorname{span}_F(y - x) = \{0, y - x\}$이므로 체 위의 생성과 일차독립의 (4)의 (i)에 의해 $y - x$, $z - x$는 일차독립이고 $U = \operatorname{span}_F(y - x, z - x)$는 $2$차원이다. $x$를 담은 블록 $x + W$가 $y$와 $z$를 담는 것은 정확히 $U \subseteq W$일 때이다.

(i) 사영공간에서 얻는 설계의 (2)에 의해 $U$를 포함하는 $s$차원 부분공간의 개수는 $x$, $y$, $z$와 무관한 수 $\mu \ge 1$이다. $3 \le 2^s < 2^d$이므로 $(V, \mathcal{A}_s)$는 $3$-$(2^d, 2^s, \mu)$ 설계이다.

(ii) $s = 2$이면 $U$를 포함하는 $2$차원 부분공간은 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)에 의해 $U$뿐이다. $U = \{0, y - x, z - x, (y - x) + (z - x)\}$이므로 세 점을 담은 블록은
$$
x + U = \{x, y, z, y + z - x\}
$$
이고 $-x = x$이므로 넷째 원소는 $x + y + z$이다.

(iii) t-설계와 슈타이너계의 (2)의 (ii)를 $t = 3$, 더 적은 점의 개수 $2$에 쓰면 $(k - 2)\lambda = (v - 2)\mu$이다. $k = 2^{d-1}$, $v = 2^d$이고 (3)의 (ii)에 의해 $\lambda = v_{d-2} = 2^{d-1} - 1$이므로
$$
\begin{aligned}
&2(2^{d-2} - 1)(2^{d-1} - 1) \\
&\quad = 2(2^{d-1} - 1)\mu
\end{aligned}
$$
이고, $2(2^{d-1} - 1) \ne 0$이므로 $\mu = 2^{d-2} - 1$이다.
:::

## 예시와 반례

:::example[정육면체의 꼭짓점 여덟 개]
$\mathbb{Z}_2^3$의 점은 정육면체의 꼭짓점으로 볼 수 있습니다. (5)의 (ii)에 의해 합이 $0$인 네 점이 블록인 $3$-$(8, 4, 1)$ 설계를 얻습니다. (3)의 (ii)에 의해 블록은 $2 \cdot 7 = 14$개입니다. 이 가운데 여섯 개는 정육면체의 면이고, 여섯 개는 마주 보는 두 모서리를 합친 것이며, 나머지 두 개는 정사면체의 꼭짓점을 이루는 $\{000, 011, 101, 110\}$과 그 여집합입니다.
:::

:::example[원소가 세 개인 체의 3차원 공간]
$q = 3$, $d = 3$이면 점은 $27$개이고 $v_1 = 4$, $v_2 = 13$입니다. 점과 직선은 $2$-$(27, 3, 1)$ 설계이고 직선은 $9 \cdot 13 = 117$개입니다. 점과 평면은 $2$-$(27, 9, 4)$ 설계이고 평면은 $3 \cdot 13 = 39$개입니다. $13 \cdot 8 = 104 = 4 \cdot 26$이므로 $r(k - 1) = \lambda(v - 1)$이 맞습니다.
:::

:::counterexample[원소가 세 개인 체에서는 세 점마다 고르지 않다]
(5)에서 $q = 2$라는 가정은 뺄 수 없습니다. $\mathbb{Z}_3^3$의 직선 위의 세 점을 담은 평면은 그 가운데 두 점을 담은 평면과 같으므로 $4$개입니다. 한 직선에 있지 않은 세 점을 담은 평면은 $1$개입니다. 세 점을 담은 평면의 개수가 일정하지 않으므로 점과 평면은 $3$-설계가 아닙니다.
:::

:::counterexample[d = 2인 평면은 블록이 아니다]
$q = 2$이고 $d = 2$이면 점이 네 개이고 평면은 전체 하나뿐입니다. 블록이 점 전체이므로 $v > k$가 깨져 설계가 아닙니다. (5)의 (ii)는 $s = 2 \le d - 1$, 곧 $d \ge 3$일 때의 말입니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_2^4$의 점과 평면의 설계에서 한 점, 두 점, 세 점을 담은 평면은 각각 몇 개이고 평면은 모두 몇 개입니까?]
세 점을 담은 평면은 $1$개입니다. 두 점에 셋째 점을 더하는 방법이 $14$가지이고 평면마다 두 점 밖의 점이 $2$개이므로 두 점을 담은 평면은 $7$개입니다. 같은 방법으로 한 점을 담은 평면은 $7 \cdot 15 / 3 = 35$개, 모두 $35 \cdot 16 / 4 = 140$개입니다.
:::

:::check[아핀 초평면 두 개가 서로 다르면 언제나 같은 개수의 점을 함께 갖습니까?]
아닙니다. 같은 부분공간의 서로 다른 평행이동은 만나지 않고, 다른 부분공간의 평행이동은 만날 수 있습니다. 예컨대 $\mathbb{Z}_2^3$에서 $x_1 = 0$과 $x_1 = 1$은 만나지 않지만 $x_1 = 0$과 $x_2 = 0$은 두 점을 함께 갖습니다. 사영공간의 초평면과 다른 점입니다.
:::

---
title: 빛꼴 직선과 빛꼴 초평면
title_en: Lightlike Lines and Lightlike Hyperplanes
aliases: [빛꼴 직선, 빛꼴 초평면, 널직선, lightlike line, null line, light ray, lightlike hyperplane, null hyperplane]
kind: lemma
field: relativity
msc: ["83A05", "51B20"]
level: undergrad
summary: 빛으로 이어진 서로 다른 두 점을 지나는 직선은 두 점 모두와 빛으로 이어진 점 전체이다. 빛꼴 직선과 그 직선의 어느 점과도 빛으로 이어지지 않은 점을 모으면 빛꼴 초평면이 되고, 두 빛꼴 직선이 평행한지는 두 초평면이 같거나 만나지 않는지로 알 수 있다.
requires: [minkowski-form, causal-vectors, reversed-cauchy-schwarz-inequality, subspaces-of-minkowski-space, causal-order]
proof: full
sources:
  - ref: giulini-rich-structure-minkowski
    loc: "3.1절, Lemma 10 과 증명, 식 (50), p.25; 2.2절, 빛꼴 벡터에 직교하는 초평면에 관한 설명, p.6"
    checked: original
    note: "Lemma 10 은 빛꼴 직선이 빛원뿔과 만나는 점이 하나이거나 없다는 것이고, 어느 쪽인지는 직선의 방향과 꼭짓점까지의 차가 직교하는지로 정해진다. (2)의 증명에 쓰는 일차식이 출처의 (50)에서 이차항이 사라진 것이다. 출처는 꼭짓점이 직선 밖에 있고 직선의 한 점이 원뿔 위에 없다고 가정한다. 이 항목은 그 결과를 점의 집합 H(ℓ)로 바꾸어 적고 평행의 판정 (3)에 쓴다. (1)과 (3)의 증명은 이 사이트가 쓴 것이다."
  - ref: giulini-algebraic-geometric-structures-sr
    loc: "5.1절 Preliminaries, 식 (92)와 그 뒤의 문장, p.28"
    checked: original
    note: "출처는 빛꼴 벡터에 직교하는 초평면이 그 벡터를 품는 하나뿐인 빛꼴 초평면이라고 증명 없이 적는다. 이 항목의 H(ℓ)이 이 초평면을 평행이동한 것이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 민코프스키 형식 $\eta$와 $q$는 [[minkowski-form|민코프스키 공간]]의 것이다. 벡터의 종류와 평행은 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]], $k^{\perp}$은 [[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]], 관계 $\sim_0$은 [[causal-order|인과 순서와 시간 순서]]의 것이다.

**빛꼴 직선.** $x \in \mathbb{R}^{1+n}$이고 $k$가 빛꼴 벡터일 때 집합
$$
x + \mathbb{R}k = \{x + sk : s \in \mathbb{R}\}
$$
를 **빛꼴 직선**(lightlike line)이라 하고, $k$를 그 직선의 **방향 벡터**라 한다. 한 빛꼴 직선의 방향 벡터는 $0$이 아닌 실수배를 빼고 하나뿐이다. 두 빛꼴 직선이 **평행하다**는 것은 정확히 방향 벡터가 평행할 때이다. 같은 직선은 자신과 평행하다.

**초평면 $H(\ell)$.** $\ell$이 빛꼴 직선일 때, $\ell$의 점과, $\ell$의 어느 점과도 $\sim_0$이 아닌 점을 모두 모은 집합을 $H(\ell)$이라 쓴다.
$$
\begin{aligned}
H(\ell) = \ell \cup \{&p \in \mathbb{R}^{1+n} : \\
&p \sim_0 z \text{인 } z \in \ell \text{이 없다}\}
\end{aligned}
$$

1. (두 점을 지나는 빛꼴 직선) $x \ne y$이고 $x \sim_0 y$이면
   $$
   \begin{aligned}
   &\{z \in \mathbb{R}^{1+n} : z \sim_0 x \text{이고 } z \sim_0 y\} \\
   &\quad = x + \mathbb{R}(y - x)
   \end{aligned}
   $$
   이고, 이것은 $x$와 $y$를 지나는 빛꼴 직선이다. 거꾸로 한 빛꼴 직선의 어느 두 점 $x$, $y$도 $x \sim_0 y$이다.
2. (초평면) $\ell = x + \mathbb{R}k$가 빛꼴 직선이면
   $$
   \begin{aligned}
   H(\ell) &= x + k^{\perp} \\
   &= \{x + v : \eta(k, v) = 0\}
   \end{aligned}
   $$
   이다. $H(\ell)$에 들지 않는 점 $p$와는 $p \sim_0 z$인 $z \in \ell$이 꼭 하나 있다.
3. (평행의 판정) $\ell$, $m$이 빛꼴 직선이라 하자. $\ell$과 $m$이 평행한 것은 정확히 $H(\ell) = H(m)$이거나 $H(\ell) \cap H(m) = \emptyset$일 때이다.
4. (두 빛꼴 방향의 평면) $k$, $l$이 평행하지 않은 빛꼴 벡터이고 $s$가 실수이면 $q(sk + l) = 2s\,\eta(k, l)$이고 $\eta(k, l) \ne 0$이다. 특히 $\eta(k, l) < 0$이면 $sk + l$은 $s > 0$일 때 시간꼴, $s < 0$일 때 공간꼴이다. $k$, $l$이 둘 다 미래 벡터이면 $\eta(k, l) < 0$이다.
5. ($n = 1$) $n = 1$이면 모든 빛꼴 직선 $\ell$에서 $H(\ell) = \ell$이다.
:::

:::english
Let $n$ be a natural number. The Minkowski form $\eta$ and $q$ on $\mathbb{R}^{1+n}$ are those of Minkowski space. Types of vectors and parallel vectors are those of timelike, lightlike and spacelike vectors, $k^{\perp}$ is that of timelike, lightlike and spacelike subspaces, and the relation $\sim_0$ is that of the entry on causal and chronological order.

**Lightlike lines.** If $x \in \mathbb{R}^{1+n}$ and $k$ is a lightlike vector, the set
$$
x + \mathbb{R}k = \{x + sk : s \in \mathbb{R}\}
$$
is called a **lightlike line**, and $k$ is called a **direction vector** of the line. The direction vector of a lightlike line is unique up to nonzero multiples. Two lightlike lines are **parallel** if and only if their direction vectors are parallel. A line is parallel to itself.

**The hyperplane $H(\ell)$.** For a lightlike line $\ell$, we write $H(\ell)$ for the set of all points of $\ell$ together with all points that are not $\sim_0$-related to any point of $\ell$.
$$
\begin{aligned}
H(\ell) = \ell \cup \{&p \in \mathbb{R}^{1+n} : \\
&\text{no } z \in \ell \text{ has } p \sim_0 z\}
\end{aligned}
$$

1. (The lightlike line through two points) If $x \ne y$ and $x \sim_0 y$, then
   $$
   \begin{aligned}
   &\{z \in \mathbb{R}^{1+n} : z \sim_0 x \text{ and } z \sim_0 y\} \\
   &\quad = x + \mathbb{R}(y - x),
   \end{aligned}
   $$
   and this is a lightlike line through $x$ and $y$. Conversely, any two points $x$, $y$ of a lightlike line satisfy $x \sim_0 y$.
2. (The hyperplane) If $\ell = x + \mathbb{R}k$ is a lightlike line, then
   $$
   \begin{aligned}
   H(\ell) &= x + k^{\perp} \\
   &= \{x + v : \eta(k, v) = 0\}.
   \end{aligned}
   $$
   For a point $p$ not in $H(\ell)$ there is exactly one $z \in \ell$ with $p \sim_0 z$.
3. (Criterion for parallelism) Let $\ell$ and $m$ be lightlike lines. Then $\ell$ and $m$ are parallel if and only if $H(\ell) = H(m)$ or $H(\ell) \cap H(m) = \emptyset$.
4. (The plane of two lightlike directions) If $k$ and $l$ are lightlike vectors that are not parallel and $s$ is a real number, then $q(sk + l) = 2s\,\eta(k, l)$ and $\eta(k, l) \ne 0$. In particular, if $\eta(k, l) < 0$, then $sk + l$ is timelike for $s > 0$ and spacelike for $s < 0$. If $k$ and $l$ are both future vectors, then $\eta(k, l) < 0$.
5. ($n = 1$) If $n = 1$, then $H(\ell) = \ell$ for every lightlike line $\ell$.
:::

## 직관

이 보조정리는 기하의 낱말을 관계 $\sim_0$만으로 다시 적는 사전입니다. 우리가 아는 것이 "어느 두 점이 빛으로 이어지는가"뿐이라고 합시다. 직선이 무엇인지, 두 직선이 평행한지도 모릅니다. 그래도 빛이 지나는 직선은 알아낼 수 있습니다. 서로 이어진 두 점을 잡고, 둘 모두와 이어진 점을 모으면 됩니다. 이것이 (1)입니다.

평행은 어떻게 알아낼까요? 빛꼴 직선 $\ell$ 하나를 놓고 바깥의 점 $p$에서 빛을 쏘아 봅시다. 보통은 $\ell$의 꼭 한 점과 빛으로 이어집니다. 이어지는 점이 하나도 없는 $p$는 특별한 자리에 있고, 그런 자리를 모으면 $\ell$을 품은 평평한 초평면이 됩니다. 이 초평면은 $\ell$의 방향에 직교합니다. 내적공간에서라면 직선이 자신에 직교하는 초평면에 들어 있을 수 없지만, 빛꼴 벡터는 자신과 직교하므로 여기서는 들어 있습니다. 방향이 같은 직선의 초평면은 겹치거나 만나지 않고, 방향이 다르면 겹치지는 않고 반드시 만납니다.

## 증명

:::idea
$z = x + v$로 두고 $q$를 전개하면 모두 일차식이나 상수가 된다. 빛꼴 벡터 $k$에서는 $q(k) = 0$이어서 $q(v - sk) = q(v) - 2s\,\eta(k, v)$이기 때문이다. $\eta(k, v) \ne 0$이면 이 식은 꼭 한 $s$에서 $0$이 되고, $\eta(k, v) = 0$이면 $s$와 무관하다. (3)은 평행하지 않은 두 빛꼴 벡터의 직교 여공간이 전체를 생성한다는 것에서 나온다.
:::

:::hint
$q(v) = 0$이고 $q(v - k) = 0$이면 $\eta(k, v)$는 얼마인가요? 빛꼴 벡터 둘이 직교하면 어떤 관계에 있나요?
:::

:::proof
"역 코시의 ($k$)"는 [[reversed-cauchy-schwarz-inequality|역 코시–슈바르츠 부등식]], "부분공간의 ($k$)"는 [[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]]의 번호이다. $q(k) = 0$이면 [[minkowski-form|민코프스키 공간]]의 (1), (3)에 의해 모든 $v \in \mathbb{R}^{1+n}$과 실수 $s$에서
$$
q(v - sk) = q(v) - 2s\,\eta(k, v)
$$
이다. 이것을 전개식이라 부르자.

**방향 벡터.** $x + \mathbb{R}k = x' + \mathbb{R}k'$이면 $x$와 $x + k$가 오른쪽에 들므로 그 차 $k$는 $k'$의 실수배이고, $k \ne 0$이므로 $0$이 아닌 실수배이다. 따라서 방향 벡터는 $0$이 아닌 실수배를 빼고 하나뿐이다.

**(1)의 증명.** $k = y - x$는 $0$이 아니고 $q(k) = 0$이므로 빛꼴이다. $z = x + v$라 하자. $z \sim_0 x$이고 $z \sim_0 y$인 것은 정확히 $q(v) = 0$이고 $q(v - k) = 0$일 때이고, 전개식($s = 1$)에 의해 이것은 정확히 $q(v) = 0$이고 $\eta(k, v) = 0$일 때이다. $v = sk$이면 두 등식이 성립한다. 거꾸로 두 등식이 성립한다고 하자. $v = 0$이면 $v = 0k$이다. $v \ne 0$이면 $v$는 빛꼴이고 역 코시의 (6)에 의해 $k$와 평행하므로, 둘 다 $0$이 아니어서 $v$는 $k$의 실수배이다. 따라서 등식이 성립한다. 한 빛꼴 직선의 두 점의 차는 $sk$ 꼴이고 $q(sk) = s^2 q(k) = 0$이다.

**(2)의 증명.** $p = x + v$라 하자. $\ell$의 점 $x + sk$와 $p \sim_0 x + sk$인 것은 정확히 $q(v - sk) = 0$일 때이다.

$\eta(k, v) \ne 0$이면 전개식에 의해 $q(v - sk) = 0$인 실수 $s$는 $s = \dfrac{q(v)}{2\,\eta(k, v)}$ 하나뿐이다. 곧 $p \sim_0 z$인 $z \in \ell$이 꼭 하나 있다. 또 $v$가 $k$의 실수배이면 $\eta(k, v) = 0$이므로 $p \notin \ell$이다. 따라서 $p \notin H(\ell)$이다.

$\eta(k, v) = 0$이라 하자. $v$가 $k$의 실수배이면 $p \in \ell \subseteq H(\ell)$이다. 아니면 부분공간의 (4)에 의해 $v$는 공간꼴이고, 모든 $s$에서 $q(v - sk) = q(v) > 0$이므로 $p \sim_0 z$인 $z \in \ell$이 없다. 따라서 $p \in H(\ell)$이다.

**(3)의 증명.** $\ell = x + \mathbb{R}k$, $m = y + \mathbb{R}l$이라 하자. (2)에 의해 $H(\ell) = x + k^{\perp}$이고 $H(m) = y + l^{\perp}$이다.

$k$와 $l$이 평행하면 하나가 다른 하나의 $0$이 아닌 실수배이므로 $k^{\perp} = l^{\perp}$이다. 두 집합에 공통인 점 $p$가 있으면 둘 다 $p + k^{\perp}$과 같다. $k^{\perp}$이 부분공간이기 때문이다. 따라서 둘은 같거나 만나지 않는다.

$k$와 $l$이 평행하지 않다고 하자. 부분공간의 (6)에 의해 $y - x = v + w$인 $v \in k^{\perp}$과 $w \in l^{\perp}$이 있다. 그러면 $x + v = y - w$는 두 집합에 모두 들므로 둘은 만난다. 만일 두 집합이 같다면, 이 공통 점을 $p$라 할 때 $p + k^{\perp} = p + l^{\perp}$이므로 $k^{\perp} = l^{\perp}$이다. $\eta(k, k) = 0$이므로 $k \in k^{\perp} = l^{\perp}$이고 $\eta(k, l) = 0$인데, 이것은 역 코시의 (6)에 어긋난다. 따라서 두 집합은 만나지만 같지 않다.

**(4)의 증명.** $q(k) = q(l) = 0$이므로 민코프스키 공간의 (1), (3)에 의해 $q(sk + l) = 2s\,\eta(k, l)$이고, 역 코시의 (6)에 의해 $\eta(k, l) \ne 0$이다. $\eta(k, l) < 0$이면 이 값은 $s > 0$에서 음수, $s < 0$에서 양수이다. $k$, $l$이 둘 다 미래 벡터이면 역 코시의 (1)의 (i)에 의해 $\eta(k, l) \le 0$이므로 $\eta(k, l) < 0$이다.

**(5)의 증명.** $n = 1$이면 부분공간의 (4)에 의해 $\dim k^{\perp} = 1$이고 $k \in k^{\perp}$, $k \ne 0$이므로 $k^{\perp} = \mathbb{R}k$이다. (2)에 의해 $H(\ell) = \ell$이다.
:::

## 예시와 반례

:::example[공간이 2차원일 때의 초평면]
$n = 2$이고 $k = (1, 1, 0)$, $\ell = \mathbb{R}k$라 합시다. $\eta(k, v) = -v_0 + v_1$이므로 $H(\ell)$은 평면 $v_0 = v_1$입니다. 점 $p = (0, 0, 1)$은 이 평면에 들고, $q(p - sk) = q((-s, -s, 1)) = 1$이므로 어느 $s$에서도 빛으로 이어지지 않습니다. 점 $p = (2, 0, 0)$은 이 평면에 들지 않습니다. $q((2 - s, -s, 0)) = -4 + 4s$이므로 $s = 1$, 곧 $(1, 1, 0)$과만 빛으로 이어집니다.
:::

:::example[방향이 다른 두 직선의 초평면]
같은 $k$와 $l = (1, 0, 1)$에서 $H(\mathbb{R}k)$는 평면 $v_0 = v_1$이고 $H(\mathbb{R}l)$은 평면 $v_0 = v_2$입니다. 두 평면은 $(1, 1, 1)$의 실수배로 이루어진 직선에서 만납니다. $q((1, 1, 1)) = 1$이니 이 직선은 공간꼴입니다. 평행한 직선 $(0, 0, 1) + \mathbb{R}k$의 초평면은 $H(\mathbb{R}k)$와 같고, $(1, 0, 0) + \mathbb{R}k$의 초평면 $v_0 = v_1 + 1$은 $H(\mathbb{R}k)$와 만나지 않습니다.
:::

:::counterexample[만나지 않는 두 빛꼴 직선은 평행하지 않을 수 있다]
$n = 2$에서 $\ell = \mathbb{R}(1, 1, 0)$과 $m = (0, 0, 1) + \mathbb{R}(1, -1, 0)$은 셋째 좌표가 $0$과 $1$로 다르므로 만나지 않지만 평행하지 않습니다. 그래서 직선끼리 만나는지만 보아서는 평행을 알 수 없고, (3)처럼 초평면을 보아야 합니다. $H(\ell)$은 평면 $v_0 = v_1$이고 $H(m)$은 평면 $v_0 = -v_1$이어서 둘은 만나고 같지 않습니다. $n = 1$에서는 (5)에 의해 초평면이 직선 자신이므로 직선끼리 보아도 됩니다.
:::

:::counterexample[빛으로 이어지지 않은 두 점]
(1)에서 $x \sim_0 y$라는 가정이 없으면 두 점 모두와 이어진 점이 직선을 이루지 않을 수 있습니다. $n = 2$에서 $x = (-1, 0, 0)$, $y = (1, 0, 0)$이면 $z \sim_0 x$, $z \sim_0 y$는 $z_1^2 + z_2^2 = (z_0 + 1)^2 = (z_0 - 1)^2$이고, 이것은 $z_0 = 0$인 단위원입니다.
:::

## 확인 질문

:::check[서로 다른 두 점 $x$, $y$와 모두 빛으로 이어진 점 $z$가 있으면 $x \sim_0 y$일까?]
아닙니다. 바로 위의 예에서 $x = (-1, 0, 0)$과 $y = (1, 0, 0)$은 $(0, 1, 0)$과 모두 이어지지만 $q(y - x) = -4$입니다. $\sim_0$은 추이적이지 않습니다.
:::

:::check[$H(\ell)$ 안에 $\ell$과 평행하지 않은 빛꼴 직선이 들어 있을 수 있을까?]
없습니다. $H(\ell)$의 두 점의 차는 $k^{\perp}$에 들고, [[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]]의 (4)에 의해 $k^{\perp}$의 빛꼴 벡터는 $k$의 실수배뿐입니다. 그래서 $H(\ell)$에 포함되는 빛꼴 직선은 모두 $\ell$과 평행합니다.
:::

---
title: 차원이 가장 높은 단체로 덮기
title_en: Covering a Polytope by Simplices of Full Dimension
aliases: [단체 분할의 순수성, 꽉 찬 단체로 덮기, 무게중심 좌표 함수, purity of a triangulation, pure triangulation, full-dimensional simplices]
kind: theorem
field: convex-geometry
msc: ["52B05", "52B20"]
level: undergrad
summary: "구별하는 무게가 만드는 단체 분할에서 차원이 다포체와 같은 단체들만으로 다포체가 덮이고, 나머지 단체는 모두 그런 단체의 면이다. 차원이 가장 높은 서로 다른 두 단체는 차원이 더 낮은 면에서만 만난다. 이런 단체의 무게중심 좌표는 공간 전체에서 정의한 아핀 함수로 적을 수 있다."
requires: [standard-inner-product, euclidean-metric-on-rn, polytope, extreme-point, half-space, convex-hull-of-a-set, direction-space-of-a-convex-set, relative-interior-of-a-polytope, geometric-simplex, convex-function, linear-map, basis, linear-independence, dimension-of-subspace, isomorphism-and-bases, orthogonal-projection, properties-of-orthogonal-projection, open-set-in-metric-space, closed-set, compact-metric-closed-and-bounded, well-ordering-principle, regular-triangulation-of-a-polytope, point-in-general-position]
proof: full
sources:
  - ref: gallier-convex-sets
    loc: "8.2 절 Definition 8.2, p.144; 6.1 절 Definition 6.3 과 Figure 6.5, p.99, Proposition 6.8, p.106"
    checked: original
    note: "출처의 Definition 8.2 는 순수 단체 복합체로 triangulation 을 정하고, Proposition 6.8 의 증명 개요는 꼭짓점을 하나씩 더하면서 그 꼭짓점에서 보이는 패싯마다 d 차원 단체를 붙여 분할을 만든다. 순수(pure)하다는 말은 Definition 6.3 에 있고, 모든 면이 가장 높은 차원의 단체의 면이라는 뜻이다. 이 항목은 무게로 만든 분할에서 (1)과 (2)를 따로 증명한다. 반례 '단체들로 이루어졌어도 순수하지 않은 모임' 은 Figure 6.5 의 (a)와 같은 발상이다. 그 그림은 삼각형에 변과 점을 더한 복합체이다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.1 절, subdivision 과 triangulation 의 정의, p.84"
    checked: original
    note: "출처는 분할의 원소 가운데 차원이 다포체와 같은 것을 facet 이라 부른다. 이 항목은 다포체의 패싯과 섞이지 않도록 이 이름을 쓰지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 [[euclidean-metric-on-rn|유클리드 거리]], 그 거리위상을 준다. $P \subseteq \mathbb{R}^n$은 [[polytope|다포체]]이고, $\operatorname{Dir} P$와 $d = \dim P$는 [[direction-space-of-a-convex-set|방향공간과 차원]], $\operatorname{relint}$는 [[relative-interior-of-a-polytope|상대 내부]], $\operatorname{conv}$는 [[convex-hull-of-a-set|볼록 껍질]]이다. $\omega$는 $P$의 [[regular-triangulation-of-a-polytope|구별하는 무게]]이고 $\mathcal{K} = \mathcal{K}_\omega$는 $\omega$가 만드는 단체 분할이다. $\mathcal{K}$의 원소는 $\operatorname{ext} P$의 부분집합이고, 그 크기는 $d + 1$ 이하이다. $p \in \mathbb{R}^n$이면 $p + \operatorname{Dir} P = \{p + u : u \in \operatorname{Dir} P\}$로 쓴다. 다음이 성립한다.

1. (덮는다) $P$는 $|A| = d + 1$인 $A \in \mathcal{K}$에 대한 $\operatorname{conv} A$들의 합집합이다. 특히 $|A| = d + 1$인 $A \in \mathcal{K}$가 있다.
2. (순수하다) $A \in \mathcal{K}$이면 $A \subseteq B$이고 $|B| = d + 1$인 $B \in \mathcal{K}$가 있다.
3. (두 조각의 만남) $A, B \in \mathcal{K}$이고 $|A| = |B| = d + 1$, $A \ne B$라 하자.
   - (i) $\operatorname{relint}(\operatorname{conv} A) \cap \operatorname{relint}(\operatorname{conv} B) = \emptyset$이다.
   - (ii) $\operatorname{conv} A \cap \operatorname{conv} B = \operatorname{conv}(A \cap B)$는 공집합이거나 차원이 $d$보다 작다.
   - (iii) $d = n$이면 $\operatorname{conv} A \cap \operatorname{conv} B$를 품는 [[half-space|초평면]]이 있다.
4. (무게중심 좌표 함수) $A \subseteq P$가 [[geometric-simplex|기하적으로 독립]]이고 $|A| = d + 1$이며 $p \in P$라 하자. $\mathcal{K}$의 원소가 아니어도 된다.
   - (i) $v \in A$마다 [[convex-function|아핀 함수]] $\beta_{A,v} : \mathbb{R}^n \to \mathbb{R}$를 정해, 모든 $x \in p + \operatorname{Dir} P$에서 다음이 성립하게 할 수 있다.
     $$
     \begin{gathered}
     \sum_{v \in A} \beta_{A,v}(x) = 1, \\
     \sum_{v \in A} \beta_{A,v}(x)\,v = x
     \end{gathered}
     $$
     $x \in p + \operatorname{Dir} P$에서의 값 $\beta_{A,v}(x)$는 이 두 식으로 하나로 정해진다.
   - (ii) $\operatorname{conv} A$는 모든 $v \in A$에서 $\beta_{A,v}(x) \ge 0$인 $x \in p + \operatorname{Dir} P$ 전체의 집합이고, $\operatorname{relint}(\operatorname{conv} A)$는 모든 $v \in A$에서 $\beta_{A,v}(x) > 0$인 $x \in p + \operatorname{Dir} P$ 전체의 집합이다.
   - (iii) $v \in A$이면 $\beta_{A,v}(v) = 1$이고, $w \in A$, $w \ne v$이면 $\beta_{A,v}(w) = 0$이다. 따라서 $d \ge 1$이면 $\beta_{A,v}$는 $P$에서 상수가 아니다. $d = 0$이면 $\beta_{A,v}$는 $P$에서 $1$이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product, the Euclidean metric and its metric topology. $P \subseteq \mathbb{R}^n$ is a polytope, $\operatorname{Dir} P$ and $d = \dim P$ are its direction space and dimension, $\operatorname{relint}$ is the relative interior, and $\operatorname{conv}$ is the convex hull. $\omega$ is a generic weight of $P$ and $\mathcal{K} = \mathcal{K}_\omega$ is the triangulation made by $\omega$. The elements of $\mathcal{K}$ are subsets of $\operatorname{ext} P$ of size at most $d + 1$. For $p \in \mathbb{R}^n$ write $p + \operatorname{Dir} P = \{p + u : u \in \operatorname{Dir} P\}$. The following hold.

1. (They cover) $P$ is the union of the sets $\operatorname{conv} A$ for $A \in \mathcal{K}$ with $|A| = d + 1$. In particular there is $A \in \mathcal{K}$ with $|A| = d + 1$.
2. (Purity) If $A \in \mathcal{K}$, there is $B \in \mathcal{K}$ with $A \subseteq B$ and $|B| = d + 1$.
3. (How two pieces meet) Let $A, B \in \mathcal{K}$ with $|A| = |B| = d + 1$ and $A \ne B$.
   - (i) $\operatorname{relint}(\operatorname{conv} A) \cap \operatorname{relint}(\operatorname{conv} B) = \emptyset$.
   - (ii) $\operatorname{conv} A \cap \operatorname{conv} B = \operatorname{conv}(A \cap B)$ is empty or has dimension less than $d$.
   - (iii) If $d = n$, there is a hyperplane containing $\operatorname{conv} A \cap \operatorname{conv} B$.
4. (Barycentric coordinate functions) Let $A \subseteq P$ be geometrically independent with $|A| = d + 1$, and let $p \in P$. $A$ need not be an element of $\mathcal{K}$.
   - (i) For each $v \in A$ one can define an affine function $\beta_{A,v} : \mathbb{R}^n \to \mathbb{R}$ so that the following holds for all $x \in p + \operatorname{Dir} P$.
     $$
     \begin{gathered}
     \sum_{v \in A} \beta_{A,v}(x) = 1, \\
     \sum_{v \in A} \beta_{A,v}(x)\,v = x
     \end{gathered}
     $$
     The value $\beta_{A,v}(x)$ at $x \in p + \operatorname{Dir} P$ is uniquely determined by these two equations.
   - (ii) $\operatorname{conv} A$ is the set of all $x \in p + \operatorname{Dir} P$ with $\beta_{A,v}(x) \ge 0$ for all $v \in A$, and $\operatorname{relint}(\operatorname{conv} A)$ is the set of all $x \in p + \operatorname{Dir} P$ with $\beta_{A,v}(x) > 0$ for all $v \in A$.
   - (iii) If $v \in A$ then $\beta_{A,v}(v) = 1$, and if $w \in A$, $w \ne v$, then $\beta_{A,v}(w) = 0$. Hence if $d \ge 1$, $\beta_{A,v}$ is not constant on $P$. If $d = 0$, $\beta_{A,v}$ is $1$ on $P$.
:::

## 직관

단체 분할에는 삼각형뿐 아니라 그 변과 꼭짓점도 들어 있습니다. 넓이나 격자점을 셀 때 쓰고 싶은 것은 삼각형들입니다. 그런데 정의만 보아서는, 어느 삼각형에도 붙지 않은 선분이 분할에 홀로 끼어 있을 수도 있어 보입니다. (1)과 (2)는 그런 일이 없다고 말합니다.

까닭은 얇은 것 몇 개로는 두꺼운 것을 덮을 수 없다는 데 있습니다. 차원이 낮은 단체는 저마다 벽 하나에 들어 있고, 유한 개의 벽을 모두 피하는 점은 어디에서나 바로 가까이에 있습니다. 삼각형들이 덮지 못한 점이 있다면 그 가까이에 벽을 모두 피하는 점도 있을 것이고, 그 점은 어느 단체에도 들지 못합니다. 분할은 모든 점을 덮으므로 그럴 수 없습니다.

(4)는 단체 안에서만 뜻이 있던 무게중심 좌표를 단체 밖까지 늘입니다. 단체 밖에서는 음수인 좌표가 생기고, 어느 좌표가 음수인지를 보면 점이 단체의 어느 쪽에 있는지 알 수 있습니다.

## 증명

:::idea
크기가 $d$ 이하인 $A \in \mathcal{K}$마다 $\operatorname{conv} A$에서 $0$이고 $P$에서 상수가 아닌 아핀 함수를 만든다. 크기가 $d + 1$인 것들의 합집합은 닫힌집합이므로, 덮이지 않은 점이 있으면 그 가까이의 점도 덮이지 않고, 그 가운데 벽을 모두 피하는 점이 있다.
:::

:::hint
$|A| \le d$이면 $\operatorname{Dir}(\operatorname{conv} A)$는 $\operatorname{Dir} P$의 진부분공간입니다. $\operatorname{Dir} P$에 들면서 $\operatorname{Dir}(\operatorname{conv} A)$와 직교하는 벡터를 찾습니다.
:::

:::hint
(2)는 $\operatorname{relint}(\operatorname{conv} A)$의 점 하나에 (1)을 쓰면 됩니다.
:::

:::hint
(4)는 $A$의 점 $w_0$을 하나 잡고, $\operatorname{Dir} P$의 기저 $v - w_0$에 관한 좌표를 씁니다. 공간 전체로 넓힐 때는 $\operatorname{Dir} P$로의 직교사영을 먼저 합니다.
:::

:::proof
$\operatorname{ext} P = \{v_1, \dots, v_m\}$이라 하고 $\lambda(x)$와 $\operatorname{supp}$은 무게로 만드는 단체 분할의 것이다. $E$가 $\mathbb{R}^n$의 부분공간이면 [[properties-of-orthogonal-projection|직교사영의 성질]]에서처럼 $\operatorname{proj}_E : \mathbb{R}^n \to \mathbb{R}^n$이 있고 [[linear-map|선형]]이다.

**(1)의 증명.** $A \in \mathcal{K}$이고 $|A| \le d$라 하자. $E = \operatorname{Dir}(\operatorname{conv} A)$로 두면 방향공간과 차원의 (2)의 (i)과 (5)에 의해 $E \subseteq \operatorname{Dir} P$이고 $\dim E = |A| - 1 < d$이다. 다포체의 (3)의 (i)에 의해 $\operatorname{Dir} P$는 $v_i - v_1$들로 생성되므로 $v_i - v_1 \notin E$인 $i$가 있다. 그런 $i$ 가운데 가장 작은 것([[well-ordering-principle|정렬 원리]]의 2)에 대하여 $u = v_i - v_1$, $a_A = u - \operatorname{proj}_E u$로 둔다. $u \notin E$이므로 $a_A \ne 0$이고, $\operatorname{proj}_E u \in E \subseteq \operatorname{Dir} P$이므로 $a_A \in \operatorname{Dir} P$이며, $a_A$는 $E$의 모든 원소와 직교한다. $A$의 원소 가운데 번호가 가장 작은 것을 $w_A$라 하고
$$
\beta_A(x) = \langle a_A, x - w_A \rangle
$$
로 둔다. $\beta_A$는 아핀 함수이다. $x \in \operatorname{conv} A$이면 $x - w_A \in E$이므로 $\beta_A(x) = 0$이다. $\langle a_A, a_A \rangle \ne 0$이고 $a_A \in \operatorname{Dir} P$이므로 [[point-in-general-position|어느 벽에도 놓이지 않는 점]]의 (1)에 의해 $\beta_A$는 $P$에서 상수가 아니다.

$|B| = d + 1$인 $B \in \mathcal{K}$에 대한 $\operatorname{conv} B$들의 합집합을 $Q$라 하자. $Q \subseteq P$이다. $\operatorname{conv} B$는 콤팩트이므로(기하적 단체의 (5)) 닫힌집합이고([[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합은 닫혀 있고 유계이다]]의 (3)), 이런 $B$는 유한 개이므로 $Q$도 닫힌집합이다([[closed-set|닫힌집합]]의 (4)와 (6)). 이런 $B$가 없으면 $Q = \emptyset$이다. $x \in P$이고 $x \notin Q$라 하자. $\lVert y - x \rVert < \delta$인 모든 $y \in \mathbb{R}^n$이 $Q$에 들지 않는 $\delta > 0$이 있다([[open-set-in-metric-space|거리공간의 열린집합과 닫힌집합]]의 (3)). $|A| \le d$인 $A \in \mathcal{K}$ 전체의 유한집합을 $J$로 하고 함수 $\beta_A$들에 어느 벽에도 놓이지 않는 점의 (4)를 쓰면, $\lVert q - x \rVert < \delta$이고 $J$의 모든 $A$에서 $\beta_A(q) \ne 0$인 $q \in P$가 있다. $q \notin Q$이고, $J$의 모든 $A$에서 $q \notin \operatorname{conv} A$이다. $\mathcal{K}$의 원소는 크기가 $d + 1$이거나 $d$ 이하이므로 $q$는 $A \in \mathcal{K}$인 어느 $\operatorname{conv} A$에도 들지 않는다. 이것은 무게로 만드는 단체 분할의 (3)에 어긋난다. 따라서 $P = Q$이다. $P \ne \emptyset$이므로 $|B| = d + 1$인 $B \in \mathcal{K}$가 있다.

**(2)의 증명.** 상대 내부의 (2)에 의해 $\operatorname{relint}(\operatorname{conv} A)$에는 점 $y$가 있다. (1)에 의해 $y \in \operatorname{conv} B$이고 $|B| = d + 1$인 $B \in \mathcal{K}$가 있다. 무게로 만드는 단체 분할의 (3)에 의해 $A = \operatorname{supp} \lambda(y) \subseteq B$이다.

**(3)의 증명.** (i)은 무게로 만드는 단체 분할의 (3)의 마지막 문장이다. (ii)의 등식은 그 항목의 (4)이다. $A \ne B$이고 두 집합의 크기가 $d + 1$로 같으므로 $|A \cap B| \le d$이다. $A \cap B \ne \emptyset$이면 $A \cap B$는 기하적으로 독립이고(기하적 단체의 (2)의 (ii)) 방향공간과 차원의 (5)에 의해 $\dim \operatorname{conv}(A \cap B) = |A \cap B| - 1 < d$이다. (iii) $A \cap B = \emptyset$이면 교집합이 공집합이므로 어느 초평면이나 된다. $A \cap B \ne \emptyset$이면 (ii)의 차원이 $n$보다 작으므로 방향공간과 차원의 (3)에 의해 $\operatorname{conv}(A \cap B)$를 품는 초평면이 있다.

**(4)의 증명.** $P$의 점 $x$에서 $x - p \in \operatorname{Dir} P$이므로 $P \subseteq p + \operatorname{Dir} P$이고, $x, y \in p + \operatorname{Dir} P$이면 $x - y \in \operatorname{Dir} P$이다.

(i) 값이 하나로 정해지는 것은 기하적 단체의 (2)의 (i)이다. $A$의 원소 $w_0$을 하나 잡고 $A' = A - \{w_0\}$이라 하자. $|A'| = d$이다. $d = 0$이면 $\beta_{A,w_0}$을 값이 늘 $1$인 함수로 둔다. 이때 $\operatorname{Dir} P = \{0\}$이고 $p = w_0$이므로 두 식이 성립한다. $d \ge 1$이라 하자. $v \in A'$에 대한 $v - w_0$은 $\operatorname{Dir} P$의 원소이다. $\sum_{v \in A'} c(v)(v - w_0) = 0$이면 $c(w_0) = -\sum_{v \in A'} c(v)$로 두었을 때 $\sum_{v \in A} c(v) = 0$이고 $\sum_{v \in A} c(v)\,v = 0$이므로, $A$가 기하적으로 독립이라는 것에 의해 $c$의 값은 모두 $0$이다. 곧 이 $d$개의 벡터는 [[linear-independence|일차독립]]이다. [[dimension-of-subspace|부분공간의 차원]]의 4와 5에 의해 이들이 생성하는 부분공간은 $\operatorname{Dir} P$이므로, 이들은 $\operatorname{Dir} P$의 [[basis|기저]]이다. $u \in \operatorname{Dir} P$의 $v - w_0$에 관한 좌표를 $\varphi_v(u)$로 쓰면 $\varphi_v : \operatorname{Dir} P \to \mathbb{R}$는 선형이다([[isomorphism-and-bases|동형사상과 기저]]의 5의 역사상의 성분이다). $x \in \mathbb{R}^n$에 대하여
$$
\begin{aligned}
&\beta_{A,v}(x) \\
&\quad = \varphi_v\bigl(\operatorname{proj}_{\operatorname{Dir} P}(x - w_0)\bigr), \\
&\beta_{A,w_0}(x) = 1 - \sum_{v \in A'} \beta_{A,v}(x)
\end{aligned}
$$
로 둔다. 첫 식은 $v \in A'$에 대한 것이다. $\operatorname{proj}_{\operatorname{Dir} P}$와 $\varphi_v$가 선형이므로 이들은 아핀 함수이다. $x \in p + \operatorname{Dir} P$이면 $x - w_0 \in \operatorname{Dir} P$이므로 직교사영은 $x - w_0$을 그대로 두고([[orthogonal-projection|직교사영]]의 (4)의 (iii)),
$$
\begin{aligned}
x &= w_0 + \sum_{v \in A'} \beta_{A,v}(x)(v - w_0) \\
&= \sum_{v \in A} \beta_{A,v}(x)\,v
\end{aligned}
$$
이다. 계수의 합은 정의에 의해 $1$이다.

(ii) $x \in \operatorname{conv} A$이면 $x \in P \subseteq p + \operatorname{Dir} P$이고, $x$를 나타내는 $A$ 위의 볼록 계수는 (i)의 두 식을 만족하므로 $\beta_{A,v}(x)$와 같다. 따라서 모든 $\beta_{A,v}(x) \ge 0$이다. 거꾸로 $x \in p + \operatorname{Dir} P$이고 모든 $\beta_{A,v}(x) \ge 0$이면 $v$에 $\beta_{A,v}(x)$를 대응시키는 함수는 $A$ 위의 볼록 계수이고 $x \in \operatorname{conv} A$이다. $\operatorname{ext}(\operatorname{conv} A) = A$이므로([[extreme-point|극점]]의 (5)의 (iii)) 상대 내부의 (2)에 의해, $x \in \operatorname{relint}(\operatorname{conv} A)$인 것은 정확히 값이 모두 양수인 $A$ 위의 볼록 계수로 $x$가 쓰일 때이다. 볼록 계수의 값이 $\beta_{A,v}(x)$이므로 둘째 문장을 얻는다.

(iii) $v$에서 $1$이고 $A$의 다른 점에서 $0$인 계수는 $x = v$에서 (i)의 두 식을 만족하므로, 값이 하나로 정해진다는 것에 의해 첫 문장을 얻는다. $d \ge 1$이면 $A$에는 $v$와 다른 $w$가 있고, $v, w \in P$에서 $\beta_{A,v}$의 값이 $1$과 $0$이다. $d = 0$이면 $A = \{v\}$이고 $P = \{v\}$이다.
:::

## 예시와 반례

:::example[정사각형의 두 삼각형]
$P = [0, 1]^2$에서 $v_1 = (0, 0)$, $v_2 = (1, 0)$, $v_3 = (0, 1)$, $v_4 = (1, 1)$이고 $\omega = (2, 4, 8, 16)$이면, 크기가 $3$인 원소는 $A = \{v_1, v_2, v_3\}$과 $B = \{v_2, v_3, v_4\}$입니다. 무게중심 좌표 함수는
$$
\begin{aligned}
\beta_{A,v_1}(x) &= 1 - x_1 - x_2, \\
\beta_{A,v_2}(x) &= x_1, \\
\beta_{A,v_3}(x) &= x_2, \\
\beta_{B,v_2}(x) &= 1 - x_2, \\
\beta_{B,v_3}(x) &= 1 - x_1, \\
\beta_{B,v_4}(x) &= x_1 + x_2 - 1
\end{aligned}
$$
입니다. 점 $x = \bigl(\tfrac{3}{4}, \tfrac{1}{2}\bigr)$에서 $\beta_{A,v_1}(x) = -\tfrac{1}{4}$이므로 $x \notin \operatorname{conv} A$이고, $\beta_{B,v_2}(x) = \tfrac{1}{2}$, $\beta_{B,v_3}(x) = \tfrac{1}{4}$, $\beta_{B,v_4}(x) = \tfrac{1}{4}$이므로 $x$는 $\operatorname{conv} B$의 상대 내부에 듭니다.
:::

:::example[조각의 개수는 무게에 따라 다를 수 있다]
$\mathbb{R}^3$에서 $v_1 = e_1$, $v_2 = e_2$, $v_3 = e_3$, $v_4 = (0, 0, 0)$, $v_5 = (1, 1, 1)$의 볼록 껍질을 $P$라 합시다. $v_1 + v_2 + v_3 = 2v_4 + v_5$이고, 합이 $0$이면서 $\sum_i c_i v_i = 0$인 $c$는 $(1, 1, 1, -2, -1)$의 배수뿐입니다. 다섯 점은 모두 $P$의 극점입니다. 한 점 위의 볼록 계수들은 이 $c$ 방향의 선분을 이루므로, $\langle \omega, c \rangle \ne 0$인 $\omega$는 구별하는 무게입니다.

$\omega = (0, 0, 0, 1, 0)$이면 $\langle \omega, c \rangle = -2$이므로 계수를 $c$ 쪽으로 끝까지 밀게 되고, $\lambda_4$나 $\lambda_5$가 $0$이 됩니다. 크기가 $4$인 원소는 $\{v_1, v_2, v_3, v_4\}$와 $\{v_1, v_2, v_3, v_5\}$의 두 개입니다. $\omega = (1, 0, 0, 0, 0)$이면 $\langle \omega, c \rangle = 1$이므로 반대쪽으로 밀게 되고, $\lambda_1$, $\lambda_2$, $\lambda_3$ 가운데 하나가 $0$이 됩니다. 크기가 $4$인 원소는 선분 $\operatorname{conv}\{v_4, v_5\}$를 함께 품는 세 개입니다.
:::

:::counterexample[단체들로 이루어졌어도 순수하지 않은 모임]
$\mathbb{R}^2$에서 삼각형 $\operatorname{conv}\{(0, 0), (1, 0), (0, 1)\}$과 선분 $\operatorname{conv}\{(1, 0), (2, 0)\}$, 그리고 둘의 공집합이 아닌 면을 모두 모읍시다. 이 모임의 두 단체는 만나면 공통의 면에서 만나지만, 선분은 이 모임의 어느 삼각형의 면도 아닙니다. 이 모임의 합집합은 볼록이 아니므로 다포체가 아닙니다. (2)는 단체들이 다포체를 덮는다는 것을 써서 얻은 결론입니다.
:::

:::counterexample[방향공간 밖에서는 두 식이 성립하지 않을 수 있다]
$P = \operatorname{conv}\{(0, 0), (1, 0)\} \subseteq \mathbb{R}^2$이고 $A = \{(0, 0), (1, 0)\}$이면, 증명에서 만든 함수는 $\beta_{A,(1,0)}(x) = x_1$과 $\beta_{A,(0,0)}(x) = 1 - x_1$입니다. $x = \bigl(\tfrac{1}{2}, 1\bigr)$에서 두 값은 모두 $\tfrac{1}{2}$로 양수이지만 $x \notin \operatorname{conv} A$입니다. (4)의 (ii)에서 $x \in p + \operatorname{Dir} P$라는 조건은 뺄 수 없습니다.
:::

## 확인 질문

:::check[선분과 점]
$d = 0$일 때와 $d = 1$일 때 (1)은 무엇을 말합니까?

---

$d = 0$이면 $P = \{v_1\}$이고 $\mathcal{K} = \{\{v_1\}\}$이므로, 크기가 $1$인 원소 하나가 $P$를 덮습니다. $d = 1$이면 $P = \operatorname{conv}\{v_1, v_2\}$이고 $\mathcal{K}$에서 크기가 $2$인 원소는 $\{v_1, v_2\}$ 하나이며, 이것 하나로 $P$가 덮입니다.
:::

:::check[볼록다각형의 조각의 수]
$P \subseteq \mathbb{R}^2$이 $2$차원 다포체이고 크기가 $3$인 $\mathcal{K}$의 원소가 하나뿐입니다. $P$는 어떤 도형입니까?

---

삼각형입니다. 그 원소를 $A$라 하면 (1)에 의해 $P = \operatorname{conv} A$이고, $A$는 기하적으로 독립이고 원소가 $3$개입니다.
:::

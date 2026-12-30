---
title: 콤팩트 집합 위의 사상의 차수
title_en: "Degree of a Map on a Compact Set over a Point"
aliases: ["점 위의 차수", "콤팩트 집합 위의 차수", "가까운 정칙값", "deg(f, D, y)", "local degree", "degree over a point"]
kind: theorem
field: low-dimensional-topology
msc: ["55M25", "57R35"]
level: undergrad
summary: "콤팩트 집합 D 에서 ℝⁿ 으로 가는 매끄러운 사상 f 와, D 의 경계의 값이 아닌 점 y 에 대하여, f(x) = y 의 해를 부호를 붙여 센 정수를 정한다. y 가까이의 정칙값으로 옮겨 세어도 되고, 경계에서 y 를 피하는 변형과 경계에서의 작은 변화에 대해 달라지지 않으며, 해가 모인 조각별로 나누어 셀 수 있다."
requires: [smooth-map-on-a-subset, regular-value-of-a-smooth-map, interior-and-closure, boundary, compact-space, total-derivative, determinant-and-trace-of-linear-map, sum-over-a-finite-set, rn-identifications-and-concatenation, brouwer-degree, smooth-manifold-in-rn, oriented-manifold, orientation-of-a-vector-space, heine-borel-in-rn, connected-space, path-connected-space, sard-theorem-for-manifolds]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "§14.2, p. 238; Lemma 14.3 과 Theorem 14.4 의 증명, p. 239–240"
    checked: original
    note: "출처는 고립된 영점 둘레의 작은 구면에서 정규화한 사상의 차수를 쓰고, 공에서 작은 공들을 뺀 집합 위의 보르디즘으로 차수가 나누어 더해짐을 보인다. 이 항목은 구면 대신 공, 더 일반으로 콤팩트 집합 위에서 해를 직접 세는 수로 같은 일을 한다. 작은 공들의 차수를 더하는 걸음이 (5)에 해당한다. 증명은 보르디즘 대신 브라우어 차수의 (2)를 쓴다."
  - ref: allcock-shivkumar-differential-topology
    loc: "§2.7, Definition 2.7.10 뒤의 문단들, p. 37–38"
    checked: original
    note: "고립된 고정점을 둘러싼 구면에서의 차수가, 사상을 조금 고쳐 얻은 고정점들을 둘러싼 작은 구면에서의 차수의 합과 같다는 것을 보인다. (5)와 같은 셈을 구면에서 한 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
매끄러운 사상은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]], 정칙값은 [[regular-value-of-a-smooth-map|정칙점과 정칙값]]의 것이다. $\operatorname{Int} D$는 [[interior-and-closure|내부와 폐포]], $\partial D$는 [[boundary|위상공간에서의 경계]], 콤팩트는 [[compact-space|콤팩트 공간]], 전미분 $Df(x)$는 [[total-derivative|전미분]], $\det$는 [[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]], 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이고 공집합 위의 합은 $0$이다. $te_1 \frown x$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 것이다. $0$이 아닌 실수 $c$의 부호를 $\operatorname{sgn} c$로 쓴다. 곧 $c > 0$이면 $1$, $c < 0$이면 $-1$이다.

$n$은 자연수이고, $D \subseteq \mathbb{R}^n$은 콤팩트 집합이며, $f : D \to \mathbb{R}^n$은 매끄럽고, $y \in \mathbb{R}^n$은 모든 $x \in \partial D$에서 $f(x) \ne y$이다. $D$의 모양에는 다른 가정이 없다. $\partial D$는 $D$에 포함되고, $\operatorname{Int} D$는 공집합이어도 된다.

**가까운 정칙값.** $y' \in \mathbb{R}^n$이 $\operatorname{Int} D$로 제한한 사상 $f|_{\operatorname{Int} D} : \operatorname{Int} D \to \mathbb{R}^n$의 정칙값이고, 모든 $x \in \partial D$에서
$$
\lVert y' - y \rVert < \lVert f(x) - y \rVert
$$
이면 $y'$을 $(f, D, y)$의 **가까운 정칙값**이라 하자.

1. (잘 정해진다) 가까운 정칙값이 있다. $y'$이 가까운 정칙값이면 $f(x) = y'$인 $x \in D$는 모두 $\operatorname{Int} D$에 들고 유한 개이며, 그 점에서 $\det Df(x) \ne 0$이다. 정수
   $$
   \sum_{x \in D,\ f(x) = y'} \operatorname{sgn} \det Df(x)
   $$
   는 가까운 정칙값 $y'$을 고르는 데 따르지 않는다.

**점 위의 차수.** (1)의 정수를 $y$ 위에서의 $f : D \to \mathbb{R}^n$의 **차수**라 하고 $\deg(f, D, y)$로 쓴다. $D$를 포함하는 집합에서 정한 매끄러운 $f$에 대해서도 $\deg(f|_D, D, y)$를 $\deg(f, D, y)$로 줄여 쓴다. $D = \emptyset$이면 $\deg(f, D, y) = 0$이다.

2. (옮기기와 국소 상수)
   - (i) $y$ 자신이 $f|_{\operatorname{Int} D}$의 정칙값이면 $\deg(f, D, y)$는 $f(x) = y$인 $x \in D$에서의 $\operatorname{sgn} \det Df(x)$의 합이다.
   - (ii) $x$에서의 값이 $f(x) - y$인 사상 $f - y$에 대하여 $\deg(f, D, y) = \deg(f - y, D, 0_{\mathbb{R}^n})$이다.
   - (iii) $z \in \mathbb{R}^n$이고 모든 $x \in \partial D$에서 $\lVert z - y \rVert < \lVert f(x) - y \rVert$이면 $\deg(f, D, z) = \deg(f, D, y)$이다.
3. (호모토피) $F : \{te_1 \frown x : 0 \le t \le 1,\ x \in D\} \to \mathbb{R}^n$이 매끄럽고, $0 \le t \le 1$인 모든 $t$와 모든 $x \in \partial D$에서 $F(te_1 \frown x) \ne y$라 하자. $h_t(x) = F(te_1 \frown x)$로 정한 $h_t : D \to \mathbb{R}^n$에 대하여 $\deg(h_0, D, y) = \deg(h_1, D, y)$이다.
4. (경계에서의 값으로 정해진다) $g : D \to \mathbb{R}^n$이 매끄럽고 모든 $x \in \partial D$에서
   $$
   \lVert f(x) - g(x) \rVert < \lVert f(x) - y \rVert
   $$
   이면, 모든 $x \in \partial D$에서 $g(x) \ne y$이고 $\deg(g, D, y) = \deg(f, D, y)$이다. 특히 $\partial D$에서 $f = g$이면 두 차수는 같다.
5. (잘라내기) $r$이 자연수이고 $D_1, \dots, D_r \subseteq D$가 서로 만나지 않는 콤팩트 집합이며, 어느 $\operatorname{Int} D_i$에도 들지 않는 모든 $x \in D$에서 $f(x) \ne y$라 하자. 그러면 $\deg(f, D_i, y)$가 모두 정해지고
   $$
   \begin{aligned}
   &\deg(f, D, y) \\
   &= \deg(f, D_1, y) + \cdots \\
   &\quad + \deg(f, D_r, y)
   \end{aligned}
   $$
   이다.
6. (해가 있을 조건) $\deg(f, D, y) \ne 0$이면 $f(x) = y$인 $x \in \operatorname{Int} D$가 있다.
7. (부호를 바꾸기) $\deg(-f, D, -y) = (-1)^n \deg(f, D, y)$이다.
8. ($n = 1$) $a < b$이고 $D = \{te_1 : a \le t \le b\}$이며 $f(te_1) = u(t)e_1$, $y = ce_1$이라 하자. $u(a) \ne c$, $u(b) \ne c$이고
   $$
   \begin{aligned}
   &\deg(f, D, y) \\
   &= \tfrac{1}{2}\bigl(\operatorname{sgn}(u(b) - c) \\
   &\qquad - \operatorname{sgn}(u(a) - c)\bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
Let $D \subseteq \mathbb{R}^n$ be compact, $f : D \to \mathbb{R}^n$ smooth and $y \notin f(\partial D)$, where $\partial D$ is the topological boundary. Call $y'$ a nearby regular value if it is a regular value of $f|_{\operatorname{Int} D}$ and $\lVert y' - y \rVert < \lVert f(x) - y \rVert$ for all $x \in \partial D$.

1. Nearby regular values exist, have finitely many preimages in $D$, all interior, and the sum of the signs of $\det Df(x)$ over the preimages does not depend on $y'$. This integer is $\deg(f, D, y)$.
2. If $y$ is itself a regular value one may count over $y$; $\deg(f, D, y) = \deg(f - y, D, 0)$; and the degree is unchanged under small moves of $y$.
3. It is invariant under smooth homotopies that avoid $y$ on $\partial D$.
4. If $\lVert f - g \rVert < \lVert f - y \rVert$ on $\partial D$, then $f$ and $g$ have the same degree over $y$.
5. If $D_1, \dots, D_r \subseteq D$ are disjoint compact sets whose interiors contain all solutions of $f(x) = y$, the degree is the sum of the degrees over the $D_i$.
6. If the degree is nonzero, $f(x) = y$ has a solution in $\operatorname{Int} D$.
7. $\deg(-f, D, -y) = (-1)^n \deg(f, D, y)$.
8. For $n = 1$ and an interval, the degree is half the difference of the signs of $u - c$ at the two ends.
:::

## 직관

방 안에 드나든 사람의 수를 출입문에서만 세어 안다고 해 봅시다. 방 안에서 무슨 일이 있었는지 보지 않아도, 문을 지난 사람의 수를 들어온 쪽은 더하고 나간 쪽은 빼면 안에 남은 수가 나옵니다. 여기의 차수도 그렇습니다. 방정식 $f(x) = y$의 해를 $D$ 안에서 부호를 붙여 세는데, 그 답은 $D$의 경계에서의 $f$의 값만으로 정해집니다((4)).

앞에서 배운 브라우어 차수는 콤팩트 다양체에서 출발하는 사상의 것이었습니다. 이번에는 정의역에 가장자리가 있습니다. $f$를 조금씩 변형할 때 해가 움직이다가 가장자리로 빠져나가면 센 값이 달라집니다. 그래서 변형하는 동안 가장자리에서 $f$의 값이 $y$가 되지 않는다는 조건이 필요하고, 그 조건만 있으면 해는 안에서 짝을 지어 생기거나 사라질 뿐이므로 부호의 합은 그대로입니다.

$y$가 정칙값이 아니면 해가 겹치거나 무한히 많을 수 있어 바로 셀 수 없습니다. 이때는 $y$를 아주 조금 옮겨 정칙값 $y'$에서 셉니다. 얼마나 옮겨도 되는지는 가장자리가 정해 줍니다. $y$에서 가장자리의 상까지의 거리보다 적게 옮기면 됩니다.

## 증명

:::idea
두 가까운 정칙값을 잇는 선분은 $f(\partial D)$를 만나지 않는다. 그래서 과녁을 선분을 따라 옮기는 호모토피에서 해의 집합은 $D$의 안쪽에 갇혀 콤팩트이고, [[brouwer-degree|브라우어 차수]]의 (2)를 콤팩트가 아닌 다양체 $\operatorname{Int} D$에 쓸 수 있다. 나머지는 모두 같은 방법으로 해를 가두고 알맞은 정칙값 하나에서 세는 것이다.
:::

:::hint
$y'$과 $y''$이 $\lVert y' - y \rVert < \lVert f(x) - y \rVert$와 $\lVert y'' - y \rVert < \lVert f(x) - y \rVert$를 만족하면, 두 점을 잇는 선분 위의 점도 같은 부등식을 만족하는가?
:::

:::hint
$\operatorname{Int} D$는 콤팩트가 아니다. 그래도 $\{te_1 \frown x : 0 \le t \le 1,\ x \in \operatorname{Int} D,\ F(te_1 \frown x) = y\}$가 콤팩트인 까닭은 무엇인가?
:::

:::proof
$\operatorname{Int} D$는 $\mathbb{R}^n$의 열린집합이므로 $n$차원 다양체이다([[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 (1)의 (i)). $\operatorname{Int} D$와 $\mathbb{R}^n$에 [[oriented-manifold|방향이 있는 다양체]]의 (4)의 표준 방향을 주면, $x \in \operatorname{Int} D$에서 $Df(x)$가 가역일 때 $\operatorname{sgn} d_x(f|_{\operatorname{Int} D}) = \operatorname{sgn} \det Df(x)$이다([[orientation-of-a-vector-space|벡터공간의 방향]]의 (5)의 (iii)). $D$는 닫혀 있으므로 $\partial D = D - \operatorname{Int} D$이고, $\partial D$는 닫힌집합이며 유계이므로 콤팩트이다([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)). $K \subseteq \mathbb{R}^n$에 대하여 $Z_K = \{te_1 \frown x : 0 \le t \le 1,\ x \in K\}$로 쓴다. $Z_D$와 $Z_{\partial D}$도 닫혀 있고 유계이므로 콤팩트이다.

$\partial D = \emptyset$이면 $D$는 $\mathbb{R}^n$에서 열린집합이면서 닫힌집합이다. $\mathbb{R}^n$은 [[connected-space|연결]]이고($\mathbb{R}^n$은 두 점을 선분으로 이을 수 있어 [[path-connected-space|경로연결]]이다) 콤팩트가 아니므로 $D = \emptyset$이고, 아래의 모든 합은 공집합 위의 합이라 (1)–(7)의 등식의 양쪽이 $0$이다. 이제 $\partial D \ne \emptyset$이라 하고
$$
\mu = \min_{x \in \partial D} \lVert f(x) - y \rVert > 0
$$
으로 둔다. 최솟값은 하이네–보렐 정리의 (4)에 의해 있다. 가까운 정칙값의 부등식은 $\lVert y' - y \rVert < \mu$와 같다.

**호모토피 보조정리.** $F : Z_D \to \mathbb{R}^n$이 매끄럽고 $Z_{\partial D}$에서 $q \in \mathbb{R}^n$을 값으로 갖지 않으며, $q$가 $h_0|_{\operatorname{Int} D}$와 $h_1|_{\operatorname{Int} D}$ 모두의 정칙값이라 하자. 그러면 $h_0(x) = q$인 $x \in D$와 $h_1(x) = q$인 $x \in D$는 각각 유한 개이고 $\operatorname{Int} D$에 들며, 부호의 합이 같다.

*증명.* $F(te_1 \frown x) = q$인 점 전체의 집합 $A \subseteq Z_D$는 콤팩트 집합 $Z_D$에서 닫혀 있으므로 콤팩트이고, 가정에 의해 $A \subseteq Z_{\operatorname{Int} D}$이다. 따라서 $A$는 $F$를 $Z_{\operatorname{Int} D}$로 제한한 매끄러운 호모토피의 $q$의 역상이고 콤팩트이다. 브라우어 차수의 (2)를 $M = \operatorname{Int} D$, $P = \mathbb{R}^n$에 쓰면 된다.

**(1).** *있다.* [[sard-theorem-for-manifolds|정칙값은 조밀하다]]의 (3)에 의해 $f|_{\operatorname{Int} D}$의 정칙값이 $\lVert y' - y \rVert < \mu$인 곳에 있다. *유한하다.* $y'$이 가까운 정칙값이면 $\partial D$에서 $f \ne y'$이다. $\lVert f(x) - y' \rVert \ge \mu - \lVert y' - y \rVert > 0$이기 때문이다. $F(te_1 \frown x) = f(x)$에 보조정리를 쓰면 $f(x) = y'$인 $x$는 유한 개이고 $\operatorname{Int} D$에 든다. $y'$이 정칙값이므로 그 점에서 $Df(x)$는 전사이고 가역이다. *무관하다.* $y'$, $y''$이 가까운 정칙값이라 하고
$$
\begin{aligned}
&F(te_1 \frown x) \\
&\quad = f(x) - (1 - t)y' - ty''
\end{aligned}
$$
으로 정한다. $0 \le t \le 1$이면 $q_t = (1 - t)y' + ty''$은
$$
\begin{aligned}
&\lVert q_t - y \rVert \\
&\quad \le (1 - t)\lVert y' - y \rVert \\
&\qquad + t\lVert y'' - y \rVert < \mu
\end{aligned}
$$
이므로 $x \in \partial D$에서 $f(x) \ne q_t$이다. $F$는 $Z_{\partial D}$에서 영벡터를 값으로 갖지 않고, $0_{\mathbb{R}^n}$은 $f - y'$과 $f - y''$을 $\operatorname{Int} D$로 제한한 사상의 정칙값이다. $f - y'$의 전미분은 $f$의 전미분과 같으므로 보조정리가 두 합이 같음을 준다.

**(2).** (i) $y' = y$가 가까운 정칙값이다. (ii) $y'$이 $(f, D, y)$의 가까운 정칙값인 것은 정확히 $y' - y$가 $(f - y, D, 0_{\mathbb{R}^n})$의 가까운 정칙값일 때이고, 해와 전미분은 같다. (iii) $\lVert z - y \rVert < \mu$이고, $x \in \partial D$이면 $\lVert f(x) - z \rVert \ge \mu - \lVert z - y \rVert > 0$이다. $\lVert y' - z \rVert < \mu - \lVert z - y \rVert$인 $f|_{\operatorname{Int} D}$의 정칙값 $y'$을 잡으면, $y'$은 $(f, D, z)$의 가까운 정칙값이고 $\lVert y' - y \rVert < \mu$이므로 $(f, D, y)$의 가까운 정칙값이기도 하다. 두 차수는 같은 합이다.

**(3).** $h_0$과 $h_1$은 매끄럽고 $\partial D$에서 $y$를 값으로 갖지 않는다. $\lVert F - y \rVert$는 콤팩트 집합 $Z_{\partial D}$에서 양수인 최솟값 $\mu'$을 갖는다. 정칙값은 조밀하다의 (5)에 의해 $h_0|_{\operatorname{Int} D}$와 $h_1|_{\operatorname{Int} D}$ 모두의 정칙값 $q$가 $\lVert q - y \rVert < \mu'$인 곳에 있다. $q$는 $(h_0, D, y)$와 $(h_1, D, y)$의 가까운 정칙값이고, $F$는 $Z_{\partial D}$에서 $q$를 값으로 갖지 않는다. 보조정리에 의해 $q$에서 센 두 합은 같다.

**(4).** $F(te_1 \frown x) = (1 - t)f(x) + tg(x)$로 정한 $F : Z_D \to \mathbb{R}^n$은 매끄럽고, $x \in \partial D$에서
$$
\begin{aligned}
&\lVert F(te_1 \frown x) - y \rVert \\
&\quad \ge \lVert f(x) - y \rVert - t\lVert f(x) - g(x) \rVert \\
&\quad > 0
\end{aligned}
$$
이다. $t = 1$로 두면 $g(x) \ne y$이고, (3)이 두 차수가 같음을 준다.

**(5).** $K$를 어느 $\operatorname{Int} D_i$에도 들지 않는 $D$의 점 전체의 집합이라 하자. $K$는 닫혀 있고 유계이므로 콤팩트이고 $f$는 $K$에서 $y$를 값으로 갖지 않는다. $\operatorname{Int} D_i$는 $D$에 포함된 열린집합이므로 $\operatorname{Int} D_i \subseteq \operatorname{Int} D$이고, 따라서 $\partial D \subseteq K$이다. 또 $x \in \partial D_i$이면 $x \in D_i$이고 $x \notin \operatorname{Int} D_i$이며, $j \ne i$이면 $D_i \cap D_j = \emptyset$이므로 $x \notin \operatorname{Int} D_j$이다. 곧 $\partial D_i \subseteq K$이고 $\deg(f, D_i, y)$가 정해진다.

$\partial D \ne \emptyset$이므로 $K \ne \emptyset$이다. $\eta = \min_{x \in K} \lVert f(x) - y \rVert > 0$으로 두고, $f|_{\operatorname{Int} D}$의 정칙값 $y'$을 $\lVert y' - y \rVert < \eta$인 곳에서 잡는다. $y'$은 $f|_{\operatorname{Int} D_i}$의 정칙값이기도 하고, $(f, D, y)$와 모든 $(f, D_i, y)$의 가까운 정칙값이다. $f(x) = y'$인 $x \in D$는 $K$에 들지 않으므로 정확히 하나의 $\operatorname{Int} D_i$에 든다. $y'$에서 센 합을 이 조각들로 나누면([[sum-over-a-finite-set|유한집합 위의 합]]의 (6)) 주장이 된다.

**(6).** 그런 $x$가 없다고 하자. $\partial D$에서 $f \ne y$이므로 $D$의 모든 점에서 $f(x) \ne y$이다. 그러면 $y$는 $f|_{\operatorname{Int} D}$의 정칙값이고 (2)의 (i)의 합은 공집합 위의 합이므로 차수는 $0$이다.

**(7).** $y'$이 $(f, D, y)$의 가까운 정칙값이면 $-y'$은 $(-f, D, -y)$의 가까운 정칙값이고, 해는 같으며 $\det D(-f)(x) = (-1)^n \det Df(x)$이다(선형사상의 행렬식과 대각합의 (5)).

**(8).** $D$의 내부는 $\{te_1 : a < t < b\}$이고 $\partial D = \{ae_1, be_1\}$이다. $\partial D$에서 $f \ne y$이므로 $u(a) \ne c$, $u(b) \ne c$이다. $s = (u(b) - u(a))(b - a)^{-1}$로 두고 $g(te_1) = \bigl(u(a) + s(t - a)\bigr)e_1$로 정하면 $g$는 $\partial D$에서 $f$와 같으므로 (4)에 의해 $\deg(f, D, y) = \deg(g, D, y)$이다. $g$의 전미분은 $s$를 곱하는 것이고 그 행렬식은 $s$이다.

$u(a) - c$와 $u(b) - c$의 부호가 같으면 $g$의 값은 $ce_1$이 되지 않으므로 (6)에 의해 차수는 $0$이고, 오른쪽도 $0$이다. 부호가 다르면 $s \ne 0$이고 $g(te_1) = ce_1$인 $t$가 $a$와 $b$ 사이에 정확히 하나 있으므로 (2)의 (i)에 의해 차수는 $\operatorname{sgn} s$이다. $u(a) < c < u(b)$이면 $1$이고 $u(b) < c < u(a)$이면 $-1$이므로 오른쪽과 같다.
:::

## 예시와 반례

:::example[제곱하는 사상과 접는 사상]
$D$를 평면의 닫힌 단위원판이라 합시다. 평면의 점을 복소수로 보고 $f(z) = z^2$, $y = 0$이라 하면, $y$는 정칙값이 아닙니다. $\tfrac{1}{4}$로 옮겨 세면 해는 $\tfrac{1}{2}$, $-\tfrac{1}{2}$ 두 개이고 $\det Df(z) = 4|z|^2 > 0$이므로 차수는 $2$입니다. 겹친 해 $0$이 두 개로 풀린 것입니다.

$g(x) = (x_1^2, x_2)$는 평면을 반으로 접는 사상입니다. $y = (\tfrac{1}{4}, 0)$의 해는 $(\tfrac{1}{2}, 0)$과 $(-\tfrac{1}{2}, 0)$이고 $\det Dg(x) = 2x_1$이므로 부호는 $1$과 $-1$, 차수는 $0$입니다. (6)을 거꾸로 읽을 수 없다는 것도 여기서 보입니다. 차수가 $0$이어도 해는 있을 수 있습니다.
:::

:::example[내부가 공집합인 $D$]
$D$가 평면 안의 선분이면 $\operatorname{Int} D = \emptyset$이고 $\partial D = D$입니다. 조건 "$\partial D$에서 $f(x) \ne y$"는 $D$ 전체에서 $f(x) \ne y$라는 뜻이고 차수는 언제나 $0$입니다. $D$에 아무 모양이나 허락해도 정의가 무너지지 않는 것은 이런 경우에 셀 것이 없기 때문입니다.
:::

:::counterexample[경계의 값인 $y$에서는 셀 수 없다]
$n = 1$이고 $D = \{te_1 : 0 \le t \le 1\}$이며 $f$가 포함사상이라 합시다. $y = 0$은 경계점 $0$에서의 값입니다. $y$ 가까이의 정칙값 $\tfrac{1}{100}$에서 세면 $1$이고 $-\tfrac{1}{100}$에서 세면 $0$입니다. 두 값 사이를 지날 때 해가 $D$의 끝으로 빠져나갑니다. $y \notin f(\partial D)$라는 가정이 막는 것이 이것입니다.
:::

## 확인 질문

:::check[(1)의 증명에서 $D$가 콤팩트라는 것은 어디에 쓰이는가?]
두 곳입니다. $\partial D$가 콤팩트여서 $\mu > 0$인 최솟값이 있고, $Z_D$가 콤팩트여서 호모토피의 해의 집합이 콤팩트입니다. 뒤의 것이 없으면 해가 멀리 달아날 수 있습니다. 예컨대 $D = \mathbb{R}$에서 $\arctan t$는 경계가 공집합인데 $0$ 위에는 해가 하나, $2$ 위에는 해가 없습니다.
:::

:::check[$D$가 닫힌 공이고 $\partial D$에서 $f(x) = x$이면 $f(D)$는 $D$를 포함하는가?]
그렇습니다. $y$가 공의 안쪽의 점이면 (4)에 의해 $\deg(f, D, y)$는 항등사상의 차수 $1$과 같고, (6)에 의해 $f(x) = y$인 $x$가 있습니다. $y \in \partial D$이면 $f(y) = y$입니다.
:::

---
title: 단순 닫힌 곡선의 안쪽과 바깥쪽의 예
title_en: Examples of Insides and Outsides
aliases: [볼록집합의 경계는 단순 닫힌 곡선, 원의 안쪽, 삼각형의 안쪽, 직사각형의 안쪽, 리마송과 감는 수, inside of a circle, inside of a triangle, boundary of a convex set is a Jordan curve, limaçon]
kind: proposition
field: topology
msc: ["54D05", "57N05"]
level: undergrad
summary: 평면의 콤팩트 집합 K 의 모든 점을 어떤 열린 원판의 모든 점과 선분으로 이을 때 선분이 K 를 벗어나지 않으면, K 의 경계는 단순 닫힌 곡선이고 안쪽은 K 의 내부, 바깥쪽은 K 의 여집합이다. 이것으로 원, 직사각형, 삼각형과 볼록하지 않은 오각형 하나의 안쪽을 구한다. 감는 수가 2 인 점이 있어 단순 닫힌 곡선을 매개화하지 않는 연속 경로 리마송도 본다.
requires: [simple-closed-curve, jordan-curve-theorem, winding-number-of-a-simple-closed-curve, circle-from-interval, fundamental-group-of-circle, winding-number, compact-subsets-of-complex-plane, properties-of-winding-number, examples-of-rotation-index]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "4.7절, Theorem 4.7.3 뒤의 정의 (p.118); 4.1절, Exercise 4.1.6 (p.96)"
    checked: original
    note: "출처는 단순 닫힌 경로의 여집합의 유계인 성분을 interior, 유계가 아닌 성분을 exterior 라 부른다. 이 항목은 원, 직사각형, 삼각형, 오각형에서 그 두 성분이 무엇인지를 직접 구한다. Exercise 4.1.6 은 원의 안쪽 점에서 원의 감는 수가 1 이고 바깥쪽 점에서 0 임을 보이는 문제이고, 이 항목의 (2)의 (i)과 이어진다."
  - ref: petrunin-curves-and-surfaces
    loc: "2 Length, E Convex curves, p.20, length-new.tex:277–278"
    checked: original
    note: "출처는 볼록한 영역을 둘러싸는 단순한 평면 곡선을 convex curve 라 부른다. 이 항목의 (1)의 마지막 문장은 콤팩트하고 내부가 공집합이 아닌 볼록집합에서 출발해 그 경계가 단순 닫힌 곡선임을 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
[[simple-closed-curve|단순 닫힌 곡선]] $\mathcal{J}$의 안쪽 $\operatorname{ins}(\mathcal{J})$와 바깥쪽 $\operatorname{outs}(\mathcal{J})$는 [[jordan-curve-theorem|조르당 곡선 정리]], "반시계 방향으로 돈다"는 [[winding-number-of-a-simple-closed-curve|단순 닫힌 곡선의 감는 수]]의 것이다. $e$는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 함수, $\eta_1$은 [[fundamental-group-of-circle|원의 기본군]]의 닫힌 연속 경로이다. 실수 $x$, $y$에 대하여 $x + yi$는 실수부가 $x$이고 허수부가 $y$인 복소수이다.

1. (원판의 모든 점에서 보이는 집합) $K$는 $\mathbb{C}$의 공집합이 아닌 콤팩트 부분집합이고, $c \in \mathbb{C}$와 실수 $\rho > 0$이 있어 모든 $w \in K$, $z \in B(c, \rho)$, $0 \le t \le 1$에서 $(1 - t)z + tw \in K$라 하자. 그러면 $\mathcal{J} = \partial K$는 단순 닫힌 곡선이고
   $$
   \begin{aligned}
   \operatorname{ins}(\mathcal{J}) &= \operatorname{Int} K, \\
   \operatorname{outs}(\mathcal{J}) &= \mathbb{C} - K
   \end{aligned}
   $$
   이며 $c \in \operatorname{ins}(\mathcal{J})$이다. $u \in \mathbb{T}$마다 $c + \tau u \in K$인 실수 $\tau \ge 0$ 가운데 가장 큰 $\tau(u)$가 있고, $s \in [0, 1]$에서의 값이 $c + \tau(e(s))\,e(s)$인 연속 경로는 $\mathcal{J}$를 반시계 방향으로 도는 매개화이다. 특히 $K$가 콤팩트이고 내부가 공집합이 아니며 $K$의 모든 두 점을 잇는 선분이 $K$에 포함되면 $\partial K$는 단순 닫힌 곡선이고, 그 안쪽은 $\operatorname{Int} K$, 바깥쪽은 $\mathbb{C} - K$이다.
2. (원, 직사각형, 삼각형)
   - (i) $c \in \mathbb{C}$이고 $r > 0$이면 원 $\{z : |z - c| = r\}$는 단순 닫힌 곡선이고, 안쪽은 $B(c, r)$, 바깥쪽은 $\{z : |z - c| > r\}$이다. $c + r\eta_1$은 이 원을 반시계 방향으로 돈다.
   - (ii) $a < b$, $c < d$인 실수에 대하여 직사각형 $\{x + yi : a \le x \le b,\ c \le y \le d\}$의 네 변의 합집합은 단순 닫힌 곡선이고, 안쪽은 $\{x + yi : a < x < b,\ c < y < d\}$이다.
   - (iii) $p$, $q$, $r$가 한 직선 위에 있지 않은 복소수이면, 곧 $p \ne q$이고 $(r - p)/(q - p)$가 실수가 아니면, $p$와 $q$, $q$와 $r$, $r$와 $p$를 잇는 세 선분의 합집합은 단순 닫힌 곡선이고, 그 안쪽은 $0 < x$, $0 < y$, $x + y < 1$인 실수 $x$, $y$에 대하여 $p + x(q - p) + y(r - p)$의 꼴인 점 전체의 집합이다.
3. (볼록하지 않은 오각형) $0$, $4$, $4 + 3i$, $2 + i$, $3i$를 이 차례로 잇고 마지막에 $3i$와 $0$을 잇는 다섯 선분의 합집합은 단순 닫힌 곡선이고, 그 안쪽은
   $$
   \begin{aligned}
   \{x + yi : {}&0 < x < 4, \\
   &0 < y < 1 + |x - 2|\}
   \end{aligned}
   $$
   이다. 특히 $2 + \tfrac{1}{2}i$는 안쪽에, $2 + 2i$는 바깥쪽에 있다.
4. (리마송) $s \in [0, 1]$에서의 값이
   $$
   \gamma(s) = \bigl(\tfrac{1}{2} + \cos 2\pi s\bigr)\,e(s)
   $$
   인 함수 $\gamma$는 $\gamma(0) = \gamma(1)$인 연속 경로이고 $W(\gamma, \tfrac{1}{4}) = 2$, $W(\gamma, 1) = 1$, $W(\gamma, 3) = 0$이다. 따라서 $\gamma$는 어떤 단순 닫힌 곡선의 매개화도 아니다.
:::

:::english
The inside $\operatorname{ins}(\mathcal{J})$ and the outside $\operatorname{outs}(\mathcal{J})$ of a simple closed curve $\mathcal{J}$ are those of the Jordan curve theorem, and "runs counterclockwise" is as in the entry on winding numbers of simple closed curves. The function $e$ is that of the entry on the circle as an interval with its ends glued, and $\eta_1$ is the loop of the entry on the fundamental group of the circle. For reals $x$, $y$, $x + yi$ is the complex number with real part $x$ and imaginary part $y$.

1. (Sets seen from every point of a disk) Let $K$ be a nonempty compact subset of $\mathbb{C}$, and suppose there are $c \in \mathbb{C}$ and a real $\rho > 0$ with $(1 - t)z + tw \in K$ for all $w \in K$, $z \in B(c, \rho)$ and $0 \le t \le 1$. Then $\mathcal{J} = \partial K$ is a simple closed curve,
   $$
   \begin{aligned}
   \operatorname{ins}(\mathcal{J}) &= \operatorname{Int} K, \\
   \operatorname{outs}(\mathcal{J}) &= \mathbb{C} - K,
   \end{aligned}
   $$
   and $c \in \operatorname{ins}(\mathcal{J})$. For each $u \in \mathbb{T}$ there is a largest real $\tau \ge 0$ with $c + \tau u \in K$, written $\tau(u)$, and the path whose value at $s \in [0, 1]$ is $c + \tau(e(s))\,e(s)$ is a parametrization that runs counterclockwise around $\mathcal{J}$. In particular, if $K$ is compact with nonempty interior and contains the segment joining any two of its points, then $\partial K$ is a simple closed curve, its inside is $\operatorname{Int} K$ and its outside is $\mathbb{C} - K$.
2. (Circles, rectangles, triangles)
   - (i) If $c \in \mathbb{C}$ and $r > 0$, the circle $\{z : |z - c| = r\}$ is a simple closed curve, its inside is $B(c, r)$ and its outside is $\{z : |z - c| > r\}$. The path $c + r\eta_1$ runs counterclockwise around it.
   - (ii) For reals $a < b$ and $c < d$, the union of the four sides of the rectangle $\{x + yi : a \le x \le b,\ c \le y \le d\}$ is a simple closed curve, and its inside is $\{x + yi : a < x < b,\ c < y < d\}$.
   - (iii) If $p$, $q$, $r$ are complex numbers not on one line, that is, $p \ne q$ and $(r - p)/(q - p)$ is not real, then the union of the three segments joining $p$ and $q$, $q$ and $r$, and $r$ and $p$ is a simple closed curve, and its inside is the set of all points of the form $p + x(q - p) + y(r - p)$ with reals $0 < x$, $0 < y$, $x + y < 1$.
3. (A nonconvex pentagon) The union of the five segments joining $0$, $4$, $4 + 3i$, $2 + i$, $3i$ in this order and finally $3i$ and $0$ is a simple closed curve, and its inside is
   $$
   \begin{aligned}
   \{x + yi : {}&0 < x < 4, \\
   &0 < y < 1 + |x - 2|\}.
   \end{aligned}
   $$
   In particular, $2 + \tfrac{1}{2}i$ is inside and $2 + 2i$ is outside.
4. (A limaçon) The function $\gamma$ whose value at $s \in [0, 1]$ is
   $$
   \gamma(s) = \bigl(\tfrac{1}{2} + \cos 2\pi s\bigr)\,e(s)
   $$
   is a path with $\gamma(0) = \gamma(1)$, and $W(\gamma, \tfrac{1}{4}) = 2$, $W(\gamma, 1) = 1$, $W(\gamma, 3) = 0$. Hence $\gamma$ is not a parametrization of any simple closed curve.
:::

## 직관

방 한가운데의 작은 깔개를 생각합시다. 깔개 위의 어디에 서도 방의 모든 곳이 보이면, 깔개 가운데 서서 한 바퀴 돌며 벽까지의 거리를 재면 됩니다. 방향마다 벽이 정확히 한 번 나타나고, 거리는 방향에 따라 갑자기 뛰지 않습니다. 그래서 벽은 한 바퀴를 도는 단순 닫힌 곡선이고, 벽보다 가까운 곳이 안쪽, 먼 곳이 바깥쪽입니다. 이것이 (1)입니다.

깔개의 한가운데 한 점에서만 모든 곳이 보이는 방에서는 거리가 뛸 수 있습니다. 벽이 시선과 나란한 데가 있을 수 있기 때문입니다. 깔개에 넓이가 있다는 조건이 이것을 막습니다.

모든 방이 이렇지는 않습니다. 복도가 꺾인 방에서는 모든 곳을 볼 수 있는 자리가 없을 수 있고, 그런 곡선의 안쪽은 (1)로 구할 수 없습니다.

## 증명

:::idea
$c$에서 나가는 방향마다 $K$를 벗어나는 거리 $\tau(u)$를 재고 $\tau$가 연속임을 보입니다. 그러면 $\partial K$는 원 $\mathbb{T}$의 단사인 연속인 상이고, 내부와 여집합이 각각 연결이므로 조르당 곡선 정리의 두 성분이 됩니다. (2)와 (3)은 $K$를 정하고 (1)의 조건을 확인하는 것입니다. (4)는 $\gamma - a$를 $z = e(s)$의 이차식으로 쓰고 인수분해합니다.
:::

:::hint
$w = c + \tau(u)u$와 원판 $B(c, \rho)$의 점들을 이은 선분들은 $c$와 $w$ 사이의 점 둘레를 덮습니까?
:::

:::hint
(4)에서 $\cos 2\pi s = \tfrac{1}{2}(z + z^{-1})$입니다. $2(\gamma(s) - a)$를 $z$의 다항식으로 쓰십시오.
:::

:::proof
**(1).** $w \in K$를 하나 잡고 $t = 0$으로 두면 $B(c, \rho) \subseteq K$이다. $u \in \mathbb{T}$라 하자. $\{\tau \ge 0 : c + \tau u \in K\}$는 $\mathbb{R}$의 닫힌집합이고 유계이며 $0$을 원소로 가지므로 최댓값 $\tau(u)$를 갖는다. $0 \le \tau < \rho$이면 $c + \tau u \in K$이므로 $\rho \le \tau(u)$이다.

*방향마다의 모양.* $0 \le \tau < \tau(u)$이면 $c + \tau u \in \operatorname{Int} K$이다. 실제로 $w = c + \tau(u)u \in K$, $t = \tau/\tau(u) \in [0, 1)$로 두면 $\{(1 - t)z + tw : z \in B(c, \rho)\}$는 $K$에 포함되고, 이것은 중심이 $(1 - t)c + tw = c + \tau u$이고 반지름이 $(1 - t)\rho > 0$인 열린 공이다. $\tau > \tau(u)$이면 $c + \tau u \notin K$이다. 따라서 $c + \tau(u)u$는 $K$에 들지만 $K$ 밖의 점이 얼마든지 가까이 있어 내부에 들지 않는다. $c$가 아닌 모든 점은 $\tau > 0$, $u \in \mathbb{T}$에 대하여 $c + \tau u$의 꼴로 정확히 한 가지로 쓰이고, $c \in \operatorname{Int} K$이다. $K$는 닫힌집합이므로 $\partial K = K - \operatorname{Int} K$이고, 정리하면
$$
\begin{aligned}
\operatorname{Int} K &= \{c + \tau u : 0 \le \tau < \tau(u)\}, \\
\partial K &= \{c + \tau(u)u\}, \\
\mathbb{C} - K &= \{c + \tau u : \tau > \tau(u)\}
\end{aligned}
$$
이다. 세 식에서 $u$는 $\mathbb{T}$의 모든 원소이다.

*$\tau$는 연속이다.* $u_0 \in \mathbb{T}$이고 $0 < \varepsilon < \tau(u_0)$라 하자. $c + (\tau(u_0) - \varepsilon)u_0$은 열린집합 $\operatorname{Int} K$에 들고 $c + (\tau(u_0) + \varepsilon)u_0$은 열린집합 $\mathbb{C} - K$에 든다. 따라서 실수 $\delta > 0$이 있어 $|u - u_0| < \delta$인 모든 $u \in \mathbb{T}$에서 $c + (\tau(u_0) - \varepsilon)u \in \operatorname{Int} K$이고 $c + (\tau(u_0) + \varepsilon)u \in \mathbb{C} - K$이다. 위의 세 식에 의해 $\tau(u_0) - \varepsilon < \tau(u) < \tau(u_0) + \varepsilon$이다.

*단순 닫힌 곡선.* $h(u) = c + \tau(u)u$인 $h : \mathbb{T} \to \mathbb{C}$는 연속이고, $u = (h(u) - c)/|h(u) - c|$이므로 단사이며, 상은 $\partial K$이다. 따라서 $\mathcal{J} = \partial K$는 단순 닫힌 곡선이고 $h \circ e_0$은 그 매개화이다([[simple-closed-curve|단순 닫힌 곡선]]의 (1)의 (ii)).

*안쪽과 바깥쪽.* $\operatorname{Int} K$의 점 $c + \tau u$는 $c$와 잇는 선분을 따라 $\operatorname{Int} K$ 안에서 $c$로 이어지므로 $\operatorname{Int} K$는 경로연결이다. $\mathbb{T}$는 콤팩트이므로 $\tau$는 최댓값을 갖고, 그보다 큰 $R$를 잡는다. $\mathbb{C} - K$의 점 $c + \tau u$는 $u$ 방향의 선분을 따라 $\mathbb{C} - K$ 안에서 $c + Ru$로 이어지고, 원 $\{c + Ru : u \in \mathbb{T}\}$는 $\mathbb{C} - K$에 포함되며 경로연결이므로 $\mathbb{C} - K$는 경로연결이다. 두 집합은 공집합이 아니고 $\mathcal{J}$와 만나지 않으며 합집합이 $\mathbb{C} - \mathcal{J}$이다. [[jordan-curve-theorem|조르당 곡선 정리]]의 (4)에 의해 각각 한 성분에 포함되는데, 성분이 정확히 둘이고 둘 다 공집합이 아니므로 서로 다른 성분에 포함되고 그 성분과 같다. $\operatorname{Int} K$는 유계이므로 안쪽이고 $\mathbb{C} - K$는 바깥쪽이다. $c \in \operatorname{Int} K$이다.

*방향.* $\gamma = h \circ e_0$이라 하면 $(\gamma(s) - c)/|\gamma(s) - c| = e(s)$이므로, $s$에서의 값이 $s$인 함수가 $u_{\gamma, c}$의 들어올림이고 $W(\gamma, c) = 1 - 0 = 1$이다([[winding-number|감는 수]]의 정의). $c$는 안쪽에 있으므로 [[winding-number-of-a-simple-closed-curve|단순 닫힌 곡선의 감는 수]]의 (1)에 의해 안쪽의 모든 점에서 감는 수가 $1$이다.

*마지막 문장.* $c \in \operatorname{Int} K$를 잡고 $B(c, \rho) \subseteq K$인 $\rho > 0$을 잡으면 앞의 가정이 성립한다.

**(2).** 세 경우 모두 $K$의 두 점을 잇는 선분이 $K$에 포함되고 내부가 공집합이 아님을 보이고 (1)의 마지막 문장을 쓴다.

(i) $K = C(c, r)$는 [[compact-subsets-of-complex-plane|콤팩트]]이고, $|(1 - t)z + tw - c| \le (1 - t)|z - c| + t|w - c|$이므로 선분을 품는다. $u \in \mathbb{T}$에서 $\tau(u) = r$이므로 $\partial K$는 원이고 $\operatorname{Int} K = B(c, r)$이며, (1)의 매개화는 $c + re(s) = c + r\eta_1(s)$이다.

(ii) 직사각형 $K$는 닫혀 있고 유계이므로 콤팩트이고, 부등식 넷이 선분에서 지켜진다. $K$의 점 가운데 네 부등식이 모두 등호 없이 성립하는 점은 내부에 든다. 어느 하나가 등호이면 그 좌표를 조금 바꾸어 $K$를 벗어날 수 있으므로 내부에 들지 않는다. 따라서 경계는 네 변의 합집합이다.

(iii) $\kappa = (r - p)/(q - p)$로 두면 $\operatorname{Im} \kappa \ne 0$이다. $\varphi(x + yi) = p + x(q - p) + y(r - p)$인 $\varphi : \mathbb{C} \to \mathbb{C}$는 연속이고, $z = \varphi(x + yi)$인 것은 정확히 $(z - p)/(q - p) = x + y\kappa$일 때, 곧
$$
\begin{aligned}
y &= \frac{1}{\operatorname{Im} \kappa} \operatorname{Im} \frac{z - p}{q - p}, \\
x &= \operatorname{Re} \frac{z - p}{q - p} - y \operatorname{Re} \kappa
\end{aligned}
$$
일 때이다. 오른쪽은 $z$의 연속함수이므로 $\varphi$는 위상동형사상이다. 또 $\varphi$는 선분을 선분으로 옮긴다. $K_0 = \{x + yi : 0 \le x,\ 0 \le y,\ x + y \le 1\}$은 콤팩트이고 선분을 품으며, (ii)에서처럼 등호 없이 세 부등식이 성립하는 점 전체가 그 내부이다. 경계는 $0$과 $1$, $1$과 $i$, $i$와 $0$을 잇는 세 선분의 합집합이다. $K = \varphi(K_0)$에 (1)을 쓴다. $\varphi$는 내부를 내부로, 경계를 경계로 옮기고 $\varphi(0) = p$, $\varphi(1) = q$, $\varphi(i) = r$이다.

**(3).** $K = \{x + yi : 0 \le x \le 4,\ 0 \le y \le 1 + |x - 2|\}$로 둔다. $K$는 닫혀 있고 유계이므로 콤팩트이다. (2)의 (ii)에서처럼, 부등식이 모두 등호 없이 성립하는 점 전체가 내부이고 나머지가 경계이다. $x = 0$, $x = 4$, $y = 0$인 경계의 점은 세 선분을 이루고, $y = 1 + |x - 2|$인 점은 $3i$와 $2 + i$, $2 + i$와 $4 + 3i$를 잇는 두 선분을 이룬다. $c = 2 + \tfrac{1}{2}i$, $\rho = \tfrac{1}{4}$에 대하여 (1)의 가정을 확인한다.
$$
\begin{aligned}
K_1 &= \{x + yi \in K : x \le 2\}, \\
K_2 &= \{x + yi \in K : 2 \le x\}
\end{aligned}
$$
는 각각 $0 \le y \le 3 - x$와 $0 \le y \le x - 1$로 정해지므로 두 점을 잇는 선분을 품는다. $z = x' + y'i \in B(c, \rho)$이면 $|x' - 2| < \tfrac{1}{4}$이고 $\tfrac{1}{4} < y' < \tfrac{3}{4}$이므로 $z \in K$이다. $w = x + yi \in K$라 하자. $w$와 $z$가 둘 다 $K_1$에 들거나 둘 다 $K_2$에 들면 선분은 $K$에 포함된다. 그렇지 않으면, $x + yi$를 $(4 - x) + yi$로 보내는 사상이 $K$와 $B(c, \rho)$를 각각 자기 자신으로 옮기므로 $x < 2 < x'$이라 해도 된다. $d = 2 - x > 0$, $\varepsilon = x' - 2 \in (0, \tfrac{1}{4})$으로 두면 선분은 실수부가 $2$인 점을 하나 지나고 그 허수부는
$$
\begin{aligned}
\frac{\varepsilon y + d y'}{d + \varepsilon} &\le \frac{\varepsilon(1 + d) + \tfrac{3}{4}d}{d + \varepsilon} \\
&\le \frac{\varepsilon + d}{d + \varepsilon} = 1
\end{aligned}
$$
이다. 첫째 부등호는 $y \le 1 + d$와 $y' < \tfrac{3}{4}$, 둘째 부등호는 $\varepsilon d < \tfrac{1}{4}d$에서 나온다. 이 허수부는 $0$ 이상이므로 그 점은 $K_1$과 $K_2$에 모두 들고, 선분의 두 토막은 각각 $K_1$과 $K_2$에 포함된다. (1)에 의해 경계는 단순 닫힌 곡선이고 안쪽은 $\operatorname{Int} K$이다. $0 < \tfrac{1}{2} < 1$이므로 $2 + \tfrac{1}{2}i$는 안쪽에 있다. $2 > 1$이므로 $2 + 2i \notin K$이고 바깥쪽에 있다.

**(4).** $z = e(s)$로 두면 $\cos 2\pi s = \tfrac{1}{2}(z + z^{-1})$이므로 $\gamma(s) = \tfrac{1}{2}(z^2 + z + 1)$이다. $\gamma$는 연속이고 두 끝에서 값이 $\tfrac{3}{2}$이다. 복소수 $a$에 대하여 $r_1$, $r_2$가 $z^2 + z + 1 - 2a = (z - r_1)(z - r_2)$인 복소수이면
$$
\begin{aligned}
&\gamma(s) - a \\
&\quad = \tfrac{1}{2}(\eta_1(s) - r_1)(\eta_1(s) - r_2)
\end{aligned}
$$
이다. $r_1$, $r_2$의 절댓값이 $1$이 아니면 $a$는 $\gamma$의 상에 들지 않고, [[properties-of-winding-number|감는 수의 성질]]의 (1)과 (4)에 의해 $W(\gamma, a) = W(\eta_1, r_1) + W(\eta_1, r_2)$이다. $|r_j| < 1$이면 $B(0, 1)$이 $\mathbb{T}$와 만나지 않는 연결집합이므로 그 항목의 (7)의 (ii)와 (5)의 (ii)에 의해 $W(\eta_1, r_j) = W(\eta_1, 0) = 1$이다. $|r_j| > 1$이면 (8)에 의해 $W(\eta_1, r_j) = 0$이다.

- $a = \tfrac{1}{4}$이면 $r_1$, $r_2$는 $\tfrac{1}{2}(-1 \pm i)$이고 절댓값의 제곱은 $\tfrac{1}{2}$이다. 따라서 $W(\gamma, \tfrac{1}{4}) = 2$이다.
- $a = 1$이면 $r_1$, $r_2$는 $\tfrac{1}{2}(-1 \pm \sqrt{5})$이다. $2 < \sqrt{5} < 3$이므로 하나는 $\tfrac{1}{2}$과 $1$ 사이에 있고 다른 하나는 $-\tfrac{3}{2}$보다 작다. 따라서 $W(\gamma, 1) = 1$이다.
- $a = 3$이면 $r_1$, $r_2$는 $\tfrac{1}{2}(-1 \pm \sqrt{21})$이다. $4 < \sqrt{21} < 5$이므로 하나는 $\tfrac{3}{2}$보다 크고 다른 하나는 $-\tfrac{5}{2}$보다 작다. 따라서 $W(\gamma, 3) = 0$이다.

[[winding-number-of-a-simple-closed-curve|단순 닫힌 곡선의 감는 수]]의 (1)에 의해 단순 닫힌 곡선의 매개화의 감는 수는 $2$가 될 수 없다.
:::

## 예시와 반례

:::example[반원판의 둘레]
$K = \{z : |z| \le 1,\ 0 \le \operatorname{Im} z\}$는 콤팩트이고 두 점을 잇는 선분을 품으며 내부가 공집합이 아닙니다. (1)에 의해 위쪽 반원과 $-1$에서 $1$까지의 선분의 합집합은 단순 닫힌 곡선이고, 안쪽은 $\{z : |z| < 1,\ 0 < \operatorname{Im} z\}$입니다.
:::

:::counterexample[한 점에서만 모든 곳이 보이는 집합]
$K$가 $C(0, 1)$과 선분 $\{x \in \mathbb{R} : 1 \le x \le 2\}$의 합집합이라 합시다. $0$과 $K$의 모든 점을 잇는 선분은 $K$에 포함되지만, 조건을 만족하는 원판 $B(c, \rho)$는 없습니다. $2$로 가는 선분이 $K$에 포함되는 점은 실수축 위에만 있기 때문입니다. $K$의 경계는 $\mathbb{T}$와 선분의 합집합이고, 점 $1$을 빼면 연결이 아니므로 단순 닫힌 곡선이 아닙니다.
:::

## 확인 질문

:::check[(3)에서 $B(c, \rho)$의 반지름을 $\tfrac{1}{2}$로 바꾸어도 (1)의 가정이 성립하는가?]
성립하지 않습니다. $z = 2 + \tfrac{9}{20} + \tfrac{7}{10}i$는 $c$에서의 거리의 제곱이 $\tfrac{97}{400} < \tfrac{1}{4}$인데, $w = 3i$와 이은 선분의 실수부가 $2$인 점의 허수부는 $\tfrac{1}{49}(9 \cdot 3 + 40 \cdot \tfrac{7}{10}) = \tfrac{55}{49} > 1$이므로 $K$를 벗어납니다.
:::

:::check[리마송 $\gamma$는 어느 두 시각에 같은 점을 지나는가?]
$\cos 2\pi s = -\tfrac{1}{2}$인 $s = \tfrac{1}{3}$과 $s = \tfrac{2}{3}$에서 $\gamma(s) = 0$입니다. 그래서 $\gamma$는 $[0, 1)$에서 단사가 아니고, 이것만으로도 매개화가 아님을 알 수 있습니다. [[examples-of-rotation-index|회전 지수의 예]]의 (6)의 곡선은 $\varpi$로 옮기면 이 $\gamma$의 모양을 두 배로 키운 것입니다.
:::

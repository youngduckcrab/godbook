---
title: ℝⁿ 의 별 모양 열린집합
title_en: Star-Shaped Open Sets in ℝⁿ
aliases: [별 모양 열린집합, 별 모양, 잘린 평면, star-shaped open set, star-shaped domain, slit plane]
kind: definition
field: real-analysis
msc: ["26B99", "52A30"]
level: undergrad
summary: "ℝⁿ 의 열린집합 U 의 점 p 에서 U 의 모든 점으로 가는 선분이 U 안에 있으면 U 가 p 에 대해 별 모양이라 하고, 어떤 점에 대해 별 모양인 열린집합을 별 모양 열린집합이라 한다. 볼록인 열린집합과 열린 공, 별 모양 열린집합이 꺾은선 연결이라는 것, 평면에서 가로축의 원점 왼쪽이나 오른쪽 부분을 뺀 두 잘린 평면의 기준점, 별 모양이지만 볼록이 아닌 예, 두 잘린 평면의 합집합인 원점을 뺀 평면은 연결이지만 별 모양이 아니고 교집합은 연결이 아니라는 것을 진술한다."
requires: [function, real-number-arithmetic, order-properties-of-reals, absolute-value, real-function-space, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, topology-examples, continuity-of-maps-into-rn, convex-set, curve-on-a-closed-interval, chain-of-curves, connected-space, chain-of-connected-sets, continuous-image-of-connected, connected-subsets-of-reals, path-connected-space, standard-basis, zero-derivative-on-connected-open-set, polygonal-connectedness-of-open-sets]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.3절 Path independence, 9.3.1소절 Path independent integrals, Definition 9.3.5 (p.86)와 그 뒤 문단 (p.87); 9.3.3소절 Exercises, Exercise 9.3.4, Exercise 9.3.5 (p.89), Exercise 9.3.10 의 Hint 2 (p.90); 8.1절 Vector spaces, linear mappings, and convexity, 8.1.4소절 Convexity 둘째 문단과 Proposition 8.1.20 (p.16)"
    checked: original
    note: "출처 Definition 9.3.5 는 ℝⁿ 의 열린집합 U 와 p ∈ U 에 대해, U 의 모든 다른 점 x 에서 (1 − t)p + tx ∈ U (t ∈ [0, 1]) 일 때 U 를 p 에 대한 star-shaped domain 이라 하고, 어떤 p ∈ U 에 대해 그러하면 star-shaped 라 한다. 이 항목의 정의는 같은 조건을 x = p 까지 넣어 적은 것이고(x = p 이면 조건은 늘 참이다), 이름은 '별 모양 열린집합'으로 옮겼다. 출처는 Definition 뒤 문단(p.87)에서 볼록이면 별 모양이지만 별 모양이 볼록일 필요는 없다고 적는다. (1)은 그 앞 절반이고, (4)는 뒤 절반에 예를 하나 단 것이다. (2)는 Exercise 9.3.4(별 모양이면 path connected)와 같은 내용을 꺾은선으로 진술한 것이다. (3)의 H 는 Exercise 9.3.5 의 집합 ℝ² ∖ {(x, y) : x ≤ 0, y = 0} 과 같고, (3)은 그 연습문제가 묻는 것(H 가 별 모양이고 기준점이 정확히 어느 점인가)에 답한다. Exercise 9.3.10 의 Hint 2 는 같은 집합(ℝ² 에서 R = {(x, y) : x ≤ 0, y = 0} 을 뺀 것)이 별 모양이라는 것을 앞 연습문제의 결과로 적는다. (5)의 (iv)는 출처 p.16 이 ℝ² ∖ {0} 이 연결이지만 볼록이 아니라는 것을 x 와 −x 의 가운데 점 0 으로 보이는 것과 같은 발상이다. (1)의 열린 공은 출처 Proposition 8.1.20 (p.16)이 볼록이라고 진술하고 증명은 연습문제로 두는 공과 같은 대상이다."
  - ref: trench-real-analysis
    loc: "5.1 Structure of ℝⁿ, Lemma 5.1.12 (trench_real_analysis.tex:20666–20669)"
    checked: original
    note: "출처 Lemma 5.1.12 는 열린 공의 두 점을 잇는 선분 위의 점이 모두 그 공에 든다고 한다. (1)의 열린 공에 대한 부분은 이 사이트에서는 convex-set 의 (3)으로 인용한다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 Trench 의 줄 인용을 원문에서 대조해 어긋난 두 곳을 돌려보냈고, 작성자가 모든 줄 인용을 다시 대조해 넷을 고쳤다. 잘린 평면의 기준점 판정을 표본 확인했다."
added: 2026-12-03
---

:::statement
$n$은 자연수이고, $\mathbb{R}^n$은 [[real-function-space|실숫값 함수의 공간]]의 것이며, [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]] $d$와 그 거리위상([[topology-examples]]의 (4))을 준다. 열린 공 $B(c, r)$는 [[open-ball]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{R}^n, d)$에서의 것이다. 선분과 볼록집합은 [[convex-set|볼록집합]]의 것이다. 선분 곡선 $\sigma_{p,q}$는 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 것이고, 꺾은선과 "$S$ 안의"는 [[chain-of-curves|곡선열]]의 것이며, 꺾은선 연결은 [[polygonal-connectedness-of-open-sets|열린집합의 꺾은선 연결]]의 것이다. 연결 부분집합은 [[connected-space|연결공간]]의 것이고, 경로연결 부분집합은 [[path-connected-space|경로연결 공간]]의 것이다. $\mathbb{R}^2$의 원소 $(c_1, c_2)$는 $1$에서의 값이 $c_1$, $2$에서의 값이 $c_2$인 함수이다.

**별 모양.** $U$를 $\mathbb{R}^n$의 열린집합, $p$를 $U$의 점이라 하자. $U$가 **$p$에 대해 별 모양**(star-shaped with respect to $p$)인 것은 정확히 모든 $x \in U$에서 선분 곡선 $\sigma_{p,x}$의 상이 $U$의 부분집합일 때, 곧 모든 $x \in U$와 $0 \le t \le 1$인 모든 실수 $t$에서 $(1 - t)p + tx \in U$일 때이다. 이때 $p$를 $U$의 **기준점**이라 부르기도 한다. $\mathbb{R}^n$의 열린집합 $U$가 **별 모양 열린집합**(star-shaped open set)인 것은 정확히 $U$가 $U$의 어떤 점에 대해 별 모양일 때이다. 정의에 의해 별 모양 열린집합은 공집합이 아니다.

다음이 성립한다.

1. (볼록인 열린집합) $U$가 $\mathbb{R}^n$의 볼록인 열린집합이면 $U$는 그 모든 점에 대해 별 모양이다. 특히 $\mathbb{R}^n$과, $c \in \mathbb{R}^n$, $r > 0$에 대한 열린 공 $B(c, r)$는 그 모든 점에 대해 별 모양인 별 모양 열린집합이다.
2. (꺾은선 연결) $U$가 $p$에 대해 별 모양인 열린집합이고 $x$, $y \in U$이면, $x$, $p$, $y$를 차례로 잇는 꺾은선 $(\sigma_{x,p}, \sigma_{p,y})$는 $x$에서 $y$로 가는 $U$ 안의 꺾은선이다. 따라서 별 모양 열린집합은 꺾은선 연결이고, $\mathbb{R}^n$의 경로연결 부분집합이며 연결 부분집합이다.
3. (**잘린 평면**) $n = 2$이고 $\varepsilon$이 $1$이거나 $-1$이라 하자.
   $$
   \begin{aligned}
   H_\varepsilon = \mathbb{R}^2 - \{&(a, 0) : a \in \mathbb{R}, \\
   &\varepsilon a \le 0\}
   \end{aligned}
   $$
   으로 두고 $H = H_1$, $H' = H_{-1}$이라 쓴다. 곧 $H$는 평면에서 $\{(a, 0) : a \le 0\}$을, $H'$은 $\{(a, 0) : a \ge 0\}$을 뺀 집합이다. 그러면 다음이 성립한다.
   - (i) $z \in \mathbb{R}^2$가 $H_\varepsilon$에 드는 것은 정확히 $z_2 \ne 0$이거나 $\varepsilon z_1 > 0$일 때이다.
   - (ii) $H_\varepsilon$은 $\mathbb{R}^2$의 열린집합이다.
   - (iii) $q \in H_\varepsilon$에 대하여, $H_\varepsilon$이 $q$에 대해 별 모양인 것은 정확히 $q_2 = 0$이고 $\varepsilon q_1 > 0$일 때이다. 곧 $H$의 기준점은 정확히 $a > 0$인 점 $(a, 0)$이고, $H'$의 기준점은 정확히 $a < 0$인 점 $(a, 0)$이다.
   - (iv) 따라서 $H$와 $H'$은 별 모양 열린집합이고, 예컨대 $H$는 $(1, 0)$에 대해, $H'$은 $(-1, 0)$에 대해 별 모양이다.
4. (볼록이 아닌 별 모양 열린집합) $(-1, 1)$과 $(-1, -1)$은 $H$의 점이지만 그 둘을 잇는 선분 위의 점 $(-1, 0)$은 $H$에 들지 않는다. 따라서 $H$는 별 모양 열린집합이지만 볼록이 아니다.
5. (원점을 뺀 평면) $U_0 = \mathbb{R}^2 - \{(0, 0)\}$이라 하자.
   - (i) $H \cup H' = U_0$이고 $H \cap H' = \{z \in \mathbb{R}^2 : z_2 \ne 0\}$이다.
   - (ii) $U_0$은 $\mathbb{R}^2$의 열린집합이고 연결 부분집합이다.
   - (iii) $H \cap H'$은 $\mathbb{R}^2$의 열린집합이지만 연결 부분집합이 아니다.
   - (iv) $U_0$은 그 어느 점에 대해서도 별 모양이 아니다. 따라서 $U_0$은 연결 부분집합인 열린집합이지만 별 모양 열린집합이 아니다.

(3)의 기호 $H_\varepsilon$, $H$, $H'$과 (5)의 $U_0$은 이 항목에서 정한 이름이다.
:::

:::english
For a natural number $n$, $\mathbb{R}^n$ carries the euclidean metric $d$ and its metric topology. Open balls, open sets, segments, convex sets, segment curves $\sigma_{p,q}$, polygonal chains, "in $S$", polygonal connectedness, connected subsets and path-connected subsets are those of the cited entries. An element $(c_1, c_2)$ of $\mathbb{R}^2$ is the function with value $c_1$ at $1$ and $c_2$ at $2$.

**Star-shaped sets.** Let $U$ be an open subset of $\mathbb{R}^n$ and $p \in U$. The set $U$ is **star-shaped with respect to $p$** if for every $x \in U$ the image of the segment curve $\sigma_{p,x}$ is a subset of $U$, that is, $(1 - t)p + tx \in U$ for all $x \in U$ and all real $t$ with $0 \le t \le 1$; $p$ is then sometimes called a base point of $U$. An open set $U$ is a **star-shaped open set** if it is star-shaped with respect to some point of $U$. By definition a star-shaped open set is nonempty.

The following hold.

1. (Convex open sets) A convex open set $U \subseteq \mathbb{R}^n$ is star-shaped with respect to each of its points. In particular $\mathbb{R}^n$ and every open ball $B(c, r)$ are star-shaped open sets, star-shaped with respect to each of their points.
2. (Polygonal connectedness) If $U$ is star-shaped with respect to $p$ and $x, y \in U$, then the polygonal chain $(\sigma_{x,p}, \sigma_{p,y})$ through $x, p, y$ is a polygonal chain in $U$ from $x$ to $y$. Hence a star-shaped open set is polygonally connected, and is a path-connected and connected subset of $\mathbb{R}^n$.
3. (**Slit planes**) Let $n = 2$ and $\varepsilon \in \{1, -1\}$. Put $H_\varepsilon = \mathbb{R}^2 - \{(a, 0) : a \in \mathbb{R},\ \varepsilon a \le 0\}$, $H = H_1$, $H' = H_{-1}$. Then: (i) $z \in H_\varepsilon$ exactly when $z_2 \ne 0$ or $\varepsilon z_1 > 0$; (ii) $H_\varepsilon$ is open; (iii) for $q \in H_\varepsilon$, $H_\varepsilon$ is star-shaped with respect to $q$ exactly when $q_2 = 0$ and $\varepsilon q_1 > 0$, so the base points of $H$ are exactly the points $(a, 0)$ with $a > 0$ and those of $H'$ exactly the points $(a, 0)$ with $a < 0$; (iv) hence $H$ and $H'$ are star-shaped open sets, for instance with respect to $(1, 0)$ and $(-1, 0)$.
4. (A non-convex star-shaped open set) The points $(-1, 1)$ and $(-1, -1)$ lie in $H$ but the point $(-1, 0)$ of the segment joining them does not. Hence $H$ is a star-shaped open set that is not convex.
5. (The punctured plane) Let $U_0 = \mathbb{R}^2 - \{(0, 0)\}$. (i) $H \cup H' = U_0$ and $H \cap H' = \{z \in \mathbb{R}^2 : z_2 \ne 0\}$. (ii) $U_0$ is open and connected. (iii) $H \cap H'$ is open but not connected. (iv) $U_0$ is star-shaped with respect to none of its points; hence $U_0$ is a connected open set that is not a star-shaped open set.

The symbols $H_\varepsilon$, $H$, $H'$ of (3) and $U_0$ of (5) are names fixed in this entry.
:::

## 직관

방 한가운데 기둥에 전등 하나를 달았다고 생각해 봅시다. 방의 어느 지점이든 전등에서 곧게 뻗은 빛이 벽에 막히지 않고 닿으면, 그 방은 전등 자리 $p$에 대해 별 모양입니다. 전등에서 그 지점까지의 선분이 방 안에 있다는 조건이 정의의 "$\sigma_{p,x}$의 상이 $U$의 부분집합"입니다. 볼록인 열린집합은 어느 자리에 전등을 달아도 되는 방입니다((1)).

전등을 달 수 있는 자리는 여럿일 수도 있고 하나뿐일 수도 있습니다. 가로축의 원점 왼쪽 부분 $\{(a, 0) : a \le 0\}$을 잘라 낸 평면 $H$에서는 가로축의 원점 오른쪽 점 어디에 달아도 되지만, 그 밖의 점에 달면 잘린 선 너머에 그늘이 생깁니다((3)의 (iii)). 예시 '네 반직선을 뺀 평면'에서는 원점 한 곳뿐입니다. 기준점이 정해지면 어느 두 지점이든 기준점을 거쳐 꺾은선 하나로 이어지므로 별 모양 열린집합은 연결입니다((2)).

원점만 뺀 평면 $U_0$은 한 덩어리이지만 별 모양이 아닙니다. 어느 점 $q$에 전등을 달아도 반대편 점 $-q$로 가는 빛이 원점에서 막힙니다. $U_0$은 별 모양인 두 잘린 평면 $H$와 $H'$의 합집합인데, 둘이 겹치는 곳 $H \cap H'$은 위아래 두 반평면으로 갈라져 연결이 아닙니다((5)).

복소해석 강의에도 같은 이름의 [[star-shaped-open-set|별 모양 열린집합]]이 있습니다. 그것은 복소평면의 열린집합에 대한 정의이고, 이 항목은 $\mathbb{R}^n$의 열린집합에 대한 정의입니다. 두 정의는 조건의 모양이 같지만 다른 집합의 부분집합에 대한 것이며, 이 사이트는 둘을 잇는 진술을 두지 않습니다.

## 증명

:::idea
(2)는 기준점을 거쳐 가는 두 토막짜리 꺾은선이면 됩니다. 잘린 평면과 원점을 뺀 평면에 관한 것은 모두 "둘째 좌표가 $0$이 아니거나 첫째 좌표의 부호가 맞다"는 판정 (3)의 (i)과, 두 점의 가운데 점이 잘린 선에 떨어지게 고르는 것으로 됩니다.
:::

:::hint
(3)의 (iii)에서 $q_2 \ne 0$이면, $q$와 가운데 점이 $(-\varepsilon, 0)$이 되는 점 $z$를 찾아봅니다. $z$의 둘째 좌표는 $-q_2$입니다.
:::

:::proof
"곡선 (n)"은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]], "곡선열 (n)"은 [[chain-of-curves|곡선열]], "꺾은선 연결 (n)"은 [[polygonal-connectedness-of-open-sets|열린집합의 꺾은선 연결]], "연결 (n)"은 [[connected-space|연결공간]]의 번호이다. 곡선 (3)에 의해 $\sigma_{p,x}(t) = (1 - t)p + tx$이므로 정의의 두 문장은 같은 조건이다.

**1의 증명.** $U$가 볼록인 열린집합이고 $p$, $x \in U$, $0 \le t \le 1$이면 볼록의 정의에 의해 $(1 - t)p + tx \in U$이다. 따라서 $U$는 $p$에 대해 별 모양이다. $\mathbb{R}^n$은 [[open-set-in-metric-space]]의 (1)에 의해 열린집합이고 [[convex-set|볼록집합]]의 (2)의 (i)에 의해 볼록이며, $0_{\mathbb{R}^n}$을 원소로 가지므로 공집합이 아니다. $B(c, r)$는 볼록집합의 (3)에 의해 볼록이고, [[open-ball]]의 (1)에 의해 $c \in B(c, r)$이다. $y \in B(c, r)$이면 open-ball 의 (3)에 의해 $s = r - d(c, y) > 0$이고 $B(y, s) \subseteq B(c, r)$이므로 $B(c, r)$는 열린집합이다. 따라서 둘 다 그 모든 점에 대해 별 모양인 별 모양 열린집합이다.

**2의 증명.** $U$가 $p$에 대해 별 모양이므로 $\sigma_{p,y}$의 상은 $U$의 부분집합이다. 곡선 (4)에 의해 $\sigma_{x,p} = (\sigma_{p,x})^-$이고 그 상은 $\sigma_{p,x}$의 상과 같아 $U$의 부분집합이다. 곡선열 (5)를 $m = 2$, $q_0 = x$, $q_1 = p$, $q_2 = y$에 쓰면 $(\sigma_{x,p}, \sigma_{p,y})$는 $x$에서 $y$로 가는 꺾은선이고, 그 상은 두 선분 곡선의 상의 합집합이므로 $U$ 안에 있다. $x$, $y$가 $U$의 아무 점이었으므로 $U$는 꺾은선 연결이고, 꺾은선 연결 (2)에 의해 $\mathbb{R}^n$의 경로연결 부분집합이며 연결 부분집합이다. 별 모양 열린집합은 어떤 점 $p$에 대해 별 모양이므로 이것이 그대로 쓰인다.

**3의 증명.** (i) $z \notin H_\varepsilon$인 것은 정확히 어떤 실수 $a$가 있어 $\varepsilon a \le 0$이고 $z = (a, 0)$일 때, 곧 $z_2 = 0$이고 $\varepsilon z_1 \le 0$일 때이다. 이것의 부정이 "$z_2 \ne 0$이거나 $\varepsilon z_1 > 0$"이다.

(ii) $z \in H_\varepsilon$이라 하자. [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 모든 $w \in \mathbb{R}^2$에서 $|w_k - z_k| \le d(w, z)$이다($k = 1, 2$). $z_2 \ne 0$이면 $r = |z_2| > 0$으로 둔다. $w \in B(z, r)$이면 $|w_2 - z_2| < |z_2|$이므로 $w_2 \ne 0$이다($w_2 = 0$이면 $|w_2 - z_2| = |z_2|$이다). $z_2 = 0$이면 (i)에 의해 $\varepsilon z_1 > 0$이고, $r = \varepsilon z_1$로 둔다. $\varepsilon^2 = 1$이므로 $|\varepsilon w_1 - \varepsilon z_1| = |w_1 - z_1|$이고, $w \in B(z, r)$이면 $|\varepsilon w_1 - \varepsilon z_1| < \varepsilon z_1$이므로 $\varepsilon w_1 > 0$이다. 어느 경우든 (i)에 의해 $B(z, r) \subseteq H_\varepsilon$이다.

(iii) 먼저 $q_2 = 0$이고 $\varepsilon q_1 > 0$이라 하자. $z \in H_\varepsilon$, $0 \le t \le 1$이라 하고 $w = (1 - t)q + tz$로 두면 $w_1 = (1 - t)q_1 + tz_1$, $w_2 = tz_2$이다. $t = 0$이면 $w = q \in H_\varepsilon$이다. $t > 0$이고 $z_2 \ne 0$이면 $w_2 = tz_2 \ne 0$이다. $t > 0$이고 $z_2 = 0$이면 (i)에 의해 $\varepsilon z_1 > 0$이고, $\varepsilon w_1 = (1 - t)\varepsilon q_1 + t\varepsilon z_1$에서 $(1 - t)\varepsilon q_1 \ge 0$, $t\varepsilon z_1 > 0$이므로 $\varepsilon w_1 > 0$이다. 어느 경우든 (i)에 의해 $w \in H_\varepsilon$이다. 따라서 $H_\varepsilon$은 $q$에 대해 별 모양이다.

거꾸로 $H_\varepsilon$이 $q \in H_\varepsilon$에 대해 별 모양이라 하자. $q_2 \ne 0$이라 가정하고 $z = (-q_1 - 2\varepsilon, -q_2)$로 두면 $z_2 = -q_2 \ne 0$이므로 $z \in H_\varepsilon$이다. 그런데 $t = 1/2$에서
$$
\tfrac{1}{2}q + \tfrac{1}{2}z = (-\varepsilon, 0)
$$
이고 $\varepsilon \cdot (-\varepsilon) = -1 \le 0$이므로 (i)에 의해 이 점은 $H_\varepsilon$에 들지 않는다. 이것은 별 모양이라는 가정과 어긋나므로 $q_2 = 0$이다. 그러면 $q \in H_\varepsilon$과 (i)에서 $\varepsilon q_1 > 0$이다. $\varepsilon = 1$이면 $\varepsilon q_1 > 0$은 $q_1 > 0$, $\varepsilon = -1$이면 $q_1 < 0$이다.

(iv) $(1, 0)$은 $\varepsilon = 1$에서, $(-1, 0)$은 $\varepsilon = -1$에서 (iii)의 조건을 만족하고 (i)에 의해 각각 $H$와 $H'$의 점이다.

**4의 증명.** $(-1, 1)$과 $(-1, -1)$은 둘째 좌표가 $0$이 아니므로 (3)의 (i)에 의해 $H$의 점이다. $t = 1/2$에서 $\tfrac{1}{2}(-1, 1) + \tfrac{1}{2}(-1, -1) = (-1, 0)$이고, 둘째 좌표가 $0$이며 첫째 좌표가 $-1 \le 0$이므로 $H$에 들지 않는다. 따라서 볼록의 정의가 깨지고, (3)의 (iv)에 의해 $H$는 별 모양 열린집합이다.

**5의 증명.** (i) (3)의 (i)에 의해 $z \in H \cup H'$인 것은 정확히 $z_2 \ne 0$이거나 $z_1 > 0$이거나 $z_1 < 0$일 때이고, [[order-properties-of-reals|실수의 순서 성질]]의 삼분법에 의해 이것은 $z_2 \ne 0$이거나 $z_1 \ne 0$일 때, 곧 $z \ne (0, 0)$일 때이다. 또 $z \in H \cap H'$인 것은 정확히 ($z_2 \ne 0$이거나 $z_1 > 0$)이고 ($z_2 \ne 0$이거나 $z_1 < 0$)일 때이다. $z_1 > 0$과 $z_1 < 0$은 함께 성립하지 않으므로 이것은 $z_2 \ne 0$일 때이다.

(ii) $z \in U_0$이면 (i)에 의해 $z \in H$이거나 $z \in H'$이고, (3)의 (ii)에 의해 $B(z, r) \subseteq H$이거나 $B(z, r) \subseteq H'$인 $r > 0$이 있으며, 어느 쪽이든 $B(z, r) \subseteq U_0$이다. 따라서 $U_0$은 열린집합이다. (2)와 (3)의 (iv)에 의해 $H$와 $H'$은 연결 부분집합이고, (i)에 의해 $(0, 1) \in H \cap H'$이다. [[chain-of-connected-sets|연결집합의 사슬]]의 (2)를 $m = 2$, $A_1 = H$, $A_2 = H'$에 쓰면 $H \cup H' = U_0$은 연결 부분집합이다.

(iii) $z \in H \cap H'$이면 $z_2 \ne 0$이다. $r = |z_2|$로 두면, $w \in B(z, r)$일 때 ℝᵐ 값 함수의 연속의 (4)의 (i)에 의해 $|w_2 - z_2| \le d(w, z) < |z_2|$이므로 $w_2 \ne 0$이고, (i)에 의해 $w \in H \cap H'$이다. 곧 $B(z, r) \subseteq H \cap H'$이다. 따라서 $H \cap H'$은 열린집합이다. $H \cap H'$이 연결 부분집합이라고 하자. 둘째 좌표 함수 $\pi_2 : \mathbb{R}^2 \to \mathbb{R}$는 ℝᵐ 값 함수의 연속의 (4)의 (i)에 의해 연속이므로, [[continuous-image-of-connected|연결집합의 연속 상]]의 (2)에 의해 $\pi_2(H \cap H')$은 $\mathbb{R}$의 연결 부분집합이다. $(0, 1)$, $(0, -1) \in H \cap H'$이므로 $1$과 $-1$이 이 집합에 들고, $-1 < 0 < 1$이므로 [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (1)에 의해 $0$도 든다. 그러면 둘째 좌표가 $0$인 $H \cap H'$의 점이 있어 (i)과 어긋난다. 따라서 $H \cap H'$은 연결 부분집합이 아니다.

(iv) $q \in U_0$이라 하자. $-q \ne (0, 0)$이므로 $-q \in U_0$이고, $t = 1/2$에서 $\tfrac{1}{2}q + \tfrac{1}{2}(-q) = (0, 0) \notin U_0$이다. 따라서 $U_0$은 $q$에 대해 별 모양이 아니다. $q$가 아무 점이었으므로 $U_0$은 별 모양 열린집합이 아니고, (ii)에 의해 연결 부분집합인 열린집합이다. $\blacksquare$
:::

## 예시와 반례

:::example[네 반직선을 뺀 평면]
$n = 2$이고 $A = \{(a, 0) : |a| \ge 1\}$, $B = \{(0, b) : |b| \ge 1\}$, $W = \mathbb{R}^2 - (A \cup B)$라 하겠습니다. 두 좌표축에서 원점과의 거리가 $1$ 이상인 부분을 뺀 평면입니다. $W$는 열린집합이고 원점 $(0, 0)$에 대해 별 모양이지만, 다른 어느 점에 대해서도 별 모양이 아닙니다. 그래서 기준점이 정확히 하나인 별 모양 열린집합이 있습니다.

열린집합: $z \in W$라 합시다. $z_1 \ne 0$이고 $z_2 \ne 0$이면 $r$을 $|z_1|$과 $|z_2|$ 가운데 작은 것으로 두고, $z_2 = 0$이면 $z \notin A$에서 $|z_1| < 1$이므로 $r = 1 - |z_1|$로, $z_2 \ne 0$이고 $z_1 = 0$이면 $z \notin B$에서 $|z_2| < 1$이므로 $r = 1 - |z_2|$로 둡니다. $w \in B(z, r)$이면 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 $|w_k - z_k| < r$입니다($k = 1, 2$). 첫째 경우에는 $w_1 \ne 0$, $w_2 \ne 0$이어서 $w \notin A \cup B$입니다. 둘째 경우에는 $|w_1| \le |z_1| + |w_1 - z_1| < 1$이므로 $w \notin A$이고, $|w_2| = |w_2 - z_2| < r \le 1$이므로 $w \notin B$입니다. 셋째 경우에는 $|w_2| \le |z_2| + |w_2 - z_2| < 1$이므로 $w \notin B$이고, $|w_1| = |w_1 - z_1| < r \le 1$이므로 $w \notin A$입니다. 따라서 $B(z, r) \subseteq W$입니다.

원점에 대해 별 모양: $x \in W$이고 $0 < t \le 1$인데 $tx \in A$라면 $tx_2 = 0$, $|tx_1| \ge 1$이므로 $x_2 = 0$이고 $|x_1| \ge 1/t \ge 1$이어서 $x \in A$가 되어 어긋납니다. $tx \in B$일 때도 같은 부등식으로 $x \in B$가 되어 어긋나고, $t = 0$이면 $tx = (0, 0) \in W$입니다.

다른 점: $q \in W$이고 $q_2 \ne 0$이면 $c = 1 + |q_1|$로 두고 $z = (2c - q_1, -q_2)$라 합시다. $z_2 \ne 0$이고 $z_1 = 2 + 2|q_1| - q_1 > 0$이므로 $z \in W$이지만, 가운데 점 $\tfrac{1}{2}q + \tfrac{1}{2}z = (c, 0)$은 $c \ge 1$이어서 $A$에 듭니다. $q_1 \ne 0$이면 두 좌표의 역할을 바꾸어 $c = 1 + |q_2|$, $z = (-q_1, 2c - q_2)$로 두면 가운데 점 $(0, c)$가 $B$에 듭니다. 따라서 $W$가 $q$에 대해 별 모양이면 $q = (0, 0)$입니다.
:::

:::counterexample[떨어진 두 공]
$e_1$을 $\mathbb{R}^n$의 표준기저의 첫째 원소라 하면 $V = B(0_{\mathbb{R}^n}, 1) \cup B(3e_1, 1)$은 연결 부분집합이 아닌 열린집합입니다([[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 인 사상]]의 (5)). (2)에 의해 별 모양 열린집합은 연결이므로 $V$는 별 모양 열린집합이 아닙니다. 두 공은 각각 별 모양 열린집합이므로, 별 모양 열린집합 두 개의 합집합은 별 모양이 아닐 수 있습니다.
:::

## 확인 질문

:::check[$U$가 $p$에 대해 별 모양이고 $q \in U$이면, $U$는 $q$에 대해서도 별 모양인가?]
그렇지 않을 수 있습니다. (3)의 (iii)에 의해 잘린 평면 $H$는 $(1, 0)$에 대해 별 모양이지만, $(0, 1)$은 $H$의 점이고 둘째 좌표가 $0$이 아니므로 $H$는 $(0, 1)$에 대해 별 모양이 아닙니다.
:::

:::check[$U$와 $V$가 둘 다 같은 점 $p$에 대해 별 모양인 열린집합이면 $U \cap V$와 $U \cup V$는 어떤가?]
둘 다 $p$에 대해 별 모양인 열린집합입니다. $p \in U \cap V$입니다. $x \in U \cap V$이면 $\sigma_{p,x}$의 상은 $U$에도 $V$에도 들고, $x \in U \cup V$이면 $x$가 든 쪽에 듭니다. 두 집합은 열린집합입니다. $x \in U \cap V$이면 $B(x, r) \subseteq U$, $B(x, s) \subseteq V$인 $r$, $s > 0$이 있고, 둘 가운데 작은 것을 $\rho$라 하면 [[open-ball]]의 (2)에 의해 $B(x, \rho) \subseteq U \cap V$입니다. $x \in U \cup V$이면 $x$가 든 쪽, 예컨대 $U$에서 $B(x, r) \subseteq U \subseteq U \cup V$입니다. 기준점이 다르면 사정이 다릅니다. $H$와 $H'$은 둘 다 별 모양이지만 (5)에 의해 $H \cap H'$은 연결이 아니어서 (2)에 의해 별 모양이 아니고, $H \cup H' = U_0$도 별 모양이 아닙니다.
:::

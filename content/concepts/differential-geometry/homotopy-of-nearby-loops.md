---
title: 가까운 고리는 호모토픽하다
title_en: Nearby Loops Are Homotopic
aliases: [자유 호모토피, 자유 호모토픽, 꺾인 측지선, 가까운 연속 경로의 호모토피, free homotopy, freely homotopic loops, broken geodesic, piecewise geodesic]
kind: theorem
field: differential-geometry
msc: ["53C22", "55Q05"]
level: undergrad
summary: 리만 다양체에서 모든 시각에 충분히 가까운 두 연속 경로는 짧은 측지선을 따라 밀어 서로 옮길 수 있다. 밑점을 움직여도 되는 자유 호모토피를 정하고, 모든 연속 경로가 짧은 측지선을 이은 꺾인 측지선과 경로 호모토픽임을 보인다.
requires: [continuous-path, path-homotopy, groupoid-laws-for-paths, fundamental-group, simply-connected-space, shortest-curves-in-a-normal-ball, uniform-normal-radius, riemannian-distance, length-in-a-riemannian-metric, connected-space, smooth-manifold-in-rn, riemannian-metric, compact-space, equivalence-relation, path-connected-space, pasting-lemma, homotopy-is-an-equivalence-relation, homotopic-maps-and-induced-homomorphisms, reparametrization-of-paths, continuous-on-compact-is-uniformly-continuous, fundamental-group-of-circle]
proof: full
sources:
  - ref: bishop-riemannian-geometry
    loc: "7.2 Loops and Closed Geodesics, p.49"
    checked: original
    note: "출처는 연속인 고리의 짧은 토막을 하나뿐인 가장 짧은 측지선으로 바꾸면 같은 호모토피류의 길이를 잴 수 있는 곡선이 된다는 것과, 밑점을 움직이는 자유 호모토피류가 기본군의 켤레류에 대응한다는 것을 증명 없이 적는다. (5)는 앞의 것에 증명을 붙인 것이다. 뒤의 것은 (2)의 (iii)의 식까지만 다룬다. 가까운 두 연속 경로의 호모토피 (1)과, 꺾인 측지선이 꼭짓점에 연속으로 따른다는 (4)는 출처가 아르첼라–아스콜리 정리로 하는 일을 대신하려고 둔 것이다."
  - ref: chua-riemannian-geometry
    loc: "Synge's theorem 소소절의 보조정리 (원고 1660–1692행)"
    checked: original
    note: "출처는 콤팩트 다양체에서 고리의 토막을 짧은 측지선으로 바꾸는 단계를 쓰면서 호모토피류가 그대로라는 것을 따로 증명하지 않는다. (3)과 (5)가 그 단계의 증명이다."
  - ref: martelli-geometric-topology
    loc: "4.1.5 Closed geodesics in a hyperbolic manifold, Exercise 4.1.12, p.113"
    checked: original
    note: "출처는 경로연결 공간에서 기본군의 켤레류와 원에서 나가는 연속사상의 호모토피류가 일대일로 대응한다는 것을 연습문제로 두고, 단순한 닫힌 곡선이 상수 곡선과 호모토픽한 것은 기본군의 자명한 원소를 나타낼 때라는 것을 따름정리로 적는다. (2)의 (iii)이 그 대응의 한 부분이고, (iv)가 그 따름정리를 단순하다는 가정 없이 적은 것이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
연속 경로, 상수 연속 경로, 거꾸로 가는 연속 경로 $\gamma^-$는 [[continuous-path|연속 경로]], 경로 호모토픽과 경로류 $[\gamma]$는 [[path-homotopy|경로 호모토피와 경로류]], 경로류의 곱은 [[groupoid-laws-for-paths|경로류의 곱과 군양 법칙]], $x_0$에서의 닫힌 연속 경로는 [[fundamental-group|기본군]], 단일연결은 [[simply-connected-space|단일연결 공간]]의 것이다. 정규 반지름과 $\exp_p^{-1}$은 [[shortest-curves-in-a-normal-ball|정규 공 안의 가장 짧은 곡선]], 고른 정규 반지름은 [[uniform-normal-radius|콤팩트 집합 위의 고른 정규 반지름]], 거리 $d_g$와 공 $B_g(p, r)$는 [[riemannian-distance|리만 거리와 그 위상]], 조각마다 연속미분가능한 곡선과 길이 $\ell_g$는 [[length-in-a-riemannian-metric|계량으로 잰 곡선의 길이]]의 것이다.

**고리와 자유 호모토피.** $X$가 위상공간이라 하자. $\alpha(0) = \alpha(1)$인 $X$의 연속 경로 $\alpha$를 **고리**(loop)라 한다. 곧 $X$의 어떤 점에서의 닫힌 연속 경로이다. 그래프나 화살집의 고리와는 다른 말이다. $X$의 두 고리 $\alpha$, $\beta$에 대하여 연속함수 $H : [0, 1] \times [0, 1] \to X$가 있어 모든 $s, t \in [0, 1]$에서
$$
\begin{gathered}
H(s, 0) = \alpha(s), \\
H(s, 1) = \beta(s), \\
H(0, t) = H(1, t)
\end{gathered}
$$
이면 $\alpha$가 $\beta$와 **자유 호모토픽**(freely homotopic)이라 하고, $H$를 $\alpha$에서 $\beta$로의 **자유 호모토피**라 한다.

아래의 (1), (3), (4), (5)에서 $N$, $m$은 자연수, $M \subseteq \mathbb{R}^N$은 공집합이 아니고 [[connected-space|연결]]인 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$는 $M$ 위의 [[riemannian-metric|리만 계량]]이다. $C \subseteq M$은 [[compact-space|콤팩트 집합]]이고 $\varepsilon$은 $C$의 고른 정규 반지름이다.

**꺾인 측지선.** $n$이 자연수라 하자. $x_0, \dots, x_n \in C$이고 $1 \le i \le n$인 모든 $i$에서 $d_g(x_{i-1}, x_i) < \varepsilon$인 점 $x = x_0 \frown \cdots \frown x_n$ 전체의 집합을 $K_n(C, \varepsilon) \subseteq \mathbb{R}^{(n+1)N}$이라 하자. $x \in K_n(C, \varepsilon)$에 대하여 $\tfrac{i-1}{n} \le s \le \tfrac{i}{n}$에서
$$
\begin{aligned}
&c_x(s) = \exp_{x_{i-1}}\bigl( \\
&\quad (ns - i + 1)\exp_{x_{i-1}}^{-1}(x_i)\bigr)
\end{aligned}
$$
로 정한 $c_x : [0, 1] \to M$을 꼭짓점이 $x_0, \dots, x_n$인 **꺾인 측지선**(broken geodesic)이라 한다. $s = \tfrac{i}{n}$에서 이웃한 두 식의 값은 모두 $x_i$이다.

다음이 성립한다.

1. (가까운 연속 경로) $\alpha : [0, 1] \to M$과 $\beta : [0, 1] \to M$이 연속 경로이고, 모든 $s \in [0, 1]$에서 $\alpha(s) \in C$이고 $d_g(\alpha(s), \beta(s)) < \varepsilon$이라 하자.
   $$
   \begin{aligned}
   &H(s, t) = \\
   &\quad \exp_{\alpha(s)}\bigl(t\exp_{\alpha(s)}^{-1}(\beta(s))\bigr)
   \end{aligned}
   $$
   로 정한 $H : [0, 1] \times [0, 1] \to M$은 연속이고 $H(s, 0) = \alpha(s)$, $H(s, 1) = \beta(s)$이다. $\alpha(0) = \beta(0)$이고 $\alpha(1) = \beta(1)$이면 $H$는 경로 호모토피이고, $\alpha$와 $\beta$가 고리이면 $H$는 자유 호모토피이다.
2. (자유 호모토피의 성질) $X$가 위상공간이고 $\alpha$, $\beta$가 $X$의 고리라 하자.
   - (i) "자유 호모토픽이다"는 $X$의 고리 전체의 집합 위의 [[equivalence-relation|동치관계]]이다. $\alpha$가 $\beta$와 경로 호모토픽이면 자유 호모토픽이다.
   - (ii) (출발점 돌리기) $a \in [0, 1]$이라 하자. $s + a \le 1$이면 값이 $\alpha(s + a)$이고 $s + a \ge 1$이면 값이 $\alpha(s + a - 1)$인 $\alpha_a : [0, 1] \to X$는 $\alpha(a)$에서의 고리이고 $\alpha$와 자유 호모토픽이다.
   - (iii) $H$가 $\alpha$에서 $\beta$로의 자유 호모토피이고 $\tau(t) = H(0, t)$라 하면, $[\alpha][\tau] = [\tau][\beta]$이다.
   - (iv) $\alpha$가 어떤 상수 연속 경로와 자유 호모토픽인 것은 정확히 $\alpha$가 $\alpha(0)$의 상수 연속 경로와 경로 호모토픽일 때이다.
   - (v) $X$가 공집합이 아니고 [[path-connected-space|경로연결]]이라 하자. $X$가 단일연결인 것은 정확히 $X$의 모든 고리가 상수 연속 경로와 자유 호모토픽일 때이다.
3. (정규 공 안에서) $\delta$가 $p \in M$에서의 정규 반지름이라 하자. 상이 $B_g(p, \delta)$에 포함되고 시작점과 끝점이 각각 같은 두 연속 경로는 경로 호모토픽이다.
4. (꺾인 측지선) $n$이 자연수라 하자.
   - (i) $x \in K_n(C, \varepsilon)$이면 $c_x$는 $x_0$에서 $x_n$으로 가는 조각마다 연속미분가능한 곡선이고 $\ell_g(c_x) = \sum_{i=1}^{n} d_g(x_{i-1}, x_i)$이다.
   - (ii) $se_1 \frown x$에서의 값이 $c_x(s)$인 함수는 $0 \le s \le 1$이고 $x \in K_n(C, \varepsilon)$인 점 $se_1 \frown x$ 전체의 집합에서 연속이다.
5. (꺾인 측지선으로 바꾸기) $\alpha : [0, 1] \to M$이 연속 경로이고 $0 = t_0 < t_1 < \cdots < t_n = 1$이라 하자.
   - (i) 모든 $0 \le i \le n$에서 $\alpha(t_i) \in C$이고, 모든 $1 \le i \le n$과 $t \in [t_{i-1}, t_i]$에서 $d_g(\alpha(t_{i-1}), \alpha(t)) < \varepsilon$이면, $\alpha$는 꼭짓점이 $\alpha(t_0), \dots, \alpha(t_n)$인 꺾인 측지선과 경로 호모토픽이다.
   - (ii) $C = \alpha([0, 1])$일 때 (i)의 조건을 만족하는 $n$과 $t_0, \dots, t_n$이 있다. 특히 $M$의 모든 연속 경로는 조각마다 연속미분가능한 곡선과 경로 호모토픽이다.
:::

:::english
**Loops and free homotopy.** Let $X$ be a topological space. A path $\alpha$ in $X$ with $\alpha(0) = \alpha(1)$ is called a closed path, or a **loop**. A loop $\alpha$ is **freely homotopic** to a loop $\beta$ if there is a continuous $H : [0, 1] \times [0, 1] \to X$ such that, for all $s, t \in [0, 1]$,
$$
\begin{gathered}
H(s, 0) = \alpha(s), \\
H(s, 1) = \beta(s), \\
H(0, t) = H(1, t).
\end{gathered}
$$
Such an $H$ is a **free homotopy** from $\alpha$ to $\beta$.

In (1), (3), (4) and (5), $M \subseteq \mathbb{R}^N$ is a nonempty connected smooth manifold of dimension $m \ge 1$ with a Riemannian metric $g$, $C \subseteq M$ is compact, and $\varepsilon$ is a uniform normal radius of $C$.

**Broken geodesics.** Let $n \ge 1$. Let $K_n(C, \varepsilon) \subseteq \mathbb{R}^{(n+1)N}$ be the set of all $x = x_0 \frown \cdots \frown x_n$ with $x_0, \dots, x_n \in C$ and $d_g(x_{i-1}, x_i) < \varepsilon$ for $1 \le i \le n$. For $x \in K_n(C, \varepsilon)$ the curve $c_x : [0, 1] \to M$ given for $\tfrac{i-1}{n} \le s \le \tfrac{i}{n}$ by
$$
\begin{aligned}
&c_x(s) = \exp_{x_{i-1}}\bigl( \\
&\quad (ns - i + 1)\exp_{x_{i-1}}^{-1}(x_i)\bigr)
\end{aligned}
$$
is the **broken geodesic** with vertices $x_0, \dots, x_n$. At $s = \tfrac{i}{n}$ the two adjacent formulas both give $x_i$.

The following hold.

1. (Nearby paths) Let $\alpha, \beta : [0, 1] \to M$ be paths with $\alpha(s) \in C$ and $d_g(\alpha(s), \beta(s)) < \varepsilon$ for all $s \in [0, 1]$. The map $H : [0, 1] \times [0, 1] \to M$ given by
   $$
   \begin{aligned}
   &H(s, t) = \\
   &\quad \exp_{\alpha(s)}\bigl(t\exp_{\alpha(s)}^{-1}(\beta(s))\bigr)
   \end{aligned}
   $$
   is continuous, with $H(s, 0) = \alpha(s)$ and $H(s, 1) = \beta(s)$. If $\alpha(0) = \beta(0)$ and $\alpha(1) = \beta(1)$, then $H$ is a path homotopy; if $\alpha$ and $\beta$ are loops, then $H$ is a free homotopy.
2. (Properties of free homotopy) Let $X$ be a topological space and let $\alpha$, $\beta$ be loops in $X$.
   - (i) Being freely homotopic is an equivalence relation on the set of all loops in $X$. If $\alpha$ is path homotopic to $\beta$, then it is freely homotopic to $\beta$.
   - (ii) (Rotating the starting point) Let $a \in [0, 1]$. The map $\alpha_a : [0, 1] \to X$ with value $\alpha(s + a)$ if $s + a \le 1$ and $\alpha(s + a - 1)$ if $s + a \ge 1$ is a loop based at $\alpha(a)$ and is freely homotopic to $\alpha$.
   - (iii) If $H$ is a free homotopy from $\alpha$ to $\beta$ and $\tau(t) = H(0, t)$, then $[\alpha][\tau] = [\tau][\beta]$.
   - (iv) $\alpha$ is freely homotopic to some constant path if and only if $\alpha$ is path homotopic to the constant path at $\alpha(0)$.
   - (v) Let $X$ be nonempty and path-connected. Then $X$ is simply connected if and only if every loop in $X$ is freely homotopic to a constant path.
3. (Inside a normal ball) Let $\delta$ be a normal radius at $p \in M$. Two paths whose images lie in $B_g(p, \delta)$ and which have the same starting point and the same endpoint are path homotopic.
4. (Broken geodesics) Let $n \ge 1$.
   - (i) If $x \in K_n(C, \varepsilon)$, then $c_x$ is a piecewise continuously differentiable curve from $x_0$ to $x_n$ with $\ell_g(c_x) = \sum_{i=1}^{n} d_g(x_{i-1}, x_i)$.
   - (ii) The function whose value at $se_1 \frown x$ is $c_x(s)$ is continuous on the set of all points $se_1 \frown x$ with $0 \le s \le 1$ and $x \in K_n(C, \varepsilon)$.
5. (Replacing a path by a broken geodesic) Let $\alpha : [0, 1] \to M$ be a path and $0 = t_0 < t_1 < \cdots < t_n = 1$.
   - (i) If $\alpha(t_i) \in C$ for all $0 \le i \le n$, and $d_g(\alpha(t_{i-1}), \alpha(t)) < \varepsilon$ for all $1 \le i \le n$ and $t \in [t_{i-1}, t_i]$, then $\alpha$ is path homotopic to the broken geodesic with vertices $\alpha(t_0), \dots, \alpha(t_n)$.
   - (ii) For $C = \alpha([0, 1])$ there are $n$ and $t_0, \dots, t_n$ satisfying the condition in (i). In particular, every path in $M$ is path homotopic to a piecewise continuously differentiable curve.
:::

## 직관

두 사람이 같은 시각에 출발해 늘 손이 닿을 거리에서 걷는다고 합시다. 두 사람 사이에는 언제나 가장 짧은 측지선이 하나 있습니다. 한 사람이 걸은 길을 이 짧은 측지선들을 따라 한꺼번에 밀면 다른 사람이 걸은 길이 됩니다. 이 밀기가 (1)의 호모토피입니다. 두 사람이 아주 가까울 때 그 사이의 측지선이 하나뿐이고 두 사람의 자리에 따라 연속으로 변한다는 것이 꼭 필요합니다.

고리를 다룰 때는 출발점을 고정할지 말지를 정해야 합니다. 기본군은 밑점에 못을 박아 둔 고리를 봅니다. 고무줄을 기둥에 감고 아무 데도 못 박지 않은 채로 미는 것이 자유 호모토피입니다. 둘은 다른 관계이지만, 한 점으로 오므라드는지를 물을 때에는 답이 같습니다. (2)의 (iv)가 그것입니다.

연속 경로는 아주 거칠 수 있어서 길이조차 말할 수 없기도 합니다. 그러나 짧은 토막마다 양 끝만 남기고 곧은 측지선으로 바꾸면 호모토피류를 바꾸지 않고 길이를 잴 수 있는 길을 얻습니다. 더구나 꺾인 측지선은 꼭짓점 유한 개로 정해지므로, 길 전체를 다루는 문제가 점 유한 개를 다루는 문제로 바뀝니다.

## 증명

:::idea
(1)은 가까운 두 점을 잇는 측지선이 두 점에 연속으로 따른다는 것을 그대로 쓴다. (2)의 (iii)은 정사각형의 두 변을 따라가는 경로가 경로 호모토픽이라는 것이고, 나머지는 군의 계산이다. (5)는 토막마다 (3)을 쓴다.
:::

:::hint
(2)의 (iv)에서 $\beta$가 상수이면 (iii)은 $[\alpha][\tau] = [\tau]$가 된다. $[\tau^-]$를 오른쪽에 곱해 보라.
:::

:::hint
(3)에서는 정규 공을 접공간의 공으로 옮겨 놓고 선분을 따라 민다.
:::

:::proof
"고른 (n)"은 콤팩트 집합 위의 고른 정규 반지름, "정규 (n)"은 정규 공 안의 가장 짧은 곡선, "군양 (n)"은 경로류의 곱과 군양 법칙, "붙이기 (n)"은 [[pasting-lemma|붙이기 보조정리]]의 번호이다. 정사각형 $[0, 1] \times [0, 1]$에는 곱위상을 준다.

**(1).** $\varepsilon$에 맞는 열린집합 $O \supseteq C$를 잡으면 고른 (2)에 의해 $te_1 \frown p \frown q$를 $\exp_p(t\exp_p^{-1}(q))$로 보내는 사상은 $0 \le t \le 1$, $p \in O$, $q \in M$, $d_g(p, q) < \varepsilon$인 점의 집합에서 연속이다. $(s, t)$를 $te_1 \frown \alpha(s) \frown \beta(s)$로 보내는 사상은 연속이고 값이 이 집합에 들므로, 합성한 $H$도 연속이다. $H(s, 0) = \exp_{\alpha(s)}(0) = \alpha(s)$이고 $H(s, 1) = \beta(s)$이다. $\alpha(0) = \beta(0)$이면 $\exp_{\alpha(0)}^{-1}(\beta(0)) = 0$이므로 모든 $t$에서 $H(0, t) = \alpha(0)$이고, $\alpha(1) = \beta(1)$이면 같은 까닭으로 $H(1, t) = \alpha(1)$이다. $\alpha$와 $\beta$가 고리이면 $H(0, t)$와 $H(1, t)$는 같은 점 $\alpha(0) = \alpha(1)$, $\beta(0) = \beta(1)$으로 만든 값이므로 같다.

**(2)의 (i).** [[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의 (3)의 (i), (ii), (iii)에서 $[0, 1]$에서 $X$로 가는 연속함수의 호모토피를 만드는 세 식은 $H(s, t) = \alpha(s)$, $H(s, 1 - t)$, 그리고 두 호모토피를 $t$ 방향으로 이은 것이다. 주어진 호모토피가 모든 $t$에서 $H(0, t) = H(1, t)$를 만족하면 세 식으로 얻은 것도 그렇다. 따라서 동치관계이다. 고리 $\alpha$에서 고리 $\beta$로의 경로 호모토피는 $H(0, t) = \alpha(0) = \alpha(1) = H(1, t)$를 만족하므로 자유 호모토피이다.

**(2)의 (ii).** $[0, 2]$에서 $0 \le u \le 1$이면 $\hat{\alpha}(u) = \alpha(u)$, $1 \le u \le 2$이면 $\hat{\alpha}(u) = \alpha(u - 1)$이라 하자. $u = 1$에서 두 값은 $\alpha(1) = \alpha(0)$으로 같으므로 $\hat{\alpha}$는 잘 정해지고 붙이기 (3)에 의해 연속이다. $H(s, t) = \hat{\alpha}(s + ta)$로 정하면 $H$는 연속이고 $H(s, 0) = \alpha(s)$, $H(s, 1) = \hat{\alpha}(s + a) = \alpha_a(s)$이다. 또
$$
\begin{aligned}
H(1, t) &= \hat{\alpha}(1 + ta) = \alpha(ta) \\
&= H(0, t)
\end{aligned}
$$
이다. $t = 1$로 두면 $\alpha_a(0) = \alpha_a(1) = \alpha(a)$이다.

**(2)의 (iii).** [[homotopic-maps-and-induced-homomorphisms|호모토픽한 사상이 유도하는 준동형]]의 (1)을 공간 $[0, 1]$, 두 사상 $\alpha, \beta : [0, 1] \to X$, 호모토피 $H$, 그리고 $0$에서 $1$로 가는 연속 경로인 $[0, 1]$의 항등함수에 쓴다. 호모토피의 $0$에서의 자취는 $\tau$이고 $1$에서의 자취는 $H(1, t) = H(0, t)$이므로 역시 $\tau$이다. 따라서 $[\alpha][\tau] = [\tau][\beta]$이다.

**(2)의 (iv).** $\alpha$가 $\alpha(0)$의 상수 연속 경로와 경로 호모토픽이면 (i)에 의해 자유 호모토픽이다. 거꾸로 $\beta$가 $y$의 상수 연속 경로이고 $H$가 $\alpha$에서 $\beta$로의 자유 호모토피라 하자. $\tau$는 $\alpha(0)$에서 $y$로 가는 연속 경로이고, (iii)과 군양 (4)에 의해 $[\alpha][\tau] = [\tau][\beta] = [\tau]$이다. 오른쪽에 $[\tau^-]$를 곱하면 군양 (3)에 의해 $[\alpha]\bigl([\tau][\tau^-]\bigr) = [\tau][\tau^-]$이다. 군양 (5)의 (ii)에 의해 $[\tau][\tau^-]$는 $\alpha(0)$의 상수 연속 경로의 경로류이므로, 군양 (4)에 의해 $[\alpha]$가 그 경로류이다.

**(2)의 (v).** 기본군의 (4)에 의해, $X$가 단일연결인 것은 정확히 모든 고리 $\alpha$가 $\alpha(0)$의 상수 연속 경로와 경로 호모토픽일 때이다. (iv)에 의해 이것은 모든 고리가 상수 연속 경로와 자유 호모토픽인 것과 같다.

**(3).** 두 연속 경로를 $\alpha$, $\beta$라 하고 $V = \{v \in T_pM : |v|_g < \delta\}$라 하자. 정규 (3)의 (i)과 (iii)에 의해 $\exp_p$는 $V$에서 $B_g(p, \delta)$로 가는 위상동형사상이다. $a(s) = \exp_p^{-1}(\alpha(s))$, $b(s) = \exp_p^{-1}(\beta(s))$라 하면 $a$와 $b$는 연속이고, $0 \le t \le 1$에서
$$
\begin{aligned}
&|(1 - t)a(s) + tb(s)|_g \\
&\quad \le (1 - t)|a(s)|_g + t|b(s)|_g \\
&\quad < \delta
\end{aligned}
$$
이다. 따라서 $F(s, t) = \exp_p\bigl((1 - t)a(s) + tb(s)\bigr)$는 정해지고 연속이며 $F(s, 0) = \alpha(s)$, $F(s, 1) = \beta(s)$이다. $a(0) = b(0)$이고 $a(1) = b(1)$이므로 $F(0, t) = \alpha(0)$, $F(1, t) = \alpha(1)$이다. 곧 $F$는 경로 호모토피이다.

**(4).** $1 \le i \le n$이라 하자. 고른 (2)에 의해 $u \in [0, 1]$에서의 값이 $\exp_{x_{i-1}}(u\exp_{x_{i-1}}^{-1}(x_i))$인 곡선은 $x_{i-1}$에서 $x_i$로 가는 길이가 $d_g(x_{i-1}, x_i)$인 측지선이다. $c_x$의 $i$번째 토막은 이것을 $u = ns - i + 1$로 다시 매긴 것이므로 매끄럽고 길이가 같다(계량으로 잰 곡선의 길이의 (2)의 (iv)). 같은 항목의 (2)의 (ii)를 되풀이해 쓰면 (i)이 나온다.

(ii) $\tfrac{i-1}{n} \le s \le \tfrac{i}{n}$인 점의 집합에서 이 함수는 $se_1 \frown x$를 $(ns - i + 1)e_1 \frown x_{i-1} \frown x_i$로 보내는 연속 사상과 고른 (2)의 연속 사상의 합성이므로 연속이다. 이런 집합 $n$개는 전체 집합에서 닫혀 있고 전체를 덮으므로, 붙이기 (3)을 되풀이해 쓰면 연속이다.

**(5)의 (i).** $x_i = \alpha(t_i)$라 하자. $d_g(x_{i-1}, x_i) < \varepsilon$이므로 $x = x_0 \frown \cdots \frown x_n$은 $K_n(C, \varepsilon)$의 점이다. $\varphi : [0, 1] \to [0, 1]$를 $\tfrac{i-1}{n} \le s \le \tfrac{i}{n}$에서 $\varphi(s) = t_{i-1} + (ns - i + 1)(t_i - t_{i-1})$로 정하면 $\varphi$는 연속이고 $\varphi(0) = 0$, $\varphi(1) = 1$이므로, [[reparametrization-of-paths|연속 경로의 매개변수 바꾸기]]의 (3)에 의해 $\alpha \circ \varphi$는 $\alpha$와 경로 호모토픽이다.

$1 \le i \le n$이고 $u \in [0, 1]$에서 $\alpha_i(u) = \alpha(\varphi(\tfrac{i - 1 + u}{n}))$, $c_i(u) = c_x(\tfrac{i - 1 + u}{n})$라 하자. 둘은 $x_{i-1}$에서 $x_i$로 가는 연속 경로이고, 상은 $B_g(x_{i-1}, \varepsilon)$에 포함된다. $\alpha_i$는 가정에 의해 그렇고, $c_i(u) = \exp_{x_{i-1}}(uv)$, $|v|_g = d_g(x_{i-1}, x_i) < \varepsilon$이므로 $c_i$는 정규 (3)의 (i)에 의해 그렇다. $\varepsilon$은 $x_{i-1}$에서의 정규 반지름이므로(고른 (1)의 (i)) (3)에 의해 $\alpha_i$에서 $c_i$로의 경로 호모토피 $G_i$가 있다. $\tfrac{i-1}{n} \le s \le \tfrac{i}{n}$에서 $H(s, t) = G_i(ns - i + 1, t)$라 하면, $s = \tfrac{i}{n}$에서 이웃한 두 식의 값이 모두 $x_i$이므로 $H$는 잘 정해지고 붙이기 (3)에 의해 연속이다. $H$는 $\alpha \circ \varphi$에서 $c_x$로의 경로 호모토피이다. 경로 호모토픽은 동치관계이므로(호모토피는 동치관계이다의 (4)) $\alpha$는 $c_x$와 경로 호모토픽이다.

**(5)의 (ii).** $C = \alpha([0, 1])$은 콤팩트이므로 고른 (1)에 의해 고른 정규 반지름이 있다. $\alpha$는 $[0, 1]$에서 거리공간 $(M, d_g)$로 가는 연속함수이므로 고르게 연속이다([[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]의 (1)). 따라서 $|t - t'| \le \tfrac{1}{n}$이면 $d_g(\alpha(t), \alpha(t')) < \varepsilon$인 자연수 $n$이 있고, $t_i = \tfrac{i}{n}$으로 두면 된다. 꺾인 측지선은 (4)의 (i)에 의해 조각마다 연속미분가능하다.
:::

## 예시와 반례

:::example[구면 위의 가까운 두 고리]
$\mathbb{S}^2$는 콤팩트이므로 $\mathbb{S}^2$ 자신의 고른 정규 반지름 $\varepsilon$이 있습니다. 적도를 한 바퀴 도는 고리와, 위도가 $\theta$인 위도선을 같은 시각에 같은 경도에 있도록 도는 고리를 봅시다. 같은 시각의 두 점을 잇는 경선 토막은 길이가 $\theta$이므로 $0 < \theta < \varepsilon$이면 (1)을 쓸 수 있고, (1)의 $H$는 경선을 따라 적도를 위로 미는 호모토피입니다.
:::

:::example[꼭짓점 네 개로 바꾼 원]
$\mathbb{R}^2$에서 $\alpha(s) = (\cos 2\pi s, \sin 2\pi s)$의 네 점 $s = 0, \tfrac{1}{4}, \tfrac{1}{2}, \tfrac{3}{4}$과 끝점을 꼭짓점으로 하는 꺾인 측지선은 원에 내접하는 정사각형이고 길이는 $4\sqrt{2}$입니다. $4\sqrt{2} < 2\pi$이므로 길이는 줄었고, $\mathbb{R}^2$의 콤팩트 집합에서는 모든 양수가 고른 정규 반지름이므로 (5)에 의해 경로 호모토픽입니다.
:::

:::counterexample[가깝지 않으면 호모토픽이 아닐 수 있다]
$\mathbb{R}^2$의 점 $(x, y)$를 복소수 $x + yi$로 읽읍시다. 원 $\mathbb{S}^1$에서 한 바퀴 도는 고리 $\alpha(s) = (\cos 2\pi s, \sin 2\pi s)$와 $(1, 0)$의 상수 연속 경로는 자유 호모토픽이 아닙니다. 자유 호모토픽이라면 (2)의 (iv)에 의해 $\alpha$가 상수 연속 경로와 경로 호모토픽이어야 하는데, 그렇지 않습니다([[fundamental-group-of-circle|원의 기본군]]의 (1)과 (2)). $s = \tfrac{1}{2}$에서 두 점은 마주 보고, 그 사이의 가장 짧은 측지선은 둘입니다.
:::

:::counterexample[출발점을 돌린 고리는 경로 호모토픽이 아닐 수 있다]
경로 호모토픽인 두 연속 경로는 시작점이 같아야 합니다. 원에서 한 바퀴 도는 고리의 출발점을 반 바퀴 돌리면 시작점이 달라지므로 처음 고리와 경로 호모토픽이 아닙니다. (2)의 (ii)에 의해 자유 호모토픽입니다.
:::

## 확인 질문

:::check[$\mathbb{R}^2$의 모든 고리는 서로 자유 호모토픽인가?]
그렇습니다. $\mathbb{R}^2$는 단일연결이므로 (2)의 (v)에 의해 모든 고리는 어떤 상수 연속 경로와 자유 호모토픽입니다. 두 상수 연속 경로는 두 점을 잇는 연속 경로를 따라 밀어 서로 옮길 수 있습니다.
:::

:::check[꼭짓점 $x_{i-1}$과 $x_i$가 같으면 꺾인 측지선의 $i$번째 토막은 어떻게 되는가?]
$\exp_{x_{i-1}}^{-1}(x_i) = 0$이므로 그 토막은 상수 곡선이고 길이는 $0$입니다. 그래서 꺾인 측지선의 속력은 토막마다 다를 수 있고 $0$일 수도 있습니다.
:::

---
title: 꺾은선 그림의 회전계
title_en: The Rotation System of a Polygonal Drawing
aliases: [그림의 회전계, 반시계 방향으로 잰 각, 부채꼴, 다트의 오른쪽 영역, rotation system of a drawing, counterclockwise angle, region to the right of a dart]
kind: theorem
field: combinatorics
msc: ["05C10", "57M15"]
level: undergrad
summary: 꺾은선 그림의 꼭짓점마다, 변을 나가는 방향에서 반시계 방향으로 처음 만나는 변으로 보내는 규칙은 회전계이다. 다트를 따라갈 때 오른쪽에 놓이는 그림의 영역은 변의 어느 점에서 보아도 같고, 회전계의 면을 따라가는 동안 바뀌지 않는다. 부분그래프로 제한한 그림의 회전계는 원래 회전계를 내린 것이다.
requires: [graph, degree-and-handshake-lemma, subgraph, drawing-of-a-graph, complement-of-a-drawing, polygonal-drawing, edges-and-regions-of-a-drawing, rotation-system, faces-of-a-rotation-system, euler-inequality-for-rotation-systems, first-return-permutation, orbits-of-a-permutation, polar-form, unit-circle-parametrization, complex-exponential-function, continuity-of-complex-exponential, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, complex-conjugate, modulus-of-complex-number, complex-plane-as-metric-space, arcs-do-not-separate-the-plane, open-ball, boundary, connected-component, product-of-path-connected-spaces, continuous-image-of-path-connected, path-connected-space, continuous-image-of-connected, locally-constant-function, maximum-of-finite-set]
proof: full
sources:
  - ref: afp-planarity-certificates
    loc: "초록"
    checked: original
    note: "출처의 초록은 평면성을 combinatorial map 으로 형식화했다고 적는다. 회전계는 이 사이트가 강의 '그래프 이론 2'에서 정의한 것이고, 출처의 초록에는 그림에서 그런 자료를 얻는 방법이 적혀 있지 않다. 이 항목의 진술과 증명은 이 사이트가 썼다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.10 Coloring Planar Graphs, Theorem 5.10.6 의 증명 (pp.127–128)과 Figure 5.10.4 (p.128)"
    checked: original
    note: "출처는 차수가 5 인 꼭짓점 둘레의 이웃 다섯에 Figure 5.10.4 처럼 v1 부터 v5 까지 차례로 이름을 붙이고 그 차례를 증명에 쓴다. 차례가 무엇인지는 그림으로만 보인다. 이 항목의 (2)는 꺾은선 그림에서 그런 차례를 각으로 정한 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G = (V, E)$는 [[graph|그래프]]이고 $\mathfrak{s}$는 $G$의 [[polygonal-drawing|꺾은선 그림]]이다. 자리 $\mathfrak{s}(v)$, 변의 호 $\mathfrak{s}(e)$, 상 $|\mathfrak{s}|$, $\mathfrak{s}|_H$, $\mathfrak{s}$를 옮긴 그림은 [[drawing-of-a-graph|그래프의 그림]]의 것이고, 변 $\{v, w\}$가 $v$에서 나가는 방향 $u_{\mathfrak{s}}(v, w)$와 복소수 $p$, $q$를 잇는 선분 $[p, q]$는 꺾은선 그림의 것이며, 영역은 [[complement-of-a-drawing|그림의 영역]]의 것이다. 다트, 꼬리, 머리, $D_G$, $D_G(v)$, 회전계는 [[rotation-system|다트와 회전계]], 면 치환 $\varphi_\rho$와 면은 [[faces-of-a-rotation-system|회전계의 면]], 처음 돌아오는 치환 $\rho_{\downarrow A}$는 [[first-return-permutation|처음 돌아오는 치환]]의 것이다. $\mathbb{T}$는 절댓값이 $1$인 복소수 전체의 집합이고([[unit-circle-parametrization|원 𝕋 의 매개화]]), $B(x, r)$는 [[open-ball|열린 공]], $\partial P$는 [[boundary|경계]]의 것이다. 다트 $d = (v, w)$를 뒤집은 다트 $(w, v)$를 $d^-$로, 방향 $u_{\mathfrak{s}}(v, w)$를 $u_{\mathfrak{s}}(d)$로도 쓴다. $(d^-)^- = d$이고 $\varphi_\rho(d) = \rho(d^-)$이다.

**반시계 방향으로 잰 각.** $u, u' \in \mathbb{T}$에 대하여 $u' = u\exp(i\theta)$이고 $0 < \theta \le 2\pi$인 실수 $\theta$가 정확히 하나 있다. 이 $\theta$를 $u$에서 $u'$까지 **반시계 방향으로 잰 각**이라 하고 $\operatorname{ccw}(u, u')$으로 쓴다. $u = u'$일 때의 값은 $0$이 아니라 $2\pi$이다.

**부채꼴.** $z \in \mathbb{C}$, $r > 0$, $u, u' \in \mathbb{T}$에 대하여
$$
\begin{aligned}
W(z; r, u, u') = \{&z + su\exp(it) : \\
&0 < s < r, \\
&0 < t < \operatorname{ccw}(u, u')\}
\end{aligned}
$$
로 둔다. 중심 $z$도, 두 방향 $u$, $u'$의 반지름 위의 점도 들어 있지 않다.

**그림의 회전계.** $d \in D_G(v)$라 하자. 아래 (2)에 의해 $D_G(v)$의 다트 $d'$ 가운데 $\operatorname{ccw}\bigl(u_{\mathfrak{s}}(d), u_{\mathfrak{s}}(d')\bigr)$이 가장 작은 것이 정확히 하나 있다. 이때 $d' = d$도 후보이고 그 값은 $2\pi$이다. 그 다트를 $\rho_{\mathfrak{s}}(d)$로 정한 함수 $\rho_{\mathfrak{s}} : D_G \to D_G$를 그림 $\mathfrak{s}$의 **회전계**라 한다. 부채꼴 $W\bigl(\mathfrak{s}(v); r, u_{\mathfrak{s}}(d), u_{\mathfrak{s}}(\rho_{\mathfrak{s}}(d))\bigr)$를 $W_{\mathfrak{s}}(d, r)$로 쓴다.

**오른쪽 영역.** 다트 $d$에 대하여, 충분히 작은 모든 $r > 0$에서 $W_{\mathfrak{s}}(d^-, r)$를 포함하는 $\mathfrak{s}$의 영역이 아래 (2)의 (iii)에 의해 하나로 정해진다. 그 영역을 $d$의 **오른쪽 영역**이라 하고 $R_{\mathfrak{s}}(d)$로 쓴다. 오른쪽이라 부르는 까닭은 (3)이다.

다음이 성립한다.

1. (각과 부채꼴) $u, u', c, \lambda \in \mathbb{T}$, $z \in \mathbb{C}$, $r > 0$이라 하자.
   - (i) $0 < t \le 2\pi$이면 $\operatorname{ccw}(u, u\exp(it)) = t$이다. $u \ne u'$이면 $\operatorname{ccw}(u, u') + \operatorname{ccw}(u', u) = 2\pi$이다. 또 $\operatorname{ccw}(\lambda u, \lambda u') = \operatorname{ccw}(u, u')$이고 $\operatorname{ccw}(\overline{u}, \overline{u'}) = \operatorname{ccw}(u', u)$이다.
   - (ii) $W(z; r, u, u')$은 공집합이 아니고 경로연결이다. $s > 0$일 때 $z + sc \in W(z; r, u, u')$인 것은 정확히 $s < r$이고 $\operatorname{ccw}(u, c) < \operatorname{ccw}(u, u')$일 때이다.
   - (iii) $0 < t < r$이고 $\delta > 0$이면, $0 < s < \delta$인 어떤 $s$에서 $z + (t + is)u$와 $z + (t - is)u'$이 둘 다 $W(z; r, u, u')$에 든다.
2. (회전계)
   - (i) $\rho_{\mathfrak{s}}$는 $G$의 회전계이다.
   - (ii) $d \in D_G(v)$이고 $n = \deg_G(v)$이면, $1 \le k \le n - 1$인 정수 $k$에 대한 $\operatorname{ccw}\bigl(u_{\mathfrak{s}}(d), u_{\mathfrak{s}}(\rho_{\mathfrak{s}}^k(d))\bigr)$은 $k$가 커질 때 순증가하고 모두 $2\pi$보다 작으며, $D_G(v)$는 서로 다른 다트 $d, \rho_{\mathfrak{s}}(d), \dots, \rho_{\mathfrak{s}}^{n-1}(d)$로 이루어진다.
   - (iii) $d \in D_G$이면 어떤 $r_0 > 0$에 대하여 $0 < r \le r_0$인 모든 $r$에서 $W_{\mathfrak{s}}(d, r) \cap |\mathfrak{s}| = \emptyset$이고, 이 부채꼴은 모두 $\mathfrak{s}$의 같은 영역 하나에 포함된다.
3. (변의 오른쪽) $d = (v, w) \in D_G$, $e = \{v, w\}$라 하고, $q_0, \dots, q_m$을 $q_0 = \mathfrak{s}(v)$, $q_m = \mathfrak{s}(w)$인 $\mathfrak{s}(e)$의 꺾은선 그림 항목 (1)의 (i)의 열이라 하자. $1 \le j \le m$이고 $x$가 선분 $[q_{j-1}, q_j]$의 양 끝이 아닌 점이며 $\tau = (q_j - q_{j-1})/|q_j - q_{j-1}|$라 하자.
   - (i) 어떤 $\delta > 0$에 대하여 $0 < s < \delta$인 모든 $s$에서 $x - is\tau \in R_{\mathfrak{s}}(d)$이고 $x + is\tau \in R_{\mathfrak{s}}(d^-)$이다.
   - (ii) 어떤 $r > 0$에 대하여 $B(x, r) - |\mathfrak{s}| \subseteq R_{\mathfrak{s}}(d) \cup R_{\mathfrak{s}}(d^-)$이다.
   - (iii) $\mathfrak{s}$의 영역 $P$에 대하여, $\mathfrak{s}(e) \subseteq \partial P$인 것은 정확히 $P = R_{\mathfrak{s}}(d)$이거나 $P = R_{\mathfrak{s}}(d^-)$일 때이다.
4. (면을 따라가는 동안) $\varphi$를 $\rho_{\mathfrak{s}}$의 면 치환이라 하자. 모든 $d \in D_G$에서 $R_{\mathfrak{s}}(\varphi(d)) = R_{\mathfrak{s}}(d)$이다. 따라서 $(G, \rho_{\mathfrak{s}})$의 같은 면에 있는 두 다트의 오른쪽 영역은 같다.
5. (부분그래프) $H$가 $G$의 부분그래프이면 $\rho_{\mathfrak{s}|_H} = (\rho_{\mathfrak{s}})_{\downarrow D_H}$이다.
6. (옮기기) $\lambda$, $\mu$가 복소수이고 $\lambda \ne 0$이라 하자. $h(z) = \lambda z + \mu$이면 $\mathfrak{s}$를 $h$로 옮긴 그림의 회전계는 $\rho_{\mathfrak{s}}$이다. $h(z) = \lambda \overline{z} + \mu$이면 옮긴 그림의 회전계는 $\rho_{\mathfrak{s}}^{-1}$이다.
:::

:::english
Let $G = (V, E)$ be a graph and let $\mathfrak{s}$ be a polygonal drawing of $G$. Positions $\mathfrak{s}(v)$, arcs $\mathfrak{s}(e)$ of edges, the image $|\mathfrak{s}|$, $\mathfrak{s}|_H$ and the drawing obtained by moving $\mathfrak{s}$ are as in the entry on drawings of a graph, the direction $u_{\mathfrak{s}}(v, w)$ in which the edge $\{v, w\}$ leaves $v$ and the segment $[p, q]$ joining complex numbers $p$, $q$ are as in the entry on polygonal drawings, and regions are as in the entry on regions of a drawing. Darts, tails, heads, $D_G$, $D_G(v)$ and rotation systems are as in the entry on darts and rotation systems, the face permutation $\varphi_\rho$ and faces as in the entry on faces of a rotation system, and the first-return permutation $\rho_{\downarrow A}$ as in the entry of that name. The set $\mathbb{T}$ consists of all complex numbers of absolute value $1$, $B(x, r)$ is the open ball, and $\partial P$ is the boundary. For a dart $d = (v, w)$ the reversed dart $(w, v)$ is written $d^-$, and the direction $u_{\mathfrak{s}}(v, w)$ is also written $u_{\mathfrak{s}}(d)$. We have $(d^-)^- = d$ and $\varphi_\rho(d) = \rho(d^-)$.

**Counterclockwise angles.** For $u, u' \in \mathbb{T}$ there is exactly one real number $\theta$ with $u' = u\exp(i\theta)$ and $0 < \theta \le 2\pi$. This $\theta$ is called the **counterclockwise angle** from $u$ to $u'$ and is written $\operatorname{ccw}(u, u')$. For $u = u'$ the value is $2\pi$, not $0$.

**Sectors.** For $z \in \mathbb{C}$, $r > 0$ and $u, u' \in \mathbb{T}$ put
$$
\begin{aligned}
W(z; r, u, u') = \{&z + su\exp(it) : \\
&0 < s < r, \\
&0 < t < \operatorname{ccw}(u, u')\}.
\end{aligned}
$$
Neither the centre $z$ nor the points on the radii in the two directions $u$, $u'$ belong to it.

**The rotation system of a drawing.** Let $d \in D_G(v)$. By (2) below there is exactly one dart $d'$ in $D_G(v)$ for which $\operatorname{ccw}\bigl(u_{\mathfrak{s}}(d), u_{\mathfrak{s}}(d')\bigr)$ is smallest. Here $d' = d$ is also a candidate, with value $2\pi$. The function $\rho_{\mathfrak{s}} : D_G \to D_G$ whose value $\rho_{\mathfrak{s}}(d)$ is that dart is called the **rotation system** of the drawing $\mathfrak{s}$. The sector $W\bigl(\mathfrak{s}(v); r, u_{\mathfrak{s}}(d), u_{\mathfrak{s}}(\rho_{\mathfrak{s}}(d))\bigr)$ is written $W_{\mathfrak{s}}(d, r)$.

**The region to the right.** For a dart $d$, (2)(iii) below determines exactly one region of $\mathfrak{s}$ containing $W_{\mathfrak{s}}(d^-, r)$ for all sufficiently small $r > 0$. That region is called the **region to the right** of $d$ and is written $R_{\mathfrak{s}}(d)$. The reason for the word right is (3).

The following hold.

1. (Angles and sectors) Let $u, u', c, \lambda \in \mathbb{T}$, $z \in \mathbb{C}$ and $r > 0$.
   - (i) If $0 < t \le 2\pi$, then $\operatorname{ccw}(u, u\exp(it)) = t$. If $u \ne u'$, then $\operatorname{ccw}(u, u') + \operatorname{ccw}(u', u) = 2\pi$. Moreover $\operatorname{ccw}(\lambda u, \lambda u') = \operatorname{ccw}(u, u')$ and $\operatorname{ccw}(\overline{u}, \overline{u'}) = \operatorname{ccw}(u', u)$.
   - (ii) $W(z; r, u, u')$ is nonempty and path-connected. For $s > 0$ we have $z + sc \in W(z; r, u, u')$ if and only if $s < r$ and $\operatorname{ccw}(u, c) < \operatorname{ccw}(u, u')$.
   - (iii) If $0 < t < r$ and $\delta > 0$, then for some $s$ with $0 < s < \delta$ both $z + (t + is)u$ and $z + (t - is)u'$ belong to $W(z; r, u, u')$.
2. (The rotation system)
   - (i) $\rho_{\mathfrak{s}}$ is a rotation system of $G$.
   - (ii) If $d \in D_G(v)$ and $n = \deg_G(v)$, then the numbers $\operatorname{ccw}\bigl(u_{\mathfrak{s}}(d), u_{\mathfrak{s}}(\rho_{\mathfrak{s}}^k(d))\bigr)$ for integers $k$ with $1 \le k \le n - 1$ strictly increase with $k$ and are all less than $2\pi$, and $D_G(v)$ consists of the distinct darts $d, \rho_{\mathfrak{s}}(d), \dots, \rho_{\mathfrak{s}}^{n-1}(d)$.
   - (iii) If $d \in D_G$, then there is $r_0 > 0$ such that $W_{\mathfrak{s}}(d, r) \cap |\mathfrak{s}| = \emptyset$ for all $r$ with $0 < r \le r_0$, and all these sectors are contained in one and the same region of $\mathfrak{s}$.
3. (The right side of an edge) Let $d = (v, w) \in D_G$ and $e = \{v, w\}$, and let $q_0, \dots, q_m$ be a sequence for $\mathfrak{s}(e)$ as in (1)(i) of the entry on polygonal drawings with $q_0 = \mathfrak{s}(v)$, $q_m = \mathfrak{s}(w)$. Let $1 \le j \le m$, let $x$ be a point of the segment $[q_{j-1}, q_j]$ other than its endpoints, and let $\tau = (q_j - q_{j-1})/|q_j - q_{j-1}|$.
   - (i) There is $\delta > 0$ such that $x - is\tau \in R_{\mathfrak{s}}(d)$ and $x + is\tau \in R_{\mathfrak{s}}(d^-)$ for all $s$ with $0 < s < \delta$.
   - (ii) There is $r > 0$ with $B(x, r) - |\mathfrak{s}| \subseteq R_{\mathfrak{s}}(d) \cup R_{\mathfrak{s}}(d^-)$.
   - (iii) For a region $P$ of $\mathfrak{s}$ we have $\mathfrak{s}(e) \subseteq \partial P$ if and only if $P = R_{\mathfrak{s}}(d)$ or $P = R_{\mathfrak{s}}(d^-)$.
4. (Along a face) Let $\varphi$ be the face permutation of $\rho_{\mathfrak{s}}$. Then $R_{\mathfrak{s}}(\varphi(d)) = R_{\mathfrak{s}}(d)$ for all $d \in D_G$. Hence two darts in the same face of $(G, \rho_{\mathfrak{s}})$ have the same region to the right.
5. (Subgraphs) If $H$ is a subgraph of $G$, then $\rho_{\mathfrak{s}|_H} = (\rho_{\mathfrak{s}})_{\downarrow D_H}$.
6. (Moving) Let $\lambda$, $\mu$ be complex numbers with $\lambda \ne 0$. If $h(z) = \lambda z + \mu$, then the rotation system of the drawing obtained by moving $\mathfrak{s}$ by $h$ is $\rho_{\mathfrak{s}}$. If $h(z) = \lambda \overline{z} + \mu$, then the rotation system of the moved drawing is $\rho_{\mathfrak{s}}^{-1}$.
:::

## 직관

"꼭짓점 둘레에서 반시계 방향으로 다음 변"이라는 말은 그림을 보면 바로 알 것 같지만, 증명에 쓰려면 수로 바꾸어야 합니다. 꺾은선 그림에서는 꼭짓점마다 변이 나가는 방향이 절댓값 $1$인 복소수로 정해져 있습니다. 그래서 한 방향에서 다른 방향까지 $\exp(i\theta)$를 곱해 가는 양 $\theta$를 재고, 그 값이 가장 작은 변을 다음 변으로 정합니다. 자기 자신까지의 각을 $0$이 아니라 $2\pi$로 둔 것은 변이 하나뿐인 꼭짓점 때문입니다. 그때는 한 바퀴를 돌아 자기 자신이 다음 변이 됩니다.

오른쪽도 식으로 정합니다. $\tau$ 방향으로 걷는 사람의 왼쪽은 $i\tau$, 오른쪽은 $-i\tau$ 방향입니다. 변을 따라 걷는 사람이 오른손을 조금 뻗었을 때 손끝이 드는 영역이 $R_{\mathfrak{s}}(d)$입니다. 꺾인 점을 돌 때에도 손끝은 그림에 닿지 않고 옆으로 미끄러지므로 영역이 바뀌지 않습니다. 이것이 (3)입니다.

끝 꼭짓점에 닿은 사람은 어디로 갈까요? 들어온 변에서 반시계 방향으로 다음 변을 골라 나갑니다. 들어온 변을 등지고 보면 오른쪽에 있는 첫 갈림길입니다. 두 변 사이의 부채꼴에는 다른 변이 없으므로, 손끝은 그 부채꼴을 지나 새 변의 오른쪽으로 옮겨 갑니다. 회전계의 면은 바로 이렇게 걷는 길입니다. 그래서 면 하나를 도는 동안 오른쪽 영역이 그대로입니다. 이것이 (4)이고, 순열의 말로 정한 면과 그림의 영역을 잇는 고리입니다.

## 증명

:::idea
(2)는 한 다트에서 잰 각의 크기순으로 다트를 늘어놓으면 $\rho_{\mathfrak{s}}$가 한 칸씩 옮기는 함수라는 것입니다. (3)은 변의 점마다 뒤쪽 방향에서 앞쪽 방향까지의 부채꼴을 두고, 그 부채꼴이 드는 영역이 변 위에서 국소 상수라는 것을 보입니다. 변의 머리와 꼬리에서는 이 부채꼴이 꼭짓점 둘레의 부채꼴과 만납니다. (4)는 (3)의 증명을 꼬리 쪽에서 다시 읽은 것입니다.
:::

:::hint
꺾인 점 $x$에서 앞으로 조금 나아간 점의 오른쪽 옆은, $x$를 중심으로 보면 어느 두 방향 사이에 있습니까?
:::

:::hint
$\varphi(d) = \rho_{\mathfrak{s}}(d^-)$입니다. $d^-$와 $\rho_{\mathfrak{s}}(d^-)$ 사이의 부채꼴은 $d$의 오른쪽이면서 $\varphi(d)$의 어느 쪽입니까?
:::

:::proof
"그림 (3)", "꺾은선 (3)", "변 (1)"은 차례로 [[drawing-of-a-graph|그래프의 그림]], [[polygonal-drawing|꺾은선 그림]], [[edges-and-regions-of-a-drawing|변의 두 쪽]]의 번호이다. $\operatorname{ccw}$의 정의에 쓴 $\theta$가 하나로 정해진다는 것은 [[polar-form|편각과 극형식]]의 (1)에서 나온다. $u'/u \in \mathbb{T}$의 $[0, 2\pi)$ 안의 편각 $\theta_0$은 정확히 하나이고, $\theta_0 > 0$이면 $\theta = \theta_0$, $\theta_0 = 0$이면 $\theta = 2\pi$이다($\exp(2\pi i) = 1$). $(0, 2\pi]$에서 $2\pi$를 $0$으로 바꾸면 $[0, 2\pi)$ 안의 편각이 되므로 다른 $\theta$는 없다.

**(1).** (i) 첫 문장은 정의이다. $u \ne u'$이고 $\theta = \operatorname{ccw}(u, u')$이면 $0 < \theta < 2\pi$이고 $u = u'\exp(i(2\pi - \theta))$이므로 $\operatorname{ccw}(u', u) = 2\pi - \theta$이다. $\lambda u' = \lambda u \exp(i\theta)$에서 셋째 등식이 나온다. 켤레를 취하면 $\overline{u'} = \overline{u}\exp(-i\theta)$(극형식의 (5)), 곧 $\overline{u} = \overline{u'}\exp(i\theta)$이다. 그러므로 $\operatorname{ccw}(\overline{u'}, \overline{u}) = \theta = \operatorname{ccw}(u, u')$이고, $u$와 $u'$의 이름을 바꾸면 넷째 등식이다.

(ii) $\theta = \operatorname{ccw}(u, u') > 0$이라 하자. 부채꼴은 두 구간의 곱 $(0, r) \times (0, \theta)$에서 $(s, t)$에서의 값이 $z + su\exp(it)$인 함수의 상이다. 이 함수는 연속이고([[continuity-of-complex-exponential|복소 지수함수의 연속]]의 (4)) 두 구간의 곱은 공집합이 아니며 경로연결이므로([[product-of-path-connected-spaces|경로연결 공간의 곱]]의 (3)) 상도 그렇다([[continuous-image-of-path-connected|경로연결 공간의 연속 상]]의 (2)). $z + sc$가 부채꼴에 드는 것은 $s < r$이고 $c = u\exp(it)$인 $t \in (0, \theta)$가 있는 것과 같고(극형식의 (3)), (i)에 의해 그 $t$는 $\operatorname{ccw}(u, c)$이다.

(iii) $\theta = \operatorname{ccw}(u, u')$이라 하자. 코사인과 사인은 연속이고 $\cos 0 = 1$, $\sin 0 = 0$이므로, $0 < \beta < \theta$, $\beta < \pi/2$이고 $t/\cos\beta < r$, $t\sin\beta/\cos\beta < \delta$인 $\beta$가 있다. $0 < \beta < \pi/2$에서 $\cos\beta > 0$, $\sin\beta > 0$이다([[definition-of-pi|원주율]]의 (2), (3)). $s = t\sin\beta/\cos\beta$로 두면 $0 < s < \delta$이고
$$
\begin{aligned}
(t + is)u &= \frac{t}{\cos\beta}\,u\exp(i\beta), \\
(t - is)u' &= \frac{t}{\cos\beta}\,u'\exp(-i\beta) \\
&= \frac{t}{\cos\beta}\,u\exp(i(\theta - \beta))
\end{aligned}
$$
이다. $\beta$와 $\theta - \beta$는 $(0, \theta)$에 들고 $0 < t/\cos\beta < r$이므로 두 점은 부채꼴에 든다.

**(2).** $d \in D_G(v)$를 잡고 $n = \deg_G(v)$라 하자. $D_G(v)$의 서로 다른 다트의 방향은 서로 다르므로(꺾은선 (3)의 (i)) 다트 $d'$에 $\operatorname{ccw}(u_{\mathfrak{s}}(d), u_{\mathfrak{s}}(d'))$을 대응시키는 함수는 단사이다. 유한집합에는 최솟값이 있으므로([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 1) $\rho_{\mathfrak{s}}(d)$가 하나로 정해진다.

$D_G(v)$의 다트 $d'$에 대하여, $d' = d$이면 $\alpha(d') = 0$, 아니면 $\alpha(d') = \operatorname{ccw}(u_{\mathfrak{s}}(d), u_{\mathfrak{s}}(d'))$으로 둔다. $u_{\mathfrak{s}}(d') = u_{\mathfrak{s}}(d)\exp(i\alpha(d'))$이고 $0 \le \alpha(d') < 2\pi$이다. $D_G(v)$를 $\alpha$의 크기순으로 $d = d_0, d_1, \dots, d_{n-1}$로 늘어놓고 $\alpha_k = \alpha(d_k)$라 하면 $0 = \alpha_0 < \alpha_1 < \dots < \alpha_{n-1} < 2\pi$이다. (i)의 첫 문장에 의해
$$
\begin{aligned}
&\operatorname{ccw}\bigl(u_{\mathfrak{s}}(d_j), u_{\mathfrak{s}}(d_k)\bigr) \\
&\quad = \begin{cases} \alpha_k - \alpha_j & (j < k), \\ \alpha_k - \alpha_j + 2\pi & (k \le j) \end{cases}
\end{aligned}
$$
이다. $j < n - 1$이면 $k > j$인 것들의 값 가운데 가장 작은 것은 $\alpha_{j+1} - \alpha_j$이고, $k \le j$인 것들의 값은 $2\pi - \alpha_j$ 이상이라 그보다 크다. 따라서 $\rho_{\mathfrak{s}}(d_j) = d_{j+1}$이다. $j = n - 1$이면 모든 $k$에서 $k \le j$이고 값은 $k = 0$일 때 가장 작으므로 $\rho_{\mathfrak{s}}(d_{n-1}) = d_0$이다. $n = 1$이면 이것은 $\rho_{\mathfrak{s}}(d) = d$이다.

그러므로 $\rho_{\mathfrak{s}}$는 공집합이 아닌 $D_G(v)$마다 그 위에서 전단사이고, 이 집합들은 $D_G$의 분할이므로([[rotation-system|다트와 회전계]]의 (1)의 (iv)) $\rho_{\mathfrak{s}} \in S_{D_G}$이다. 또 $1 \le k \le n - 1$이면 $\rho_{\mathfrak{s}}^k(d) = d_k$이고 $\rho_{\mathfrak{s}}^n(d) = d$이므로 $d$의 궤도는 $D_G(v)$이다. 이것이 (i)과 (ii)이다.

(iii) $v$가 $d$의 꼬리이고 $r_0$이 $v$에서의 꺾은선 (3)의 (i)의 것이라 하자. $0 < r \le r_0$이면 $|\mathfrak{s}| \cap C(\mathfrak{s}(v), r)$의 점은 $\mathfrak{s}(v)$이거나 $\mathfrak{s}(v) + s\,u_{\mathfrak{s}}(d')$ 꼴이다($0 < s \le r$, $d' \in D_G(v)$). 앞의 것은 부채꼴에 들지 않고, 뒤의 것이 $W_{\mathfrak{s}}(d, r)$에 들면 (1)의 (ii)에 의해 $\operatorname{ccw}(u_{\mathfrak{s}}(d), u_{\mathfrak{s}}(d'))$이 $\operatorname{ccw}(u_{\mathfrak{s}}(d), u_{\mathfrak{s}}(\rho_{\mathfrak{s}}(d)))$보다 작아 $\rho_{\mathfrak{s}}(d)$의 정의에 어긋난다. 그러므로 $W_{\mathfrak{s}}(d, r)$는 $|\mathfrak{s}|$와 만나지 않는다. 이 집합은 연결이므로([[path-connected-space|경로연결 공간]]의 (3)) $\mathbb{C} - |\mathfrak{s}|$의 성분 하나, 곧 영역 하나에 포함된다([[connected-component|연결 성분]]). $r < r_0$이면 $W_{\mathfrak{s}}(d, r) \subseteq W_{\mathfrak{s}}(d, r_0)$이므로 그 영역은 $r$에 무관하다.

**변의 점에서의 부채꼴.** (3)의 $d$, $e$, $q_0, \dots, q_m$을 쓰고 $\tau_j = (q_j - q_{j-1})/|q_j - q_{j-1}|$로 둔다. $\mathfrak{s}(e)$에서 양 끝을 뺀 것을 $A^\circ$라 하자. $y \in A^\circ$의 뒤쪽 방향 $a_y$와 앞쪽 방향 $b_y$를 다음과 같이 정한다. $y$가 $[q_{j-1}, q_j]$의 양 끝이 아닌 점이면 $a_y = -\tau_j$, $b_y = \tau_j$이다. $0 < j < m$이고 $y = q_j$이면 $a_y = -\tau_j$, $b_y = \tau_{j+1}$이다. 꺾은선 (3)의 (ii)에 의해 $a_y \ne b_y$이고, 충분히 작은 $r$에서
$$
\begin{aligned}
&|\mathfrak{s}| \cap C(y, r) \\
&\ = [y, y + ra_y] \cup [y, y + rb_y]
\end{aligned}
$$
이다. $T_y(r) = W(y; r, a_y, b_y)$로 두자. $a_y$ 쪽 반지름의 점은 $\operatorname{ccw}(a_y, a_y) = 2\pi$이므로, $b_y$ 쪽 반지름의 점은 $\operatorname{ccw}(a_y, b_y)$가 자기 자신보다 작지 않으므로 $T_y(r)$에 들지 않는다. 따라서 $T_y(r)$는 $|\mathfrak{s}|$와 만나지 않고, (2)의 (iii)에서처럼 작은 $r$와 무관한 영역 하나에 포함된다. 그 영역을 $O(y)$라 하자.

$y$가 $[q_{j-1}, q_j]$의 양 끝이 아닌 점이면 $\operatorname{ccw}(-\tau_j, \tau_j) = \pi$이고 $-i\tau_j = -\tau_j\exp(i\pi/2)$이므로, $0 < s < r$인 모든 $s$에서 $y - is\tau_j \in T_y(r) \subseteq O(y)$이다. 이것을 **옆점 관찰**이라 하자.

**$O(y)$는 $y$에 무관하다.** $x \in A^\circ$라 하고, $r$를 위의 등식이 $x$에서 성립하고 $x$가 든 선분들의 $x$가 아닌 끝점까지의 거리보다 작게 잡는다. $y \in A^\circ$, $0 < |y - x| < r$이면 $t = |y - x|$에 대하여 $y = x + tb_x$이거나 $y = x + ta_x$이다.

$y = x + tb_x$이면 $y$는 $b_x$ 방향으로 나아가는 선분의 양 끝이 아닌 점이고 $b_y = b_x$이다. 옆점 관찰에 의해 충분히 작은 모든 $s > 0$에서 $y - isb_x \in O(y)$이다. 한편 (1)의 (iii)에 의해 그렇게 작은 $s$ 가운데 $y - isb_x = x + (t - is)b_x$가 $T_x(r)$에 드는 것이 있다. 따라서 $O(y) = O(x)$이다.

$y = x + ta_x$이면 $y$는 $-a_x$ 방향으로 나아가는 선분의 양 끝이 아닌 점이고 $b_y = -a_x$이다. 옆점 관찰에 의해 작은 모든 $s > 0$에서 $y + isa_x \in O(y)$이고, (1)의 (iii)에 의해 그 가운데 $y + isa_x = x + (t + is)a_x$가 $T_x(r)$에 드는 것이 있다. 따라서 $O(y) = O(x)$이다.

그러므로 $y$에 $O(y)$를 대응시키는 함수는 $A^\circ$에서 국소 상수이다. $A^\circ$는 $(0, 1)$의 연속 상이라 연결이므로([[continuous-image-of-connected|연결공간의 연속 상]]의 1) 이 함수는 상수이다([[locally-constant-function|국소 상수 함수]]의 (3)). 그 값을 $O$라 하자.

**머리와 꼬리에서.** $\mathfrak{s}(w) = q_m$이고 $u_{\mathfrak{s}}(d^-) = -\tau_m$이다. (2)의 (iii)의 $r$를 $d^-$에 대하여 잡고, $0 < t < r$이며 $y = q_m - t\tau_m$이 $[q_{m-1}, q_m]$의 양 끝이 아닌 점이 되게 한다. 작은 모든 $s > 0$에서 $y - is\tau_m \in O$이고, 그 가운데
$$
y - is\tau_m = q_m + (t + is)(-\tau_m)
$$
이 $W_{\mathfrak{s}}(d^-, r)$에 드는 것이 (1)의 (iii)에 의해 있다. 따라서 $O = R_{\mathfrak{s}}(d)$이다.

$\mathfrak{s}(v) = q_0$이고 $u_{\mathfrak{s}}(d) = \tau_1$이다. $c = \rho_{\mathfrak{s}}^{-1}(d)$로 두면 $W_{\mathfrak{s}}(c, r)$는 $u_{\mathfrak{s}}(c)$에서 $\tau_1$까지의 부채꼴이다. 작은 $t$에 대하여 $y = q_0 + t\tau_1$로 두면, 작은 모든 $s > 0$에서 $y - is\tau_1 \in O$이고 그 가운데 $y - is\tau_1 = q_0 + (t - is)\tau_1$이 $W_{\mathfrak{s}}(c, r)$에 드는 것이 (1)의 (iii)에 의해 있다. 이 부채꼴을 포함하는 영역은 정의에 의해 $R_{\mathfrak{s}}(c^-)$이다. 그러므로 모든 $d \in D_G$에서
$$
R_{\mathfrak{s}}(d) = R_{\mathfrak{s}}\bigl((\rho_{\mathfrak{s}}^{-1}(d))^-\bigr)
$$
이다. 이것을 **꼬리 등식**이라 하자.

**(3).** (i) 앞의 것은 $O = R_{\mathfrak{s}}(d)$와 옆점 관찰이다. $d^-$에 대해서는 열 $q_m, \dots, q_0$을 쓰므로 $x$에서의 $\tau$가 $-\tau$로 바뀌고, $x - is(-\tau) = x + is\tau \in R_{\mathfrak{s}}(d^-)$이다.

(ii) $T_x(r)$와, $d^-$에 대한 같은 부채꼴 $W(x; r, \tau, -\tau)$가 차례로 $R_{\mathfrak{s}}(d)$와 $R_{\mathfrak{s}}(d^-)$에 포함되게 하는 $r$를 잡는다. $B(x, r) - |\mathfrak{s}|$의 점은 $x + sc$ 꼴이고 $0 < s < r$, $c \in \mathbb{T}$, $c \ne \pm\tau$이다. $\operatorname{ccw}(-\tau, c) < \pi$이면 이 점은 $T_x(r)$에 든다. 아니면 $\operatorname{ccw}(-\tau, c) = \pi + t$이고 $0 < t < \pi$이며 $c = \tau\exp(it)$이므로 이 점은 $W(x; r, \tau, -\tau)$에 든다.

(iii) $P = R_{\mathfrak{s}}(d)$이면 (i)에 의해 $x$는 $P$의 폐포에 들고, $x \in |\mathfrak{s}|$이므로 $x \notin P$이다. 따라서 $x \in \partial P$이고 변 (1)의 (iii)에 의해 $\mathfrak{s}(e) \subseteq \partial P$이다. $P = R_{\mathfrak{s}}(d^-)$일 때도 같다. 거꾸로 $\mathfrak{s}(e) \subseteq \partial P$이면 $x$는 $P$의 폐포에 들므로 $P$는 (ii)의 $B(x, r)$와 만난다. 만나는 점은 $|\mathfrak{s}|$ 밖의 점이므로 $R_{\mathfrak{s}}(d)$나 $R_{\mathfrak{s}}(d^-)$에 든다. 서로 다른 영역은 만나지 않으므로 $P$는 그 둘 가운데 하나이다.

**(4).** 꼬리 등식을 다트 $\varphi(d) = \rho_{\mathfrak{s}}(d^-)$에 쓰면 $\rho_{\mathfrak{s}}^{-1}(\varphi(d)) = d^-$이고 $(d^-)^- = d$이므로 $R_{\mathfrak{s}}(\varphi(d)) = R_{\mathfrak{s}}(d)$이다. 면은 $\varphi$의 궤도이고 $D_G$는 유한집합이므로, 같은 면의 두 다트는 $\varphi$를 되풀이해 한쪽에서 다른 쪽으로 옮길 수 있다([[orbits-of-a-permutation|치환의 궤도]]의 (6)의 (ii)).

**(5).** $D_H \subseteq D_G$이고([[euler-inequality-for-rotation-systems|회전계의 오일러 부등식]]의 (5)), $H$의 다트의 나가는 방향은 $\mathfrak{s}|_H$에서나 $\mathfrak{s}$에서나 같다(꺾은선 (5)의 (i)). $d \in D_H(v)$라 하고 $n = \deg_G(v)$, $d_k = \rho_{\mathfrak{s}}^k(d)$로 두자. $d_1, \dots, d_{n-1}$ 가운데 $D_H$의 원소가 있으면, 처음 나오는 것을 $d_k$라 할 때 $(\rho_{\mathfrak{s}})_{\downarrow D_H}(d) = d_k$이다. (2)의 (ii)에 의해 $d_k$는 $D_H(v)$의 다트 가운데 $d$에서 잰 각이 가장 작은 것이므로 $\rho_{\mathfrak{s}|_H}(d) = d_k$이다. 없으면 $D_H(v) = \{d\}$이고, $d_n = d$이므로 두 값이 모두 $d$이다.

**(6).** $\hat\lambda = \lambda/|\lambda|$로 두자. 꺾은선 (5)의 (ii)에 의해 앞의 경우 방향은 모두 $\hat\lambda$배가 되고, (1)의 (i)에 의해 $\operatorname{ccw}$의 값이 그대로이므로 회전계도 그대로이다. 뒤의 경우 방향 $u$가 $\hat\lambda\overline{u}$로 바뀌므로, (1)의 (i)에 의해 옮긴 그림에서 $d$에서 $d'$까지의 각은 $\operatorname{ccw}(u_{\mathfrak{s}}(d'), u_{\mathfrak{s}}(d))$이다. (2)의 (ii)의 $d_1, \dots, d_{n-1}$에 대하여 이 값은 $2\pi - \operatorname{ccw}(u_{\mathfrak{s}}(d), u_{\mathfrak{s}}(d_k))$이므로 $n \ge 2$이면 $k = n - 1$일 때 가장 작고, 그 다트는 $\rho_{\mathfrak{s}}^{n-1}(d) = \rho_{\mathfrak{s}}^{-1}(d)$이다. $n = 1$이면 두 회전계가 모두 $d$를 $d$로 보낸다.
:::

## 예시와 반례

:::example[안쪽에 변을 매단 삼각형]
꼭짓점 $1, 2, 3, 4$의 자리를 $0$, $4$, $4i$, $1 + i$로 정하고 변 $\{1, 2\}$, $\{2, 3\}$, $\{1, 3\}$, $\{1, 4\}$를 선분으로 그립시다. 꼭짓점 $1$에서 $2$, $4$, $3$으로 나가는 방향은 $1$, $\exp(i\pi/4)$, $\exp(i\pi/2)$이므로 $\rho_{\mathfrak{s}}$는
$$
(1, 2),\ (1, 4),\ (1, 3)
$$
을 차례로 다음 것으로, 마지막 것을 처음 것으로 보냅니다. $2$와 $3$에서는 두 다트를 맞바꾸고 $(4, 1)$은 그대로 둡니다. 면은 둘입니다.
$$
\begin{gathered}
(1, 2),\ (2, 3),\ (3, 1) \\
(2, 1),\ (1, 4),\ (4, 1),\ (1, 3),\ (3, 2)
\end{gathered}
$$
첫째 면의 다트의 오른쪽은 유계가 아닌 영역입니다. 예를 들어 꼭짓점 $1$에서 꼭짓점 $2$로 가는 변의 가운데 점은 복소수 $2$이고, 그 오른쪽 옆은 $2 - is$($s > 0$)입니다. 둘째 면의 다트의 오른쪽은 모두 유계인 영역입니다. 변 $\{1, 4\}$의 두 다트가 한 면에 있고, 이 변의 오른쪽과 왼쪽은 같은 영역입니다.
:::

:::example[켤레로 뒤집은 그림]
앞 예시의 그림을 $h(z) = \overline{z}$로 옮기면 꼭짓점의 자리는 $0$, $4$, $-4i$, $1 - i$입니다. 꼭짓점 $1$에서 나가는 방향은 $2$로 $1$, $4$로 $\exp(7\pi i/4)$, $3$으로 $\exp(3\pi i/2)$이므로 반시계 방향의 차례는 $2$, $3$, $4$입니다. 앞의 차례 $2$, $4$, $3$을 거꾸로 돈 것이고, (6)이 말하는 대로 $\rho_{\mathfrak{s}}^{-1}$입니다.
:::

:::counterexample[면을 따라가며 왼쪽 영역을 볼 때]
첫 예시의 둘째 면에서 다트의 왼쪽 영역 $R_{\mathfrak{s}}(d^-)$을 봅시다. $(2, 1)$의 왼쪽은 $(1, 2)$의 오른쪽이므로 유계가 아닌 영역입니다. 그런데 같은 면의 $(1, 4)$의 왼쪽은 $(4, 1)$의 오른쪽이므로 유계인 영역입니다. (4)에서 "오른쪽"을 "왼쪽"으로 바꾸면 성립하지 않습니다. 면 치환을 $\varphi(d) = \rho(d^-)$로, $\rho_{\mathfrak{s}}$를 반시계 방향으로 정했기 때문에 맞는 쪽이 오른쪽입니다.
:::

## 확인 질문

:::check[차수가 1인 꼭짓점 $w$로 들어가는 다트 $d = (v, w)$와 그것을 뒤집은 다트의 오른쪽 영역이 같은 까닭은 무엇인가?]
$w$의 차수가 $1$이므로 $\varphi(d) = \rho_{\mathfrak{s}}(d^-) = d^-$입니다. $d$와 $d^-$가 같은 면에 있으므로 (4)에 의해 오른쪽 영역이 같습니다. 이때 $W_{\mathfrak{s}}(d^-, r)$는 열린 원판에서 중심과 반지름 하나를 뺀 것이고, 변의 끝을 돌아 양쪽 옆을 잇습니다.
:::

:::check[삼각형을 두 가지로 그렸을 때 회전계는 같고 다트 $(1, 2)$의 오른쪽 영역이 한 번은 유계, 한 번은 유계가 아닐 수 있는가?]
있습니다. 꼭짓점 $1, 2, 3$의 자리를 $0, 1, i$로 하면 $(1, 2)$의 오른쪽 점 $1/2 - is$는 유계가 아닌 영역에 들고, $0, 1, -i$로 하면 같은 점이 작은 $s > 0$에서 삼각형 안의 유계인 영역에 듭니다. 모든 꼭짓점의 차수가 $2$이므로 [[rotation-system|다트와 회전계]]의 (4)의 (iii)에 의해 회전계는 하나뿐입니다. 회전계는 어느 영역이 유계인지를 말해 주지 않습니다.
:::

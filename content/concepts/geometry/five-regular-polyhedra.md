---
title: 다섯 정다면체의 존재
title_en: Existence of the Five Regular Polyhedra
aliases: [정사면체, 정육면체, 정팔면체, 정십이면체, 정이십면체, 정다면체의 좌표, tetrahedron, cube, octahedron, dodecahedron, icosahedron, coordinates of the Platonic solids]
kind: theorem
field: geometry
msc: ["52B15", "51M20"]
level: undergrad
summary: "좌표로 적은 다섯 점집합의 볼록 껍질이 다섯 유형의 정다면체임을 증명한다. 한 꼭짓점에서 나가는 모서리의 개수를 이웃한 점들의 부등식으로 누르고, 이미 아는 대칭의 개수와 견주면 그림 없이 깃발의 추이성이 나온다."
requires: [regular-polyhedron, faces-of-a-convex-polyhedron, convex-hull-of-a-set, extreme-point, symmetry-group-of-a-figure, tetrahedral-rotation-group, octahedral-rotation-group, icosahedral-rotation-group, icosahedral-group-is-a5, poles-of-a-rotation-group, flags-of-a-regular-polyhedron, types-of-regular-polyhedra]
proof: full
sources:
  - ref: banica-invitation-to-finite-groups
    loc: "7 Low dimensions, 7b. Platonic solids, Theorem 7.10, p.160–161; 5 Reflection groups, 5a. Cube symmetries, Theorem 5.2 의 증명, p.109"
    checked: original
    note: "출처는 다섯 정다면체를 그림으로 만들어 보인다. 5장은 정육면체를 좌표가 ±1 인 점들을 꼭짓점으로 하여 놓는다. X_C 와 같다. 나머지 도형의 좌표와 이웃한 점의 부등식, 대칭의 개수를 견주는 증명은 여기서 적은 것이다."
  - ref: martelli-coxeter-polyhedra
    loc: "5.6 Regular polyhedra and tessellations, Corollary 40, p.28–29; 5.6.1 Regular polyhedra, p.29"
    checked: original
    note: "출처는 모든 차원의 정다면체를 콕세터 도형의 분류에서 얻는다. 3차원에서는 {3, 3}, {3, 4}, {3, 5}, {4, 3}, {5, 3} 이다. 5.6.1 은 다섯 기호에 이름을 붙이고, 정팔면체를 모든 차원으로 넓힌 도형을 ±e₁, …, ±eₙ 의 볼록 껍질로 적는다. n = 3 이면 X_O 의 볼록 껍질이다. 여기의 증명과는 다른 길이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-29
---

:::statement
정다면체와 유형 $\{p, q\}$는 [[regular-polyhedron|정다면체]]의 것이고, 꼭짓점, 모서리, 면, 바깥 단위법선은 [[faces-of-a-convex-polyhedron|볼록다면체의 꼭짓점, 모서리, 면]]의 것이다. $\operatorname{conv}$는 [[convex-hull-of-a-set|볼록 껍질]], $\operatorname{ext}$는 [[extreme-point|극점]] 전체의 집합, $\operatorname{Fig}$는 [[symmetry-group-of-a-figure|도형의 대칭변환군]]이다. 실수 $c$와 $X \subseteq \mathbb{R}^3$에 대하여 $cX = \{cx : x \in X\}$, $-X = (-1)X$로 쓴다. $v_1, \dots, v_4$와 $X_T$는 [[tetrahedral-rotation-group|정사면체 회전군]], $X_O = \{\pm e_1, \pm e_2, \pm e_3\}$과 $X_C = X_T \cup -X_T$는 [[octahedral-rotation-group|정팔면체 회전군]], $\gamma = \tfrac{1 + \sqrt5}{2}$와 $X_I$, $\mathrm{Is}$는 [[icosahedral-rotation-group|정이십면체 회전군]]의 것이다. $\delta = \gamma - 1 = \gamma^{-1}$이라 하고
$$
\begin{aligned}
X_D = X_C &\cup \{(0, \pm\gamma, \pm\delta)\} \\
&\cup \{(\pm\delta, 0, \pm\gamma)\} \\
&\cup \{(\pm\gamma, \pm\delta, 0)\}
\end{aligned}
$$
로 둔다. 부호는 모두 따로 고른다. $X_D$의 점은 $20$개이다.

1. (**정십이면체의 꼭짓점**) $X_D = \{Av_1 : A \in \mathrm{Is}\}$이다.
2. (**있다**) $X$가 다음 표의 점집합이면 $\operatorname{conv} X$는 표의 유형의 정다면체이고, $\operatorname{ext}(\operatorname{conv} X) = X$이며 중심은 $0$이다.

   | $X$ | 이름 | 유형 | $\lvert\operatorname{Fig}(X)\rvert$ |
   |---|---|---|---|
   | $X_T$ | 정사면체 | $\{3, 3\}$ | $24$ |
   | $X_O$ | 정팔면체 | $\{3, 4\}$ | $48$ |
   | $X_C$ | 정육면체 | $\{4, 3\}$ | $48$ |
   | $X_I$ | 정이십면체 | $\{3, 5\}$ | $120$ |
   | $X_D$ | 정십이면체 | $\{5, 3\}$ | $120$ |

3. (**대칭변환군**) $\operatorname{Fig}(X) = \operatorname{Fig}(\operatorname{conv} X)$이다. $X_I$와 $X_D$에서는 둘 다
   $$
   \begin{aligned}
   &\{(A, 0) : A \in \mathrm{Is}\} \\
   &\quad \cup \{(-A, 0) : A \in \mathrm{Is}\}
   \end{aligned}
   $$
   이다.
4. (**면의 법선**) $X = X_T, X_O, X_C, X_I, X_D$일 때 $\operatorname{conv} X$의 면의 바깥 단위법선 전체의 집합은 차례로 $\tfrac{1}{\sqrt3}(-X_T)$, $\tfrac{1}{\sqrt3}X_C$, $X_O$, $\tfrac{1}{\sqrt3}X_D$, $\tfrac{1}{\sqrt{\gamma + 2}}X_I$이다.

유형이 $\{3, 3\}$, $\{3, 4\}$, $\{4, 3\}$, $\{3, 5\}$, $\{5, 3\}$인 정다면체를 차례로 **정사면체**, **정팔면체**, **정육면체**, **정이십면체**, **정십이면체**라 한다.
:::

:::english
Regular polyhedra and the type $\{p, q\}$ are as in the item on regular polyhedra, and vertices, edges, faces and outer unit normals are as in the item on vertices, edges and faces of a convex polyhedron. $\operatorname{conv}$ is the convex hull, $\operatorname{ext}$ the set of extreme points, and $\operatorname{Fig}$ the symmetry group of a figure. For a real number $c$ and $X \subseteq \mathbb{R}^3$ write $cX = \{cx : x \in X\}$ and $-X = (-1)X$. The points $v_1, \dots, v_4$ and $X_T$ come from the tetrahedral rotation group, $X_O = \{\pm e_1, \pm e_2, \pm e_3\}$ and $X_C = X_T \cup -X_T$ from the octahedral rotation group, and $\gamma = \tfrac{1 + \sqrt5}{2}$, $X_I$ and $\mathrm{Is}$ from the icosahedral rotation group. Put $\delta = \gamma - 1 = \gamma^{-1}$ and let $X_D$ be the union of $X_C$ and the points $(0, \pm\gamma, \pm\delta)$, $(\pm\delta, 0, \pm\gamma)$, $(\pm\gamma, \pm\delta, 0)$ with all choices of signs. $X_D$ has $20$ points.

1. (**The vertices of the dodecahedron**) $X_D = \{Av_1 : A \in \mathrm{Is}\}$.
2. (**Existence**) If $X$ is one of the point sets of the table, then $\operatorname{conv} X$ is a regular polyhedron of the type given there, $\operatorname{ext}(\operatorname{conv} X) = X$, and its centre is $0$: $X_T$ (tetrahedron) has type $\{3, 3\}$ and $|\operatorname{Fig}(X)| = 24$; $X_O$ (octahedron) has type $\{3, 4\}$ and $48$; $X_C$ (cube) has type $\{4, 3\}$ and $48$; $X_I$ (icosahedron) has type $\{3, 5\}$ and $120$; $X_D$ (dodecahedron) has type $\{5, 3\}$ and $120$.
3. (**Symmetry groups**) $\operatorname{Fig}(X) = \operatorname{Fig}(\operatorname{conv} X)$. For $X_I$ and $X_D$ both are $\{(A, 0) : A \in \mathrm{Is}\} \cup \{(-A, 0) : A \in \mathrm{Is}\}$.
4. (**Normals of the faces**) For $X = X_T, X_O, X_C, X_I, X_D$ the set of all outer unit normals of the faces of $\operatorname{conv} X$ is $\tfrac{1}{\sqrt3}(-X_T)$, $\tfrac{1}{\sqrt3}X_C$, $X_O$, $\tfrac{1}{\sqrt3}X_D$, $\tfrac{1}{\sqrt{\gamma + 2}}X_I$ respectively.

Regular polyhedra of type $\{3, 3\}$, $\{3, 4\}$, $\{4, 3\}$, $\{3, 5\}$, $\{5, 3\}$ are called a **regular tetrahedron**, a **regular octahedron**, a **cube**, a **regular icosahedron** and a **regular dodecahedron** respectively.
:::

## 직관

점집합이 주어졌을 때 그 볼록 껍질의 면이 무엇인지 알아내는 일은 생각보다 번거롭습니다. 정십이면체의 스무 점에서 오각형 열두 개를 골라내고, 그 밖에 면이 없다는 것까지 보여야 하기 때문입니다. 여기서는 면을 찾지 않습니다.

대신 양쪽에서 조입니다. 볼록다면체의 대칭변환은 많아야 깃발의 개수만큼 있습니다. 깃발의 개수는 모서리의 네 배이고, 모서리의 개수는 꼭짓점마다 나가는 모서리의 개수로 정해집니다. 그러므로 한 꼭짓점에서 나가는 모서리가 $q$개 이하라는 것만 알면 대칭변환의 개수가 $2q|X|$ 이하입니다. 그런데 앞에서 회전군을 구하면서 대칭변환을 이미 정확히 $2q|X|$개 찾아 두었습니다. 그러면 중간의 부등식이 모두 등식이 되고, 등식은 곧 깃발의 추이성입니다. 면이 몇 각형인지는 유형의 표가 알려 줍니다.

한 꼭짓점에서 나가는 모서리가 $q$개 이하라는 것은 그 꼭짓점을 원점처럼 놓고 볼 때 나머지 점들이 모두 $q$개의 이웃이 만드는 뿔 안에 있다는 뜻입니다. 계산은 다섯 번이면 됩니다.

:::figure{name="five-regular-polyhedra" alt="정십이면체가 크게 그려져 있고, 주황 점으로 표시한 한 꼭짓점에서 주황 모서리 셋이 나간다. 아래에는 정사면체, 정팔면체, 정육면체, 정이십면체, 정십이면체가 유형과 함께 나란히 있다."}
진술의 다섯 점집합의 볼록 껍질입니다. 도형을 바꾸며 한 꼭짓점(주황)에서 나가는 모서리의 개수 $q$와 면의 모양 $p$를 표의 유형 $\{p, q\}$와 견주어 보십시오. 점선은 뒤쪽의 모서리이고, 다섯 도형은 중심에서 꼭짓점까지의 거리가 같아 보이도록 배율을 달리했습니다.
:::

## 증명

:::idea
꼭짓점 $v$의 이웃 $w_1, \dots, w_q$를 정하고, 다른 모든 점 $y$에서 $y - v$를 $w_i - v$들의 계수가 $0$ 이상인 일차결합으로 적는다. 그러면 $|\operatorname{Fig}(\operatorname{conv} X)| \le 4n_1 \le 2q|X|$이고, 이미 찾은 대칭의 개수가 $2q|X|$이다.
:::

:::hint[(2)의 정십이면체]
$v = (1, 1, 1)$의 이웃 $u_1, u_2, u_3$을 정하고, $u_j - v$, $u_k - v$와는 수직이고 $u_i - v$와는 내적이 음수인 벡터 $n_i$를 찾아라. $n_i$와 내적하면 $y - v$의 계수의 부호가 보인다.
:::

:::proof
볼록다면체의 꼭짓점, 모서리, 면의 진술을 "면의 ($k$)"로 가리킨다. $\gamma^2 = \gamma + 1$, $\gamma\delta = 1$, $\delta = \gamma - 1 < 1 < \gamma$이다.

**1의 증명.** $O = \{Av_1 : A \in \mathrm{Is}\}$라 하자. [[icosahedral-group-is-a5|정이십면체 회전군과 A₅]]의 (1)에 의해 $O$의 원소는 $20$개이고, $\tfrac{1}{\sqrt3}O$는 $\mathrm{Is}$의 위수가 $3$인 회전극 전체이다. 회전극 $p$에 대하여 $-p$도 같은 위수의 회전극이므로([[poles-of-a-rotation-group|유한 회전군의 회전극]]의 (2)) $-O = O$이다. $\mathrm{Ts} \subseteq \mathrm{Is}$이고 $\mathrm{Ts}$는 $X_T$에 추이적으로 작용하므로 $X_T \subseteq O$이고, 따라서 $X_C = X_T \cup -X_T \subseteq O$이다. 정이십면체 회전군의 행렬 $B \in \mathrm{Is}$에서
$$
\begin{aligned}
Bv_1 &= \tfrac12(0,\ 2\gamma,\ 2\gamma - 2) \\
&= (0, \gamma, \delta) \in O
\end{aligned}
$$
이다. $\mathrm{Ds}_2 \subseteq \mathrm{Ts}$의 원소 $\operatorname{diag}(1, -1, -1)$, $\operatorname{diag}(-1, 1, -1)$, $\operatorname{diag}(-1, -1, 1)$을 이 점에 쓰면 $(0, \pm\gamma, \pm\delta)$ 네 점이 모두 $O$에 들고, $P(x_1, x_2, x_3) = (x_3, x_1, x_2)$를 한 번과 두 번 쓰면 $(\pm\delta, 0, \pm\gamma)$와 $(\pm\gamma, \pm\delta, 0)$도 $O$에 든다. 따라서 $X_D \subseteq O$이고, 두 집합의 원소가 $20$개씩이므로 같다.

**2의 증명.** *공통된 논증.* $X \subseteq \mathbb{R}^3$이 어떤 평면에도 포함되지 않는 유한집합이고, $X$의 점의 노름이 모두 같은 양수이며, $\Gamma$가 $\operatorname{Fig}(X)$의 부분군으로 $X$에 추이적으로 작용한다고 하자. $q \ge 3$이고 $v \in X$와 $X - \{v\}$의 서로 다른 점 $w_1, \dots, w_q$가 있어
- (가) 모든 $y \in X$에서 $y - v$가 $w_1 - v, \dots, w_q - v$의 계수가 $0$ 이상인 일차결합이고,
- (나) $|\Gamma| = 2q|X|$

라 하자. 이때 $K = \operatorname{conv} X$는 $n_1 = \tfrac12q|X|$이고 꼭짓점을 품는 면이 $q$개씩인 정다면체이며 $\operatorname{ext} K = X$, $\operatorname{Fig}(X) = \operatorname{Fig}(K) = \Gamma$임을 보인다.

$K$는 볼록다면체이다. $x \in X$이고 $s \in X$, $s \ne x$이면 $\lVert s \rVert = \lVert x \rVert$이므로 $2\langle x, s \rangle = 2\lVert x \rVert^2 - \lVert x - s \rVert^2 < 2\langle x, x \rangle$이다. 따라서 볼록집합의 극점의 (5)에 의해 $\operatorname{ext} K = X$이고, 도형의 대칭변환군의 (5)에 의해 $\operatorname{Fig}(K) = \operatorname{Fig}(X)$이다. (가)와 면의 (10)에 의해 $v$를 품는 모서리는 $q$개 이하이다. $\Gamma \subseteq \operatorname{Fig}(K)$가 꼭짓점들을 추이적으로 옮기므로 모든 꼭짓점에서 그렇다. 짝 $x \in E$를 세면 $2n_1 \le q|X|$이다. [[flags-of-a-regular-polyhedron|정다면체의 깃발과 회전군]]의 (1)에 의해
$$
\begin{aligned}
2q|X| &= |\Gamma| \le |\operatorname{Fig}(K)| \\
&\le 4n_1 \le 2q|X|
\end{aligned}
$$
이므로 모두 등호이다. 따라서 $\Gamma = \operatorname{Fig}(K)$이고, 같은 항목의 (1)에 의해 $K$는 정다면체이다. $2n_1 = q|X|$이고 꼭짓점마다 모서리가 $q$개 이하이므로 정확히 $q$개이고, 면의 (7)에 의해 꼭짓점을 품는 면도 $q$개이다.

$q$와 $n_1$을 알면 유형은 [[types-of-regular-polyhedra|정다면체의 유형은 다섯 가지뿐이다]]의 표에서 정해진다. $(q, n_1)$이 $(3, 6)$, $(4, 12)$, $(3, 12)$, $(5, 30)$, $(3, 30)$이면 차례로 $\{3, 3\}$, $\{3, 4\}$, $\{4, 3\}$, $\{3, 5\}$, $\{5, 3\}$이다. 또 $\Gamma$의 원소가 모두 $(A, 0)$ 꼴이고 $X$에 추이적으로 작용하면, 중심 $o$는 $\Gamma$가 고정하는 점이다. 이제 다섯 경우에 조건을 확인하고 $o = 0$임을 확인한다.

*$X_T$.* 네 점의 합은 $0$이므로 $o = 0$이고, 어느 셋도 기저이므로 $X_T$는 원점을 지나는 평면에 들지 않는다. $X_T$를 품는 평면이 있으면 평균 $0$도 그 평면에 들므로 $X_T$를 품는 평면은 없다. $\Gamma = \operatorname{Fig}(X_T)$는 $24 = 2 \cdot 3 \cdot 4$개이고 네 점의 모든 치환을 주므로 추이적이다(정사면체 회전군의 (2)). $v = v_1$, 이웃을 나머지 세 점으로 두면 (가)는 분명하다. $q = 3$, $n_1 = 6$이다.

나머지 네 집합은 $-X = X$이므로 합이 $0$이고 $o = 0$이다. 이들을 품는 평면이 있으면 그 평면은 $0$을 지난다. $X_O$는 기저를 포함하고, $X_C$와 $X_D$는 $X_T$를 포함하므로 그런 평면은 없다. $X_I$는 정이십면체 회전군의 (1)이다. 노름은 $X_O$에서 $1$, $X_C$에서 $\sqrt3$, $X_I$에서 $\sqrt{\gamma + 2}$이고, $X_D$는 $v_1$의 궤도이므로 $\sqrt3$이다.

*$X_O$.* $\Gamma = \operatorname{Fig}(X_O)$는 $48 = 2 \cdot 4 \cdot 6$개이고 추이적이다(정팔면체 회전군의 (1)). $v = e_3$의 이웃을 $e_1, -e_1, e_2, -e_2$로 두면 남은 점은 $-e_3$이고
$$
-e_3 - e_3 = (e_1 - e_3) + (-e_1 - e_3)
$$
이다. $q = 4$, $n_1 = 12$이다.

*$X_C$.* $\Gamma = \operatorname{Fig}(X_C) = \operatorname{Fig}(X_O)$는 $48 = 2 \cdot 3 \cdot 8$개이고, 부호를 바꾸는 원소들이 있으므로 추이적이다(정팔면체 회전군의 (1), (2)). $v = (1, 1, 1)$의 이웃을 $v - 2e_1$, $v - 2e_2$, $v - 2e_3$으로 두면, $y \in X_C$에서 $y - v$의 성분은 $0$이나 $-2$이므로 (가)가 성립한다. $q = 3$, $n_1 = 12$이다.

*$X_I$.* $\Gamma = \{(\pm A, 0) : A \in \mathrm{Is}\}$라 하자. $-X_I = X_I$이고 $-I \notin \mathrm{Is}$이므로 $\Gamma$는 $\operatorname{Fig}(X_I)$의 부분군이고 원소가 $120 = 2 \cdot 5 \cdot 12$개이며, 정이십면체 회전군의 (4)에 의해 추이적이다. $v = (0, 1, \gamma)$의 이웃을
$$
\begin{aligned}
a &= (0, -1, \gamma), & b_{\pm} &= (\pm1, \gamma, 0), \\
c_{\pm} &= (\pm\gamma, 0, 1)
\end{aligned}
$$
의 다섯으로 둔다. 남은 점은 $(0, 1, -\gamma)$, $-v = (0, -1, -\gamma)$, $-b_{\pm} = (\mp1, -\gamma, 0)$, $-c_{\pm} = (\mp\gamma, 0, -1)$의 여섯이다. $a - v = (0, -2, 0)$이고, $z = (0, 0, -2\gamma)$라 하면
$$
\begin{aligned}
z &= (b_{+} - v) + (b_{-} - v) \\
&\quad + \delta(a - v)
\end{aligned}
$$
이다. $(b_{+} - v) + (b_{-} - v) = (0, 2\gamma - 2, -2\gamma)$이고 $2\gamma - 2 = 2\delta$이기 때문이다. 따라서 $z$는 계수가 $0$ 이상인 일차결합이고
$$
\begin{aligned}
(0, 1, -\gamma) - v &= z, \\
-v - v &= z + (a - v), \\
-b_{\pm} - v &= (b_{\mp} - v) \\
&\quad + \gamma(a - v), \\
-c_{\pm} - v &= (c_{\mp} - v) + \delta z
\end{aligned}
$$
도 그렇다. 마지막 줄은 $\delta z = (0, 0, -2)$이기 때문이다. $q = 5$, $n_1 = 30$이다.

*$X_D$.* $\Gamma = \{(\pm A, 0) : A \in \mathrm{Is}\}$는 (1)과 $-X_D = X_D$에 의해 $\operatorname{Fig}(X_D)$의 부분군이고 추이적이며, 원소가 $120 = 2 \cdot 3 \cdot 20$개이다. $v = (1, 1, 1)$의 이웃을
$$
\begin{aligned}
u_1 &= (0, \gamma, \delta), \\
u_2 &= (\delta, 0, \gamma), \\
u_3 &= (\gamma, \delta, 0)
\end{aligned}
$$
으로 두고
$$
\begin{aligned}
n_1' &= (\gamma, 0, 1), \\
n_2' &= (1, \gamma, 0), \\
n_3' &= (0, 1, \gamma)
\end{aligned}
$$
이라 하자. $\langle n_i', v \rangle = \gamma + 1$이고, $\langle n_i', u_j \rangle$는 $i = j$일 때 $\delta$, $i \ne j$일 때 $\gamma^2$이거나 $\gamma + \gamma\delta$로 $\gamma + 1$이다. 따라서 $\langle n_i', u_j - v \rangle$는 $i \ne j$이면 $0$이고 $i = j$이면 음수 $\delta - \gamma - 1 = -2$이다. $n_i'$과 내적하면 $u_1 - v$, $u_2 - v$, $u_3 - v$가 일차독립임을 알 수 있고, 이들은 $\mathbb{R}^3$의 기저이다. $y \in X_D$이면 $y - v = t_1(u_1 - v) + t_2(u_2 - v) + t_3(u_3 - v)$로 쓰이고
$$
\langle n_i', y - v \rangle = -2t_i
$$
이다. $n_i'$의 성분은 $0$ 이상이므로 $\langle n_i', y \rangle$는 $y$의 성분을 절댓값으로 바꾼 것과의 내적 이하이고, 성분이 $0$ 이상인 $X_D$의 점 $v$, $u_1$, $u_2$, $u_3$에서 그 값은 $\gamma + 1$ 이하이다. 따라서 $t_i \ge 0$이고 (가)가 성립한다. $q = 3$, $n_1 = 30$이다.

**3의 증명.** (2)의 공통된 논증에서 보였다.

**4의 증명.** $K = \operatorname{conv} X$의 유형을 $\{p, q\}$라 하고 $\operatorname{Fig}^{+}(K) = G^{\circ}$라 하자. 정다면체의 깃발과 회전군의 (5)에 의해 바깥 단위법선 전체의 집합은 $G$의 위수가 $p$인 회전극의 한 궤도이고, 꼭짓점의 방향이 이루는 궤도와 다르다. $X = X_O$이거나 $X_C$이면 $G = \mathrm{Os}$이고, 위수가 $3$인 궤도는 $\tfrac{1}{\sqrt3}X_C$, 위수가 $4$인 궤도는 $X_O$ 하나씩이다(정팔면체 회전군의 (5)). $X = X_I$이거나 $X_D$이면 $G = \mathrm{Is}$이고, 위수가 $3$인 궤도는 (1)에 의해 $\tfrac{1}{\sqrt3}X_D$, 위수가 $5$인 궤도는 $\tfrac{1}{\sqrt{\gamma + 2}}X_I$ 하나씩이다. $X = X_T$이면 $G = \mathrm{Ts}$이고 위수가 $3$인 궤도는 $\tfrac{1}{\sqrt3}X_T$와 $\tfrac{1}{\sqrt3}(-X_T)$ 둘이다(정사면체 회전군의 (4)). 앞의 것이 꼭짓점의 방향이므로 법선은 뒤의 것이다.
:::

## 예시와 반례

:::example[정십이면체의 한 면]
법선이 $(0, 1, \gamma)$ 방향인 면은 $X_D$에서 $\langle (0, 1, \gamma), x \rangle$가 가장 큰 점들이 만듭니다. 최댓값은 $\gamma + 1$이고, 그 값을 갖는 점은 $(1, 1, 1)$, $(-1, 1, 1)$, $(0, \gamma, \delta)$, $(\delta, 0, \gamma)$, $(-\delta, 0, \gamma)$의 다섯입니다. 이 다섯이 정오각형을 이룹니다. 이웃한 두 점 $(\delta, 0, \gamma)$와 $(-\delta, 0, \gamma)$의 거리는 $2\delta$이고, $(1, 1, 1)$과 $(0, \gamma, \delta)$의 거리의 제곱도 $1 + (\gamma - 1)^2 + (1 - \delta)^2 = 4\delta^2$입니다.
:::

:::example[한 모서리의 길이]
모서리의 길이는 $X_T$에서 $2\sqrt2$, $X_O$에서 $\sqrt2$, $X_C$에서 $2$, $X_I$에서 $2$, $X_D$에서 $2\delta$입니다. 예를 들어 $X_I$에서 $v$와 $a$의 거리는 $2$이고, $v$와 $b_{+}$의 거리의 제곱은 $1 + (\gamma - 1)^2 + \gamma^2 = 4$입니다.
:::

:::counterexample[황금비를 다른 수로 바꾸면]
$X_I$의 $\gamma$를 다른 수 $s > 1$로 바꾼 열두 점 $(0, \pm1, \pm s)$, $(\pm1, \pm s, 0)$, $(\pm s, 0, \pm1)$의 볼록 껍질에서도 $\mathrm{Ts}$의 원소들은 대칭입니다. 그러나 $(0, 1, s)$에서 $(0, -1, s)$까지의 거리는 $2$이고 $(1, s, 0)$까지의 거리의 제곱은 $1 + (s - 1)^2 + s^2 = 2s^2 - 2s + 2$여서, 둘이 같은 것은 $s^2 - s - 1 = 0$일 때, 곧 $s = \gamma$일 때뿐입니다. $s$가 $\gamma$에 가까우면 스무 개의 삼각형 면이 그대로 있지만 정삼각형이 아닌 것이 섞입니다.
:::

## 확인 질문

:::check[공통된 논증에서 $X$의 점의 노름이 모두 같다는 가정은 어디에 쓰이는가?]
$X$의 모든 점이 $\operatorname{conv} X$의 꼭짓점이라는 데 쓰입니다. 안쪽에 점이 하나 더 있으면 그 점은 꼭짓점이 아니므로 $|X|$로 꼭짓점의 개수를 셀 수 없습니다.
:::

:::check[$X_O$에서 $e_3$의 이웃을 $e_1$, $-e_1$, $e_2$의 셋으로만 두면 어떤 조건이 깨지는가?]
(가)가 깨집니다. $-e_2 - e_3$은 $e_1 - e_3$, $-e_1 - e_3$, $e_2 - e_3$의 계수가 $0$ 이상인 일차결합이 아닙니다. 둘째 성분이 $-1$이 되려면 $e_2 - e_3$의 계수가 $-1$이어야 하기 때문입니다.
:::

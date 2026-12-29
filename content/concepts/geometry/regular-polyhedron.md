---
title: 정다면체
title_en: Regular Polyhedra
aliases: [다면체의 깃발, 정다면체의 유형, 슐레플리 기호, 플라톤 다면체, 볼록다면체의 닮음, regular polyhedron, Platonic solid, flag of a polyhedron, Schläfli symbol]
kind: definition
field: geometry
msc: ["52B15", "51M20"]
level: undergrad
summary: "꼭짓점, 그것을 품는 모서리, 그 모서리를 품는 면의 세 짝을 깃발이라 하고, 대칭변환이 아무 깃발이나 아무 깃발로 옮길 수 있는 볼록다면체를 정다면체라 정의한다. 정다면체의 면은 서로 합동인 정다각형이고 꼭짓점마다 같은 수의 면이 모인다는 것을 증명한다."
requires: [faces-of-a-convex-polyhedron, euclidean-group, symmetry-group-of-a-figure, symmetries-of-regular-polygons, group-action, orbit-of-an-action, orthonormal-basis, group-homomorphism, finite-rotation-groups-of-the-plane, polar-form]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "3 Hyperbolic manifolds, 3.3.3 Regular tessellations, p.85–87"
    checked: original
    note: "출처는 깃발과 정칙성을 테셀레이션에 대하여 정의하고(p.85) 그 정의가 polyhedra 에도 적용된다고 적으며(p.87), 기호 {p, q} 를 정p각형이 꼭짓점마다 q개 만나는 테셀레이션의 이름으로 쓴다. 이웃한 깃발과 면의 모양에 관한 진술의 증명은 여기서 적은 것이다."
  - ref: martelli-coxeter-polyhedra
    loc: "5.1 Definitions, Definition 32 와 그 앞 문단, p.24"
    checked: original
    note: "출처는 등거리변환이 깃발 위에 추이적으로 작용하는 테셀레이션이나 polyhedron 을 Regular 라 한다. 유클리드 공간의 볼록다면체로 좁히면 여기의 정의와 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
볼록다면체와 그 꼭짓점, 모서리, 면, 바깥 단위법선, 중심, $c_F$는 [[faces-of-a-convex-polyhedron|볼록다면체의 꼭짓점, 모서리, 면]]의 것이고, 볼록다면체 $K$에서 $V = \operatorname{ext} K$는 꼭짓점 전체의 집합이다. $\operatorname{E}(3)$은 [[euclidean-group|유클리드 군]], $\operatorname{Fig}$는 [[symmetry-group-of-a-figure|도형의 대칭변환군]], $\mathrm{Vp}_p$는 [[symmetries-of-regular-polygons|정다각형의 대칭변환군]]의 것이다. $r > 0$이면 $rK = \{rx : x \in K\}$이다.

**깃발.** 볼록다면체 $K$의 꼭짓점 $v$, 모서리 $E$, 면 $F$가 $v \in E \subseteq F$를 만족할 때 세 짝 $(v, E, F)$를 $K$의 **깃발**(flag)이라 한다. $\operatorname{Fig}(K)$는 $g \cdot (v, E, F) = (g(v), g(E), g(F))$로 깃발 전체의 집합에 [[group-action|작용]]한다.

**정다면체.** 볼록다면체 $K$가 **정다면체**(regular polyhedron)인 것은 정확히 $\operatorname{Fig}(K)$가 $K$의 깃발 전체의 집합에 [[orbit-of-an-action|추이적]]으로 작용할 때이다.

**닮음.** 볼록다면체 $K$와 $K'$이 **닮았다**(similar)는 것은 $K' = g(rK)$인 $g \in \operatorname{E}(3)$과 실수 $r > 0$이 있다는 뜻이다.

다음이 성립한다. $K$는 볼록다면체이고 $n_1$은 모서리의 개수이다.

1. (**깃발의 개수**) $K$의 깃발은 정확히 $4n_1$개이고 $n_1 \ge 1$이다.
2. (**이웃한 깃발**) $(v, E, F)$가 깃발이라 하자. $(v', E, F)$가 깃발인 꼭짓점 $v' \ne v$가 정확히 하나, $(v, E', F)$가 깃발인 모서리 $E' \ne E$가 정확히 하나, $(v, E, F')$이 깃발인 면 $F' \ne F$가 정확히 하나 있다.
3. (**닮음**) 닮음은 볼록다면체 사이의 동치관계이다. $K$가 정다면체이고 $K'$이 $K$와 닮았으면 $K'$도 정다면체이다.
4. (**유형**) $K$가 정다면체이면 $3$ 이상인 정수 $p$, $q$가 있어, 모든 면에 꼭짓점이 $p$개 들고 모든 꼭짓점을 품는 면이 $q$개이다. $\{p, q\}$를 $K$의 **유형**이라 한다. 순서를 바꾸면 다른 유형이다. $K$와 닮은 정다면체의 유형은 $K$의 유형과 같다.
5. (**면은 합동인 정다각형이다**) $K$가 유형이 $\{p, q\}$인 정다면체이면 실수 $\rho > 0$이 있고, 모든 면 $F$에 대하여
   $$
   \begin{aligned}
   V \cap F = g(\{&(\rho y_1, \rho y_2, 0) : \\
   &y \in \mathrm{Vp}_p\})
   \end{aligned}
   $$
   인 $g \in \operatorname{E}(3)$이 있다.
:::

:::english
A convex polyhedron with its vertices, edges, faces, outer unit normals, centre and the points $c_F$ are as in the item on vertices, edges and faces of a convex polyhedron, and for a convex polyhedron $K$ the set $V = \operatorname{ext} K$ is the set of all vertices. $\operatorname{E}(3)$ is the Euclidean group, $\operatorname{Fig}$ the symmetry group of a figure, and $\mathrm{Vp}_p$ comes from the item on symmetries of regular polygons. For $r > 0$ put $rK = \{rx : x \in K\}$.

**Flags.** If a vertex $v$, an edge $E$ and a face $F$ of a convex polyhedron $K$ satisfy $v \in E \subseteq F$, the triple $(v, E, F)$ is called a **flag** of $K$. The group $\operatorname{Fig}(K)$ acts on the set of all flags by $g \cdot (v, E, F) = (g(v), g(E), g(F))$.

**Regular polyhedra.** A convex polyhedron $K$ is a **regular polyhedron** if and only if $\operatorname{Fig}(K)$ acts transitively on the set of all flags of $K$.

**Similarity.** Convex polyhedra $K$ and $K'$ are **similar** if there are $g \in \operatorname{E}(3)$ and a real number $r > 0$ with $K' = g(rK)$.

The following hold. $K$ is a convex polyhedron and $n_1$ is the number of its edges.

1. (**Number of flags**) $K$ has exactly $4n_1$ flags, and $n_1 \ge 1$.
2. (**Adjacent flags**) Let $(v, E, F)$ be a flag. There is exactly one vertex $v' \ne v$ such that $(v', E, F)$ is a flag, exactly one edge $E' \ne E$ such that $(v, E', F)$ is a flag, and exactly one face $F' \ne F$ such that $(v, E, F')$ is a flag.
3. (**Similarity**) Similarity is an equivalence relation between convex polyhedra. If $K$ is regular and $K'$ is similar to $K$, then $K'$ is regular.
4. (**Type**) If $K$ is regular, there are integers $p$, $q$ at least $3$ such that every face contains $p$ vertices and every vertex lies in $q$ faces. We call $\{p, q\}$ the **type** of $K$. Changing the order gives a different type. A regular polyhedron similar to $K$ has the same type as $K$.
5. (**The faces are congruent regular polygons**) If $K$ is a regular polyhedron of type $\{p, q\}$, there is a real number $\rho > 0$ such that for every face $F$ there is $g \in \operatorname{E}(3)$ with $V \cap F = g(\{(\rho y_1, \rho y_2, 0) : y \in \mathrm{Vp}_p\})$.
:::

## 직관

정육면체를 손에 들고 눈을 감았다가, 누군가 이리저리 돌려 놓은 뒤 눈을 떴다고 합시다. 꼭짓점 하나를 짚고, 거기서 나가는 모서리 하나를 짚고, 그 모서리에 붙은 면 하나를 짚어도 처음과 달라진 곳을 찾을 수 없습니다. 어느 꼭짓점, 어느 모서리, 어느 면을 짚어도 사정이 같기 때문입니다. 깃발은 이렇게 차례로 짚은 세 개의 짝이고, 정다면체는 모든 깃발의 사정이 같은 다면체입니다.

정다면체는 흔히 "모든 면이 합동인 정다각형이고 꼭짓점마다 같은 수의 면이 모이는 볼록다면체"로 정의합니다. (4)와 (5)는 여기의 정의가 이 조건을 준다는 것을 말합니다. 거꾸로 이 조건만 가지고 깃발의 추이성을 얻을 수 있는지는 이 강의에서 증명하지 않습니다. 이 강의에서 정다면체라는 말은 늘 깃발로 정한 뜻입니다.

대칭으로 정의하는 까닭은 도구 때문입니다. 정의에 군이 들어 있으므로, 회전군의 분류를 그대로 정다면체의 분류로 바꿀 수 있습니다.

## 증명

:::idea
(1)과 (2)는 모서리마다 면이 둘, 면의 꼭짓점마다 모서리가 둘이라는 사실을 센 것이다. (5)는 한 면을 지키는 대칭을 평면으로 옮겨 $\operatorname{O}(2)$의 유한한 부분군으로 보고, 원소의 개수로 회전이 충분히 많다는 것을 보인다.
:::

:::hint[(5)]
면 $F$에는 깃발이 $2p$개 있다. $F$를 지키는 대칭은 적어도 몇 개인가? $0$이 아닌 점을 고정하는 평면의 회전은 항등뿐이라는 것과 견주어 보라.
:::

:::proof
[[faces-of-a-convex-polyhedron|볼록다면체의 꼭짓점, 모서리, 면]]의 진술을 "면의 ($k$)"로 가리킨다. $\operatorname{Fig}(K)$가 깃발을 깃발로 보내는 것은 면의 (8)이다.

**1의 증명.** 모서리 $E$를 하나 잡으면 $v \in E$인 꼭짓점이 둘이고(면의 (3)) $E \subseteq F$인 면이 둘이므로(면의 (5)) $E$가 들어 있는 깃발은 $4$개이다. 꼭짓점이 있고 꼭짓점마다 모서리가 $3$개 이상이므로(면의 (7)) $n_1 \ge 1$이다.

**2의 증명.** 차례로 면의 (3), (6), (5)이다.

**3의 증명.** $K' = g(rK)$이고 $g = (A, b)$이면 $K' = (A, r^{-1}b)$로 $K$를 옮긴 것의 $r$배이다. 따라서 $K = (A, r^{-1}b)^{-1}(r^{-1}K')$이고, 이것은 대칭성이다. $K'' = g'(r'K')$이면
$$
\begin{aligned}
K'' &= g'(r'g(rK)) \\
&= g'\,(A, r'b)\,(r'rK)
\end{aligned}
$$
이므로 추이성도 성립하고, 반사성은 $r = 1$과 항등함수이다. $K$가 정다면체이고 $K' = g(rK)$라 하자. $x$를 $g(rx)$로 보내는 전단사 $\psi$는 $K$의 깃발을 $K'$의 깃발로 일대일로 옮긴다(면의 (8)). 또 $\operatorname{Fig}(K') = \psi\operatorname{Fig}(K)\psi^{-1}$이다(도형의 대칭변환군의 (2)와 (7)). 두 깃발 $\Phi$, $\Phi'$이 $K'$의 것이면 $f(\psi^{-1}(\Phi)) = \psi^{-1}(\Phi')$인 $f \in \operatorname{Fig}(K)$가 있고 $\psi f\psi^{-1}$이 $\Phi$를 $\Phi'$으로 옮긴다.

**4의 증명.** 면의 (7)에 의해 면마다 깃발이 있고 꼭짓점마다 깃발이 있다. 두 면 $F$, $F'$에 대하여 $F$가 든 깃발을 $F'$이 든 깃발로 옮기는 $g \in \operatorname{Fig}(K)$를 잡으면 $g(F) = F'$이고 $g(V \cap F) = V \cap F'$이므로 두 면의 꼭짓점의 개수는 같다. 두 꼭짓점 $v$, $v'$에 대해서도 $g(v) = v'$인 $g$가 $v$를 품는 면을 $v'$을 품는 면으로 일대일로 옮긴다. $p \ge 3$, $q \ge 3$은 면의 (7)이다. 닮음은 면의 (8)에 의해 이 개수들을 바꾸지 않는다.

**5의 증명.** 면 $F$를 하나 잡고 그 바깥 단위법선을 $n$이라 하자. $Ae_3 = n$인 $A \in \operatorname{O}(3)$이 있다. $n$을 셋째 항으로 하는 [[orthonormal-basis|정규직교기저]]를 열로 쓰면 되기 때문이다. $h = (A, c_F) \in \operatorname{E}(3)$이라 하자. $V \cap F$의 점은 $c_F$와의 차가 $n$과 수직이므로 $h^{-1}(V \cap F) = \{(y, 0) : y \in Y\}$인 유한집합 $Y \subseteq \mathbb{R}^2$이 있다. $|Y| = p$이고 $\operatorname{mean}(Y) = 0$이며, $\dim F = 2$이므로 $Y$는 직선에 포함되지 않는다.

$\Gamma = \{f \in \operatorname{Fig}(K) : f(F) = F\}$라 하자. $f \in \Gamma$이면 $f(c_F) = c_F$이고 $\operatorname{lin}(f)n = n$이다. 앞의 것은 면의 (9)이고, 뒤의 것은 면의 (8)과 바깥 단위법선이 하나뿐이라는 면의 (4)이다. 따라서 $h^{-1}fh$는 $0$과 $e_3$을 고정하고, 어떤 $B_f \in \operatorname{O}(2)$에서 $(y, t)$를 $(B_fy, t)$로 보낸다. $f$에서의 값이 $B_f$인 함수는 단사인 [[group-homomorphism|준동형]]이고 $B_f(Y) = Y$이다. $G = \{B_f : f \in \Gamma\}$라 하자. 도형의 대칭변환군의 (3)에 의해 $\operatorname{Fig}(Y)$가 유한군이므로 $G$는 $\operatorname{O}(2)$의 유한한 부분군이다.

$F$에는 꼭짓점이 $p$개, 꼭짓점마다 $F$에 포함되는 모서리가 둘 있으므로 $F$가 든 깃발은 $2p$개이다. $K$가 정다면체이므로 그 가운데 하나를 다른 어느 것으로도 옮기는 $f \in \operatorname{Fig}(K)$가 있고 그런 $f$는 $\Gamma$에 든다. 따라서 $|G| = |\Gamma| \ge 2p$이고 $G$는 $Y$에 추이적으로 작용한다. 추이적이므로 $Y$의 점의 노름은 모두 같고, 그 값 $\rho$는 $Y$의 점이 둘 이상이므로 양수이다.

$G^{+} = G \cap \operatorname{SO}(2)$라 하자. $\det$는 $G$에서 $\{1, -1\}$로의 준동형이고 그 핵이 $G^{+}$이므로 $|G| \le 2|G^{+}|$이고 $|G^{+}| \ge p$이다. $0$이 아닌 벡터를 고정하는 회전행렬은 $I$뿐이다. $\operatorname{Rt}(\theta)y = y$이면 양변과 $y$의 내적에서 $\cos\theta = 1$이기 때문이다. 따라서 $y_0 \in Y$를 잡으면 $gy_0$($g \in G^{+}$)은 서로 다른 $|G^{+}|$개의 $Y$의 점이다. $|Y| = p$이므로 $|G^{+}| = p$이고 $Y = \{gy_0 : g \in G^{+}\}$이다. [[finite-rotation-groups-of-the-plane|평면의 유한 회전군]]의 (2)에 의해 $G^{+} = \mathrm{Cp}_p$이다. $y_0 = \rho(\cos\theta, \sin\theta)$라 하면([[polar-form|극형식과 편각]]의 (1), (4))
$$
\begin{aligned}
Y &= \{\rho\operatorname{Rt}(2\pi k/p)\operatorname{Rt}(\theta)e_1 : k \in \mathbb{Z}\} \\
&= \{\rho\operatorname{Rt}(\theta)y : y \in \mathrm{Vp}_p\}
\end{aligned}
$$
이다. $(y, t)$를 $(\operatorname{Rt}(\theta)y, t)$로 보내는 강체 운동을 $h_1$이라 하면 $g = hh_1$이 찾는 것이다. 다른 면 $F'$은 $f(F) = F'$인 $f \in \operatorname{Fig}(K)$로 옮긴 것이므로 같은 $\rho$와 $fg$가 조건을 만족한다.
:::

## 예시와 반례

:::example[정육면체]
$K = \{x : -1 \le x_i \le 1\}$의 깃발 $((1, 1, 1), E, F)$에서 $E$는 $e_1$ 방향, $F$는 $x_3 = 1$인 면이라 합시다. 성분의 순서를 바꾸고 부호를 바꾸는 변환 $48$개가 모두 $K$의 대칭입니다. 부호를 바꾸어 꼭짓점을 아무 데로나 옮기고, 순서를 바꾸어 모서리의 방향을 정하고 나면, 남은 두 방향을 맞바꾸어 면을 정할 수 있습니다. 그래서 $K$는 정다면체이고 유형은 $\{4, 3\}$입니다. 깃발은 $4 \cdot 12 = 48$개입니다.
:::

:::counterexample[정사각기둥]
$\{x : -1 \le x_1, x_2 \le 1,\ -2 \le x_3 \le 2\}$는 꼭짓점마다 면이 셋씩 모이지만 정다면체가 아닙니다. 길이가 $2$인 모서리와 $4$인 모서리가 있고, 대칭변환은 거리를 바꾸지 않으므로 하나를 다른 하나로 옮길 수 없습니다. 꼭짓점만 보면 모든 꼭짓점을 서로 옮길 수 있습니다.
:::

:::counterexample[면이 모두 합동인 사면체]
$a > b > c > 0$일 때 네 점 $(a, b, c)$, $(a, -b, -c)$, $(-a, b, -c)$, $(-a, -b, c)$의 볼록 껍질은 면이 넷이고 꼭짓점마다 면이 셋씩 모입니다. 세 축의 반바퀴 회전이 네 꼭짓점을 추이적으로 옮기므로 네 면은 모두 합동입니다. 그러나 한 꼭짓점에서 다른 세 꼭짓점까지의 거리의 제곱은 $4(b^2 + c^2)$, $4(a^2 + c^2)$, $4(a^2 + b^2)$으로 서로 달라서 면은 정삼각형이 아닙니다. (5)에 의해 정다면체가 아닙니다.
:::

## 확인 질문

:::check[볼록다면체가 정다면체인지 알아보려면 깃발 하나에서 출발하는 것으로 충분한가?]
충분합니다. 깃발 $\Phi$를 하나 정하고 모든 깃발 $\Phi'$에 대하여 $g\Phi = \Phi'$인 대칭변환 $g$가 있음을 보이면 됩니다. $\Phi'$을 $\Phi''$으로 옮기려면 $\Phi$를 거쳐 가면 되기 때문입니다.
:::

:::check[(5)의 증명에서 $|G^{+}| \ge p$를 얻는 데 깃발의 추이성이 필요했는가, 꼭짓점의 추이성으로도 되는가?]
깃발의 추이성이 필요합니다. $F$의 꼭짓점을 서로 옮길 수 있다는 것만으로는 $|G| \ge p$이고 $|G^{+}| \ge p/2$입니다. 실제로 직사각형은 네 꼭짓점을 서로 옮길 수 있지만 회전 대칭은 둘뿐입니다.
:::

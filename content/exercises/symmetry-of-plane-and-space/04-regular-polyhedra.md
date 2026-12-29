---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[정육면체 모서리의 중점들]
$X$가 $(\pm1, \pm1, 0)$, $(\pm1, 0, \pm1)$, $(0, \pm1, \pm1)$의 열두 점으로 이루어진 집합이고 $K = \operatorname{conv} X$라 하자.

1. $K$의 꼭짓점 전체의 집합이 $X$이고, $v$, $w \in X$이며 $\langle v, w \rangle = 1$이면 $\operatorname{conv}\{v, w\}$가 $K$의 모서리임을 보여라.
2. $K$의 꼭짓점을 품는 모서리는 저마다 정확히 $4$개이고, $K$의 모서리는 $24$개임을 보여라.
3. $K$의 면은 정사각형 $6$개와 정삼각형 $8$개, 모두 $14$개임을 보여라.
4. $\operatorname{Fig}(K)$는 꼭짓점 전체와 모서리 전체의 집합에 각각 추이적으로 작용하지만 $K$는 정다면체가 아님을 보여라.
:::

:::solution
"면 항목의 (…)"는 [[faces-of-a-convex-polyhedron|볼록다면체의 꼭짓점, 모서리, 면]]의 번호이다. 세 점 $(1, 1, 0)$, $(1, 0, 1)$, $(0, 1, 1)$을 모두 품는 평면은 $x_1 + x_2 + x_3 = 2$뿐이고 $(-1, -1, 0)$은 그 위에 없으므로 $K$는 볼록다면체이다. $x \in X$이면 $\lVert x \rVert^2 = 2$이다. $x$, $y \in X$이고 $x \ne y$이면 $\lVert x - y \rVert^2 = 4 - 2\langle x, y \rangle > 0$이므로 $\langle x, y \rangle < 2$이고, 내적은 정수이므로 $\langle x, y \rangle \le 1$이다.

**1.** $v \in X$이면 $v$와 다른 모든 $y \in X$에서 $\langle v, y \rangle < \langle v, v \rangle$이다. [[extreme-point|극점]]의 (5)의 (ii)에 의해 $v \in \operatorname{ext} K$이다. 같은 항목의 (5)의 (i)에 의해 $\operatorname{ext} K \subseteq X$이므로 $\operatorname{ext} K = X$이고, 이것이 꼭짓점 전체의 집합이다(면 항목의 (2)).

$\langle v, w \rangle = 1$이라 하고 $a = v + w$로 두자. $\langle a, v \rangle = \langle a, w \rangle = 3$이고, $y \in X$가 $v$도 $w$도 아니면 $\langle a, y \rangle \le 1 + 1 = 2$이다. $K = \operatorname{conv} X$ 위에서 $\langle a, \cdot \rangle$의 최댓값은 $3$이고 $\operatorname{Fc}_K(a)$에 드는 꼭짓점은 $v$와 $w$뿐이다. 면 항목의 (1)에 의해 $\operatorname{Fc}_K(a) = \operatorname{conv}\{v, w\}$이고, 이것의 차원은 $1$이므로 모서리이다.

**2.** [[octahedral-rotation-group|정팔면체 회전군]]의 (5)에 의해 $X$의 점을 $\sqrt2$로 나눈 것 전체는 $\mathrm{Os}$의 한 궤도이다. 따라서 $A \in \mathrm{Os}$이면 $(A, 0) \in \operatorname{Fig}(X) = \operatorname{Fig}(K)$이고(면 항목의 (8)), 이들은 꼭짓점 전체에 추이적으로 작용한다. 그러므로 $v = (1, 1, 0)$만 보면 된다.

$\langle v, w \rangle = 1$인 $w \in X$는 $(1, 0, \pm1)$과 $(0, 1, \pm1)$의 넷이고, 1에 의해 이것들은 $v$를 품는 모서리 넷을 준다. 다른 모서리가 없음을 면 항목의 (10)으로 보인다. $y \in X$이고 $y \ne v$라 하고 $\alpha = 1 - y_1$, $\beta = 1 - y_2$로 두자. $\alpha$, $\beta \ge 0$이고 $y - v = (-\alpha, -\beta, y_3)$이다. $\alpha + \beta = 2 - \langle v, y \rangle \ge 1 \ge |y_3|$이므로 $\sigma = \dfrac{y_3}{\alpha + \beta}$는 $-1$ 이상 $1$ 이하이다. 그러면
$$
\begin{aligned}
y - v &= \tfrac{\beta(1 + \sigma)}{2}(0, -1, 1) \\
&\quad + \tfrac{\beta(1 - \sigma)}{2}(0, -1, -1) \\
&\quad + \tfrac{\alpha(1 + \sigma)}{2}(-1, 0, 1) \\
&\quad + \tfrac{\alpha(1 - \sigma)}{2}(-1, 0, -1)
\end{aligned}
$$
이다. 셋째 성분의 합은 $\beta\sigma + \alpha\sigma = y_3$이다. 네 벡터는 $(1, 0, 1) - v$, $(1, 0, -1) - v$, $(0, 1, 1) - v$, $(0, 1, -1) - v$이고 계수는 모두 $0$ 이상이다. $y = v$이면 계수를 모두 $0$으로 두면 된다. 따라서 $v$를 품는 모서리는 정확히 넷이다.

꼭짓점마다 모서리가 $4$개이고 모서리마다 꼭짓점이 $2$개이므로(면 항목의 (3)) 모서리는 $\tfrac{12 \cdot 4}{2} = 24$개이다.

**3.** $a = e_1$이면 $\langle a, y \rangle = y_1$의 $X$에서의 최댓값은 $1$이고, 그 값을 갖는 점은 $(1, \pm1, 0)$, $(1, 0, \pm1)$의 넷이다. 이 넷은 평면 $x_1 = 1$에서 $(1, 0, 0)$과의 거리가 $1$이고 90도씩 떨어져 있으므로 정사각형의 꼭짓점이다. 한 직선에 들지 않으므로 $\operatorname{Fc}_K(e_1)$의 차원은 $2$이고 면이다. $a = (1, 1, 1)$이면 최댓값은 $2$이고, 그 값을 갖는 점은 $(1, 1, 0)$, $(1, 0, 1)$, $(0, 1, 1)$의 셋이다. 세 점 사이의 거리는 모두 $\sqrt2$이므로 $\operatorname{Fc}_K(a)$는 정삼각형인 면이다.

$X$는 좌표의 부호를 바꾸거나 좌표의 순서를 바꾸어도 그대로이므로, $a$가 $\pm e_i$ 여섯 개일 때와 $(\pm1, \pm1, \pm1)$ 여덟 개일 때도 같은 모양의 면을 얻는다. 단위법선이 서로 다르므로 이 $14$개의 면은 서로 다르다(면 항목의 (4)의 (ii)).

꼭짓점과 그것을 품는 면의 짝을 센다. 2와 면 항목의 (7)에 의해 꼭짓점마다 그것을 품는 면이 $4$개이므로 짝은 모두 $48$개이다. 찾은 $14$개의 면이 $6 \cdot 4 + 8 \cdot 3 = 48$개를 채우고 모든 면에는 꼭짓점이 있으므로, 다른 면은 없다.

**4.** 꼭짓점에 추이적인 것은 2에서 보았다. $v = (1, 1, 0)$에서 셋째 좌표의 부호를 바꾸는 행렬과 첫째, 둘째 좌표를 맞바꾸는 행렬은 $X$를 $X$로 옮기고 $v$를 고정하며, 이 둘과 그 곱으로 $(1, 0, 1)$을 $(1, 0, -1)$, $(0, 1, 1)$, $(0, 1, -1)$로 옮길 수 있다. 모서리 $E$가 주어지면 그 한 꼭짓점을 $v$로 옮긴 다음 다른 꼭짓점을 $(1, 0, 1)$로 옮길 수 있으므로, 모든 모서리를 $\operatorname{conv}\{v, (1, 0, 1)\}$로 옮길 수 있다. 따라서 모서리에도 추이적으로 작용한다.

$K$에는 꼭짓점이 $4$개인 면과 $3$개인 면이 있으므로 [[regular-polyhedron|정다면체]]의 (4)에 의해 정다면체가 아니다. 정다면체의 정의에서 깃발에 대한 추이성을 꼭짓점과 모서리에 대한 추이성으로 약하게 하면 이런 입체가 더 들어온다.
:::

:::exercise[이웃한 두 면이 이루는 각]
$K$가 정다면체이고 $F$, $F'$이 모서리 하나를 함께 품는 서로 다른 두 면이라 하자. 두 면의 바깥 단위법선을 $n$, $n'$이라 한다.

1. $\langle n, n' \rangle$은 두 면을 어떻게 고르든 같고, $K$와 닮은 정다면체에서도 같음을 보여라.
2. 다섯 유형에서 $\langle n, n' \rangle$이 다음과 같음을 보여라.

   | 유형 | $\langle n, n' \rangle$ |
   |---|---|
   | $\{3, 3\}$ | $-\tfrac13$ |
   | $\{4, 3\}$ | $0$ |
   | $\{3, 4\}$ | $\tfrac13$ |
   | $\{5, 3\}$ | $\tfrac{1}{\sqrt5}$ |
   | $\{3, 5\}$ | $\tfrac{\sqrt5}{3}$ |

3. $\omega = \pi - \arccos\langle n, n' \rangle$을 두 면이 이루는 각이라 하자. 정사면체의 $\omega$와 정팔면체의 $\omega$를 더하면 $\pi$임을 보여라.
:::

:::solution
**1.** "다면체 항목의 (…)"는 [[faces-of-a-convex-polyhedron|볼록다면체의 꼭짓점, 모서리, 면]]의 번호이다. 모서리를 품는 면은 정확히 둘이므로(다면체 항목의 (5)) $\{F, F'\}$은 모서리로 정해진다. $E_1$, $E_2$가 모서리이면 $g(E_1) = E_2$인 $g \in \operatorname{Fig}(K)$가 있다([[flags-of-a-regular-polyhedron|정다면체의 깃발]]의 (3)). 다면체 항목의 (8)에 의해 $g$는 $E_1$을 품는 두 면을 $E_2$를 품는 두 면으로 옮기고, 바깥 단위법선 $n$, $n'$을 $\operatorname{lin}(g)n$, $\operatorname{lin}(g)n'$으로 옮긴다. 직교행렬은 내적을 보존하므로 $\langle n, n' \rangle$은 같다. 같은 (8)에 의해 양수배는 바깥 단위법선을 바꾸지 않고 강체 운동은 법선에 직교행렬을 곱하므로, 닮은 정다면체에서도 값이 같다.

**2.** [[uniqueness-of-regular-polyhedra|정다면체의 유일성]]의 (3)과 1에 의해 $\operatorname{conv} X_T$, $\operatorname{conv} X_C$, $\operatorname{conv} X_O$, $\operatorname{conv} X_D$, $\operatorname{conv} X_I$에서 모서리 하나씩만 보면 된다. 면의 법선은 [[five-regular-polyhedra|다섯 정다면체의 존재]]의 (4)에 있다. 법선의 양수배 $a$, $b$를 아래와 같이 고르고, 꼭짓점과의 내적이 가장 큰 꼭짓점들을 구한다. 두 면이 꼭짓점 둘을 함께 품으면 두 면의 교집합은 모서리이다(다면체 항목의 (4)의 (i)).

- $X_T$: $a = -v_1$, $b = -v_2$이다. $\langle -v_i, v_j \rangle$는 $i = j$이면 $-3$, 아니면 $1$이므로 $a$의 면의 꼭짓점은 $v_2, v_3, v_4$, $b$의 면의 꼭짓점은 $v_1, v_3, v_4$이다. 함께 품는 것은 $v_3$, $v_4$이고 $\langle n, n' \rangle = \tfrac{\langle v_1, v_2 \rangle}{3} = -\tfrac13$이다.
- $X_C$: $a = e_1$, $b = e_2$이다. 함께 품는 꼭짓점은 $(1, 1, 1)$, $(1, 1, -1)$이고 $\langle n, n' \rangle = 0$이다.
- $X_O$: $a = (1, 1, 1)$, $b = (1, 1, -1)$이다. $a$의 면의 꼭짓점은 $e_1, e_2, e_3$이고 $b$의 면의 꼭짓점은 $e_1, e_2, -e_3$이다. $\langle n, n' \rangle = \tfrac{1 + 1 - 1}{3} = \tfrac13$이다.

나머지 둘에서는 $\delta = \gamma - 1$로 쓴다. $\gamma^2 = \gamma + 1$이므로 $\gamma\delta = 1$이고, $\gamma = \tfrac{1 + \sqrt5}{2}$이므로 $\gamma + \delta = 2\gamma - 1 = \sqrt5$이다.

- $X_D$: $a = (\gamma, 0, 1)$, $b = (\gamma, 0, -1)$이다. $a$와 $X_D$의 점의 내적은 $(\pm1, \pm1, \pm1)$에서 $\gamma + 1$ 이하, $(0, \pm\gamma, \pm\delta)$에서 $\delta$ 이하, $(\pm\delta, 0, \pm\gamma)$에서 $\gamma\delta + \gamma = \gamma + 1$ 이하, $(\pm\gamma, \pm\delta, 0)$에서 $\gamma^2 = \gamma + 1$ 이하이다. 최댓값은 $\gamma + 1$이고 $(\gamma, \delta, 0)$과 $(\gamma, -\delta, 0)$이 그 값을 갖는다. 셋째 좌표의 부호를 바꾸면 $X_D$는 그대로이고 $a$는 $b$로 가므로, 두 점은 $b$의 면에도 든다. $\lVert a \rVert^2 = \lVert b \rVert^2 = \gamma^2 + 1 = \gamma + 2$이고 $\langle a, b \rangle = \gamma^2 - 1 = \gamma$이다. $\sqrt5\,\gamma = (2\gamma - 1)\gamma = 2\gamma + 2 - \gamma = \gamma + 2$이므로 $\langle n, n' \rangle = \tfrac{\gamma}{\gamma + 2} = \tfrac{1}{\sqrt5}$이다.
- $X_I$: $a = (\gamma, \delta, 0)$, $b = (\gamma, -\delta, 0)$이다. $a$와 $X_I$의 점의 내적은 $(0, \pm1, \pm\gamma)$에서 $\delta$ 이하, $(\pm1, \pm\gamma, 0)$에서 $\gamma + \gamma\delta = \gamma + 1$ 이하, $(\pm\gamma, 0, \pm1)$에서 $\gamma^2 = \gamma + 1$ 이하이다. $w_5 = (\gamma, 0, 1)$과 $w_6 = (\gamma, 0, -1)$이 최댓값 $\gamma + 1$을 갖고, 둘째 좌표의 부호를 바꾸어 보면 $b$의 면에도 든다. $\lVert a \rVert^2 = \lVert b \rVert^2 = \gamma^2 + \delta^2 = (\gamma - \delta)^2 + 2\gamma\delta = 1 + 2 = 3$이고 $\langle a, b \rangle = \gamma^2 - \delta^2 = (\gamma + \delta)(\gamma - \delta) = \sqrt5$이다. 따라서 $\langle n, n' \rangle = \tfrac{\sqrt5}{3}$이다.

**3.** [[inverse-cosine|아크코사인]]의 (3)에 의해 $\arccos(-\tfrac13) = \pi - \arccos\tfrac13$이다. 정사면체의 $\omega$는 $\pi - \arccos(-\tfrac13) = \arccos\tfrac13$이고 정팔면체의 $\omega$는 $\pi - \arccos\tfrac13$이므로 합은 $\pi$이다.
:::

:::exercise[회전이 고정하는 꼭짓점, 모서리, 면]
$K$는 중심이 $0$인 정다면체이고, $g \in \operatorname{Fig}^{+}(K)$는 항등함수가 아니다. $g(E) = E$이면 $g$가 모서리 $E$를 고정한다고 하고, 면에 대해서도 그렇게 말한다.

1. $g$가 고정하는 꼭짓점, 모서리, 면의 개수를 모두 더하면 정확히 $2$임을 보여라.
2. $K$의 유형이 $\{3, 5\}$이면 $g$의 위수는 $2$, $3$, $5$ 가운데 하나임을 보이고, 위수마다 $g$가 무엇을 고정하는지 말하라.
3. $K = \operatorname{conv} X_T$이고 $g = (P, 0)$이면 $g$가 고정하는 것은 무엇인가? $P$는 [[tetrahedral-rotation-group|정사면체 회전군]]의 것이다.
:::

:::solution
"깃발 항목의 (…)"는 [[flags-of-a-regular-polyhedron|정다면체의 깃발]]의 번호이다. 깃발 항목의 (5)의 $G$를 잡고 $g = (A, 0)$, $A \in G$, $A \ne I$로 쓴다. $N = |G| = 2n_1$이다(깃발 항목의 (2)).

**1.** 꼭짓점 $v$, 모서리 $E$, 면 $F$에 각각 단위벡터 $\lVert v \rVert^{-1}v$, $\lVert m \rVert^{-1}m$($m$은 $E$의 중점), $\lVert c_F \rVert^{-1}c_F$를 대응시킨다. 깃발 항목의 (5)에 의해 이 대응의 상은 $G$의 회전극 전체이고, 꼭짓점과 모서리와 면에서 나온 세 궤도는 서로 겹치지 않는다. 또 이 대응은 단사이다. 꼭짓점에서는 깃발 항목의 (5)에 적혀 있다. 모서리는 $n_1$개이고 그 상은 위수가 $2$인 궤도이므로 원소가 $N/2 = n_1$개이다([[poles-of-a-rotation-group|유한 회전군의 회전극]]의 (2)). 원소가 $n_1$개인 집합에서 원소가 $n_1$개인 집합 위로의 전사이므로 단사이다. 면에서는 상이 바깥 단위법선이고, 바깥 단위법선은 면을 정한다([[faces-of-a-convex-polyhedron|볼록다면체의 꼭짓점, 모서리, 면]]의 (4)의 (ii)).

$A$는 $E$의 중점을 $g(E)$의 중점으로, $c_F$를 $c_{g(F)}$로 옮기고 노름을 바꾸지 않는다. 따라서 꼭짓점, 모서리, 면을 $g$로 옮긴 것에 대응하는 벡터는 원래 벡터에 $A$를 곱한 것이고, 대응이 단사이므로 $g$가 그것을 고정하는 것은 정확히 $A$가 대응하는 회전극을 고정할 때이다. 유한 회전군의 회전극의 (4)에 의해 $A$가 고정하는 단위벡터는 정확히 둘 $p$, $-p$이고 둘 다 회전극이다. 그러므로 $g$가 고정하는 꼭짓점, 모서리, 면은 모두 합하여 정확히 둘이다.

**2.** 1의 회전극 $p$의 위수는 꼭짓점에서 나온 것이면 $5$, 모서리이면 $2$, 면이면 $3$이고(깃발 항목의 (5)), $A$의 위수는 $1$이 아니면서 이것을 나눈다. $2$, $3$, $5$는 소수이므로 $A$의 위수는 회전극의 위수와 같다. $-p$의 위수도 $p$와 같다. 따라서 위수가 $5$이면 꼭짓점 둘, 위수가 $3$이면 면 둘, 위수가 $2$이면 모서리 둘을 고정한다.

**3.** $P(1, 1, 1) = (1, 1, 1)$이므로 $P$는 꼭짓점 $v_1$을 고정하고, 나머지 하나는 벡터 $-\tfrac{1}{\sqrt3}v_1$에 대응한다. [[five-regular-polyhedra|다섯 정다면체의 존재]]의 (4)에 의해 이것은 면의 바깥 단위법선이고, $\langle -v_1, v_j \rangle$는 $j \ne 1$일 때 $1$, $j = 1$일 때 $-3$이므로 그 면은 $v_2$, $v_3$, $v_4$를 꼭짓점으로 하는 면이다. 곧 $g$는 꼭짓점 $v_1$과 그 맞은편 면을 고정한다. 꼭짓점과 면의 위수가 둘 다 $3$이어서 2와 같은 결론을 얻을 수 없는 경우이다.
:::

:::exercise[면까지의 거리와 꼭짓점까지의 거리]
$K$가 중심이 $0$인 정다면체일 때 꼭짓점 $v$와 면 $F$에 대하여
$$
\rho(K) = \frac{\lVert c_F \rVert}{\lVert v \rVert}
$$
로 둔다. [[flags-of-a-regular-polyhedron|정다면체의 깃발]]의 (5)에 의해 이 값은 $v$와 $F$를 고르는 방법에 무관하다.

1. $v$가 면 $F$에 드는 꼭짓점이면 $\langle c_F, v \rangle = \lVert c_F \rVert^2$이고, $F$에 들지 않는 꼭짓점이면 $\langle c_F, v \rangle < \lVert c_F \rVert^2$임을 보여라.
2. $K^{\ast}$가 [[regular-polyhedra-examples|정다면체의 예]]의 쌍대 다면체일 때 $\rho(K^{\ast}) = \rho(K)$임을 보여라.
3. 다섯 유형에서 $\rho(K)$를 구하라.
:::

:::solution
**1.** $n = \lVert c_F \rVert^{-1}c_F$는 $F$의 바깥 단위법선이므로(정다면체의 깃발의 (5)) $F = \operatorname{Fc}_K(n)$이고, $\langle n, \cdot \rangle$은 $F$에서 일정한 값 $\beta$를 갖고 $F$ 밖의 $K$의 점에서는 $\beta$보다 작다. $c_F \in F$이므로([[faces-of-a-convex-polyhedron|볼록다면체의 꼭짓점, 모서리, 면]]의 (9)) $\beta = \langle n, c_F \rangle = \lVert c_F \rVert$이다. $\lVert c_F \rVert > 0$을 곱하면 결론을 얻는다.

**2.** $r = \lVert v \rVert$를 꼭짓점의 노름, $s = \lVert c_F \rVert$를 $K$의 $c_F$의 노름이라 하자. 정다면체의 예의 (3)에 의해 $K^{\ast}$는 중심이 $0$인 정다면체이고 $K^{\ast\ast} = tK$인 $t > 0$이 있다. $K^{\ast}$는 $c_F$들의 볼록 껍질이므로 꼭짓점은 $c_F$ 가운데 있고([[extreme-point|극점]]의 (5)의 (i)), $K^{\ast}$의 꼭짓점의 노름은 $s$이다.

$K^{\ast\ast}$의 꼭짓점 하나를 잡으면 같은 까닭으로 그것은 $K^{\ast}$의 어떤 면 $F^{\ast}$의 $c_{F^{\ast}}$이고, $K^{\ast\ast} = tK$이므로 $K$의 어떤 꼭짓점 $v$에 대한 $tv$이다. 따라서 $F^{\ast}$의 바깥 단위법선은 $r^{-1}v$이다. 1의 $\beta$에 대한 계산을 $K^{\ast}$와 $F^{\ast}$에 쓰면, $\lVert c_{F^{\ast}} \rVert$는 $\langle r^{-1}v, \cdot \rangle$의 $K^{\ast}$에서의 최댓값이다. $K^{\ast}$는 $c_F$들의 볼록 껍질이므로 이 최댓값은 $r^{-1}\langle v, c_F \rangle$들 가운데 가장 큰 것이고, 1에 의해 그것은 $v$를 품는 면 $F$에서의 값 $r^{-1}s^2$이다. 그러므로
$$
\rho(K^{\ast}) = \frac{r^{-1}s^2}{s} = \frac{s}{r} = \rho(K)
$$
이다.

**3.** 중심이 $0$이고 유형이 같은 두 정다면체는 직교행렬과 양수를 곱하는 것만큼만 다르고([[uniqueness-of-regular-polyhedra|정다면체의 유일성]]의 (1)), 그때 $\lVert c_F \rVert$와 $\lVert v \rVert$는 같은 비율로 바뀐다. 따라서 표준 점집합에서 계산하면 된다. 쌍대는 유형의 두 수를 맞바꾸므로 2에 의해 $\{3, 4\}$와 $\{4, 3\}$, $\{3, 5\}$와 $\{5, 3\}$에서 $\rho$는 각각 같고, 세 경우만 계산한다. 1에 의해 $\lVert c_F \rVert$는 바깥 단위법선 $n$과 $F$의 꼭짓점의 내적이고, 법선은 [[five-regular-polyhedra|다섯 정다면체의 존재]]의 (4)에 있다.

- $\{3, 3\}$: $n = -\tfrac{1}{\sqrt3}v_1$이고 꼭짓점은 $v_2$를 쓴다. $\lVert c_F \rVert = \tfrac{1}{\sqrt3}$, $\lVert v_2 \rVert = \sqrt3$이므로 $\rho = \tfrac13$이다.
- $\{4, 3\}$: $n = e_1$이고 꼭짓점은 $(1, 1, 1)$이다. $\lVert c_F \rVert = 1$이므로 $\rho = \tfrac{1}{\sqrt3}$이다.
- $\{3, 5\}$: $\delta = \gamma - 1$이라 하고 $n = \tfrac{1}{\sqrt3}(\gamma, \delta, 0)$을 쓴다. $\gamma\delta = 1$이므로 $(\gamma, \delta, 0)$과 $X_I$의 점의 내적은 $(0, \pm1, \pm\gamma)$에서 $\delta$ 이하, $(\pm1, \pm\gamma, 0)$에서 $\gamma + 1$ 이하, $(\pm\gamma, 0, \pm1)$에서 $\gamma^2 = \gamma + 1$ 이하이고, $(\gamma, 0, 1)$에서 가장 큰 값 $\gamma + 1$을 갖는다. 꼭짓점의 노름은 $\sqrt{\gamma + 2}$이므로
  $$
  \rho = \frac{\gamma + 1}{\sqrt3\,\sqrt{\gamma + 2}}
  $$
  이다. $\gamma = \tfrac{1 + \sqrt5}{2}$를 넣으면 $\rho^2 = \tfrac{5 + 2\sqrt5}{15}$이다. 실제로 $(\gamma + 1)^2 = 3\gamma + 2$이고
  $$
  \begin{aligned}
  &(5 + 2\sqrt5)(\gamma + 2) \\
  &\quad = (4\gamma + 3)(\gamma + 2) \\
  &\quad = 4\gamma^2 + 11\gamma + 6 \\
  &\quad = 5(3\gamma + 2)
  \end{aligned}
  $$
  이기 때문이다. 여기서 $2\sqrt5 = 4\gamma - 2$와 $\gamma^2 = \gamma + 1$을 썼다.
:::

:::exercise[정사면체가 아닌 사면체의 대칭변환군]
네 점 $(2, 0, 1)$, $(-2, 0, 1)$, $(0, 2, -1)$, $(0, -2, -1)$의 집합을 $X$라 하고 $H = \{A \in \operatorname{O}(3) : AX = X\}$라 하자.

1. $\operatorname{Fig}(X) = H^{\circ}$이고 $|H| = 8$임을 보여라.
2. $L = H \cap \operatorname{SO}(3)$과 $K = \{(\det A)A : A \in H\}$를 구하라.
3. $H$는 [[finite-subgroups-of-o3|O(3)의 유한 부분군]]의 (5)의 목록에서 어느 군과 켤레인가?
:::

:::solution
네 점을 차례로 $a$, $a'$, $b$, $b'$이라 하자.

**1.** $\operatorname{mean}(X) = 0$이므로 [[symmetry-group-of-a-figure|도형의 대칭변환군]]의 (4)에 의해 $\operatorname{Fig}(X)$의 원소는 모두 $(A, 0)$ 꼴이고 $\operatorname{Fig}(X) = H^{\circ}$이다. $a$, $a'$, $b$를 품는 평면은 $x_2 + x_3 = 1$이고 $b'$에서는 $x_2 + x_3 = -3$이므로 $X$는 어떤 평면에도 포함되지 않는다. 따라서 $H$의 원소는 네 점의 치환으로 정해진다(같은 항목의 (3)).

$a$와 $a'$ 사이, $b$와 $b'$ 사이의 거리는 $4$이고, 나머지 네 쌍 사이의 거리는 $\sqrt{4 + 4 + 4} = \sqrt{12}$이다. $A \in H$는 거리가 $4$인 쌍을 거리가 $4$인 쌍으로 옮긴다. $Aa$를 고르는 방법이 $4$가지이고, 그러면 $Aa'$이 정해지며, $Ab$를 고르는 방법은 남은 두 점의 $2$가지이고 그러면 $Ab'$이 정해진다. 따라서 $|H| \le 8$이다.

$g(x) = (-x_2, x_1, -x_3)$이라 하면 $g$는 $a \to b \to a' \to b' \to a$로 옮기므로 $g \in H$이고 위수가 $4$이다. $M = \operatorname{diag}(1, -1, 1)$은 $a$, $a'$을 고정하고 $b$와 $b'$을 맞바꾸므로 $M \in H$이다. $g$의 거듭제곱 가운데 $a$를 고정하는 것은 $I$뿐이므로 $M$은 $g$의 거듭제곱이 아니고, $I, g, g^2, g^3, M, gM, g^2M, g^3M$은 $H$의 서로 다른 여덟 원소이다. 따라서 $|H| = 8$이고 $H$는 이 여덟 원소로 이루어진다.

**2.** $\det g = -1$, $\det M = -1$이므로 행렬식이 $1$인 것은 $I$, $g^2$, $gM$, $g^3M$이다. 각각을 계산하면
$$
\begin{aligned}
g^2(x) &= (-x_1, -x_2, x_3), \\
gM(x) &= (x_2, x_1, -x_3), \\
g^3M(x) &= (-x_2, -x_1, -x_3)
\end{aligned}
$$
이다. 셋 다 제곱하면 $I$이고 차례로 $e_3$, $(1, 1, 0)$, $(1, -1, 0)$을 고정하므로
$$
\begin{aligned}
L = \{&I,\ \operatorname{Rot}(e_3, \pi), \\
&\operatorname{Rot}(\tfrac{1}{\sqrt2}(1, 1, 0), \pi), \\
&\operatorname{Rot}(\tfrac{1}{\sqrt2}(1, -1, 0), \pi)\}
\end{aligned}
$$
이다. 나머지 네 원소에 $-1$을 곱하면
$$
\begin{aligned}
-g(x) &= (x_2, -x_1, x_3), \\
-g^3(x) &= (-x_2, x_1, x_3), \\
-M(x) &= (-x_1, x_2, -x_3), \\
-g^2M(x) &= (x_1, -x_2, -x_3)
\end{aligned}
$$
이고, 이것들은 차례로 $\operatorname{Rot}(e_3, -\tfrac\pi2)$, $\operatorname{Rot}(e_3, \tfrac\pi2)$, $\operatorname{Rot}(e_2, \pi)$, $\operatorname{Rot}(e_1, \pi)$이다. $L$과 합하면 $e_3$ 둘레의 $\tfrac\pi2$의 배수 회전 넷과, $x_3 = 0$ 안에서 $e_1$과 이루는 각이 $0$, $\tfrac\pi4$, $\tfrac\pi2$, $\tfrac{3\pi}{4}$인 축 둘레의 반바퀴 회전 넷이다. ($(1, -1, 0)$과 $(-1, 1, 0)$은 같은 축을 준다.) 곧 $K = \mathrm{Ds}_4$이다.

**3.** $H$에는 행렬식이 $-1$인 원소가 있고 $-I$는 없으므로, O(3)의 유한 부분군의 (2)의 (다)에 해당하고 $H = \operatorname{Mx}(K, L)$이다. $R = \operatorname{Rot}(e_3, \tfrac\pi4)$라 하자. [[cyclic-and-dihedral-rotation-groups|공간의 순환 회전군과 이면체 회전군]]의 (6)에 의해 $RKR^{-1} = \mathrm{Ds}_4$이고, $R$은 $e_1$과 이루는 각이 $\tfrac\pi4$, $\tfrac{3\pi}{4}$인 축을 각이 $\tfrac\pi2$, $\pi$인 축으로 옮긴다. 따라서
$$
\begin{aligned}
RLR^{-1} = \{&I,\ \operatorname{Rot}(e_3, \pi), \\
&\operatorname{Rot}(e_2, \pi),\ \operatorname{Rot}(e_1, \pi)\}
\end{aligned}
$$
이고 이것은 $\mathrm{Ds}_2$이다. $-I$는 모든 행렬과 교환되므로 $RHR^{-1} = \operatorname{Mx}(\mathrm{Ds}_4, \mathrm{Ds}_2)$이다. 정사면체의 경우 $\operatorname{Mx}(\mathrm{Os}, \mathrm{Ts})$의 $24$개보다 적은 $8$개이다.
:::

:::exercise[원소가 홀수 개이거나 열 개인 부분군]
$H$는 $\operatorname{O}(3)$의 유한한 부분군이다.

1. $|H|$가 홀수이면 $H$는 $n = |H|$인 $\mathrm{Cs}_n$과 $\operatorname{O}(3)$에서 켤레임을 보여라.
2. $|H| = 10$이면 $H$는 다음 다섯 군 가운데 정확히 하나와 $\operatorname{O}(3)$에서 켤레임을 보여라.
   $$
   \begin{aligned}
   &\mathrm{Cs}_{10},\quad \mathrm{Ds}_5,\quad \mathrm{Cs}_5^{\pm}, \\
   &\operatorname{Mx}(\mathrm{Cs}_{10}, \mathrm{Cs}_5),\quad \operatorname{Mx}(\mathrm{Ds}_5, \mathrm{Cs}_5)
   \end{aligned}
   $$
3. 다섯 군 가운데 서로 동형인 것을 모두 찾아라. 동형인 군들은 원점을 지나는 평면에 대한 반사를 몇 개 갖는지와 $-I$를 갖는지로 구별됨을 확인하라.
:::

:::solution
"분류 항목의 (…)"는 [[finite-subgroups-of-o3|O(3)의 유한 부분군]]의 번호이다.

**1.** $A \in H$의 위수를 $k$라 하면 $(\det A)^k = \det I = 1$이다. $k$는 $|H|$를 나누므로([[order-divides-group-order|위수는 군의 위수를 나눈다]]의 (1)) 홀수이고, $\det A$는 $1$이거나 $-1$이므로 $\det A = 1$이다. 따라서 $H \subseteq \operatorname{SO}(3)$이고, [[classification-of-finite-rotation-groups|유한 회전군의 분류]]의 (1)에 의해 $H$는 표준 회전군과 켤레이다. 표준 회전군 가운데 원소가 홀수 개인 것은 $n$이 홀수인 $\mathrm{Cs}_n$뿐이다. $\mathrm{Ds}_n$은 $2n$개이고 나머지는 $12$, $24$, $60$개이기 때문이다.

**2.** 분류 항목의 (5)에 의해 $H$는 목록의 군 가운데 정확히 하나와 켤레이므로, 목록에서 원소가 $10$개인 것을 찾으면 된다.

- (가) $|\mathrm{Cs}_n| = n$, $|\mathrm{Ds}_n| = 2n$이므로 $\mathrm{Cs}_{10}$과 $\mathrm{Ds}_5$이다.
- (나) $-I \notin \operatorname{SO}(3)$이므로 $K$와 $-K$는 겹치지 않고 $|K^{\pm}| = 2|K|$이다. $|K| = 5$인 표준 회전군은 $\mathrm{Cs}_5$뿐이므로 $\mathrm{Cs}_5^{\pm}$이다.
- (다) $|\operatorname{Mx}(K, L)| = |K|$이므로 $|K| = 10$이다. $\operatorname{Mx}(\mathrm{Cs}_{2n}, \mathrm{Cs}_n)$에서 $n = 5$, $\operatorname{Mx}(\mathrm{Ds}_n, \mathrm{Cs}_n)$에서 $n = 5$이다. $\operatorname{Mx}(\mathrm{Ds}_{2n}, \mathrm{Ds}_n)$의 원소는 $4n$개이고 $10$은 $4$의 배수가 아니므로 해당하는 것이 없으며, $\operatorname{Mx}(\mathrm{Os}, \mathrm{Ts})$의 원소는 $24$개이다.

**3.** 분류 항목의 (1)에 의해 $\operatorname{Mx}(\mathrm{Cs}_{10}, \mathrm{Cs}_5) \cong \mathrm{Cs}_{10}$이고 $\operatorname{Mx}(\mathrm{Ds}_5, \mathrm{Cs}_5) \cong \mathrm{Ds}_5$이다. $\mathrm{Cs}_5^{\pm}$에서는 $r = \operatorname{Rot}(e_3, \tfrac{2\pi}{5})$로 두고 $-r$을 본다. $(-r)^2 = r^2 \ne I$이고 $(-r)^5 = -r^5 = -I \ne I$이며 $(-r)^{10} = I$이다. $-r$의 위수는 $10$을 나누고 $1$, $2$, $5$가 아니므로 $10$이다. 따라서 $\mathrm{Cs}_5^{\pm}$은 원소가 $10$개인 순환군이고 $\mathrm{Cs}_{10}$과 동형이다. $\mathrm{Ds}_5$는 순환군이 아니므로([[cyclic-and-dihedral-rotation-groups|공간의 순환 회전군과 이면체 회전군]]의 (2)) $\mathrm{Cs}_{10}$과 동형이 아니다. 곧 $\mathrm{Cs}_{10}$, $\mathrm{Cs}_5^{\pm}$, $\operatorname{Mx}(\mathrm{Cs}_{10}, \mathrm{Cs}_5)$가 서로 동형이고, $\mathrm{Ds}_5$와 $\operatorname{Mx}(\mathrm{Ds}_5, \mathrm{Cs}_5)$가 서로 동형이다.

$M$이 원점을 지나고 단위벡터 $u$에 수직인 평면에 대한 반사이면 $-M$은 $u$를 고정하고 $u$에 수직인 벡터에 $-1$을 곱하므로 $-M = \operatorname{Rot}(u, \pi)$이다. 거꾸로 $-\operatorname{Rot}(u, \pi)$는 그런 반사이다. 그러므로 반사의 개수는 $-A$가 위수 $2$인 회전이 되는 $A \in H$의 개수이다.

| 군 | 반사 | $-I$ |
|---|---|---|
| $\mathrm{Cs}_{10}$ | $0$개 | 없다 |
| $\mathrm{Cs}_5^{\pm}$ | $0$개 | 있다 |
| $\operatorname{Mx}(\mathrm{Cs}_{10}, \mathrm{Cs}_5)$ | $1$개 | 없다 |
| $\mathrm{Ds}_5$ | $0$개 | 없다 |
| $\operatorname{Mx}(\mathrm{Ds}_5, \mathrm{Cs}_5)$ | $5$개 | 없다 |

$\mathrm{Cs}_{10}$과 $\mathrm{Ds}_5$의 원소는 행렬식이 $1$이므로 반사도 $-I$도 없다. $\mathrm{Cs}_5$에는 위수가 $2$인 원소가 없으므로 $\mathrm{Cs}_5^{\pm}$에는 반사가 없다. $\mathrm{Cs}_{10} - \mathrm{Cs}_5$에서 위수가 $2$인 것은 $\operatorname{Rot}(e_3, \pi)$ 하나이고, $\mathrm{Ds}_5 - \mathrm{Cs}_5$의 다섯 원소는 모두 위수가 $2$이다. 섞인 군에 $-I$가 없는 것은 분류 항목의 (1)에 있다. 동형인 군들끼리 표의 줄이 서로 다르므로, 추상군으로는 같아도 $\operatorname{O}(3)$ 안에 놓인 모양으로는 구별된다.
:::

---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[한 줄 퀴버의 방향을 동형까지 세기]
$n \ge 2$이고, 꼭짓점이 $1, \dots, n$인 한 줄 퀴버를 생각하자. 화살표 $a_1, \dots, a_{n-1}$마다 방향이 둘이므로 모두 $2^{n-1}$개 있다.

1. 이런 두 퀴버 $Q$, $Q'$ 사이의 동형사상 $(\pi_0, \pi_1)$에서 $\pi_0$은 항등함수이거나 모든 $k$를 $n + 1 - k$로 보내는 함수임을 보여라.
2. $n = 4$일 때, 동형인 것을 하나로 보면 모두 몇 개인가?
3. $n = 5$일 때는 몇 개인가?
:::

:::solution
**1.** [[quiver|퀴버]]의 (5)의 (iii)에 의해 $\pi_0$은 바탕 그래프의 동형사상이다. 두 바탕 그래프의 변은 모두 $\{k, k + 1\}$($1 \le k \le n - 1$)이다. 따라서 $k$와 $l$의 차가 $1$인 것은 정확히 $\pi_0(k)$와 $\pi_0(l)$의 차가 $1$일 때이다. $n = 2$이면 $\{1, 2\}$에서 자기 자신으로의 전단사는 진술의 둘뿐이다. $n \ge 3$이라 하자. 이웃이 하나뿐인 꼭짓점은 $1$과 $n$이므로 $\pi_0(1)$은 $1$이거나 $n$이다. $\pi_0(1) = 1$이면 $\pi_0(2) = 2$이고, $\pi_0(k - 1) = k - 1$, $\pi_0(k) = k$이면 $\pi_0(k + 1)$은 $k$의 이웃이면서 $k - 1$이 아니므로 $k + 1$이다. 그래서 $\pi_0$은 항등함수이다. $\pi_0(1) = n$이면 같은 방법으로 $\pi_0(k) = n + 1 - k$이다.

**2.** $a_k : k \to k + 1$이면 $u_k = 1$, $a_k : k + 1 \to k$이면 $u_k = -1$로 두어 방향을 열 $(u_1, u_2, u_3)$으로 적는다. $k$를 $5 - k$로 보내면 $k$와 $k + 1$ 사이의 화살표는 $5 - k$와 $4 - k$ 사이로 가고, 번호가 커지는 방향은 작아지는 방향이 된다. 그러므로 퀴버의 (5)의 (ii)에 의해, $u$가 정하는 퀴버와 $u'$이 정하는 퀴버가 동형인 것은 정확히 $u' = u$이거나
$$
u' = (-u_3, -u_2, -u_1)
$$
일 때이다. 둘째 자리의 부호가 바뀌므로 $u$와 $(-u_3, -u_2, -u_1)$은 늘 다르다. 따라서 $8$개가 둘씩 짝지어지고 답은 $4$개이다. 짝마다 하나씩 고르면 $(1, 1, 1)$, $(1, 1, -1)$, $(1, -1, 1)$, $(-1, 1, 1)$이다.

**3.** 같은 까닭으로 $u$가 정하는 퀴버는 $(-u_4, -u_3, -u_2, -u_1)$이 정하는 퀴버와 동형이고, 그 밖에 $u$ 자신이 정하는 것과만 동형이다. $u$가 이 열과 같은 것은 정확히 $u_4 = -u_1$, $u_3 = -u_2$일 때이므로 그런 $u$는 $u_1$, $u_2$를 고르는 $4$개이다. 나머지 $12$개는 둘씩 짝지어진다. 답은 $4 + 6 = 10$개이다.
:::

:::exercise[경로의 개수를 행렬의 곱으로 세기]
$Q$가 꼭짓점이 $1, \dots, n$인 퀴버라 하자. $i$에서 $j$로 가는 화살표의 개수를 $(j, i)$ 성분으로 갖는 $M_{n \times n}(\mathbb{Q})$의 행렬을 $A$라 하자.

1. $k \ge 0$이면 $i$에서 $j$로 가는 길이 $k$인 경로의 개수는 $A^k$의 $(j, i)$ 성분임을 보여라. $A^0 = I_n$이다.
2. $Q$가 비순환 퀴버인 것은 정확히 $A^n = O$일 때임을 보여라.
3. 꼭짓점이 $1, 2, 3, 4$이고, 화살표가 $1 \to 2$로 둘, $1 \to 3$으로 하나, $2 \to 3$으로 하나, $3 \to 4$로 둘인 퀴버에서 $1$에서 $4$로 가는 경로는 모두 몇 개인가?
:::

:::solution
**1.** $k$에 대한 귀납법을 쓴다. $k = 0$이면 길이 $0$인 경로는 $\varepsilon_i$들이므로 성립한다. $k \ge 1$이라 하자. [[path-in-a-quiver|퀴버의 경로와 방향 있는 순환]]의 (1)의 (ii)에 의해 $i$에서 $j$로 가는 길이 $k$인 경로는 길이 $k - 1$인 경로 $p$와 $\mathsf{s}(a) = \mathsf{t}(p)$, $\mathsf{t}(a) = j$인 화살표 $a$로 $ap$라고 꼭 한 가지로 쓰인다. $p$의 끝점 $l$에 따라 나누어 세면 그 개수는
$$
\sum_{l=1}^{n} A_{j,l}\,(A^{k-1})_{l,i} = (A^k)_{j,i}
$$
이다.

**2.** $Q$가 비순환 퀴버이면 퀴버의 경로와 방향 있는 순환의 (3)에 의해 모든 경로의 길이는 $n - 1$ 이하이다. 길이 $n$인 경로가 없으므로 (1)에 의해 $A^n = O$이다. 거꾸로 $A^n = O$이면 길이 $n$인 경로가 없다. 길이가 $n$보다 큰 경로가 있으면 처음 $n$개의 화살표로 길이 $n$인 경로가 생기므로 그런 경로도 없다. 따라서 모든 경로의 길이는 $n - 1$ 이하이고, 다시 (3)에 의해 $Q$는 비순환 퀴버이다.

**3.** $A$에서 $0$이 아닌 성분은 $A_{2,1} = 2$, $A_{3,1} = 1$, $A_{3,2} = 1$, $A_{4,3} = 2$이다. $1$에서 $4$로 가는 화살표는 없으므로 $A_{4,1} = 0$이고
$$
\begin{aligned}
(A^2)_{4,1} &= A_{4,3}A_{3,1} = 2, \\
(A^3)_{4,1} &= A_{4,3}A_{3,2}A_{2,1} = 4
\end{aligned}
$$
이다. 모든 화살표가 번호가 커지는 쪽으로 가므로 $Q$는 비순환 퀴버이고, 길이가 $4$ 이상인 경로는 없다. 답은 $0 + 2 + 4 = 6$개이다.
:::

:::exercise[벡터 하나에서 자라나는 부분표현]
$V$가 퀴버 $Q$의 체 $F$ 위의 유한차원 표현이고 $i \in Q_0$, $x \in V_i$라 하자. $j \in Q_0$마다 $V_px$($p \in \operatorname{Path}_Q(i, j)$) 전체가 생성하는 $V_j$의 부분공간을 $U_j$라 하자. 곧 $U_j$는 이 벡터들 가운데 유한 개의 일차결합 전체의 집합이다.

1. $U = (U_j)$는 $V$의 부분표현이고, $x \in U'_i$인 $V$의 모든 부분표현 $U'$에 포함됨을 보여라.
2. $Q$가 비순환 퀴버이고 $U = V$이면 모든 $j$에서 $\dim_F V_j \le |\operatorname{Path}_Q(i, j)|$이고 $\dim_F V_i \le 1$임을 보여라.
3. $Q$가 $1 \to 2 \to 3$이라 하자. 차원벡터가 $(1, 2, 1)$인 표현은 어떤 $i$와 $x \in V_i$에서도 $U = V$가 되지 않음을 보여라.
:::

:::solution
**1.** $a : j \to l$이 화살표이고 $p \in \operatorname{Path}_Q(i, j)$이면 $ap \in \operatorname{Path}_Q(i, l)$이고, [[path-in-a-quiver|퀴버의 경로와 방향 있는 순환]]의 (2)의 (i)에 의해 $V_a(V_px) = V_{ap}x \in U_l$이다. $V_a$는 선형이므로 $V_a(U_j) \subseteq U_l$이다. 따라서 $U$는 부분표현이다. $V_{\varepsilon_i}$는 항등함수이므로 $x \in U_i$이다. $U'$이 $x \in U'_i$인 부분표현이면 퀴버의 경로와 방향 있는 순환의 (2)의 (ii)에 의해 모든 $p \in \operatorname{Path}_Q(i, j)$에서 $V_px \in U'_j$이다. $U'_j$는 부분공간이므로 $U_j \subseteq U'_j$이다.

**2.** $Q$가 비순환 퀴버이면 $\operatorname{Path}_Q(i, j)$는 유한집합이고(퀴버의 경로와 방향 있는 순환의 (3)), $V_j = U_j$는 $|\operatorname{Path}_Q(i, j)|$개의 벡터로 생성된다. 따라서 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (1)에 의해 $\dim_F V_j \le |\operatorname{Path}_Q(i, j)|$이다. 퀴버의 경로와 방향 있는 순환의 (4)에 의해 $\operatorname{Path}_Q(i, i) = \{\varepsilon_i\}$이므로 $\dim_F V_i \le 1$이다.

**3.** 이 퀴버에서는 모든 $i$, $j$에서 $|\operatorname{Path}_Q(i, j)| \le 1$이다. $U = V$이면 (2)에 의해 $\dim_F V_2 \le 1$이어야 하는데 $\dim_F V_2 = 2$이다.
:::

:::exercise[꼭짓점마다 1차원인 세모 퀴버의 표현]
꼭짓점이 $1, 2, 3$이고 화살표가 $a : 1 \to 2$, $b : 2 \to 3$, $c : 1 \to 3$인 퀴버 $Q$를 생각하자. $\alpha, \beta, \gamma \in F$에 대하여 모든 꼭짓점에서 $F$이고 $a$, $b$, $c$에서 각각 $\alpha$배, $\beta$배, $\gamma$배인 표현을 $V(\alpha, \beta, \gamma)$로 쓰자.

1. $\alpha, \beta, \gamma, \alpha', \beta', \gamma'$이 모두 $0$이 아니라 하자. $V(\alpha, \beta, \gamma) \cong V(\alpha', \beta', \gamma')$인 것은 정확히 $\gamma\alpha^{-1}\beta^{-1} = \gamma'\alpha'^{-1}\beta'^{-1}$일 때임을 보여라.
2. $F$의 원소가 $q$개라 하자. 차원벡터가 $(1, 1, 1)$인 $Q$의 표현은 동형인 것을 하나로 볼 때 모두 몇 개인가?
:::

:::solution
[[representation-of-a-quiver|퀴버의 표현과 사상]]의 (5)의 (ii)에 의해, $V(\alpha, \beta, \gamma) \cong V(\alpha', \beta', \gamma')$인 것은 정확히 $0$이 아닌 $g_1, g_2, g_3 \in F$가 있어서
$$
\begin{aligned}
\alpha' g_1 &= g_2\,\alpha, \\
\beta' g_2 &= g_3\,\beta, \\
\gamma' g_1 &= g_3\,\gamma
\end{aligned}
$$
일 때이다. ($\ast$)

**1.** ($\ast$)이 성립하면 $\alpha' = g_2g_1^{-1}\alpha$, $\beta' = g_3g_2^{-1}\beta$, $\gamma' = g_3g_1^{-1}\gamma$이므로
$$
\gamma'\alpha'^{-1}\beta'^{-1} = \gamma\alpha^{-1}\beta^{-1}
$$
이다. 거꾸로 이 등식이 성립한다고 하자. $g_1 = 1$, $g_2 = \alpha'\alpha^{-1}$, $g_3 = \beta'\beta^{-1}g_2$로 두면 ($\ast$)의 처음 두 식이 성립하고
$$
\begin{aligned}
g_3\gamma &= \beta'\beta^{-1}\alpha'\alpha^{-1}\gamma \\
&= \beta'\alpha' \cdot \gamma'\alpha'^{-1}\beta'^{-1} = \gamma'
\end{aligned}
$$
이므로 셋째 식도 성립한다.

**2.** 퀴버의 표현과 사상의 (5)의 (i)에 의해 차원벡터가 $(1, 1, 1)$인 표현은 모두 어떤 $V(\alpha, \beta, \gamma)$와 동형이다. ($\ast$)에서 $\alpha$, $\beta$, $\gamma$ 가운데 어느 것이 $0$인지는 동형인 표현에서 같다.

셋이 모두 $0$이 아닌 경우, (1)에 의해 동형류는 $\gamma\alpha^{-1}\beta^{-1}$의 값과 짝지어진다. $V(1, 1, \lambda)$에서 이 값이 $\lambda$이므로 $0$이 아닌 모든 값이 나온다. 따라서 $q - 1$개이다.

적어도 하나가 $0$인 경우, $0$인 자리가 같으면 서로 동형임을 보이자. $0$이 아닌 것을 모두 $1$로 바꿀 수 있으면 된다. $\alpha', \beta', \gamma'$을 $\alpha$, $\beta$, $\gamma$에서 $0$이 아닌 것을 $1$로 바꾼 것이라 하고 ($\ast$)을 만족하는 $g$를 찾는다. $0$인 자리의 식은 저절로 성립하므로, $0$이 아닌 자리의 식 $g_1 = g_2\alpha$, $g_2 = g_3\beta$, $g_1 = g_3\gamma$만 맞추면 된다.

- $\gamma = 0$이면 $g_3 = 1$로 두고, $\beta \ne 0$이면 $g_2 = \beta$, $\beta = 0$이면 $g_2 = 1$로 둔다. 그리고 $\alpha \ne 0$이면 $g_1 = g_2\alpha$, $\alpha = 0$이면 $g_1 = 1$로 둔다.
- $\alpha = 0$이면 $g_3 = 1$로 두고, $\beta \ne 0$이면 $g_2 = \beta$, $\gamma \ne 0$이면 $g_1 = \gamma$로, 나머지는 $1$로 둔다.
- $\beta = 0$이면 $g_1 = 1$로 두고, $\alpha \ne 0$이면 $g_2 = \alpha^{-1}$, $\gamma \ne 0$이면 $g_3 = \gamma^{-1}$로, 나머지는 $1$로 둔다.

적어도 하나가 $0$이 되도록 $0$인 자리를 고르는 방법은 $2^3 - 1 = 7$가지이므로 이 경우의 동형류는 $7$개이다. 답은 $(q - 1) + 7 = q + 6$개이다.
:::

:::exercise[선형사상 둘 사이의 사상의 공간]
$Q$가 $a : 1 \to 2$ 하나로 된 퀴버라 하자. $V$, $W$가 $Q$의 유한차원 표현이고 $\underline{\dim}\,V = (x_1, x_2)$, $\underline{\dim}\,W = (y_1, y_2)$, $r = \operatorname{rank} V_a$, $s = \operatorname{rank} W_a$라 하자.

1. 다음을 보여라.
   $$
   \begin{aligned}
   &\dim_F \operatorname{Hom}_Q(V, W) \\
   &\quad = x_1y_1 + (x_2 - r)\,y_2 \\
   &\qquad - (x_1 - r)\,s
   \end{aligned}
   $$
2. $\dim_F \operatorname{Hom}_Q(V, W)$와 $\dim_F \operatorname{Hom}_Q(W, V)$가 다른 예를 하나 들어라.
3. $\operatorname{Hom}_Q(V, W) = \{0\}$이면 $V_a$는 전사이거나 $y_2 = 0$임을 보여라.
:::

:::solution
**1.** 사상은 $W_a \circ g_1 = g_2 \circ V_a$인 선형사상의 쌍 $(g_1, g_2)$이다. 이 식이 성립하면 $x \in \operatorname{Ker} V_a$에서 $W_a(g_1x) = 0$이므로 $g_1(\operatorname{Ker} V_a) \subseteq \operatorname{Ker} W_a$이다. 이 조건을 만족하는 $g_1$ 전체의 공간을 $H$라 하자.

$g_1 \in H$이면 $g_2$를 $\operatorname{Ran} V_a$ 위에서는 $g_2(V_ax) = W_a(g_1x)$로 정해야 한다. $V_ax = V_ax'$이면 $x - x' \in \operatorname{Ker} V_a$이고 $W_a(g_1(x - x')) = 0$이므로 이 값은 잘 정해지고, 이렇게 정한 것은 선형이다. $\operatorname{Ran} V_a$의 기저를 $V_2$의 기저로 늘리면([[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (2)) 더한 기저벡터 $x_2 - r$개에서의 $g_2$의 값은 $W_2$에서 마음대로 고를 수 있다. 그래서 $(g_1, g_2)$를 $g_1$로 보내는 선형사상 $\operatorname{Hom}_Q(V, W) \to H$는 전사이고, 그 핵은 $\operatorname{Ran} V_a$에서 $0$인 $g_2$ 전체이므로 차원이 $(x_2 - r)y_2$이다. [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (2)의 (i)에 의해
$$
\begin{aligned}
&\dim_F \operatorname{Hom}_Q(V, W) \\
&\quad = \dim_F H + (x_2 - r)\,y_2
\end{aligned}
$$
이다.

체 위의 차원 정리에 의해 $\dim_F \operatorname{Ker} V_a = x_1 - r$, $\dim_F \operatorname{Ker} W_a = y_1 - s$이다. $\operatorname{Ker} V_a$의 기저를 $V_1$의 기저로 늘리면, $g_1 \in H$는 처음 $x_1 - r$개에서의 값을 $\operatorname{Ker} W_a$에서, 나머지 $r$개에서의 값을 $W_1$에서 마음대로 골라 정한 것이다. 따라서
$$
\begin{aligned}
\dim_F H &= (x_1 - r)(y_1 - s) + r\,y_1 \\
&= x_1y_1 - (x_1 - r)\,s
\end{aligned}
$$
이고, 두 식을 합치면 된다.

**2.** $V_1 = V_2 = F$이고 $V_a$가 항등함수인 $V$와 $W = \mathsf{S}_2$를 잡자. $x_1 = x_2 = r = 1$이고 $y_1 = 0$, $y_2 = 1$, $s = 0$이다. (1)에 의해 $\dim_F \operatorname{Hom}_Q(V, W) = 0 + 0 - 0 = 0$이고 $\dim_F \operatorname{Hom}_Q(W, V) = 0 + (1 - 0) \cdot 1 - 0 = 1$이다.

**3.** $(x_2 - r)y_2 \le \dim_F \operatorname{Hom}_Q(V, W)$이다. (1)의 풀이에서 이 수가 부분공간의 차원이기 때문이다. 따라서 $(x_2 - r)y_2 = 0$이고, $x_2 = r$이거나 $y_2 = 0$이다. $x_2 = r$이면 체 위의 차원 정리의 (4)의 (iii)에 의해 $V_a$는 전사이다.
:::

:::exercise[계수까지 같은 두 표현]
꼭짓점이 $1, 2, 3$이고 화살표가 $a : 1 \to 3$, $b : 2 \to 3$인 퀴버 $Q$의 두 표현 $V$, $W$를 다음과 같이 정한다. 둘 다 $1$과 $2$에서는 $F$, $3$에서는 $F^2$이고, 모든 $t \in F$에서
$$
\begin{aligned}
V_a(t) &= (t, 0), & V_b(t) &= (0, t), \\
W_a(t) &= (t, 0), & W_b(t) &= (t, 0)
\end{aligned}
$$
이다.

1. $V$와 $W$는 차원벡터가 같고 모든 경로에서 선형사상의 계수도 같음을 확인하라.
2. $\dim_F \operatorname{End}_Q(V)$와 $\dim_F \operatorname{End}_Q(W)$를 구하고 $V$와 $W$가 동형이 아님을 보여라.
3. $V$와 $W$를 구별하는 수를 선형사상 하나의 계수로 적어라. 그 수가 동형인 표현에서 같다는 것도 보여라.
:::

:::solution
**1.** 차원벡터는 둘 다 $(1, 1, 2)$이다. 경로는 $\varepsilon_1$, $\varepsilon_2$, $\varepsilon_3$, $a$, $b$이고, 선형사상의 계수는 두 표현 모두에서 차례로 $1$, $1$, $2$, $1$, $1$이다.

**2.** $\operatorname{End}_Q(V)$의 원소는 $\alpha, \beta \in F$와 $g \in L(F^2, F^2)$로 된 묶음으로서 $g(1, 0) = (\alpha, 0)$, $g(0, 1) = (0, \beta)$인 것이다. $\alpha$, $\beta$를 고르면 $g$가 정해지므로 차원은 $2$이다. $\operatorname{End}_Q(W)$에서는 $a$와 $b$의 조건이 $g(1, 0) = (\alpha, 0)$과 $g(1, 0) = (\beta, 0)$이다. 따라서 $\alpha = \beta$이고 $g(0, 1)$은 $F^2$에서 마음대로 고른다. 차원은 $1 + 2 = 3$이다.

$f : V \to W$가 동형사상이면 $h$를 $f \circ h \circ f^{-1}$로 보내는 함수는 $\operatorname{End}_Q(V)$에서 $\operatorname{End}_Q(W)$로의 선형인 전단사이다. 두 차원이 다르므로 $V$와 $W$는 동형이 아니다.

**3.** 이 퀴버의 유한차원 표현 $X$에 대하여 $(u, v)$를 $X_au + X_bv$로 보내는 선형사상 $c_X : X_1 \oplus X_2 \to X_3$의 계수를 잡는다. $c_V$의 상은 $F^2$이므로 계수가 $2$이고, $c_W$의 상은 $\{(t, 0) : t \in F\}$이므로 계수가 $1$이다.

$f : X \to Y$가 동형사상이면 $c_Y(f_1u, f_2v) = Y_af_1u + Y_bf_2v = f_3(X_au + X_bv) = f_3(c_X(u, v))$이다. $f_1$, $f_2$가 전사이므로 $\operatorname{Ran} c_Y = f_3(\operatorname{Ran} c_X)$이고, $f_3$이 단사이므로 두 상의 차원이 같다.
:::

:::exercise[가운데가 직합과 동형인 짧은 완전열]
$0 \to V' \xrightarrow{f} V \xrightarrow{g} V'' \to 0$이 퀴버 $Q$의 표현의 짧은 완전열이고 $V \cong V' \oplus V''$이라 하자.

1. $V$가 유한차원 표현이면 이 완전열은 갈라짐을 보여라. ($h \in \operatorname{Hom}_Q(V'', V)$를 $g \circ h$로 보내는 선형사상을 살펴보라.)
2. $Q$가 $a : 1 \to 2$ 하나로 된 퀴버라 하자. 유한 개를 뺀 항이 모두 $0$인 $F$의 원소의 열 $u = (u_1, u_2, \dots)$ 전체의 벡터공간을 $E$라 하고, $X_1 = X_2 = E \oplus E$, $X_a(u, v) = (u, 0)$인 표현 $X$를 생각하자. $X$의 부분표현 $U$를 $U_1 = \{(u, v) : u_1 = 0\}$, $U_2 = X_2$로 정한다. $X \cong U \oplus \mathsf{S}_1$이고 $X/U \cong \mathsf{S}_1$이지만 완전열 $0 \to U \to X \to X/U \to 0$은 갈라지지 않음을 보여라.
:::

:::solution
**1.** $V'$과 $V''$도 유한차원이므로 아래의 공간은 모두 유한차원이다([[representation-of-a-quiver|퀴버의 표현과 사상]]의 (3)의 (ii)). $h$를 $g \circ h$로 보내는 선형사상
$$
g_* : \operatorname{Hom}_Q(V'', V) \to \operatorname{End}_Q(V'')
$$
의 핵은 $\operatorname{Ran} h \subseteq \operatorname{Ker} g = \operatorname{Ran} f$인 $h$ 전체이다. $f$는 단사이므로 $V'$에서 $\operatorname{Ran} f$로의 동형사상을 주고, 이런 $h$는 $k \in \operatorname{Hom}_Q(V'', V')$으로 $h = f \circ k$라고 꼭 한 가지로 쓰인다. 따라서 $\dim_F \operatorname{Ker} g_* = \dim_F \operatorname{Hom}_Q(V'', V')$이다.

한편 $V \cong V' \oplus V''$이므로 [[direct-sum-of-quiver-representations|퀴버의 표현의 직합]]의 (4)에 의해
$$
\begin{aligned}
&\dim_F \operatorname{Hom}_Q(V'', V) \\
&\quad = \dim_F \operatorname{Hom}_Q(V'', V') \\
&\qquad + \dim_F \operatorname{End}_Q(V'')
\end{aligned}
$$
이다. [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (2)의 (i)에 의해 $\operatorname{rank} g_* = \dim_F \operatorname{End}_Q(V'')$이고 $g_*$는 전사이다. 따라서 $g \circ s = 1_{V''}$인 $s : V'' \to V$가 있고, 퀴버의 표현의 직합의 (6)의 (iii)에 의해 완전열은 갈라진다.

**2.** $1$로 들어오는 화살표가 없고 $\dim_F X_1/U_1 = 1$이므로 [[subrepresentation-and-quotient-representation|퀴버의 부분표현과 몫표현]]의 (6)의 (ii)에 의해 $U$는 부분표현이고 $X/U \cong \mathsf{S}_1$이다.

**$X \cong U$.** $u \in E$에 대하여 $(0, u_1, u_2, \dots)$를 $\tau u$로 쓰자. $g_1(u, v) = (\tau u, v)$는 $X_1$에서 $U_1$로의 동형사상이다. $(u, w) \in X_2$에 대하여
$$
\begin{aligned}
g_2(u, w) = \bigl(&(w_1, u_1, u_2, \dots), \\
&(w_2, w_3, \dots)\bigr)
\end{aligned}
$$
로 두면 $g_2$는 $X_2$에서 $U_2$로의 동형사상이다. $g_2(X_a(u, v)) = g_2(u, 0) = (\tau u, 0) = X_a(g_1(u, v))$이므로 $(g_1, g_2)$는 동형사상 $X \to U$이다.

**$X \cong X \oplus \mathsf{S}_1$.** $\mathsf{S}_1$은 $1$에서 $F$, $2$에서 $\{0\}$이다. $1$에서 $((u, v), c)$를 $(u, (c, v_1, v_2, \dots))$로, $2$에서 $((u, w), 0)$을 $(u, w)$로 보내는 묶음은 $X \oplus \mathsf{S}_1$에서 $X$로의 동형사상이다. $a$에서는 양쪽 모두 $((u, v), c)$를 $(u, 0)$으로 보낸다. 앞의 것과 합치면 $X \cong X \oplus \mathsf{S}_1 \cong U \oplus \mathsf{S}_1$이다.

**갈라지지 않는다.** $\pi_U \circ s = 1_{X/U}$인 사상 $s : X/U \to X$가 있다고 하자. $z$를 $(X/U)_1$의 $0$이 아닌 원소라 하면 $(X/U)_2 = \{0\}$이므로 $X_a(s_1(z)) = s_2(0) = 0$이다. $s_1(z) = (u, v)$라 하면 $u = 0$이고, 따라서 $s_1(z) \in U_1$이다. 그러면 $z = \pi_U(s_1(z)) = 0$이 되어 모순이다. (1)의 유한차원이라는 조건은 뺄 수 없다.
:::

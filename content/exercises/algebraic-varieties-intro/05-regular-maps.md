---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[이차곡면에서 정한 두 유리사상의 정의역]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $Q = \mathbf{Z}_{\mathbb{P}}(X_1X_4 - X_2X_3) \subseteq \mathbb{P}^3(k)$라 하자. $Q$는 기약이다([[regular-map-examples|정칙사상의 예]]의 (3)). 유리사상 $\Phi = [X_1 : X_2]$와 $\Psi = [X_1 : X_4]$를 $Q$에서 $\mathbb{P}^1(k)$로 가는 것으로 보자.

1. $\operatorname{Dom} \Phi = Q$임을 보여라.
2. $\operatorname{Dom} \Psi$를 구하여라.
:::

:::solution
**1.** $\sigma : \mathbb{P}^1(k) \times \mathbb{P}^1(k) \to Q$가 [[segre-embedding-and-products|세그레 매장과 곱]]의 (7)의 동형사상이라 하자. 점 $\sigma([x], [y])$의 좌표는 차례로 $x_1y_1$, $x_1y_2$, $x_2y_1$, $x_2y_2$이다. $\sigma$의 역에 둘째 사영을 합성한 $\varphi : Q \to \mathbb{P}^1(k)$는 $Q$ 전체에서 정칙사상이고, $x_1 \ne 0$이면
$$
\begin{aligned}
\varphi(\sigma([x], [y])) &= [y_1 : y_2] \\
&= [x_1y_1 : x_1y_2]
\end{aligned}
$$
이다. 곧 첫째와 둘째 좌표가 모두 $0$은 아닌 점에서 $\varphi$와 $[X_1 : X_2]$의 값이 같다. 따라서 $\varphi$는 $\Phi$에 속하고 $\operatorname{Dom} \Phi = Q$이다. 첫째와 둘째 좌표가 모두 $0$인 점에서는 $\varphi$의 값이 $[X_3 : X_4]$로 주어진다.

**2.** $Q$에서 첫째와 넷째 좌표가 모두 $0$이면 $x_2x_3 = 0$이므로, 그런 점은 $P = [0 : 1 : 0 : 0]$과 $P' = [0 : 0 : 1 : 0]$뿐이다. 따라서 $Q - \{P, P'\} \subseteq \operatorname{Dom} \Psi$이다.

$P \in \operatorname{Dom} \Psi$라고 가정하자. $c \in k$, $c \ne 0$마다
$$
\theta_c(t) = [t : 1 : ct^2 : ct]
$$
은 $t \cdot ct = 1 \cdot ct^2$이므로 $Q$에 속하고, $\theta_c : k^1 \to Q$는 정칙사상이며 $\theta_c(0) = P$이다. $G = \theta_c^{-1}(\operatorname{Dom} \Psi)$는 $0$을 품는 $k^1$의 열린집합이고, $t \in G$, $t \ne 0$이면 $\Psi(\theta_c(t)) = [t : ct] = [1 : c]$이다. $G$는 기약인 무한집합이므로 $G - \{0\}$은 $G$에서 조밀하고, $\Psi \circ \theta_c$는 $G$에서 상수 $[1 : c]$이다([[agreement-of-regular-maps|조밀한 집합에서 같은 정칙사상과 아핀 열린집합]]의 (1)). 따라서 $\Psi(P) = [1 : c]$이다. $k$는 무한집합이므로 $0$이 아닌 서로 다른 두 $c$를 잡을 수 있고, 이것은 $\Psi(P)$가 하나라는 것과 모순이다.

$P'$에서는 $\theta_c'(t) = [t : ct^2 : 1 : ct]$를 쓴다. $t \cdot ct = ct^2 \cdot 1$이므로 $Q$의 점이고, $\theta_c'(0) = P'$이며, $t \ne 0$이면 $\Psi$의 값은 $[1 : c]$이다. 같은 논법으로 $P' \in \operatorname{Dom} \Psi$도 모순이다. 따라서
$$
\begin{aligned}
\operatorname{Dom} \Psi = Q - \{&[0 : 1 : 0 : 0], \\
&[0 : 0 : 1 : 0]\}
\end{aligned}
$$
이다.
:::

:::exercise[유한 개의 점을 뺀 사영평면]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $A$가 $\mathbb{P}^2(k)$의 공집합이 아닌 유한 부분집합이며 $X = \mathbb{P}^2(k) - A$라 하자.

1. $X$ 위의 정칙함수는 모두 상수함수임을 보여라.
2. $X$가 아핀도 아니고 사영 다양체도 아님을 보여라.
3. $\mathbb{P}^1(k)$에서 한 점을 뺀 것에는 1의 결론이 성립하지 않는다. 1의 풀이에서 쓴 것 가운데 $\mathbb{P}^1(k)$에 없는 것은 무엇인가?
:::

:::solution
**1.** 먼저 $X$의 점 $R$마다 $R$을 지나고 $A$와 만나지 않는 직선이 있음을 보이자. $R$을 지나는 직선은 무한히 많고, $a \in A$마다 $R$과 $a$를 모두 지나는 직선은 하나뿐이다([[lines-in-the-projective-plane|사영평면의 직선]]의 (7)의 (ii), (2)). $A$는 유한집합이므로 $A$의 점을 하나도 지나지 않는 것이 남는다.

$\varphi \in \mathcal{O}(X)$라 하자. $\ell$이 $A$와 만나지 않는 직선이면 $\ell \subseteq X$이고 $\ell \cong \mathbb{P}^1(k)$이다([[regular-map|정칙사상]]의 (4)의 (iii)). 따라서 $\ell$은 기약인 사영 다양체이고 $\varphi|_{\ell}$은 상수함수이다([[images-of-projective-varieties-are-closed|사영 다양체의 상은 닫혀 있다]]의 (3)). 그런 두 직선은 한 점에서 만나고(사영평면의 직선의 (2)) 그 점에서 $\varphi$의 값은 하나이므로, 두 직선에서의 상수는 같다. $X$의 모든 점이 그런 직선 위에 있으므로 $\varphi$는 상수함수이다.

**2.** $X$가 아핀이라고 가정하자. $X$와 동형인 대수적 집합 $V$를 잡으면 $k[V] = \mathcal{O}(V) \cong \mathcal{O}(X) = k$는 $k$ 위에서 $1$차원이다. 따라서 $V$는 한 점이다([[coordinate-ring-of-an-algebraic-set|좌표환]]의 (2)의 (iii)). $X$는 직선을 품는 무한집합이므로 모순이다.

$\mathbb{P}^2(k)$는 기약이므로 공집합이 아닌 열린집합 $X$는 $\mathbb{P}^2(k)$에서 조밀하다. $A \ne \emptyset$이므로 $X \ne \mathbb{P}^2(k)$이고, 따라서 $X$는 $\mathbb{P}^2(k)$의 닫힌집합이 아니다. 사영 다양체의 상은 닫혀 있다의 (2)에 의해 $X$는 사영 다양체가 아니다.

**3.** 뺀 점과 만나지 않는 직선이다. $\mathbb{P}^1(k)$에 포함되는 직선은 $\mathbb{P}^1(k)$ 자신뿐이고, 이것은 뺀 점을 지난다. 실제로 $\mathbb{P}^1(k)$에서 한 점을 뺀 것은 $k^1$과 동형이고 $k^1$에는 상수가 아닌 정칙함수가 있다.
:::

:::exercise[표수가 2이면 뾰족해지는 마디]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $C = \mathbf{Z}_{\mathbb{P}}(Y^2Z - X^3 - X^2Z) \subseteq \mathbb{P}^2(k)$라 하자.

1. 다음 식이 정칙사상 $\beta : \mathbb{P}^1(k) \to C$를 정하고, $\beta$가 전사임을 보여라.
   $$
   \begin{aligned}
   \beta([s : t]) = [\,&s(t^2 - s^2) : \\
   &t(t^2 - s^2) : s^3\,]
   \end{aligned}
   $$
2. $\beta$가 전단사인 것은 정확히 $\operatorname{char} k = 2$일 때임을 보여라.
3. $\beta$가 쌍유리 사상이지만 어느 표수에서도 동형사상은 아님을 보여라.
:::

:::solution
**1.** 세 성분은 $3$차 동차다항식이다. 모두 $0$이면 $s^3 = 0$에서 $s = 0$이고, 둘째 성분에서 $t^3 = 0$이므로 $t = 0$이다. 따라서 $\mathbb{P}^1(k)$에 공통 영점이 없고 $\beta$는 $\mathbb{P}^2(k)$로 가는 정칙사상이다([[regular-map|정칙사상]]의 (3)). $u = t^2 - s^2$으로 쓰면
$$
\begin{aligned}
(su)^3 + (su)^2s^3 &= s^3u^2(u + s^2) \\
&= s^3u^2t^2 = (tu)^2s^3
\end{aligned}
$$
이므로 값은 $C$에 속한다.

$[x : y : z] \in C$라 하자. $x = 0$이면 $y^2z = 0$이므로 점은 $[0 : 1 : 0] = \beta([0 : 1])$이거나 $[0 : 0 : 1] = \beta([1 : 1])$이다. $x \ne 0$이면 $(y^2 - x^2)z = x^3 \ne 0$이므로 $y^2 - x^2 \ne 0$이고 $z = x^3/(y^2 - x^2)$이다. 따라서
$$
\begin{aligned}
\beta([x : y]) &= \Bigl[x : y : \frac{x^3}{y^2 - x^2}\Bigr] \\
&= [x : y : z]
\end{aligned}
$$
이다. $\beta$는 전사이다.

**2.** $\beta([s : t]) = [x : y : z]$이고 $x$와 $y$가 모두 $0$은 아니면 $u \ne 0$이고 $[s : t] = [x : y]$이다. 따라서 $[0 : 0 : 1]$이 아닌 점의 역상은 한 점이다. $[0 : 0 : 1]$의 역상은 $t^2 = s^2$인 점 전체, 곧 $[1 : 1]$과 $[1 : -1]$이다. 이 두 점은 $\operatorname{char} k \ne 2$이면 서로 다르고, $\operatorname{char} k = 2$이면 같다.

**3.** $\mathbb{P}^1(k)$가 기약이고 $\beta$가 연속인 전사이므로 $C$는 기약이다([[irreducible-topological-space|기약인 위상공간]]의 (5)). 2에 의해 $C - \{[0 : 0 : 1]\}$에서 $[X : Y]$는 정칙사상이고, $t^2 \ne s^2$인 $[s : t]$ 전체에서 $\beta$의 역이다. 따라서 $\beta$는 공집합이 아닌 두 열린집합 사이의 동형사상을 주고 쌍유리 사상이다.

$\operatorname{char} k \ne 2$이면 $\beta$는 단사가 아니므로 동형사상이 아니다. $\operatorname{char} k = 2$이면 $-1 = 1$이므로
$$
\begin{aligned}
&Y^2Z - X^3 - X^2Z \\
&\quad = (X + Y)^2Z - X^3
\end{aligned}
$$
이다. 따라서 $[x : y : z]$를 $[x : x + y : z]$로 보내는 사영변환은 $C$를 $\mathbf{Z}_{\mathbb{P}}(Y^2Z - X^3)$으로 옮기는 동형사상이다. 뒤의 곡선은 $\mathbb{P}^1(k)$와 동형이 아니므로([[regular-map-examples|정칙사상의 예]]의 (6)) $C$도 그렇고, $\beta$는 전단사이지만 동형사상이 아니다.
:::

:::exercise[두 사영직선의 곱에서 대각선을 뺀 것]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $\Delta = \{(p, p) : p \in \mathbb{P}^1(k)\}$, $U = (\mathbb{P}^1(k) \times \mathbb{P}^1(k)) - \Delta$라 하자. 또
$$
\begin{aligned}
V = \{&(a, b, c) \in k^3 : \\
&a(1 - a) = bc\}
\end{aligned}
$$
라 하자.

1. $p = [x_1 : x_2]$, $q = [y_1 : y_2]$, $\delta = x_1y_2 - x_2y_1$일 때, $(p, q)$를
   $$
   \Bigl(\frac{x_1y_2}{\delta},\ \frac{-x_1y_1}{\delta},\ \frac{x_2y_2}{\delta}\Bigr)
   $$
   로 보내는 함수가 정칙사상 $\varphi : U \to V$임을 보여라.
2. $\varphi$가 동형사상임을 보여라. 따라서 $U$는 아핀이다.
3. $\mathbb{P}^1(k)$에서 $V$로 가는 정칙사상과 $V$에서 $\mathbb{P}^1(k)$로 가는 정칙사상 가운데 상수함수가 아닌 것이 있는 쪽은 어느 쪽인가?
:::

:::solution
**1.** $p \ne q$인 것은 정확히 $\delta \ne 0$일 때이므로 식은 $U$에서 뜻이 있다. $x$나 $y$에 $0$이 아닌 상수를 곱하면 분자와 분모에 같은 수가 곱해지므로 값은 대표와 무관하다. [[segre-embedding-and-products|세그레 매장과 곱]]의 좌표 $z_{ij} = x_iy_j$로 적으면 $\delta = z_{12} - z_{21}$이고 세 성분은
$$
\frac{z_{12}}{z_{12} - z_{21}},\ \ \frac{-z_{11}}{z_{12} - z_{21}},\ \ \frac{z_{22}}{z_{12} - z_{21}}
$$
이다. 분자와 분모가 $1$차 동차다항식이므로 세 성분은 $U$ 위의 정칙함수이다. 세 성분을 $a, b, c$라 하면 $1 - a = -x_2y_1/\delta$이므로
$$
\begin{aligned}
a(1 - a) &= -\frac{x_1y_2x_2y_1}{\delta^2} \\
&= \frac{-x_1y_1}{\delta} \cdot \frac{x_2y_2}{\delta} = bc
\end{aligned}
$$
이다. 따라서 $\varphi$는 $V$로 가는 정칙사상이다([[regular-map|정칙사상]]의 (2)).

**2.** 다음 두 식으로 $\psi : V \to U$를 정한다.
$$
\begin{aligned}
&a \ne 0: \\
&\quad ([a : c],\ [b : -a]), \\
&a \ne 1: \\
&\quad ([b : 1 - a],\ [1 - a : -c])
\end{aligned}
$$
$V$의 점에서 $a \ne 0$이거나 $a \ne 1$이다. 첫째 식의 $\delta$는 $-a^2 - bc = -a^2 - a(1 - a) = -a$이고, 둘째 식의 $\delta$는 $-bc - (1 - a)^2 = -(1 - a)$이다. 둘 다 정한 곳에서 $0$이 아니므로 값은 $U$에 속한다. 두 식이 모두 뜻이 있으면 값이 같다. $a(1 - a) = bc$에서 $[a : c] = [b : 1 - a]$이고 $[b : -a] = [1 - a : -c]$이기 때문이다. 두 조건은 $V$의 열린집합을 정하고 각각에서 $\psi$는 정칙사상이므로 $\psi$는 정칙사상이다.

$\varphi \circ \psi$를 계산하자. $a \ne 0$이면 $\varphi(\psi(a, b, c))$는
$$
\Bigl(\frac{-a^2}{-a},\ \frac{-ab}{-a},\ \frac{-ac}{-a}\Bigr) = (a, b, c)
$$
이다. $a \ne 1$이면
$$
\begin{aligned}
\Bigl(&\frac{-bc}{-(1 - a)},\ \frac{-b(1 - a)}{-(1 - a)}, \\
&\frac{-(1 - a)c}{-(1 - a)}\Bigr) = (a, b, c)
\end{aligned}
$$
이다. 첫째 성분에서는 $bc = a(1 - a)$를 썼다.

$\psi \circ \varphi$를 계산하자. $(a, b, c) = \varphi(p, q)$이면 $\delta$를 곱하여 $[a : c]$는 $[x_1y_2 : x_2y_2]$로, $[b : -a]$는 $[-x_1y_1 : -x_1y_2]$로 쓸 수 있다. $a \ne 0$이면 $x_1$과 $y_2$가 $0$이 아니므로 이 둘은 $p$와 $q$이다. $a \ne 1$이면 $x_2$와 $y_1$이 $0$이 아니고, $[b : 1 - a] = [-x_1y_1 : -x_2y_1] = p$, $[1 - a : -c] = [-x_2y_1 : -x_2y_2] = q$이다. 따라서 $\varphi$와 $\psi$는 서로 역이다.

**3.** $V$에서 $\mathbb{P}^1(k)$로 가는 쪽이다. $\psi$의 첫째 성분은 $U$의 첫째 사영과 $\varphi$의 역의 합성이고, 모든 $p$에 대하여 $q \ne p$인 $q$가 있으므로 전사이다. 반대쪽은 $\mathbb{P}^1(k)$가 기약인 사영 다양체이고 $V$가 아핀이므로 상수함수뿐이다([[images-of-projective-varieties-are-closed|사영 다양체의 상은 닫혀 있다]]의 (4)).

$V$의 점은 대각합이 $1$이고 행렬식이 $0$인 행렬 $\begin{pmatrix} a & b \\ c & 1 - a \end{pmatrix}$로 볼 수 있고, $p$는 그 행렬의 상을, $q$는 핵을 나타낸다.
:::

:::exercise[계수가 1인 대칭행렬]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]라 하자. $3 \times 3$ 대칭행렬 $A = (a_{i,j})$ 전체의 공간을 여섯 성분 $a_{i,j}$($i \le j$)로 $k^6$과 같은 것으로 보고, $A \ne 0$이 정하는 $\mathbb{P}^5(k)$의 점을 $[A]$로 쓴다. $v \in k^3$은 열로 보아 $vv^T$의 $(i, j)$ 성분은 $v_iv_j$이다. 따라서 $2$차 베로네세 매장 $\nu_2 : \mathbb{P}^2(k) \to \mathbb{P}^5(k)$는 $[v]$를 $[vv^T]$로 보내는 함수이다. 그 상을 $\mathcal{V}_2$라 하자.

1. $[A] \in \mathcal{V}_2$인 것은 정확히 $\operatorname{rank} A = 1$일 때임을 보여라.
2. $\mathcal{V}_2$가 $\mathbb{P}^5(k)$의 직선을 하나도 포함하지 않음을 보여라.
3. $\ell$이 $\mathbb{P}^2(k)$의 직선이면, $\nu_2(\ell)$이 $\mathbb{P}^5(k)$의 어떤 평면에 포함됨을 보여라.
:::

:::solution
**1.** $v \ne 0$이면 $vv^T$의 열은 $v_1v, v_2v, v_3v$이고 이 가운데 $0$이 아닌 것이 있으므로 계수는 $1$이다. 거꾸로 $A$가 계수 $1$인 대칭행렬이면 모든 열이 어떤 $u \ne 0$의 상수배이므로 $A = uw^T$인 $w \ne 0$이 있다. $A$가 대칭이므로 $uw^T = wu^T$이다. $u_i \ne 0$인 $i$를 잡아 $i$번째 행을 비교하면 $u_iw^T = w_iu^T$이다. 곧 $c = w_i/u_i$라 할 때 $w = cu$이고, $w \ne 0$이므로 $c \ne 0$이다. 따라서 $A = c\,uu^T$이고 $[A] = [uu^T] \in \mathcal{V}_2$이다. 제곱근도 $2$로 나누는 것도 쓰지 않았으므로 표수에는 조건이 없다.

**2.** $\mathbb{P}^5(k)$의 직선에는 서로 다른 두 점이 있다. $\mathcal{V}_2$가 직선을 포함한다고 가정하고 그 위의 서로 다른 두 점을 $[vv^T]$, $[ww^T]$로 쓰자. $[v] \ne [w]$이므로 $v, w$는 일차독립이다. $k^3$의 표준기저를 $e_1, e_2, e_3$이라 하고, $ge_1 = v$, $ge_2 = w$인 가역행렬 $g$를 잡으면
$$
\begin{aligned}
&vv^T + ww^T \\
&\quad = g(e_1e_1^T + e_2e_2^T)g^T
\end{aligned}
$$
이다. 가운데 행렬의 계수가 $2$이고 양쪽의 행렬이 가역이므로 왼쪽의 계수도 $2$이다([[rank-of-transpose-over-a-field|체 위의 행렬과 전치의 계수]]의 (5)). $[vv^T + ww^T]$는 그 직선 위의 점이므로 $\mathcal{V}_2$에 속해야 하는데, 이것은 1과 모순이다.

**3.** $\ell = \mathbb{P}(W)$이고 $b_1, b_2$가 $W$의 기저라 하자. $\ell$의 점은 $[sb_1 + tb_2]$이고
$$
\begin{aligned}
&(sb_1 + tb_2)(sb_1 + tb_2)^T \\
&\ = s^2\,b_1b_1^T \\
&\quad + st\,(b_1b_2^T + b_2b_1^T) \\
&\quad + t^2\,b_2b_2^T
\end{aligned}
$$
이다. 세 대칭행렬 $b_1b_1^T$, $b_1b_2^T + b_2b_1^T$, $b_2b_2^T$가 생성하는 부분공간의 차원은 $3$이다. $ge_1 = b_1$, $ge_2 = b_2$인 가역행렬 $g$를 잡으면 이 셋은 일차독립인 $e_1e_1^T$, $e_1e_2^T + e_2e_1^T$, $e_2e_2^T$를 각각 $B$를 $gBg^T$로 보내는 전단사 선형사상으로 옮긴 것이기 때문이다. 따라서 $\nu_2(\ell)$은 이 부분공간이 정하는 평면에 포함된다. 그 평면의 좌표로 $\nu_2(\ell)$은 $[s^2 : st : t^2]$ 꼴의 점 전체, 곧 원뿔곡선이다([[regular-map|정칙사상]]의 (6)).

$\nu_2$는 동형사상 $\mathbb{P}^2(k) \to \mathcal{V}_2$이지만([[veronese-embedding|베로네세 매장]]의 (2)) 직선을 직선으로 보내지 않는다. 직선이 있는지는 동형으로 정해지는 성질이 아니다.
:::

:::exercise[일차식 둘의 곱과 일차식의 제곱]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $S = k[X_1, X_2, X_3]$이라 하자. $S_1$과 $S_2$를 단항식의 기저로 $k^3$, $k^6$과 같은 것으로 보아 $\mathbb{P}(S_1) = \mathbb{P}^2(k)$, $\mathbb{P}(S_2) = \mathbb{P}^5(k)$로 쓴다.

1. $([L], [L'])$을 $[LL']$으로 보내는 함수 $\mu : \mathbb{P}^2(k) \times \mathbb{P}^2(k) \to \mathbb{P}^5(k)$가 정칙사상이고, 그 상이 $\mathbb{P}^5(k)$의 기약인 닫힌집합임을 보여라.
2. $\kappa([L]) = [L^2]$이라 하자. $\operatorname{char} k = 2$이면 $\kappa$의 상이 $\mathbb{P}^5(k)$의 평면이고 $\kappa$가 그 평면으로 가는 전단사임을 보여라. 이 전단사는 동형사상인가?
3. $\operatorname{char} k \ne 2$이면 $\kappa$의 상이 사영 부분공간이 아님을 보여라.
:::

:::solution
**1.** $L = \sum u_iX_i$, $L' = \sum w_iX_i$라 하자. $LL'$의 $X_i^2$의 계수는 $u_iw_i$이고, $i < j$이면 $X_iX_j$의 계수는 $u_iw_j + u_jw_i$이다. [[segre-embedding-and-products|세그레 매장과 곱]]의 좌표 $z_{ij} = u_iw_j$로 적으면 여섯 계수는 $1$차 동차다항식 $z_{ii}$와 $z_{ij} + z_{ji}$이다. $S$가 정역이므로 $LL' \ne 0$이고, 여섯 식은 곱 위에 공통 영점이 없다. 따라서 $\mu$는 정칙사상이다([[regular-map|정칙사상]]의 (3)). $\mathbb{P}^2(k) \times \mathbb{P}^2(k)$는 기약인 사영 다양체이므로(세그레 매장과 곱의 (5)) 그 상은 닫혀 있고([[images-of-projective-varieties-are-closed|사영 다양체의 상은 닫혀 있다]]의 (2)), 기약인 공간의 연속인 상이므로 기약이다.

**2.** $\operatorname{char} k = 2$이면 $L^2 = \sum u_i^2X_i^2$이다. $H$를 $X_1^2, X_2^2, X_3^2$이 생성하는 부분공간이 정하는 평면이라 하면 $\kappa$의 값은 $H$에 속한다. $k$의 원소는 모두 제곱근을 가지므로 $\kappa$는 $H$로 가는 전사이다. $[u_1^2 : u_2^2 : u_3^2] = [w_1^2 : w_2^2 : w_3^2]$이면 $c = e^2 \ne 0$이 있어 $u_i^2 = e^2w_i^2$, 곧 $(u_i - ew_i)^2 = 0$이고 $u_i = ew_i$이다. 따라서 $\kappa$는 단사이다.

$H$를 $\mathbb{P}^2(k)$와 같은 것으로 보면 $\kappa$는 $[u_1 : u_2 : u_3]$을 $[u_1^2 : u_2^2 : u_3^2]$으로 보낸다. 이것이 동형사상이라면 $U_3$의 역상이 $U_3$이므로, $(a, b)$를 $(a^2, b^2)$으로 보내는 함수 $k^2 \to k^2$도 동형사상이고 그 당김 $k[X_1, X_2] \to k[X_1, X_2]$는 전사이다(정칙사상의 (1)의 (ii), (5)의 (iii)). 당김의 상은 $k[X_1^2, X_2^2]$이고 $X_1$은 여기에 속하지 않는다. 따라서 동형사상이 아니다.

**3.** $\kappa$의 상이 사영 부분공간이라고 가정하자. $[X_1^2]$과 $[X_2^2]$이 상에 속하므로 두 점을 지나는 직선 위의 점 $[X_1^2 + X_2^2]$도 상에 속한다. 곧 $X_1^2 + X_2^2 = c\,(u_1X_1 + u_2X_2 + u_3X_3)^2$인 $c \ne 0$과 $u$가 있다. $X_1X_2$의 계수를 비교하면 $2c\,u_1u_2 = 0$이고 $2 \ne 0$이므로 $u_1 = 0$이거나 $u_2 = 0$이다. 그러면 $X_1^2$이나 $X_2^2$의 계수가 $0$이 되어 모순이다.
:::

:::exercise[유한 개의 점을 모두 품는 아핀 열린집합]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $n \ge 1$이며 $A$가 $\mathbb{P}^n(k)$의 공집합이 아닌 유한 부분집합이라 하자.

1. $A$와 만나지 않는 초평면이 있음을 보여라.
2. $X \subseteq \mathbb{P}^n(k)$가 준사영 다양체이고 $A \subseteq X$라 하자. $A \subseteq U$이고 아핀인 $X$의 열린집합 $U$가 있음을 보여라.
:::

:::solution
$A$의 점을 $[a^{(1)}], \dots, [a^{(s)}]$로 늘어놓자($s \ge 1$).

**1.** $i$마다 $g_i = \sum_{j=1}^{n+1} a^{(i)}_jT_j \in k[T_1, \dots, T_{n+1}]$은 $0$이 아닌 $1$차 동차다항식이다. 다항식환은 정역이므로 $g = g_1 \cdots g_s \ne 0$이고, $k$가 무한집합이므로 $g(u) \ne 0$인 $u \in k^{n+1}$이 있다([[vanishing-ideal|점집합의 소멸 아이디얼]]의 (5)). $s \ge 1$이므로 $g(0) = 0$이고 $u \ne 0$이다. 모든 $i$에서 $\sum_j u_ja^{(i)}_j = g_i(u) \ne 0$이므로 초평면 $H_u$는 $A$와 만나지 않는다.

**2.** $\overline{X}$가 $X$의 $\mathbb{P}^n(k)$에서의 폐포이고 $B = \overline{X} - X$라 하자. $X = Z \cap G$($Z$는 닫힌집합, $G$는 열린집합)로 쓰면 $\overline{X} \subseteq Z$이므로 $X = \overline{X} \cap G$이다. 따라서 $B = \overline{X} - G$는 닫힌집합이고 $A \cap B = \emptyset$이다. $H$를 1에서 얻은 초평면의 $1$차식이라 하자. $H$는 $A$의 어느 점에서도 $0$이 아니다.

$i$마다, $B$의 모든 점에서 $0$이고 $[a^{(i)}]$에서 $0$이 아닌 동차다항식 $F_i$가 있다. $B$가 동차다항식 몇 개의 공통 영점이고 $[a^{(i)}] \notin B$이기 때문이다. $F_i$에 $H$의 거듭제곱을 곱해도 이 성질은 그대로이므로, $F_1, \dots, F_s$의 차수가 모두 같은 $d \ge 1$이라고 해도 된다. $c \in k^s$에 대하여 $F_c = c_1F_1 + \cdots + c_sF_s$라 하자. $i$마다 $F_c(a^{(i)})$는 $c$의 $1$차 동차다항식이고 $c_i$의 계수 $F_i(a^{(i)})$가 $0$이 아니다. 따라서 1의 논법으로 모든 $i$에서 $F_c(a^{(i)}) \ne 0$인 $c$가 있다.

$F = F_c$, $U = \overline{X} - \mathbf{Z}_{\mathbb{P}}(F)$라 하자. $F \ne 0$이고 $\overline{X}$가 닫힌집합이므로 $U$는 아핀이다([[veronese-embedding|베로네세 매장]]의 (4)). $F$는 $B$의 모든 점에서 $0$이므로 $U \subseteq X$이고, $U = X - \mathbf{Z}_{\mathbb{P}}(F)$는 $X$의 열린집합이다. $F$는 $A$의 어느 점에서도 $0$이 아니므로 $A \subseteq U$이다.

$X$ 자신이 아핀일 필요는 없다. $X = \mathbb{P}^n(k)$이면 $B = \emptyset$이고, $U$로 1의 초평면의 여집합을 잡을 수 있다.
:::

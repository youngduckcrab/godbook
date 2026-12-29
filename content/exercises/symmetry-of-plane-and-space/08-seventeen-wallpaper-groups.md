---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[벡터 하나만 다른 두 군]
$R = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, $K = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$이라 하자. $(I, e_1)$, $(I, e_2)$, $(R, \tfrac{1}{2}e_1)$에 $(K, \tfrac{1}{2}e_2)$를 더한 네 원소가 생성하는 군을 $G_1$, $(K, \tfrac{1}{2}e_1)$을 더한 네 원소가 생성하는 군을 $G_2$라 하자.

1. $(R, \tfrac{1}{2}e_1)$의 고정점 $p$를 구하고, 원점을 $p$로 옮겨 $G_1$과 $G_2$의 종류를 정하여라.
2. $p$를 지나는 $G_1$의 거울을 하나 찾아라. $G_2$에는 $p$를 지나는 거울이 있는가? $G_2$의 거울을 하나 찾아라.
:::

:::solution
**1.** $Rx + \tfrac{1}{2}e_1 = x$는 $\tfrac{1}{2} - x_2 = x_1$, $x_1 = x_2$이므로 $p = (\tfrac{1}{4}, \tfrac{1}{4})$이다. $(I, -p)$로 켤레하면 [[euclidean-group|유클리드 군]]의 (4)에 의해 $(A, b)$는 $(A, b - p + Ap)$로 간다. $(R, \tfrac{1}{2}e_1)$은 $(R, 0)$으로 가고, $-p + Kp = (0, -\tfrac{1}{2})$이므로 $(K, \tfrac{1}{2}e_2)$는 $(K, 0)$으로, $(K, \tfrac{1}{2}e_1)$은 $(K, (\tfrac{1}{2}, -\tfrac{1}{2}))$로 간다. 평행이동은 그대로이다.

$G_1$을 켤레한 군은 $(I, e_1)$, $(I, e_2)$, $(R, 0)$, $(K, 0)$이 생성하므로 [[seventeen-wallpaper-groups|벽지군은 열일곱 가지]]의 (4)에 의해 p4m 자신이다. $G_2$를 켤레한 군은 $(I, e_1)$, $(I, e_2)$, $(R, 0)$과 $(K, (\tfrac{1}{2}, -\tfrac{1}{2}))$이 생성한다. 마지막 원소 대신 거기에 $(I, e_2)$를 곱한 $(K, (\tfrac{1}{2}, \tfrac{1}{2}))$을 써도 생성하는 군은 같으므로, 같은 (4)에 의해 이것은 p4g 자신이다. 따라서 $G_1$의 종류는 p4m, $G_2$의 종류는 p4g이다.

**2.** $(K, \tfrac{1}{2}e_2)$는 $x$를 $(x_1, \tfrac{1}{2} - x_2)$로 보내므로 직선 $x_2 = \tfrac{1}{4}$에 대한 반사이고, 이 거울은 $p$를 지난다.

$(R, \tfrac{1}{2}e_1)$은 $p$를 중심으로 하는 위수가 $4$인 회전이고 $G_2$에서 $|P_{G_2} \cap \operatorname{SO}(2)| = 4$이므로 $p$는 $G_2$의 으뜸 중심이다. $G_2$의 종류가 p4g이므로 [[recognizing-wallpaper-groups|벽지군을 알아보는 법]]의 (2)에 의해 $p$를 지나는 거울은 없다. 거울은 다른 곳에 있다. $W = RK = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이라 하면
$$
\begin{aligned}
&(R, \tfrac{1}{2}e_1)(K, \tfrac{1}{2}e_1) \\
&\quad = (W, \tfrac{1}{2}e_2 + \tfrac{1}{2}e_1)
\end{aligned}
$$
이고, 여기에 $(I, -e_2)$를 곱한 $(W, (\tfrac{1}{2}, -\tfrac{1}{2}))$이 $G_2$에 있다. 이것은 $x$를 $(x_2 + \tfrac{1}{2}, x_1 - \tfrac{1}{2})$로 보내므로 직선 $x_1 - x_2 = \tfrac{1}{2}$에 대한 반사이다.
:::

:::exercise[토막으로 만든 네 무늬]
$\operatorname{Bars}(E, V)$는 [[wallpaper-examples|점의 좌표로 만든 벽지 무늬]]의 것이다. $\Lambda = \{(4k, 2l) : k, l \in \mathbb{Z}\}$라 하고, $2\mathbb{Z}^2$은 두 성분이 모두 짝수인 정수점 전체, $\Lambda'$은 $(2, 0)$과 $(\tfrac{1}{2}, 1)$이 정하는 격자라 하자. 다음 도형의 대칭변환군의 평행이동 벡터의 군과 종류를 구하라.

1. $\operatorname{Bars}(\Lambda', \emptyset)$
2. $\operatorname{Bars}(\Lambda, (1, 0) + \Lambda)$
3. $\operatorname{Bars}(\Lambda \cup ((1, 1) + \Lambda), \emptyset)$
4. $\operatorname{Bars}(2\mathbb{Z}^2, (1, 1) + 2\mathbb{Z}^2)$
:::

:::solution
$K = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$, $W = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, $R = \operatorname{Rt}(\pi/2)$라 하고, 대칭변환군을 $G$, $m = |P_G \cap \operatorname{SO}(2)|$라 하자.

*준비.* 네 도형은 모두 유한집합을 격자만큼 되풀이한 것이므로 [[wallpaper-examples|점의 좌표로 만든 벽지 무늬]]의 (1)에 의해 $G$는 벽지군이다. 그 항목의 (3)을 쓰려면 서로 다른 토막의 두 점 사이의 거리가 $\tfrac{1}{2}$보다 큰지 보아야 한다. 같은 방향의 두 토막의 점의 차는 중심의 차 $d$에 토막 방향의 $0$이나 $\pm\tfrac{1}{2}$을 더한 것이고, 다른 방향이면 $d$의 두 성분에 각각 $\pm\tfrac{1}{4}$을 더한 것이다.

- 1: $d$의 둘째 성분이 $0$이 아니면 절댓값이 $1$ 이상이고, $0$이면 첫째 성분이 $2$의 배수이다.
- 2: 가로끼리는 $d = (4k, 2l) \ne 0$이므로 둘째 성분의 절댓값이 $2$ 이상이거나 첫째 성분의 절댓값이 $4$ 이상이다. 세로끼리도 $d \in \Lambda$이므로 마찬가지이다. 가로와 세로에서는 $d$의 첫째 성분이 홀수이다.
- 3: $d$의 둘째 성분이 $0$이 아니면 절댓값이 $1$ 이상이고, $0$이면 짝수이므로 $d \in \Lambda$이고 첫째 성분은 $4$의 배수이다.
- 4: 같은 방향이면 $d \in 2\mathbb{Z}^2$이고 다른 방향이면 $d$의 두 성분이 모두 홀수이다.

어느 경우에나 한 성분의 차가 $\tfrac{3}{4}$ 이상이므로 거리는 $\tfrac{1}{2}$보다 크다. 그래서 $(A, a) \in G$인 것은 정확히 다음 가운데 하나일 때이다. (i) $A$가 $\pm I$, $\pm K$ 가운데 하나이고 $E$와 $V$가 각각 보존된다. (ii) $A$가 $\pm R$, $\pm W$ 가운데 하나이고 $E$와 $V$가 서로 바뀐다.

**1.** $V = \emptyset \ne E$이므로 (ii)는 없다. $a = (A, a)(0) \in \Lambda'$이어야 하고, 그러면 조건은 $A\Lambda' = \Lambda'$이다. $\pm I$는 만족한다. $K(\tfrac{1}{2}, 1) = (\tfrac{1}{2}, -1)$이고 여기에 $(\tfrac{1}{2}, 1)$을 더하면 $(1, 0)$인데, $\Lambda'$의 원소 $(2k + \tfrac{l}{2}, l)$ 가운데 둘째 성분이 $0$인 것은 $(2k, 0)$뿐이므로 $K$는 만족하지 않는다. $-K$도 그렇다. 따라서 $L_G = \Lambda'$, $P_G = \{I, -I\}$이고 [[recognizing-wallpaper-groups|벽지군을 알아보는 법]]의 (1)에 의해 종류는 p2이다.

**2.** (i)에서 $E = \Lambda$가 보존되려면 $a \in \Lambda$이다. $A\Lambda = \Lambda$이므로 $V$가 보존되는 것은 정확히 $Ae_1 - e_1 \in \Lambda$일 때이다. $A = I$, $K$이면 $0$이고, $A = -I$, $-K$이면 $(-2, 0) \notin \Lambda$이다. (ii)는 없다. $f = (A, a)$가 $\Lambda$를 $(1, 0) + \Lambda$로 옮기면 $A\Lambda = \Lambda$이어야 하는데, $A(0, 2) = (\pm 2, 0) \notin \Lambda$이기 때문이다. 따라서 $L_G = \Lambda$, $P_G = \{I, K\}$이고 $m = 1$이다. $(K, 0) \in G$는 반사이므로 $\operatorname{r}(G) = 1$이고 종류는 pm이나 cm이다. $\Lambda$는 $K$가 고정하는 $(4, 0)$과 부호를 바꾸는 $(0, 2)$를 $\mathbb{Z}$-기저로 가지므로 $K$에 대하여 직사각 꼴이다. 벽지군을 알아보는 법의 (3)에 의해 cm이 아니므로 종류는 pm이다.

**3.** $V = \emptyset$이므로 (i)만 있다. $c = (1, 1)$이라 하면 $E = \Lambda \cup (c + \Lambda)$이고 $a \in E$이다. $A\Lambda = \Lambda$이므로 $(A, a)$에 의한 $E$의 상은 $(a + \Lambda) \cup (a + Ac + \Lambda)$이다.

$a \in \Lambda$이면 이것이 $E$인 것은 정확히 $Ac - c \in \Lambda$일 때이다. $A = I, K, -I, -K$에서 $Ac - c$는 차례로 $(0, 0)$, $(0, -2)$, $(-2, -2)$, $(-2, 0)$이므로 $A = I$, $K$뿐이다. $a \in c + \Lambda$이면 정확히 $Ac + c \in \Lambda$일 때이다. $Ac + c$는 차례로 $(2, 2)$, $(2, 0)$, $(0, 0)$, $(0, 2)$이므로 $A = -I$, $-K$뿐이다. 따라서 $L_G = \Lambda$이고
$$
\begin{aligned}
G = {}&\{(A, a) : A \in \{I, K\},\ a \in \Lambda\} \\
&\cup \{(A, a) : A \in \{-I, -K\}, \\
&\qquad a \in (1, 1) + \Lambda\}
\end{aligned}
$$
이다. $m = 2$이다. $(K, 0)$은 반사이다. $(-K, a)$가 반사인 것은 정확히 $-Ka = -a$, 곧 $a$의 둘째 성분이 $0$일 때인데, $a \in (1, 1) + \Lambda$의 둘째 성분은 홀수이다. 그러므로 $\operatorname{r}(G) = 1$이고 종류는 pmg이다.

**4.** (i)에서 $a \in 2\mathbb{Z}^2$이어야 하고, $A(1, 1) - (1, 1) \in 2\mathbb{Z}^2$이므로 네 $A$ 모두에서 $a \in 2\mathbb{Z}^2$이면 충분하다. (ii)에서 $E$가 $V$로 가려면 $a \in (1, 1) + 2\mathbb{Z}^2$이어야 하고, 그때 $V$는 $A(1, 1) + a + 2\mathbb{Z}^2 = 2\mathbb{Z}^2 = E$로 간다. 따라서 $L_G = 2\mathbb{Z}^2$이고 점군은 $\pm I$, $\pm K$, $\pm R$, $\pm W$의 여덟 원소이며 $m = 4$이다. $(K, 0)$, $(-K, 0)$은 반사이다. $W(1, -1) = -(1, -1)$이고 $-W(1, 1) = -(1, 1)$이므로 $(W, (1, -1))$과 $(-W, (1, 1))$도 $G$에 드는 반사이다. $\operatorname{r}(G) = 4$이고 종류는 p4m이다. 토막 하나는 90도 돌리면 달라지지만, 90도 회전 $(R, (1, 1))$은 $(0, 1)$을 중심으로 가로 토막과 세로 토막을 맞바꾼다.
:::

:::exercise[평행이동을 가려내는 가장 작은 지수]
$G$가 벽지군일 때, 모든 $g \in T_G$와 모든 $h \in G$에서 $gh^k = h^kg$인 자연수 $k$를 $G$의 좋은 지수라 부르자. [[translations-from-the-group-structure|군의 구조로 알아보는 평행이동]]의 (3)에 의해 $|P_G|$는 좋은 지수이다.

1. 자연수 $k$가 좋은 지수인 것은 정확히 모든 $A \in P_G$에서 $A^k = I$일 때임을 보여라.
2. $G$가 pmm, p4m, p31m, p6m일 때 가장 작은 좋은 지수를 구하고 $|P_G|$와 견주어라.
:::

:::solution
**1.** $h = (A, a) \in G$이면 [[euclidean-group|유클리드 군]]의 (7)에 의해 $h^k$의 직교행렬 부분은 $A^k$이고, 그 항목의 (3)에 의해 $b \in L_G$에서
$$
h^k(I, b)h^{-k} = (I, A^kb)
$$
이다. 따라서 $h^k$이 $(I, b)$와 교환하는 것은 정확히 $A^kb = b$일 때이다. $k$가 좋은 지수이면 모든 $A \in P_G$와 모든 $b \in L_G$에서 $A^kb = b$이다. $L_G$는 격자이므로 $\mathbb{R}^2$의 기저를 갖고, $A^k = I$이다. 거꾸로 모든 $A \in P_G$에서 $A^k = I$이면 $A^kb = b$이므로 $k$는 좋은 지수이다.

**2.** 1과 [[order-of-an-element|원소의 위수]]의 (2)에 의해 $k$가 좋은 지수인 것은 정확히 $k$가 $P_G$의 모든 원소의 위수로 나누어떨어질 때이다. 반사행렬의 위수는 $2$이고, $P_G \cap \operatorname{SO}(2) = \mathrm{Cp}_m$의 원소의 위수는 모두 $m$의 약수이며 $\operatorname{Rt}(2\pi/m)$의 위수는 $m$이다. 네 군의 점군에는 모두 반사행렬이 있으므로 가장 작은 좋은 지수는 $2$와 $m$의 최소공배수이다.

| $G$ | $m$ | 가장 작은 좋은 지수 | $\lvert P_G\rvert$ |
|---|---|---|---|
| $\mathrm{pmm}$ | $2$ | $2$ | $4$ |
| $\mathrm{p4m}$ | $4$ | $4$ | $8$ |
| $\mathrm{p31m}$ | $3$ | $6$ | $6$ |
| $\mathrm{p6m}$ | $6$ | $6$ | $12$ |

$|P_G|$는 언제나 쓸 수 있는 지수이지만 가장 작은 것은 아닐 수 있다. 점군의 원소가 $6$개인 p31m에서는 $6$보다 작은 지수를 쓸 수 없다.
:::

:::exercise[거울의 켤레류로 pm 과 cm 가르기]
$K = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$, $W = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이고 pm $= \operatorname{Wp}(\mathbb{Z}^2, 1, K, 0)$, cm $= \operatorname{Wp}(\mathbb{Z}^2, 1, W, 0)$이다.

1. pm에서 위수가 $2$인 원소 전체는 정확히 두 켤레류로 나뉨을 보여라.
2. cm에서 위수가 $2$인 원소 전체는 한 켤레류임을 보여라.
3. 산술류와 [[isomorphic-crystallographic-groups|동형인 결정학적 군과 아핀 켤레]]를 쓰지 않고, pm과 cm이 동형이 아님을 보여라.
:::

:::solution
항등함수가 아닌 평행이동의 위수는 무한하다([[euclidean-group|유클리드 군]]의 (7)). 그래서 위수가 $2$인 원소는 직교행렬 부분이 반사행렬인 것 가운데에 있고, [[wallpaper-groups-of-type-d1|반사가 한 방향뿐이고 회전이 없는 벽지군]]의 (3)에 의해 pm에서는 $(K, (0, l))$, cm에서는 $(W, (k, -k))$이다. $k$, $l$은 정수이다.

**1.** pm의 원소는 $(I, c)$와 $(K, c)$이고 $c = (c_1, c_2) \in \mathbb{Z}^2$이다. 유클리드 군의 (4)에 의해 $(A, c)$로 $(K, (0, l))$을 켤레하면, $A$가 $I$나 $K$이므로 $AKA^{-1} = K$이고 벡터는
$$
\begin{aligned}
&A(0, l) + c - Kc \\
&\quad = (0, \pm l + 2c_2)
\end{aligned}
$$
이다. 부호는 $A = I$일 때 $+$, $A = K$일 때 $-$이다. $\pm l + 2c_2$는 $l$과 홀짝이 같으므로 $l$이 짝수인 원소와 홀수인 원소는 켤레가 아니다. $l$과 $l'$의 홀짝이 같으면 $A = I$, $c = (0, \tfrac{1}{2}(l' - l))$로 $(K, (0, l))$을 $(K, (0, l'))$으로 옮긴다. 따라서 켤레류는 $l$이 짝수인 것과 홀수인 것의 둘이다.

**2.** $c = (j, 0)$, $j \in \mathbb{Z}$이면 $c - Wc = (j, -j)$이다. $(I, c)$로 $(W, 0)$을 켤레하면 $(W, (j, -j))$이므로 cm의 위수가 $2$인 원소는 모두 $(W, 0)$과 켤레이다.

**3.** 동형사상 $\Phi$는 원소의 위수를 보존하고 $\Phi(gxg^{-1}) = \Phi(g)\Phi(x)\Phi(g)^{-1}$이다. 역함수도 동형사상이므로, $\Phi$는 위수가 $2$인 원소의 켤레류를 위수가 $2$인 원소의 켤레류로 옮기고 그 개수는 같다. pm에서는 $2$, cm에서는 $1$이므로 두 군은 동형이 아니다.

그림으로 말하면 pm의 거울 $x_2 = \tfrac{l}{2}$에는 격자점을 지나는 것과 격자점 사이를 지나는 것의 두 가지가 있고, cm의 거울 $x_1 - x_2 = k$는 모두 격자점을 지나며 무늬의 대칭으로 서로 겹쳐진다.
:::

:::exercise[정삼각형의 세 변에 놓은 거울]
$0$, $e_1$, $\operatorname{Rt}(\pi/3)e_1$을 꼭짓점으로 하는 정삼각형의 세 변을 포함하는 직선에 대한 반사 $s_1, s_2, s_3$이 생성하는 군을 $G$라 하자. $s_1$의 거울은 $0$과 $e_1$을, $s_2$의 거울은 $0$과 $\operatorname{Rt}(\pi/3)e_1$을, $s_3$의 거울은 나머지 두 꼭짓점을 지난다.

1. $n = (\cos\tfrac{\pi}{6}, \sin\tfrac{\pi}{6})$일 때 $s_1$, $s_2$, $s_3$을 $(A, a)$의 꼴로 적어라.
2. $R = \operatorname{Rt}(2\pi/3)$, $v = \sqrt{3}\,n$이라 하자. $G$는 벽지군이고 $L_G$는 $v, Rv$를 $\mathbb{Z}$-기저로 가짐을 보여라.
3. $G$의 종류를 구하라.
:::

:::solution
**1.** [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (3)에 의해 $\operatorname{Rf}(\varphi)$는 각이 $\tfrac{\varphi}{2}$인 방향의 벡터를 고정한다. 세 변의 방향의 각은 $0$, $\tfrac{\pi}{3}$, $\tfrac{2\pi}{3}$이다. 앞의 두 거울은 원점을 지나므로
$$
s_1 = (\operatorname{Rf}(0), 0), \quad s_2 = (\operatorname{Rf}(\tfrac{2\pi}{3}), 0)
$$
이다. $N = \operatorname{Rf}(\tfrac{4\pi}{3})$으로 두면 $n$은 각이 $\tfrac{2\pi}{3}$인 방향과 수직이므로 $Nn = -n$이다. $s_3$의 거울은 $\langle x, n \rangle = \tfrac{\sqrt{3}}{2}$인 직선이다. 실제로 $\langle e_1, n \rangle = \cos\tfrac{\pi}{6}$이고 $\langle \operatorname{Rt}(\tfrac{\pi}{3})e_1, n \rangle = \cos(\tfrac{\pi}{3} - \tfrac{\pi}{6})$이며 둘 다 $\tfrac{\sqrt{3}}{2}$이다. $x$가 이 직선 위에 있으면 $x = \tfrac{\sqrt{3}}{2}n + y$, $\langle y, n \rangle = 0$이고 $Nx = -\tfrac{\sqrt{3}}{2}n + y$이므로 $Nx + \sqrt{3}\,n = x$이다. 따라서 $s_3 = (N, \sqrt{3}\,n) = (N, v)$이다.

**2.** $Q = \{\operatorname{Rt}(\tfrac{2\pi k}{3}), \operatorname{Rf}(\tfrac{2\pi k}{3}) : k = 0, 1, 2\}$, 곧 $Q = \mathrm{Dp}_3$이라 하자. $s_2s_1 = (R, 0)$이므로 $(R, 0)$과 $s_1$의 곱으로 얻는 $(A, 0)$, $A \in Q$가 모두 $G$에 있다. $N \in Q$이므로 $s_3(N, 0)^{-1} = (N, v)(N, 0) = (I, v) \in G$이고, $(R, 0)(I, v)(R, 0)^{-1} = (I, Rv) \in G$이다.

$\Lambda = \{kv + lRv : k, l \in \mathbb{Z}\}$라 하자. $v$와 $Rv$는 일차독립이므로 $\Lambda$는 격자이고, 방금 본 것에 의해 $H = \{(A, b) : A \in Q,\ b \in \Lambda\}$의 원소는 $(I, b)(A, 0)$이므로 모두 $G$에 있다. 거꾸로 $\Lambda$는 $v, Rv$를 $\mathbb{Z}$-기저로 갖는 육각 격자이므로 $R\Lambda = \Lambda$이다([[square-and-hexagonal-lattices|정사각 격자와 육각 격자]]의 (2)). $N v = -v$이고, $NRN^{-1} = R^{-1}$이므로 $N(Rv) = R^{-1}Nv = -R^{-1}v = v + Rv$이다($v + Rv + R^2v = 0$이고 $R^{-1} = R^2$이다). 그래서 $N\Lambda = \Lambda$이고, $Q$의 원소는 $R$의 거듭제곱이거나 거기에 $N$을 곱한 것이므로 모든 $A \in Q$에서 $A\Lambda = \Lambda$이다. 따라서 $H$는 부분군이고 $s_1$, $s_2$, $s_3$을 가지므로 $G = H$이다. $L_G = \Lambda$가 격자이므로 $G$는 벽지군이다.

**3.** $P_G = Q$이고 $m = |Q \cap \operatorname{SO}(2)| = 3$이다. $M = \operatorname{Rf}(0) \in Q$가 고정하는 $\Lambda$의 가장 짧은 벡터가 있는지 본다. $\langle v, Rv \rangle = 3\cos\tfrac{2\pi}{3} = -\tfrac{3}{2}$이므로 $\lVert kv + lRv \rVert^2 = 3(k^2 - kl + l^2)$이고, $k$, $l$이 둘 다 $0$은 아니면 $k^2 - kl + l^2 = \tfrac{1}{4}((2k - l)^2 + 3l^2)$은 양의 정수이다. 그러므로 $v$는 가장 짧은 벡터이고, 정사각 격자와 육각 격자의 (4)의 (ii)에 의해 가장 짧은 벡터 여섯은 $\operatorname{Rt}(\tfrac{k\pi}{3})v$이다. 그 방향의 각은 $\tfrac{\pi}{6} + \tfrac{k\pi}{3}$이고, $0$이나 $\pi$와 $2\pi$의 정수배만큼 차이 나는 것은 없다. $M$이 고정하는 벡터는 $e_1$의 실수배이므로 $M$이 고정하는 가장 짧은 벡터는 없다. [[thirteen-arithmetic-classes|열세 산술류]]의 (3)의 (iv)에 의해 산술류는 D3b이고, [[seventeen-wallpaper-groups|벽지군은 열일곱 가지]]의 표에서 산술류가 D3b인 것은 p3m1뿐이므로 $G$의 종류는 p3m1이다.

삼각형의 꼭짓점은 모두 두 거울의 교점이고 120도 회전의 중심이다. 종류가 p3m1일 때 으뜸 중심이 모두 거울 위에 있다는 것과 맞는다.
:::

:::exercise[돌면서 올라가는 운동이 있는 공간의 군]
$D = \begin{pmatrix} -1 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$이라 하고, 실수 $c$에 대하여 $G_c$를 $(I, e_1)$, $(I, e_2)$, $(I, e_3)$, $(D, ce_3)$이 생성하는 $\operatorname{E}(3)$의 부분군이라 하자.

1. $G_0$과 $G_{1/2}$은 결정학적 군이고 평행이동 벡터의 군과 점군이 서로 같음을 보여라.
2. $G_{1/2}$에는 위수가 유한한 원소가 항등함수뿐임을 보이고, $G_0$과 $G_{1/2}$이 아핀 켤레가 아님을 보여라.
3. $G_{1/3}$은 $G_0$과 아핀 켤레임을 보여라.
:::

:::solution
$D^2 = I$, $De_3 = e_3$, $D\mathbb{Z}^3 = \mathbb{Z}^3$이고 $(D, ce_3)^2 = (I, 2ce_3)$이다.

**1.** $c$가 $0$이나 $\tfrac{1}{2}$이면
$$
\begin{aligned}
S_c = {}&\{(I, b) : b \in \mathbb{Z}^3\} \\
&\cup \{(D, b + ce_3) : b \in \mathbb{Z}^3\}
\end{aligned}
$$
은 부분군이다. $2c$가 정수이므로 둘째 꼴의 두 원소의 곱
$$
\begin{aligned}
&(D, b + ce_3)(D, b' + ce_3) \\
&\quad = (I,\ b + Db' + 2ce_3)
\end{aligned}
$$
이 첫째 꼴이고, 나머지 곱과 역원도 같은 방법으로 $S_c$에 든다. $S_c$는 네 생성원을 갖고, $S_c$의 원소는 모두 $(I, b)$이거나 $(I, b)(D, ce_3)$이므로 $G_c = S_c$이다. 따라서 두 군 모두 평행이동 벡터의 군은 $\mathbb{Z}^3$, 점군은 $\{I, D\}$이다. $\mathbb{Z}^3$은 격자이므로 둘은 결정학적 군이다.

**2.** $(I, b)$는 $b \ne 0$이면 위수가 무한하다([[euclidean-group|유클리드 군]]의 (7)). $b = (b_1, b_2, b_3) \in \mathbb{Z}^3$이면
$$
\begin{aligned}
&(D, b + \tfrac{1}{2}e_3)^2 \\
&\quad = (I, (0, 0, 2b_3 + 1))
\end{aligned}
$$
이고 $2b_3 + 1 \ne 0$이므로 이 제곱의 위수는 무한하다. 위수가 유한한 원소의 제곱은 위수가 유한하므로 $(D, b + \tfrac{1}{2}e_3)$의 위수도 무한하다. 따라서 $G_{1/2}$에서 위수가 유한한 것은 항등함수뿐이다. $G_0$에는 위수가 $2$인 $(D, 0)$이 있으므로 두 군은 동형이 아니다. [[isomorphic-crystallographic-groups|동형인 결정학적 군과 아핀 켤레]]의 (1)에 의해 아핀 켤레인 군은 동형이므로 두 군은 아핀 켤레가 아니다.

**3.** $(D, \tfrac{1}{3}e_3)^2 = (I, \tfrac{2}{3}e_3)$이므로 $G_{1/3}$은 $(I, e_3 - \tfrac{2}{3}e_3) = (I, \tfrac{1}{3}e_3)$을 갖고, 따라서 $(I, -\tfrac{1}{3}e_3)(D, \tfrac{1}{3}e_3) = (D, 0)$도 갖는다. 거꾸로 $(I, e_3)$과 $(D, \tfrac{1}{3}e_3)$은 $(I, \tfrac{1}{3}e_3)$과 $(D, 0)$의 곱으로 나타난다. 그러므로 $G_{1/3}$은
$$
(I, e_1),\ (I, e_2),\ (I, \tfrac{1}{3}e_3),\ (D, 0)
$$
이 생성한다.

$S = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & \tfrac{1}{3} \end{pmatrix}$이고 $\psi(x) = Sx$라 하자. $SDS^{-1} = D$이므로 $\psi$로 켤레하면 $(I, b)$는 $(I, Sb)$로, $(D, 0)$은 $(D, 0)$으로 간다. $G_0$의 네 생성원은 위의 네 원소로 옮겨지므로 $\psi G_0\psi^{-1} = G_{1/3}$이다. 반 칸 올라가는 것은 좌표를 바꾸어도 없앨 수 없지만, 삼분의 일 칸 올라가는 것은 숨은 평행이동을 드러낼 뿐이다.
:::

---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[윗줄이 같은 네 무늬]
$U = \{0, \tfrac{1}{4}\} + \mathbb{Z}$라 하자. 아랫줄 $D$가 다음과 같을 때 [[frieze-examples|두 줄의 점으로 만든 띠무늬]]의 도형 $\operatorname{Dots}(U, D)$의 대칭변환군의 종류를 구하라.

1. $D = \{\tfrac{1}{2}, \tfrac{3}{4}\} + \mathbb{Z}$
2. $D = \{\tfrac{3}{8}, \tfrac{5}{8}\} + \mathbb{Z}$
3. $D = \{\tfrac{1}{8}\} + \mathbb{Z}$
4. $D = \{0, \tfrac{1}{2}\} + \mathbb{Z}$
:::

:::solution
실수 $c$에 대하여 $B(c) = \{c, c + \tfrac{1}{4}\} + \mathbb{Z}$로 쓰자. $B(c) = B(c')$인 것은 정확히 $c - c' \in \mathbb{Z}$일 때이다. 정수 차이가 아닌데 같다면 $c - c' - \tfrac{1}{4}$과 $c + \tfrac{1}{4} - c'$이 모두 정수이고, 두 수의 차 $\tfrac{1}{2}$이 정수가 되기 때문이다. 또 실수 $u$에서
$$
\begin{aligned}
B(c) + u &= B(c + u), \\
-B(c) + u &= B(u - c - \tfrac{1}{4})
\end{aligned}
$$
이다. $U = B(0)$이고, 1의 $D$는 $B(\tfrac{1}{2})$, 2의 $D$는 $B(\tfrac{3}{8})$이다. 네 경우 모두 [[frieze-examples|두 줄의 점으로 만든 띠무늬]]의 (1)의 조건을 만족하므로 그 항목의 (i)과 (ii)로 대칭변환을 모두 찾는다. $U + u = U$인 것은 정확히 $u \in \mathbb{Z}$일 때이고 그때 $D + u = D$이므로, 네 경우 모두 $L_G = \mathbb{Z}e_1$이다. 그래서 [[classification-of-frieze-groups|띠무늬군의 분류]]의 네 물음에서 $a = e_1$, $R = M$이고, (i)의 $\varepsilon = -1$은 $-M$, (ii)의 $\varepsilon = 1$은 $M$, (ii)의 $\varepsilon = -1$은 $-I$이다.

$-U + u = B(u - \tfrac{1}{4})$이므로 $-U + u = U$인 것은 정확히 $u \in \tfrac{1}{4} + \mathbb{Z}$일 때이다. 이것을 (★)이라 하자.

**1.** $-D + u = B(u - \tfrac{3}{4})$이다.

- $-M$: (★)의 $u = \tfrac{1}{4}$에서 $-D + u = B(-\tfrac{1}{2}) = D$이므로 있다.
- $M$: $U + u = D$인 것은 $u \in \tfrac{1}{2} + \mathbb{Z}$일 때이고, 그때 $D + u = B(\tfrac{1}{2} + u) = U$이므로 있다. $u = 0$은 될 수 없으므로 $(M, ue_1)$은 모두 미끄럼 반사이다.
- $-I$: $u = \tfrac{3}{4}$이면 $-U + u = B(\tfrac{1}{2}) = D$이고 $-D + u = B(0) = U$이므로 있다.

네 물음의 답이 차례로 ○, ○, ○, ×이므로 종류는 $\mathrm{p2mg}$이다.

**2.** $-D + u = B(u - \tfrac{5}{8})$이다.

- $-M$: (★)의 $u$에서 $u - \tfrac{5}{8} \in -\tfrac{3}{8} + \mathbb{Z}$이다. $-\tfrac{3}{8} - \tfrac{3}{8} = -\tfrac{3}{4}$은 정수가 아니므로 $-D + u \ne D$이고, 없다.
- $M$: $U + u = D$이면 $u \in \tfrac{3}{8} + \mathbb{Z}$이고 $D + u = B(\tfrac{3}{4}) \ne U$이므로 없다.
- $-I$: $u = \tfrac{5}{8}$이면 $-U + u = B(\tfrac{3}{8}) = D$이고 $-D + u = B(0) = U$이므로 있다.

답이 ○, ×, ×, ×이므로 종류는 $\mathrm{p2}$이다.

**3.** $0 \le r < 1$인 점이 $U$에는 둘, $D$에는 하나이다. $\varepsilon U + u$에도 그런 점이 둘 있으므로 $\varepsilon U + u = D$인 $u$는 없고, $M$과 $-I$는 점군에 없다. (★)의 $u = \tfrac{1}{4}$에서 $-D + u$는 $-\tfrac{1}{8} + \tfrac{1}{4} = \tfrac{1}{8}$과 정수만큼 다른 수 전체, 곧 $D$이므로 $-M$은 있다. 답이 ×, ○, ×, ×이므로 종류는 $\mathrm{p1m1}$이다.

**4.** $D = \{\tfrac{k}{2} : k \in \mathbb{Z}\}$이고 $D + \tfrac{1}{2} = D$, $-D = D$이다. $U + \tfrac{1}{2} = B(\tfrac{1}{2}) \ne U$이다.

- $-M$: (★)의 $u$에서 $-D + u = D + \tfrac{1}{4}$이고 이것은 $\tfrac{1}{4}$을 갖지만 $D$는 갖지 않으므로 없다.
- $M$과 $-I$: $\varepsilon U + u = D$라 하자. 양변에 $\tfrac{1}{2}$을 더하면 $D + \tfrac{1}{2} = D$이므로 $\varepsilon U + \tfrac{1}{2} = \varepsilon U$이다. $\varepsilon$을 곱하면 $U + \tfrac{\varepsilon}{2} = U$인데 $\tfrac{\varepsilon}{2}$은 정수가 아니므로 불가능하다.

답이 모두 ×이므로 종류는 $\mathrm{p1}$이다. 윗줄이 같아도 아랫줄에 따라 네 종류가 나온다.
:::

:::exercise[제곱의 홀짝으로 거울 찾기]
$G$는 띠무늬군이고 $L_G = \mathbb{Z}a$이며 $R$은 $Ra = a$인 반사행렬이라 하자. $R \in P_G$라고 하자.

1. $\operatorname{lin}(g) = R$인 $g \in G$마다 $g^2 = (I, k_ga)$인 정수 $k_g$가 있고, $k_g$가 짝수인지 홀수인지는 $g$를 고르는 방법에 따르지 않음을 보여라.
2. $k_g$가 짝수인 것은 정확히 $\operatorname{lin}(g') = R$인 반사 $g' \in G$가 있을 때임을 보여라. $k_g$가 홀수일 때 $G$의 종류로 될 수 있는 것은 무엇인가?
:::

:::solution
**1.** $g = (R, b)$라 하자. [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (5)에 의해 $g^2 = (I, b + Rb)$이고, 이것은 $G$의 원소이므로 $b + Rb \in L_G$이다. 따라서 $b + Rb = k_ga$인 정수 $k_g$가 있고, $a \ne 0$이므로 하나뿐이다.

$g' = (R, b')$도 $G$의 원소이면 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (5)에 의해 $b' = b + la$인 정수 $l$이 있다. $Ra = a$이므로
$$
\begin{aligned}
b' + Rb' &= b + Rb + 2la \\
&= (k_g + 2l)a
\end{aligned}
$$
이다. 곧 $k_{g'} = k_g + 2l$이고 $k_g$와 홀짝이 같다.

**2.** 직교행렬 부분이 $R$인 $g'$이 반사인 것은 정확히 $g'$의 고정 방향 성분이 $0$일 때이고(행렬로 적은 평면의 강체 운동의 (4)), 그 (5)에 의해 정확히 $k_{g'} = 0$일 때이다. 그런 $g' \in G$가 있으면 $0$이 짝수이므로 1에 의해 $k_g$는 짝수이다. 거꾸로 $k_g = 2j$가 짝수이면 $g' = (I, -ja)g \in G$이고, 1의 계산에서 $l = -j$인 경우이므로 $k_{g'} = 2j - 2j = 0$이다. 따라서 $g'$은 반사이다.

$k_g$가 홀수이면 [[classification-of-frieze-groups|띠무늬군의 분류]]의 네 물음에서 (다)의 답은 "예", (라)의 답은 "아니오"이다. 그 항목의 (3)의 표에서 그런 줄은 $\mathrm{p11g}$와 $\mathrm{p2mg}$뿐이다. 두 종류 모두 $R \in P_G$이고 (라)의 답이 "아니오"이므로 실제로 $k_g$가 홀수이다.
:::

:::exercise[대각선 방향의 띠]
$W = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이고 $g = (W, (1, 0))$이라 하자.

1. $g$가 생성하는 군은 띠무늬군임을 보이고 종류를 구하라.
2. $h = (-I, (\tfrac{1}{2}, -\tfrac{1}{2}))$이라 하자. $g$와 $h$가 생성하는 군은 띠무늬군임을 보이고 종류를 구하라.
3. $g$와 $(-I, 0)$이 생성하는 군은 띠무늬군이 아님을 보여라.
:::

:::solution
$c = (\tfrac{1}{2}, \tfrac{1}{2})$이라 하면 $Wc = c$이다. $p = (\tfrac{1}{4}, -\tfrac{1}{4})$로 원점을 옮긴다. 곧 $(I, -p)$로 켤레하면 [[euclidean-group|유클리드 군]]의 (4)에 의해 $(A, b)$는 $(A, b - p + Ap)$로 간다. $-p + Wp = (-\tfrac{1}{2}, \tfrac{1}{2})$이므로 $g$는 $(W, c)$로 가고, $-p - p = (-\tfrac{1}{2}, \tfrac{1}{2})$이므로 $h$는 $(-I, 0)$으로 간다. 평행이동으로 켤레한 군은 닮음 켤레이므로 띠무늬군인지와 그 종류는 달라지지 않는다([[frieze-group|띠무늬군]]의 (2), [[classification-of-frieze-groups|띠무늬군의 분류]]의 (4)).

**1.** $Wc = c$이므로 정수 $j$에서 $(W, c)^j = (W^j, jc)$이다. 옮긴 군은
$$
\{(I, 2kc), (W, (2k + 1)c) : k \in \mathbb{Z}\}
$$
이고 평행이동 벡터의 군은 $\mathbb{Z}(2c) = \mathbb{Z}(1, 1)$이다. 띠무늬군의 (1)에 의해 띠무늬군이다. $a = (1, 1)$이고 $R = W$이다. $-I$와 $-W$는 점군에 없고 $W$는 있다. $(W, (2k + 1)c)$의 고정 방향 성분은 $(2k + 1)c \ne 0$이므로 반사가 아니다. 네 물음의 답이 ×, ×, ○, ×이므로 종류는 $\mathrm{p11g}$이다.

**2.** 옮긴 군은 $(W, c)$와 $(-I, 0)$이 생성한다.
$$
\begin{aligned}
S = {}&\{(\pm I, 2kc) : k \in \mathbb{Z}\} \\
&\cup \{(\pm W, (2k + 1)c) : k \in \mathbb{Z}\}
\end{aligned}
$$
이라 하자. $\pm I$와 $\pm W$는 $c$를 $c$나 $-c$로 보내므로, 두 원소의 곱의 벡터는 두 벡터의 계수를 부호만 바꾸어 더한 것이다. 계수의 홀짝은 부호에 따르지 않으므로 $S$는 곱과 역원에 닫혀 있는 부분군이다. $S$는 두 생성원을 갖고, 거꾸로 $(W, c)^2 = (I, 2c)$이며 $S$의 원소는 모두 $(I, 2kc)$에 $(I, 0)$, $(-I, 0)$, $(W, c)$, $(W, c)(-I, 0) = (-W, c)$ 가운데 하나를 곱한 것이다. 따라서 옮긴 군은 $S$이다.

평행이동 벡터의 군은 $\mathbb{Z}(1, 1)$이므로 띠무늬군이고, $R = W$이다. $-I$, $-W$, $W$가 모두 점군에 있고, $W$에 딸린 벡터는 $(2k + 1)c \ne 0$이므로 $W$에 대한 반사는 없다. 답이 ○, ○, ○, ×이므로 종류는 $\mathrm{p2mg}$이다.

**3.** 생성하는 군을 $H$라 하자. $g^2 = (I, (1, 0) + (0, 1)) = (I, (1, 1))$이다. 또 $f = (-I, 0)g = (-W, (-1, 0))$이고
$$
\begin{aligned}
f^2 &= (I,\ (-1, 0) + (0, 1)) \\
&= (I, (-1, 1))
\end{aligned}
$$
이다. $L_H$에 일차독립인 $(1, 1)$과 $(-1, 1)$이 있으므로 $L_H$는 한 벡터의 정수배 전체가 아니다. 띠무늬군의 (1)에 의해 $H$는 띠무늬군이 아니다. 2의 $h$의 중심 $p$는 미끄럼 반사 $g$의 축 $x_1 - x_2 = \tfrac{1}{2}$ 위에 있고, 원점은 그 위에 있지 않다는 것이 차이이다.
:::

:::exercise[거울 하나와 반 바퀴 회전 하나]
$W$는 $\mathbb{R}^2$의 직선이고 $q \in \mathbb{R}^2$이라 하자. $x$는 $W$에 대한 반사, $y$는 $q$를 중심으로 하는 180도 회전이다. $G$는 $x$와 $y$가 생성하는 군이다.

1. $q \in W$이면 $G$는 원소가 $4$개인 유한군임을 보여라.
2. $q \notin W$이면 $G$는 종류가 $\mathrm{p2mg}$인 띠무늬군임을 보이고, $L_G = \mathbb{Z}a$인 $a$의 길이를 $q$에서 $W$까지의 거리로 나타내어라.
:::

:::solution
$(I, -q)$로 켤레하면 $q$는 원점으로, $W$는 원점까지의 거리가 같은 직선으로 옮겨지고, $L_G$는 그대로이다. 군의 원소의 개수와 띠무늬군의 종류도 달라지지 않으므로 처음부터 $q = 0$이라 하자. 그러면 $y = (-I, 0)$이다. $W = \{z : \langle z, u \rangle = d\}$인 단위벡터 $u$와 실수 $d \ge 0$이 있고, $d$는 $0$에서 $W$까지의 거리이다. $N$을 $Nu = -u$이고 $u$에 수직인 벡터를 고정하는 반사행렬이라 하자. $(N, 2du)$는 $z \in W$, 곧 $\langle z, u \rangle = d$인 $z$를 고정한다. $z = du + z'$, $\langle z', u \rangle = 0$으로 쓰면 $Nz + 2du = -du + z' + 2du = z$이기 때문이다. $\det N = -1$이므로 [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (4)에 의해 이것은 $W$에 대한 반사이고, $x = (N, 2du)$이다.

**1.** $d = 0$이면 $x = (N, 0)$이고 $xy = yx = (-N, 0)$이다. $G = \{(\pm I, 0), (\pm N, 0)\}$이고 원소는 $4$개이다.

**2.** $d > 0$이다. $a = 4du$로 두면 $x = (N, \tfrac{1}{2}a)$이고 $N$, $-N$, $-I$는 $a$를 $a$나 $-a$로 보낸다.
$$
\begin{aligned}
S = {}&\{(\pm I, ka) : k \in \mathbb{Z}\} \\
&\cup \{(\pm N, (k + \tfrac{1}{2})a) : k \in \mathbb{Z}\}
\end{aligned}
$$
이라 하자. 두 원소를 곱하면 벡터는 $a$의 두 계수를 부호만 바꾸어 더한 것이고, 계수가 정수인지 정수에 $\tfrac{1}{2}$을 더한 수인지는 직교행렬 부분이 $\pm I$인지 $\pm N$인지와 맞는다. 역원도 같다. 따라서 $S$는 부분군이고 $x$, $y$를 가지므로 $G \subseteq S$이다. 거꾸로 $xy = (-N, \tfrac{1}{2}a)$이고 $-Na = a$이므로 $(xy)^2 = (I, a)$이다. $S$의 원소는 모두 $(I, ka)$에 $(I, 0)$, $y$, $x$, $xy$ 가운데 하나를 곱한 것이므로 $G = S$이다.

$L_G = \mathbb{Z}a$이고 $a \ne 0$이므로 [[frieze-group|띠무늬군]]의 (1)에 의해 $G$는 띠무늬군이다. $-N$이 $a$를 고정하므로 [[classification-of-frieze-groups|띠무늬군의 분류]]의 $R$은 $-N$이다. 점군은 $\{I, -I, N, -N\}$이므로 (가), (나), (다)의 답은 "예"이다. 직교행렬 부분이 $R = -N$인 원소는 $(-N, (k + \tfrac{1}{2})a)$이고 고정 방향 성분이 $(k + \tfrac{1}{2})a \ne 0$이므로 반사가 아니다. (라)의 답은 "아니오"이고 종류는 $\mathrm{p2mg}$이다. $\lVert a \rVert = 4d$, 곧 $q$에서 $W$까지의 거리의 네 배이다.
:::

:::exercise[위수가 2 인 원소로 가르기]
띠무늬군 $G$에서 위수가 $2$인 원소 전체의 집합을 $E_G$라 하자.

1. 일곱 종류마다 $E_G$가 공집합인지, 원소가 하나인지, 무한집합인지 정하여라.
2. $E_G$에 서로 다르고 교환하는 두 원소가 있는 종류를 모두 찾아라.
3. 두 띠무늬군 $G$, $G'$이 동형인 것은 정확히 1과 2의 물음에 대한 답이 같을 때임을 보여라.
:::

:::solution
닮음 켤레인 두 군은 $\psi$로 켤레하는 함수로 동형이고, 동형사상은 원소의 위수와 두 원소가 교환하는지를 보존한다. 그래서 [[classification-of-frieze-groups|띠무늬군의 분류]]의 (2)에 의해 표의 일곱 군만 보면 된다.

**1.** [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (6)에 의해 위수가 $2$인 원소는 직교행렬 부분이 $-I$인 것과, 행렬식이 $-1$이고 $Ab = -b$인 $(A, b)$뿐이다. $(-I, ce_1)$은 모두 위수가 $2$이다. $(-M)(ce_1) = -ce_1$이므로 $(-M, ce_1)$도 모두 위수가 $2$이다. $M(ce_1) = ce_1$이므로 $(M, ce_1)$의 위수가 $2$인 것은 $c = 0$일 때뿐이다. 표에서 읽으면 다음과 같다.

- $\mathrm{p1}$, $\mathrm{p11g}$: $E_G = \emptyset$이다. $\mathrm{p11g}$에서 $M$에 딸린 $c$는 $k + \tfrac{1}{2} \ne 0$이다.
- $\mathrm{p11m}$: $E_G = \{(M, 0)\}$이고 원소가 하나이다.
- $\mathrm{p1m1}$, $\mathrm{p2}$, $\mathrm{p2mg}$, $\mathrm{p2mm}$: $-I$나 $-M$에 딸린 원소가 정수 $k$마다 있으므로 $E_G$는 무한집합이다.

**2.** $\mathrm{p2mm}$에서 $(M, 0)$과 $(-I, 0)$은 위수가 $2$이고 서로 다르며 교환한다. $\mathrm{p1}$, $\mathrm{p11g}$, $\mathrm{p11m}$에는 위수가 $2$인 원소가 둘 이상 있지 않다. $\mathrm{p1m1}$, $\mathrm{p2}$, $\mathrm{p2mg}$는 [[frieze-groups-as-abstract-groups|추상군으로 본 띠무늬군]]의 (3)에 의해 $\operatorname{D}_\infty$와 동형이다. [[infinite-dihedral-group|무한 이면체군]]의 (2)와 (3)에 의해 $\operatorname{D}_\infty$에서 위수가 $2$인 원소는 $\tau^k\sigma$뿐이고
$$
\begin{aligned}
(\tau^k\sigma)(\tau^l\sigma) &= \tau^{k-l}, \\
(\tau^l\sigma)(\tau^k\sigma) &= \tau^{l-k}
\end{aligned}
$$
이다. $\tau$의 위수가 무한하므로 두 곱이 같은 것은 $k - l = l - k$, 곧 $k = l$일 때뿐이다. 따라서 답은 $\mathrm{p2mm}$ 하나이다.

**3.** 동형이면 두 물음의 답이 같다. 거꾸로 답이 같다고 하자. 1과 2에 의해 답이 같은 종류를 모으면
$$
\begin{aligned}
&\{\mathrm{p1}, \mathrm{p11g}\}, \quad \{\mathrm{p11m}\}, \\
&\{\mathrm{p1m1}, \mathrm{p2}, \mathrm{p2mg}\}, \\
&\{\mathrm{p2mm}\}
\end{aligned}
$$
이고, 이것은 추상군으로 본 띠무늬군의 (5)의 네 묶음이다. 그 항목에 의해 같은 묶음에 드는 종류의 두 군은 동형이다.
:::

:::exercise[띠무늬군 안의 띠무늬군]
1. $\mathrm{p2mm}$은 일곱 종류 모두를 부분군으로 가짐을 보여라. 곧 종류마다 $\mathrm{p2mm}$의 부분군으로서 그 종류의 띠무늬군인 것을 하나씩 들어라.
2. $\mathrm{p2mg}$의 부분군인 띠무늬군의 종류로 나타나는 것을 모두 구하라.
:::

:::solution
**1.** $\mathrm{p2mm} = \{(A, ke_1) : A \in \{I, -I, M, -M\},\ k \in \mathbb{Z}\}$이다. $Q$가 $\{I, -I, M, -M\}$의 부분군이면 $\{(A, ke_1) : A \in Q,\ k \in \mathbb{Z}\}$는 [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (5)를 $\operatorname{lin}$에 쓴 부분군이다. $Q$가 $\{I\}$, $\{I, M\}$, $\{I, -M\}$, $\{I, -I\}$, $\{I, -I, M, -M\}$일 때 이 부분군은 [[classification-of-frieze-groups|띠무늬군의 분류]]의 표의 $\mathrm{p1}$, $\mathrm{p11m}$, $\mathrm{p1m1}$, $\mathrm{p2}$, $\mathrm{p2mm}$ 자신이다.

나머지 둘은 평행이동을 두 칸 단위로 줄여 만든다. $\psi(x) = 2x$로 표의 $\mathrm{p11g}$와 $\mathrm{p2mg}$를 켤레하면 벡터가 모두 두 배가 되어
$$
\begin{aligned}
&\{(I, 2ke_1), (M, (2k + 1)e_1) : k \in \mathbb{Z}\}, \\
&\{(\pm I, 2ke_1), \\
&\ (\pm M, (2k + 1)e_1) : k \in \mathbb{Z}\}
\end{aligned}
$$
이다. 두 군은 $\mathrm{p11g}$, $\mathrm{p2mg}$와 닮음 켤레이므로 종류가 각각 $\mathrm{p11g}$, $\mathrm{p2mg}$이고, 벡터가 모두 $e_1$의 정수배이므로 $\mathrm{p2mm}$의 부분군이다.

**2.** 답은 $\mathrm{p1}$, $\mathrm{p11g}$, $\mathrm{p1m1}$, $\mathrm{p2}$, $\mathrm{p2mg}$의 다섯이다.

*나타난다.* $G = \mathrm{p2mg}$이고 $Q$가 $\{I\}$, $\{I, M\}$, $\{I, -M\}$, $\{I, -I\}$, $\{I, -I, M, -M\}$일 때, $\operatorname{lin}(g) \in Q$인 $g \in G$ 전체는 부분군이고 평행이동 벡터의 군은 $\mathbb{Z}e_1$이다. $a = e_1$, $R = M$으로 네 물음에 답한다. $M$에 딸린 벡터는 $(k + \tfrac{1}{2})e_1 \ne 0$이므로 (라)의 답은 언제나 "아니오"이고, (가), (나), (다)의 답은 $-I$, $-M$, $M$이 $Q$에 드는지이다. 표에서 읽으면 종류는 차례로 $\mathrm{p1}$, $\mathrm{p11g}$, $\mathrm{p1m1}$, $\mathrm{p2}$, $\mathrm{p2mg}$이다.

*더는 없다.* $H$가 $\mathrm{p2mg}$의 부분군인 띠무늬군이라 하자. $L_H \subseteq \mathbb{Z}e_1$이므로 $L_H = \mathbb{Z}(ke_1)$인 정수 $k \ne 0$이 있고, $ke_1$을 고정하는 반사행렬은 $M$이다. $\mathrm{p2mg}$에서 직교행렬 부분이 $M$인 원소는 모두 미끄럼 반사이므로 $H$에도 $M$에 대한 반사가 없다. (라)의 답이 "아니오"이므로 $H$의 종류는 $\mathrm{p11m}$도 $\mathrm{p2mm}$도 아니다.
:::

:::exercise[나란한 세 거울]
$r$은 $0 < r < 1$인 실수이고, 세 직선 $x_1 = 0$, $x_1 = r$, $x_1 = 1$에 대한 반사가 생성하는 군을 $G_r$라 하자.

1. $G_r$가 띠무늬군인 것은 정확히 $r$이 유리수일 때이고, 그때 종류는 $\mathrm{p1m1}$임을 보여라.
2. $r = \tfrac{2}{5}$일 때 $L_{G_r}$를 구하라.
:::

:::solution
$M$은 [[frieze-group|띠무늬군]]의 것이다. 직선 $x_1 = c$에 대한 반사는 $(x_1, x_2)$를 $(2c - x_1, x_2)$로 보내므로 $(-M, 2ce_1)$이다. 따라서 $G_r$는 $(-M, 0)$, $(-M, 2re_1)$, $(-M, 2e_1)$이 생성한다. $\Lambda = \{2k + 2lr : k, l \in \mathbb{Z}\}$라 하면
$$
\begin{aligned}
G_r = \{&(A, ce_1) : \\
&A \in \{I, -M\},\ c \in \Lambda\}
\end{aligned}
$$
이다. 오른쪽 집합은 $-M(ce_1) = -ce_1$이고 $\Lambda$가 덧셈과 부호 바꾸기에 닫혀 있으므로 부분군이며 세 생성원을 갖는다. 거꾸로 $(-M, 2ce_1)(-M, 0) = (I, 2ce_1)$이므로 $(I, 2e_1)$과 $(I, 2re_1)$이 $G_r$에 있고, 이들과 $(-M, 0)$의 곱으로 오른쪽 집합의 원소를 모두 얻는다. 특히 $L_{G_r} = \{ce_1 : c \in \Lambda\}$이다.

**1.** *$G_r$가 띠무늬군이면.* 띠무늬군의 (1)에 의해 $L_{G_r} = \mathbb{Z}a$인 $a \ne 0$이 있다. $2e_1$과 $2re_1$이 $L_{G_r}$에 있으므로 $2e_1 = ma$, $2re_1 = na$인 정수 $m$, $n$이 있고 $m \ne 0$이다. $a = \tfrac{2}{m}e_1$이므로 $2r = \tfrac{2n}{m}$, 곧 $r = \tfrac{n}{m}$은 유리수이다.

*$r$이 유리수이면.* $r = \tfrac{n}{m}$인 정수 $n$과 자연수 $m$을 잡자. $2k + 2lr = \tfrac{2}{m}(km + ln)$이므로 $\Lambda$의 원소는 모두 $\tfrac{2}{m}$의 정수배이다. $0$이 아닌 $\Lambda$의 원소의 절댓값은 $\tfrac{2}{m}$ 이상이므로 [[discrete-subgroup-has-basis|이산 부분군의 기저]]의 (1)에 의해 $L_{G_r}$는 이산 부분군이다. $P_{G_r} = \{I, -M\}$은 유한군이므로 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (7)에 의해 $G_r$는 이산이다. $L_{G_r}$의 생성은 $\{te_1 : t \in \mathbb{R}\}$이고 차원이 $1$이므로 평행이동 계수는 $1$이고, $G_r$는 띠무늬군이다. $L_{G_r} = \mathbb{Z}a$인 $a$는 $e_1$의 실수배이므로 $R = M$이다. $P_{G_r} = \{I, -M\}$이므로 [[classification-of-frieze-groups|띠무늬군의 분류]]의 네 물음에 대한 답은 ×, ○, ×, ×이고 종류는 $\mathrm{p1m1}$이다.

**2.** 1에서 $m = 5$이므로 $\Lambda$의 원소는 모두 $\tfrac{2}{5}$의 정수배이다. $2r = \tfrac{4}{5}$이고 $2 - 2 \cdot \tfrac{4}{5} = \tfrac{2}{5} \in \Lambda$이므로 $\tfrac{2}{5}$의 정수배는 모두 $\Lambda$에 든다. 따라서 $L_{G_r} = \mathbb{Z}(\tfrac{2}{5}e_1)$이다. 거울 셋만 놓았지만 군에는 $x_1 = \tfrac{k}{5}$인 거울이 모두 있다. $r$이 무리수이면 $L_{G_r}$는 한 벡터의 정수배 전체가 아니다.
:::

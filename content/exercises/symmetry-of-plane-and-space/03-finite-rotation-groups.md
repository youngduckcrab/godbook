---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[정팔면체 회전군의 두 원소]
$\mathbb{R}^3$에서 $g(x) = (x_2, x_1, -x_3)$, $h(x) = (x_3, x_2, -x_1)$로 정한 두 행렬 $g$, $h$를 생각하자. $v_1, \dots, v_4$는 [[tetrahedral-rotation-group|정사면체 회전군]]의 것이다.

1. $g$, $h \in \mathrm{Os}$임을 보이고, 두 회전의 축과 위수를 구하라.
2. [[octahedral-rotation-group|정팔면체 회전군]]의 (4)의 동형사상으로 $g$, $h$, $gh$에 대응하는 $S_4$의 원소를 구하라.
3. $gh$의 축과 위수를 구하라. $gh$는 $\mathrm{Ts}$의 원소인가?
:::

:::solution
**1.** $g$는 $e_1$을 $e_2$로, $e_2$를 $e_1$로, $e_3$을 $-e_3$으로 보내고, $h$는 $e_1$을 $-e_3$으로, $e_2$를 $e_2$로, $e_3$을 $e_1$로 보낸다. 둘 다 정팔면체 회전군의 (1)의 꼴이므로 직교행렬이고 $X_O$를 자기 자신으로 옮긴다. 행렬식을 계산하면
$$
\begin{aligned}
\det \begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & -1 \end{pmatrix} &= 1, \\
\det \begin{pmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ -1 & 0 & 0 \end{pmatrix} &= 1
\end{aligned}
$$
이므로 $g$, $h \in \mathrm{Os}$이다.

$g(1, 1, 0) = (1, 1, 0)$이고 $g \ne I$이므로 $g$의 축은 $(1, 1, 0)$ 방향이다. $g^2 = I$이므로 $g$의 위수는 $2$이고 $g$는 반바퀴 회전이다. $h$의 행렬은 [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (7)의 $\operatorname{Rot}(e_2, \theta)$에서 $\theta = \tfrac\pi2$로 둔 것이다. 따라서 축은 $e_2$ 방향이고 위수는 $4$이다.

**2.** $v_1 = (1, 1, 1)$, $v_2 = (1, -1, -1)$, $v_3 = (-1, 1, -1)$, $v_4 = (-1, -1, 1)$에서의 값은 다음과 같다. 예를 들어 $gv_1 = (1, 1, -1) = -v_4$이고 $hv_2 = (-1, -1, -1) = -v_1$이다.

| $x$ | $gx$ | $hx$ |
|---|---|---|
| $v_1$ | $-v_4$ | $-v_4$ |
| $v_2$ | $-v_2$ | $-v_1$ |
| $v_3$ | $-v_3$ | $-v_2$ |
| $v_4$ | $-v_1$ | $-v_3$ |

부호를 잊으면 $g$에는 $1$과 $4$를 맞바꾸는 호환 $(1\ 4)$가, $h$에는 $1 \to 4 \to 3 \to 2 \to 1$인 순환치환 $(1\ 4\ 3\ 2)$가 대응한다. 동형사상이므로 $gh$에는 $h$의 것을 먼저 하고 $g$의 것을 하는 치환이 대응한다. $1 \to 4 \to 1$, $2 \to 1 \to 4$, $3 \to 2 \to 2$, $4 \to 3 \to 3$이므로 그것은 $(2\ 4\ 3)$이다.

**3.** $gh(x) = g(x_3, x_2, -x_1) = (x_2, x_3, x_1)$이다. $gh$는 $v_1$을 고정하고 $I$가 아니므로 축은 $v_1$ 방향이다. $(gh)^2(x) = (x_3, x_1, x_2)$이고 $(gh)^3 = I$이므로 위수는 $3$이다. $gh$는 정사면체 회전군의 $P$의 역원이고, $P \in \mathrm{Ts}$이므로(정사면체 회전군의 (3)) $gh \in \mathrm{Ts}$이다. $g$와 $h$는 위수가 $2$이면서 축이 좌표축이 아니거나 위수가 $4$이므로 $\mathrm{Ts}$의 원소가 아니지만, 곱은 $\mathrm{Ts}$의 원소이다.
:::

:::exercise[두 반바퀴 회전이 만드는 군]
$0 < \alpha < \pi$이고 $a = (\cos\alpha, \sin\alpha, 0)$이라 하자. $s = \operatorname{Rot}(e_1, \pi)$, $t = \operatorname{Rot}(a, \pi)$라 하고, $s$와 $t$를 모두 품는 $\operatorname{SO}(3)$의 부분군 가운데 가장 작은 것을 $G$라 하자.

1. $ts = \operatorname{Rot}(e_3, 2\alpha)$임을 보여라.
2. $st = ts$인 것은 정확히 $\alpha = \tfrac\pi2$일 때임을 보여라.
3. $m$, $n$이 서로소인 자연수이고 $\alpha = \tfrac{m}{n}\pi$이면 $G = \mathrm{Ds}_n$임을 보여라.
4. $\alpha/\pi$가 무리수이면 $G$는 무한군임을 보여라.
:::

:::solution
"세우기의 성질"은 [[cyclic-and-dihedral-rotation-groups|공간의 순환 회전군과 이면체 회전군]]의 (1)을 가리킨다.

**1.** 세우기의 성질에 의해 $s = \operatorname{Rf}(0)^{\uparrow}$, $t = \operatorname{Rf}(2\alpha)^{\uparrow}$이고, 세우기는 준동형이다. [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (2)에 의해
$$
\begin{aligned}
ts &= \bigl(\operatorname{Rf}(2\alpha)\operatorname{Rf}(0)\bigr)^{\uparrow} = \operatorname{Rt}(2\alpha)^{\uparrow} \\
&= \operatorname{Rot}(e_3, 2\alpha)
\end{aligned}
$$
이다.

**2.** $s^2 = t^2 = I$이므로 $st = (ts)^{-1} = \operatorname{Rot}(e_3, -2\alpha)$이다. [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (5)의 (iii)에 의해 $st = ts$인 것은 정확히 $4\alpha \in 2\pi\mathbb{Z}$일 때이고, $0 < \alpha < \pi$에서는 $\alpha = \tfrac\pi2$뿐이다.

**3.** $0 < \alpha < \pi$이므로 $0 < m < n$이고 $n \ge 2$이다. $s = \operatorname{Rot}(a_0, \pi)$이고 $t = \operatorname{Rot}(a_m, \pi)$이므로 둘 다 $\mathrm{Ds}_n$의 원소이다. $\mathrm{Ds}_n$은 군이므로 $G \subseteq \mathrm{Ds}_n$이다.

거꾸로 $r = ts = \operatorname{Rot}(e_3, \tfrac{2\pi m}{n}) \in G$이다. $r^k = I$인 것은 $\tfrac{2\pi mk}{n} \in 2\pi\mathbb{Z}$, 곧 $n \mid mk$인 것과 같고, $\gcd(m, n) = 1$이므로 이것은 $n \mid k$와 같다([[coprime-divides-product|서로소인 수가 곱을 나눌 때]]). 따라서 $r$의 위수는 $n$이고, $I, r, \dots, r^{n-1}$은 원소가 $n$개인 $\mathrm{Cs}_n$의 서로 다른 원소 $n$개이다. 그러므로 $\mathrm{Cs}_n \subseteq G$이다. $s \notin \mathrm{Cs}_n$이므로 $\{cs : c \in \mathrm{Cs}_n\}$은 $\mathrm{Cs}_n$과 겹치지 않는 $G$의 원소 $n$개이고, $|G| \ge 2n = |\mathrm{Ds}_n|$이다. 따라서 $G = \mathrm{Ds}_n$이다.

**4.** $k$가 자연수이고 $(ts)^k = I$이면 $2k\alpha \in 2\pi\mathbb{Z}$이므로 $\alpha/\pi$는 분모가 $k$인 유리수이다. $\alpha/\pi$가 무리수이면 그런 $k$가 없으므로 $ts$의 위수는 무한하고, 유한군의 원소의 위수는 유한하므로([[order-of-an-element|원소의 위수]]의 (6)) $G$는 무한군이다.
:::

:::exercise[회전극을 반대쪽으로 보내는 회전]
$G$는 $\operatorname{SO}(3)$의 유한한 부분군이고 $p$는 단위벡터이다.

1. $g \in \operatorname{SO}(3)$이고 $gp = -p$이면, $g$는 축이 $p$에 수직인 반바퀴 회전임을 보여라.
2. $|G|$가 홀수이면 $p$와 $-p$는 같은 궤도에 들지 않음을 보여라.
3. $G$가 $\mathrm{Os}$나 $\mathrm{Is}$이면 모든 회전극 $p$에서 $-p$가 $p$의 궤도에 듦을 보여라. $G = \mathrm{Ts}$이면 어떤가?
:::

:::solution
**1.** $gp = -p \ne p$이므로 $g \ne I$이다. [[euler-rotation-theorem|회전축 정리]]의 (1)과 (2)에 의해 $g = \operatorname{Rot}(u, \theta)$이고 $gu = u$인 단위벡터 $u$가 있다. $g$는 내적을 보존하므로
$$
\langle u, p \rangle = \langle gu, gp \rangle = -\langle u, p \rangle
$$
이고 $\langle u, p \rangle = 0$이다. [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (2)에 의해 $gp = (\cos\theta)p + (\sin\theta)(u \times p)$이다. $u \times p$는 $p$에 수직이므로 양변을 $p$와 내적하면 $-1 = \cos\theta$이다. 따라서 $g = \operatorname{Rot}(u, \pi)$이다.

**2.** $p$와 $-p$가 같은 궤도에 들면 $gp = -p$인 $g \in G$가 있고, 1에 의해 $g$의 위수는 $2$이다. [[order-divides-group-order|위수는 군의 위수를 나눈다]]의 (1)에 의해 $2 \mid |G|$이므로 $|G|$는 짝수이다.

**3.** $\mathrm{Os}$와 $\mathrm{Is}$의 회전극의 형은 $(2, 3, 4)$와 $(2, 3, 5)$이다([[classification-of-finite-rotation-groups|유한 회전군의 분류]]의 표). 어느 쪽에서나 서로 다른 궤도에 드는 회전극의 위수가 서로 다르다. $p$와 $-p$는 위수가 같은 회전극이므로([[poles-of-a-rotation-group|유한 회전군의 회전극]]의 (2)) 같은 궤도에 든다.

$\mathrm{Ts}$의 형은 $(2, 3, 3)$이어서 위수가 $3$인 궤도가 둘이다. [[tetrahedral-rotation-group|정사면체 회전군]]의 (4)에 의해 위수가 $2$인 회전극 $\pm e_i$에서는 $p$와 $-p$가 같은 궤도에 든다. 위수가 $3$인 회전극에서는 두 궤도가 $\tfrac{1}{\sqrt3}v_i$ 넷과 $-\tfrac{1}{\sqrt3}v_i$ 넷이므로 $p$와 $-p$가 서로 다른 궤도에 든다. $|\mathrm{Ts}| = 12$는 짝수이므로, 2의 역은 성립하지 않는다.
:::

:::exercise[원소의 위수와 교환으로 가려내기]
$G$는 $\operatorname{SO}(3)$의 유한한 부분군이다. 다음을 보여라. "켤레"는 $\operatorname{SO}(3)$에서의 켤레를 뜻한다.

1. $G$가 아벨군인 것은 정확히 $G$가 어떤 $\mathrm{Cs}_n$과 켤레이거나 $\mathrm{Ds}_2$와 켤레일 때이다.
2. $G$의 모든 원소의 위수가 $3$ 이하인 것은 정확히 $G$가 $\mathrm{Cs}_1$, $\mathrm{Cs}_2$, $\mathrm{Cs}_3$, $\mathrm{Ds}_2$, $\mathrm{Ds}_3$, $\mathrm{Ts}$ 가운데 하나와 켤레일 때이다.
3. $G$에 위수가 $2$인 원소가 많아야 하나이면 $G$는 순환군이다.
:::

:::solution
[[classification-of-finite-rotation-groups|유한 회전군의 분류]]의 (1)에 의해 $G$는 표준 회전군 하나와 켤레이다. 아벨군인지, 순환군인지, 위수가 $k$인 원소가 몇 개인지는 켤레인 군에서 같으므로 표준 회전군마다 확인하면 된다. $\mathrm{Cs}_n$과 $\mathrm{Ds}_n$의 원소는 [[cyclic-and-dihedral-rotation-groups|공간의 순환 회전군과 이면체 회전군]]의 (2)를 쓴다.

**1.** $\mathrm{Cs}_n$은 순환군이므로 아벨군이고, $\mathrm{Ds}_2$의 원소는 대각행렬이므로 서로 교환된다. 나머지는 아벨군이 아니다.

- $n \ge 3$일 때 $\mathrm{Ds}_n$에서 $r = \operatorname{Rot}(e_3, \tfrac{2\pi}{n})$, $s = \operatorname{Rot}(e_1, \pi)$라 하면 $se_3 = -e_3$이다. [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (6)과 (5)에 의해 $srs^{-1} = \operatorname{Rot}(-e_3, \tfrac{2\pi}{n}) = r^{-1}$이고, $r^2 \ne I$이므로 $r^{-1} \ne r$이다. 따라서 $sr \ne rs$이다.
- $\mathrm{Ts}$의 원소 $D = \operatorname{diag}(1, -1, -1)$과 $P$를 보면 $DP$는 $x$를 $(x_3, -x_1, -x_2)$로, $PD$는 $x$를 $(-x_3, x_1, -x_2)$로 보내므로 $DP \ne PD$이다. $\mathrm{Ts}$는 $\mathrm{Os}$와 $\mathrm{Is}$의 부분군이므로([[octahedral-rotation-group|정팔면체 회전군]]의 (3), [[icosahedral-rotation-group|정이십면체 회전군]]의 (2)) 두 군도 아벨군이 아니다.

**2.** $\mathrm{Cs}_n$에는 위수가 $n$인 원소가 있고, 모든 원소의 위수는 $n$을 나눈다. 따라서 $\mathrm{Cs}_n$은 $n \le 3$일 때만 조건을 만족한다. $\mathrm{Ds}_n$의 원소는 $\mathrm{Cs}_n$의 원소이거나 위수가 $2$이므로 역시 $n \le 3$일 때만 만족한다. $\mathrm{Ts}$의 원소의 위수는 $1$, $2$, $3$이다([[tetrahedral-rotation-group|정사면체 회전군]]의 (3)). $\mathrm{Os}$에는 위수가 $4$인 회전극이 있으므로 위수가 $4$인 원소가 있고([[poles-of-a-rotation-group|유한 회전군의 회전극]]의 (1)), $\mathrm{Is}$에는 위수가 $5$인 원소가 있다. 두 군은 조건을 만족하지 않는다.

**3.** 순환군이 아닌 표준 회전군에 위수가 $2$인 원소가 둘 이상 있음을 보이면 된다. $\mathrm{Ds}_n$($n \ge 2$)에는 $\mathrm{Cs}_n$에 들지 않는 위수 $2$인 원소가 $n$개 있다. $\mathrm{Ts}$에는 $\mathrm{Ds}_2$의 세 원소가 있고, $\mathrm{Os}$와 $\mathrm{Is}$는 $\mathrm{Ts}$를 포함한다. 따라서 위수가 $2$인 원소가 많아야 하나이면 $G$는 어떤 $\mathrm{Cs}_n$과 켤레이고 순환군이다.
:::

:::exercise[더 큰 유한 회전군이 없는 군]
1. $\mathrm{Cs}_n$과 $\mathrm{Ds}_n$에서는 위수가 $3$ 이상인 두 원소가 언제나 교환됨을 보여라.
2. $G$가 $\operatorname{SO}(3)$의 유한한 부분군이고 $\mathrm{Os} \subseteq G$이면 $G = \mathrm{Os}$임을 보여라. $\mathrm{Is} \subseteq G$이면 $G = \mathrm{Is}$임도 보여라.
3. $X$가 $(\pm1, \pm1, 0)$, $(\pm1, 0, \pm1)$, $(0, \pm1, \pm1)$의 열두 점으로 이루어진 집합일 때 $\operatorname{Fig}^{+}(X) = \mathrm{Os}^{\circ}$임을 보여라.
:::

:::solution
**1.** [[cyclic-and-dihedral-rotation-groups|공간의 순환 회전군과 이면체 회전군]]의 (2)에 의해 $\mathrm{Ds}_n$의 원소 가운데 $\mathrm{Cs}_n$에 들지 않는 것은 위수가 $2$이다. 따라서 어느 경우에나 위수가 $3$ 이상인 원소는 $\mathrm{Cs}_n$의 원소이고, $\mathrm{Cs}_n$은 순환군이므로 두 원소는 교환된다.

**2.** 먼저 $\mathrm{Ts} \subseteq G$이고 $G$가 유한하면 $G$는 $\mathrm{Cs}_n$과도 $\mathrm{Ds}_n$과도 켤레가 아님을 보인다. $D = \operatorname{diag}(1, -1, -1)$이라 하면 [[tetrahedral-rotation-group|정사면체 회전군]]의 (3)에 의해 $P$와 $DP$는 $\mathrm{Ds}_2$에 들지 않는 $\mathrm{Ts}$의 원소이고 위수가 $3$이다. ($DP \in \mathrm{Ds}_2$이면 $P \in \mathrm{Ds}_2$가 되어 $P$의 위수가 $3$이라는 것과 맞지 않는다.) 둘이 교환되면 $P(DP) = (DP)P$의 오른쪽에 $P^{-1}$을 곱하여 $PD = DP$를 얻는다. 그러나 $PD$는 $x$를 $(-x_3, x_1, -x_2)$로, $DP$는 $x$를 $(x_3, -x_1, -x_2)$로 보내므로 서로 다르다. 따라서 $G$에는 교환되지 않는 위수 $3$인 두 원소가 있고, 1에 의해 $G$는 $\mathrm{Cs}_n$이나 $\mathrm{Ds}_n$과 켤레일 수 없다. [[classification-of-finite-rotation-groups|유한 회전군의 분류]]의 (1)에 의해 $|G|$는 $12$, $24$, $60$ 가운데 하나이다.

$\mathrm{Os} \subseteq G$이면 $\mathrm{Ts} \subseteq \mathrm{Os} \subseteq G$이고([[octahedral-rotation-group|정팔면체 회전군]]의 (3)), [[lagrange-theorem|라그랑주 정리]]에 의해 $|G|$는 $24$의 배수이다. $12$와 $60$은 $24$의 배수가 아니므로 $|G| = 24$이고 $G = \mathrm{Os}$이다. $\mathrm{Is} \subseteq G$이면 $\mathrm{Ts} \subseteq \mathrm{Is} \subseteq G$이고([[icosahedral-rotation-group|정이십면체 회전군]]의 (2)), $|G| \ge 60$이므로 $|G| = 60$이고 $G = \mathrm{Is}$이다.

$\mathrm{Ts}$는 $\mathrm{Os}$와 $\mathrm{Is}$에 포함되므로 이런 성질이 없다.

**3.** $X$의 점 $x$마다 $-x$도 $X$의 점이므로 $\operatorname{mean}(X) = 0$이다. $(1, 1, 0)$, $(1, 0, 1)$, $(0, 1, 1)$을 모두 품는 평면은 $x_1 + x_2 + x_3 = 2$뿐이고 $(-1, -1, 0)$은 그 위에 있지 않으므로 $X$는 어떤 평면에도 포함되지 않는다. [[symmetry-group-of-a-figure|도형의 대칭변환군]]의 (3)과 (4)에 의해 $\operatorname{Fig}(X)$는 유한하고 원소는 모두 $(A, 0)$ 꼴이다. 따라서 $\operatorname{Fig}^{+}(X) = G^{\circ}$인 유한한 부분군 $G \subseteq \operatorname{SO}(3)$이 있다.

정팔면체 회전군의 (5)에 의해 $X$의 점을 $\sqrt2$로 나눈 것 전체는 $\mathrm{Os}$의 한 궤도이다. 따라서 모든 $A \in \mathrm{Os}$에서 $AX = X$이고 $\mathrm{Os} \subseteq G$이다. 2에 의해 $G = \mathrm{Os}$이다. $X$의 회전 대칭을 하나하나 찾지 않고도, 이미 찾은 $24$개보다 더는 없다는 것을 알 수 있다.
:::

:::exercise[밑면을 반 칸 어긋나게 놓은 각기둥]
$n \ge 3$인 자연수와 $h > 0$인 실수에 대하여 $\zeta(\theta) = (\cos\theta, \sin\theta)$로 쓰고
$$
\begin{aligned}
U &= \{(\zeta(\tfrac{2k\pi}{n}),\ h) : k \in \mathbb{Z}\}, \\
L &= \{(\zeta(\tfrac{(2k+1)\pi}{n}),\ -h) : k \in \mathbb{Z}\}
\end{aligned}
$$
라 하고 $X = U \cup L$로 둔다. 또 $R = \operatorname{Rot}(e_3, \tfrac{\pi}{2n})$이라 하자.

1. $A \in R\,\mathrm{Ds}_nR^{-1}$이면 $(A, 0) \in \operatorname{Fig}^{+}(X)$임을 보여라.
2. $n \ge 6$이면 $\operatorname{Fig}^{+}(X) = (R\,\mathrm{Ds}_nR^{-1})^{\circ}$임을 보여라.
3. $n = 3$이고 $h = \tfrac{1}{\sqrt2}$이면 $\operatorname{Fig}^{+}(X)$의 원소는 $24$개임을 보여라.
:::

:::solution
"군 항목의 (…)"는 [[cyclic-and-dihedral-rotation-groups|공간의 순환 회전군과 이면체 회전군]]의 번호이다. $\operatorname{Rt}(\alpha)\zeta(\theta) = \zeta(\theta + \alpha)$이고 $\operatorname{Rf}(\varphi)\zeta(\theta) = \zeta(\varphi - \theta)$이다.

**1.** $R\,\mathrm{Ds}_nR^{-1}$의 원소는 두 종류이다. 하나는 $R\operatorname{Rot}(e_3, \tfrac{2\pi j}{n})R^{-1} = \operatorname{Rot}(e_3, \tfrac{2\pi j}{n})$이고, 이것은 $\zeta(\theta)$를 $\zeta(\theta + \tfrac{2\pi j}{n})$로 옮기고 셋째 좌표를 그대로 두므로 $U$와 $L$을 각각 자기 자신으로 옮긴다.

다른 하나는 $R\operatorname{Rot}(a_j, \pi)R^{-1} = \operatorname{Rot}(Ra_j, \pi)$이고([[rotation-about-an-axis|축과 각으로 정한 회전]]의 (6)), $Ra_j = (\zeta(\tfrac{(2j+1)\pi}{2n}), 0)$이다. 군 항목의 (1)에 의해 이것은 $\operatorname{Rf}(\tfrac{(2j+1)\pi}{n})^{\uparrow}$이다. 따라서 $(\zeta(\theta), c)$를 $(\zeta(\tfrac{(2j+1)\pi}{n} - \theta), -c)$로 보낸다. $\theta$가 $\tfrac{\pi}{n}$의 짝수 배이면 새 각은 홀수 배이고, 홀수 배이면 짝수 배이다. 그러므로 $U$를 $L$로, $L$을 $U$로 옮긴다. 어느 쪽이든 $X$를 $X$로 옮기고, 행렬식은 $1$이다.

**2.** $\operatorname{mean}(X) = 0$이다. $U$와 $L$의 점의 개수가 같고, $U$의 첫 두 좌표의 평균은 $0$이며([[symmetries-of-regular-polygons|정다각형의 대칭변환군]]의 (1)), $L$의 첫 두 좌표는 그것을 $\tfrac\pi n$만큼 돌린 것이기 때문이다. $U$는 한 직선에 들지 않으므로 $U$를 품는 평면은 $x_3 = h$뿐이고 $L$은 그 위에 있지 않다. 따라서 $X$는 어떤 평면에도 포함되지 않고, [[symmetry-group-of-a-figure|도형의 대칭변환군]]의 (3)과 (4)에 의해 $\operatorname{Fig}^{+}(X) = G^{\circ}$인 유한한 부분군 $G \subseteq \operatorname{SO}(3)$이 있다. 1에 의해 $R\,\mathrm{Ds}_nR^{-1} \subseteq G$이고, 특히 $T = \operatorname{Rot}(e_3, \tfrac{2\pi}{n}) \in G$이다.

$T$의 위수 $n$은 $6$ 이상이다. $\mathrm{Ts}$, $\mathrm{Os}$, $\mathrm{Is}$의 원소의 위수는 $5$ 이하이므로([[tetrahedral-rotation-group|정사면체 회전군]]의 (3), [[octahedral-rotation-group|정팔면체 회전군]]의 (4), [[icosahedral-group-is-a5|정이십면체 회전군의 구조]]의 (2)) [[classification-of-finite-rotation-groups|유한 회전군의 분류]]의 (1)에 의해 $QGQ^{-1}$이 $\mathrm{Cs}_m$이거나 $\mathrm{Ds}_m$인 $Q \in \operatorname{SO}(3)$과 $m$이 있다. $QTQ^{-1}$은 위수가 $3$ 이상이므로 $\mathrm{Cs}_m$의 원소이고 그 축은 $e_3$ 방향이다. 한편 $QTQ^{-1}$은 $Qe_3$을 고정하므로 $Qe_3$은 $e_3$이거나 $-e_3$이다. $\mathrm{Cs}_m$과 $\mathrm{Ds}_m$의 원소는 모두 $e_3$을 $e_3$이나 $-e_3$으로 보내므로(군 항목의 (1)과 (2)), $G$의 원소도 모두 그렇다.

$e_3$을 고정하는 $g \in G$는 군 항목의 (1)에 의해 $A^{\uparrow}$ 꼴이고 $\det A = 1$이다. $g$는 셋째 좌표를 바꾸지 않으므로 $U$를 $U$로 옮기고, $A$는 $\mathrm{Vp}_n$을 자기 자신으로 옮긴다. 정다각형의 대칭변환군의 (3)에 의해 $A \in \mathrm{Cp}_n$이고 $g \in \mathrm{Cs}_n$이다. 곧 $e_3$의 안정자의 원소는 많아야 $n$개이고, $e_3$의 궤도의 원소는 많아야 둘이므로 [[orbit-stabilizer-theorem|궤도-안정자 정리]]의 (3)에 의해 $|G| \le 2n$이다. $G$는 원소가 $2n$개인 $R\,\mathrm{Ds}_nR^{-1}$을 포함하므로 둘은 같다.

**3.** $U$의 세 점을 $y_0$, $y_1$, $y_2$라 하자. $\lVert y_i \rVert^2 = 1 + \tfrac12 = \tfrac32$이고, $i \ne j$이면 $\langle y_i, y_j \rangle = \cos\tfrac{2\pi}{3} + \tfrac12 = 0$이다. 또 $-(\zeta(\theta), h) = (\zeta(\theta + \pi), -h)$이고 $\tfrac{2k\pi}{3} + \pi = \tfrac{(2(k+1) + 1)\pi}{3}$이므로 $L = \{-y_0, -y_1, -y_2\}$이다. $\sqrt{\tfrac23}\,y_0$, $\sqrt{\tfrac23}\,y_1$, $\sqrt{\tfrac23}\,y_2$를 열로 하는 행렬 $Q$는 직교행렬이고
$$
X = \bigl\{\sqrt{\tfrac32}\,Qx : x \in X_O\bigr\}
$$
이다. 도형의 대칭변환군의 (2)와 (7)에 의해 $\operatorname{Fig}(X)$는 $\operatorname{Fig}(X_O)$를 $(Q, 0)$으로 켤레한 것이고, 켤레는 행렬식을 바꾸지 않는다. 정팔면체 회전군의 (1)과 (2)에 의해 $\operatorname{Fig}^{+}(X)$의 원소는 $24$개이다. 이때 $X$는 정팔면체의 꼭짓점이고, $n \ge 6$이라는 조건 없이는 2의 결론이 거짓일 수 있다.
:::

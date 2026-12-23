---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-23
---

:::exercise[좌표를 짝수 자리와 홀수 자리로 옮기는 두 사상]
$x \in \ell^2(\mathbb{N})$에 대하여 $(Vx)(2n) = x(n)$, $(Vx)(2n - 1) = 0$이고 $(Wx)(2n - 1) = x(n)$, $(Wx)(2n) = 0$이라 하자. $V$와 $W$는 노름을 보존하는 선형사상이다. $i$는 $\ell^2(\mathbb{N})$의 항등함수이다.

1. $V^*$와 $W^*$를 구하고 $V^*V = W^*W = i$, $V^*W = o$, $VV^* + WW^* = i$임을 보여라.
2. $\alpha, \beta \in \mathbb{K}$가 $|\alpha|^2 + |\beta|^2 = 1$을 만족하면 $T = \alpha V + \beta W$는 유니터리 사상이지만 전사가 아님을 보여라. $T$는 정규작용소인가?
:::

:::solution
**1.** 모든 $x, y \in \ell^2(\mathbb{N})$에서
$$
\begin{aligned}
\langle Vx, y \rangle &= \sum_{n=1}^{\infty} x(n)\,\overline{y(2n)}, \\
\langle Wx, y \rangle &= \sum_{n=1}^{\infty} x(n)\,\overline{y(2n - 1)}
\end{aligned}
$$
이므로 $(V^*y)(n) = y(2n)$, $(W^*y)(n) = y(2n - 1)$이다. 따라서 $(V^*Vx)(n) = (Vx)(2n) = x(n)$이고 $W^*W = i$도 같다. $(V^*Wx)(n) = (Wx)(2n) = 0$이므로 $V^*W = o$이다. 또 $VV^*y$는 짝수 자리에서 $y$와 같고 홀수 자리에서 $0$이며, $WW^*y$는 홀수 자리에서 $y$와 같고 짝수 자리에서 $0$이다. 둘을 더하면 $y$이다.

**2.** [[hilbert-space-adjoint|힐베르트 공간 사이의 수반작용소]]의 (2)에 의해 $T^* = \overline{\alpha}V^* + \overline{\beta}W^*$이고, $W^*V = (V^*W)^* = o$이다. 그래서
$$
\begin{aligned}
T^*T &= |\alpha|^2 V^*V + \overline{\alpha}\beta\,V^*W \\
&\quad + \overline{\beta}\alpha\,W^*V + |\beta|^2 W^*W \\
&= (|\alpha|^2 + |\beta|^2)\,i = i
\end{aligned}
$$
이다. [[unitary-and-normal-operators|유니터리 사상의 수반과 정규작용소]]의 (1)에 의해 $T$는 유니터리 사상이다.

$y = \overline{\beta}\,Ve_1 - \overline{\alpha}\,We_1$이라 하자. $y(2) = \overline{\beta}$, $y(1) = -\overline{\alpha}$이므로 $y \ne 0$이다. 그런데 1에 의해
$$
T^*y = \overline{\alpha}\,\overline{\beta}\,e_1 - \overline{\beta}\,\overline{\alpha}\,e_1 = 0
$$
이다. 수반작용소의 (4)에 의해 $y$는 $\operatorname{Ran} T$와 직교하므로 $T$는 전사가 아니다. 유니터리 사상의 수반과 정규작용소의 (4)의 (ii)에 의해, 전사가 아닌 유니터리 사상 $T$는 정규가 아니다.
:::

:::exercise[두 직교사영의 곱]
$H$가 $\mathbb{K}$ 위의 힐베르트 공간이고 $M$, $N$이 $H$의 닫힌 부분공간, $P = \operatorname{proj}_M$, $Q = \operatorname{proj}_N$이라 하자.

1. $PQ$가 어떤 닫힌 부분공간으로의 직교사영인 것은 정확히 $PQ = QP$일 때이고, 이때 $PQ = \operatorname{proj}_{M \cap N}$임을 보여라.
2. $\lVert PQ \rVert_{\mathrm{op}} < 1$이면 $M \cap N = \{0_H\}$임을 보여라.
3. $\mathbb{R}^2$에서 $0 < \theta < \frac{\pi}{2}$이고 $M$이 $(1, 0)$의 생성, $N$이 $(\cos\theta, \sin\theta)$의 생성일 때 $\operatorname{Sp}(PQ)$와 $\lVert PQ \rVert_{\mathrm{op}}$를 구하라. $PQ$는 정규작용소인가?
:::

:::solution
**1.** [[self-adjoint-operator|자기수반작용소]]의 (8)에 의해 $P$와 $Q$는 자기수반이고 $P^2 = P$, $Q^2 = Q$이다.

$PQ$가 직교사영이면 같은 번호에 의해 자기수반이므로, 자기수반작용소의 (3)에 의해 $PQ = QP$이다. 거꾸로 $PQ = QP$이면 $PQ$는 자기수반이고
$$
(PQ)^2 = PQPQ = P^2Q^2 = PQ
$$
이므로 (8)에 의해 $PQ$는 $\operatorname{Ran}(PQ)$로의 직교사영이다. $\operatorname{Ran}(PQ) \subseteq M$이고, $PQ = QP$이므로 $\operatorname{Ran}(PQ) \subseteq N$이다. $x \in M \cap N$이면 $PQx = Px = x$이므로 $x \in \operatorname{Ran}(PQ)$이다. 따라서 $\operatorname{Ran}(PQ) = M \cap N$이다.

**2.** $x \in M \cap N$이면 $PQx = x$이므로 $\lVert x \rVert \le \lVert PQ \rVert_{\mathrm{op}}\lVert x \rVert$이다. $\lVert PQ \rVert_{\mathrm{op}} < 1$이므로 $x = 0_H$이다.

**3.** $u = (1, 0)$, $v = (\cos\theta, \sin\theta)$는 단위벡터이고 $\langle v, u \rangle = \cos\theta$이다. $Qx = \langle x, v \rangle v$, $Px = \langle x, u \rangle u$이므로
$$
PQx = \cos\theta\,\langle x, v \rangle\,u
$$
이다. $|\langle x, v \rangle| \le \lVert x \rVert$이고 $x = v$에서 등호가 성립하므로 $\lVert PQ \rVert_{\mathrm{op}} = \cos\theta$이다.

유한차원이므로 스펙트럼은 고윳값 전체의 집합이다([[spectrum-of-an-operator|작용소의 스펙트럼]]의 (1)). $v$에 수직인 벡터는 $0$으로 가므로 $0$은 고윳값이다. $\lambda \ne 0$이고 $PQx = \lambda x$, $x \ne 0$이면 $x$는 $u$의 스칼라배이고, $PQu = (\cos\theta)^2 u$이므로 $\lambda = (\cos\theta)^2$이다. 따라서
$$
\operatorname{Sp}(PQ) = \{0, (\cos\theta)^2\}
$$
이다. $0 < \cos\theta < 1$이므로 스펙트럼의 원소의 절댓값 가운데 가장 큰 것은 $(\cos\theta)^2$이고 작용소 노름 $\cos\theta$보다 작다.

$PQ$는 정규가 아니다. $(PQ)^* = QP$이고 $PQv = \cos\theta\,u$, $QPv = \cos\theta\,Qu = (\cos\theta)^2 v$이므로 $\lVert PQv \rVert = \cos\theta$이고 $\lVert (PQ)^*v \rVert = (\cos\theta)^2$이다. 두 수가 다르므로 [[unitary-and-normal-operators|유니터리 사상의 수반과 정규작용소]]의 (5)에 의해 정규가 아니다.
:::

:::exercise[제곱해서 구하는 스펙트럼]
$\ell^2(\mathbb{N})$에서 모든 자연수 $n$에 대하여
$$
\begin{aligned}
(Tx)(2n - 1) &= \tfrac{1}{n}\,x(2n), \\
(Tx)(2n) &= x(2n - 1)
\end{aligned}
$$
로 정한다.

1. $T^2$이 곱셈 작용소임을 보이고 $\operatorname{Sp}(T^2)$을 구하라.
2. $\operatorname{Sp}(T)$를 구하고, 그 가운데 고윳값인 것을 모두 찾아라.
3. $T$는 정규작용소인가?
:::

:::solution
$\lVert Tx \rVert^2 = \sum_{n=1}^{\infty} \bigl( \frac{1}{n^2}|x(2n)|^2 + |x(2n - 1)|^2 \bigr) \le \lVert x \rVert^2$이므로 $T \in \mathscr{L}(\ell^2(\mathbb{N}))$이다.

**1.** $(T^2x)(2n - 1) = \frac{1}{n}(Tx)(2n) = \frac{1}{n}x(2n - 1)$이고 $(T^2x)(2n) = (Tx)(2n - 1) = \frac{1}{n}x(2n)$이다. 그래서 $b(2n - 1) = b(2n) = \frac{1}{n}$으로 두면 $T^2 = \mathsf{M}_b$이다. [[spectrum-examples|스펙트럼의 예]]의 (1)에 의해 $\operatorname{Sp}(T^2)$은 $b$의 값 전체의 집합의 폐포이므로
$$
\operatorname{Sp}(T^2) = \{0\} \cup \{\tfrac{1}{n} : n \in \mathbb{N}\}
$$
이다.

**2.** $\lambda \in \operatorname{Sp}(T)$이면 $\lambda^2 \in \operatorname{Sp}(T^2)$이다([[spectrum-of-an-operator|작용소의 스펙트럼]]의 (6)). 따라서 $\lambda = 0$이거나 어떤 $n$에 대하여 $\lambda = \pm\frac{1}{\sqrt{n}}$이다.

거꾸로 $\lambda = \pm\frac{1}{\sqrt{n}}$이라 하고 $v = e_{2n-1} + n\lambda\,e_{2n}$이라 하자. $Te_{2n-1} = e_{2n}$, $Te_{2n} = \frac{1}{n}e_{2n-1}$이므로
$$
\begin{aligned}
Tv &= \lambda\,e_{2n-1} + e_{2n} \\
&= \lambda\bigl( e_{2n-1} + n\lambda\,e_{2n} \bigr) = \lambda v
\end{aligned}
$$
이다. 둘째 등식에서 $n\lambda^2 = 1$을 썼다. 그래서 이 수들은 모두 고윳값이다. 스펙트럼은 닫힌집합이고(작용소의 스펙트럼의 (3)) $\frac{1}{\sqrt{n}}$은 $0$으로 수렴하므로 $0 \in \operatorname{Sp}(T)$이다. 결국
$$
\operatorname{Sp}(T) = \{0\} \cup \{\pm\tfrac{1}{\sqrt{n}} : n \in \mathbb{N}\}
$$
이다. $Tx = 0$이면 모든 좌표가 $0$이므로 $0$은 고윳값이 아니다.

**3.** 아니다. $n = 2$로 두면 $e_3 + \sqrt{2}\,e_4$와 $e_3 - \sqrt{2}\,e_4$는 서로 다른 고윳값 $\frac{1}{\sqrt{2}}$, $-\frac{1}{\sqrt{2}}$에 속하는 고유벡터인데, 둘의 내적은 $1 - 2 = -1$이다. 정규작용소이면 서로 다른 고윳값에 속하는 고유벡터는 직교해야 한다([[unitary-and-normal-operators|유니터리 사상의 수반과 정규작용소]]의 (6)).
:::

:::exercise[이웃 항이 얽힌 무한 개의 방정식]
$y \in \ell^2(\mathbb{N})$이 주어졌을 때, $x(0) = 0$으로 약속하고 모든 자연수 $n$에서
$$
\begin{aligned}
&3x(n) - x(n - 1) - x(n + 1) \\
&\quad = y(n)
\end{aligned}
$$
인 $x \in \ell^2(\mathbb{N})$을 찾는다. $T = \mathsf{S}_{+} + \mathsf{S}_{-}$로 둔다.

1. 해가 정확히 하나 있고 $\lVert x \rVert \le \lVert y \rVert$임을 보여라.
2. $y = e_1$일 때의 해를 구하라.
3. $0$ 이상인 정수 $N$에 대하여 $w_N = \sum_{k=0}^{N} 3^{-k-1}\,T^k y$라 하면 $\lVert x - w_N \rVert \le \bigl(\frac{2}{3}\bigr)^{N+1} \lVert y \rVert$임을 보여라.
4. 1의 부등식의 오른쪽을 $c\lVert y \rVert$, $c < 1$로 바꿀 수 없음을 보여라.
:::

:::solution
방정식은 $(3i - T)x = y$이다. $i$는 $\ell^2(\mathbb{N})$의 항등함수이고, 두 밀기의 노름이 $1$이므로([[operators-on-sequence-spaces|수열공간의 곱셈 작용소와 밀기 작용소]]의 (6)) $\lVert T \rVert_{\mathrm{op}} \le 2$이다.

**1.** [[invertible-operators-and-neumann-series|가역인 작용소와 노이만 급수]]의 (4)의 (ii)에 의해 $3i - T$는 가역이고 $\lVert (3i - T)^{-1} \rVert_{\mathrm{op}} \le (3 - 2)^{-1} = 1$이다. 해는 $x = (3i - T)^{-1}y$ 하나이고 $\lVert x \rVert \le \lVert y \rVert$이다.

**2.** $\rho = \frac{3 - \sqrt{5}}{2}$라 하자. $\rho^2 - 3\rho + 1 = 0$이고 $0 < \rho < \frac{1}{2}$이다. $x(n) = \rho^n$($n \ge 1$)으로 두면 $x \in \ell^2(\mathbb{N})$이다. $n \ge 2$이면
$$
\begin{aligned}
&3\rho^n - \rho^{n-1} - \rho^{n+1} \\
&\quad = -\rho^{n-1}(\rho^2 - 3\rho + 1) = 0
\end{aligned}
$$
이고, $n = 1$이면 $x(0) = 0$이므로 $3\rho - \rho^2 = 1$이다. 따라서 $x(n) = \rho^n$이 해이고, 1에 의해 다른 해는 없다.

**3.** $R = \frac{1}{3}T$라 하면 $\lVert R \rVert_{\mathrm{op}} \le \frac{2}{3}$이고 $(3i - T)^{-1} = \frac{1}{3}(i - R)^{-1}$이다. 또 $w_N = \frac{1}{3}\sum_{k=0}^{N} R^k y$이다. 노이만 급수의 (3)의 (ii)에 의해
$$
\begin{aligned}
\lVert x - w_N \rVert &\le \frac{1}{3} \cdot \frac{(2/3)^{N+1}}{1 - 2/3}\,\lVert y \rVert \\
&= \Bigl( \frac{2}{3} \Bigr)^{N+1} \lVert y \rVert
\end{aligned}
$$
이다. $r$에서의 값이 $\frac{r^{N+1}}{1 - r}$인 함수가 $0 \le r < 1$에서 증가한다는 것을 썼다.

**4.** $\lVert (3i - T)^{-1} \rVert_{\mathrm{op}} \ge 1$임을 보이면 된다. $\mathsf{S}_{+}^* = \mathsf{S}_{-}$이므로 $T$는 자기수반이다. 단위벡터 $x_N = N^{-1/2}(e_1 + \cdots + e_N)$에서
$$
\begin{aligned}
\langle Tx_N, x_N \rangle &= 2\operatorname{Re}\langle \mathsf{S}_{+}x_N, x_N \rangle \\
&= \frac{2(N - 1)}{N}
\end{aligned}
$$
이다. $\lVert T \rVert_{\mathrm{op}} \le 2$이므로 $\langle Tx, x \rangle$의 단위벡터에 대한 상한은 $2$이고, [[spectrum-of-a-self-adjoint-operator|자기수반작용소의 스펙트럼]]의 (3)에 의해 $2 \in \operatorname{Sp}(T)$이다. [[spectrum-of-an-operator|작용소의 스펙트럼]]의 (4)에 의해 $1 = 3 - 2 \in \operatorname{Sp}(3i - T)$이고 $1 \in \operatorname{Sp}((3i - T)^{-1})$이다. 같은 항목의 (3)에 의해 $\lVert (3i - T)^{-1} \rVert_{\mathrm{op}} \ge 1$이다.
:::

:::exercise[작용소와 수반작용소의 두 어림]
$H$가 $\mathbb{K}$ 위의 힐베르트 공간이고 $T \in \mathscr{L}(H)$, $c$가 양의 실수라 하자.

1. $T$가 가역이고 $\lVert T^{-1} \rVert_{\mathrm{op}} \le c^{-1}$인 것은 정확히, 모든 $x \in H$에서 $\lVert Tx \rVert \ge c\lVert x \rVert$이고 $\lVert T^*x \rVert \ge c\lVert x \rVert$일 때임을 보여라.
2. 두 어림 가운데 하나만 가정하면 $T$가 가역이 아닐 수 있음을 보여라.
3. 모든 $x \in H$에서 $\operatorname{Re}\langle Tx, x \rangle \ge c\lVert x \rVert^2$이면 $T$는 가역이고 $\lVert T^{-1} \rVert_{\mathrm{op}} \le c^{-1}$임을 보여라. $\mathbb{K} = \mathbb{R}$이면 $\operatorname{Re}$는 없는 것으로 읽는다.
:::

:::solution
**1.** 두 어림이 성립한다고 하자. $T$는 상수 $c$로 아래에서 어림된다. $T^*$는 둘째 어림에 의해 단사이므로 [[hilbert-space-adjoint|힐베르트 공간 사이의 수반작용소]]의 (4)의 (ii)에 의해 $\operatorname{Ran} T$는 조밀하다. [[invertible-operators-and-neumann-series|가역인 작용소와 노이만 급수]]의 (1)의 (ii)에 의해 $T$는 가역이다. 첫째 어림에 $x = T^{-1}y$를 넣으면 $\lVert T^{-1}y \rVert \le c^{-1}\lVert y \rVert$이다.

거꾸로 $T$가 가역이고 $\lVert T^{-1} \rVert_{\mathrm{op}} \le c^{-1}$이라 하자. $\lVert x \rVert = \lVert T^{-1}Tx \rVert \le c^{-1}\lVert Tx \rVert$이다. 수반작용소의 (6)과 (3)에 의해 $T^*$도 가역이고 $\lVert (T^*)^{-1} \rVert_{\mathrm{op}} = \lVert T^{-1} \rVert_{\mathrm{op}} \le c^{-1}$이므로 $T^*$에서도 같은 어림이 성립한다.

**2.** $\ell^2(\mathbb{N})$에서 $T = \mathsf{S}_{+}$이면 $\lVert Tx \rVert = \lVert x \rVert$이므로 첫째 어림이 $c = 1$로 성립한다. 그러나 $T$는 전사가 아니므로([[operators-on-sequence-spaces|수열공간의 곱셈 작용소와 밀기 작용소]]의 (6)) 가역이 아니다. $T = \mathsf{S}_{-}$이면 $T^* = \mathsf{S}_{+}$이므로 둘째 어림만 성립하고, $T$는 단사가 아니므로 가역이 아니다.

**3.** 코시–슈바르츠 부등식에 의해 $c\lVert x \rVert^2 \le |\langle Tx, x \rangle| \le \lVert Tx \rVert\,\lVert x \rVert$이므로 $\lVert Tx \rVert \ge c\lVert x \rVert$이다. $x = 0_H$이면 분명하다. 또 $\langle T^*x, x \rangle = \langle x, Tx \rangle$는 $\langle Tx, x \rangle$의 켤레이므로 실수부가 같고, 같은 까닭으로 $\lVert T^*x \rVert \ge c\lVert x \rVert$이다. 1을 쓰면 된다.
:::

:::exercise[자기수반작용소에서 만드는 전사인 유니터리 사상]
$\mathbb{K} = \mathbb{C}$이고 $A$가 힐베르트 공간 $H$ 위의 자기수반작용소라 하자. 항등함수를 $i_H$로 쓰고, 첨자가 없는 $i$는 허수단위이다.

1. $i_H + iA$와 $i_H - iA$가 가역이고 두 역의 작용소 노름이 $1$ 이하임을 보여라.
2. $U = (i_H - iA)(i_H + iA)^{-1}$이 전사인 유니터리 사상임을 보여라.
3. $-1 \notin \operatorname{Sp}(U)$임을 보이고, $A$를 $U$로 나타내라.
4. $\ell^2(\mathbb{N})$에서 $a(n) = \frac{1}{n}$이고 $A = \mathsf{M}_a$일 때 $\operatorname{Sp}(U)$를 구하라.
:::

:::solution
**1.** $T = i_H + iA$라 하자. $\langle Ax, x \rangle$가 실수이므로([[self-adjoint-operator|자기수반작용소]]의 (1))
$$
\begin{aligned}
&\operatorname{Re}\langle Tx, x \rangle \\
&\quad = \lVert x \rVert^2 + \operatorname{Re}\bigl( i\langle Ax, x \rangle \bigr) \\
&\quad = \lVert x \rVert^2
\end{aligned}
$$
이다. 앞 문제의 3을 $c = 1$로 쓰면 $T$는 가역이고 $\lVert T^{-1} \rVert_{\mathrm{op}} \le 1$이다. $-A$도 자기수반이므로 $i_H - iA$도 그렇다.

**2.** $B = i_H - iA$라 하면 [[hilbert-space-adjoint|힐베르트 공간 사이의 수반작용소]]의 (2)에 의해 $T^* = i_H - iA = B$이고 $B^* = T$이다. $T$와 $B$는 교환하고
$$
TB = BT = i_H + A^2
$$
이다. $U = BT^{-1}$은 가역인 두 작용소의 곱이므로 가역이고, $U^{-1} = TB^{-1}$이다. 한편 수반작용소의 (2), (6)에 의해
$$
U^* = (T^{-1})^*B^* = (T^*)^{-1}T = B^{-1}T
$$
이다. $BT = TB$의 양쪽에 $B^{-1}$을 곱하면 $TB^{-1} = B^{-1}T$이므로 $U^* = U^{-1}$이다. 그래서 $U^*U = i_H$이고 $U$는 전사이므로, [[unitary-and-normal-operators|유니터리 사상의 수반과 정규작용소]]의 (1)에 의해 $U$는 전사인 유니터리 사상이다.

**3.** $B + T = 2i_H$이므로
$$
i_H + U = (T + B)T^{-1} = 2T^{-1}
$$
이다. 이것은 가역이므로 $-i_H - U$도 가역이고, $-1 \notin \operatorname{Sp}(U)$이다. 또 $T = 2(i_H + U)^{-1}$이므로 $iA = 2(i_H + U)^{-1} - i_H$이고
$$
A = -i\bigl( 2(i_H + U)^{-1} - i_H \bigr)
$$
이다.

**4.** [[operators-on-sequence-spaces|수열공간의 곱셈 작용소와 밀기 작용소]]의 (1), (2)에 의해 $U$는 $n$에서의 값이
$$
u(n) = \frac{1 - i/n}{1 + i/n} = \frac{n - i}{n + i}
$$
인 함수의 곱셈 작용소이다. [[spectrum-examples|스펙트럼의 예]]의 (1)에 의해 스펙트럼은 값 전체의 집합의 폐포이고, $u(n)$은 $1$로 수렴하므로
$$
\operatorname{Sp}(U) = \{1\} \cup \Bigl\{ \frac{n - i}{n + i} : n \in \mathbb{N} \Bigr\}
$$
이다. 원소의 절댓값은 모두 $1$이고, $n = 1$일 때의 값은 $-i$이다.
:::

:::exercise[스펙트럼이 두 점 안에 있는 자기수반작용소]
$H \ne \{0_H\}$가 $\mathbb{K}$ 위의 힐베르트 공간이고 $a < b$가 실수이며, $T \in \mathscr{L}(H)$가 자기수반이고 $\operatorname{Sp}(T) \subseteq \{a, b\}$라 하자.

1. $A = T - \frac{a + b}{2}\,i_H$, $\delta = \frac{b - a}{2}$로 두면 $A^2 = \delta^2\,i_H$임을 보여라.
2. $H$의 닫힌 부분공간 $M$이 있어
   $$
   T = a\,i_H + (b - a)\operatorname{proj}_M
   $$
   임을 보여라.
3. $M$을 $T$의 고윳값과 고유공간으로 나타내라. $M = \{0_H\}$이거나 $M = H$인 것은 언제인가?
:::

:::solution
**1.** $A$는 자기수반이고, [[spectrum-of-an-operator|작용소의 스펙트럼]]의 (4)의 (i)에 의해 $\operatorname{Sp}(A) \subseteq \{\delta, -\delta\}$이다. $A^2$도 자기수반이고 $\langle A^2x, x \rangle = \lVert Ax \rVert^2 \ge 0$이므로 [[spectrum-of-a-self-adjoint-operator|자기수반작용소의 스펙트럼]]의 (2), (3)에 의해 $\operatorname{Sp}(A^2)$은 공집합이 아니고 그 원소는 $0$ 이상인 실수이다.

$\mu \in \operatorname{Sp}(A^2)$이라 하고 $\nu = \sqrt{\mu}$로 두면
$$
\mu\,i_H - A^2 = (\nu\,i_H - A)(\nu\,i_H + A)
$$
이다. 두 인수가 모두 가역이면 곱도 가역이므로([[invertible-operators-and-neumann-series|가역인 작용소와 노이만 급수]]의 (2)), 적어도 하나는 가역이 아니다. 곧 $\nu \in \operatorname{Sp}(A)$이거나 $-\nu \in \operatorname{Sp}(A)$이다. $\nu \ge 0$이고 $\delta > 0$이므로 $\nu = \delta$이고 $\mu = \delta^2$이다. 따라서 $\operatorname{Sp}(A^2) = \{\delta^2\}$이고, 자기수반작용소의 스펙트럼의 (5)에 의해 $A^2 = \delta^2\,i_H$이다.

**2.** $P = \frac{1}{2\delta}(A + \delta\,i_H)$라 하자. $P$는 자기수반이고, 1에 의해
$$
\begin{aligned}
P^2 &= \tfrac{1}{4\delta^2}\bigl( A^2 + 2\delta A + \delta^2 i_H \bigr) \\
&= \tfrac{1}{4\delta^2}\bigl( 2\delta A + 2\delta^2 i_H \bigr) = P
\end{aligned}
$$
이다. [[self-adjoint-operator|자기수반작용소]]의 (8)에 의해 $P = \operatorname{proj}_M$인 닫힌 부분공간 $M = \operatorname{Ran} P$가 있다. $A = 2\delta P - \delta\,i_H$이므로
$$
\begin{aligned}
T &= \Bigl( \frac{a + b}{2} - \frac{b - a}{2} \Bigr) i_H + (b - a)P \\
&= a\,i_H + (b - a)P
\end{aligned}
$$
이다.

**3.** $x = m + z$, $m \in M$, $z \in M^\perp$로 쓰면 $Tx = bm + az$이다. $Tx = bx$는 $(a - b)z = 0_H$, 곧 $x \in M$과 같고, $Tx = ax$는 $x \in M^\perp$와 같다. 그래서
$$
\begin{aligned}
M &= \operatorname{Ker}(T - b\,i_H), \\
M^\perp &= \operatorname{Ker}(T - a\,i_H)
\end{aligned}
$$
이다. $M = \{0_H\}$이면 $T = a\,i_H$이고 $\operatorname{Sp}(T) = \{a\}$이다. $M = H$이면 $T = b\,i_H$이고 $\operatorname{Sp}(T) = \{b\}$이다. 나머지 경우에는 $M$과 $M^\perp$가 모두 $\{0_H\}$이 아니므로 $a$와 $b$가 모두 고윳값이고 $\operatorname{Sp}(T) = \{a, b\}$이다. 따라서 $M = \{0_H\}$인 것은 정확히 $\operatorname{Sp}(T) = \{a\}$일 때이고, $M = H$인 것은 정확히 $\operatorname{Sp}(T) = \{b\}$일 때이다.
:::

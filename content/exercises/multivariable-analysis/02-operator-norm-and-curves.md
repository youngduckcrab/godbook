---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.2절 8.2.4소절 Exercises, 연습문제 8.2.5 (p.32) — 문제 'ℝ³ 위의 사상 (2x₁, x₂ + x₃, x₂ + x₃) 의 연산자 노름'과 같은 종류(주어진 행렬의 사상의 연산자 노름을 구하기)"
added: 2026-12-02
---

:::exercise[ℝ³ 위의 사상 (2x₁, x₂ + x₃, x₂ + x₃) 의 연산자 노름]
$T : \mathbb{R}^3 \to \mathbb{R}^3$를 $Tx = (2x_1,\ x_2 + x_3,\ x_2 + x_3)$로 정한다.

1. $T$가 선형사상임을 보이고 행렬 $[T]$를 구하라.
2. $\lVert T \rVert_{\mathrm{op}} = 2$임을 보이고, $\lVert Tx \rVert = 2$인 단위벡터 $x$를 두 개 찾아라.
3. [[operator-norm|선형사상의 연산자 노름]]의 (5)의 (ii)와 (iii)이 주는 위의 어림을 구해 2의 값과 견주어라.
:::

:::solution
"연산자 노름 (n)"은 [[operator-norm|선형사상의 연산자 노름]]의 번호이고, "노름 (n)"은 [[norm-in-inner-product-space|노름]]의 번호이다. (K…)는 [[real-number-arithmetic|실수의 계산 법칙]]의 것이다.

**1.** 행이 차례로 $(2, 0, 0)$, $(0, 1, 1)$, $(0, 1, 1)$인 $3 \times 3$ 행렬을 $A$라 하자. [[matrix-vector-product|행렬과 벡터의 곱]]의 (1)에 의해 $Ax = (2x_1,\ x_2 + x_3,\ x_2 + x_3) = Tx$이므로 $T = T_A$이고, 같은 항목의 (2)에 의해 $T$는 선형사상이다. [[matrix-of-a-linear-map|선형사상의 행렬]]의 (2)에 의해 $[T] = A$이다.

**2.** [[standard-inner-product|표준내적]]의 (1)에 의해
$$
\begin{aligned}
\langle Tx, Tx \rangle &= 4x_1x_1 \\
&\quad + 2(x_2 + x_3)(x_2 + x_3)
\end{aligned}
$$
이다. (K1)–(K3)으로 전개하면 $2(x_2x_2 + x_3x_3) - (x_2 + x_3)(x_2 + x_3) = (x_2 - x_3)(x_2 - x_3)$이고, [[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (iii)에 의해 이것은 $0$ 이상이므로 $(x_2 + x_3)(x_2 + x_3) \le 2(x_2x_2 + x_3x_3)$이다. 같은 항목의 (4)의 (iii)과 (2)의 (i)에 의해
$$
\begin{aligned}
\langle Tx, Tx \rangle &\le 4(x_1x_1 + x_2x_2 + x_3x_3) \\
&= \langle 2x, 2x \rangle
\end{aligned}
$$
이고, 노름 (2), (3)에 의해 $\lVert Tx \rVert \le \lVert 2x \rVert = 2\lVert x \rVert$이다. 연산자 노름 (2)의 둘째 문장에 의해 $\lVert T \rVert_{\mathrm{op}} \le 2$이다. 한편 $Te_1 = 2e_1$이므로 $\lVert Te_1 \rVert = 2$이고, 연산자 노름 (5)의 (i)에 의해 $2 \le \lVert T \rVert_{\mathrm{op}}$이다. 따라서 $\lVert T \rVert_{\mathrm{op}} = 2$이다.

단위벡터 $e_1$은 $\lVert Te_1 \rVert = 2$를 만족한다. 또 $w = (0, \tfrac{1}{\sqrt{2}}, \tfrac{1}{\sqrt{2}})$은 $\langle w, w \rangle = \tfrac{1}{2} + \tfrac{1}{2} = 1$이므로 단위벡터이고(노름 (4)), $Tw = (0, \sqrt{2}, \sqrt{2})$이어서 $\langle Tw, Tw \rangle = 4$, 곧 $\lVert Tw \rVert = 2$이다(노름 (2)). $e_1 \ne w$이다.

**3.** [[bound-for-matrix-times-vector|행렬과 벡터의 곱의 어림]]의 (1)에 의해 $\lVert [T] \rVert_F^2$은 성분의 제곱의 합 $4 + 1 + 1 + 1 + 1 = 8$이므로 $\lVert [T] \rVert_F = \sqrt{8}$이고, 연산자 노름 (5)의 (ii)는 $\lVert T \rVert_{\mathrm{op}} \le \sqrt{8}$을 준다. 세 행의 노름은 $2$, $\sqrt{2}$, $\sqrt{2}$이고 모두 $2$ 이하이므로, 연산자 노름 (5)의 (iii)을 $m = 3$, $c = 2$에 쓰면 $\lVert T \rVert_{\mathrm{op}} \le 6$이다. $4 < 8$이므로 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $2 = \sqrt{4} < \sqrt{8}$이고, 두 어림은 모두 실제 값 $2$보다 크다.
:::

:::exercise[항등사상에 가까운 사상의 역]
$n$은 자연수이고 $T \in L(\mathbb{R}^n, \mathbb{R}^n)$가 $\lVert T \rVert_{\mathrm{op}} < 1$을 만족한다. $i_{\mathbb{R}^n}$은 항등함수이다.

1. $i_{\mathbb{R}^n} - T$가 가역이고
   $$
   \begin{aligned}
   &\lVert (i_{\mathbb{R}^n} - T)^{-1} \rVert_{\mathrm{op}} \\
   &\quad \le (1 - \lVert T \rVert_{\mathrm{op}})^{-1}
   \end{aligned}
   $$
   임을 보여라.
2. $\lVert (i_{\mathbb{R}^n} - T)^{-1} - i_{\mathbb{R}^n} \rVert_{\mathrm{op}} \le \lVert T \rVert_{\mathrm{op}}(1 - \lVert T \rVert_{\mathrm{op}})^{-1}$임을 보여라.
3. $0 \le s < 1$인 실수 $s$에 대하여 $T = s\,i_{\mathbb{R}^n}$이면 1의 부등식이 등식임을 보여라.
:::

:::solution
"가역 (n)"은 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 번호이다. $I = i_{\mathbb{R}^n}$로 줄여 쓴다. [[isomorphism|동형사상]]의 (4)에 의해 $I$는 동형사상, 곧 가역이고, $I \circ I = I$이므로 같은 항목의 (1)에 의해 $I^{-1} = I$이다. [[operator-norm|선형사상의 연산자 노름]]의 (4)에 의해 $\lVert I^{-1} \rVert_{\mathrm{op}} = 1$이다. $B = I - T$로 두면 [[linear-maps-form-a-vector-space|선형사상의 공간]]에서의 계산으로 $I - B = T$이다.

**1.** $\lVert I - B \rVert_{\mathrm{op}} = \lVert T \rVert_{\mathrm{op}} < 1 = 1/\lVert I^{-1} \rVert_{\mathrm{op}}$이므로, 가역 (3)을 $A = I$에 쓰면 $B$는 가역이다. 이때 $q = 1 \cdot \lVert T \rVert_{\mathrm{op}}$이고, 가역 (3)의 부등식은 $\lVert B^{-1} \rVert_{\mathrm{op}} \le 1 \cdot (1 - \lVert T \rVert_{\mathrm{op}})^{-1}$이다.

**2.** $I$와 $B$가 가역이므로 가역 (4)에 의해
$$
\begin{aligned}
&\lVert B^{-1} - I^{-1} \rVert_{\mathrm{op}} \\
&\quad \le \lVert I^{-1} \rVert_{\mathrm{op}} \lVert I - B \rVert_{\mathrm{op}} \\
&\qquad \cdot \lVert B^{-1} \rVert_{\mathrm{op}} \\
&\quad = \lVert T \rVert_{\mathrm{op}} \lVert B^{-1} \rVert_{\mathrm{op}}
\end{aligned}
$$
이다. $0 \le \lVert T \rVert_{\mathrm{op}}$(연산자 노름 (1))이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (4)의 (iii)과 1에 의해 오른쪽은 $\lVert T \rVert_{\mathrm{op}}(1 - \lVert T \rVert_{\mathrm{op}})^{-1}$ 이하이다. $I^{-1} = I$이므로 이것이 구하는 부등식이다.

**3.** $T = sI$이면 [[operator-norm-examples|연산자 노름의 예]]의 (1)에 의해 $\lVert T \rVert_{\mathrm{op}} = |s| = s$이므로 $T$는 가정을 만족한다. $B = I - sI = (1 - s)I$이고 $0 < 1 - s$이다. $C = (1 - s)^{-1}I$로 두면 $B \circ C = C \circ B = I$이므로 [[isomorphism|동형사상]]의 (1)에 의해 $B^{-1} = C$이고, 연산자 노름의 예의 (1)에 의해 $\lVert B^{-1} \rVert_{\mathrm{op}} = (1 - s)^{-1} = (1 - \lVert T \rVert_{\mathrm{op}})^{-1}$이다. 1의 부등식의 두 변이 같다.
:::

:::exercise[단위벡터 방향의 사영과 그 나머지]
$n$은 자연수이고 $u \in \mathbb{R}^n$은 단위벡터이다. $P : \mathbb{R}^n \to \mathbb{R}^n$을 $Px = \langle u, x \rangle u$로, $Q = i_{\mathbb{R}^n} - P$로 정한다.

1. $P$와 $Q$가 선형사상이고 $\lVert P \rVert_{\mathrm{op}} = 1$, $\lVert Q \rVert_{\mathrm{op}} \le 1$임을 보여라.
2. $n \ge 2$이면 $\lVert Q \rVert_{\mathrm{op}} = 1$임을 보여라.
3. $n = 1$이면 $Q$가 영사상이고 $\lVert Q \rVert_{\mathrm{op}} = 0$임을 보여라.
:::

:::solution
"연산자 노름 (n)"은 [[operator-norm|선형사상의 연산자 노름]]의 번호, "노름 (n)"은 [[norm-in-inner-product-space|노름]]의 번호, "순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이고, (K…)는 [[real-number-arithmetic|실수의 계산 법칙]]의 것이다. $I = i_{\mathbb{R}^n}$로 쓴다.

**1.** [[operator-norm-examples|연산자 노름의 예]]의 (3)을 $a = b = u$에 쓰면 $P$는 선형사상이고 $\lVert P \rVert_{\mathrm{op}} = \lVert u \rVert\,\lVert u \rVert = 1$이다. [[linear-maps-form-a-vector-space|선형사상의 공간]]의 (1)에 의해 $Q = I + (-1)P$는 선형사상이고, [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (1)에 의해 $Qx = x - Px$이다.

$x \in \mathbb{R}^n$을 잡고 $c = \langle u, x \rangle$로 두자. 노름 (5)와 [[inner-product-space|내적과 내적공간]]의 (i), (1)에 의해
$$
\begin{aligned}
\lVert Qx \rVert^2 &= \lVert x - cu \rVert^2 \\
&= \lVert x \rVert^2 - 2c\langle x, u \rangle + cc\lVert u \rVert^2 \\
&= \lVert x \rVert^2 - cc
\end{aligned}
$$
이고(노름 (3)에 의해 $\lVert cu \rVert^2 = cc\lVert u \rVert^2 = cc$), 순서 (5)의 (iii)에 의해 $0 \le cc$이므로 $\lVert Qx \rVert^2 \le \lVert x \rVert^2$이다. 노름 (2)에 의해 $\lVert Qx \rVert \le \lVert x \rVert$이고, 연산자 노름 (2)의 둘째 문장에 의해 $\lVert Q \rVert_{\mathrm{op}} \le 1$이다.

**2.** 노름 (4)에 의해 $u \ne 0_{\mathbb{R}^n}$이므로 $u_k \ne 0$인 $k$가 있다. $n \ge 2$이므로 $k$와 다른 $j \in \{1, \dots, n\}$을 잡을 수 있다($k \ne 1$이면 $j = 1$, $k = 1$이면 $j = 2$). $w = u_ke_j - u_je_k$로 두면, [[standard-inner-product|표준내적]]의 (2)와 [[inner-product-space|내적과 내적공간]]의 (1)에 의해 $\langle u, w \rangle = u_ku_j - u_ju_k = 0$이다((K1), (K12)의 (v)). $w$의 $j$에서의 값은 $u_k \cdot 1 - u_j \cdot 0 = u_k \ne 0$이므로 $w \ne 0_{\mathbb{R}^n}$이고, 노름 (1)에 의해 $0 < \lVert w \rVert$이다.

$Pw = 0 \cdot u = 0_{\mathbb{R}^n}$이므로 $Qw = w$이다. 연산자 노름 (2)에 의해 $\lVert w \rVert = \lVert Qw \rVert \le \lVert Q \rVert_{\mathrm{op}}\lVert w \rVert$이고, $0 < \lVert w \rVert$이므로 순서 (6)의 (iv)에 의해 $1 \le \lVert Q \rVert_{\mathrm{op}}$이다. 1과 함께 순서 (1)의 (ii)에 의해 $\lVert Q \rVert_{\mathrm{op}} = 1$이다.

**3.** $n = 1$이면 $\langle u, u \rangle = u_1u_1 = 1$이다([[standard-inner-product|표준내적]]의 (6)). $x \in \mathbb{R}^1$이면 표준내적의 (6)에 의해 $\langle u, x \rangle = u_1x_1$이고, $Px$의 $1$에서의 값은 $(u_1x_1)u_1 = (u_1u_1)x_1 = x_1$이다((K1), (K2)). 따라서 $Px = x$이고 $Qx = x - x = 0_{\mathbb{R}^1}$이다. 곧 $Q$는 영사상이고, 연산자 노름 (3)에 의해 $\lVert Q \rVert_{\mathrm{op}} = 0$이다. $\mathbb{R}^1$에서는 단위벡터 방향이 전부이므로 나머지가 남지 않는다.
:::

:::exercise[위삼각 행렬의 사상의 족]
실수 $t$마다 $(1, 1)$, $(2, 2)$ 성분이 $1$, $(1, 2)$ 성분이 $t$, $(2, 1)$ 성분이 $0$인 $2 \times 2$ 행렬을 $A(t)$로 두고, $F(t) = T_{A(t)} \in L(\mathbb{R}^2, \mathbb{R}^2)$로 정한다. $I = i_{\mathbb{R}^2}$는 항등함수이다.

1. 모든 실수 $t$, $s$에서 $F(t) \circ F(s) = F(t + s)$임을 보이고, 모든 $F(t)$가 가역이며 $F(t)^{-1} = F(-t)$임을 보여라.
2. $\lVert F(t) - I \rVert_{\mathrm{op}} = |t|$이고 $\sqrt{1 + t^2} \le \lVert F(t) \rVert_{\mathrm{op}} \le 1 + |t|$임을 보여라.
3. $t$에서의 값이 $F(t)$인 함수 $F : \mathbb{R} \to L(\mathbb{R}^2, \mathbb{R}^2)$와 $t$에서의 값이 $F(t)^{-1}$인 함수가 모두 연속임을 보여라($\mathbb{R}$에는 보통 거리).
4. [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (3)을 $A = I$, $B = F(t)$에 쓰면 어떤 $t$에서 $F(t)$가 가역이라는 결론을 얻는가? 1과 견주어라.
:::

:::solution
"연산자 노름 (n)"은 [[operator-norm|선형사상의 연산자 노름]]의 번호이고, "성질 (n)"은 [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 번호이다.

**1.** [[matrix-vector-product|행렬과 벡터의 곱]]의 (1)에 의해 $F(t)x = (x_1 + tx_2,\ x_2)$이다. 그러면
$$
\begin{aligned}
&F(t)\bigl(F(s)x\bigr) \\
&\quad = \bigl((x_1 + sx_2) + tx_2,\ x_2\bigr) \\
&\quad = \bigl(x_1 + (t + s)x_2,\ x_2\bigr) \\
&\quad = F(t + s)x
\end{aligned}
$$
이다([[real-number-arithmetic|실수의 계산 법칙]]의 (K2), (K12)의 (i)). $A(0)$은 단위행렬 $I_2$이므로 행렬과 벡터의 곱의 (3)에 의해 $F(0) = I$이다. 따라서 $F(t) \circ F(-t) = F(0) = I$이고 $F(-t) \circ F(t) = F(0) = I$이다. [[isomorphism|동형사상]]의 (1)에 의해 $F(t)$는 전단사, 곧 가역이고 $F(t)^{-1} = F(-t)$이다.

**2.** $(1, 2)$ 성분만 $1$이고 나머지가 $0$인 행렬을 $E$, $N = T_E$로 두면 $Nx = (x_2, 0)$이고 $F(t)x = x + tNx$이므로, 함수로서 $F(t) = I + tN$이고 $F(t) - I = tN$이다. [[euclidean-metric-on-rn|유클리드 거리]]의 (3)의 (i)과 (2)에 의해 $\lVert Nx \rVert = |x_2| \le \lVert x \rVert$이므로 연산자 노름 (2)에 의해 $\lVert N \rVert_{\mathrm{op}} \le 1$이고, $Ne_2 = e_1$이므로 연산자 노름 (5)의 (i)에 의해 $1 \le \lVert N \rVert_{\mathrm{op}}$이다. 곧 $\lVert N \rVert_{\mathrm{op}} = 1$이고, 성질 (2)의 동차성에 의해 $\lVert F(t) - I \rVert_{\mathrm{op}} = |t|\,\lVert N \rVert_{\mathrm{op}} = |t|$이다.

성질 (2)의 삼각부등식과 연산자 노름 (4)에 의해 $\lVert F(t) \rVert_{\mathrm{op}} \le \lVert I \rVert_{\mathrm{op}} + \lVert tN \rVert_{\mathrm{op}} = 1 + |t|$이다. 한편 $F(t)e_2 = (t, 1)$이고 [[norm-in-inner-product-space|노름]]의 (8)에 의해 $\lVert (t, 1) \rVert = \sqrt{t^2 + 1}$이므로, 연산자 노름 (5)의 (i)에 의해 $\sqrt{1 + t^2} \le \lVert F(t) \rVert_{\mathrm{op}}$이다.

**3.** [[matrix-of-a-linear-map|선형사상의 행렬]]의 (2)에 의해 $[F(t)] = A(t)$이므로, $F$의 네 성분 함수는 $t$에서의 값이 $1$, $t$, $0$, $1$인 함수이다. 상수함수는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)에 의해, 항등함수는 [[lipschitz-map|립시츠 사상]]의 (6)의 (i)과 (3)에 의해 연속이므로, [[continuity-into-linear-maps|선형사상값 함수의 연속과 성분]]의 (2)에 의해 $F$는 연속이다. 1에 의해 모든 $F(t)$는 가역이므로, [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (6)에 의해 $t$에서의 값이 $F(t)^{-1}$인 함수도 연속이다. 이 함수는 1에 의해 $t$에서의 값이 $F(-t)$인 함수와 같다.

**4.** $I^{-1} = I$이고 $\lVert I^{-1} \rVert_{\mathrm{op}} = 1$이므로, 가역 선형사상의 (3)의 가정은 $\lVert I - F(t) \rVert_{\mathrm{op}} < 1$이다. 성질 (2)와 2에 의해 $\lVert I - F(t) \rVert_{\mathrm{op}} = \lVert F(t) - I \rVert_{\mathrm{op}} = |t|$이므로, 그 정리가 주는 결론은 $|t| < 1$인 $t$에서 $F(t)$가 가역이라는 것뿐이다. 1에 의해 실제로는 $|t| \ge 1$인 $t$에서도 $F(t)$가 가역이다. 그 정리의 가정은 가역이기 위한 충분조건이고, 필요조건은 아니다.
:::

:::exercise[연속미분가능한 곡선의 립시츠 어림]
$n$은 자연수이다. $a < b$인 실수 $a$, $b$와 연속미분가능한 곡선 $\gamma : [a, b] \to \mathbb{R}^n$에 대하여 다음을 보여라.

1. $0 \le M$인 실수 $M$이 있어 $[a, b]$의 모든 점 $s$, $t$에서 $\lVert \gamma(t) - \gamma(s) \rVert \le M|t - s|$이다.
2. 1의 $M$으로 집합 $\{\lVert \gamma'(t) \rVert : t \in [a, b]\}$의 상계는 무엇이든 잡을 수 있다.
:::

:::solution
곡선의 미분과 연속미분가능은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이고, "곡선 (n)"은 그 항목의 번호이다. $[a, b]$에는 $\mathbb{R}$의 보통 거리의 부분공간 거리를 준다.

**1. M 을 정하기.** 곡선 (5)에 의해 $\gamma$는 $[a, b]$에서 미분가능하고 도함수 $\gamma' : [a, b] \to \mathbb{R}^n$은 연속이다. [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (3)을 $X = [a, b]$에 쓰면 $t$에서의 값이 $\lVert \gamma'(t) \rVert$인 실함수 $\lVert \gamma' \rVert$는 연속이고, [[continuity-agrees-with-analysis|연속의 두 뜻의 일치]]의 (3)에 의해 해석학 입문의 뜻으로도 연속이다. [[extreme-value-theorem|최대·최소 정리]]의 (2)에 의해 모든 $t \in [a, b]$에서 $\lVert \gamma'(t) \rVert \le \lVert \gamma'(c) \rVert$인 $c \in [a, b]$가 있다. $M = \lVert \gamma'(c) \rVert$로 두면 [[norm-in-inner-product-space|노름]]의 (1)에 의해 $0 \le M$이다.

**1. 두 점 사이.** $s$, $t \in [a, b]$라 하자. $s = t$이면 두 변이 모두 $0$이다. $s < t$라 하자. [[interval|구간]]의 (4)에 의해 $[s, t] \subseteq [a, b]$이므로, $\gamma$를 $[s, t]$로 제한한 곡선 $\eta : [s, t] \to \mathbb{R}^n$의 성분 함수는 $\gamma_k$의 제한이다. [[derivative|미분계수와 도함수]]의 (2)에 의해 $\eta$의 성분 함수는 $[s, t]$의 모든 점 $u$에서 미분가능하고 그 미분계수는 $\gamma_k'(u)$이므로, 곡선의 미분의 정의에 의해 $\eta$는 $[s, t]$에서 미분가능하고 $\eta'(u) = \gamma'(u)$이다. 곡선 (2)에 의해 $\eta$는 연속이다. 곡선 (6)에 의해 $s < t_0 < t$인 $t_0$이 있어
$$
\begin{aligned}
\lVert \gamma(t) - \gamma(s) \rVert &= \lVert \eta(t) - \eta(s) \rVert \\
&\le (t - s)\lVert \gamma'(t_0) \rVert \\
&\le M(t - s)
\end{aligned}
$$
이다(마지막은 $0 < t - s$와 [[order-properties-of-reals|실수의 순서의 성질]]의 (4)의 (iii)). [[absolute-value|절댓값]]의 (1)에 의해 $t - s = |t - s|$이다. $t < s$이면 $s$와 $t$를 바꾸어 같은 부등식을 얻고, 노름 (3)과 절댓값의 (3)에 의해 $\lVert \gamma(t) - \gamma(s) \rVert = \lVert \gamma(s) - \gamma(t) \rVert$, $|s - t| = |t - s|$이다.

**2.** 1의 두 번째 단계는 $M$이 모든 $t \in [a, b]$에서 $\lVert \gamma'(t) \rVert \le M$을 만족한다는 것만 쓴다. 그래서 $M$ 대신 그 집합의 상계 $M'$을 무엇이든 넣어도 같은 단계로 $\lVert \gamma(t) - \gamma(s) \rVert \le M'|t - s|$를 얻는다. 상계 $M'$은 그 집합의 원소 $\lVert \gamma'(a) \rVert$ 이상이므로 [[norm-in-inner-product-space|노름]]의 (1)에 의해 $0 \le M'$이다. 1에서 잡은 $M$은 그런 상계 가운데 가장 작은 것이다.
:::

:::exercise[가역 선형사상 전체가 볼록이 아님을 보이기]
$n$은 자연수이고 $I = i_{\mathbb{R}^n}$이다. 벡터공간 $L(\mathbb{R}^n, \mathbb{R}^n)$에서 가역 선형사상 전체의 집합을 $G$라 하자.

1. 실수 $c$에 대하여 $cI$가 가역인 것은 정확히 $c \ne 0$일 때임을 보여라.
2. $0 \le t \le 1$인 실수 $t$에 대하여 $I$와 $-I$의 볼록 결합 $(1 - t)I + t(-I)$가 $G$에 드는 것은 정확히 $t \ne \tfrac{1}{2}$일 때임을 보이고, $G$가 볼록이 아님을 보여라.
3. [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (3)을 $A = I$에 쓸 때와 $A = -I$에 쓸 때, 2의 볼록 결합이 가역이라는 결론을 얻는 $t$의 범위를 각각 구하라.
:::

:::solution
볼록은 [[convex-set|볼록집합]]의 것이고, $L(\mathbb{R}^n, \mathbb{R}^n)$의 연산은 [[linear-maps-form-a-vector-space|선형사상의 공간]]의 것이다. "가역 (n)"은 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 번호이다.

**1.** $c \ne 0$이면 $(c^{-1}I) \circ (cI) = (cI) \circ (c^{-1}I) = I$이므로 [[isomorphism|동형사상]]의 (1)에 의해 $cI$는 전단사, 곧 가역이다. $c = 0$이면 $0I$는 영사상이고, $e_1 \ne 0_{\mathbb{R}^n}$인데 $(0I)e_1 = 0_{\mathbb{R}^n}$이므로 가역 (1)의 (다)가 성립하지 않아 $0I$는 가역이 아니다.

**2.** 벡터공간의 계산으로 $(1 - t)I + t(-I) = (1 - 2t)I$이다. 1에 의해 이것이 $G$에 드는 것은 정확히 $1 - 2t \ne 0$, 곧 $t \ne \tfrac{1}{2}$일 때이다. 특히 $I$와 $-I$는 $G$에 들지만($t = 0$, $t = 1$) $t = \tfrac{1}{2}$인 볼록 결합은 영사상이라 $G$에 들지 않으므로, 볼록의 정의에 의해 $G$는 볼록이 아니다.

**3.** [[operator-norm|선형사상의 연산자 노름]]의 (4)와 [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (2)의 동차성에 의해 실수 $c$에서 $\lVert cI \rVert_{\mathrm{op}} = |c|$이다. 1의 증명에 의해 $I^{-1} = I$, $(-I)^{-1} = -I$이므로 둘 다 역의 연산자 노름이 $1$이고, 가역 (3)의 가정은 $\lVert A - B \rVert_{\mathrm{op}} < 1$이다.

$A = I$, $B = (1 - 2t)I$이면 $A - B = 2tI$이고 $\lVert A - B \rVert_{\mathrm{op}} = 2t$이므로($0 \le t$), 결론을 얻는 것은 $2t < 1$, 곧 $0 \le t < \tfrac{1}{2}$일 때이다. $A = -I$이면 $A - B = (2t - 2)I$이고 $\lVert A - B \rVert_{\mathrm{op}} = 2 - 2t$이므로($t \le 1$), 결론을 얻는 것은 $2 - 2t < 1$, 곧 $\tfrac{1}{2} < t \le 1$일 때이다. 두 끝에서 쓴 가역 (3)이 합쳐서 정확히 $t \ne \tfrac{1}{2}$인 $t$를 덮고, 가역이 아닌 점 $t = \tfrac{1}{2}$은 두 끝에서 거리가 $\lVert \tfrac{1}{2}I - (\pm I)\rVert_{\mathrm{op}} = \tfrac{1}{2}$인 가운데 점이다.
:::

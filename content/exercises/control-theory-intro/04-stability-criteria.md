---
written_by: Claude
status: reviewed
sources:
  - ref: basar-meyn-perkins-control-system-theory
    loc: "4.8절 연습문제 4.8.6, p.86 — 문제 '방정식 하나로 적분 구하기'의 1과 같은 발상(2 × 2 행렬에서 우변이 −I 인 랴푸노프 방정식을 풀어 안정성을 정한다). 행렬이 다르고, 풀이로 적분의 값을 구하는 2와 3을 더했다"
added: 2026-12-31
---

:::exercise[방정식 하나로 적분 구하기]
$A = \begin{pmatrix} 0 & 1 \\ -2 & -2 \end{pmatrix}$이라 하자.

1. $A^TP + PA = -I_2$인 대칭행렬 $P$를 구하고, 고윳값을 구하지 않고 $A$가 후르비츠 행렬임을 보여라.
2. $x(t) = \exp(tA)x_0$이고 $x_0 = (1, 0)$일 때 $\int_0^\infty \lVert x(t) \rVert^2\,dt$를 구하라.
3. 2의 $x$의 첫째 성분 $x_1$에 대하여 $\int_0^\infty x_1(t)^2\,dt$를 구하라.
:::

:::solution
$P = \begin{pmatrix} p & q \\ q & r \end{pmatrix}$로 두면 $PA = \begin{pmatrix} -2q & p - 2q \\ -2r & q - 2r \end{pmatrix}$이고 $A^TP = (PA)^T$이므로
$$
\begin{aligned}
&A^TP + PA \\
&= \begin{pmatrix} -4q & p - 2q - 2r \\ p - 2q - 2r & 2q - 4r \end{pmatrix}
\end{aligned}
$$
이다.

**1.** $-4q = -1$, $p - 2q - 2r = 0$, $2q - 4r = -1$을 차례로 풀면 $q = \tfrac{1}{4}$, $r = \tfrac{3}{8}$, $p = \tfrac{5}{4}$이다. 곧
$$
P = \begin{pmatrix} 5/4 & 1/4 \\ 1/4 & 3/8 \end{pmatrix}
$$
이다. $\det P = \tfrac{15}{32} - \tfrac{2}{32} = \tfrac{13}{32} > 0$이고 $\operatorname{tr} P = \tfrac{13}{8} > 0$이므로 [[positive-definite-matrix|양의 정부호 행렬]]의 (10)의 (iii)에 의해 $P$는 양의 정부호이다. $I_2$도 양의 정부호이므로 [[lyapunov-equation|랴푸노프 방정식]]의 (4)에 의해 $A$는 후르비츠 행렬이다.

**2.** $A$가 후르비츠 행렬이므로 랴푸노프 방정식의 (1)에 의해 $Q = I_2$인 방정식의 해는 1의 $P$ 하나뿐이고, (2)에 의해
$$
\begin{aligned}
\int_0^\infty \lVert \exp(tA)x_0 \rVert^2\,dt &= \langle Px_0, x_0 \rangle \\
&= \frac{5}{4}
\end{aligned}
$$
이다.

**3.** $Q = \operatorname{diag}(1, 0)$이면 $\langle Qx(t), x(t) \rangle = x_1(t)^2$이다. $-4q = -1$, $p - 2q - 2r = 0$, $2q - 4r = 0$을 풀면 $q = \tfrac{1}{4}$, $r = \tfrac{1}{8}$, $p = \tfrac{3}{4}$이다. 다시 랴푸노프 방정식의 (1)과 (2)에 의해 구하는 값은 $p = \tfrac{3}{4}$이다. 2와 견주면 둘째 성분의 몫은 $\tfrac{5}{4} - \tfrac{3}{4} = \tfrac{1}{2}$이다.
:::

:::exercise[오차다항식의 루스 표와 편각]
$p = X^5 + X^4 + 5X^3 + 2X^2 + 5X + 2$라 하자.

1. $p$의 루스 표를 만들고, $p$의 왼쪽 반평면과 오른쪽 반평면의 근의 개수를 구하라.
2. $\theta : \mathbb{R} \to \mathbb{R}$가 연속이고 모든 실수 $\omega$에서 $p(i\omega) = |p(i\omega)|\exp(i\theta(\omega))$일 때, $\omega$가 $\infty$로 갈 때의 $\theta$의 극한에서 $-\infty$로 갈 때의 극한을 뺀 값을 구하라.
3. $\tilde{p}(s) = p(-s)$로 정한 다항식 $\tilde{p}$에 대하여 2의 값을 구하라.
:::

:::solution
**1.** [[routh-hurwitz-criterion|루스–후르비츠 판정]]의 (3)으로 표를 만들면
$$
\begin{array}{c|ccc}
5 & 1 & 5 & 5 \\
4 & 1 & 2 & 2 \\
3 & 3 & 3 & \\
2 & 1 & 2 & \\
1 & -3 & & \\
0 & 2 & &
\end{array}
$$
이다. 셋째 줄은 $1 \cdot 5 - 1 \cdot 2 = 3$과 $1 \cdot 5 - 1 \cdot 2 = 3$, 넷째 줄은 $\tfrac{3 \cdot 2 - 1 \cdot 3}{3} = 1$과 $\tfrac{3 \cdot 2 - 1 \cdot 0}{3} = 2$, 다섯째 줄은 $\tfrac{1 \cdot 3 - 3 \cdot 2}{1} = -3$, 여섯째 줄은 $\tfrac{(-3) \cdot 2 - 1 \cdot 0}{-3} = 2$이다. 첫 열 $1, 1, 3, 1, -3, 2$에 $0$이 없으므로 루스 열은 끝까지 이어진다. 그 판정의 (1)에 의해 $p$는 허수축 위에 근을 갖지 않고, 부호가 두 번 바뀌므로 오른쪽 반평면의 근은 $r = 2$개이다. 왼쪽 반평면의 근은 $\ell = 5 - 2 = 3$개이다.

**2.** [[argument-change-along-imaginary-axis|허수축을 따라 변하는 편각]]의 (2)에 의해 $\pi(\ell - r) = \pi$이다.

**3.** $\tilde{p}(s) = 0$인 것은 $p(-s) = 0$인 것과 같다. $p(s) = (s - z_1) \cdots (s - z_5)$이면 $\tilde{p}(s) = -(s + z_1) \cdots (s + z_5)$이므로, 근은 나타나는 횟수까지 세어 $-z_1, \dots, -z_5$이다. 따라서 $\tilde{p}$도 허수축 위에 근이 없고 왼쪽 근은 2개, 오른쪽 근은 3개이다. 같은 (2)에 의해 값은 $\pi(2 - 3) = -\pi$이다.
:::

:::exercise[여유를 둔 이득의 범위]
실수 $K$에 대하여 $p_K = X^3 + 7X^2 + 14X + K$라 하자.

1. $p_K$가 후르비츠 다항식인 $K$의 범위를 구하라.
2. $p_K$의 모든 복소수 근의 실수부가 $-1$보다 작은 $K$의 범위를 구하라.
3. 2에서 구한 범위의 두 끝 값에서 $p_K$의 근을 모두 구하라.
:::

:::solution
**1.** [[hurwitz-determinants|후르비츠 행렬식 판정]]의 (3)의 (ii)에 의해 $K > 0$이고 $7 \cdot 14 > K$인 것, 곧 $0 < K < 98$이다.

**2.** $g(s) = p_K(s - 1)$로 정한 다항식 $g$를 생각하자. $g(s) = 0$인 것은 $s - 1$이 $p_K$의 근인 것과 같으므로, $p_K$의 모든 근의 실수부가 $-1$보다 작은 것은 $g$의 모든 근의 실수부가 $0$보다 작은 것, 곧 $g$가 후르비츠 다항식인 것과 같다. 전개하면
$$
\begin{aligned}
g &= (X - 1)^3 + 7(X - 1)^2 \\
&\quad + 14(X - 1) + K \\
&= X^3 + 4X^2 + 3X + (K - 8)
\end{aligned}
$$
이다. 같은 판정에 의해 $K - 8 > 0$이고 $4 \cdot 3 > K - 8$인 것, 곧 $8 < K < 20$이다.

**3.** $K = 8$이면 $g = X(X + 1)(X + 3)$이므로 $p_8$의 근은 $g$의 근에서 $1$을 뺀 $-1$, $-2$, $-4$이다. $K = 20$이면 $g = X^3 + 4X^2 + 3X + 12 = (X + 4)(X^2 + 3)$이므로 $p_{20}$의 근은 $-5$, $-1 + i\sqrt{3}$, $-1 - i\sqrt{3}$이다. 두 끝에서 실수부가 정확히 $-1$인 근이 나타난다.
:::

:::exercise[줄어드는 빠르기를 보증하는 이차형식]
$A$는 $n \times n$ 실행렬이고 $\alpha$는 실수이다.

1. $A$의 특성다항식의 모든 복소수 근의 실수부가 $-\alpha$보다 작은 것은 정확히, 양의 정부호인 $P$가 있어
   $$
   S = -(A^TP + PA + 2\alpha P)
   $$
   도 양의 정부호일 때임을 보여라.
2. 1의 $P$가 있으면 모든 $x_0 \in \mathbb{R}^n$과 $t \ge 0$에서 $x(t) = \exp(tA)x_0$이
   $$
   \begin{aligned}
   &\langle Px(t), x(t) \rangle \\
   &\quad \le \exp(-2\alpha t)\langle Px_0, x_0 \rangle
   \end{aligned}
   $$
   를 만족함을 보여라.
3. $A = \begin{pmatrix} 0 & 1 \\ -2 & -2 \end{pmatrix}$, $P = \begin{pmatrix} 10 & 2 \\ 2 & 3 \end{pmatrix}$이면 $A^TP + PA = -8I_2$이다. 이 $P$로 $\alpha = \tfrac{1}{3}$일 때 1의 조건이 성립함을 보여라. $\alpha = \tfrac{1}{2}$일 때에는 어떤가? 1의 조건은 다른 $P$로 $\alpha = \tfrac{1}{2}$일 때 성립할 수 있는가?
:::

:::solution
**1.** $A_\alpha = A + \alpha I_n$이라 하자. 모든 복소수 $s$에서 $\det(A_\alpha - sI_n) = \det(A - (s - \alpha)I_n)$이므로 $A_\alpha$의 특성다항식의 복소수 근은 $A$의 것에 $\alpha$를 더한 것들이다. 따라서 $A$의 근의 실수부가 모두 $-\alpha$보다 작은 것은 $A_\alpha$가 후르비츠 행렬인 것과 같다. 한편 대칭행렬 $P$에 대하여
$$
\begin{aligned}
&A_\alpha^TP + PA_\alpha \\
&\quad = A^TP + PA + 2\alpha P = -S
\end{aligned}
$$
이다. [[lyapunov-equation|랴푸노프 방정식]]의 (4)의 (i)과 (iii)을 $A_\alpha$에 쓰면 원하는 결론이다.

**2.** $v(t) = \langle Px(t), x(t) \rangle$라 하자. $x' = Ax$이고 $P$는 대칭이므로
$$
\begin{aligned}
v'(t) &= \langle (A^TP + PA)x(t), x(t) \rangle \\
&= -2\alpha v(t) - \langle Sx(t), x(t) \rangle \\
&\le -2\alpha v(t)
\end{aligned}
$$
이다. 따라서 $\exp(2\alpha t)v(t)$의 도함수는 $0$ 이하이고, $t \ge 0$에서 $\exp(2\alpha t)v(t) \le v(0)$이다. 양변에 $\exp(-2\alpha t)$를 곱하면 된다.

**3.** $\operatorname{tr} P = 13 > 0$, $\det P = 26 > 0$이므로 $P$는 양의 정부호이다([[positive-definite-matrix|양의 정부호 행렬]]의 (10)의 (iii)). $S = 8I_2 - 2\alpha P$이다.

$\alpha = \tfrac{1}{3}$이면 $3S = \begin{pmatrix} 4 & -4 \\ -4 & 18 \end{pmatrix}$이고 대각합은 $22$, 행렬식은 $72 - 16 = 56$이므로 $3S$가, 따라서 $S$가 양의 정부호이다. 1의 조건이 성립한다.

$\alpha = \tfrac{1}{2}$이면 $S = \begin{pmatrix} -2 & -2 \\ -2 & 5 \end{pmatrix}$이고 $\langle Se_1, e_1 \rangle = -2 < 0$이므로 이 $P$로는 성립하지 않는다.

그러나 $\det(A - sI_2) = s^2 + 2s + 2$의 근은 $-1 + i$와 $-1 - i$이고 실수부 $-1$은 $-\tfrac{1}{2}$보다 작다. 1에 의해 $\alpha = \tfrac{1}{2}$일 때 조건을 만족하는 다른 $P$가 있다. $P$ 하나가 실패했다고 해서 근이 더 오른쪽에 있다고 말할 수는 없다.
:::

:::exercise[전치행렬과 교환하는 후르비츠 행렬]
$A$는 $n \times n$ 후르비츠 행렬이고 $AA^T = A^TA$라 하자. $S = A + A^T$로 둔다.

1. $S$가 가역임을 보여라.
2. $A^TP + PA = -I_n$의 해가 $P = -S^{-1}$임을 보이고, $-S$가 양의 정부호임을 보여라.
3. $x_0 \ne 0$이면 $t \ge 0$에서 $\lVert \exp(tA)x_0 \rVert$가 순감소함을 보여라.
4. $AA^T = A^TA$라는 가정을 빼면 3의 결론이 거짓이 될 수 있음을 $A = \begin{pmatrix} -1 & 3 \\ 0 & -2 \end{pmatrix}$으로 보여라.
:::

:::hint
1에서는 $Sx_0 = 0$일 때 $S\exp(tA)x_0$이 모든 $t$에서 $0$임을 먼저 보여라.
:::

:::solution
가정에 의해 $SA = A^2 + A^TA = A^2 + AA^T = AS$이다. 전치하면 $A^TS = SA^T$이다.

**1.** $x_0 \in \mathbb{R}^n$이 $Sx_0 = 0$을 만족한다고 하고 $x(t) = \exp(tA)x_0$으로 둔다. $z(t) = Sx(t)$이면 $z' = SAx = ASx = Az$이고 $z(0) = 0$이므로, [[constant-coefficient-linear-system|상수계수 선형 연립 방정식]]의 (2)에 의해 모든 $t$에서 $z(t) = 0$이다. 따라서
$$
\begin{aligned}
\frac{d}{dt}\lVert x(t) \rVert^2 &= 2\langle Ax(t), x(t) \rangle \\
&= \langle Sx(t), x(t) \rangle = 0
\end{aligned}
$$
이고 $\lVert x(t) \rVert$는 상수 $\lVert x_0 \rVert$이다. $A$가 후르비츠 행렬이므로 [[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (2)에 의해 $\lVert x(t) \rVert$는 $t$가 $\infty$로 갈 때 $0$으로 간다. 그러므로 $x_0 = 0$이다. $Sx = 0$의 해가 $0$뿐이므로 [[determinant-and-invertibility|행렬식과 가역성]]의 (1)과 (3)의 (b)에 의해 $S$는 가역이다.

**2.** $SA = AS$의 양쪽에 $S^{-1}$을 곱하면 $AS^{-1} = S^{-1}A$이고, 같은 방법으로 $A^TS^{-1} = S^{-1}A^T$이다. 따라서
$$
\begin{aligned}
&A^T(-S^{-1}) + (-S^{-1})A \\
&\quad = -S^{-1}(A^T + A) = -I_n
\end{aligned}
$$
이다. [[lyapunov-equation|랴푸노프 방정식]]의 (1)에 의해 해는 이것뿐이고, (2)에 의해 $P = -S^{-1}$은 양의 정부호이다. $x \ne 0$이면 $y = -Sx$는 $0$이 아니고 $Py = x$이므로
$$
\begin{aligned}
\langle -Sx, x \rangle &= \langle y, Py \rangle > 0
\end{aligned}
$$
이다. $S$는 대칭이므로 $-S$는 양의 정부호이다.

**3.** $x(t) = \exp(tA)x_0$은 $0$이 되지 않는다($\exp(tA)$가 가역이다. [[properties-of-matrix-exponential|행렬 지수의 성질]]의 (3)). 1의 계산과 2에 의해 $\lVert x(t) \rVert^2$의 도함수는 $\langle Sx(t), x(t) \rangle < 0$이다. 따라서 $\lVert x(t) \rVert^2$과 그 제곱근은 순감소한다.

**4.** $A$의 고윳값은 $-1$과 $-2$이므로 $A$는 후르비츠 행렬이다. $x_0 = (3, 2)$이면 $Ax_0 = (3, -4)$이고 $2\langle Ax_0, x_0 \rangle = 2(9 - 8) = 2 > 0$이다. 곧 $\lVert \exp(tA)x_0 \rVert^2$의 $t = 0$에서의 미분계수가 양수이므로 길이는 처음에 늘어난다.
:::

:::exercise[한 곳에만 있는 마찰]
$J$는 $J^T = -J$인 $n \times n$ 실행렬이고 $C$는 $p \times n$ 실행렬이다. $A = J - \tfrac{1}{2}C^TC$라 하자.

1. $A^T + A = -C^TC$임을 보이고, $(A, C)$의 관측할 수 없는 부분공간과 $(J, C)$의 관측할 수 없는 부분공간이 같음을 보여라.
2. $A$가 후르비츠 행렬인 것은 정확히 $(J, C)$가 관측가능할 때임을 보여라.
3. $c \ne 0$이고
   $$
   J = \begin{pmatrix} 0 & 1 & 0 \\ -1 & 0 & 1 \\ 0 & -1 & 0 \end{pmatrix}
   $$
   이라 하자. $C = \begin{pmatrix} c & 0 & 0 \end{pmatrix}$일 때와 $C = \begin{pmatrix} 0 & c & 0 \end{pmatrix}$일 때 $A$가 후르비츠 행렬인지 정하라. 후르비츠 행렬이 아닌 경우에는 $0$으로 가지 않는 $x' = Ax$의 해를 하나 적어라.
:::

:::solution
**1.** $J^T + J = O$이고 $C^TC$는 대칭이므로 $A^T + A = -C^TC$이다.

$\mathcal{N}(A, C)$, $\mathcal{N}(J, C)$를 두 부분공간이라 하자. $w \in \mathbb{R}^n$이 $Cw = 0$이면 $Aw = Jw$이다. [[observability-gramian|관측가능성 그람 행렬과 계수 조건]]의 (2)의 (ii)에 의해 $\mathcal{N}(A, C)$는 $A$-불변이고 $\operatorname{Ker} C$에 포함된다. $w \in \mathcal{N}(A, C)$이면 $Jw = Aw \in \mathcal{N}(A, C)$이므로 $\mathcal{N}(A, C)$는 $J$-불변이기도 하다. 같은 (ii)를 $(J, C)$에 쓰면 $\mathcal{N}(A, C) \subseteq \mathcal{N}(J, C)$이다. $A$와 $J$의 자리를 바꾸면 거꾸로 된 포함도 나온다.

**2.** 1에 의해 $P = I_n$은 $A^TP + PA = -C^TC$를 만족하는 양의 정부호 행렬이다.

$(J, C)$가 관측가능하면 [[observability|관측가능성]]의 (2)에 의해 $\mathcal{N}(J, C) = \{0\}$이고, 1에 의해 $(A, C)$도 관측가능하다. [[lyapunov-equation-with-output|출력이 있는 랴푸노프 방정식]]의 (3)에 의해 $A$는 후르비츠 행렬이다.

거꾸로 $A$가 후르비츠 행렬이면 그 항목의 (4)에 의해 이 방정식의 해는 $I_n$ 하나뿐이고 $\mathcal{N}(A, C) = \operatorname{Ker} I_n = \{0\}$이다. 1에 의해 $\mathcal{N}(J, C) = \{0\}$이므로 $(J, C)$는 관측가능하다.

**3.** $J^T = -J$이므로 2를 쓸 수 있다.

*$C = \begin{pmatrix} c & 0 & 0 \end{pmatrix}$일 때.* $C$, $CJ$, $CJ^2$은 차례로 $\begin{pmatrix} c & 0 & 0 \end{pmatrix}$, $\begin{pmatrix} 0 & c & 0 \end{pmatrix}$, $\begin{pmatrix} -c & 0 & c \end{pmatrix}$이다. $c \ne 0$이므로 세 행은 일차독립이고 $\mathcal{O}(J, C)$의 계수는 $3$이다. 관측가능성 그람 행렬과 계수 조건의 (3)에 의해 $(J, C)$는 관측가능하고, $A$는 후르비츠 행렬이다.

*$C = \begin{pmatrix} 0 & c & 0 \end{pmatrix}$일 때.* $w = (1, 0, 1)$이면 $Jw = 0$이고 $Cw = 0$이므로 $Aw = 0$이다. 따라서 $w \ne 0$은 $\mathcal{N}(J, C)$에 들고 $A$는 후르비츠 행렬이 아니다. 값이 늘 $(1, 0, 1)$인 상수 곡선이 $0$으로 가지 않는 해이다. 가운데에 있는 마찰은 가운데가 멈춘 상태를 없애지 못한다.
:::

:::exercise[두 안정한 다항식의 평균]
1. $p_1 = X^3 + X^2 + 2X + 1$과 $p_2 = X^3 + 3X^2 + 6X + 17$은 후르비츠 다항식이지만 $\tfrac{1}{2}(p_1 + p_2)$는 아님을 보이고, 그 다항식의 오른쪽 반평면의 근의 개수를 구하라.
2. $A_1$과 $A_2$가 $n \times n$ 실행렬이고, 양의 정부호인 하나의 $P$에 대하여 $-(A_1^TP + PA_1)$과 $-(A_2^TP + PA_2)$가 모두 양의 정부호라 하자. $0 \le s \le 1$이면 $sA_1 + (1 - s)A_2$가 후르비츠 행렬임을 보여라.
3. 1의 $p_1$과 $p_2$의 [[companion-matrix|동반행렬]]을 $A_1$과 $A_2$라 하자. 두 행렬 저마다에는 2의 조건을 만족하는 양의 정부호 행렬이 있지만, 둘에 함께 쓸 수 있는 $P$는 없음을 보여라.
:::

:::solution
**1.** [[hurwitz-determinants|후르비츠 행렬식 판정]]의 (3)의 (ii)를 쓴다. $p_1$은 $1 \cdot 2 > 1 \cdot 1$, $p_2$는 $3 \cdot 6 = 18 > 17$이고 필요한 계수가 양수이므로 둘 다 후르비츠 다항식이다. 평균은
$$
g = X^3 + 2X^2 + 4X + 9
$$
이고 $2 \cdot 4 = 8 < 9$이므로 후르비츠 다항식이 아니다. 루스 표의 첫 열은 $1$, $2$, $\tfrac{2 \cdot 4 - 1 \cdot 9}{2} = -\tfrac{1}{2}$, $9$이다. $0$이 없고 부호가 두 번 바뀌므로 [[routh-hurwitz-criterion|루스–후르비츠 판정]]의 (1)에 의해 오른쪽 반평면의 근은 두 개이다.

**2.** $A = sA_1 + (1 - s)A_2$, $Q_j = -(A_j^TP + PA_j)$라 하면
$$
\begin{aligned}
&A^TP + PA \\
&\quad = -\bigl(sQ_1 + (1 - s)Q_2\bigr)
\end{aligned}
$$
이다. $x \ne 0$이면 $\langle Q_1x, x \rangle$와 $\langle Q_2x, x \rangle$는 양수이고, $s$와 $1 - s$는 $0$ 이상이며 적어도 하나는 양수이므로 $sQ_1 + (1 - s)Q_2$는 양의 정부호이다. [[lyapunov-equation|랴푸노프 방정식]]의 (4)에 의해 $A$는 후르비츠 행렬이다.

**3.** 체 위의 동반행렬의 (2)에 의해 $\det(XI_3 - A_j) = p_j$이므로 1에 의해 $A_1$과 $A_2$는 후르비츠 행렬이다. 랴푸노프 방정식의 (4)에 의해 저마다 알맞은 양의 정부호 행렬이 있다.

동반행렬의 마지막 행은 계수에 $-1$을 곱한 것이고 나머지 행은 다항식에 상관없다. 따라서 $\tfrac{1}{2}(A_1 + A_2)$는 $g$의 동반행렬이고, 그 특성다항식은 $g$이므로 1에 의해 후르비츠 행렬이 아니다. 함께 쓸 수 있는 $P$가 있으면 2에서 $s = \tfrac{1}{2}$로 두어 모순을 얻는다. 그런 $P$는 없다.
:::

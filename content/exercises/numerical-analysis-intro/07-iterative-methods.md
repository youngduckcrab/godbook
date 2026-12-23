---
written_by: Claude
status: reviewed
sources:
  - ref: dionne-numerical-analysis
    loc: "Exercises, solve_equ_B.tex:2210 — 문제 '두 식의 차례와 두 방법'과 같은 발상(가우스–자이델 방법이 수렴하도록 식을 다시 적기. 거기서는 $3 \\times 3$ 방정식 하나이다)"
  - ref: dionne-numerical-analysis
    loc: "Exercises, solve_equ_B.tex:2662 — 문제 '$2 \\times 2$ 행렬에서 가장 좋은 이완 매개변수'와 같은 종류($2 \\times 2$ 행렬에서 수렴이 가장 빠를 것으로 보이는 $\\omega$를 묻는다. 거기서는 아래삼각행렬이다)"
  - ref: vaes-numerical-analysis
    loc: "Exercises, notes/mainmatter/linear_equations/linear_exercises.typ:360 — 문제 '$2 \\times 2$ 행렬에서 가장 좋은 이완 매개변수'와 같은 종류(이산 라플라스 행렬에서 가장 좋은 $\\omega$의 식을 찾기)"
  - ref: vaes-numerical-analysis
    loc: "Exercises, notes/mainmatter/linear_equations/linear_exercises.typ:507 — 문제 '성분이 차례로 넘어가는 반복'의 2와 같은 발상(최대 행 합이 $1$보다 작다는 것이 수렴에 필요한지를 묻는다)"
  - ref: vaes-numerical-analysis
    loc: "Exercises, notes/mainmatter/eigenproblems.typ:1057, 1070 — 문제 '잔차로 고윳값 가두기'와 같은 주제(잔차로 고윳값의 자리를 어림하는 부등식의 증명. 1070 은 대각화 가능한 행렬의 경우이다)"
added: 2026-12-23
---

:::exercise[성분이 차례로 넘어가는 반복]
실수 $a$, $b$, $c$에 대하여 $G = \begin{pmatrix} 0 & a & 0 \\ 0 & 0 & b \\ c & 0 & 0 \end{pmatrix}$이라 하고, $A = I_3 - G$의 분리 $M = I_3$, $N = G$와 $f \in \mathbb{R}^3$이 정하는 반복 $x_{k+1} = Gx_k + f$를 생각한다([[splitting-iteration|행렬의 분리로 만드는 반복법]]).

1. $\operatorname{spr}(G) = \sqrt[3]{|abc|}$임을 보여라.
2. $a = 4$, $b = \dfrac{1}{2}$, $c = \dfrac{1}{4}$이면 이 반복은 모든 $f$와 $x_0$에서 수렴함을 보여라. $x_0 - x_* = (0, 1, 0)$일 때 $x_k - x_*$($1 \le k \le 3$)를 구하고, 최댓값 노름이 걸음마다 줄지는 않음을 확인하여라.
3. $abc = -1$이면 $A$는 가역이지만, $x_0 \ne A^{-1}f$인 모든 $x_0$에서 $(x_k)$가 수렴하지 않음을 보여라.
:::

:::solution
**1.** 곱하면 $G^2 = \begin{pmatrix} 0 & 0 & ab \\ bc & 0 & 0 \\ 0 & ca & 0 \end{pmatrix}$이고 $G^3 = abc\,I_3$이다. [[spectral-radius|스펙트럼 반지름]]의 (3)에 의해 $\operatorname{spr}(G^3) = |abc|$이고, 같은 항목의 (1)의 (iii)에 의해 $\operatorname{spr}(G)^3 = \operatorname{spr}(G^3)$이다. $\operatorname{spr}(G) \ge 0$이므로 결론이 나온다. 고윳값을 하나하나 구할 필요가 없다.

**2.** $|abc| = \dfrac{1}{2}$이므로 $\operatorname{spr}(G) < 1$이고, 반복법 항목의 (3)에 의해 $A$는 가역이며 반복은 늘 $x_* = A^{-1}f$로 수렴한다. 최대 행 합은 $\lVert G \rVert_{\mathrm{row}} = 4$이므로 이 수만 보고는 알 수 없다. 같은 항목의 (2)에 의해 $x_k - x_* = G^k(x_0 - x_*)$이고 $G(v_1, v_2, v_3) = \left(4v_2, \dfrac{1}{2}v_3, \dfrac{1}{4}v_1\right)$이므로 차례로
$$
(4, 0, 0), \quad (0, 0, 1), \quad \left(0, \tfrac{1}{2}, 0\right)
$$
이다. 최댓값 노름은 $1, 4, 1, \dfrac{1}{2}$이다. 첫걸음에서 네 배가 되지만 세 걸음마다 보면 절반이 된다.

**3.** $(I_3 - G)(I_3 + G + G^2) = I_3 - G^3 = 2I_3$이므로 $A$는 가역이다. $e = x_0 - A^{-1}f \ne 0$이라 하면 $x_{3k} - A^{-1}f = G^{3k}e = (-1)^ke$이다. $0$이 아닌 $e$의 성분에서 이 열은 두 값을 번갈아 가지므로 $(x_k)$는 수렴하지 않는다.
:::

:::exercise[두 식의 차례와 두 방법]
$a$, $b$, $c$, $d$가 모두 $0$이 아닌 실수이고 $ad \ne bc$라 하자. $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$와 두 행을 바꾼 $A' = \begin{pmatrix} c & d \\ a & b \end{pmatrix}$를 생각한다. 야코비 방법과 가우스–자이델 방법은 [[jacobi-and-gauss-seidel-methods|야코비 방법과 가우스–자이델 방법]]의 것이다. "모든 출발점에서 수렴한다"는 오른쪽 변과 출발점이 무엇이든 해로 수렴한다는 뜻으로 쓴다.

1. $A$에서 $G_{\mathrm{GS}}$를 구하고, 두 방법이 모든 출발점에서 수렴하는 것은 정확히 $|bc| < |ad|$일 때임을 보여라.
2. $|ad| \ne |bc|$이면 $A$와 $A'$ 가운데 정확히 하나에서 두 방법이 모든 출발점에서 수렴하고, $|ad| = |bc|$이면 어느 쪽에서도 그렇지 않음을 보여라.
3. $A = \begin{pmatrix} 1 & 3 \\ -1 & 4 \end{pmatrix}$는 강한 대각우세가 아니지만 두 방법이 모든 출발점에서 수렴함을 확인하고, $Ax = (4, 3)$을 $x_0 = 0$에서 가우스–자이델 방법으로 두 걸음 셈하여 오차가 걸음마다 몇 배가 되는지 구하여라.
:::

:::solution
**1.** $D + L = \begin{pmatrix} a & 0 \\ c & d \end{pmatrix}$, $U = \begin{pmatrix} 0 & b \\ 0 & 0 \end{pmatrix}$이므로
$$
\begin{aligned}
G_{\mathrm{GS}} &= -\frac{1}{ad}\begin{pmatrix} d & 0 \\ -c & a \end{pmatrix}\begin{pmatrix} 0 & b \\ 0 & 0 \end{pmatrix} \\
&= \begin{pmatrix} 0 & -b/a \\ 0 & bc/(ad) \end{pmatrix}
\end{aligned}
$$
이다. [[spectral-radius|스펙트럼 반지름]]의 (3)에 의해 $\operatorname{spr}(G_{\mathrm{GS}}) = \dfrac{|bc|}{|ad|}$이다. $A$는 가역이므로 [[splitting-iteration|행렬의 분리로 만드는 반복법]]의 (3)에 의해 가우스–자이델 방법이 모든 출발점에서 수렴하는 것은 정확히 $|bc| < |ad|$일 때이다. $2 \times 2$ 행렬은 삼중대각행렬이므로 [[iterative-methods-examples|이산 라플라스 행렬과 반복법]]의 (3)에 의해 야코비 방법도 정확히 그때 수렴한다.

**2.** $A'$에서는 $ad$와 $bc$의 구실이 바뀌어, 두 방법이 모든 출발점에서 수렴하는 것은 정확히 $|ad| < |bc|$일 때이다. $|ad| \ne |bc|$이면 두 부등식 가운데 정확히 하나가 성립하고, $|ad| = |bc|$이면 어느 것도 성립하지 않는다.

**3.** 첫 행에서 $|1| < |3|$이므로 강한 대각우세가 아니다. $|bc| = 3 < 4 = |ad|$이므로 1에 의해 수렴한다. 해는 $(1, 1)$이다. $x_0 = 0$에서
$$
\begin{aligned}
x_1 &= \left(4, \tfrac{3 + 4}{4}\right) = \left(4, \tfrac{7}{4}\right), \\
x_2 &= \left(4 - \tfrac{21}{4}, \tfrac{1}{4}\left(3 - \tfrac{5}{4}\right)\right) \\
&= \left(-\tfrac{5}{4}, \tfrac{7}{16}\right)
\end{aligned}
$$
이다. 오차는 $x_1 - x_* = \left(3, \dfrac{3}{4}\right)$, $x_2 - x_* = \left(-\dfrac{9}{4}, -\dfrac{9}{16}\right)$로 $-\dfrac{3}{4}$배이다. $G_{\mathrm{GS}} = \begin{pmatrix} 0 & -3 \\ 0 & -3/4 \end{pmatrix}$의 상은 고윳값 $-\dfrac{3}{4}$에 속하는 고유벡터 $(4, 1)$의 배수로 이루어지므로, 첫걸음 뒤의 오차는 늘 이 비로 줄어든다. 첫걸음에서는 $(-1, -1)$이 $\left(3, \dfrac{3}{4}\right)$이 되어 최댓값 노름이 커졌다.
:::

:::exercise[두 걸음 크기를 번갈아 쓰는 리처드슨 방법]
$A$가 대칭이고 양의 정부호인 실행렬이고, 가장 작은 고윳값이 $1$, 가장 큰 고윳값이 $9$라 하자. $x_* = A^{-1}b$이고
$$
\alpha = \frac{1}{5 - 2\sqrt{2}}, \qquad \beta = \frac{1}{5 + 2\sqrt{2}}
$$
이다. $x_0$에서 출발하여 $x_{2k+1} = x_{2k} + \alpha(b - Ax_{2k})$, $x_{2k+2} = x_{2k+1} + \beta(b - Ax_{2k+1})$로 정한다. $\lVert \cdot \rVert_A$는 [[successive-over-relaxation|이완 방법과 양의 정부호 행렬]]의 노름이다.

1. $q(t) = (1 - \alpha t)(1 - \beta t)$로 두면 $x_{2k+2} - x_* = q(A)(x_{2k} - x_*)$이고 $q(t) = \dfrac{(t - 5)^2 - 8}{17}$임을 보여라.
2. 모든 $k$에서 $\lVert x_{2k} - x_* \rVert_A \le \left(\dfrac{8}{17}\right)^k\lVert x_0 - x_* \rVert_A$임을 보여라. 걸음 크기 하나만 쓰는 리처드슨 방법에서 두 걸음의 반복 행렬의 스펙트럼 반지름은 가장 작아도 $\dfrac{16}{25}$임을 보이고 견주어라.
3. 걸음 크기 $\alpha$만 쓰는 리처드슨 방법은 모든 출발점에서 수렴하지는 않음을 보여라.
:::

:::solution
**1.** $b = Ax_*$이므로 $x_{2k+1} - x_* = (I - \alpha A)(x_{2k} - x_*)$이고 $x_{2k+2} - x_* = (I - \beta A)(x_{2k+1} - x_*)$이다. 두 행렬의 곱은 $I - (\alpha + \beta)A + \alpha\beta A^2 = q(A)$이다. $(5 - 2\sqrt{2})(5 + 2\sqrt{2}) = 17$이므로 $\alpha\beta = \dfrac{1}{17}$, $\alpha + \beta = \dfrac{10}{17}$이고
$$
\begin{aligned}
q(t) &= \frac{t^2 - 10t + 17}{17} \\
&= \frac{(t - 5)^2 - 8}{17}
\end{aligned}
$$
이다.

**2.** $A$의 고윳값 $\lambda$는 $1 \le \lambda \le 9$이므로 $0 \le (\lambda - 5)^2 \le 16$이고 $|q(\lambda)| \le \dfrac{8}{17}$이다. [[conjugate-gradient-error-bound|켤레기울기 방법의 오차]]의 (1)의 (ii)에 의해 $\lVert q(A)v \rVert_A \le \dfrac{8}{17}\lVert v \rVert_A$이므로 $k$에 대한 귀납으로 부등식이 나온다.

걸음 크기 하나만 쓰면 두 걸음의 반복 행렬은 $G^2$이다. [[spectral-radius|스펙트럼 반지름]]의 (1)의 (iii)과 [[splitting-iteration|행렬의 분리로 만드는 반복법]]의 (5)의 (iii)에 의해
$$
\begin{aligned}
\operatorname{spr}(G^2) &= \operatorname{spr}(G)^2 \\
&\ge \left(\frac{9 - 1}{9 + 1}\right)^2 = \frac{16}{25}
\end{aligned}
$$
이다. 번갈아 쓴 두 걸음의 행렬 $q(A)$는 노름 $\lVert \cdot \rVert_A$가 유도하는 행렬 노름이 $\dfrac{8}{17}$ 이하이므로, [[powers-of-a-matrix-and-spectral-radius|스펙트럼 반지름과 행렬의 거듭제곱]]의 (3)에 의해 스펙트럼 반지름도 $\dfrac{8}{17}$ 이하이다. $8 \cdot 25 = 200 < 272 = 16 \cdot 17$이므로 $\dfrac{8}{17} < \dfrac{16}{25}$이다.

**3.** 반복법 항목의 (5)의 (ii)에 의해 걸음 크기 $\alpha$에서 스펙트럼 반지름이 $1$보다 작은 것은 정확히 $\alpha < \dfrac{2}{9}$일 때이다. $\sqrt{2} > 1$이므로 $5 - 2\sqrt{2} < 3$이고 $\alpha > \dfrac{1}{3} > \dfrac{2}{9}$이다. 따라서 같은 항목의 (3)에 의해 수렴하지 않는 출발점이 있다. 큰 고윳값 쪽의 오차를 키우는 걸음도 다음 걸음과 짝을 지으면 두 걸음 전체로는 오차를 줄인다.
:::

:::exercise[$2 \times 2$ 행렬에서 가장 좋은 이완 매개변수]
$A = \begin{pmatrix} 1 & 4/5 \\ 4/5 & 1 \end{pmatrix}$이고, 실수 $\omega \ne 0$에서 $G_\omega$는 [[successive-over-relaxation|이완 방법과 양의 정부호 행렬]]의 반복 행렬이다.

1. $G_\omega$를 구하고, 그 고윳값이 $(\lambda - 1 + \omega)^2 = \dfrac{16}{25}\omega^2\lambda$의 복소수인 근과 같음을 보여라.
2. $\operatorname{spr}(G_{5/4}) = \dfrac{1}{4}$임을 보여라. $\operatorname{spr}(G_{\mathrm{J}})$, $\operatorname{spr}(G_{\mathrm{GS}})$는 얼마인가?
3. $\dfrac{5}{4}$가 아닌 모든 $\omega \ne 0$에서 $\operatorname{spr}(G_\omega) > \dfrac{1}{4}$임을 보여라.
:::

:::solution
"이완 (n)"은 그 항목의 번호이다.

**1.** 이완 (2)에서 $b = 0$으로 두면 한 걸음은 $y_1 = (1 - \omega)x_1 - \dfrac{4\omega}{5}x_2$이고 $y_2 = (1 - \omega)x_2 - \dfrac{4\omega}{5}y_1$이므로
$$
G_\omega = \begin{pmatrix} 1 - \omega & -\frac{4\omega}{5} \\ -\frac{4\omega(1 - \omega)}{5} & 1 - \omega + \frac{16\omega^2}{25} \end{pmatrix}
$$
이다. 대각성분의 합은 $2(1 - \omega) + \dfrac{16}{25}\omega^2$이고, 이완 (3)에 의해 행렬식은 $(1 - \omega)^2$이다. 따라서 고윳값은
$$
\begin{aligned}
&\lambda^2 - \left(2(1 - \omega) + \tfrac{16}{25}\omega^2\right)\lambda \\
&\quad + (1 - \omega)^2 = 0
\end{aligned}
$$
의 근이고, 왼쪽은 $(\lambda - 1 + \omega)^2 - \dfrac{16}{25}\omega^2\lambda$이다.

**2.** $\omega = \dfrac{5}{4}$이면 $\dfrac{16}{25}\omega^2 = 1$이므로 식은 $\left(\lambda + \dfrac{1}{4}\right)^2 = \lambda$, 곧 $\left(\lambda - \dfrac{1}{4}\right)^2 = 0$이다. 그러므로 고윳값은 $\dfrac{1}{4}$뿐이다. $\omega = 1$이면 $\lambda^2 = \dfrac{16}{25}\lambda$이므로 이완 (2)에 의해 $\operatorname{spr}(G_{\mathrm{GS}}) = \dfrac{16}{25}$이다. $G_{\mathrm{J}} = \begin{pmatrix} 0 & -4/5 \\ -4/5 & 0 \end{pmatrix}$은 대칭이고 고윳값이 $\dfrac{4}{5}$, $-\dfrac{4}{5}$이므로 $\operatorname{spr}(G_{\mathrm{J}}) = \dfrac{4}{5}$이다.

**3.** 이완 (3)에 의해 $\operatorname{spr}(G_\omega) \ge |\omega - 1|$이다. $\omega > \dfrac{5}{4}$이거나 $\omega < \dfrac{3}{4}$이면 오른쪽이 $\dfrac{1}{4}$보다 크다.

$\dfrac{3}{4} \le \omega < \dfrac{5}{4}$라 하고 $p(\lambda) = (\lambda - 1 + \omega)^2 - \dfrac{16}{25}\omega^2\lambda$라 하자.
$$
\begin{aligned}
p\left(\tfrac{1}{4}\right) &= \left(\omega - \tfrac{3}{4}\right)^2 - \left(\tfrac{2\omega}{5}\right)^2 \\
&= \left(\tfrac{3\omega}{5} - \tfrac{3}{4}\right)\left(\tfrac{7\omega}{5} - \tfrac{3}{4}\right)
\end{aligned}
$$
이다. 첫 인자는 $\omega < \dfrac{5}{4}$이므로 음수이고, 둘째 인자는 $\dfrac{7}{5} \cdot \dfrac{3}{4} = \dfrac{21}{20} > \dfrac{3}{4}$이므로 양수이다. 따라서 $p\left(\dfrac{1}{4}\right) < 0$이다. $p$는 $\lambda^2$의 계수가 $1$인 이차 다항함수이므로 큰 $\lambda$에서 양수이고, [[intermediate-value-theorem|사잇값 정리]]에 의해 $\dfrac{1}{4}$보다 큰 실근을 갖는다. 스펙트럼 반지름의 정의에 의해 $\operatorname{spr}(G_\omega) > \dfrac{1}{4}$이다.
:::

:::exercise[단위행렬에 $v_jv_k$를 더한 행렬의 켤레기울기 방법]
$v \in \mathbb{R}^n$이 $0$이 아니고, $A$는 $(j, k)$ 성분이 $v_jv_k$인 행렬에 $I_n$을 더한 행렬이라 하자. "켤레 (n)"은 [[conjugate-gradient-method|켤레기울기 방법]]의 번호이다.

1. $A$는 대칭이고 양의 정부호이며, $b$와 $x_0$이 무엇이든 켤레기울기 방법에서 $x_2 = A^{-1}b$임을 보여라.
2. $n = 3$, $v = (1, 1, 1)$, $b = (1, 0, 0)$, $x_0 = 0$일 때 $x_1$, $x_2$를 구하여라.
3. $x_0 = 0$이고 $b \ne 0$이라 하자. $x_1 = A^{-1}b$인 것은 정확히 $b$가 $v$의 실수배이거나 $\langle b, v \rangle = 0$일 때임을 보여라.
:::

:::solution
$Ax = x + \langle v, x \rangle v$이다.

**1.** $A$의 성분은 $j$와 $k$를 바꾸어도 같으므로 대칭이고, $\langle Ax, x \rangle = \lVert x \rVert^2 + \langle v, x \rangle^2$은 $x \ne 0$이면 양수이므로 양의 정부호이다. $\lambda \ne 1$이 $A$의 고윳값이고 $x$가 그 고유벡터이면 $(\lambda - 1)x = \langle v, x \rangle v$이므로 $x$는 $v$의 배수이고 $\lambda = 1 + \lVert v \rVert^2$이다. 따라서 서로 다른 고윳값은 $1$과 $1 + \lVert v \rVert^2$ 가운데에만 있어 많아야 두 개이다. 켤레 (3)의 (iii)에 의해 고윳값의 개수 $m \le 2$에서 $x_m = A^{-1}b$이고, 해에 닿은 뒤에는 바뀌지 않으므로 $x_2 = A^{-1}b$이다.

**2.** $A = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}$이다. $r_0 = p_0 = (1, 0, 0)$, $Ap_0 = (2, 1, 1)$이므로 $\alpha_0 = \dfrac{1}{2}$이고
$$
\begin{aligned}
x_1 &= \left(\tfrac{1}{2}, 0, 0\right), \\
r_1 &= \left(0, -\tfrac{1}{2}, -\tfrac{1}{2}\right), \\
\beta_0 &= \tfrac{1}{2}, \\
p_1 &= \left(\tfrac{1}{2}, -\tfrac{1}{2}, -\tfrac{1}{2}\right)
\end{aligned}
$$
이다. $Ap_1 = (0, -1, -1)$이고 $\langle Ap_1, p_1 \rangle = 1$이므로 $\alpha_1 = \dfrac{1}{2}$이고
$$
x_2 = \left(\tfrac{3}{4}, -\tfrac{1}{4}, -\tfrac{1}{4}\right)
$$
이다. $Ax_2 = (1, 0, 0)$이다.

**3.** $x_0 = 0$이면 $r_0 = p_0 = b$이고 $x_1 = \alpha_0b$이다. $x_1 = A^{-1}b$이면 $\alpha_0Ab = b$이고, $b \ne 0$이므로 $\alpha_0 \ne 0$이며 $b$는 $A$의 고유벡터이다. 거꾸로 $b$가 고유벡터이면 켤레 (3)의 (ii)를 $m = 1$로 써서 $x_1 = A^{-1}b$이다. 그러므로 $b$가 고유벡터인 것이 언제인지 보면 된다.

$Ab = \lambda b$이면 $(\lambda - 1)b = \langle v, b \rangle v$이다. $\langle v, b \rangle \ne 0$이면 오른쪽이 $0$이 아니므로 $\lambda \ne 1$이고 $b$는 $v$의 배수이다. 거꾸로 $\langle v, b \rangle = 0$이면 $Ab = b$이고, $b$가 $v$의 배수이면 $Ab = (1 + \lVert v \rVert^2)b$이다.
:::

:::exercise[거듭제곱 방법을 쓰기 전에 행렬 옮기기]
$A$가 서로 다른 고윳값이 정확히 $5$, $1$, $-3$인 실대칭행렬이라 하고, $E$를 $5$에 속하는 고유공간, $v$를 $\operatorname{proj}_E v \ne 0$인 벡터라 하자. 실수 $c$에 대하여 $A + cI$에 대한 [[power-method|거듭제곱 방법]]을 $v$에서 시작한다.

1. $A + cI$에서 그 항목의 (1)의 상황이 $\lambda_1 = 5 + c$로 성립하는 $c$를 모두 구하여라.
2. 1의 $c$에서 (1)의 $q$를 $c$의 함수로 적고, 가장 작아지는 $c$와 그때의 $q$를 구하여라.
3. (1)의 오른쪽에 나오는 $q^k$이 $\dfrac{1}{1000}$ 이하가 되는 가장 작은 $k$를 $c = 0$과 2의 $c$에서 구하여라.
:::

:::solution
**1.** $(A + cI)x = (\lambda + c)x$인 것은 정확히 $Ax = \lambda x$일 때이므로 $A + cI$의 고윳값은 $5 + c$, $1 + c$, $-3 + c$이고 고유공간은 $A$의 것과 같다. 필요한 것은 $5 + c \ne 0$과 $|1 + c| < |5 + c|$, $|c - 3| < |5 + c|$이다. 두 부등식을 제곱하면
$$
\begin{aligned}
(5 + c)^2 - (1 + c)^2 &= 8(c + 3), \\
(5 + c)^2 - (c - 3)^2 &= 16(c + 1)
\end{aligned}
$$
이 양수라는 것이므로 $c > -3$이고 $c > -1$이다. 따라서 구하는 $c$는 $c > -1$인 모든 실수이다. 이때 $5 + c > 0$이다.

**2.** $q$는 $\dfrac{|1 + c|}{5 + c}$와 $\dfrac{|c - 3|}{5 + c}$ 가운데 크거나 같은 쪽이다.

- $-1 < c \le 1$이면 $3 - c \ge 1 + c > 0$이므로 $q = \dfrac{3 - c}{5 + c} = \dfrac{8}{5 + c} - 1$이고, $c$가 커지면 작아진다.
- $c \ge 1$이면 $1 + c \ge |c - 3|$이므로 $q = \dfrac{1 + c}{5 + c} = 1 - \dfrac{4}{5 + c}$이고, $c$가 커지면 커진다.

따라서 $c = 1$에서 가장 작고 그 값은 $\dfrac{1}{3}$이다. 옮긴 행렬의 고윳값은 $6$, $2$, $-2$로, 나머지 두 고윳값의 가운데가 $0$에 온다.

**3.** $c = 0$이면 $q = \dfrac{3}{5}$이다. $1000 \cdot 3^{13} = 1594323000 > 1220703125 = 5^{13}$이고 $1000 \cdot 3^{14} = 4782969000 < 6103515625 = 5^{14}$이므로 $k = 14$이다. $c = 1$이면 $q = \dfrac{1}{3}$이고 $3^6 = 729 < 1000 < 2187 = 3^7$이므로 $k = 7$이다. 이것은 (1)의 상한을 견준 것이다.
:::

:::exercise[잔차로 고윳값 가두기]
"거듭제곱 (n)"은 [[power-method|거듭제곱 방법]]의 번호이다.

1. $A = \begin{pmatrix} 2 & 1 & 0 \\ 1 & 3 & 1 \\ 0 & 1 & 4 \end{pmatrix}$와 $w = (1, 3, 4)$, $\mu = \dfrac{19}{4}$에 거듭제곱 (5)를 써서, $A$의 고윳값 가운데 $\mu$와의 차가 $\dfrac{1}{14}$보다 작은 것이 있음을 보여라.
2. $A$의 고윳값을 모두 구하여, 1의 고윳값을 $\lambda_*$로 하고 $\mu = \dfrac{19}{4}$만큼 옮긴 역반복에서 거듭제곱 (4)의 $q$가 $\dfrac{2}{49}$보다 작음을 보여라.
3. 거듭제곱 (5)에서 대칭이라는 가정을 뺄 수 없음을 보여라. 곧 모든 양수 $\varepsilon$에 대하여, $2 \times 2$ 실행렬 $B$와 단위벡터 $x$, 실수 $\mu$로서 $\lVert Bx - \mu x \rVert < \varepsilon$이지만 $B$의 모든 고윳값 $\lambda$에서 $|\lambda - \mu| = 1$인 것이 있음을 보여라.
:::

:::solution
**1.** $Aw = (5, 14, 19)$이고 $\mu w = \left(\dfrac{19}{4}, \dfrac{57}{4}, 19\right)$이므로 $Aw - \mu w = \left(\dfrac{1}{4}, -\dfrac{1}{4}, 0\right)$이다. $x = \dfrac{w}{\lVert w \rVert}$라 하면 $\lVert w \rVert^2 = 26$이고
$$
\begin{aligned}
\lVert Ax - \mu x \rVert^2 &= \frac{1/8}{26} = \frac{1}{208} \\
&< \frac{1}{196}
\end{aligned}
$$
이다. $196 = 14^2$이므로 거듭제곱 (5)에 의해 결론이 나온다.

**2.** $s = \lambda - 3$으로 두면
$$
\begin{aligned}
&\det(A - \lambda I_3) \\
&\quad = (-1 - s)\bigl((-s)(1 - s) - 1\bigr) \\
&\qquad - (1 - s) \\
&\quad = -s^3 + 3s
\end{aligned}
$$
이므로 고윳값은 $3$, $3 + \sqrt{3}$, $3 - \sqrt{3}$이다. $\left|3 - \dfrac{19}{4}\right| = \dfrac{7}{4}$이고 $3 - \sqrt{3} < 3$이므로 이 둘은 $\mu$에서 $\dfrac{7}{4}$ 이상 떨어져 있다. 따라서 1의 고윳값은 $\lambda_* = 3 + \sqrt{3}$이고 $|\lambda_* - \mu| < \dfrac{1}{14}$이다. $\mu$는 고윳값이 아니므로 거듭제곱 (4)를 쓸 수 있고
$$
q < \frac{1/14}{7/4} = \frac{2}{49}
$$
이다.

**3.** 양수 $M$에 대하여 $B = \begin{pmatrix} 0 & M \\ 0 & 0 \end{pmatrix}$, $x = \dfrac{1}{\sqrt{M^2 + 1}}(M, 1)$, $\mu = 1$이라 하자. $Bx = \dfrac{1}{\sqrt{M^2 + 1}}(M, 0)$이므로
$$
\begin{aligned}
\lVert Bx - \mu x \rVert &= \frac{1}{\sqrt{M^2 + 1}} \\
&< \frac{1}{M}
\end{aligned}
$$
이다. $M = \dfrac{1}{\varepsilon}$로 잡으면 $\varepsilon$보다 작다. $B$는 위삼각행렬이고 고윳값은 $0$뿐이므로 $|\lambda - \mu| = 1$이다.
:::

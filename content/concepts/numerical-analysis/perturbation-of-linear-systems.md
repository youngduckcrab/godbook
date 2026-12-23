---
title: 연립일차방정식의 섭동
title_en: Perturbation of Linear Systems
aliases: [연립일차방정식의 섭동, 섭동 정리, 후진 오차, perturbation of linear systems, perturbation theorem, backward error]
kind: theorem
field: numerical-analysis
msc: ["65F35", "15A12"]
level: undergrad
summary: 가역행렬 A 를 E 만큼, 오른쪽 변 b 를 g 만큼 바꾸었을 때 해가 얼마나 달라지는지를 조건수로 어림한다. A 의 역행렬과 E 의 유도 노름의 곱이 1 보다 작으면 바뀐 행렬도 가역이고 해의 상대 오차는 두 상대 변화의 합에 조건수를 곱하고 1 에서 그 곱을 뺀 수로 나눈 것 이하이다. 거꾸로 아무 벡터 y 나 조금 바꾼 방정식의 정확한 해로 볼 수 있고, 필요한 가장 작은 변화는 잔차의 크기를 y 의 크기로 나눈 것이다.
requires: [real-number-arithmetic, order-properties-of-reals, matrix, matrix-product, invertible-matrix, invertible-matrix-over-a-field, matrices-and-linear-maps-over-a-field, standard-inner-product, norm-in-inner-product-space, largest-singular-value, operator-norm-examples, normed-space, norms-on-finite-dimensional-spaces, invertible-operators-and-neumann-series, induced-matrix-norm, condition-number]
proof: full
sources:
  - ref: dionne-numerical-analysis
    loc: "Error estimates, solve_equ_C.tex:927–1005 (행렬과 오른쪽 변이 함께 바뀔 때의 정리와 증명), 699–743"
    checked: original
    note: "(2)의 둘째 부등식이 그 정리이다. 출처는 I + A⁻¹E 의 역을 어림하고, 이 항목은 (1)에서 A + E 의 역을 어림한 뒤 y − x 에 쓴다. 절대 오차의 꼴은 증명의 도중에 나온다. 704–743 줄의 따름정리가 (1)의 첫 부등식이고, 699 줄은 그 앞의 명제를 Banach Lemma 라고 부른다."
  - ref: vaes-numerical-analysis
    loc: "Conditioning, notes/mainmatter/linear_equations/linear_conditioning.typ:108–190 (노이만 보조정리와 행렬의 변화), 218–250 (예); Exercises, notes/mainmatter/eigenproblems.typ:1086–1118"
    checked: original
    note: "160–190 줄은 b 를 그대로 두고 행렬만 바꾼 경우이다((2)에서 g = 0). 153 줄은 유한 합 Σ_{k≤n} ‖B‖^k 를 1/(1 − ‖B‖) 과 같다고 적는데 이하라고 해야 맞다. eigenproblems.typ 의 연습문제는 어림한 고유벡터를 정확한 것으로 만드는 가장 작은 행렬의 변화를 계수가 1 인 행렬로 찾고 backward error 라 부른다. (4)의 (ii)를 고유벡터에 대하여 말한 것이다."
  - ref: lebl-basic-analysis-2
    loc: "8.2절 8.2.1소절 Norms, Proposition 8.2.6, pp.23–24"
    checked: original
    note: "Proposition 8.2.6 의 앞부분이 유한차원 노름 공간의 연산자로 적은 (1)의 첫 주장이다(‖A − B‖ < 1/‖A⁻¹‖ 이면 B 도 가역). (1)의 증명은 바나흐 공간의 가역인 작용소를 조금 바꾼 것의 어림을 인용한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$이 자연수이고 $A$, $E$가 $n \times n$ 실행렬이며 $N$이 $\mathbb{R}^n$ 위의 [[normed-space|노름]]이라 하자. $\lVert A \rVert_N$은 [[induced-matrix-norm|유도 행렬 노름]], $\operatorname{cond}_N(A)$와 잔차는 [[condition-number|행렬의 조건수]]의 것이고, $\lVert \cdot \rVert$는 [[standard-inner-product|표준내적]]의 [[norm-in-inner-product-space|노름]], $\gamma_A$는 [[largest-singular-value|가장 큰 특잇값과 행렬의 크기]]의 것이다.

(1)–(3)에서는 $A$가 [[invertible-matrix|가역]]이라 하고
$$
\begin{aligned}
\theta &= \lVert A^{-1} \rVert_N \lVert E \rVert_N \\
&= \operatorname{cond}_N(A)\, \frac{\lVert E \rVert_N}{\lVert A \rVert_N}
\end{aligned}
$$
로 둔다.

1. (바뀐 행렬의 역) $\theta < 1$이면 $A + E$는 가역이고 다음이 성립한다.
   $$
   \begin{aligned}
   &\lVert (A + E)^{-1} \rVert_N \le \frac{\lVert A^{-1} \rVert_N}{1 - \theta}, \\
   &\lVert (A + E)^{-1} - A^{-1} \rVert_N \\
   &\quad \le \frac{\theta\, \lVert A^{-1} \rVert_N}{1 - \theta}
   \end{aligned}
   $$
2. (섭동 정리) $\theta < 1$이고 $b, g, x, y \in \mathbb{R}^n$이 $Ax = b$, $(A + E)y = b + g$를 만족하면
   $$
   \begin{aligned}
   &N(y - x) \\
   &\quad \le \frac{\lVert A^{-1} \rVert_N}{1 - \theta} \\
   &\qquad \cdot \bigl( N(g) + \lVert E \rVert_N N(x) \bigr)
   \end{aligned}
   $$
   이다. $b \ne 0$이면
   $$
   \begin{aligned}
   &\frac{N(y - x)}{N(x)} \\
   &\quad \le \frac{\operatorname{cond}_N(A)}{1 - \theta} \\
   &\qquad \cdot \Bigl( \frac{N(g)}{N(b)} + \frac{\lVert E \rVert_N}{\lVert A \rVert_N} \Bigr)
   \end{aligned}
   $$
   이다.
3. ($y$로 나눈 상대 오차) $\theta$에 대한 가정 없이, $Ax = b$이고 $(A + E)y = b$이면 $N(y - x) \le \theta N(y)$이다. 따라서 $y \ne 0$이면
   $$
   \frac{N(y - x)}{N(y)} \le \operatorname{cond}_N(A)\, \frac{\lVert E \rVert_N}{\lVert A \rVert_N}
   $$
   이다.
4. (후진 오차) $A$가 가역이라고 가정하지 않는다. $b, y \in \mathbb{R}^n$이고 $y \ne 0$이며 $r = b - Ay$라 하자.
   - (i) $(A + E)y = b$인 것은 정확히 $Ey = r$일 때이고, 이때 $N(r)/N(y) \le \lVert E \rVert_N$이다.
   - (ii) $(j, k)$ 성분이 $r_j y_k/\lVert y \rVert^2$인 $n \times n$ 행렬을 $E_0$이라 하면 $(A + E_0)y = b$이고 $\gamma_{E_0} = \lVert r \rVert/\lVert y \rVert$이다. 곧 $(A + E)y = b$인 행렬 $E$ 가운데 $E_0$이 $\gamma_E$를 가장 작게 한다.
:::

:::english
Let $n$ be a natural number, let $A$, $E$ be $n \times n$ real matrices, and let $N$ be a norm on $\mathbb{R}^n$. The number $\lVert A \rVert_N$ is as in the entry on induced matrix norms, $\operatorname{cond}_N(A)$ and residuals are as in the entry on condition numbers, $\lVert \cdot \rVert$ is the norm of the standard inner product, and $\gamma_A$ is as in the entry on the largest singular value.

In (1)–(3) let $A$ be invertible and set
$$
\begin{aligned}
\theta &= \lVert A^{-1} \rVert_N \lVert E \rVert_N \\
&= \operatorname{cond}_N(A)\, \frac{\lVert E \rVert_N}{\lVert A \rVert_N}
\end{aligned}.
$$

1. (Inverse of the changed matrix) If $\theta < 1$, then $A + E$ is invertible and the following hold.
   $$
   \begin{aligned}
   &\lVert (A + E)^{-1} \rVert_N \le \frac{\lVert A^{-1} \rVert_N}{1 - \theta}, \\
   &\lVert (A + E)^{-1} - A^{-1} \rVert_N \\
   &\quad \le \frac{\theta\, \lVert A^{-1} \rVert_N}{1 - \theta}
   \end{aligned}
   $$
2. (Perturbation theorem) If $\theta < 1$ and $b, g, x, y \in \mathbb{R}^n$ satisfy $Ax = b$ and $(A + E)y = b + g$, then
   $$
   \begin{aligned}
   &N(y - x) \\
   &\quad \le \frac{\lVert A^{-1} \rVert_N}{1 - \theta} \\
   &\qquad \cdot \bigl( N(g) + \lVert E \rVert_N N(x) \bigr).
   \end{aligned}
   $$
   If $b \ne 0$, then
   $$
   \begin{aligned}
   &\frac{N(y - x)}{N(x)} \\
   &\quad \le \frac{\operatorname{cond}_N(A)}{1 - \theta} \\
   &\qquad \cdot \Bigl( \frac{N(g)}{N(b)} + \frac{\lVert E \rVert_N}{\lVert A \rVert_N} \Bigr).
   \end{aligned}
   $$
3. (Relative error divided by $y$) Without any assumption on $\theta$, if $Ax = b$ and $(A + E)y = b$, then $N(y - x) \le \theta N(y)$. Hence, if $y \ne 0$,
   $$
   \frac{N(y - x)}{N(y)} \le \operatorname{cond}_N(A)\, \frac{\lVert E \rVert_N}{\lVert A \rVert_N}.
   $$
4. (**Backward error**) Here $A$ is not assumed to be invertible. Let $b, y \in \mathbb{R}^n$ with $y \ne 0$ and let $r = b - Ay$.
   - (i) $(A + E)y = b$ holds exactly when $Ey = r$, and in that case $N(r)/N(y) \le \lVert E \rVert_N$.
   - (ii) If $E_0$ is the $n \times n$ matrix whose $(j, k)$ entry is $r_j y_k/\lVert y \rVert^2$, then $(A + E_0)y = b$ and $\gamma_{E_0} = \lVert r \rVert/\lVert y \rVert$. That is, among the matrices $E$ with $(A + E)y = b$, the matrix $E_0$ makes $\gamma_E$ smallest.
:::

## 직관

행렬의 성분도 재거나 셈해서 얻은 값이면 오차가 있습니다. $A$ 대신 $A + E$로 방정식을 풀었을 때 먼저 걱정할 것은 $A + E$가 가역이기는 한가입니다. [[condition-number|행렬의 조건수]]의 (3)에 따르면 가역이 아닌 행렬까지는 상대적으로 $1/\operatorname{cond}_N(A)$만큼은 떨어져 있습니다. $E$가 그보다 작다는 조건이 바로 $\theta < 1$입니다.

(2)의 식에서 $\theta$가 $0$에 가까우면 분모는 거의 $1$이고, 해의 상대 오차는 대략 "조건수 곱하기 자료의 상대 오차"입니다. $\theta$가 $1$에 가까워지면 어림이 한없이 커지는데, 가역이 아닌 행렬이 가까이 있을 수 있기 때문입니다.

(4)는 보는 방향을 뒤집습니다. 어떤 방법으로 얻은 $y$가 참된 해와 얼마나 다른지는 알기 어렵지만, "$y$는 어떤 방정식의 정확한 해인가"라는 물음에는 잔차만으로 답할 수 있습니다. 잔차가 작으면 $y$는 조금 바꾼 방정식의 정확한 해입니다. 자료에 이미 그만한 오차가 있다면, 자료만으로는 $y$와 참된 해 가운데 어느 쪽이 맞는지 가릴 수 없습니다. 이렇게 얻은 변화의 크기를 후진 오차라 하고, 그것을 (3)에 넣으면 해의 오차에 대한 어림이 나옵니다.

## 증명

:::idea
(1)은 가역인 작용소를 조금 바꾼 것의 어림이다. (2)는 두 방정식을 빼서 $(A + E)(y - x) = g - Ex$를 얻고, (3)은 $A(y - x) = -Ey$를 얻어 역행렬의 노름을 곱한다. (4)의 $E_0$은 $y$를 $r$로 보내고 $y$에 수직인 벡터를 $0$으로 보내는 행렬이다.
:::

:::hint
(2)에서 $(A + E)x = b + Ex$입니다. $(A + E)y = b + g$에서 이것을 빼 보세요.
:::

:::proof
**(1).** [[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (3)에 의해 $(\mathbb{R}^n, N)$은 바나흐 공간이다. [[invertible-operators-and-neumann-series|가역인 작용소와 노이만 급수]]의 (5)를 $T = T_A$, $S = T_{A+E}$에 쓴다. $S - T = T_E$이므로 그 항목의 $r$은 $\theta$이다. $S$가 가역이므로 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (2)에 의해 $A + E$가 가역이고 $S^{-1} = T_{(A+E)^{-1}}$이며, 두 어림은 그 항목의 두 어림이다.

**(2).** $(A + E)(y - x) = (b + g) - (Ax + Ex) = g - Ex$이다. (1)과 유도 행렬 노름의 (1)의 (i)에 의해
$$
\begin{aligned}
&N(y - x) \\
&\quad \le \lVert (A + E)^{-1} \rVert_N N(g - Ex) \\
&\quad \le \frac{\lVert A^{-1} \rVert_N}{1 - \theta} \\
&\qquad \cdot \bigl( N(g) + \lVert E \rVert_N N(x) \bigr)
\end{aligned}
$$
이다. $b \ne 0$이면 $x \ne 0$이고 $N(b) = N(Ax) \le \lVert A \rVert_N N(x)$이므로 $N(g)/N(x) \le \lVert A \rVert_N N(g)/N(b)$이다. 위 식을 $N(x)$로 나누고 이것을 쓴 뒤 $\lVert A \rVert_N$을 묶어 내면 둘째 부등식이다.

**(3).** $A(y - x) = Ay - b = -Ey$이므로 $y - x = -A^{-1}Ey$이고, $N(y - x) \le \lVert A^{-1} \rVert_N \lVert E \rVert_N N(y)$이다.

**(4).** (i) $(A + E)y = b$는 $Ey = b - Ay = r$과 같은 말이다. 이때 $N(r) = N(Ey) \le \lVert E \rVert_N N(y)$이다. (ii) $E_0 x$의 $j$번째 성분은 $r_j \langle y, x \rangle/\lVert y \rVert^2$이므로 $E_0 x = \frac{\langle y, x \rangle}{\lVert y \rVert^2}\, r$이고 $E_0 y = r$이다. [[operator-norm-examples|연산자 노름의 예]]의 (3)에 의해 $\gamma_{E_0} = \lVert r \rVert \lVert y \rVert/\lVert y \rVert^2$이다. 마지막 문장은 (i)을 $N = \lVert \cdot \rVert$에 쓴 것이다.
:::

## 예시와 반례

:::example[(1)과 (2)에서 등호가 되는 경우]
$A = I_n$, $E = -\theta I_n$이고 $0 \le \theta < 1$이면 어떤 노름 $N$에서도 $\lVert A^{-1} \rVert_N \lVert E \rVert_N = \theta$입니다. $(A + E)^{-1} = \frac{1}{1 - \theta} I_n$이고 $(A + E)^{-1} - A^{-1} = \frac{\theta}{1 - \theta} I_n$이므로 (1)의 두 부등식은 등호입니다. $g = 0$이면 $y = \frac{1}{1 - \theta}\, x$이고 $N(y - x) = \frac{\theta}{1 - \theta} N(x)$여서 (2)의 두 부등식도 등호입니다. $\theta = 1/10$이면 행렬이 상대적으로 $1/10$만큼 바뀔 때 해는 $1/9$만큼 바뀝니다.
:::

:::example[어림한 해를 정확한 해로 갖는 방정식]
$A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$, $b = (3, 2)$의 해는 $(1, 1)$입니다. 어림한 해 $y = (1, 9/10)$의 잔차는 $r = (3, 2) - (29/10, 19/10) = (1/10, 1/10)$이고 $\lVert y \rVert^2 = 181/100$입니다. (4)의 (ii)의 행렬은
$$
E_0 = \frac{1}{181} \begin{pmatrix} 10 & 9 \\ 10 & 9 \end{pmatrix}
$$
이고, $E_0 y = \frac{1}{181}(18.1, 18.1) = r$입니다. $\gamma_{E_0} = \lVert r \rVert/\lVert y \rVert = \sqrt{2/181}$은 약 $0.105$입니다. $y$는 성분을 $10/181$ 이하만큼 바꾼 방정식의 정확한 해입니다.
:::

:::counterexample[곱이 1 이어서 결론이 깨진 예]
$A = I_2$, $E = \begin{pmatrix} -1 & 0 \\ 0 & 0 \end{pmatrix}$이면 유클리드 노름에서도 최댓값 노름에서도 $\theta = 1$이고, $A + E = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$은 가역이 아닙니다. $b = (1, 0)$이면 $(A + E)y = b$의 해가 없습니다. $b = (0, 1)$이면 모든 실수 $t$에서 $y = (t, 1)$이 해이고 $x = (0, 1)$이므로, $N(y - x)$를 $N(x)$의 정해진 배수로 누를 수 없습니다. 이때도 (3)은 성립합니다. 최댓값 노름에서 $|t| \le \max\{|t|, 1\}$입니다.
:::

## 확인 질문

:::check[$\theta \ge 1$이면 $A + E$는 가역이 아닌가?]
그렇지 않을 수 있습니다. $E = A$이면 $\theta = \operatorname{cond}_N(A) \ge 1$이지만 $A + E = 2A$는 가역입니다. $\theta < 1$은 가역이 되기에 충분한 조건일 뿐입니다.
:::

:::check[잔차만 알 때 해의 상대 오차를 어떻게 어림하는가?]
$A$가 가역이고 $y \ne 0$이라 합시다. (4)의 (ii)의 $E_0$을 유클리드 노름의 (3)에 넣으면
$$
\frac{\lVert y - x \rVert}{\lVert y \rVert} \le \operatorname{cond}(A)\, \frac{\lVert r \rVert}{\gamma_A \lVert y \rVert}
$$
입니다. 오른쪽은 조건수와 후진 오차의 상대 크기의 곱입니다. $\operatorname{cond}(A)/\gamma_A = \gamma_{A^{-1}}$이므로 이 식은 $\lVert y - x \rVert \le \gamma_{A^{-1}} \lVert r \rVert$과 같은 말이고, [[condition-number|행렬의 조건수]]의 (5)의 첫 부등식입니다.
:::

---
written_by: Claude
status: reviewed
added: 2026-12-29
---

:::exercise[두 자리를 정한 행렬의 대각합]
$X \in \mathrm{Sym}_3(\mathbb{R})$가 $X \succeq O$, $x_{1,2} = 1$, $x_{2,3} = 1$을 만족할 때 $\operatorname{tr} X$를 가장 작게 하려 한다.

1. 이 문제를 준정부호 계획 (P)로 적고 쌍대 문제 (D)를 적어라.
2. $y_1^2 + y_2^2 \le 4$인 것이 $y$가 (D)의 가능한 점인 것과 같음을 보여라.
3. (P)의 최적값이 $2\sqrt{2}$임을 보이고 최적해를 하나 구하라.
4. (P)의 최적해가 하나뿐임을 보여라.
:::

:::solution
**1.** $C = I_3$, $b = (1, 1)$이고
$$
\begin{gathered}
A_1 = \begin{pmatrix} 0 & \frac{1}{2} & 0 \\ \frac{1}{2} & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}, \\
A_2 = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & \frac{1}{2} \\ 0 & \frac{1}{2} & 0 \end{pmatrix}
\end{gathered}
$$
이면 $\langle A_1, X \rangle = x_{1,2}$, $\langle A_2, X \rangle = x_{2,3}$이다. (D)는 $y_1 + y_2$를
$$
Z(y) = \begin{pmatrix} 1 & -\frac{y_1}{2} & 0 \\ -\frac{y_1}{2} & 1 & -\frac{y_2}{2} \\ 0 & -\frac{y_2}{2} & 1 \end{pmatrix} \succeq O
$$
에서 최대화하는 문제이다.

**2.** $Z(y)$의 이차형식은
$$
\begin{aligned}
&x_1^2 + x_2^2 + x_3^2 - y_1x_1x_2 - y_2x_2x_3 \\
&\quad = \Bigl(x_1 - \frac{y_1}{2}x_2\Bigr)^2 + \Bigl(x_3 - \frac{y_2}{2}x_2\Bigr)^2 \\
&\qquad + \Bigl(1 - \frac{y_1^2 + y_2^2}{4}\Bigr)x_2^2
\end{aligned}
$$
이다. $y_1^2 + y_2^2 \le 4$이면 $0$ 이상이다. $y_1^2 + y_2^2 > 4$이면 $\bigl(\frac{y_1}{2}, 1, \frac{y_2}{2}\bigr)$에서 음수이다.

**3.** $y = (\sqrt{2}, \sqrt{2})$는 2에 의해 가능한 점이고 값은 $2\sqrt{2}$이다. $v = (1, \sqrt{2}, 1)$이라 하고 $X = \frac{1}{\sqrt{2}}P_v$, 곧
$$
X = \begin{pmatrix} \frac{1}{\sqrt{2}} & 1 & \frac{1}{\sqrt{2}} \\ 1 & \sqrt{2} & 1 \\ \frac{1}{\sqrt{2}} & 1 & \frac{1}{\sqrt{2}} \end{pmatrix}
$$
이라 하자. [[cone-of-positive-semidefinite-matrices|양의 준정부호 행렬의 뿔]]의 (1)의 (iii)과 (4)에 의해 $X \succeq O$이고, 두 조건을 만족하며 $\operatorname{tr} X = 2\sqrt{2}$이다. 두 값이 같으므로 [[semidefinite-program|준정부호 계획과 쌍대 문제]]의 (2)에 의해 둘 다 최적해이고 최적값은 $2\sqrt{2}$이다.

**4.** $X$가 최적해이고 $y = (\sqrt{2}, \sqrt{2})$라 하자. 같은 번호에 의해 $Z(y)X = O$이므로 $X$의 열은 모두 $Z(y)w = 0_{\mathbb{R}^3}$인 $w$이다. 그런 $w$에서는 2의 이차형식이 $0$이므로 $w_1 = w_3 = \frac{1}{\sqrt{2}}w_2$이고, $w$는 $v$의 배수이다. $X$의 $k$번째 열을 $\beta_kv$라 하면 $x_{j,k} = \beta_kv_j$이다. 대칭이므로 $\beta_kv_1 = \beta_1v_k$이고, $v_1 = 1$이므로 $\beta_k = \beta_1v_k$이다. 곧 $X = \beta_1P_v$이고, $x_{1,2} = \sqrt{2}\beta_1 = 1$에서 $\beta_1$이 정해진다.
:::

:::exercise[행 하나를 덧붙인 행렬]
$n$은 자연수, $A \in \mathrm{Sym}_n(\mathbb{R})$, $b \in \mathbb{R}^n$이고 $c$는 실수이다.
$$
M = \begin{pmatrix} A & b \\ b^T & c \end{pmatrix} \in \mathrm{Sym}_{n+1}(\mathbb{R})
$$
라 하자. $b$를 $n \times 1$ 행렬로 보았다.

1. $A$가 양의 정부호이면, $M \succeq O$인 것은 정확히 $c \ge \langle A^{-1}b, b \rangle$일 때임을 보여라.
2. 1에서 $A \succeq O$만 가정하면, $c$를 아무리 크게 잡아도 $M \succeq O$가 아닌 $A$, $b$가 있음을 보여라.
3. $x \in \mathbb{R}^n$과 실수 $s$에 대하여
   $$
   \begin{pmatrix} sI_n & x \\ x^T & s \end{pmatrix} \succeq O
   $$
   인 것은 정확히 $\lVert x \rVert \le s$일 때임을 보여라.
:::

:::solution
**1.** $w = A^{-1}b$라 하자([[positive-definite-matrix|양의 정부호 행렬]]의 (6)의 (i)에 의해 $A$는 가역이다). $x \in \mathbb{R}^n$과 실수 $s$를 이어 붙인 벡터에서 $M$의 이차형식의 값은
$$
\begin{aligned}
&\langle Ax, x \rangle + 2s\langle b, x \rangle + cs^2 \\
&\quad = \langle A(x + sw), x + sw \rangle \\
&\qquad + s^2\bigl(c - \langle w, b \rangle\bigr)
\end{aligned}
$$
이다. $\langle Aw, x \rangle = \langle b, x \rangle$이고 $\langle Aw, w \rangle = \langle b, w \rangle$이기 때문이다. $c \ge \langle w, b \rangle$이면 이 값은 $0$ 이상이다. 거꾸로 $M \succeq O$이면 $s = 1$, $x = -w$를 넣어 $c - \langle w, b \rangle \ge 0$을 얻는다.

**2.** $n = 1$, $A = O$, $b = (1)$이면 $M$의 $(1, 1)$ 성분은 $0$이고 $(1, 2)$ 성분은 $1$이다. [[cone-of-positive-semidefinite-matrices|양의 준정부호 행렬의 뿔]]의 (6)의 (i)에 의해 어떤 $c$에서도 $M \succeq O$가 아니다.

**3.** $s > 0$이면 $sI_n$은 양의 정부호이므로 1에 의해 조건은 $s \ge \frac{1}{s}\lVert x \rVert^2$, 곧 $\lVert x \rVert \le s$이다. $s = 0$이면 대각성분이 모두 $0$이므로, 양의 준정부호 행렬의 뿔의 (6)의 (i)에 의해 행렬이 양의 준정부호인 것은 정확히 $x = 0_{\mathbb{R}^n}$일 때이고, 이것은 $\lVert x \rVert \le 0$과 같다. $s < 0$이면 대각성분이 음수이므로 양의 준정부호가 아니고, $\lVert x \rVert \le s$도 성립하지 않는다.
:::

:::exercise[제곱근은 순서를 지킨다]
$n$은 자연수이고 $A, B \in \mathrm{Sym}_n(\mathbb{R})$가 $A \succeq B \succeq O$를 만족한다고 하자. $D = \sqrt{A} - \sqrt{B}$라 하자.

1. $v \in \mathbb{R}^n$이고 $Dv = \mu v$이면
   $$
   \begin{aligned}
   &\langle (A - B)v, v \rangle \\
   &\quad = \mu\langle (\sqrt{A} + \sqrt{B})v, v \rangle
   \end{aligned}
   $$
   임을 보여라.
2. $\sqrt{A} \succeq \sqrt{B}$임을 보여라.
:::

:::solution
**1.** $\sqrt{A}$와 $\sqrt{B}$는 대칭이므로
$$
\begin{aligned}
\langle (A - B)v, v \rangle &= \lVert \sqrt{A}v \rVert^2 - \lVert \sqrt{B}v \rVert^2 \\
&= \langle (\sqrt{A} - \sqrt{B})v, \\
&\qquad (\sqrt{A} + \sqrt{B})v \rangle \\
&= \mu\langle v, (\sqrt{A} + \sqrt{B})v \rangle
\end{aligned}
$$
이다.

**2.** [[positive-definite-matrix|양의 정부호 행렬]]의 (3)의 (ii)에 의해 $D$의 모든 고윳값이 $0$ 이상임을 보이면 된다. $\mu < 0$인 고윳값이 있다고 하고 $v$를 그 고유벡터라 하자. $A - B \succeq O$이므로 1의 왼쪽은 $0$ 이상이다. $\sqrt{A} + \sqrt{B} \succeq O$이므로 오른쪽은 $0$ 이하이다. 따라서
$$
\langle \sqrt{A}v, v \rangle + \langle \sqrt{B}v, v \rangle = 0
$$
이고, 두 항이 모두 $0$ 이상이므로 둘 다 $0$이다. 양의 정부호 행렬의 (5)의 (ii)에 의해 $\sqrt{A}v = \sqrt{B}v = 0_{\mathbb{R}^n}$이고 $Dv = 0_{\mathbb{R}^n}$이다. $Dv = \mu v$이고 $\mu \ne 0$, $v \ne 0_{\mathbb{R}^n}$이므로 모순이다.
:::

:::exercise[세 반공간의 공통부분]
$n$은 자연수이고 $u_1, u_2, u_3 \in \mathbb{R}^n$은 단위벡터이며 $\theta_{i,j} = \arccos \langle u_i, u_j \rangle$이다. $B$는 [[volume-between-two-half-spaces|두 반공간 사이에 낀 공의 부피]]의 닫힌 단위공이다.

1. $\langle x, u_1 \rangle$, $\langle x, u_2 \rangle$, $\langle x, u_3 \rangle$이 모두 $0$ 이상이거나 모두 음수인 $x \in B$ 전체의 부피가
   $$
   \Bigl(1 - \frac{\theta_{1,2} + \theta_{1,3} + \theta_{2,3}}{2\pi}\Bigr)\operatorname{vol}(B)
   $$
   임을 보여라. 따라서 $\theta_{1,2} + \theta_{1,3} + \theta_{2,3} \le 2\pi$이다.
2. 세 수가 모두 $0$ 이상인 $x \in B$ 전체의 부피를 구하라.
3. 세 벡터가 서로 직교하면 2의 부피는 $B$의 부피의 몇 배인가?
:::

:::solution
**1.** 두 반공간 사이에 낀 공의 부피의 (4)의 $p_\varepsilon$($\varepsilon \in \{1, -1\}^3$)을 쓴다. 세 부호가 모두 같은 두 $\varepsilon$에 대한 $p_\varepsilon$의 합을 $P$라 하자. 세 부호가 모두 같지 않으면 $\varepsilon_i \ne \varepsilon_j$인 짝 $i < j$는 정확히 두 개이고, 모두 같으면 없다. $\varepsilon_i \ne \varepsilon_j$인 $\varepsilon$에 대한 $p_\varepsilon$의 합은 그 항목의 (3)에 의해 $\frac{\theta_{i,j}}{\pi}$이다. 세 짝에 대하여 더하면
$$
\frac{\theta_{1,2} + \theta_{1,3} + \theta_{2,3}}{\pi} = 2(1 - P)
$$
이고 $P$가 나온다. $P \ge 0$이므로 각의 합은 $2\pi$ 이하이다.

**2.** 모두 $0$ 이상인 부분을 $S_+$, 모두 음수인 부분을 $S_-$라 하자. $x$를 $-x$로 보내는 사상에 의한 $S_-$의 상 $S'$은 세 수가 모두 양수인 $x \in B$ 전체이고, [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (3)에 의해 부피가 $S_-$와 같다. $S_+ - S'$은 어떤 $i$에서 $\langle x, u_i \rangle = 0$인 점으로만 이루어지므로, 두 반공간 사이에 낀 공의 부피의 (1)에 의해 부피가 $0$이다. 따라서 $S_+$와 $S_-$의 부피는 같고, 1의 절반인
$$
\begin{aligned}
&\operatorname{vol}(S_+) \\
&= \Bigl(\frac{1}{2} - \frac{\theta_{1,2} + \theta_{1,3} + \theta_{2,3}}{4\pi}\Bigr)\operatorname{vol}(B)
\end{aligned}
$$
이다.

**3.** 세 각이 모두 $\frac{\pi}{2}$이므로 $\frac{1}{2} - \frac{3}{8} = \frac{1}{8}$배이다.
:::

:::exercise[홀수 사이클의 최대 절단]
$n$은 $3$ 이상인 홀수이다. $W$는 $1 \le j < n$에서 $w_{j,j+1} = w_{j+1,j} = 1$이고 $w_{1,n} = w_{n,1} = 1$이며 나머지 성분이 $0$인 $n \times n$ 행렬이다.

1. $\operatorname{mc}(W) = n - 1$임을 보여라.
2. $\operatorname{sd}(W) \le \frac{n}{2}\bigl(1 + \cos\frac{\pi}{n}\bigr)$임을 보여라.
3. 평면의 단위벡터로 만든 $X \in \mathcal{E}_n$으로 2의 등호가 성립함을 보여라.
4. 3의 $X$를 괴만스–윌리엄슨 정리의 (2)로 반올림하면 절단의 무게의 평균은 얼마인가?
:::

:::solution
**1.** $\varepsilon \in \{1, -1\}^n$이라 하자. $\varepsilon_1$에서 시작해 사이클을 한 바퀴 돌아 $\varepsilon_1$로 돌아오면 부호가 바뀐 횟수는 짝수이다. $\operatorname{cut}_W(\varepsilon)$은 그 횟수이고 $n$은 홀수이므로 $n - 1$ 이하이다. $\varepsilon_j = (-1)^j$이면 $\varepsilon_n = \varepsilon_1$이고 나머지 $n - 1$개의 변에서 부호가 다르다.

**2.** $Q = \frac{1}{4}(2I_n - W)$이다. $W$는 꼭짓점 $n$개인 사이클 그래프의 인접행렬이므로 [[spectra-of-cycles-and-paths|사이클 그래프와 경로 그래프의 스펙트럼]]의 (1)의 (ii)에 의해 가장 작은 고윳값이 $-2\cos\frac{\pi}{n}$이다. [[ordered-eigenvalues|크기순 고윳값]]의 (4)의 (ii)에 의해
$$
\lambda^\downarrow_1(Q) = \frac{1}{2}\Bigl(1 + \cos\frac{\pi}{n}\Bigr)
$$
이고, [[max-cut-relaxation|최대 절단의 준정부호 완화]]의 (2)의 $\operatorname{sd}(W) \le n\lambda^\downarrow_1(Q)$에서 나온다.

**3.** $\varphi = \frac{n - 1}{n}\pi$, $v_j = (\cos j\varphi, \sin j\varphi)$이고 $x_{j,k} = \langle v_j, v_k \rangle = \cos((j - k)\varphi)$라 하자([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (2)). $X$는 $v_1, \dots, v_n$을 열로 하는 $2 \times n$ 행렬 $V$의 $V^TV$이므로 [[positive-definite-matrix|양의 정부호 행렬]]의 (9)에 의해 $X \succeq O$이고, 대각성분은 $1$이다. $n\varphi = (n - 1)\pi$는 $2\pi$의 정수배이므로 $x_{1,n} = \cos(n\varphi - \varphi) = \cos\varphi$이다. 따라서 모든 변에서 성분은 $\cos\varphi = -\cos\frac{\pi}{n}$이고, 최대 절단의 준정부호 완화의 (1)에 의해
$$
\langle Q, X \rangle = \frac{n}{2}\Bigl(1 + \cos\frac{\pi}{n}\Bigr)
$$
이다. 2와 합치면 등호이다.

**4.** $0 < \varphi < \pi$이므로 모든 변에서 $\arccos x_{j,k} = \varphi$이다. [[goemans-williamson-theorem|괴만스–윌리엄슨 정리]]의 (2)에 의해 평균은
$$
n \cdot \frac{\varphi}{\pi} = n - 1
$$
이다. 이것은 $\operatorname{mc}(W)$와 같으므로, $p_\varepsilon > 0$인 모든 $\varepsilon$이 최대 절단이다.
:::

:::exercise[음수인 무게가 있을 때]
$n$은 자연수이고 $W$는 대각성분이 모두 $0$인 $n \times n$ 대칭행렬이다. 성분이 음수여도 된다. $\operatorname{cut}_W$, $\operatorname{mc}(W)$는 [[max-cut-relaxation|최대 절단의 준정부호 완화]]와 같은 식으로 정하고, $\operatorname{sd}(W)$는 $X \in \mathcal{E}_n$에서 $\sum_{i<j} w_{i,j}\frac{1 - x_{i,j}}{2}$의 최댓값이라 하자. $w_{i,j} < 0$인 짝 $i < j$에 대한 $w_{i,j}$의 합을 $m^-$라 하면 $m^- \le 0$이다. $\alpha_0$은 [[goemans-williamson-theorem|괴만스–윌리엄슨 정리]]의 상수이다.

1. $0 \le \theta \le \pi$이면 $1 - \dfrac{\theta}{\pi} \ge \alpha_0 \cdot \dfrac{1 + \cos\theta}{2}$임을 보여라.
2. $\operatorname{sd}(W)$가 있고
   $$
   \begin{aligned}
   &\operatorname{mc}(W) - m^- \\
   &\quad \ge \alpha_0\bigl(\operatorname{sd}(W) - m^-\bigr)
   \end{aligned}
   $$
   임을 보여라.
3. 2가 무게가 모두 $0$ 이상일 때의 괴만스–윌리엄슨 정리를 되돌려 줌을 확인하고, $\operatorname{mc}(W) - m^-$의 뜻을 말하라.
:::

:::solution
**1.** 괴만스–윌리엄슨 정리의 (1)의 부등식에 $\pi - \theta$를 넣는다. $\cos(\pi - \theta) = -\cos\theta$이다.

**2.** [[cone-of-positive-semidefinite-matrices|양의 준정부호 행렬의 뿔]]의 (6)의 (iii)에 의해 $\mathcal{E}_n$은 공집합이 아닌 콤팩트 집합이고, 최대로 하려는 함수는 연속이므로 $\operatorname{sd}(W)$가 있다. 최댓값을 주는 $X$를 잡는다. 괴만스–윌리엄슨 정리의 (2)에 의해, 무게에 따르지 않고 $X$만으로 정한 $p_\varepsilon$이 있어 성분이 모두 $0$ 이상인 무게마다 평균의 등식이 성립한다. $W$를 성분이 $\max\{w_{i,j}, 0\}$인 $W_1$과 성분이 $\max\{-w_{i,j}, 0\}$인 $W_2$의 차로 쓰면 $\operatorname{cut}_W = \operatorname{cut}_{W_1} - \operatorname{cut}_{W_2}$이므로, $\theta_{i,j} = \arccos x_{i,j}$에 대하여
$$
\sum_{\varepsilon} p_\varepsilon\operatorname{cut}_W(\varepsilon) = \sum_{i<j} w_{i,j}\frac{\theta_{i,j}}{\pi}
$$
이다. 왼쪽은 $\operatorname{mc}(W)$ 이하이다. 무게가 양수인 짝에 대한 합을 $\sum^+$, 음수인 짝에 대한 합을 $\sum^-$로 쓰면 1과 괴만스–윌리엄슨 정리의 (1)에 의해
$$
\begin{aligned}
&\operatorname{mc}(W) - m^- \\
&\quad \ge {\sum}^+ w_{i,j}\frac{\theta_{i,j}}{\pi} \\
&\qquad + {\sum}^- |w_{i,j}|\Bigl(1 - \frac{\theta_{i,j}}{\pi}\Bigr) \\
&\quad \ge \alpha_0\Bigl({\sum}^+ w_{i,j}\frac{1 - x_{i,j}}{2} \\
&\qquad + {\sum}^- |w_{i,j}|\frac{1 + x_{i,j}}{2}\Bigr) \\
&\quad = \alpha_0\bigl(\operatorname{sd}(W) - m^-\bigr)
\end{aligned}
$$
이다. 마지막 등호는 $|w|\frac{1 + x}{2} = w\frac{1 - x}{2} - w$ ($w < 0$)에서 나온다.

**3.** 음수인 무게가 없으면 $m^- = 0$이고 $\operatorname{mc}(W) \ge \alpha_0\operatorname{sd}(W)$이다. $\operatorname{cut}_W(\varepsilon) - m^-$는 갈라진 양수 무게의 합과, 갈라지지 않은 음수 무게의 절댓값의 합을 더한 것이다. 양수 무게를 "다른 무리에 두라", 음수 무게를 "같은 무리에 두라"는 요구로 보면 들어준 요구의 무게이고, $\operatorname{mc}(W) - m^-$는 그 최댓값이다.
:::

:::exercise[로바스 수에서 꼭짓점 하나를 떼기]
$G = (V, E)$는 꼭짓점이 $n \ge 2$개인 그래프이고 $v \in V$이다. $V$의 부분집합 $S$에 대하여 $G[S]$는 꼭짓점이 $S$이고, 양 끝이 모두 $S$에 드는 $G$의 변을 모두 갖는 그래프이다. $G' = G[V - \{v\}]$, $\lambda = \vartheta(G')$이라 하자.

1. $\vartheta(G) \le \vartheta(G') + 1$임을 보여라. [[lovasz-theta-as-a-semidefinite-program|준정부호 계획으로 본 로바스 수]]의 (1)의 $A' \in \mathcal{A}_{G'}$ 가운데 가장 큰 고윳값이 $\lambda$인 것으로
   $$
   \begin{pmatrix} \bigl(1 + \frac{1}{\lambda}\bigr)A' - \frac{1}{\lambda}J_{n-1} & \mathbf{1} \\ \mathbf{1}^T & 1 \end{pmatrix}
   $$
   을 만들어 보라. $\mathbf{1} \in \mathbb{R}^{n-1}$은 모든 성분이 $1$인 벡터이다.
2. $v$가 어느 꼭짓점과도 인접하지 않으면 등호가 성립함을 보여라.
3. 공집합이 아닌 $S \subseteq V$에서 $\vartheta(G[S]) \ge \vartheta(G) - (n - |S|)$임을 보여라.
:::

:::solution
$v$가 마지막이 되도록 $V$에 번호를 붙인다.

**1.** 꼭짓점 하나는 안정집합이므로 준정부호 계획으로 본 로바스 수의 (4)에 의해 $\lambda \ge 1$이다. 위의 행렬을 $A$라 하자. 대칭행렬이고, $A'$의 성분이 $1$인 자리에서 $\bigl(1 + \frac{1}{\lambda}\bigr) - \frac{1}{\lambda} = 1$이므로 $A \in \mathcal{A}_G$이다. $x \in \mathbb{R}^{n-1}$과 실수 $s$를 이어 붙인 벡터를 $z$라 하고 $\sigma = \langle \mathbf{1}, x \rangle$라 하면
$$
\begin{aligned}
\langle Az, z \rangle &= \Bigl(1 + \frac{1}{\lambda}\Bigr)\langle A'x, x \rangle \\
&\quad - \frac{\sigma^2}{\lambda} + 2s\sigma + s^2
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&(\lambda + 1)\lVert z \rVert^2 - \langle Az, z \rangle \\
&\quad = \frac{\lambda + 1}{\lambda}\bigl(\lambda\lVert x \rVert^2 - \langle A'x, x \rangle\bigr) \\
&\qquad + \frac{1}{\lambda}(\sigma - \lambda s)^2
\end{aligned}
$$
이고, [[ordered-eigenvalues|크기순 고윳값]]의 (3)에 의해 첫 항은 $0$ 이상이다. 같은 번호에 의해 $\lambda^\downarrow_1(A) \le \lambda + 1$이고, 준정부호 계획으로 본 로바스 수의 (1)의 (i)에 의해 $\vartheta(G) \le \lambda + 1$이다.

**2.** 준정부호 계획으로 본 로바스 수의 (2)에 의해 $\langle J_{n-1}, X' \rangle = \lambda$인 $X' \in \mathcal{X}_{G'}$이 있다. $r = X'\mathbf{1}$이라 하고
$$
X = \frac{1}{\lambda + 1}\begin{pmatrix} \lambda X' & r \\ r^T & 1 \end{pmatrix}
$$
라 하자. $\langle r, \mathbf{1} \rangle = \langle J_{n-1}, X' \rangle = \lambda$이다. 대각합은 $\frac{\lambda + 1}{\lambda + 1} = 1$이고, $v$와 인접한 꼭짓점이 없으므로 $G$에서 인접한 자리의 성분은 $0$이다. $z$를 1과 같이 두면
$$
\begin{aligned}
&(\lambda + 1)\langle Xz, z \rangle \\
&\quad = \lambda\langle X'x, x \rangle + 2s\langle r, x \rangle + s^2
\end{aligned}
$$
이다. [[positive-definite-matrix|양의 정부호 행렬]]의 (5)의 (i)에 의해
$$
\begin{aligned}
\langle r, x \rangle^2 &= \langle X'\mathbf{1}, x \rangle^2 \\
&\le \langle X'\mathbf{1}, \mathbf{1} \rangle\langle X'x, x \rangle \\
&= \lambda\langle X'x, x \rangle
\end{aligned}
$$
이므로 위의 값은 $(\langle r, x \rangle + s)^2 \ge 0$ 이상이다. 곧 $X \in \mathcal{X}_G$이다. 성분의 합은
$$
\frac{\lambda \cdot \lambda + 2\lambda + 1}{\lambda + 1} = \lambda + 1
$$
이므로 $\vartheta(G) \ge \lambda + 1$이고, 1과 합쳐 등호이다.

**3.** $V - S$의 꼭짓점을 하나씩 뗀다. 꼭짓점을 하나 뗄 때마다 남은 꼭짓점이 있으므로 1을 쓸 수 있고, 로바스 수는 한 번에 $1$ 넘게 줄지 않는다. 모두 $n - |S|$번이다. $S = V$이면 뗄 것이 없고 등호이다.
:::

:::exercise[둘 다 불가능한 준정부호 계획]
$C = \begin{pmatrix} 0 & 0 \\ 0 & -1 \end{pmatrix}$, $A_1 = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$, $A_2 = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이고, $\delta \ge 0$에 대하여 $b = (\delta, 2)$라 하자.

1. $\delta = 0$이면 (P)와 (D)가 모두 불가능함을 보여라.
2. $\delta > 0$이면 (P)는 가능하고 (P)의 값의 집합은 아래로 유계가 아님을 보여라. (D)는 어떤가?
3. $\delta = 0$일 때, (P)의 등식을 모두 만족하면서 가장 작은 고윳값이 $-\eta$ 이상인 $X \in \mathrm{Sym}_2(\mathbb{R})$가 모든 양수 $\eta$마다 있음을 보여라.
:::

:::solution
(P)의 등식은 $x_{1,1} = \delta$, $2x_{1,2} = 2$이고, 여유 행렬은
$$
Z(y) = \begin{pmatrix} -y_1 & -y_2 \\ -y_2 & -1 \end{pmatrix}
$$
이다.

**1.** $x_{1,1} = 0$이고 $x_{1,2} = 1$이므로 [[cone-of-positive-semidefinite-matrices|양의 준정부호 행렬의 뿔]]의 (6)의 (i)에 의해 $X \succeq O$일 수 없다. $Z(y)$의 $(2, 2)$ 성분은 늘 $-1$이므로 같은 번호에 의해 $Z(y) \succeq O$인 $y$도 없다.

**2.** $r \ge \frac{1}{\delta}$이고
$$
X = \begin{pmatrix} \delta & 1 \\ 1 & r \end{pmatrix}
$$
이면 $X$의 이차형식은 $\delta\bigl(x_1 + \frac{1}{\delta}x_2\bigr)^2 + \bigl(r - \frac{1}{\delta}\bigr)x_2^2 \ge 0$이므로 $X$는 가능한 점이다. $\langle C, X \rangle = -r$이고 $r$는 얼마든지 크게 잡을 수 있으므로 값의 집합은 아래로 유계가 아니다. (D)의 조건은 $b$에 달려 있지 않으므로 여전히 불가능하다. 이것은 [[semidefinite-program|준정부호 계획과 쌍대 문제]]의 (3)에도 맞는다.

**3.** $r = \frac{1}{\eta}$이고 $X = \begin{pmatrix} 0 & 1 \\ 1 & r \end{pmatrix}$이라 하자. 등식은 성립한다. $X + \eta I_2$의 이차형식은
$$
\begin{aligned}
&\eta x_1^2 + 2x_1x_2 + (r + \eta)x_2^2 \\
&\quad = \eta\Bigl(x_1 + \frac{1}{\eta}x_2\Bigr)^2 + \eta x_2^2 \ge 0
\end{aligned}
$$
이므로 $X \succeq -\eta I_2$이고, 양의 준정부호 행렬의 뿔의 (9)의 (ii)에 의해 가장 작은 고윳값은 $-\eta$ 이상이다. 불가능하지만 얼마든지 조금만 어기고 만족시킬 수 있다.
:::

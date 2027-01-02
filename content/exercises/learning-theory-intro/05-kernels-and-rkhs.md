---
written_by: Claude
status: reviewed
sources:
  - ref: orabona-online-learning
    loc: "8.4 History Bits p.149 — 문제 '커널로 돌리는 퍼셉트론'과 관련된 주제(커널 퍼셉트론과 그 실수 한계를 처음 다룬 문헌을 적은 한 문장. 진술과 증명은 적혀 있지 않다)"
added: 2027-01-02
---

:::exercise[커널인지 가려내기]
1. $X = \mathbb{N}$이고 $k(m, n)$을 $m$과 $n$의 공약수인 자연수의 개수라 하자. $k$가 양의 준정부호 커널임을 보여라.
2. $X = \mathbb{N}$이고 $h(m, n) = \max\{m, n\}$이라 하자. $h$는 양의 준정부호 커널인가?
3. $X = \{1, 2, 3\}$이고 $h$는 대칭인 함수로, $h(1, 1) = h(2, 2) = h(3, 3) = 1$, $h(1, 2) = h(2, 3) = \frac34$, $h(1, 3) = 0$이라 하자. 모든 $x, y \in X$에서 $h(x, y)^2 \le h(x, x)h(y, y)$이지만 $h$는 양의 준정부호 커널이 아님을 보여라.
:::

:::solution
1. 공약수는 순서와 관계없으므로 $k$는 대칭이다. $x_1, \dots, x_n \in \mathbb{N}$과 실수 $c_1, \dots, c_n$을 잡고 $N = \max\{x_1, \dots, x_n\}$이라 하자. $1 \le r \le N$인 정수 $r$에 대하여, $r$가 $x$의 약수이면 $f_r(x) = 1$, 아니면 $f_r(x) = 0$이라 하자. $x_i$와 $x_j$의 공약수는 모두 $N$ 이하이므로
   $$
   k(x_i, x_j) = \sum_{r=1}^{N} f_r(x_i)f_r(x_j)
   $$
   이다. 따라서
   $$
   \begin{aligned}
   &\sum_{i=1}^{n}\sum_{j=1}^{n} c_ic_jk(x_i, x_j) \\
   &\quad = \sum_{r=1}^{N}\Bigl(\sum_{i=1}^{n} c_if_r(x_i)\Bigr)^2 \ge 0
   \end{aligned}
   $$
   이고, $k$는 양의 준정부호 커널이다.

2. 아니다. $h(1, 2)^2 = 4$인데 $h(1, 1)h(2, 2) = 1 \cdot 2 = 2$이므로 [[positive-semidefinite-kernel|양의 준정부호 커널]]의 (2)의 부등식이 깨진다.

3. $x = y$이면 두 쪽이 모두 $1$이다. $x \ne y$이면 왼쪽은 $\frac{9}{16}$이나 $0$이고 오른쪽은 $1$이므로 부등식이 성립한다. 이제 점 $1, 2, 3$에 계수 $2, -3, 2$를 주자. 대각선의 항의 합은 $4 + 9 + 4 = 17$이고, 나머지 항의 합은
   $$
   \begin{aligned}
   &2\Bigl(2 \cdot (-3) \cdot \tfrac34 + (-3) \cdot 2 \cdot \tfrac34 \\
   &\quad + 2 \cdot 2 \cdot 0\Bigr) = -18
   \end{aligned}
   $$
   이다. 이중합이 $-1$이므로 $h$는 양의 준정부호 커널이 아니다. 두 점씩만 보아서는 이 사실을 알 수 없다.
:::

:::exercise[대각선의 값을 1로 맞추기]
$k$가 집합 $X$ 위의 양의 준정부호 커널이고 모든 $x \in X$에서 $k(x, x) > 0$이라 하자.
$$
\tilde{k}(x, y) = \frac{k(x, y)}{\sqrt{k(x, x)\,k(y, y)}}
$$
로 둔다.

1. $\tilde{k}$가 양의 준정부호 커널이고, 모든 $x, y \in X$에서 $\tilde{k}(x, x) = 1$, $|\tilde{k}(x, y)| \le 1$임을 보여라.
2. $x, y \in X$에 대하여 다음 둘이 서로 같은 말임을 보여라.
   - (가) $\tilde{k}(x, y) = 1$이다.
   - (나) 모든 $f \in H_k$에서 $\dfrac{f(x)}{\sqrt{k(x, x)}} = \dfrac{f(y)}{\sqrt{k(y, y)}}$이다.
3. $X$가 $0$이 아닌 실수 전체의 집합이고 $k(x, y) = xy$일 때 $\tilde{k}$를 구하고, 이때 2의 (나)가 무엇을 뜻하는지 말하라.
:::

:::solution
1. $f_0(x) = k(x, x)^{-1/2}$으로 두면 $\tilde{k}(x, y) = f_0(x)\,k(x, y)\,f_0(y)$이므로, [[operations-on-kernels|커널의 연산과 가우스 커널]]의 (3)에 의해 $\tilde{k}$는 양의 준정부호 커널이다. $\tilde{k}(x, x) = 1$은 바로 나온다. 따라서 [[positive-semidefinite-kernel|양의 준정부호 커널]]의 (2)에 의해 $\tilde{k}(x, y)^2 \le \tilde{k}(x, x)\,\tilde{k}(y, y) = 1$이다.

2. [[moore-aronszajn-theorem|무어–아론샤인 정리]]의 (1)의 $H_k$에서 $u_x = k(x, x)^{-1/2}k_x$로 두자. [[reproducing-kernel-hilbert-space|재생핵 힐베르트 공간]]의 (1)에 의해 모든 $f \in H_k$에서
   $$
   \langle f, u_x \rangle_{H_k} = \frac{f(x)}{\sqrt{k(x, x)}}
   $$
   이고, $\lVert u_x \rVert_{H_k} = \lVert u_y \rVert_{H_k} = 1$, $\langle u_x, u_y \rangle_{H_k} = \tilde{k}(x, y)$이다. 따라서
   $$
   \lVert u_x - u_y \rVert_{H_k}^2 = 2 - 2\tilde{k}(x, y)
   $$
   이고, (가)는 $u_x = u_y$와 같은 말이다. $u_x = u_y$이면 위의 식에서 (나)가 나온다. 거꾸로 (나)가 성립하면 모든 $f \in H_k$에서 $\langle f, u_x - u_y \rangle_{H_k} = 0$이고, $f = u_x - u_y$로 두면 $u_x = u_y$이다.

3. $\sqrt{x^2y^2} = |x||y|$이므로 $\tilde{k}(x, y)$는 $x$와 $y$의 부호가 같으면 $1$, 다르면 $-1$이다. 그러므로 (나)에 의해 부호가 같은 $x$, $y$와 모든 $f \in H_k$에서 $f(x)/|x| = f(y)/|y|$이다. 곧 $H_k$의 함수는 모두 양수 위에서 $x$의 상수배이고 음수 위에서도 $x$의 상수배이다.
:::

:::exercise[가역이 아닌 커널 행렬]
$X = \{1, 2, 3\}$이고 $k(i, j)$가 행렬
$$
G = \begin{pmatrix} 2 & 1 & -1 \\ 1 & 1 & 0 \\ -1 & 0 & 1 \end{pmatrix}
$$
의 $(i, j)$ 성분이라 하자.

1. $\mathbb{R}^2$으로 가는 $k$의 특징사상을 찾아 $k$가 양의 준정부호 커널임을 보여라.
2. $H_k = \{f : f(1) = f(2) - f(3)\}$이고, $f \in H_k$이면 $\lVert f \rVert_{H_k}^2 = f(2)^2 + f(3)^2$임을 보여라.
3. $f(1) = 1$인 $f \in H_k$ 가운데 노름이 가장 작은 것과 그 노름을 구하라.
:::

:::solution
1. $\varphi(1) = (1, 1)$, $\varphi(2) = (1, 0)$, $\varphi(3) = (0, -1)$로 두자. $\langle \varphi(1), \varphi(1) \rangle = 2$, $\langle \varphi(1), \varphi(2) \rangle = 1$, $\langle \varphi(1), \varphi(3) \rangle = -1$, $\langle \varphi(2), \varphi(2) \rangle = \langle \varphi(3), \varphi(3) \rangle = 1$, $\langle \varphi(2), \varphi(3) \rangle = 0$이고 이것은 $G$의 성분과 같다. [[positive-semidefinite-kernel|양의 준정부호 커널]]의 (3)에 의해 $k$는 양의 준정부호 커널이고 $\varphi$는 그 특징사상이다.

2. $v = (v_1, v_2) \in \mathbb{R}^2$에 대하여 $i$에서의 값이 $\langle v, \varphi(i) \rangle$인 함수를 $f_v$라 하면
   $$
   \begin{aligned}
   f_v(1) &= v_1 + v_2, \\
   f_v(2) &= v_1, \\
   f_v(3) &= -v_2
   \end{aligned}
   $$
   이다. 따라서 $f_v(1) = f_v(2) - f_v(3)$이다. 거꾸로 $f(1) = f(2) - f(3)$인 함수 $f$는 $v = (f(2), -f(3))$에 대한 $f_v$이고, 이런 $v$는 하나뿐이다. [[feature-map-of-a-kernel|커널의 특징사상]]의 (2)에 의해 $H_k$는 $f_v$ 전체의 집합이고 $\lVert f \rVert_{H_k}$는 $f_v = f$인 $v$의 길이 가운데 가장 작은 것이므로
   $$
   \lVert f \rVert_{H_k}^2 = f(2)^2 + f(3)^2
   $$
   이다.

3. $f(1) = 1$이면 [[reproducing-kernel-hilbert-space|재생핵 힐베르트 공간]]의 (3)에 의해 $1 \le \sqrt{k(1, 1)}\,\lVert f \rVert_{H_k} = \sqrt2\,\lVert f \rVert_{H_k}$이므로 $\lVert f \rVert_{H_k} \ge \frac{1}{\sqrt2}$이다. $f(1) = 1$, $f(2) = \frac12$, $f(3) = -\frac12$인 $f$는 2에 의해 $H_k$에 들고 $\lVert f \rVert_{H_k}^2 = \frac14 + \frac14 = \frac12$이므로 이 하한에 이른다. 이것 말고는 없다. $a = f(2)$라 하면 $f(3) = a - 1$이고
   $$
   a^2 + (a - 1)^2 = \tfrac12 + 2\bigl(a - \tfrac12\bigr)^2
   $$
   이기 때문이다. 답은 $G$의 첫째 열의 $\frac12$배, 곧 $\frac12 k_1$이다.
:::

:::exercise[커널을 더하면 공간은 커진다]
$k$와 $k'$이 집합 $X$ 위의 양의 준정부호 커널이라 하자.

1. $f \in H_k$이고 $g \in H_{k'}$이면 $f + g \in H_{k+k'}$이고
   $$
   \lVert f + g \rVert_{H_{k+k'}}^2 \le \lVert f \rVert_{H_k}^2 + \lVert g \rVert_{H_{k'}}^2
   $$
   임을 보여라.
2. $H_k \subseteq H_{k+k'}$이고, 모든 $f \in H_k$에서 $\lVert f \rVert_{H_{k+k'}} \le \lVert f \rVert_{H_k}$임을 보여라.
3. $k' = k$이고 $f \in H_k$가 영함수가 아니면 $g = 0$일 때 1의 부등식이 등식이 아님을 보여라.
:::

:::solution
1. [[operations-on-kernels|커널의 연산과 가우스 커널]]의 (1)에 의해 $k + k'$은 양의 준정부호 커널이다. $a = \lVert f \rVert_{H_k}$, $b = \lVert g \rVert_{H_{k'}}$이라 하자. $x_1, \dots, x_n \in X$와 실수 $a_1, \dots, a_n$을 잡고
   $$
   \begin{aligned}
   q &= \sum_{i=1}^{n}\sum_{j=1}^{n} a_ia_jk(x_i, x_j), \\
   q' &= \sum_{i=1}^{n}\sum_{j=1}^{n} a_ia_jk'(x_i, x_j)
   \end{aligned}
   $$
   라 하자. 둘은 $0$ 이상이다. [[moore-aronszajn-theorem|무어–아론샤인 정리]]의 (3)의 (a)와 (b)가 같으므로 $|\sum_i a_if(x_i)| \le a\sqrt{q}$이고 $|\sum_i a_ig(x_i)| \le b\sqrt{q'}$이다. $\mathbb{R}^2$에서 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (4)를 쓰면
   $$
   \begin{aligned}
   &\Bigl(\sum_{i=1}^{n} a_i\bigl(f(x_i) + g(x_i)\bigr)\Bigr)^2 \\
   &\quad \le \bigl(a\sqrt{q} + b\sqrt{q'}\bigr)^2 \\
   &\quad \le (a^2 + b^2)(q + q')
   \end{aligned}
   $$
   이다. $q + q'$은 커널 $k + k'$의 이중합이므로, 무어–아론샤인 정리의 (3)을 $k + k'$과 $c = \sqrt{a^2 + b^2}$에 쓰면 $f + g \in H_{k+k'}$이고 $\lVert f + g \rVert_{H_{k+k'}}^2 \le a^2 + b^2$이다.

2. 영함수는 $H_{k'}$의 원소이고 그 노름은 $0$이다. 1에서 $g$를 영함수로 두면 된다.

3. $f = \frac12f + \frac12f$로 나누어 1을 쓰면
   $$
   \begin{aligned}
   \lVert f \rVert_{H_{k+k}}^2 &\le \tfrac14\lVert f \rVert_{H_k}^2 + \tfrac14\lVert f \rVert_{H_k}^2 \\
   &= \tfrac12\lVert f \rVert_{H_k}^2
   \end{aligned}
   $$
   이다. $f$가 영함수가 아니므로 오른쪽은 $\lVert f \rVert_{H_k}^2 + 0$보다 작다. 함수를 두 공간에 나누어 맡기는 방법이 여럿이면 어떤 방법은 다른 방법보다 나은 한계를 준다.
:::

:::exercise[벌을 키우면 무엇이 변하는가]
$H$, $k$, $x_1, \dots, x_n$, $y \in \mathbb{R}^n$이 [[kernel-ridge-regression|커널 리지 회귀]]에서와 같고, $\lambda > 0$마다 $f_\lambda$가 그 항목의 최소점이라 하자.
$$
\begin{aligned}
E(\lambda) &= \frac1n\sum_{i=1}^{n}(f_\lambda(x_i) - y_i)^2, \\
N(\lambda) &= \lVert f_\lambda \rVert_H^2
\end{aligned}
$$
으로 쓰자.

1. $0 < \lambda < \lambda'$이면 $N(\lambda') \le N(\lambda)$이고 $E(\lambda) \le E(\lambda')$임을 보여라. $c = (G + n\lambda I)^{-1}y$라는 식은 쓰지 않아도 된다.
2. 모든 $\lambda > 0$에서 $N(\lambda) \le \dfrac{\lVert y \rVert^2}{n\lambda}$임을 보여라.
3. $n = 1$, $k(x_1, x_1) = 1$, $y_1 = 1$일 때 $E(\lambda)$와 $N(\lambda)$를 구하고 1과 2를 확인하라.
:::

:::solution
1. 커널 리지 회귀의 (1)에 의해 $f_\lambda$는 $\lambda$에 대한 목적함수의 최소점이고 $f_{\lambda'}$은 $\lambda'$에 대한 목적함수의 최소점이다. 서로의 자리에 넣어 보면
   $$
   \begin{aligned}
   &E(\lambda) + \lambda N(\lambda) \\
   &\quad \le E(\lambda') + \lambda N(\lambda'), \\
   &E(\lambda') + \lambda'N(\lambda') \\
   &\quad \le E(\lambda) + \lambda'N(\lambda)
   \end{aligned}
   $$
   이다. 두 부등식을 더해 정리하면 $(\lambda' - \lambda)(N(\lambda') - N(\lambda)) \le 0$이고, $\lambda' > \lambda$이므로 $N(\lambda') \le N(\lambda)$이다. 이것을 첫 부등식에 넣으면
   $$
   \begin{aligned}
   &E(\lambda) \\
   &\quad \le E(\lambda') + \lambda\bigl(N(\lambda') - N(\lambda)\bigr) \\
   &\quad \le E(\lambda')
   \end{aligned}
   $$
   이다.

2. 영함수에서의 목적함수의 값은 $\frac1n\lVert y \rVert^2$이다. $E(\lambda) \ge 0$이므로
   $$
   \begin{aligned}
   \lambda N(\lambda) &\le E(\lambda) + \lambda N(\lambda) \\
   &\le \tfrac1n\lVert y \rVert^2
   \end{aligned}
   $$
   이다.

3. $G$는 성분이 $1$인 $1 \times 1$ 행렬이므로 $c_1 = \frac{1}{1 + \lambda}$이고 $f_\lambda = c_1k_{x_1}$이다. $f_\lambda(x_1) = \frac{1}{1 + \lambda}$이므로
   $$
   \begin{aligned}
   E(\lambda) &= \frac{\lambda^2}{(1 + \lambda)^2}, \\
   N(\lambda) &= \frac{1}{(1 + \lambda)^2}
   \end{aligned}
   $$
   이다. $\frac{\lambda}{1 + \lambda} = 1 - \frac{1}{1 + \lambda}$이므로 $\lambda$가 커지면 $E$는 커지고 $N$은 작아진다. 또 $(1 + \lambda)^2 \ge \lambda$이므로 $N(\lambda) \le \frac1\lambda$이다. 벌을 키우면 함수는 작아지고 표본에서의 오차는 커진다.
:::

:::exercise[가우스 커널은 어떤 라벨도 맞춘다]
$\tau > 0$이고 $k(x, y) = \exp\bigl(-\frac{(x - y)^2}{2\tau^2}\bigr)$은 $\mathbb{R}$ 위의 가우스 커널이라 하자. $x_1 < x_2 < \dots < x_n$이 실수이고 $G$가 이 점들에서의 커널 행렬이라 하자.

1. $b_1, \dots, b_n$이 실수이고 모든 실수 $t$에서 $\sum_{i=1}^{n} b_i\exp(x_it/\tau^2) = 0$이면 모든 $b_i$가 $0$임을 보여라.
2. $G$가 양의 정부호이고 가역임을 보여라.
3. 모든 $y \in \mathbb{R}^n$에 대하여 모든 $i$에서 $f(x_i) = y_i$인 $f \in H_k$가 있음을 보여라.
4. $n = 2$, $y = (1, -1)$일 때 그런 $f$의 노름의 제곱의 최솟값을 $\rho = k(x_1, x_2)$로 나타내어라. $x_1$과 $x_2$가 가까우면 이 값은 어떻게 되는가?
:::

:::solution
1. $0$이 아닌 $b_i$가 있다고 하고, 그런 $i$ 가운데 가장 큰 것을 $m$이라 하자. $m = 1$이면 $b_1\exp(x_1t/\tau^2) = 0$이고 지수함수의 값은 양수이므로 $b_1 = 0$이 되어 모순이다. $m \ge 2$라 하자. 주어진 식에 $\exp(-x_mt/\tau^2)$을 곱하면 모든 실수 $t$에서
   $$
   \begin{aligned}
   &b_m \\
   &\ = -\sum_{i=1}^{m-1} b_i\exp\Bigl(-\frac{(x_m - x_i)t}{\tau^2}\Bigr)
   \end{aligned}
   $$
   이다. $i < m$이면 $x_m - x_i > 0$이므로, [[exponential-function|지수함수]]의 (4)에 의해 $t$를 충분히 크게 잡으면 오른쪽의 지수함수의 값을 모두 주어진 양수보다 작게 할 수 있다. 따라서 $|b_m|$은 모든 양수보다 작고 $b_m = 0$이다. 이것은 $m$의 선택에 어긋난다.

2. [[operations-on-kernels|커널의 연산과 가우스 커널]]의 (6)에 의해 $k$는 양의 준정부호 커널이므로 $G$는 양의 준정부호이다. $c \in \mathbb{R}^n$이고 $\langle Gc, c \rangle = 0$이라 하자. [[moore-aronszajn-theorem|무어–아론샤인 정리]]의 (2)에 의해 이 값은 $\lVert \sum_i c_ik_{x_i} \rVert_{H_k}^2$이므로 $\sum_i c_ik_{x_i}$는 영함수이다. 곧 모든 실수 $t$에서
   $$
   \sum_{i=1}^{n} c_i\exp\Bigl(-\frac{(t - x_i)^2}{2\tau^2}\Bigr) = 0
   $$
   이다. 제곱을 펼치고 $\exp(t^2/(2\tau^2))$을 곱하면, $b_i = c_i\exp(-x_i^2/(2\tau^2))$에 대하여 1의 식이 된다. 모든 $b_i$가 $0$이므로 모든 $c_i$가 $0$이다. 따라서 $c \ne 0$이면 $\langle Gc, c \rangle > 0$이고, $G$는 양의 정부호이다. [[positive-definite-matrix|양의 정부호 행렬]]의 (6)의 (i)에 의해 $G$는 가역이다.

3. $y = G(G^{-1}y)$이므로 [[kernel-ridge-regression|커널 리지 회귀]]의 (3)에 의해 그런 $f$가 있다.

4. 커널 리지 회귀의 (3)에 의해 최솟값은 $y = Gb$인 $b$에 대한 $\langle y, b \rangle$이다. $G = \begin{pmatrix} 1 & \rho \\ \rho & 1 \end{pmatrix}$이고 $G(1, -1) = (1 - \rho)(1, -1)$이다. $x_1 \ne x_2$이므로 $\rho < 1$이고 $b = \frac{1}{1 - \rho}(1, -1)$이다. 따라서 최솟값은
   $$
   \frac{2}{1 - \rho}
   $$
   이다. $x_2 - x_1$이 $0$에 가까우면 $\rho$는 $1$에 가깝고 이 값은 얼마든지 커진다. 어떤 라벨도 맞출 수 있지만, 가까운 두 점에 반대 라벨을 주려면 노름이 커야 한다.
:::

:::exercise[커널로 돌리는 퍼셉트론]
$H$가 집합 $X$ 위의 재생핵 힐베르트 공간이고 $k$가 그 재생 커널이라 하자. $T$가 자연수이고 $(x_1, y_1), \dots, (x_T, y_T) \in X \times \{1, -1\}$이라 하자. $t = 1, \dots, T$의 차례로 수
$$
v_t = \sum_{s} y_sk(x_s, x_t)
$$
를 계산한다. 합은 $s < t$이고 $s$번째에서 틀린 $s$ 전체에 걸친 것이다. $y_tv_t \le 0$이면 $t$번째에서 틀렸다고 한다. 틀린 횟수를 $M$이라 하자.

1. $f \in H$가 모든 $t$에서 $y_tf(x_t) \ge 1$을 만족하면
   $$
   M \le \lVert f \rVert_H^2\max_{1 \le t \le T} k(x_t, x_t)
   $$
   임을 보여라.
2. $X = \{1, -1\}^2$이고 $k(x, x') = (1 + \langle x, x' \rangle)^2$이라 하자. 모든 $t$에서 $y_t$가 $x_t$의 두 성분의 곱이면, $T$가 아무리 커도 $M \le 4$임을 보여라.
:::

:::solution
1. $a_t = k_{x_t} \in H$로 두고, 내적공간 $H$의 목록 $(a_1, y_1), \dots, (a_T, y_T)$에 퍼셉트론 알고리즘을 쓰자. $w_t$는 $s < t$이고 $s$번째에서 틀린 $s$에 대한 $y_sk_{x_s}$의 합이다. [[reproducing-kernel-hilbert-space|재생핵 힐베르트 공간]]의 (1)에 의해
   $$
   \langle w_t, a_t \rangle_H = \sum_{s} y_sk(x_s, x_t) = v_t
   $$
   이므로, 앞 번호들에서 틀린 자리가 같으면 $t$번째에서도 두 방법이 함께 틀리거나 함께 맞는다. 첫째 자리에서는 둘 다 값이 $0$이므로 틀린다. 따라서 틀린 자리는 모두 같고, $M$은 퍼셉트론 알고리즘의 실수 횟수이다.

   $y_1f(x_1) \ge 1$이므로 $f \ne 0$이다. $u = \lVert f \rVert_H^{-1}f$로 두면 $\lVert u \rVert_H = 1$이고 모든 $t$에서
   $$
   y_t\langle u, a_t \rangle_H = \frac{y_tf(x_t)}{\lVert f \rVert_H} \ge \frac{1}{\lVert f \rVert_H}
   $$
   이다. 또 $\lVert a_t \rVert_H^2 = k(x_t, x_t)$이다. [[perceptron-mistake-bound|퍼셉트론의 실수 한계]]의 (1)을 $\gamma = \lVert f \rVert_H^{-1}$, $R^2 = \max_t k(x_t, x_t)$로 쓰면 결론이 나온다.

2. $x = (p, q)$, $x' = (p', q')$으로 쓰면
   $$
   \begin{aligned}
   &(1 + pp' + qq')^2 \\
   &\quad = 1 + p^2p'^2 + q^2q'^2 \\
   &\qquad + 2pp' + 2qq' + 2pqp'q'
   \end{aligned}
   $$
   이므로 $\varphi(p, q) = (1, p^2, q^2, \sqrt2p, \sqrt2q, \sqrt2pq)$는 $\mathbb{R}^6$으로 가는 $k$의 특징사상이다. $f(p, q) = pq$는 $v = \bigl(0, 0, 0, 0, 0, \frac{1}{\sqrt2}\bigr)$과 $\varphi(p, q)$의 내적이므로, [[feature-map-of-a-kernel|커널의 특징사상]]의 (2)에 의해 $f \in H_k$이고 $\lVert f \rVert_{H_k}^2 \le \frac12$이다. $y_t = f(x_t)$이고 $y_t^2 = 1$이므로 모든 $t$에서 $y_tf(x_t) = 1$이다. 또 모든 $x \in X$에서 $k(x, x) = (1 + 2)^2 = 9$이다. 1에 의해 $M \le \frac92$이고, $M$은 정수이므로 $M \le 4$이다.

계산에는 $X$의 점에서의 $k$의 값만 쓰인다. $\alpha$, $\beta$, $c$가 실수이면 $X$의 네 점에 걸친 $pq(\alpha p + \beta q + c)$의 합은 $0$이므로 네 값이 모두 양수일 수 없다. 곧 평면에서는 직선 하나로 이 라벨을 가를 수 없지만, 여섯 성분의 공간에서는 갈라진다.
:::

---
written_by: Claude
status: reviewed
added: 2026-12-29
---

:::exercise[삼각형의 로그 장벽에서 한 걸음]
$K = \{x \in \mathbb{R}^2 : x_1 \ge 0,\ x_2 \ge 0,\ x_1 + x_2 \le 1\}$이고 $F$는 부등식계 $-x_1 \le 0$, $-x_2 \le 0$, $x_1 + x_2 \le 1$의 로그 장벽이다. $p = \bigl(\frac{1}{2}, \frac{1}{4}\bigr)$이라 하자.

1. $\operatorname{grad} F(p)$와 $\operatorname{Hess} F(p)$를 구하라.
2. $\operatorname{step}(p)$와 $\operatorname{dec}(p)$를 구하라.
3. $p + \operatorname{step}(p)$가 $F$의 해석적 중심임을 확인하고, 뉴턴 감소량이 주는 최소점까지의 거리의 상계와 실제 거리를 국소 노름으로 견주어라.
:::

:::solution
여유는 $s_1 = x_1$, $s_2 = x_2$, $s_3 = 1 - x_1 - x_2$이고 $p$에서 $\frac{1}{2}, \frac{1}{4}, \frac{1}{4}$이다.

**1.** [[self-concordant-function|자기일치 함수]]의 (5)의 (ii)에 의해
$$
\begin{aligned}
&\operatorname{grad} F(p) \\
&\quad = -2(1, 0) - 4(0, 1) + 4(1, 1) \\
&\quad = (2, 0)
\end{aligned}
$$
이고, $\lVert v \rVert_p^2 = 4v_1^2 + 16v_2^2 + 16(v_1 + v_2)^2$이므로
$$
\operatorname{Hess} F(p) = \begin{pmatrix} 20 & 16 \\ 16 & 32 \end{pmatrix}
$$
이다.

**2.** 행렬식은 $640 - 256 = 384$이므로
$$
\begin{aligned}
\operatorname{step}(p) &= -\frac{1}{384}\begin{pmatrix} 32 & -16 \\ -16 & 20 \end{pmatrix}\begin{pmatrix} 2 \\ 0 \end{pmatrix} \\
&= \Bigl(-\frac{1}{6}, \frac{1}{12}\Bigr)
\end{aligned}
$$
이다. [[newton-decrement-and-quadratic-convergence|뉴턴 감소량과 이차 수렴]]의 (1)의 (i)에 의해 $\operatorname{dec}(p)^2 = -2 \cdot \bigl(-\frac{1}{6}\bigr) = \frac{1}{3}$이고 $\operatorname{dec}(p) = \frac{1}{\sqrt{3}}$이다.

**3.** $p + \operatorname{step}(p) = \bigl(\frac{1}{3}, \frac{1}{3}\bigr)$이고 여기서 세 여유는 모두 $\frac{1}{3}$이므로 그래디언트는 $-3(1, 0) - 3(0, 1) + 3(1, 1) = 0_{\mathbb{R}^2}$이다. 같은 항목의 (1)의 (iii)에 의해 이 점이 최소점 $x_*$, 곧 [[self-concordant-barrier|자기일치 장벽]]의 (4)의 해석적 중심이다. 실제 거리는 $\lVert x_* - p \rVert_p = \lVert \operatorname{step}(p) \rVert_p = \frac{1}{\sqrt{3}}$이다. 뉴턴 감소량과 이차 수렴의 (3)의 상계는
$$
\frac{1/\sqrt{3}}{1 - 1/\sqrt{3}} = \frac{1}{\sqrt{3} - 1} = \frac{\sqrt{3} + 1}{2}
$$
이고, 실제 거리의 $\frac{3 + \sqrt{3}}{2}$배이다.
:::

:::exercise[감소량이 작아도 멀리 튀는 뉴턴 방법]
$c$가 양수이고 $\mathbb{R}$에서 $f(x) = c\sqrt{1 + x^2}$이라 하자. $f$가 자기일치인지 모르는 채로, 자기일치 함수일 때와 같은 식
$$
\begin{aligned}
\operatorname{step}(x) &= -\frac{f'(x)}{f''(x)}, \\
\operatorname{dec}(x) &= \sqrt{f''(x)}\,|\operatorname{step}(x)|
\end{aligned}
$$
을 쓴다.

1. $x + \operatorname{step}(x) = -x^3$이고 $\operatorname{dec}(x)^2 = cx^2\sqrt{1 + x^2}$임을 보여라. 온전한 걸음의 뉴턴 방법은 어느 $x_0$에서 최소점 $0$으로 수렴하는가?
2. $c = \frac{1}{100}$이고 $x = 2$이면 $\operatorname{dec}(x) < \frac{3}{10}$이지만 다음 점에서의 감소량은 $2$보다 큼을 보여라. 이것으로 $f$가 자기일치가 아님을 끌어내라.
3. $c$를 아무리 크게 잡아도 $f$는 자기일치가 아님을 보여라.
:::

:::solution
$w = 1 + x^2$으로 쓰면 $f'(x) = \dfrac{cx}{\sqrt{w}}$, $f''(x) = \dfrac{c}{w\sqrt{w}}$, $f'''(x) = -\dfrac{3cx}{w^2\sqrt{w}}$이다. $f'' > 0$이므로 $f$는 볼록이다.

**1.** $\operatorname{step}(x) = -xw = -x - x^3$이므로 다음 점은 $-x^3$이고, $\operatorname{dec}(x)^2 = \dfrac{f'(x)^2}{f''(x)} = cx^2\sqrt{w}$이다. $k$번째 점의 절댓값은 $|x_0|$의 $3^k$제곱이다. $|x_0| < 1$이면 $0$으로 수렴하고, $|x_0| = 1$이면 $1$과 $-1$을 오가며, $|x_0| > 1$이면 절댓값이 끝없이 커진다.

**2.** $\operatorname{dec}(2)^2 = \frac{4\sqrt{5}}{100}$이고 $\sqrt{5} < \frac{9}{4}$이므로 이것은 $\frac{9}{100}$보다 작다. 다음 점은 $-8$이고
$$
\operatorname{dec}(-8)^2 = \frac{64\sqrt{65}}{100} > \frac{64 \cdot 8}{100} > 4
$$
이다. $f$가 자기일치라면 $f'' > 0$이므로 비퇴화이다. $\lambda = \operatorname{dec}(2) < \frac{3}{10}$이면 $\frac{\lambda}{1 - \lambda} < \frac{3}{7}$이므로, [[newton-decrement-and-quadratic-convergence|뉴턴 감소량과 이차 수렴]]의 (2)에 의해 다음 점에서의 감소량은 $\frac{9}{49}$보다 작아야 한다. 실제 값은 $2$보다 크므로 $f$는 자기일치가 아니다.

**3.** $f$는 세 번 미분가능하고 $f'''$은 연속이다. $f$가 자기일치라면 [[self-concordance-by-third-derivatives|세 번째 미분으로 보는 자기일치]]의 (4)에 의해 모든 $x$에서 $f'''(x)^2 \le 4f''(x)^3$, 곧
$$
\frac{9c^2x^2}{w^5} \le \frac{4c^3}{w^4\sqrt{w}}
$$
이다. 정리하면 $9x^2 \le 4c\sqrt{1 + x^2}$이다. $x \ge 1$이면 $\sqrt{1 + x^2} \le 2x$이므로 $9x \le 8c$여야 하고, $x = 1 + c$에서 이것은 거짓이다. 자기일치가 되지 않는 까닭은 크기가 아니라 먼 곳에서 $f''$이 줄어드는 빠르기에 있다.
:::

:::exercise[역수 함수에 로그를 더하기]
$\{x \in \mathbb{R} : x > 0\}$에서 $u(x) = \dfrac{1}{x}$, $f(x) = \dfrac{1}{x} - \ln x$라 하자.

1. $u'''(x)^2 \le 4u''(x)^3$인 $x$를 모두 구하고, $u$가 자기일치가 아님을 보여라.
2. $f$가 비퇴화 자기일치 함수임을 보여라.
3. $f$는 어떤 실수 $\nu$에 대해서도 $\{x \in \mathbb{R} : x \ge 0\}$의 $\nu$-자기일치 장벽이 아님을 보여라.
:::

:::solution
**1.** $u''(x) = \frac{2}{x^3}$이고 $u'''(x) = -\frac{6}{x^4}$이므로 조건은 $\frac{36}{x^8} \le \frac{32}{x^9}$, 곧 $x \le \frac{8}{9}$이다. $x = 1$에서 성립하지 않으므로 [[self-concordance-by-third-derivatives|세 번째 미분으로 보는 자기일치]]의 (4)에 의해 $u$는 자기일치가 아니다.

**2.** $f''(x) = \frac{2}{x^3} + \frac{1}{x^2} = \frac{x + 2}{x^3} > 0$이고 $f'''(x) = -\frac{6}{x^4} - \frac{2}{x^3} = -\frac{2(x + 3)}{x^4}$이다.
$$
\begin{aligned}
&4f''(x)^3 - f'''(x)^2 \\
&\quad = \frac{4\bigl((x + 2)^3 - x(x + 3)^2\bigr)}{x^9} \\
&\quad = \frac{4(3x + 8)}{x^9} > 0
\end{aligned}
$$
이다. 닫힌 볼록함수인지 본다. $u$는 $u'' > 0$이므로 볼록이고, $\{x > 0 : u(x) \le \beta\}$는 $\beta \le 0$이면 공집합, $\beta > 0$이면 $x \ge \frac{1}{\beta}$인 $x$ 전체이므로 언제나 닫힌집합이다. [[epigraph-and-closed-convex-function|에피그래프와 닫힌 볼록함수]]의 (2)에 의해 $u$는 닫힌 볼록함수이다. 같은 항목의 (7)의 (i)에 의해 $-\ln x$도 그렇고, (5)의 (i)에 의해 합 $f$도 그렇다. 따라서 세 번째 미분으로 보는 자기일치의 (4)에 의해 $f$는 자기일치이고, $f'' > 0$이므로 비퇴화이다.

**3.** $f'(x) = -\frac{x + 1}{x^2}$이므로
$$
\begin{aligned}
\operatorname{dec}_f(x)^2 &= \frac{f'(x)^2}{f''(x)} = \frac{(x + 1)^2}{x(x + 2)} \\
&= 1 + \frac{1}{x(x + 2)}
\end{aligned}
$$
이다. $f$가 $\nu$-자기일치 장벽이면 [[self-concordant-barrier|자기일치 장벽]]의 (1)의 (ii)에 의해 모든 $x > 0$에서 이것이 $\nu$ 이하여야 한다. 그런데 $0 < x < 1$이면 $x(x + 2) < 3x$이므로 이 값은 $\frac{1}{3x}$보다 크고, $x$를 작게 하면 얼마든지 커진다. 경계에서 너무 빨리 커지는 함수는 장벽의 둘째 조건을 어긴다.
:::

:::exercise[합의 뉴턴 감소량]
$n$은 자연수이고 $D, E \subseteq \mathbb{R}^n$은 열린 볼록집합이며 $D \cap E \ne \emptyset$이다. $f : D \to \mathbb{R}$와 $g : E \to \mathbb{R}$는 비퇴화 자기일치 함수이다.

1. 모든 $x \in D \cap E$에서
   $$
   \begin{aligned}
   &\operatorname{dec}_{f+g}(x)^2 \\
   &\quad \le \operatorname{dec}_f(x)^2 + \operatorname{dec}_g(x)^2
   \end{aligned}
   $$
   임을 보여라.
2. $\operatorname{dec}_f(x)^2 + \operatorname{dec}_g(x)^2 < 1$인 $x \in D \cap E$가 있으면 $f + g$가 최소점을 정확히 하나 가짐을 보여라.
3. 1의 오른쪽에 $1$보다 작은 상수를 곱하면 성립하지 않음을 보여라. 오른쪽이 양수이고 왼쪽이 $0$인 예도 들어라.
:::

:::solution
**1.** [[self-concordant-function|자기일치 함수]]의 (4)의 (ii)와 (iv)에 의해 $f + g$는 비퇴화 자기일치 함수이고 $\lVert h \rVert_{f+g,x}^2 = \lVert h \rVert_{f,x}^2 + \lVert h \rVert_{g,x}^2$이다. $\alpha = \operatorname{dec}_f(x)$, $\beta = \operatorname{dec}_g(x)$라 하자. [[newton-decrement-and-quadratic-convergence|뉴턴 감소량과 이차 수렴]]의 (1)의 (ii)와 평면의 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해, 모든 $h \in \mathbb{R}^n$에서
$$
\begin{aligned}
&\langle \operatorname{grad} f(x) + \operatorname{grad} g(x), h \rangle \\
&\quad \le \alpha\lVert h \rVert_{f,x} + \beta\lVert h \rVert_{g,x} \\
&\quad \le \sqrt{\alpha^2 + \beta^2}\,\lVert h \rVert_{f+g,x}
\end{aligned}
$$
이다. 같은 번호에 의해 $\operatorname{dec}_{f+g}(x)$는 $\lVert h \rVert_{f+g,x} \le 1$에서 왼쪽이 갖는 최댓값이므로 $\sqrt{\alpha^2 + \beta^2}$ 이하이다.

**2.** 1에 의해 $\operatorname{dec}_{f+g}(x) < 1$이므로 뉴턴 감소량과 이차 수렴의 (3)에서 나온다.

**3.** $g = f$이면 그래디언트와 헤세 행렬이 모두 $2$배이므로 뉴턴 걸음은 같고 $\operatorname{dec}_{2f}(x)^2 = 2\operatorname{dec}_f(x)^2$이다. $\{x \in \mathbb{R} : x > 0\}$의 $-\ln x$에서는 $\operatorname{dec}_f(x) = 1$이므로 등호가 $0$이 아닌 값으로 성립하고, 상수를 줄일 수 없다.

$\mathbb{R}$에서 $f(x) = \frac{1}{2}(x - 1)^2$, $g(x) = \frac{1}{2}(x + 1)^2$이라 하자. 자기일치 함수의 (3)의 (ii)에 의해 둘 다 자기일치이고 $f'' = g'' = 1$이다. $x = 0$에서 $\operatorname{dec}_f(0) = \operatorname{dec}_g(0) = 1$이지만 $(f + g)'(0) = 0$이므로 $\operatorname{dec}_{f+g}(0) = 0$이다.
:::

:::exercise[공의 장벽과 공의 중심 경로]
$n$은 자연수이고 $K = \{x \in \mathbb{R}^n : \lVert x \rVert \le 1\}$이다. $D = \{x \in \mathbb{R}^n : \lVert x \rVert < 1\}$에서 $F(x) = -\ln(1 - \lVert x \rVert^2)$이라 하자. $D = \operatorname{Int} K$이다. $\lVert x \rVert = 1$이면 $x$에 얼마든지 가까운 $(1 + \delta)x$가 $K$에 없기 때문이다.

1. $x \in D$, $h \in \mathbb{R}^n$이고 $\varphi(s) = F(x + sh)$라 하자. $a = 1 - \lVert x \rVert^2$, $p = \frac{2}{a}\langle x, h \rangle$, $q = \frac{2}{a}\lVert h \rVert^2$으로 두면
   $$
   \begin{aligned}
   \varphi'(0) &= p, \\
   \varphi''(0) &= p^2 + q, \\
   \varphi'''(0) &= 2p^3 + 3pq
   \end{aligned}
   $$
   임을 보여라.
2. $F$가 $K$의 $1$-자기일치 장벽임을 보여라. 부등식 하나의 로그 장벽과 같은 매개변수이다.
3. $c \in \mathbb{R}^n$이 영벡터가 아니고 $t > 0$이며 $T = t\lVert c \rVert$라 하자. 중심 경로의 점이
   $$
   x(t) = -\frac{\sqrt{1 + T^2} - 1}{T} \cdot \frac{c}{\lVert c \rVert}
   $$
   임을 보여라.
4. $m_*$가 $K$에서 $\langle c, x \rangle$의 최솟값일 때, $t$가 커지면 $t\bigl(\langle c, x(t) \rangle - m_*\bigr)$가 [[central-path|중심 경로]]의 (2)의 상계 $1$에 수렴함을 보여라.
:::

:::solution
**1.** $a(s) = 1 - \lVert x + sh \rVert^2$이라 하면 $a'(s) = -2\langle x + sh, h \rangle$이다. $p(s) = \frac{2\langle x + sh, h \rangle}{a(s)}$, $q(s) = \frac{2\lVert h \rVert^2}{a(s)}$로 두면 $a'(s) = -a(s)p(s)$이다. 따라서 $\varphi' = -\frac{a'}{a} = p$이고, 몫의 미분에 의해
$$
\begin{aligned}
p' &= \frac{2\lVert h \rVert^2}{a} - p \cdot \frac{a'}{a} = q + p^2, \\
q' &= -q \cdot \frac{a'}{a} = pq
\end{aligned}
$$
이다. $\varphi'' = p^2 + q$이고 $\varphi''' = 2p(p^2 + q) + pq = 2p^3 + 3pq$이다. $s = 0$을 넣는다.

**2.** $F$는 세 번 연속미분가능하다. [[hessian-matrix|헤세 행렬]]의 (4)의 (ii)에 의해 $\langle \operatorname{Hess} F(x)h, h \rangle = \varphi''(0) = p^2 + q$이고, $h \ne 0_{\mathbb{R}^n}$이면 $q > 0$이므로 헤세 행렬은 양의 정부호이다. [[convexity-by-hessian|여러 변수 함수의 볼록 판정]]의 (3)에 의해 $F$는 볼록이다. 실수 $\beta$에 대하여 $F(x) \le \beta$인 $x \in D$는 $1 - \lVert x \rVert^2 \ge \exp(-\beta)$인 $x \in \mathbb{R}^n$ 전체와 같다([[exponential-function|지수함수]]). 이런 $x$는 저절로 $D$에 들기 때문이다. 이 집합은 닫힌집합이므로 [[epigraph-and-closed-convex-function|에피그래프와 닫힌 볼록함수]]의 (2)에 의해 $F$는 닫힌 볼록함수이다.

[[self-concordance-by-third-derivatives|세 번째 미분으로 보는 자기일치]]의 (1)에 의해 $T_x(h, h, h) = \varphi'''(0)$이고
$$
\begin{aligned}
&4(p^2 + q)^3 - (2p^3 + 3pq)^2 \\
&\quad = 3p^2q^2 + 4q^3 \ge 0
\end{aligned}
$$
이므로 $|T_x(h, h, h)| \le 2\lVert h \rVert_x^3$이다. 같은 항목의 (3)에 의해 $F$는 자기일치이고, 비퇴화임은 이미 보았다. 끝으로 $\langle \operatorname{grad} F(x), h \rangle^2 = p^2 \le p^2 + q = \lVert h \rVert_x^2$이므로 [[self-concordant-barrier|자기일치 장벽]]의 정의의 $\nu = 1$이 된다. 같은 항목의 (1)의 (iii)에 의해 $\nu$는 더 줄일 수 없다.

**3.** 1에서 $\langle \operatorname{grad} F(x), h \rangle = p$이므로 $\operatorname{grad} F(x) = \frac{2}{1 - \lVert x \rVert^2}x$이다. $\rho = \frac{\sqrt{1 + T^2} - 1}{T}$로 두자. $0 < \sqrt{1 + T^2} - 1 < T$이므로 $0 < \rho < 1$이고, $T\rho + 1 = \sqrt{1 + T^2}$을 제곱하면 $T\rho^2 + 2\rho = T$, 곧 $\frac{2\rho}{1 - \rho^2} = T$이다. $x = -\frac{\rho}{\lVert c \rVert}c$이면 $x \in D$이고
$$
\begin{aligned}
\operatorname{grad} F(x) &= -\frac{2\rho}{1 - \rho^2} \cdot \frac{1}{\lVert c \rVert}c \\
&= -tc
\end{aligned}
$$
이다. $K$는 콤팩트이므로 중심 경로의 (1)에 의해 $x = x(t)$이다.

**4.** [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $m_* = -\lVert c \rVert$이고, $-\frac{1}{\lVert c \rVert}c$에서 그 값을 갖는다. 따라서
$$
\begin{aligned}
&t\bigl(\langle c, x(t) \rangle - m_*\bigr) = T(1 - \rho) \\
&\quad = 1 + T - \sqrt{1 + T^2} \\
&\quad = 1 - \frac{1}{\sqrt{1 + T^2} + T}
\end{aligned}
$$
이다. 이 수는 $1$보다 작고 $1 - \frac{1}{2T}$보다 크므로, $t$가 커지면 $1$로 수렴한다.
:::

:::exercise[미분 없이 보는 중심 경로]
$K$, $F$, $\nu$, $c$, $F_t$, $x(t)$, $m_*$는 [[central-path|중심 경로]]의 것이다. 그 항목의 (4)를 쓰지 않고 풀어라. $0 < s < t$라 하자.

1. $x(s) \ne x(t)$임을 보여라.
2. $\langle c, x(t) \rangle < \langle c, x(s) \rangle$이고 $F(x(t)) > F(x(s))$임을 보여라.
3. $F(x(t)) - F(x(s)) < \dfrac{\nu t}{s}$임을 보여라.
:::

:::solution
**1.** $x(s) = x(t)$라 하고 이 점을 $x$라 하자. 중심 경로의 (1)에 의해 $sc = -\operatorname{grad} F(x) = tc$이고, $s \ne t$이므로 $c = 0_{\mathbb{R}^n}$이다. $c$가 영벡터가 아니라는 가정에 어긋난다.

**2.** $\gamma_s = \langle c, x(s) \rangle$, $\gamma_t = \langle c, x(t) \rangle$로 줄여 쓴다. $x(s)$와 $x(t)$는 각각 $F_s$와 $F_t$의 하나뿐인 최소점이고 서로 다르므로
$$
\begin{aligned}
s\gamma_s + F(x(s)) &< s\gamma_t + F(x(t)), \\
t\gamma_t + F(x(t)) &< t\gamma_s + F(x(s))
\end{aligned}
$$
이다. 더하면 $(t - s)(\gamma_t - \gamma_s) < 0$이므로 $\gamma_t < \gamma_s$이다. 첫 부등식에서 $F(x(t)) - F(x(s)) > s(\gamma_s - \gamma_t) > 0$이다.

**3.** 2의 둘째 부등식에서 $F(x(t)) - F(x(s)) < t(\gamma_s - \gamma_t)$이다. $\gamma_t \ge m_*$이고 중심 경로의 (2)에 의해 $\gamma_s - m_* \le \frac{\nu}{s}$이므로 $\gamma_s - \gamma_t \le \frac{\nu}{s}$이다.
:::

:::exercise[매개변수를 크게 키우기]
$K$, $F$, $\nu$, $c$, $F_t$, $x(t)$, $m_*$는 [[central-path|중심 경로]]의 것이다. $t > 0$, $\theta > 1$이고 $t' = \theta t$라 하자.

1. $F_{t'}(x(t)) - F_{t'}(x(t')) \le \nu(\theta - 1)$임을 보여라.
2. $x(t)$에서 시작하여 $F_{t'}$에 걸음을 줄인 뉴턴 방법을 쓰면, $0 \le k \le 40\nu(\theta - 1)$인 어떤 $k$번째 점 $x$에서 $\operatorname{dec}_{F_{t'}}(x) \le \frac{1}{4}$임을 보여라.
3. 2의 $x$에서 $\langle c, x \rangle - m_* \le \dfrac{2\nu}{\theta t}$임을 보여라. $\theta = 2$일 때 2의 걸음 수의 상계는 $\nu$에 어떻게 달려 있는가? [[path-following-method|경로 추적법]]에서 $t$를 $2$배 이상으로 만드는 데 드는 걸음 수와 견주어라.
:::

:::solution
**1.** $x = x(t)$, $x' = x(t')$으로 쓴다. $x$가 $F_t$의 최소점이므로 $F(x) - F(x') \le t\langle c, x' - x \rangle$이다. 따라서
$$
\begin{aligned}
&F_{t'}(x) - F_{t'}(x') \\
&\quad = t'\langle c, x - x' \rangle + F(x) - F(x') \\
&\quad \le (t' - t)\langle c, x - x' \rangle
\end{aligned}
$$
이다. $\langle c, x' \rangle \ge m_*$이고 중심 경로의 (2)에 의해 $\langle c, x \rangle - m_* \le \frac{\nu}{t}$이므로, 오른쪽은 $(\theta - 1)t \cdot \frac{\nu}{t} = \nu(\theta - 1)$ 이하이다.

**2.** $F_{t'}$은 비퇴화 자기일치 함수이고 최솟값은 $F_{t'}(x(t'))$이다. [[damped-newton-method|걸음을 줄인 뉴턴 방법]]의 (2)를 $m = F_{t'}(x(t'))$으로 쓰고 1을 넣으면 된다.

**3.** 중심 경로의 (3)을 $t'$에 쓰면 $\langle c, x \rangle - m_* \le \frac{2\nu}{t'}$이다. $\theta = 2$이면 2의 상계는 $40\nu$이고 $\nu$에 비례한다.

경로 추적법은 한 걸음에 $t$를 $1 + \delta$배 하고 $\delta = \frac{1}{15\sqrt{\nu}}$이다. [[bernoulli-inequality|베르누이 부등식]]에 의해 $(1 + \delta)^k \ge 1 + k\delta$이므로 $k \ge 15\sqrt{\nu}$이면 $t$는 $2$배 이상이 된다. 자기일치 장벽에서는 $\nu \ge 1$이므로 $k$로는 $16\sqrt{\nu}$ 이하인 정수를 잡을 수 있다. 보장된 상계만 보면 $t$를 조금씩 키우는 쪽이 $\sqrt{\nu}$에 비례하는 걸음으로 끝난다.
:::

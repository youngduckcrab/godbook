---
title: 로그 퍼텐셜
title_en: The Logarithmic Potential
aliases: [평면의 푸아송 방정식, 라플라시안의 기본해, logarithmic potential, Newtonian potential in the plane, Poisson's equation in the plane, fundamental solution of the Laplacian in the plane]
kind: theorem
field: partial-differential-equations
msc: ["31A10", "35J05", "35A08"]
level: undergrad
summary: "두 번 연속미분가능하고 어떤 원판 밖에서 0 인 함수 f 를 거리의 로그로 무게를 주어 평면에서 적분하면, 라플라시안이 f 인 두 번 연속미분가능한 함수를 얻는다. 평면 전체에서 라플라시안이 f 인 함수는 여기에 조화함수를 더한 것뿐이다."
requires: [norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, mean-value-property-of-harmonic-functions, second-partial-derivatives, vector-fields-and-forms, integral-over-a-jordan-measurable-set, x-log-x-function, potential-of-a-vector-field, parameter-integral-on-an-open-set, polar-cylindrical-and-spherical-cubes, fubini-theorem-on-a-box, fundamental-theorem-of-calculus-second-form, integration-by-parts, fundamental-theorem-of-calculus-first-form, parametrized-region, partial-differential-equation, liouville-theorem-for-harmonic-functions]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Fundamental Solutions 절, 첫 정리와 증명 (laplace.tex:576–754), 기본해와의 합성곱에 관한 문장과 정리 (770–857)"
    checked: original
    note: "ℝⁿ 에서 N(x) 가 라플라시안의 기본해라는 정리이고, n = 2 이면 N(x) = (1/2π)ln‖x‖ 이다. 초함수의 뜻으로 진술하고, ln(‖x‖² + ε²)의 라플라시안의 극한을 르베그 적분으로 다루어 증명한다. 이 항목은 초함수 대신 두 번 연속미분가능한 f 와의 적분으로 진술하고, 원 위의 평균을 한 변수의 부분적분으로 다룬다. 부호의 약속은 같다. 770행부터는 N 과 f 의 합성곱이 초함수의 뜻으로 푸아송 방정식의 해라고 적고, n = 2 이면 |f(y)ln‖y‖| 의 적분이 유한하다는 가정에서 그것을 증명한다. (2)가 고전적 해에서의 같은 진술이다."
  - ref: arcozzi-functional-analysis
    loc: "1.5절의 The Poisson kernel via the fundamental solution for the Laplace operator (pp.27–28)"
    checked: original
    note: "평면에서 G(z, w)를 거리의 역수의 로그의 1/(2π)배로 두고, 두 번 연속미분가능하고 콤팩트 집합 밖에서 0 인 함수의 라플라시안과 적분하면 함숫값이 나온다고 적는다. 로그 안이 거리의 역수이므로 이 항목의 핵과 부호가 반대이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{R}^2$에는 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$과 [[euclidean-metric-on-rn|유클리드 거리]]를 주고, $C(p, r)$는 [[open-ball|닫힌 공]]이다. 조화함수와 원 위의 평균 $m_{f,x}(r)$는 [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]], 두 번 연속미분가능은 [[second-partial-derivatives|이계 편도함수]], $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다. [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 기호를 쓴다.

$f : \mathbb{R}^2 \to \mathbb{R}$가 두 번 연속미분가능하고, $M$은 양수이며 $\lVert y \rVert > M$인 모든 점 $y$에서 $f(y) = 0$이라 하자. 함수 $\lambda : [0, \infty) \to \mathbb{R}$를
$$
\begin{gathered}
\lambda(r) = r\ln r \quad (r > 0), \\
\lambda(0) = 0
\end{gathered}
$$
으로 정한다. $\lambda$는 연속이다([[x-log-x-function|함수 −x ln x]]의 (1)).

**로그 퍼텐셜.** $x \in \mathbb{R}^2$에 대하여
$$
u(x) = \int_0^{\lVert x \rVert + M}\lambda(r)\,m_{f,x}(r)\,dr
$$
로 정한 함수 $u : \mathbb{R}^2 \to \mathbb{R}$를 $f$의 **로그 퍼텐셜**(logarithmic potential)이라 한다. 여기서
$$
\begin{aligned}
m_{f,x}(r) &= \frac{1}{2\pi}\int_0^{2\pi} f(x_1 + r\cos\theta, \\
&\qquad\qquad x_2 + r\sin\theta)\,d\theta
\end{aligned}
$$
이다.

다음이 성립한다.

1. (적분의 위 끝) $r \ge \lVert x \rVert + M$이면 $m_{f,x}(r) = 0$이다. 따라서 $\rho \ge \lVert x \rVert + M$인 모든 실수 $\rho$에서
   $$
   u(x) = \int_0^{\rho}\lambda(r)\,m_{f,x}(r)\,dr
   $$
   이고, $u$는 $M$을 고르는 방법에 따르지 않는다.
2. (푸아송 방정식) $u$는 두 번 연속미분가능하고 $\mathbb{R}^2$의 모든 점에서
   $$
   \operatorname{lap} u = f
   $$
   이다.
3. (넓이에 대한 적분으로) $x \in \mathbb{R}^2$라 하자.
   - (i) $0 < \varepsilon < \rho$이고 $\rho \ge \lVert x \rVert + M$이며 $A = \{y : \varepsilon \le \lVert y - x \rVert \le \rho\}$라 하면
     $$
     \begin{aligned}
     &u(x) = \frac{1}{2\pi}\int_A f(y) \\
     &\qquad\qquad \cdot \ln\lVert x - y \rVert\,dy \\
     &\quad + \int_0^{\varepsilon}\lambda(r)\,m_{f,x}(r)\,dr
     \end{aligned}
     $$
     이다. $\mathbb{R}^2$에서 $|f| \le B$이고 $\varepsilon \le 1$이면 마지막 항의 절댓값은 $B\bigl(\frac{\varepsilon^2}{4} + \frac{\varepsilon^2}{2}\ln\frac{1}{\varepsilon}\bigr)$ 이하이다.
   - (ii) $\lVert x \rVert > M$이면
     $$
     \begin{aligned}
     &u(x) = \frac{1}{2\pi} \\
     &\ \cdot \int_{C(0, M)} f(y)\ln\lVert x - y \rVert\,dy
     \end{aligned}
     $$
     이다. $u$는 열린집합 $\{x : \lVert x \rVert > M\}$에서 조화이다.
4. (모든 해) $v : \mathbb{R}^2 \to \mathbb{R}$가 두 번 연속미분가능하고 모든 점에서 $\operatorname{lap} v = f$인 것은 정확히, $\mathbb{R}^2$ 위의 조화함수 $w$가 있어 $v = u + w$일 때이다.

(3)의 (ii)의 $C(0, M)$에서 $0$은 $\mathbb{R}^2$의 원점이다. 부호는 $\operatorname{lap} u = f$가 되도록 정했다. $-\operatorname{lap} u = f$가 되도록 정한 문헌에서는 $\ln\lVert x - y \rVert$ 앞의 부호가 반대이다. "퍼텐셜"이라는 말은 [[potential-of-a-vector-field|벡터장의 퍼텐셜]]에서도 쓰지만 여기서는 이 함수 $u$의 이름이다.
:::

:::english
Let $f : \mathbb{R}^2 \to \mathbb{R}$ be twice continuously differentiable, let $M > 0$, and let $f(y) = 0$ whenever $\lVert y \rVert > M$. Put $\lambda(r) = r\ln r$ for $r > 0$ and $\lambda(0) = 0$. This is a continuous function on $[0, \infty)$. Let $m_{f,x}(r)$ be the mean of $f$ over the circle of radius $r$ about $x$. The logarithmic potential of $f$ is
$$
u(x) = \int_0^{\lVert x \rVert + M}\lambda(r)\,m_{f,x}(r)\,dr.
$$

1. (Upper limit) If $r \ge \lVert x \rVert + M$ then $m_{f,x}(r) = 0$. Hence the upper limit may be replaced by any $\rho \ge \lVert x \rVert + M$, and $u$ does not depend on the choice of $M$.
2. (Poisson's equation) $u$ is twice continuously differentiable and $\operatorname{lap} u = f$ on $\mathbb{R}^2$.
3. (Area integrals) (i) If $0 < \varepsilon < \rho$, $\rho \ge \lVert x \rVert + M$ and $A = \{y : \varepsilon \le \lVert y - x \rVert \le \rho\}$, then $u(x) = \frac{1}{2\pi}\int_A f(y)\ln\lVert x - y \rVert\,dy + \int_0^\varepsilon \lambda(r)m_{f,x}(r)\,dr$. If $|f| \le B$ and $\varepsilon \le 1$, the last term is at most $B(\varepsilon^2/4 + (\varepsilon^2/2)\ln(1/\varepsilon))$ in absolute value. (ii) If $\lVert x \rVert > M$, then $u(x) = \frac{1}{2\pi}\int_{C(0, M)} f(y)\ln\lVert x - y \rVert\,dy$. The function $u$ is harmonic on $\{\lVert x \rVert > M\}$.
4. (All solutions) A twice continuously differentiable $v : \mathbb{R}^2 \to \mathbb{R}$ satisfies $\operatorname{lap} v = f$ everywhere if and only if $v = u + w$ for some harmonic function $w$ on $\mathbb{R}^2$.

The sign is chosen so that $\operatorname{lap} u = f$. Some texts use the opposite sign so that $-\operatorname{lap} u = f$.
:::

## 직관

$\ln\lVert x \rVert$은 원점을 뺀 평면에서 조화이고, 원점에서는 한없이 작아집니다. 원점을 중심으로 하는 원을 지나 밖으로 나가는 그래디언트의 유량은 반지름에 상관없이 $2\pi$입니다. 그래서 $\frac{1}{2\pi}\ln\lVert x \rVert$은 "라플라시안이 원점 한 곳에 크기 $1$로 모여 있는 함수"처럼 움직입니다. 이 말은 그림일 뿐이고, 이 항목은 그런 대상을 정의하지 않습니다.

$f$를 평면 곳곳에 퍼진 작은 양들의 모임으로 보면, 점 $y$의 몫 $f(y)$마다 $\frac{1}{2\pi}f(y)\ln\lVert x - y \rVert$을 만들어 모두 더한 것의 라플라시안은 $f$가 되리라 짐작할 수 있습니다. 문제는 $y$가 $x$에 가까울 때 로그가 한없이 작아진다는 것입니다. $x$를 중심으로 거리 $r$와 방향으로 나누어 적분하면 넓이에서 $r$가 하나 나오고, $r\ln r$는 $r$가 $0$에 가까워질 때 $0$으로 갑니다. 그래서 정의를 처음부터 $r$에 대한 적분으로 썼습니다. 이렇게 쓰면 이상적분이 필요 없습니다.

편미분은 $f$가 떠맡습니다. 정의에서 $x$는 $f$ 안에만 들어 있으므로 $u$를 편미분하면 $f$의 편도함수의 적분이 됩니다. $f$를 두 번 연속미분가능하다고 가정한 까닭입니다. 그러면 $\operatorname{lap} u(x)$는 $\operatorname{lap} f$의 원 위의 평균에 $r\ln r$를 곱한 적분이고, 부분적분으로 두 번의 미분을 $f$에서 떼어 내면 $r = 0$에서의 값 $f(x)$만 남습니다.

## 증명

:::idea
$x$가 유계인 곳에서는 적분의 위 끝을 하나로 고정할 수 있으므로, 매개변수를 갖는 적분의 미분을 $\theta$와 $r$에 차례로 씁니다. $\operatorname{lap} u(x)$는 $A(r) = r\,m_{f,x}'(r)$의 도함수에 $\ln r$를 곱한 적분이 되고, $\varepsilon$에서 $\rho$까지 부분적분한 뒤 $\varepsilon$을 $0$으로 보냅니다.
:::

:::hint
조화함수의 평균값 성질의 (2)의 (iii)을 극좌표로 쓰면 $r\,m_{f,x}'(r) = \int_0^r s\,m_{g,x}(s)\,ds$입니다. 여기서 $g = \operatorname{lap} f$입니다.
:::

:::hint
$|A(\varepsilon)|$는 $\varepsilon^2$의 상수배로 눌리므로 $\ln\varepsilon \cdot A(\varepsilon)$은 $0$으로 갑니다.
:::

:::proof
$f$는 연속이므로 $\lVert y \rVert = M$인 점에서도 $f(y) = 0$이다. $\{y : \lVert y \rVert > M\}$은 열린집합이고 거기서 $f = 0$이므로 $f$의 이계까지의 편도함수도 거기서 $0$이고, 연속이므로 $\lVert y \rVert \ge M$에서 $0$이다. $e(\theta) = (\cos\theta, \sin\theta)$로 쓴다.

**1의 증명.** $r \ge \lVert x \rVert + M$이면 $\lVert x + re(\theta) \rVert \ge r - \lVert x \rVert \ge M$이므로 $f(x + re(\theta)) = 0$이고 $m_{f,x}(r) = 0$이다. $m_{f,x}$는 연속이고(조화함수의 평균값 성질의 (2)의 (i)) $\lambda$도 연속이므로 적분이 있고, 위 끝을 넘은 부분의 적분은 $0$이다. $M$ 대신 $M'$을 잡아도 두 위 끝보다 큰 $\rho$에서 같은 적분이 된다.

**2의 증명.** $N$이 양수이고 $U$가 $\lVert x \rVert < N$인 점 전체의 열린집합이라 하자. $\rho = N + M$으로 두면 (1)에 의해 $U$의 모든 점 $x$에서 $u(x) = \int_0^{\rho}\lambda(r)\,m_{f,x}(r)\,dr$이다. $N$은 아무 양수이므로 $U$에서 (2)를 보이면 된다.

*편미분.* 연속함수 $g : \mathbb{R}^2 \to \mathbb{R}$에 대하여
$$
\begin{aligned}
&(\mathcal{M}g)(x, r) \\
&\quad = \frac{1}{2\pi}\int_0^{2\pi} g(x + re(\theta))\,d\theta, \\
&(\mathcal{I}g)(x) \\
&\quad = \int_0^{\rho}\lambda(r)\,(\mathcal{M}g)(x, r)\,dr
\end{aligned}
$$
라 하자. $x \in \mathbb{R}^2$이고 $r \in \mathbb{R}$이다. $r \ge 0$이면 $(\mathcal{M}g)(x, r) = m_{g,x}(r)$이다. $(x, r)$를 $\mathbb{R}^3$의 점으로 보고 [[parameter-integral-on-an-open-set|열린집합의 매개변수를 갖는 적분]]의 (1)을 쓰면 $\mathcal{M}g$는 연속이고, $g$가 연속미분가능하면 그 (2)에 의해 $j = 1, 2$에서 $\partial_j(\mathcal{M}g) = \mathcal{M}(\partial_jg)$이다. $(x, r)$에서의 값이 $\lambda(r)(\mathcal{M}g)(x, r)$인 함수는 $\mathbb{R}^2 \times [0, \rho]$에서 연속이므로 같은 항목의 (1), (2)를 한 번 더 쓰면 $\mathcal{I}g$는 연속이고, $g$가 연속미분가능하면 $\partial_j(\mathcal{I}g) = \mathcal{I}(\partial_jg)$이다.

$U$에서 $u = \mathcal{I}f$이다. $f$와 $\partial_jf$는 연속미분가능하므로 $\partial_ju = \mathcal{I}(\partial_jf)$, $\partial_i\partial_ju = \mathcal{I}(\partial_i\partial_jf)$이고 이 함수들은 모두 연속이다. 따라서 $u$는 $U$에서 두 번 연속미분가능하고, $g = \operatorname{lap} f$로 두면
$$
\operatorname{lap} u(x) = \int_0^{\rho}\lambda(r)\,m_{g,x}(r)\,dr
$$
이다.

*원 위의 평균의 도함수.* $x \in U$를 고정하고 $m = m_{f,x}$라 하자. 조화함수의 평균값 성질의 (2)의 (i)에 의해 $m$은 $[0, \rho]$에서 연속미분가능하다. $A(r) = r\,m'(r)$라 하자. $0 < r \le \rho$이면 그 (2)의 (iii)과 [[polar-cylindrical-and-spherical-cubes|원판, 원기둥, 공, 원환면의 입방체]]의 (5), [[fubini-theorem-on-a-box|상자 위의 푸비니 정리]]의 (5), (6)에 의해
$$
\begin{aligned}
&2\pi A(r) = \int_{C(x, r)} g \\
&\ = \int_0^r\Bigl(\int_0^{2\pi} g(x + se(\theta)) \\
&\qquad\qquad\quad \cdot s\,d\theta\Bigr)\,ds \\
&\ = 2\pi\int_0^r s\,m_{g,x}(s)\,ds
\end{aligned}
$$
이다. $A(0) = 0$이므로 $A(r) = \int_0^r s\,m_{g,x}(s)\,ds$는 $r = 0$에서도 성립한다. $s\,m_{g,x}(s)$는 연속이므로 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $A$는 $[0, \rho]$에서 연속미분가능하고 $A'(r) = r\,m_{g,x}(r)$이다.

*부분적분.* $0 < \varepsilon < \rho$라 하자. $[\varepsilon, \rho]$에서 $\lambda(r)\,m_{g,x}(r) = \ln r \cdot A'(r)$이고 $r^{-1}A(r) = m'(r)$이므로, [[integration-by-parts|부분적분]]의 (1)과 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해
$$
\begin{aligned}
&\int_{\varepsilon}^{\rho}\lambda(r)\,m_{g,x}(r)\,dr \\
&\quad = \ln\rho \cdot A(\rho) - \ln\varepsilon \cdot A(\varepsilon) \\
&\qquad - \bigl(m(\rho) - m(\varepsilon)\bigr)
\end{aligned}
$$
이다. $\rho = N + M > \lVert x \rVert + M$이므로 (1)에 의해 $m$은 $[\lVert x \rVert + M, \rho]$에서 $0$이고, 따라서 $m(\rho) = 0$이고 $m'(\rho) = 0$이며 $A(\rho) = 0$이다. 그러므로
$$
\begin{aligned}
&\int_{\varepsilon}^{\rho}\lambda(r)\,m_{g,x}(r)\,dr \\
&\quad = m(\varepsilon) - \ln\varepsilon \cdot A(\varepsilon)
\end{aligned}
$$
이다.

*극한.* $g$는 연속이고 $C(0, M)$ 밖에서 $0$이므로 $|g| \le D$인 실수 $D$가 있다. 그러면 $|m_{g,x}| \le D$이고 $|A(\varepsilon)| \le D\varepsilon^2/2$이므로 $|\ln\varepsilon \cdot A(\varepsilon)| \le \frac{D}{2}\varepsilon\,|\lambda(\varepsilon)|$이다. $\varepsilon$이 $0$에 가까워질 때 이것은 $0$으로 가고, $m(\varepsilon)$은 $m(0) = f(x)$로 간다. 왼쪽의 적분은 $\lambda\,m_{g,x}$가 $[0, \rho]$에서 연속이므로 $\operatorname{lap} u(x)$로 간다. 따라서 $\operatorname{lap} u(x) = f(x)$이다.

**3의 증명.** (i) $T = \{t : \varepsilon \le t_1 \le \rho,\ 0 \le t_2 \le 2\pi\}$이고 $c(t) = x + t_1e(t_2)$라 하자. $c$는 두 번 연속미분가능하고 상은 $A$이며, $\operatorname{Int} T$에서 단사이고 $\det\,[Dc(t)] = t_1 > 0$이다. 곧 $c$는 $A$를 매개한다. $f(y)\ln\lVert x - y \rVert$은 $A$에서 연속이므로 [[parametrized-region|입방체가 매개하는 영역]]의 (2)와 상자 위의 푸비니 정리의 (5), (6)에 의해
$$
\begin{aligned}
&\int_A f(y)\ln\lVert x - y \rVert\,dy \\
&\ = \int_{\varepsilon}^{\rho}\Bigl(\int_0^{2\pi} f(x + re(\theta)) \\
&\qquad\qquad\quad \cdot r\ln r\,d\theta\Bigr)\,dr \\
&\ = 2\pi\int_{\varepsilon}^{\rho}\lambda(r)\,m_{f,x}(r)\,dr
\end{aligned}
$$
이다. (1)의 식을 $\varepsilon$에서 나누면 첫 등식을 얻는다. $\varepsilon \le 1$이면 $[0, \varepsilon]$에서 $|\lambda(r)| = -\lambda(r)$이고 $|m_{f,x}(r)| \le B$이다. $r > 0$에서 $\frac{r^2}{2}\ln r - \frac{r^2}{4}$의 도함수가 $r\ln r$이고 이 함수는 $r = 0$에서 값을 $0$으로 두면 연속이므로, 미적분의 기본정리 (첫째 꼴)의 (1)에 의해
$$
\int_0^{\varepsilon}|\lambda(r)|\,dr = \frac{\varepsilon^2}{4} - \frac{\varepsilon^2}{2}\ln\varepsilon
$$
이고 어림이 나온다.

(ii) $\varepsilon = \lVert x \rVert - M$, $\rho = \lVert x \rVert + M$으로 두자. $0 < \varepsilon < \rho$이다. $r \le \varepsilon$이면 $\lVert x + re(\theta) \rVert \ge \lVert x \rVert - r \ge M$이므로 $m_{f,x}(r) = 0$이고, (i)의 마지막 항은 $0$이다. $\lVert y \rVert \le M$이면 $\varepsilon \le \lVert y - x \rVert \le \rho$이므로 $C(0, M) \subseteq A$이다. $A$의 점 가운데 $C(0, M)$에 들지 않는 점에서 피적분함수는 $0$이므로, $A$ 위의 함수와 $C(0, M)$ 위의 함수를 $0$으로 늘인 함수는 같고 두 적분도 같다. 조화라는 것은 (2)에서 나온다. $\lVert x \rVert > M$에서 $f = 0$이기 때문이다.

**4의 증명.** (2)에 의해 $u$는 $\mathbb{R}^2$에서 $\operatorname{lap} v = f$의 해이다. [[partial-differential-equation|편미분방정식과 고전적 해]]의 (5)의 (iii)과 (3)의 (ii)에 의해 모든 해는 정확히 $u$에 라플라스 방정식의 해, 곧 조화함수를 더한 것이다.
:::

## 예시와 반례

:::example[f(y) = (1 − ‖y‖²)³ 의 로그 퍼텐셜]
$\lVert y \rVert \le 1$이면 $f(y) = (1 - \lVert y \rVert^2)^3$, $\lVert y \rVert > 1$이면 $f(y) = 0$이라 합니다. $\sigma \le 1$에서 $(1 - \sigma)^3$, $\sigma > 1$에서 $0$인 실함수는 두 번 연속미분가능하므로 $f$도 그렇고, $M = 1$로 둘 수 있습니다. 원점에서는 $m_{f,0}(r) = (1 - r^2)^3$($0 \le r \le 1$)이므로
$$
\begin{aligned}
u(0) &= \int_0^1 r\ln r\,(1 - r^2)^3\,dr \\
&= -\frac{25}{192}
\end{aligned}
$$
입니다. $\lVert x \rVert > 1$이면 (3)의 (ii)를 원점을 중심으로 하는 극좌표로 셈합니다. $y$의 함수 $\ln\lVert x - y \rVert$은 $C(0, 1)$을 포함하는 열린집합에서 조화이므로 원점을 중심으로 하는 원 위의 평균은 $\ln\lVert x \rVert$입니다. 따라서
$$
\begin{aligned}
u(x) &= \ln\lVert x \rVert\int_0^1 s(1 - s^2)^3\,ds \\
&= \frac{1}{8}\ln\lVert x \rVert
\end{aligned}
$$
입니다. $f$를 원점으로 모두 모아 놓은 것과 같은 값입니다.
:::

:::counterexample[멀리서 0 이 아닌 f]
$f$가 값이 $1$인 상수함수이면 $m_{f,x}(r) = 1$이고, $\int_0^{\rho}r\ln r\,dr$는 $\rho$가 커질 때 한없이 커집니다. 로그 퍼텐셜을 정하는 식에 뜻을 줄 수 없습니다. 그런데 $v(x) = \frac{1}{4}\lVert x \rVert^2$은 $\operatorname{lap} v = 1$을 만족합니다. 원판 밖에서 $0$이라는 가정은 이 식을 쓰는 데에 필요한 것이고, 푸아송 방정식의 해가 있기 위한 조건은 아닙니다.
:::

:::remark[r = 0 에서의 값]
$r\ln r$에는 $r = 0$을 넣을 수 없어 $\lambda(0) = 0$으로 따로 정했습니다. $\lambda$가 $[0, \infty)$에서 연속이므로 $u$를 정하는 적분은 보통의 리만 적분입니다. $\ln r$만 있었다면 $r = 0$ 가까이에서 유계가 아니어서 이상적분을 써야 합니다. 인수 $r$는 평면에서 반지름이 $r$인 원의 둘레가 $2\pi r$라는 데에서 나옵니다.
:::

## 확인 질문

:::check[평면 전체에서 라플라시안이 f 인 두 함수의 차가 유계이면 두 함수는 어떤 관계인가?]
상수만큼 다릅니다. (4)에 의해 두 함수의 차는 $\mathbb{R}^2$ 위의 조화함수이고, [[liouville-theorem-for-harmonic-functions|조화함수의 리우빌 정리]]의 (1)에 의해 유계인 조화함수는 상수함수입니다.
:::

:::check[f 를 a 만큼 옮긴 함수 f(x − a)의 로그 퍼텐셜은 무엇인가?]
$u(x - a)$입니다. $f_a(x) = f(x - a)$라 하면 $m_{f_a,x}(r) = m_{f,x-a}(r)$이고, (1)에 의해 두 점 모두에 맞는 큰 $\rho$를 위 끝으로 잡을 수 있기 때문입니다. $f_a$는 $\lVert y \rVert > M + \lVert a \rVert$에서 $0$입니다.
:::

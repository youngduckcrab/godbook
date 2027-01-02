---
written_by: Claude
status: reviewed
added: 2027-01-02
---

:::exercise[평면의 고리가 만드는 퍼텐셜]
$n = 2$이고 $f$는 $\{y : 1 < \lVert y \rVert < 2\}$에서 정의된 값이 $1$인 함수이다.

1. 모든 $x \in \mathbb{R}^2$에서 $\operatorname{New} f(x)$를 구하라.
2. $\operatorname{New} f$는 $\mathbb{R}^2$에서 두 번 연속미분가능한가?
3. $f \ge 0$인데 $\operatorname{New} f$는 모든 점에서 양수이다. 자료가 $0$ 이상이고 $n \ge 3$이면 이런 일이 없는 까닭은 무엇인가?
:::

:::solution
$r = \lVert x \rVert$로 쓴다.

**1.** [[radial-poisson-equation|방사형 푸아송 방정식과 뉴턴의 정리]]의 (2)를 $a = 1$, $b = 2$, $F = 1$로 쓴다. $Q(s) = 2\pi\int_1^s t\,dt = \pi(s^2 - 1)$이고 $Q(2) = 3\pi$이다.

$r \ge 2$이면 (2)의 (i)에 의해 $\operatorname{New} f(x) = 3\pi\cdot\frac{1}{2\pi}\ln r = \frac32\ln r$이다. $r \le 1$이면 (ii)에 의해 값은 상수
$$
\begin{aligned}
2\pi\int_1^2 s\cdot\frac{\ln s}{2\pi}\,ds &= \Bigl[\frac{s^2}{2}\ln s - \frac{s^2}{4}\Bigr]_1^2 \\
&= 2\ln 2 - \frac34
\end{aligned}
$$
이다. $1 < r < 2$이면 (iii)에 의해 반지름 방향의 미분계수는
$$
\frac{Q(r)}{2\pi r} = \frac{r^2 - 1}{2r} = \frac r2 - \frac1{2r}
$$
이다. $\operatorname{New} f$는 연속이므로 $r = 1$에서의 값부터 적분하면
$$
\begin{aligned}
&\operatorname{New} f(x) \\
&\ = 2\ln 2 - \frac34 + \int_1^r\Bigl(\frac s2 - \frac1{2s}\Bigr)ds \\
&\ = \frac{r^2}{4} - \frac{\ln r}{2} + 2\ln 2 - 1
\end{aligned}
$$
이다. $r = 2$를 넣으면 $\frac32\ln 2$가 되어 바깥의 식과 이어진다.

**2.** 아니다. $r < 1$에서는 상수이므로 라플라시안이 $0$이고, $1 < r < 2$에서는 [[newtonian-potential-of-bounded-data|유계인 자료의 뉴턴 퍼텐셜]]의 (4)에 의해 라플라시안이 $1$이다. 두 번 연속미분가능하다면 라플라시안이 연속이어야 하는데, $\lVert x \rVert = 1$인 점에서 양쪽의 극한이 다르다. 연속미분가능하기는 하다(같은 항목의 (1)).

**3.** $2\ln 2 - \frac34 = 0.636\cdots > 0$이고, 1의 식에서 $\operatorname{New} f$는 $r$에 대해 줄어들지 않으므로 모든 점에서 양수이다. $n \ge 3$이면 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]] $\mathfrak{v}$의 값이 모두 음수이다. 그래서 $f \ge 0$이면 $\operatorname{New} f \le 0$이다. $n = 2$이면 $\mathfrak{v}(x) = \frac{1}{2\pi}\ln\lVert x \rVert$가 $\lVert x \rVert > 1$에서 양수라서 부호를 미리 말할 수 없다. 이 예에서는 자료의 일부가 $x$에서 거리 $1$ 안에 있을 수도 있지만 먼 쪽의 몫이 더 크다.
:::

:::exercise[두 공 사이에서 끌림이 비기는 점]
$\mathbb{R}^3$에서 $B_1 = B(0, 1)$, $B_2 = B(4e_1, \frac12)$라 하고, $f$는 $B_1 \cup B_2$에서 정의된 함수로 $B_1$에서 $1$, $B_2$에서 $2$이다. $u = \operatorname{New} f$로 쓴다.

1. 두 공의 바깥, 곧 $\lVert x \rVert > 1$이고 $\lVert x - 4e_1 \rVert > \frac12$인 곳에서 $\operatorname{grad} u(x) = 0$인 점을 모두 구하고, 그 점에서 $u$의 값을 구하라.
2. $\operatorname{grad} u(0)$을 구하라.
:::

:::solution
$B_1$과 $B_2$는 서로소이므로 $u$는 두 공의 자료가 만드는 퍼텐셜 $u_1$, $u_2$의 합이다. 두 자료의 적분은
$$
\begin{aligned}
Q_1 &= \frac{4\pi}{3}, \\
Q_2 &= 2\cdot\frac{4\pi}{3}\cdot\frac18 = \frac\pi3
\end{aligned}
$$
이다.

**1.** [[radial-poisson-equation|방사형 푸아송 방정식과 뉴턴의 정리]]의 (2)의 (i)을 각 공에 쓴다. 둘째 공은 중심을 원점으로 옮겨 쓴다. 두 공의 바깥에서
$$
u(x) = Q_1\mathfrak{v}(x) + Q_2\mathfrak{v}(x - 4e_1)
$$
이고, [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]]의 (1)의 (ii)에 의해
$$
\begin{aligned}
&\operatorname{grad} u(x) \\
&\ = \frac{1}{3\lVert x \rVert^3}\,x \\
&\quad + \frac{1}{12\lVert x - 4e_1 \rVert^3}\,(x - 4e_1)
\end{aligned}
$$
이다. 이것이 $0$이면 $x$는 $x - 4e_1$의 음의 실수배이다. 그러면 $x = te_1$이고 $0 < t < 4$이다. 이때 조건은
$$
\frac{1}{3t^2} = \frac{1}{12(4 - t)^2}
$$
곧 $2(4 - t) = t$이고 $t = \frac83$이다. $1 < \frac83 < \frac72$이므로 이 점은 두 공의 바깥에 있다. 따라서 그런 점은 $\frac83e_1$ 하나이다.

그 점에서 두 중심까지의 거리는 $\frac83$과 $\frac43$이므로
$$
\begin{aligned}
u\bigl(\tfrac83e_1\bigr) &= -\frac{1}{4\pi}\Bigl(\frac{4\pi}{3}\cdot\frac38 + \frac\pi3\cdot\frac34\Bigr) \\
&= -\frac18 - \frac1{16} = -\frac3{16}
\end{aligned}
$$
이다.

**2.** $u_1$은 $\lVert x \rVert$만으로 정해지고 연속미분가능하므로 $u_1(-x) = u_1(x)$이고, 따라서 $\operatorname{grad} u_1(0) = 0$이다. 원점은 $B_2$의 바깥에 있으므로
$$
\begin{aligned}
\operatorname{grad} u(0) &= Q_2\operatorname{grad}\mathfrak{v}(-4e_1) \\
&= \frac\pi3\cdot\frac{-4e_1}{4\pi\cdot 64} = -\frac{1}{192}\,e_1
\end{aligned}
$$
이다.

공의 바깥만 본 것은 까닭이 있다. 원점에서 $\operatorname{grad} u$는 작지만 $0$이 아니고, $B_1$ 안에는 기울기가 $0$이 되는 점이 따로 있다. 그곳에서는 $u_1$을 한 점에 모인 자료의 퍼텐셜로 바꿀 수 없어 식이 달라진다.
:::

:::exercise[평면에서 로그를 뺀 나머지가 0 으로 가는 해]
$f : \mathbb{R}^2 \to \mathbb{R}$는 국소적으로 횔더 연속이고 어떤 공 $C(0, R)$, $R > 0$ 밖에서 $0$이며 $Q = \int_{\mathbb{R}^2} f$라 하자. 해는 $\mathbb{R}^2$에서 두 번 연속미분가능하고 $\operatorname{lap} u = f$인 함수이다.

1. $\lVert x \rVert \to \infty$일 때
   $$
   u(x) - \frac{Q}{2\pi}\ln\lVert x \rVert \to 0
   $$
   인 해가 정확히 하나 있음을 보이고 그것을 구하라.
2. 실수 $A$가 있어 모든 $x$에서 $|u(x)| \le A(1 + \lVert x \rVert)$인 해를 모두 구하라.
:::

:::solution
**1.** [[newtonian-potential-at-infinity|무한대에서의 뉴턴 퍼텐셜]]의 (2)에 의해 $\operatorname{New} f$는 해이다. $f$가 $C(0, R)$ 밖에서 $0$이므로 $f$를 $B(0, R + 1)$로 제한하여 같은 항목의 (1)을 쓰면, 어떤 상수 $C$가 있어 $\lVert x \rVert \ge 2(R + 1)$에서
$$
\bigl|\operatorname{New} f(x) - Q\mathfrak{v}(x)\bigr| \le \frac{C}{\lVert x \rVert}
$$
이다. $n = 2$이므로 $Q\mathfrak{v}(x) = \frac{Q}{2\pi}\ln\lVert x \rVert$이고, $\operatorname{New} f$는 조건을 만족한다.

$u$도 조건을 만족하는 해이면 $h = u - \operatorname{New} f$는 $\mathbb{R}^2$ 위의 조화함수이고 $\lVert x \rVert \to \infty$에서 $0$으로 간다. 연속이고 무한대에서 $0$으로 가므로 $h$는 유계이다. 무한대에서의 뉴턴 퍼텐셜의 (4)를 $s = 0$으로 쓰면 $h$는 상수이고, $0$으로 가므로 $h = 0$이다. 따라서 그런 해는 $\operatorname{New} f$ 하나뿐이다.

**2.** 1의 어림과 $\ln\lVert x \rVert \le \lVert x \rVert$($\lVert x \rVert \ge 1$)에서, $\operatorname{New} f$ 자신도 어떤 $A$로 이 조건을 만족한다. 따라서 해 $u$가 조건을 만족하는 것은 조화함수 $h = u - \operatorname{New} f$가 같은 꼴의 조건을 만족하는 것과 같다. 무한대에서의 뉴턴 퍼텐셜의 (4)를 $s = 1$로 쓰면 그런 $h$는 차수가 $1$ 이하인 다항식이 주는 함수이다. 거꾸로 차수가 $1$ 이하인 다항식은 조화이고 조건을 만족한다. 그러므로 답은 정확히
$$
u(x) = \operatorname{New} f(x) + \alpha + \langle a, x \rangle
$$
이다($\alpha \in \mathbb{R}$, $a \in \mathbb{R}^2$).

$Q \ne 0$이면 유계인 해는 없다(무한대에서의 뉴턴 퍼텐셜의 (2)의 (ii)). 그때에도 어떻게 커지는지를 정해 주면 1처럼 해 하나를 골라낼 수 있다.
:::

:::exercise[퍼텐셜이 멀리서 완전히 0 이 되는 자료]
$n \ge 2$이다.

1. $\varphi \in C_c^2(\mathbb{R}^n)$이고 $h$가 $\mathbb{R}^n$ 위의 조화함수이면 $\displaystyle\int_{\mathbb{R}^n} h\operatorname{lap}\varphi = 0$임을 보여라.
2. $f \in C_c^2(\mathbb{R}^n)$이고 $\operatorname{New} f$가 어떤 공 밖에서 $0$이라 하자. $\mathbb{R}^n$ 위의 모든 조화함수 $h$에서 $\displaystyle\int_{\mathbb{R}^n} hf = 0$임을 보여라.
3. $\eta \in C_c^\infty(\mathbb{R}^n)$가 $\lVert y \rVert$만으로 정해지고 $\eta \ge 0$이며 영함수가 아니라 하자. $f(y) = (y_1^2 - y_2^2)\eta(y)$이면
   $$
   \begin{gathered}
   \int_{\mathbb{R}^n} f = 0, \\
   \int_{\mathbb{R}^n} y_jf(y)\,dy = 0
   \end{gathered}
   $$
   ($1 \le j \le n$)임을 보이고, $\operatorname{New} f$가 어떤 공 밖에서 $0$인지 판정하라.
:::

:::solution
**1.** $\varphi$가 $B(0, \rho)$에 포함되는 콤팩트 집합 밖에서 $0$이 되도록 $\rho > 0$을 잡는다. $B(0, \rho)$는 경계가 매끄럽고 $\varphi$와 $h$는 $\mathbb{R}^n$에서 두 번 연속미분가능하므로 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 (4)를 쓸 수 있다. 경계에서 $\varphi$와 $\partial_\nu\varphi$가 모두 $0$이므로
$$
\int_{B(0, \rho)} \bigl(h\operatorname{lap}\varphi - \varphi\operatorname{lap} h\bigr) = 0
$$
이다. $\operatorname{lap} h = 0$이고 $B(0, \rho)$ 밖에서 $\operatorname{lap}\varphi = 0$이므로 원하는 등식이다.

**2.** [[newtonian-potential|뉴턴 퍼텐셜]]의 (1), (2)에 의해 $\varphi = \operatorname{New} f$는 두 번 연속미분가능하고 $\operatorname{lap}\varphi = f$이다. 가정에 의해 $\varphi \in C_c^2(\mathbb{R}^n)$이다. 1을 쓰면 된다.

**3.** $f \in C_c^\infty(\mathbb{R}^n)$이다. 첫째와 둘째 좌표를 맞바꾸면 $\eta$는 그대로이고 $f$의 부호가 바뀐다. 이 사상은 직교행렬이 주는 것이라 적분을 바꾸지 않으므로(구면마다의 평균이 바뀌지 않는다. [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (3)과 [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (1)) $\int f = -\int f$이고 $\int f = 0$이다. 또 $f(-y) = f(y)$이므로 $y_jf(y)$는 구면마다 홀함수이고 평균이 $0$이다. 그래서 $\int y_jf(y)\,dy = 0$이다.

그러나 $\operatorname{New} f$는 어느 공 밖에서도 $0$이 아니다. $h(x) = x_1^2 - x_2^2$은 $\operatorname{lap} h = 2 - 2 = 0$이므로 조화이고
$$
\int_{\mathbb{R}^n} hf = \int_{\mathbb{R}^n} (y_1^2 - y_2^2)^2\eta(y)\,dy
$$
이다. 피적분함수는 $0$ 이상이고 연속이다. $\eta(y) > 0$인 점이 있고 $\eta$는 구면마다 상수이므로 그 구면에서 $y_1^2 \ne y_2^2$인 점을 잡으면(원점이면 $\eta$의 연속성으로 가까운 구면을 잡는다) 피적분함수가 양수인 점이 있다. 따라서 적분은 양수이고([[integral-on-an-open-set|열린집합 위의 적분]]의 (7)의 (i)), 2에 의해 $\operatorname{New} f$가 어떤 공 밖에서 $0$일 수 없다.

[[newtonian-potential-at-infinity|무한대에서의 뉴턴 퍼텐셜]]의 (1)은 $\int f = 0$이면 $\operatorname{New} f$가 $\mathfrak{v}$보다 빨리 작아진다고 말할 뿐이다. 멀리서 완전히 $0$이 되려면 모든 조화함수와의 적분이 $0$이어야 한다.
:::

:::exercise[공 안에서 첫째 좌표이고 밖에서 0 인 자료]
$n = 3$이고 $f : B(0, 1) \to \mathbb{R}$는 $f(y) = y_1$이다. 모든 $x \in \mathbb{R}^3$에서 $\operatorname{New} f(x)$를 구하라. 어떤 방법으로 구할지 까닭과 함께 정하고, 다른 방법이 왜 막히거나 품이 더 드는지도 적어라.
:::

:::solution
**방법 고르기.** 이 단원에서 퍼텐셜을 구하는 길은 넷이다.

- 방사형으로 놓고 상미분방정식을 푸는 길: 자료 $y_1$이 방향에 따라 다르므로 쓸 수 없다. 뉴턴의 정리도 같은 까닭으로 쓸 수 없다.
- 정의의 적분을 그대로 계산하는 길: $x$가 공 안에 있으면 $\lVert x - y \rVert^{-1}$이 적분하는 곳에서 커지고, 각도와 반지름의 이중적분을 $\lVert y \rVert < \lVert x \rVert$인 곳과 아닌 곳으로 나누어야 한다. 할 수는 있으나 길다.
- 다중극 전개: $\lVert x \rVert > 1$에서만 쓸 수 있고 안쪽의 값을 주지 않는다.
- 방정식을 만족하는 식을 짐작하고 그것이 $\operatorname{New} f$임을 유일성으로 보이는 길: 자료가 일차식이라 안쪽의 답은 삼차식으로, 바깥의 답은 $0$으로 가는 조화함수로 짐작할 수 있다.

넷째 길을 고른다. $f$가 구면을 지나며 뛰므로 전체 공간에서 두 번 연속미분가능한 해는 없고, 유일성을 보일 때 구면을 조심해야 한다.

**짐작.** $r = \lVert x \rVert$로 쓴다. $\operatorname{lap}(x_1r^2) = 6x_1 + 4x_1 = 10x_1$이므로 $r < 1$에서 $\frac{1}{10}x_1r^2 + \alpha x_1$은 라플라시안이 $x_1$이다. $r > 1$에서는 $\partial_1(r^{-1}) = -x_1r^{-3}$이 조화이므로 $\beta x_1r^{-3}$으로 놓는다. $r = 1$에서 값이 이어지려면 $\frac1{10} + \alpha = \beta$이고, $x_1\psi(r)$ 꼴에서 $\psi'$이 이어지려면 $\frac15 = -3\beta$이다. 그래서 $\beta = -\frac1{15}$, $\alpha = -\frac16$이다.
$$
\begin{aligned}
u(x) &= x_1\Bigl(\frac{r^2}{10} - \frac16\Bigr) & &(r \le 1), \\
u(x) &= -\frac{x_1}{15r^3} & &(r \ge 1)
\end{aligned}
$$
이다. $\psi$와 $\psi'$이 $r = 1$에서 이어지므로 $u$는 $\mathbb{R}^3$에서 연속미분가능하다.

**이것이 $\operatorname{New} f$이다.** $D = u - \operatorname{New} f$로 두자. [[newtonian-potential-of-bounded-data|유계인 자료의 뉴턴 퍼텐셜]]의 (1)에 의해 $D$는 연속이다. $\varphi \in C_c^\infty(\mathbb{R}^3)$을 아무렇게나 잡고, $\varphi$가 $B(0, \rho)$에 포함되는 콤팩트 집합 밖에서 $0$이 되도록 $\rho > 1$을 잡는다. $B = B(0, 1)$과 껍질 $A = \{1 < \lVert x \rVert < \rho\}$에서 각각 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 (4)를 쓰면
$$
\begin{aligned}
&\int_B \bigl(\varphi f - u\operatorname{lap}\varphi\bigr) - \int_A u\operatorname{lap}\varphi \\
&\quad = \int_{\partial B}\bigl(\varphi\,\partial_\nu u - u\,\partial_\nu\varphi\bigr)\,d\sigma \\
&\qquad - \int_{\partial B}\bigl(\varphi\,\partial_\nu u - u\,\partial_\nu\varphi\bigr)\,d\sigma \\
&\quad = 0
\end{aligned}
$$
이다. 여기서 $\nu$는 $B$의 바깥쪽 법벡터이고, $A$의 바깥쪽 법벡터는 $\partial B$에서 $-\nu$이며, $\lVert x \rVert = \rho$에서는 $\varphi$와 $\partial_\nu\varphi$가 $0$이다. $u$가 연속미분가능하므로 안과 밖에서 본 $u$와 $\partial_\nu u$가 같아서 두 경계 적분이 지워진다. 따라서
$$
\int_{\mathbb{R}^3} u\operatorname{lap}\varphi = \int_B f\varphi
$$
이고, 유계인 자료의 뉴턴 퍼텐셜의 (6)에 의해 $\operatorname{New} f$도 같은 식을 만족한다. 그러므로 모든 $\varphi$에서 $\int D\operatorname{lap}\varphi = 0$이다.

아무 $\rho > 0$에서나 $D$는 $B(0, \rho)$에서 유계인 연속함수이므로 [[weyl-lemma|바일의 보조정리]]의 (3)을 $\Omega = B(0, \rho)$에서 쓸 수 있다. $B(0, \rho)$ 위의 조화함수 가운데 $D$와 같은 $\mathbf{L}^2$의 원소를 주는 것이 있고, 둘 다 연속이므로 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 (2)의 (iii)에 의해 그것은 $D$이다. 따라서 $D$는 $\mathbb{R}^3$ 전체에서 조화이다.

$\lVert x \rVert \to \infty$일 때 $u(x) \to 0$이다. $n = 3$이므로 $\mathfrak{v}(x) \to 0$이고 [[newtonian-potential-at-infinity|무한대에서의 뉴턴 퍼텐셜]]의 (1)에 의해 $\operatorname{New} f(x) \to 0$이다. $D$는 유계인 조화함수이므로 같은 항목의 (4)에 의해 상수이고, $0$으로 가므로 $D = 0$이다. 곧 $\operatorname{New} f = u$이다.

**바깥의 값을 다시 보기.** 바깥의 식은 다중극 전개의 $l = 1$인 항과 같다. $\int_B y_1^2\,dy = \frac{4\pi}{15}$이고 $\int_B y_1y_j\,dy = 0$($j = 2, 3$)이므로 그 항은
$$
-\frac{1}{4\pi r^2}\cdot\frac{x_1}{r}\cdot\frac{4\pi}{15} = -\frac{x_1}{15r^3}
$$
이다. 첫 항만으로 정확한 값이 나온 셈인데, 나머지 항이 모두 $0$이라는 것은 따로 보여야 한다. 위의 길에서는 그럴 필요가 없었다.
:::

:::exercise[횔더 연속이 아니어도 풀리는 자료]
$n \ge 2$이고 $D = B(0, \frac12) \subseteq \mathbb{R}^n$이다. $f : D \to \mathbb{R}$를 $f(0) = 0$과
$$
f(x) = \frac{1}{\ln(1/\lVert x \rVert)} \quad (x \ne 0)
$$
으로 정한다.

1. $f$는 연속이고 유계이지만, $0$의 어떤 둘레에서도 어떤 지수로도 횔더 연속이 아님을 보여라.
2. 그래도 $\operatorname{New} f$는 $D$에서 두 번 연속미분가능하고 $D$의 모든 점에서 $\operatorname{lap}\operatorname{New} f = f$임을 보여라.
3. [[hoelder-continuous-data-for-the-poisson-equation|횔더 연속인 자료와 푸아송 방정식]]의 (3)의 $f_0$은 연속인데도 해가 없었다. 2와 어긋나지 않는 까닭은 무엇인가?
:::

:::solution
**1.** $0 < \lVert x \rVert < \frac12$에서 $0 < f(x) < \dfrac{1}{\ln 2}$이므로 유계이다. $x \to 0$이면 $\ln(1/\lVert x \rVert) \to \infty$이므로 $f(x) \to 0 = f(0)$이고 $f$는 연속이다.

$0 < \alpha \le 1$이라 하자. $0$의 어떤 둘레에서 지수 $\alpha$, 상수 $H$로 횔더 연속이라면 $0$과 견주어 $|f(x)| \le H\lVert x \rVert^\alpha$, 곧
$$
1 \le H\lVert x \rVert^\alpha\ln\frac{1}{\lVert x \rVert}
$$
가 $0$에 가까운 모든 $x \ne 0$에서 성립해야 한다. 그러나 $x \to 0$일 때 오른쪽은 $0$으로 간다. 모순이다.

**2.** $f$가 횔더 연속이 아니므로 그 정리를 $D$ 전체에서 쓸 수 없다. 그러나 $f$는 방사형이고 $0$ 밖에서는 매끄럽다. 이 둘을 쓴다.

$F(0) = 0$, $0 < r < \frac12$에서 $F(r) = 1/\ln(1/r)$로 정한 $F : [0, \frac12) \to \mathbb{R}$는 연속이고 $f(x) = F(\lVert x \rVert)$이다. [[radial-poisson-equation|방사형 푸아송 방정식과 뉴턴의 정리]]의 (1)의 (ii)에 의해 $D$에서 두 번 연속미분가능하고 $\operatorname{lap} u = f$인 $u$가 있다. $g = \operatorname{New} f - u$로 두자.

- [[newtonian-potential-of-bounded-data|유계인 자료의 뉴턴 퍼텐셜]]의 (1)에 의해 $\operatorname{New} f$는 연속미분가능하므로 $g$는 $D$에서 연속미분가능하다.
- $f$는 $D - \{0\}$에서 매끄러우므로 같은 항목의 (4)에 의해 $\operatorname{New} f$는 거기서 두 번 연속미분가능하고 라플라시안이 $f$이다. 따라서 $g$는 $D - \{0\}$에서 조화이다.

$n \ge 2$이므로 횔더 연속인 자료와 푸아송 방정식의 (6)에 의해 $g$는 $D$에서 조화이다. 그러므로 $\operatorname{New} f = u + g$는 $D$에서 두 번 연속미분가능하고 $\operatorname{lap}\operatorname{New} f = f$이다.

**3.** 횔더 연속은 해가 있기 위한 충분조건이고 필요조건이 아니다. 그리고 그 조건을 단순히 연속으로 바꾸면 $f_0$ 같은 예가 있어 거짓이 된다. 두 함수는 모두 로그의 역수만큼 느리게 $0$으로 가지만 방향에 대한 모습이 다르다. $f_0$은 $x_1^2 - x_2^2$의 부호를 따라 방향마다 값이 다르고, 2의 $f$는 구면마다 상수이다. 방사형이면 방정식을 한 변수의 적분 두 번으로 풀 수 있고, 거기에는 $F$의 연속만 있으면 된다.
:::

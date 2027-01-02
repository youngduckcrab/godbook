---
title: 열방정식의 영상법
title_en: The Method of Images for the Heat Equation
aliases: [열방정식의 반사법, 반공간의 열핵, 사분면의 열핵, 구간의 열핵, 거울상 열원, method of images for the heat equation, heat kernel of a half-space, reflection method]
kind: method
field: partial-differential-equations
msc: ["35K05", "35K20", "35K08"]
level: grad
summary: "벽이 평면인 영역의 열방정식을, 벽에 비친 거울상 열원을 더해 벽이 없는 공간의 문제로 바꾸어 푼다. 반공간, 서로 수직인 벽이 여럿인 구석, 구간에서 핵을 적고 해의 존재와 유일성을 증명한다. 구간에서는 영상의 합과 사인 급수가 같은 핵이고 짧은 시간과 긴 시간에 저마다 유리하다."
requires: [heat-equation-in-n-variables, heat-kernel, heat-kernel-on-rn, initial-value-problem-on-rn, heat-equation-on-an-interval, periodic-heat-kernel, maximum-principle-for-parabolic-equations, integral-on-an-open-set, change-of-variables-on-open-sets, trigonometric-addition-formulas, method-of-images, error-function-and-step-data, weierstrass-m-test, uniform-convergence-and-integral]
sources:
  - ref: jakobsen-introduction-to-pdes
    loc: "11.3.2절 The heat equation on a finite interval, 식 (739), (740)과 그 뒤의 문단 (p.209); 11.2.1절 The heat equation on a semi-infinite interval, 식 (692)–(695) (pp.201–202)"
    checked: original
    note: "구간의 핵을 영상의 합 (739)와 사인 급수 (740)의 두 꼴로 적고, 시각이 작을 때와 클 때 어느 쪽이 나은지 견준다. 출처는 라플라스 변환에서 두 꼴을 얻고, 여기서는 반사에서 앞의 꼴을, 주기적 열핵의 두 꼴에서 둘의 같음을 얻는다. 끝의 온도가 0 인 반직선의 핵 G(x − s, t) − G(x + s, t) 는 11.2.1절에서 사인 변환으로 얻는다. 이것은 (1)의 u_− 에서 n = 1 인 경우이다. ℝⁿ 의 반공간과 구석의 핵, 유일성의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$의 점을 $x = (x_1, \dots, x_n)$으로 쓴다. 열방정식 $\partial_tu = \operatorname{lap} u$의 해는 [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]], $\mathsf{K}^n_{4\pi t}$는 [[heat-kernel-on-rn|ℝⁿ 의 열핵]], $\mathsf{K}_{4\pi t}$는 $n = 1$인 [[heat-kernel|열핵]]의 것이다. 벽에서의 미분계수는 영역의 안쪽에서만 잡은 한쪽 미분계수이다.

**쓸 수 있는 때.**

- 영역이 반공간이거나, 서로 수직인 평면들로 둘러싸인 구석이거나, 구간(또는 두 나란한 평면 사이)이다.
- 벽마다 조건이 온도 $0$(디리클레)이거나 열의 드나듦이 $0$(노이만)이다.
- 방정식이 반사해도 그대로이다. 계수가 상수이고 일계항이 없으면 된다.

**절차.**

- (단계 1) 처음 온도 $f$를 벽마다 반사하여 공간 전체로 늘인다. 디리클레 벽에서는 부호를 바꾸어(홀로), 노이만 벽에서는 그대로(짝으로) 늘인다.
- (단계 2) 늘인 함수의 열핵 적분을 적는다.
- (단계 3) 변수를 바꾸어 적분을 영역 위로 모은다. 핵은 원래 열원 $y$의 것과 반사한 점들의 것을 부호를 붙여 더한 것이다.
- (단계 4) 벽의 조건을 확인한다. 반사한 점이 모두 영역 밖에 있어야 처음 온도가 바뀌지 않는다.

**안 되는 때.** 벽이 휘어 있을 때, 반사한 점이 영역 안에 떨어질 때(벌어진 각이 $2\pi/3$인 쐐기), 벽의 조건이 로뱅 조건일 때이다. 마지막 경우에는 영상 하나로는 안 되고 영상이 반직선을 따라 이어져야 한다.

이 방법은 다음 사실에 기댄다.

1. (**반공간**) $\Omega = \{x \in \mathbb{R}^n : x_n > 0\}$이고 $y^* = (y_1, \dots, y_{n-1}, -y_n)$이라 하자. $f : \overline{\Omega} \to \mathbb{R}$가 연속이고 유계이면 $x \in \overline{\Omega}$, $t > 0$에서
   $$
   \begin{aligned}
   &u_\mp(x, t) = \int_\Omega \bigl(\mathsf{K}^n_{4\pi t}(x - y) \\
   &\qquad \mp \mathsf{K}^n_{4\pi t}(x - y^*)\bigr)f(y)\,dy
   \end{aligned}
   $$
   로 정한다. $u_+$는 벽 $x_n = 0$에서 노이만 조건을, $x_n = 0$에서 $f = 0$이면 $u_-$는 디리클레 조건을 만족하고, 각각 (2)의 뜻으로 하나뿐인 유계 해이다.
2. (**수직인 벽이 여럿인 구석**) $1 \le m \le n$, $\Omega = \{x : x_1 > 0, \dots, x_m > 0\}$이고, $i \le m$마다 $\varepsilon_i \in \{-1, 1\}$을 준다. $f : \overline{\Omega} \to \mathbb{R}$는 연속이고 유계이며, $\varepsilon_i = -1$이면 $x_i = 0$인 점에서 $f(x) = 0$이라 하자. $[0, \infty)$의 시각에서 다음을 모두 만족하는 유계 함수 $u : \overline{\Omega} \times [0, \infty) \to \mathbb{R}$가 정확히 하나 있다.
   - $u$는 연속이고 $\Omega \times (0, \infty)$에서 열방정식의 해이며 $u(x, 0) = f(x)$이다.
   - $\varepsilon_i = -1$이면 $x_i = 0$, $t > 0$인 점에서 $u(x, t) = 0$이다.
   - $\varepsilon_i = 1$이면 $x_i = 0$, $t > 0$인 점에서 $x_i$에 대한 오른쪽 미분계수가 $0$이다.

   $t > 0$에서
   $$
   \begin{aligned}
   &u(x, t) = \int_\Omega K_\Omega(x, y, t)f(y)\,dy, \\
   &K_\Omega(x, y, t) \\
   &\ = \prod_{i=1}^{m}\bigl(\mathsf{K}_{4\pi t}(x_i - y_i) \\
   &\qquad + \varepsilon_i\mathsf{K}_{4\pi t}(x_i + y_i)\bigr) \\
   &\quad \cdot \prod_{i=m+1}^{n} \mathsf{K}_{4\pi t}(x_i - y_i)
   \end{aligned}
   $$
   이다($m = n$이면 둘째 곱은 $1$). 곱을 펼치면 $y$와 $y$를 반사한 점들, 모두 $2^m$개의 점의 열핵에 부호를 붙인 합이다.
3. (**구간: 영상의 합과 급수**) $\ell > 0$, $x, y \in [0, \ell]$, $t > 0$이라 하자. 아래의 급수는 모두 절대수렴하고
   $$
   \begin{aligned}
   &\sum_{j \in \mathbb{Z}} \bigl(\mathsf{K}_{4\pi t}(x - y + 2j\ell) \\
   &\qquad - \mathsf{K}_{4\pi t}(x + y + 2j\ell)\bigr) \\
   &= \frac{2}{\ell}\sum_{k=1}^{\infty} e^{-k^2\pi^2t/\ell^2} \\
   &\qquad \cdot \sin\frac{k\pi x}{\ell}\sin\frac{k\pi y}{\ell}, \\
   &\sum_{j \in \mathbb{Z}} \bigl(\mathsf{K}_{4\pi t}(x - y + 2j\ell) \\
   &\qquad + \mathsf{K}_{4\pi t}(x + y + 2j\ell)\bigr) \\
   &= \frac{1}{\ell} + \frac{2}{\ell}\sum_{k=1}^{\infty} e^{-k^2\pi^2t/\ell^2} \\
   &\qquad \cdot \cos\frac{k\pi x}{\ell}\cos\frac{k\pi y}{\ell}
   \end{aligned}
   $$
   이다. $f : [0, \ell] \to \mathbb{R}$가 연속이고 $f(0) = f(\ell) = 0$이면, 첫째 핵에 $f(y)$를 곱해 $[0, \ell]$에서 적분한 것이 [[heat-equation-on-an-interval|구간 위의 열방정식의 초기–경계값 문제]]의 (5)의 디리클레 문제(계수 $1$)의 해이다. $f$가 연속이기만 하면 둘째 핵으로 적분한 것이 노이만 문제의 해이다.
:::

:::english
Let $n$ be a positive integer and write points of $\mathbb{R}^n$ as $x = (x_1, \dots, x_n)$. Solutions of $\partial_tu = \operatorname{lap} u$, the kernel $\mathsf{K}^n_{4\pi t}$ and the kernel $\mathsf{K}_{4\pi t}$ for $n = 1$ are those of the entries on the heat equation and the heat kernel. Derivatives at a wall are one-sided, taken from inside the domain.

**When it applies.**

- The domain is a half-space, a corner bounded by mutually perpendicular planes, or an interval (or the region between two parallel planes).
- The condition on each wall is temperature $0$ (Dirichlet) or no heat flow (Neumann).
- The equation is unchanged by the reflections. Constant coefficients and no first-order terms suffice.

**Procedure.**

- (Step 1) Extend the initial temperature $f$ to the whole space by reflecting in each wall: with a change of sign (oddly) at a Dirichlet wall, without one (evenly) at a Neumann wall.
- (Step 2) Write the heat-kernel integral of the extended function.
- (Step 3) Change variables to gather the integral over the domain. The kernel is the sum, with signs, of that of the original source $y$ and those of its reflected points.
- (Step 4) Check the conditions on the walls. All reflected points must lie outside the domain, or the initial temperature is changed.

**When it fails.** When a wall is curved, when a reflected point falls inside the domain (a wedge of opening $2\pi/3$), and when the wall carries a Robin condition. In the last case one image is not enough and the images must be spread along a half-line.

The method rests on the following facts.

1. (Half-space) Let $\Omega = \{x \in \mathbb{R}^n : x_n > 0\}$ and $y^* = (y_1, \dots, y_{n-1}, -y_n)$. For $f : \overline{\Omega} \to \mathbb{R}$ continuous and bounded, $x \in \overline{\Omega}$ and $t > 0$, put $u_\mp(x, t) = \int_\Omega \bigl(\mathsf{K}^n_{4\pi t}(x - y) \mp \mathsf{K}^n_{4\pi t}(x - y^*)\bigr)f(y)\,dy$. Then $u_+$ satisfies the Neumann condition on the wall $x_n = 0$, and if $f = 0$ on $x_n = 0$ then $u_-$ satisfies the Dirichlet condition. Each is the only bounded solution in the sense of (2).
2. (Corner with several perpendicular walls) Let $1 \le m \le n$ and $\Omega = \{x : x_1 > 0, \dots, x_m > 0\}$, and give $\varepsilon_i \in \{-1, 1\}$ for each $i \le m$. Let $f : \overline{\Omega} \to \mathbb{R}$ be continuous and bounded, with $f(x) = 0$ at points with $x_i = 0$ whenever $\varepsilon_i = -1$. There is exactly one bounded function $u : \overline{\Omega} \times [0, \infty) \to \mathbb{R}$ that satisfies all of the following.
   - $u$ is continuous, solves the heat equation on $\Omega \times (0, \infty)$, and $u(x, 0) = f(x)$.
   - If $\varepsilon_i = -1$, then $u(x, t) = 0$ at points with $x_i = 0$, $t > 0$.
   - If $\varepsilon_i = 1$, then the right-hand derivative in $x_i$ is $0$ at points with $x_i = 0$, $t > 0$.

   For $t > 0$ it is $u(x, t) = \int_\Omega K_\Omega(x, y, t)f(y)\,dy$, where $K_\Omega(x, y, t) = \prod_{i=1}^{m}\bigl(\mathsf{K}_{4\pi t}(x_i - y_i) + \varepsilon_i\mathsf{K}_{4\pi t}(x_i + y_i)\bigr) \cdot \prod_{i=m+1}^{n} \mathsf{K}_{4\pi t}(x_i - y_i)$ (the second product is $1$ if $m = n$). Expanded, this is a signed sum of the heat kernels of $2^m$ points, $y$ and its reflections.
3. (Interval: sum of images and series) Let $\ell > 0$, $x, y \in [0, \ell]$ and $t > 0$. All the series below converge absolutely, and $\sum_{j \in \mathbb{Z}} \bigl(\mathsf{K}_{4\pi t}(x - y + 2j\ell) - \mathsf{K}_{4\pi t}(x + y + 2j\ell)\bigr) = \frac{2}{\ell}\sum_{k=1}^{\infty} e^{-k^2\pi^2t/\ell^2}\sin\frac{k\pi x}{\ell}\sin\frac{k\pi y}{\ell}$ and $\sum_{j \in \mathbb{Z}} \bigl(\mathsf{K}_{4\pi t}(x - y + 2j\ell) + \mathsf{K}_{4\pi t}(x + y + 2j\ell)\bigr) = \frac{1}{\ell} + \frac{2}{\ell}\sum_{k=1}^{\infty} e^{-k^2\pi^2t/\ell^2}\cos\frac{k\pi x}{\ell}\cos\frac{k\pi y}{\ell}$. If $f : [0, \ell] \to \mathbb{R}$ is continuous and $f(0) = f(\ell) = 0$, the integral over $[0, \ell]$ of the first kernel times $f(y)$ is the solution of the Dirichlet problem (coefficient $1$) in (5) of the entry on the heat equation on an interval. If $f$ is merely continuous, the integral with the second kernel is the solution of the Neumann problem.
:::

## 직관

벽의 온도를 $0$으로 지키는 장치를 벽 너머에 놓을 수 있습니다. 벽의 이쪽 $y$에 있는 뜨거운 점마다 거울 자리 $y^*$에 똑같이 찬 점을 놓으면, 벽에서는 두 점까지의 거리가 같으므로 더위와 추위가 정확히 지워집니다. 벽이 사라진 공간에서 두 점의 열이 퍼지는 것을 더하면 그만입니다.

열이 드나들지 않는 벽이면 거울 자리에 똑같이 뜨거운 점을 놓습니다. 그러면 벽을 이쪽에서 저쪽으로 건너는 열과 거꾸로 건너는 열이 같아서, 벽이 막혀 있는 것과 다름이 없습니다.

벽이 둘이면 거울상이 다시 다른 벽에 비칩니다. 서로 수직인 두 벽이면 네 점에서 끝나지만, 마주 보는 두 벽이면 거울 두 장 사이에 선 것처럼 끝없이 이어집니다. 그래도 $j$번째 영상까지의 거리는 대략 $2j\ell$이고 그 몫은 $e^{-(2j\ell)^2/(4t)}$쯤의 크기라서 짧은 시간에는 두세 개면 충분합니다.

라플라스 방정식의 [[method-of-images|영상법]]과 생각은 같습니다. 다른 점은 둘입니다. 열핵은 적분이 유한해서 구간처럼 영상이 끝없이 많아도 합이 잘 수렴합니다. 대신 반전으로 원 안을 다루는 방법은 쓸 수 없습니다.

## 왜 올바른가

(1)은 좌표의 순서를 바꾼 (2)의 $m = 1$인 경우입니다. $\mathsf{K}^n_{4\pi t}(x - y)$가 좌표마다의 곱이므로 식도 같습니다. 그래서 (2)와 (3)을 봅니다.

**(2)의 존재.** $z \in \mathbb{R}^n$에 대하여 처음 $m$개의 좌표를 절댓값으로 바꾼 점을 $|z|_m \in \overline{\Omega}$, $z_i < 0$인 $i \le m$에 대한 $\varepsilon_i$들의 곱을 $\varepsilon(z)$라 하고
$$
F(z) = \varepsilon(z)f(|z|_m)
$$
로 둡니다. $|F| \le \sup|f|$입니다. $F$는 연속입니다. $\varepsilon_i = -1$인 $i$ 가운데 $z_i = 0$인 것이 있으면 $f(|z|_m) = 0$이고, $|F|$가 연속함수 $|f(|\cdot|_m)|$이므로 $F$는 $z$에서 연속입니다. 그런 것이 없으면 $z$ 둘레에서 $\varepsilon$은 상수입니다.

$F$의 열핵 적분을 $u$라 합시다. [[initial-value-problem-on-rn|ℝⁿ 의 초깃값 문제와 매끄러워짐]]의 (1), (2), (4)에 의해 $u$는 $\mathbb{R}^n \times [0, \infty)$에서 연속이고 유계이며 $t > 0$에서 매끄러운 해이고 $\overline{\Omega}$에서 $u(x, 0) = f(x)$입니다. $i$번째 좌표의 부호를 바꾸는 사상을 $R_i$라 하면 $i \le m$일 때 $F(R_iz) = \varepsilon_iF(z)$입니다($z_i = 0$이고 $\varepsilon_i = -1$이면 두 쪽 다 $0$). 적분 변수 $y$를 $R_iy$로 바꾸면([[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (5))
$$
u(R_ix, t) = \varepsilon_iu(x, t)
$$
를 얻습니다. $x_i = 0$이면 $R_ix = x$이므로, $\varepsilon_i = -1$일 때 $u(x, t) = 0$입니다. $\varepsilon_i = 1$이면 $u$가 $x_i$에 대하여 짝함수이고 매끄러우므로 $x_i = 0$에서 $\partial_iu = 0$입니다.

$\mathbb{R}^n$에서 $y_i = 0$($i \le m$)인 점들을 빼고([[integral-on-an-open-set|열린집합 위의 적분]]의 (6)) 남은 $2^m$개의 열린 조각을 반사로 $\Omega$에 옮기면
$$
\begin{aligned}
u(x, t) &= \sum_{A \subseteq \{1, \dots, m\}} \Bigl(\prod_{i \in A}\varepsilon_i\Bigr) \\
&\quad \cdot \int_\Omega \mathsf{K}^n_{4\pi t}(x - R_Ay)f(y)\,dy
\end{aligned}
$$
입니다. $R_A$는 $A$의 좌표의 부호를 모두 바꾸는 사상입니다. 열핵이 좌표마다의 곱이고 $x_i - (-y_i) = x_i + y_i$이므로, 합을 인수분해하면 $K_\Omega$입니다.

**(2)의 유일성.** 두 함수의 차를 $w$라 하고 $|w| \le B$라 합시다. $T > 0$을 고정하고
$$
q(x, t) = \sum_{j=1}^{n}(x_j - 1)^2 + 2nt
$$
로 두면 $q \ge 0$, $\partial_tq = 2n = \operatorname{lap}q$이고 $x_i = 0$에서 $\partial_iq = -2$입니다. $\eta > 0$이라 하고 $z = w - \eta q$로 둡니다. $R > 1$을 $\{\lVert x \rVert = R\}$에서 $\eta q \ge B$가 되게 잡고 $D = \Omega \cap \{\lVert x \rVert < R\}$라 합시다. $D$는 유계 열린집합이고, $\overline{D} \times [0, T]$에서 $z \le 0$임을 보입니다.

[[maximum-principle-for-parabolic-equations|포물형 방정식의 약한 최대 원리]]의 (1)에 의해 $z$의 최댓값을 $t = 0$이거나 $x \in \partial D$인 점 $(p, t_0)$에서 얻습니다. $z(p, t_0) > 0$이라 합시다. $t_0 = 0$이면 $z = -\eta q \le 0$이므로 $t_0 > 0$이고, $\lVert p \rVert = R$이면 $z \le B - \eta q \le 0$이므로 $\lVert p \rVert < R$입니다. $p \in \partial D$이므로 $p_i = 0$인 $i \le m$이 있습니다. $\varepsilon_i = -1$이면 $w(p, t_0) = 0$이어서 $z \le 0$이므로 모순입니다. $\varepsilon_i = 1$이면 $z$의 $x_i$에 대한 오른쪽 미분계수가 $(p, t_0)$에서 $0 + 2\eta > 0$이므로, $p$에서 안쪽으로 조금 들어간 $\overline{D}$의 점에서 $z$가 더 큽니다. 이것도 모순입니다.

따라서 $\overline{D}$에서 $w \le \eta q$입니다. $(x, t)$를 고정하고 $R$을 $x$가 들게 크게 잡으면 되므로 이 부등식은 모든 $x \in \overline{\Omega}$에서 성립하고, $\eta \to 0$으로 보내면 $w \le 0$입니다. $-w$에도 같은 말을 하면 $w = 0$입니다.

**(3)의 두 꼴.** $\lambda = \frac{\pi}{\ell}$로 둡니다. [[heat-kernel|열핵]]의 (5)에 의해 $\mathsf{K}_{4\pi t}(r) = \lambda\,\mathsf{K}_{4\pi\lambda^2t}(\lambda r)$이므로 [[periodic-heat-kernel|주기적 열핵]]의 (1)에 의해 모든 실수 $r$에서
$$
\begin{aligned}
&\sum_{j \in \mathbb{Z}} \mathsf{K}_{4\pi t}(r + 2j\ell) = \lambda h_{\lambda^2t}(\lambda r) \\
&\quad = \frac{1}{2\ell} + \frac{1}{\ell}\sum_{k=1}^{\infty} e^{-k^2\pi^2t/\ell^2}\cos\frac{k\pi r}{\ell}
\end{aligned}
$$
입니다. 왼쪽은 양수의 급수이므로 더하는 차례와 무관합니다. $r = x - y$인 것과 $r = x + y$인 것을 빼거나 더하고
$$
\begin{aligned}
\cos(\alpha - \beta) - \cos(\alpha + \beta) &= 2\sin\alpha\sin\beta, \\
\cos(\alpha - \beta) + \cos(\alpha + \beta) &= 2\cos\alpha\cos\beta
\end{aligned}
$$
를 쓰면([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]) (3)의 두 식입니다.

**(3)의 해.** 첫째 핵의 사인 급수는 $t > 0$을 고정하면 $y$에 대하여 고르게 수렴하므로([[weierstrass-m-test|바이어슈트라스 M 판정법]]) $f(y)$를 곱해 항마다 적분할 수 있습니다([[uniform-convergence-and-integral|고른 수렴과 적분]]). 결과는
$$
\begin{aligned}
&\sum_{k=1}^{\infty} B_ke^{-k^2\pi^2t/\ell^2}\sin\frac{k\pi x}{\ell}, \\
&B_k = \frac{2}{\ell}\int_0^\ell f(y)\sin\frac{k\pi y}{\ell}\,dy
\end{aligned}
$$
이고, 이것은 구간 항목의 (5)에 적힌 디리클레 문제의 해입니다. 노이만 문제도 같습니다.

## 예시와 반례

:::example[반공간의 지면에 놓인 뜨거운 층]
땅 $x_3 > 0$의 처음 온도가 $f(x) = x_3e^{-x_3}$이고 지면의 온도는 $0$이라 합시다. 절차대로 풉니다.

*단계 1.* 디리클레 벽이고 $x_3 = 0$에서 $f = 0$이므로 홀로 늘여 $F(x) = x_3e^{-|x_3|}$을 얻습니다.

*단계 2와 3.* $F$는 $x_1$, $x_2$와 무관하므로 그 두 변수의 적분은 $1$이고, 남는 것은
$$
\begin{aligned}
u(x, t) &= \int_0^\infty \bigl(\mathsf{K}_{4\pi t}(x_3 - r) \\
&\qquad - \mathsf{K}_{4\pi t}(x_3 + r)\bigr)re^{-r}\,dr
\end{aligned}
$$
입니다.

*단계 4.* $x_3 = 0$이면 괄호 안이 $0$입니다. 반사한 점 $y^*$는 모두 땅 밖에 있으므로 처음 온도는 $f$ 그대로입니다. 지면과 나란한 방향으로는 아무 일도 없는 문제가 반직선의 문제와 같아지는 것을 식이 보여 줍니다.
:::

:::example[찬 벽이 둘인 구석]
$\Omega = \{x_1 > 0,\ x_2 > 0\} \subseteq \mathbb{R}^2$이고 두 벽의 온도가 $0$, 처음 온도가 $1$이라 합시다. $f = 1$은 벽에서 $0$이 아니므로 (2)의 가정에는 맞지 않습니다. 그래도 식은 쓸 수 있습니다.
$$
\begin{aligned}
&\int_\Omega K_\Omega(x, y, t)\,dy \\
&\quad = \operatorname{erf}\Bigl(\frac{x_1}{2\sqrt{t}}\Bigr)\operatorname{erf}\Bigl(\frac{x_2}{2\sqrt{t}}\Bigr)
\end{aligned}
$$
입니다($\operatorname{erf}$는 [[error-function-and-step-data|오차함수와 계단 자료]]의 것). 두 인수가 저마다 열방정식의 해이므로 곱도 해이고(ℝⁿ 의 열방정식의 (4)), $t > 0$에서 벽의 온도는 $0$이며, $x \in \Omega$를 고정하고 $t \to 0+$으로 보내면 $1$로 갑니다. 벽에 가까운 곳에서 처음 온도까지 연속이 아닐 뿐입니다.

영상은 네 개입니다. $(y_1, y_2)$와 $(-y_1, -y_2)$가 뜨겁고 $(-y_1, y_2)$와 $(y_1, -y_2)$가 찹니다. 구석에서 벽까지 거리가 $r$로 같은 점은 벽이 하나일 때의 온도의 제곱이 되므로 더 빨리 식습니다. $\frac{r}{2\sqrt{t}} = 0.5$이면 벽이 하나일 때 $0.5205$, 둘일 때 $0.2709$입니다.
:::

:::example[구간에서 몇 항이면 되는가]
$\ell = 1$, $x = y = \frac{1}{2}$인 디리클레 핵을 봅시다. 영상의 합은 $\frac{1}{\sqrt{4\pi t}}\bigl(1 - 2e^{-1/(4t)} + 2e^{-1/t} - \cdots\bigr)$이고 사인 급수는 $2\bigl(e^{-\pi^2t} + e^{-9\pi^2t} + \cdots\bigr)$입니다.

$t = 0.05$이면 영상 세 개의 값과 사인 급수 두 항의 값이 모두 소수점 아래 넷째 자리까지 $1.2446$입니다. $t = 0.01$이면 영상 하나가 $2.820948$을 주고 이것은 이미 소수점 아래 여덟째 자리까지 맞지만, 사인 급수는 한 항으로 $1.81$밖에 되지 않습니다. 거꾸로 $t = 0.5$이면 사인 급수는 첫 항 $0.0143838$로 충분하지만, 영상 세 개의 합은 $-0.0850$으로 부호부터 틀립니다. 짧은 시간에는 영상을, 긴 시간에는 급수를 씁니다.
:::

:::counterexample[벌어진 각이 120도인 쐐기]
극각이 $0$도와 $120$도 사이인 쐐기에서 극각 $30$도의 점을 반사해 봅시다. 두 벽에 비치면 $-30$도와 $210$도이고, 이것들을 다시 다른 벽에 비치면 $270$도와 $150$도입니다. $270$도의 점을 $0$도의 벽에 비치면 $-270$도, 곧 $90$도입니다. 이 점은 쐐기 안에 있습니다. 여기에 열원을 놓으면 처음 온도가 바뀌므로 구하려던 해가 아닙니다. 영상법이 안 되는 것이지 해가 없는 것은 아닙니다.
:::

:::counterexample[원에 대한 반전]
라플라스 방정식에서는 원 밖의 점을 반전해 원 안의 문제를 풉니다. 열방정식에서는 반전이 해를 해로 보내지 않습니다. $n = 2$에서 $u(x, t) = \lVert x \rVert^2 + 4t$는 해이지만 반전한 $v(x, t) = \lVert x \rVert^{-2} + 4t$는 $x \ne 0$에서 $\partial_tv = 4$, $\operatorname{lap}v = 4\lVert x \rVert^{-4}$이므로 해가 아닙니다. 반전은 곳마다 다른 비율로 길이를 바꾸는데, 열방정식에서는 길이가 바뀌면 시각도 그 제곱으로 바뀌어야 하기 때문입니다.
:::

:::counterexample[로뱅 조건에 거울상 하나를 쓰면]
벽에서 $\partial_1u = u$를 바라면서 짝으로 늘이면 벽에서 $\partial_1u = 0$이 되고, 홀로 늘이면 $u = 0$이 됩니다. 반사한 열핵에 상수 $c$를 곱한 $\mathsf{K}_{4\pi t}(x - y) + c\,\mathsf{K}_{4\pi t}(x + y)$도 안 됩니다. $x = 0$에서 값은 $(1 + c)\mathsf{K}_{4\pi t}(y)$, 기울기는 $(1 - c)\frac{y}{2t}\mathsf{K}_{4\pi t}(y)$이므로 둘이 모든 $t$에서 같으려면 $1 + c = 0$이고 $1 - c = 0$이어야 합니다.
:::

## 확인 질문

:::check[한 벽은 온도 0, 그와 수직인 다른 벽은 단열이면 네 영상의 부호는 어떻게 되는가?]
$x_1 = 0$이 디리클레, $x_2 = 0$이 노이만이라 합시다. 원래 점 $+$, $x_1$을 뒤집은 점 $-$, $x_2$를 뒤집은 점 $+$, 둘 다 뒤집은 점 $-$입니다. 부호는 디리클레 벽을 지난 횟수만 셉니다.
:::

:::check[구간의 왼쪽 끝은 온도 0, 오른쪽 끝은 단열이면 영상의 부호는 어떻게 되는가?]
$x = 0$에 비치면 부호가 바뀌고 $x = \ell$에 비치면 그대로입니다. $2\ell$만큼의 옮기기는 두 반사를 이은 것이므로 부호를 한 번 바꿉니다. 그래서 핵은 $\sum_{j \in \mathbb{Z}} (-1)^j\bigl(\mathsf{K}_{4\pi t}(x - y + 2j\ell) - \mathsf{K}_{4\pi t}(x + y + 2j\ell)\bigr)$입니다.
:::

:::check[벽 가까이의 점에서 아주 짧은 시각의 온도를 알려면 영상이 필요한가?]
벽까지의 거리 $r$가 $\sqrt{t}$보다 훨씬 크면 거의 필요 없습니다. 영상이 더하는 것은 $|f| \le M$일 때 $\frac{M}{2}\operatorname{erfc}\bigl(\frac{r}{2\sqrt{t}}\bigr)$ 이하이고 $r = 6\sqrt{t}$이면 $1.2 \times 10^{-5}M$보다 작습니다. 벽까지의 거리가 $\sqrt{t}$의 몇 배 안인 층에서만 영상이 중요합니다.
:::

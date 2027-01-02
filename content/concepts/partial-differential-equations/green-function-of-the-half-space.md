---
title: 반공간의 그린 함수와 푸아송 핵
title_en: Green's Function and Poisson Kernel of the Half-Space
aliases: [반공간의 디리클레 문제, 반공간의 푸아송 적분, 평면 도체의 영상 전하, Green's function for the half-space, Poisson integral on the half-space]
kind: theorem
field: partial-differential-equations
msc: ["35J08", "31B10", "35J25"]
level: grad
summary: "이차원 이상의 반공간에서 극을 경계 초평면에 대해 반사한 점에 반대 부호의 자료를 놓아 그린 함수를 얻는다. 그 법선도함수인 푸아송 핵으로 경계값이 유계 연속함수인 디리클레 문제를 풀고, 유계인 해가 하나뿐이라는 것을 홀수 반사와 리우빌의 정리로 증명한다. 유계라는 조건을 빼면 해가 하나가 아니라는 것과 푸아송 방정식의 해도 다룬다."
requires: [fundamental-solution-of-the-laplacian, newtonian-potential-of-bounded-data, hoelder-continuous-data-for-the-poisson-equation, poisson-kernel-of-a-ball, spherical-mean-in-rn, polar-coordinates-in-rn, divergence-theorem-on-balls-in-rn, parameter-integrals-over-open-sets, change-of-variables-on-open-sets, integral-on-an-open-set, interior-estimates-for-harmonic-functions, harmonic-function-in-rn, green-function-of-the-half-plane, poisson-kernel-of-the-half-plane, norm-in-inner-product-space, standard-inner-product, open-ball, interior-and-closure, vector-fields-and-forms]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Dirichlet Problem on the Half Space 소절, 그린 함수 laplace.tex:1995–2057, 오른쪽이 f 인 문제 laplace.tex:2061–2068, 핵의 적분 laplace.tex:2135–2162, 경계값이 거듭제곱 적분가능하거나 유계 연속함수일 때의 정리(label laplace_half_plane_proof) laplace.tex:2164–2297, 유계인 해의 유일성에 관한 Remark laplace.tex:2299–2309, 무한대에서 0 인 해의 유일성 laplace.tex:2311–2428"
    checked: original
    note: "출처는 유계인 해가 하나뿐이라는 것을 언급으로만 적고, 무한대에서 0 으로 가는 해의 유일성을 증명한다. 같은 Remark 는 해에 x_n 의 상수배를 더한 것도 해라고 적으며 (4)가 이것에 해당한다. f 가 적분가능하고 콤팩트한 받침을 가질 때의 (5)의 꼴은 독자에게 맡긴다. 이 항목은 유계인 해의 유일성을 홀수 반사와 리우빌의 정리로 증명한다. 핵의 적분이 1 이라는 것을 출처는 극좌표와 베타함수로 셈하고, 이 항목은 극좌표와 구면 위의 평균의 그래프 공식으로 셈한다."
  - ref: lebl-guide-complex-analysis
    loc: "7.2.1소절 The Dirichlet problem in a disc and the Poisson kernel, Exercise 7.2.5, Exercise 7.2.6 (p.176); 7.3.2소절 Schwarz reflection principle, Exercise 7.3.6, Exercise 7.3.9 (p.187)"
    checked: original
    note: "상반평면의 경우를 연습문제로 둔다. 7.2.6 은 유계이고 연속인 경계값의 푸아송 적분이 조화이고 경계까지 연속이라는 것, 7.3.6 은 유계인 해가 하나뿐이라는 것이고 n = 2 일 때의 (3)이다. 7.2.5 는 유계를 빼면 해가 하나가 아니라는 것이며, 7.3.9 는 경계에서 0 이고 안에서 양수인 조화함수가 높이의 상수배라는 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 2$이다. $x \in \mathbb{R}^n$을 $x = (x', x_n)$으로 쓰고 $x' \in \mathbb{R}^{n-1}$은 앞의 $n - 1$개의 좌표이다. $H = \{x \in \mathbb{R}^n : x_n > 0\}$이고 $\overline{H} = \{x : x_n \ge 0\}$은 그 [[interior-and-closure|폐포]]이다.
$$
x^\vee = (x', -x_n)
$$
은 경계 초평면에 대해 반사한 점이다. 기본해 $\mathfrak{v}$와 $\kappa_n$은 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]], 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]], 적분은 [[integral-on-an-open-set|열린집합 위의 적분]], $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다.

**반공간의 그린 함수와 푸아송 핵.** $y \in H$, $x \in \overline{H}$, $x \ne y$에 대하여
$$
\mathfrak{G}_H(x, y) = \mathfrak{v}(x - y) - \mathfrak{v}(x - y^\vee)
$$
로 정하고 $H$의 **그린 함수**라 한다. $x \in H$, $z \in \mathbb{R}^{n-1}$에 대하여
$$
\mathfrak{q}_H(x, z) = \frac{2x_n}{n\kappa_n\lVert x - (z, 0) \rVert^n}
$$
로 정하고 $H$의 **푸아송 핵**이라 한다.

다음이 성립한다.

1. (그린 함수의 성질) $y \in H$라 하자. $x$의 함수 $\mathfrak{G}_H(x, y)$는 $H - \{y\}$에서 조화이고, $\mathfrak{v}(x - y)$와의 차는 $\overline{H}$를 포함하는 열린집합에서 조화이며, $x_n = 0$이면 $\mathfrak{G}_H(x, y) = 0$이다. $x \in H$, $x \ne y$이면
   $$
   \begin{gathered}
   \mathfrak{G}_H(x, y) = \mathfrak{G}_H(y, x), \\
   \mathfrak{G}_H(x, y) < 0, \\
   |\mathfrak{G}_H(x, y)| \le \frac{2\min(x_n, y_n)}{n\kappa_n\lVert x - y \rVert^{n-1}}
   \end{gathered}
   $$
   이다. 따라서 $n = 2$일 때도 $\lVert x \rVert \to \infty$이면 $\mathfrak{G}_H(x, y) \to 0$이다.
2. (푸아송 핵의 성질) $\mathfrak{q}_H(x, z) > 0$이고, $z$를 고정하면 $x$의 함수로서 $H$에서 조화이며, 모든 $x \in H$에서
   $$
   \int_{\mathbb{R}^{n-1}}\mathfrak{q}_H(x, z)\,dz = 1
   $$
   이다. $\mathfrak{q}_H(x, z)$는 $y$의 함수 $\mathfrak{G}_H(x, y)$의 점 $(z, 0)$에서의 $-y_n$ 방향, 곧 바깥 법선 방향의 미분계수이다.
3. (**유계인 경계값**) $g : \mathbb{R}^{n-1} \to \mathbb{R}$가 연속이고 유계라 하자. $\overline{H}$에서 연속이고 유계이며, $H$에서 조화이고, 모든 $z \in \mathbb{R}^{n-1}$에서 $u(z, 0) = g(z)$인 함수 $u$가 정확히 하나 있다. $x \in H$에서
   $$
   u(x) = \int_{\mathbb{R}^{n-1}}\mathfrak{q}_H(x, z)g(z)\,dz
   $$
   이다.
4. (유계가 아닌 해) (3)에서 "유계"를 빼면 해는 하나가 아니다. 더 자세히, $\overline{H}$에서 연속이고 $H$에서 조화이며 경계값이 $g$인 함수 가운데, 어떤 실수 $C$가 있어 모든 $x \in \overline{H}$에서 크기가 $C(1 + \lVert x \rVert)$ 이하인 것은 정확히 실수 $c$에 대한 $u(x) + cx_n$이다.
5. (**푸아송 방정식**) $f : H \to \mathbb{R}$가 유계이고 [[hoelder-continuous-data-for-the-poisson-equation|국소적으로 횔더 연속]]이며, $\lVert y \rVert > \rho$인 모든 $y \in H$에서 $f(y) = 0$인 $\rho > 0$이 있다고 하자. $x \in \overline{H}$에서
   $$
   U(x) = \int_H \mathfrak{G}_H(x, y)f(y)\,dy
   $$
   로 두면($y = x$는 뺀다), $U$는 $\overline{H}$에서 연속이고 유계이며 $\lVert x \rVert \to \infty$일 때 $0$으로 가고, $H$에서 두 번 연속미분가능하며
   $$
   \begin{aligned}
   \operatorname{lap}U(x) &= f(x) & &(x \in H), \\
   U(x) &= 0 & &(x_n = 0)
   \end{aligned}
   $$
   이다. $\overline{H}$에서 연속이고 유계이며 이 두 식을 만족하는 함수는 $U$뿐이다.

$n = 2$이면 $\mathfrak{G}_H$는 [[green-function-of-the-half-plane|반평면의 그린 함수]]의 $\mathfrak{G}_+$이고, $\mathfrak{q}_H(x, z)$는 [[poisson-kernel-of-the-half-plane|반평면의 푸아송 핵]]의 $\mathfrak{q}_{x_2}(x_1 - z)$이다.
:::

:::english
Let $n \ge 2$. Write $x \in \mathbb{R}^n$ as $x = (x', x_n)$, where $x' \in \mathbb{R}^{n-1}$ consists of the first $n - 1$ coordinates. Put $H = \{x \in \mathbb{R}^n : x_n > 0\}$; its closure is $\overline{H} = \{x : x_n \ge 0\}$. The point $x^\vee = (x', -x_n)$ is the reflection in the boundary hyperplane. The fundamental solution $\mathfrak{v}$ and $\kappa_n$ are those of the entry on the fundamental solution of the Laplacian; harmonic functions, integrals and $\operatorname{lap}$ are those of the corresponding entries.

**Green's function and Poisson kernel of the half-space.** For $y \in H$, $x \in \overline{H}$, $x \ne y$ define $\mathfrak{G}_H(x, y) = \mathfrak{v}(x - y) - \mathfrak{v}(x - y^\vee)$ and call it the **Green's function** of $H$. For $x \in H$, $z \in \mathbb{R}^{n-1}$ define $\mathfrak{q}_H(x, z) = \frac{2x_n}{n\kappa_n\lVert x - (z, 0) \rVert^n}$ and call it the **Poisson kernel** of $H$.

The following hold.

1. (Properties of the Green's function) Let $y \in H$. As a function of $x$, $\mathfrak{G}_H(x, y)$ is harmonic in $H - \{y\}$, its difference from $\mathfrak{v}(x - y)$ is harmonic in an open set containing $\overline{H}$, and $\mathfrak{G}_H(x, y) = 0$ if $x_n = 0$. If $x \in H$ and $x \ne y$, then $\mathfrak{G}_H(x, y) = \mathfrak{G}_H(y, x)$ and $0 < -\mathfrak{G}_H(x, y) \le \frac{2\min(x_n, y_n)}{n\kappa_n\lVert x - y \rVert^{n-1}}$. Hence $\mathfrak{G}_H(x, y) \to 0$ as $\lVert x \rVert \to \infty$, also for $n = 2$.
2. (Properties of the Poisson kernel) $\mathfrak{q}_H(x, z) > 0$; for fixed $z$ it is harmonic in $H$ as a function of $x$; and $\int_{\mathbb{R}^{n-1}}\mathfrak{q}_H(x, z)\,dz = 1$ for every $x \in H$. The number $\mathfrak{q}_H(x, z)$ is the derivative of the function $\mathfrak{G}_H(x, y)$ of $y$ at the point $(z, 0)$ in the direction of $-y_n$, that is, of the outward normal.
3. (**Bounded boundary values**) Let $g : \mathbb{R}^{n-1} \to \mathbb{R}$ be continuous and bounded. There is exactly one function $u$ that is continuous and bounded on $\overline{H}$, harmonic in $H$, and satisfies $u(z, 0) = g(z)$ for every $z \in \mathbb{R}^{n-1}$. For $x \in H$, $u(x) = \int_{\mathbb{R}^{n-1}}\mathfrak{q}_H(x, z)g(z)\,dz$.
4. (Unbounded solutions) If "bounded" is dropped in (3), the solution is not unique. More precisely, the functions that are continuous on $\overline{H}$, harmonic in $H$, have boundary values $g$, and have size at most $C(1 + \lVert x \rVert)$ on $\overline{H}$ for some real $C$ are exactly the functions $u(x) + cx_n$ with $c$ real.
5. (**Poisson equation**) Let $f : H \to \mathbb{R}$ be bounded and locally Hölder continuous, and suppose there is a $\rho > 0$ with $f(y) = 0$ for all $y \in H$ with $\lVert y \rVert > \rho$. For $x \in \overline{H}$ put $U(x) = \int_H \mathfrak{G}_H(x, y)f(y)\,dy$, omitting $y = x$. Then $U$ is continuous and bounded on $\overline{H}$, tends to $0$ as $\lVert x \rVert \to \infty$, is twice continuously differentiable in $H$, and satisfies $\operatorname{lap}U = f$ in $H$ and $U(x) = 0$ for $x_n = 0$. It is the only function that is continuous and bounded on $\overline{H}$ and satisfies these two equations.

For $n = 2$, $\mathfrak{G}_H$ is the function $\mathfrak{G}_+$ of the entry on the Green's function of the half-plane, and $\mathfrak{q}_H(x, z)$ is $\mathfrak{q}_{x_2}(x_1 - z)$ of the entry on the Poisson kernel of the half-plane.
:::

## 직관

접지한 넓은 금속판 위에 전하를 놓으면, 판 아래의 거울에 비친 자리에 반대 부호의 전하가 있는 것처럼 퍼텐셜이 만들어집니다. 판 위의 점은 두 전하에서 같은 거리에 있으므로 두 퍼텐셜이 꼭 지워집니다. 거울 속의 전하는 판 아래에 있으니 판 위의 방정식에는 나타나지 않습니다.

공에서는 반사점까지의 거리를 고쳐야 했지만 평면에서는 그럴 필요가 없습니다. 대신 영역이 유계가 아니라서 새 물음이 생깁니다. 무한히 먼 곳에서 무슨 일이 일어나는지 정하지 않으면 해가 하나로 정해지지 않습니다. 함수 $x_n$은 조화이고 판 위에서 $0$이므로 어떤 해에 더해도 해입니다. (3)은 유계라는 조건이 이것을 막기에 충분하다는 것이고, (4)는 일차로 커지는 것까지 허락하면 틈이 정확히 $cx_n$뿐이라는 것입니다.

## 증명

:::idea
푸아송 적분은 $z = x' + x_n\zeta$로 바꾸면 무게 $P(\zeta)$가 $x$에 따르지 않는 평균이 됩니다. $x_n$이 작으면 $g$를 $x'$ 가까이에서만 읽으므로 경계값으로 수렴합니다. 유일성은 두 해의 차를 아래쪽으로 홀수로 넓혀 $\mathbb{R}^n$ 전체의 조화함수를 만드는 것입니다.
:::

:::hint
홀수로 넓힌 함수가 경계 초평면의 점에서도 조화라는 것은 어떻게 알까요? 두 번 미분하지 말고 그 점을 중심으로 하는 구면 위의 평균을 보십시오.
:::

:::proof
**(1).** $y^\vee \notin \overline{H}$이므로 $\mathfrak{v}(x - y^\vee)$는 $\overline{H}$를 포함하는 $\mathbb{R}^n - \{y^\vee\}$에서 조화이다. $x_n = 0$이면 $\lVert x - y \rVert = \lVert x - y^\vee \rVert$이므로 그린 함수는 $0$이다. $\lVert x - y^\vee \rVert = \lVert x^\vee - y \rVert$이므로 대칭이다. $x, y \in H$이면
$$
\lVert x - y^\vee \rVert^2 - \lVert x - y \rVert^2 = 4x_ny_n > 0
$$
이고 $\mathfrak{v}$는 노름이 커지면 커지므로 그린 함수는 음수이다. $\mathfrak{v}(\xi) = \varphi(\lVert \xi \rVert)$로 쓰면 기본해의 (1)에 의해 $\varphi'(r) = 1/(n\kappa_nr^{n-1})$이고 이것은 단조감소한다. 삼각부등식에 의해 $\lVert x - y^\vee \rVert - \lVert x - y \rVert \le \lVert y - y^\vee \rVert = 2y_n$이므로 평균값 정리에 의해 $-\mathfrak{G}_H(x, y) \le 2y_n\varphi'(\lVert x - y \rVert)$이다. 대칭이므로 $y_n$을 $x_n$으로 바꾸어도 된다.

**(2).** 기본해의 (1)에 의해 $\mathfrak{q}_H(x, z) = 2(\partial_n\mathfrak{v})(x - (z, 0))$이고, 매끄러운 조화함수의 편도함수는 조화이다. $\mathfrak{G}_H(x, y) = \mathfrak{v}(y - x) - \mathfrak{v}(y - x^\vee)$를 $y_n$으로 편미분하여 $y = (z, 0)$을 넣으면
$$
\frac{-x_n}{n\kappa_n\lVert y - x \rVert^n} - \frac{x_n}{n\kappa_n\lVert y - x^\vee \rVert^n}
$$
이고 두 분모가 같으므로 $-\mathfrak{q}_H(x, z)$이다.

적분을 계산하자. $\zeta \in \mathbb{R}^{n-1}$에 대하여 $P(\zeta) = \frac{2}{n\kappa_n}(1 + \lVert \zeta \rVert^2)^{-n/2}$로 두면 $x_n^{n-1}\mathfrak{q}_H(x, x' + x_n\zeta) = P(\zeta)$이다. 아핀 변수변환([[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (5)) $z = x' + x_n\zeta$에 의해, 연속이고 유계인 $g$에 대하여
$$
\begin{aligned}
&\int_{\mathbb{R}^{n-1}}\mathfrak{q}_H(x, z)g(z)\,dz \\
&\quad = \int_{\mathbb{R}^{n-1}}P(\zeta)g(x' + x_n\zeta)\,d\zeta \quad (\mathrm{A})
\end{aligned}
$$
이다. $P$의 적분이 $1$임을 보이면 된다. [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (3)을 $\mathbb{R}^{n-1}$에 쓰고 $r = s/\sqrt{1 - s^2}$으로 바꾸면 $1 + r^2 = (1 - s^2)^{-1}$, $dr = (1 - s^2)^{-3/2}ds$이므로
$$
\begin{aligned}
&\int_{\mathbb{R}^{n-1}} P(\zeta)\,d\zeta \\
&\ = \frac{2(n-1)\kappa_{n-1}}{n\kappa_n}\int_0^\infty\frac{r^{n-2}\,dr}{(1 + r^2)^{n/2}} \\
&\ = \frac{2(n-1)\kappa_{n-1}}{n\kappa_n}\int_0^1\frac{s^{n-2}\,ds}{\sqrt{1 - s^2}}
\end{aligned}
$$
이다. 다시 극좌표의 (3)에 의해 마지막 적분에 $(n - 1)\kappa_{n-1}$을 곱한 것은 $\mathbb{R}^{n-1}$의 단위 공에서 $(1 - \lVert z \rVert^2)^{-1/2}$을 적분한 것이고, [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (6)에 의해 그 값은 $\frac{1}{2}n\kappa_n$이다. 따라서 $P$의 적분은 $1$이다.

**(3)의 존재.** $|g| \le G$라 하고 $u$를 $H$에서 진술의 적분으로, 경계에서 $g$로 정한다. (2)에 의해 $|u| \le G$이다.

$H$에서 조화임을 보이자. $p \in H$라 하고 $x$가 $B(p, p_n/2)$를 움직인다고 하자. $\mathfrak{v}$의 $m$계 편도함수($m \ge 1$)는 $2 - n - m$차의 동차함수이고 단위구면에서 유계이므로, $\xi = x - (z, 0)$에서의 크기가 상수와 $\lVert \xi \rVert^{2-n-m}$의 곱 이하이다. $\lVert \xi \rVert \ge p_n/2$이고, $p$에 따르는 상수 $c > 0$이 있어 모든 $z$에서 $\lVert \xi \rVert \ge c(1 + \lVert z \rVert)$이다. $\mathfrak{q}_H(x, z) \le 3p_n/(n\kappa_n\lVert \xi \rVert^n)$이고 $x$에 대한 $1$계 이상의 편도함수는 $m \ge 2$인 경우이므로, $\mathfrak{q}_H$와 그 모든 편도함수는 각각 상수와 $(1 + \lVert z \rVert)^{-n}$의 곱으로 눌린다. 이 함수는 극좌표의 (3)에 의해 $\mathbb{R}^{n-1}$에서 적분이 유한하다. 따라서 [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (3)에 의해 $u$는 $H$에서 매끄럽고 $\operatorname{lap}u = 0$이다.

경계의 점 $(z_0, 0)$에서의 연속을 보이자. $\varepsilon > 0$에 대하여 $\lVert \zeta \rVert > A$에서의 $P$의 적분이 $\varepsilon$ 이하인 $A > 0$을 잡는다. $g$는 $z_0$에서 연속이므로 $x$가 $(z_0, 0)$에 충분히 가까우면 $\lVert \zeta \rVert \le A$인 모든 $\zeta$에서 $|g(x' + x_n\zeta) - g(z_0)| \le \varepsilon$이다. $x_n > 0$이면 (A)에 의해 $|u(x) - g(z_0)| \le \varepsilon + 2G\varepsilon$이고, $x_n = 0$이면 $|g(x') - g(z_0)| \le \varepsilon$이다.

**홀수 반사.** $D : \overline{H} \to \mathbb{R}$가 연속이고 $H$에서 조화이며 $x_n = 0$에서 $0$이라 하자. $x_n < 0$이면 $\tilde{D}(x) = -D(x^\vee)$, $x_n \ge 0$이면 $\tilde{D}(x) = D(x)$로 둔다. $\tilde{D}$는 $\mathbb{R}^n$에서 연속이고 $x_n \ne 0$인 점의 둘레에서 조화이므로 거기서는 작은 반지름에서 평균값 성질을 가진다([[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (3)). $p_n = 0$이면 $\tilde{D}(p + r\omega^\vee) = -\tilde{D}(p + r\omega)$이므로 구면 위의 평균의 (3)에 의해 $M_{\tilde{D},p}(r) = 0 = \tilde{D}(p)$이다. [[poisson-kernel-of-a-ball|공의 푸아송 핵]]의 (4)에 의해 $\tilde{D}$는 $\mathbb{R}^n$에서 조화이다.

**(3)의 유일성.** 두 해의 차 $D$는 유계이므로 $\tilde{D}$는 $\mathbb{R}^n$에서 유계인 조화함수이고, [[interior-estimates-for-harmonic-functions|조화함수의 안쪽 어림]]의 (5)에 의해 상수이다. $\tilde{D}(0) = 0$이므로 $D = 0$이다.

**(4).** $u(x) + cx_n$은 그런 함수이다. 거꾸로 $v$가 그런 함수이면 $D = v - u$의 홀수 반사 $\tilde{D}$는 어떤 $C$에서 $|\tilde{D}(x)| \le C(1 + \lVert x \rVert)$인 $\mathbb{R}^n$ 위의 조화함수이다. 안쪽 어림의 (4)를 $B(x, r)$에 쓰면 이계 편도함수의 크기는 $x$와 $r$에 따르지 않는 상수와 $C(1 + \lVert x \rVert + r)/r^2$의 곱 이하이고, $r \to \infty$로 보내면 $0$이다. 따라서 $\tilde{D}$는 상수와 일차식의 합이고, $x_n = 0$에서 $0$이므로 $cx_n$이다.

**(5).** $\Omega = H \cap B(0, \rho + 1)$이라 하고 $f$를 $\Omega$로 제한한 것의 [[newtonian-potential-of-bounded-data|유계인 자료의 뉴턴 퍼텐셜]]을 $N$이라 하자. $\mathfrak{v}(x - y^\vee) = \mathfrak{v}(x^\vee - y)$이므로
$$
U(x) = N(x) - N(x^\vee)
$$
이다. $N$은 $\mathbb{R}^n$에서 연속이므로 $U$는 $\overline{H}$에서 연속이고 $x_n = 0$에서 $0$이다. $N$은 [[hoelder-continuous-data-for-the-poisson-equation|횔더 연속인 자료와 푸아송 방정식]]의 (4)에 의해 $\Omega$에서 두 번 연속미분가능하고 $\operatorname{lap}N = f$이며, 유계인 자료의 퍼텐셜의 (3)에 의해 $\{x : \lVert x \rVert > \rho\}$와 $\{x : x_n < 0\}$에서 조화이다. $x \in H$이면 $x^\vee$의 마지막 좌표는 음수이므로 $x$의 함수 $N(x^\vee)$는 $H$에서 조화이다(ℝⁿ 의 조화함수의 (3)). 따라서 $H$에서 $\operatorname{lap}U = f$이다.

$|f| \le M$이라 하자. $\lVert x \rVert \ge 2\rho$이고 $\lVert y \rVert \le \rho$이면 $\lVert x - y \rVert \ge \lVert x \rVert/2$이므로 (1)에 의해
$$
|U(x)| \le M\kappa_n\rho^n\cdot\frac{2\rho\,2^{n-1}}{n\kappa_n\lVert x \rVert^{n-1}}
$$
이고 이것은 $\lVert x \rVert \to \infty$일 때 $0$으로 간다. $\lVert x \rVert \le 2\rho$인 곳에서는 $U$가 연속이므로 유계이다. 유일성은 두 해의 차가 유계이고 경계에서 $0$인 조화함수이므로 (3)에서 나온다.
:::

## 예시와 반례

:::example[접지한 판 위의 점전하]
$n = 3$이고 높이 $1$인 점 $y = (0, 0, 1)$에 극이 있다고 합시다. $x = (0, 0, t)$, $t > 0$, $t \ne 1$이면
$$
\begin{aligned}
\mathfrak{G}_H(x, y) &= -\frac{1}{4\pi}\Bigl(\frac{1}{|t - 1|} - \frac{1}{t + 1}\Bigr)
\end{aligned}
$$
입니다. $t = 3$이면 $-\frac{1}{4\pi}(\frac{1}{2} - \frac{1}{4}) = -\frac{1}{16\pi}$입니다. 판이 없을 때의 값 $-\frac{1}{8\pi}$의 절반입니다. $t$가 크면 괄호는 $\frac{2}{t^2 - 1}$이므로, 판이 없을 때 $\frac{1}{t}$로 줄던 것이 $\frac{1}{t^2}$의 빠르기로 줄어듭니다.

판에 모이는 전하의 밀도는 (2)의 법선도함수입니다. $x$와 $y$의 자리를 바꾸어 읽으면 판의 점 $(z, 0)$에서 $\mathfrak{q}_H(y, z) = \frac{1}{2\pi(\lVert z \rVert^2 + 1)^{3/2}}$이고, (2)에 의해 모두 더하면 $1$입니다. 판에 모인 전하 전체의 크기는 처음에 놓은 전하의 크기와 같습니다.
:::

:::example[적분하지 않고 푸아송 적분을 구하기]
경계값이 $g(z) = (1 + \lVert z \rVert^2)^{-n/2}$이라 합시다. 푸아송 적분을 바로 계산하기는 번거롭습니다. 그런데 $\mathfrak{q}_H((z, 1), 0) = \frac{2}{n\kappa_n}g(z)$입니다. 곧 $g$는 높이 $1$에서 읽은 푸아송 핵의 상수배입니다. 그러므로 핵을 높이 $1$만큼 올려
$$
u(x) = \frac{1 + x_n}{\bigl(\lVert x' \rVert^2 + (1 + x_n)^2\bigr)^{n/2}}
$$
로 두면 $u$는 (2)에 의해 $H$에서 조화이고, $\overline{H}$에서 연속이며 $1$ 이하이고, $x_n = 0$에서 $g$입니다. (3)의 유일성에 의해 이것이 푸아송 적분입니다.
:::

:::example[파동 모양의 경계값]
$k \in \mathbb{R}^{n-1}$이고 $g(z) = \cos\langle k, z \rangle$라 합시다. $u(x) = e^{-\lVert k \rVert x_n}\cos\langle k, x' \rangle$는 조화이고 유계이며 경계값이 $g$이므로 구하는 해입니다. 경계값이 빠르게 진동할수록 안으로 들어갈 때 빨리 사라집니다.

함수 $\cosh(\lVert k \rVert x_n)\cos\langle k, x' \rangle$도 조화이고 경계값이 같습니다. $k \ne 0$이면 이것은 유계가 아니고 $x_n$에 대해 지수로 커지므로 (3)의 해도 (4)의 해도 아닙니다.
:::

:::counterexample[무한대에서 0 을 요구하는 것과 유계를 요구하는 것]
경계값이 $g = 1$이면 유계인 해는 $u = 1$이고, 무한대에서 $0$으로 가는 해는 없습니다. 경계를 따라 멀리 가면 값이 늘 $1$이기 때문입니다. 그래서 (3)은 무한대에서 $0$이 아니라 유계를 요구합니다. 무한대에서 $0$으로 가는 해를 원하면 $g$도 무한대에서 $0$으로 가야 합니다.
:::

## 확인 질문

:::check[$n = 3$이고 $g$가 반지름 $1$인 원판에서 $1$, 그 밖에서 $0$과 $1$ 사이인 연속함수라 합시다. 원판의 중심 위 높이 $t$인 점에서 $u$는 적어도 얼마입니까?]
핵이 양수이므로 $u(0, 0, t)$는 원판에서의 핵의 적분 이상입니다. 극좌표로
$$
\begin{aligned}
&\int_0^1\frac{2t}{4\pi(r^2 + t^2)^{3/2}}\,2\pi r\,dr \\
&\quad = 1 - \frac{t}{\sqrt{1 + t^2}}
\end{aligned}
$$
이고, $t = 1$이면 약 $0.293$입니다.
:::

:::check[(5)에서 $f$가 $H$의 작은 공에서만 $0$이 아닐 때, 판에서 멀리 떨어진 높은 점에서 $U$는 판이 없을 때의 뉴턴 퍼텐셜보다 빨리 $0$으로 갑니까?]
$n \ge 3$이고 $f$의 적분이 $0$이 아니면 그렇습니다. 뉴턴 퍼텐셜은 $\lVert x \rVert^{2-n}$의 크기이지만, (1)의 어림에 의해 $|U(x)|$는 $\lVert x \rVert^{1-n}$의 상수배 이하입니다. 거울 속의 반대 전하가 큰 항을 지웁니다.
:::

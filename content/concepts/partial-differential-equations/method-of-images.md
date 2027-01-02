---
title: 영상법
title_en: The Method of Images
aliases: [영상 전하의 방법, 영상 전하법, 반사법, 쐐기의 그린 함수, method of images, method of image charges, reflection method]
kind: method
field: partial-differential-equations
msc: ["35J08", "31B10", "20F55"]
level: grad
summary: "평평한 벽으로 둘러싸인 영역의 그린 함수를, 벽에 대해 극을 거듭 반사한 점마다 부호를 번갈아 기본해를 놓아 만드는 방법이다. 직각 구석과 벌어진 각이 π/m 인 쐐기를 먼저 풀고, 유한 반사군의 방에서 일반으로 증명한다. 반사한 점이 영역 안에 떨어지면 쓸 수 없다는 것과, 벌어진 각이 2π/3 인 쐐기에는 유한 개의 점전하로 된 그린 함수가 없다는 것도 보인다."
requires: [fundamental-solution-of-the-laplacian, maximum-principle-on-a-compact-set, green-function-of-the-half-space, green-function-of-a-ball, green-function-of-a-bounded-domain, poisson-kernel-of-a-ball, newtonian-potential-of-bounded-data, hoelder-continuous-data-for-the-poisson-equation, interior-estimates-for-harmonic-functions, harmonic-function-in-rn, spherical-mean-in-rn, divergence-theorem-on-balls-in-rn, boundary-continuity-by-barriers, reflection-root-system, finite-reflection-group, simple-system-of-a-reflection-root-system, closed-chamber-is-a-fundamental-domain, chambers-and-simple-systems, dihedral-reflection-root-systems, plane-isometries-in-matrix-form, angles-between-simple-roots, determinant, complex-field, interior-and-closure, sum-over-a-finite-set]
sources:
  - ref: dionne-partial-differential-equations
    loc: "Dirichlet Problem on the Half Space 소절, 그린 함수를 반사점으로 만드는 것 laplace.tex:1995–2057, Dirichlet Problem in a Ball 소절, 공의 그린 함수 laplace.tex:2430–2624"
    checked: original
    note: "출처에서 가져온 것은 반사점에 기본해를 놓아 경계에서 지우는 생각과 반공간, 공의 두 경우이다. 직각 구석과 쐐기의 풀이, 유한 반사군의 방에서의 진술과 증명, 벌어진 각이 2π/3 인 쐐기에 관한 (4)는 이 항목에서 다시 세운 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 2$이다. 기본해 $\mathfrak{v}$는 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]], 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 것이다. $\mathbb{R}^n$ 안의 [[reflection-root-system|반사 근계]] $\Phi \ne \emptyset$의 [[simple-system-of-a-reflection-root-system|단순계]] $\Delta$를 잡고, $C$와 $\overline{C}$를 그 방과 닫힌 방([[closed-chamber-is-a-fundamental-domain|닫힌 방과 안정자]]), $W$를 반사들이 만드는 [[finite-reflection-group|유한 반사군]]이라 하자. $\det w$는 $w \in W$의 [[determinant|행렬식]]이고, 짝수 개의 반사의 곱이면 $1$, 홀수 개의 곱이면 $-1$이다. $\overline{C} - C$의 점을 **벽의 점**이라 한다.

**영상법**은 반사하면 벽에서 지워진다는 것을 써서 디리클레나 노이만 문제의 그린 함수를 적는 다음 절차이다.

- **쓸 수 있는 때.** 영역이 유한 반사군의 방일 때. 곧 반공간, 몇 개의 좌표가 양수인 구석, 벌어진 각이 $\pi/m$($m \ge 2$)인 쐐기와 그것에 직선 방향을 더한 것 따위이다. 이런 영역을 원점이 중심인 공으로 자른 것에도 쓴다.
- **첫째 단계.** 극 $y$를 벽마다 반사하고, 나온 점을 다시 반사하여 새 점이 나오지 않을 때까지 계속한다.
- **둘째 단계.** 나온 점 가운데 영역 안에 있는 것이 $y$뿐인지 본다. 다른 점이 안에 있으면 이 방법은 쓸 수 없다.
- **셋째 단계.** 반사를 짝수 번 한 점에는 $1$, 홀수 번 한 점에는 $-1$을 곱한 기본해를 놓고 더한다. 벽에서 법선도함수가 $0$이기를 바라면 모두 $1$을 곱한다.
- **넷째 단계.** 벽마다 점들이 둘씩 짝지어 지워지는지, 무한대에서 어떻게 되는지 확인한다.
- **안 되는 때.** 반사한 점이 영역 안에 떨어질 때((4)), 벽이 평면도 구면도 아닐 때, 방정식의 계수가 반사로 바뀔 때. 반사한 점이 무한히 많으면 급수가 수렴하는지를 따로 보아야 한다.

다음이 성립한다. (1)–(3), (6), (7)에서 $C$는 위의 방이고 $y \in C$이다.

1. (**방의 그린 함수**) $x \in \overline{C}$, $x \ne y$일 때
   $$
   \begin{aligned}
   &\mathfrak{G}_C(x, y) \\
   &\quad = \sum_{w \in W}\det(w)\,\mathfrak{v}(x - wy)
   \end{aligned}
   $$
   가 정해진다. $x$의 함수로서 $C - \{y\}$에서 조화이고, $\mathfrak{v}(x - y)$와의 차는 $\overline{C}$를 포함하는 열린집합에서 조화이며, 벽의 점에서 $0$이다. $x, y \in C$, $x \ne y$이면 $\mathfrak{G}_C(x, y) = \mathfrak{G}_C(y, x)$이다.
2. (무한대와 유일성) $\lVert x \rVert \to \infty$이면 $\mathfrak{G}_C(x, y) \to 0$이고, $x \in C$, $x \ne y$이면 $\mathfrak{G}_C(x, y) < 0$이다. $\overline{C} - \{y\}$에서 연속이고 벽의 점에서 $0$이며 $\mathfrak{v}(x - y)$와의 차가 $C$ 위의 조화함수로 넓혀지고 $y$의 어떤 둘레 밖에서 유계인 함수는 $\mathfrak{G}_C(x, y)$뿐이다. 또 $\overline{C}$에서 연속이고 유계이며 $C$에서 조화이고 벽의 점에서 $0$인 함수는 $0$뿐이다.
3. (**공으로 자르기**) $R > 0$, $\Omega = C \cap B(0, R)$이고 $y \in \Omega$이면, $\Omega$는 [[green-function-of-a-bounded-domain|유계 열린집합의 그린 함수]]의 가정을 만족하고 $x \in \overline{\Omega}$, $x \ne y$에서
   $$
   \begin{aligned}
   &\mathfrak{G}_\Omega(x, y) \\
   &\quad = \sum_{w \in W}\det(w)\,\mathfrak{G}_{B(0, R)}(x, wy)
   \end{aligned}
   $$
   이다.
4. (**쓸 수 없는 쐐기**) $n = 2$이고 $V$가 극각이 $0$과 $2\pi/3$ 사이인 점 전체, $y \in V$라 하자. $V$에 속하지 않는 유한 개의 점 $p_1, \dots, p_k$와 실수 $c_1, \dots, c_k$, $c$가 있어 함수
   $$
   \mathfrak{v}(x - y) + \sum_{j=1}^{k} c_j\mathfrak{v}(x - p_j) + c
   $$
   가 $\partial V - \{p_1, \dots, p_k\}$의 모든 점에서 $0$인 일은 없다.
5. (**벌어진 각이 π/m 인 쐐기**) $n = 2$이고 평면의 점을 [[complex-field|복소수]]로 쓰자. $m \ge 2$가 정수이고 $C = \{re^{i\theta} : r > 0,\ 0 < \theta < \pi/m\}$이면 $C$는 반사 근계의 방이고, $\zeta = e^{2\pi i/m}$일 때 반사한 점은 $\zeta^ky$(부호 $1$)와 $\zeta^k\overline{y}$(부호 $-1$), $0 \le k \le m - 1$이다. 또
   $$
   \mathfrak{G}_C(x, y) = \frac{1}{2\pi}\ln\left|\frac{x^m - y^m}{x^m - \overline{y}^m}\right|
   $$
   이다.
6. (노이만 조건) $x \in \overline{C}$, $x \ne y$에서 $\mathfrak{N}_C(x, y) = \sum_{w \in W}\mathfrak{v}(x - wy)$로 두자. $\mathfrak{v}(x - y)$와의 차는 $\overline{C}$를 포함하는 열린집합에서 조화이고, $\alpha \in \Delta$이며 $x \in \overline{C}$, $\langle x, \alpha \rangle = 0$이면 $x$에서 $\alpha$ 방향의 미분계수는 $0$이다.
7. (푸아송 방정식) $f : C \to \mathbb{R}$가 유계이고 [[hoelder-continuous-data-for-the-poisson-equation|국소적으로 횔더 연속]]이며 어떤 공 밖에서 $0$이라 하자. $f$의 뉴턴 퍼텐셜 $\operatorname{New} f$는 $f$가 $0$이 아닌 곳을 포함하는 $C \cap B(0, \rho)$에서 잡은 것이다([[newtonian-potential-of-bounded-data|유계인 자료의 뉴턴 퍼텐셜]]). 그러면
   $$
   \begin{aligned}
   &U(x) \\
   &\quad = \sum_{w \in W}\det(w)\operatorname{New} f(w^{-1}x)
   \end{aligned}
   $$
   는 $\overline{C}$에서 연속이고 유계이며, $C$에서 두 번 연속미분가능하고 $\operatorname{lap}U = f$이며, 벽의 점에서 $0$이다. 이런 함수는 $U$뿐이고 $U(x) = \int_C \mathfrak{G}_C(x, y)f(y)\,dy$이다.
:::

:::english
Let $n \ge 2$. The fundamental solution $\mathfrak{v}$ and harmonic functions are those of the corresponding entries. Choose a simple system $\Delta$ of a reflection root system $\Phi \ne \emptyset$ in $\mathbb{R}^n$; let $C$ and $\overline{C}$ be its chamber and closed chamber, and let $W$ be the finite reflection group generated by the reflections. For $w \in W$, $\det w$ is the determinant; it is $1$ for a product of an even number of reflections and $-1$ for a product of an odd number. The points of $\overline{C} - C$ are called **wall points**.

The **method of images** is the following procedure, which uses cancellation under reflection to write down the Green's function of a Dirichlet or Neumann problem.

- **When it applies.** The domain is a chamber of a finite reflection group: a half-space, a corner where some coordinates are positive, a wedge of opening $\pi/m$ with $m \ge 2$, possibly times further line directions, and so on. It also applies to such a domain cut by a ball centred at the origin.
- **First step.** Reflect the pole $y$ in each wall, reflect the resulting points again, and continue until no new points appear.
- **Second step.** Check that $y$ is the only one of these points in the domain. If another one lies inside, the method cannot be used.
- **Third step.** Put the fundamental solution at each point, multiplied by $1$ after an even number of reflections and by $-1$ after an odd number, and add. If the normal derivative is to vanish on the walls, multiply by $1$ everywhere.
- **Fourth step.** Check that the points cancel in pairs on every wall, and check the behaviour at infinity.
- **When it fails.** A reflected point falls inside the domain (see (4)); a wall is neither a plane nor a sphere; the coefficients of the equation change under the reflection. If there are infinitely many reflected points, convergence of the series has to be examined separately.

The following hold. In (1)–(3), (6) and (7), $C$ is the chamber above and $y \in C$.

1. (**Green's function of a chamber**) For $x \in \overline{C}$, $x \ne y$, the sum $\mathfrak{G}_C(x, y) = \sum_{w \in W}\det(w)\,\mathfrak{v}(x - wy)$ is defined. As a function of $x$ it is harmonic in $C - \{y\}$, its difference from $\mathfrak{v}(x - y)$ is harmonic in an open set containing $\overline{C}$, and it vanishes at wall points. If $x, y \in C$ and $x \ne y$, then $\mathfrak{G}_C(x, y) = \mathfrak{G}_C(y, x)$.
2. (Infinity and uniqueness) $\mathfrak{G}_C(x, y) \to 0$ as $\lVert x \rVert \to \infty$, and $\mathfrak{G}_C(x, y) < 0$ for $x \in C$, $x \ne y$. The function $\mathfrak{G}_C(x, y)$ is the only function that is continuous on $\overline{C} - \{y\}$, vanishes at wall points, differs from $\mathfrak{v}(x - y)$ by a function that extends to a harmonic function in $C$, and is bounded outside some neighbourhood of $y$. Moreover, the only function that is continuous and bounded on $\overline{C}$, harmonic in $C$ and zero at wall points is $0$.
3. (**Cutting by a ball**) If $R > 0$, $\Omega = C \cap B(0, R)$ and $y \in \Omega$, then $\Omega$ satisfies the assumptions of the entry on Green's functions of bounded open sets, and $\mathfrak{G}_\Omega(x, y) = \sum_{w \in W}\det(w)\,\mathfrak{G}_{B(0, R)}(x, wy)$ for $x \in \overline{\Omega}$, $x \ne y$.
4. (**A wedge where it fails**) Let $n = 2$, let $V$ be the set of points with polar angle strictly between $0$ and $2\pi/3$, and let $y \in V$. There are no finitely many points $p_1, \dots, p_k$ outside $V$ and real numbers $c_1, \dots, c_k$, $c$ such that $\mathfrak{v}(x - y) + \sum_{j=1}^{k} c_j\mathfrak{v}(x - p_j) + c$ vanishes at every point of $\partial V - \{p_1, \dots, p_k\}$.
5. (**The wedge of opening π/m**) Let $n = 2$ and write points of the plane as complex numbers. If $m \ge 2$ is an integer and $C = \{re^{i\theta} : r > 0,\ 0 < \theta < \pi/m\}$, then $C$ is a chamber of a reflection root system, and with $\zeta = e^{2\pi i/m}$ the reflected points are $\zeta^ky$ (sign $1$) and $\zeta^k\overline{y}$ (sign $-1$), $0 \le k \le m - 1$. Moreover $\mathfrak{G}_C(x, y) = \frac{1}{2\pi}\ln\left|\frac{x^m - y^m}{x^m - \overline{y}^m}\right|$.
6. (Neumann condition) For $x \in \overline{C}$, $x \ne y$ put $\mathfrak{N}_C(x, y) = \sum_{w \in W}\mathfrak{v}(x - wy)$. Its difference from $\mathfrak{v}(x - y)$ is harmonic in an open set containing $\overline{C}$, and if $\alpha \in \Delta$, $x \in \overline{C}$ and $\langle x, \alpha \rangle = 0$, then its derivative at $x$ in the direction $\alpha$ is $0$.
7. (Poisson equation) Let $f : C \to \mathbb{R}$ be bounded, locally Hölder continuous, and zero outside some ball. Its Newtonian potential $\operatorname{New} f$ is taken over a set $C \cap B(0, \rho)$ containing all points where $f$ is not zero. Then $U(x) = \sum_{w \in W}\det(w)\operatorname{New} f(w^{-1}x)$ is continuous and bounded on $\overline{C}$, twice continuously differentiable in $C$ with $\operatorname{lap}U = f$, and zero at wall points. It is the only such function, and $U(x) = \int_C \mathfrak{G}_C(x, y)f(y)\,dy$.
:::

## 직관

벽 하나는 [[green-function-of-the-half-space|반공간의 그린 함수와 푸아송 핵]]에서 보았습니다. 벽이 둘이면 어떻게 될까요? 평면의 직각 구석 $Q = \{x_1 > 0,\ x_2 > 0\}$에서 극이 $y = (a, b)$라 합시다.

아래쪽 벽 $x_2 = 0$을 지우려고 $(a, -b)$에 $-1$을 놓습니다. 그러면 왼쪽 벽 $x_1 = 0$이 남습니다. 왼쪽 벽을 지우려면 지금 있는 두 점을 모두 왼쪽으로 반사해야 합니다. $(a, b)$의 짝은 $(-a, b)$의 $-1$이고, $(a, -b)$의 짝은 $(-a, -b)$의 $1$입니다. 이제 다시 아래쪽 벽을 보면 $(-a, b)$와 $(-a, -b)$가 부호가 반대인 짝입니다. 더 놓을 점이 없고, 네 점 가운데 구석 안에 있는 것은 처음의 극뿐입니다. 그래서
$$
\begin{aligned}
&\mathfrak{v}(x - (a, b)) - \mathfrak{v}(x - (a, -b)) \\
&\quad - \mathfrak{v}(x - (-a, b)) + \mathfrak{v}(x - (-a, -b))
\end{aligned}
$$
가 구석의 그린 함수입니다.

벽이 각 $\pi/m$으로 만나도 같습니다. 두 벽에 번갈아 반사하면 점 $2m$개에서 닫히고, 쐐기를 $2m$번 펼치면 평면이 꼭 한 바퀴 채워지므로 쐐기마다 점이 하나씩 들어갑니다. 벌어진 각이 $2\pi/3$이면 쐐기를 세 번 펼쳐 한 바퀴가 됩니다. 그런데 반사를 세 번 하면 처음 쐐기가 뒤집힌 채로 돌아오고 부호는 $-1$입니다. 그래서 극각이 $\theta$인 극의 짝이 극각 $2\pi/3 - \theta$인 자리에서 영역 안에 떨어지고, 거기에는 전하를 놓을 수 없습니다.

일반으로는 벽에 대한 반사들이 만드는 군 $W$가 유한해야 하고, $C$를 $W$로 옮긴 것들이 공간을 겹치지 않고 채워야 합니다. 이 조건을 갖춘 영역이 유한 반사군의 방입니다.

:::figure{name="method-of-images" alt="벌어진 각이 60도인 쐐기와 그 안의 극 y가 있다. 극을 두 벽에 거듭 반사한 점 여섯 개가 원 위에 부호 +와 −를 번갈아 달고 놓여 있고, 쐐기 안에는 극만 있다. 그린 함수의 등위선이 극을 감싸며 벽에 닿지 않는다."}
벌어진 각이 $180^\circ$를 자연수로 나눈 값이면 반사한 점 가운데 극 $y$만 쐐기 안에 있고, 파란 곡선은 그때의 그린 함수 $\mathfrak{G}_C(x, y)$의 등위선입니다. 다른 각으로 바꾸면 주황 고리를 두른 점이 쐐기 안에 떨어지거나 부호가 반대인 점이 극에 겹칩니다. 극은 $\lVert y \rVert = 1$인 점이고, 쐐기 밖의 회색 곡선은 같은 식이 밖에서 갖는 등위선입니다.
:::

## 왜 올바른가

다음을 되풀이해 씁니다. $w \in W$는 직교사상이므로 $\lVert wx \rVert = \lVert x \rVert$이고, $\mathfrak{v}$는 노름만의 함수이므로 $\mathfrak{v}(wx) = \mathfrak{v}(x)$입니다. $s \in W$가 반사이면 $\det(sw) = -\det(w)$이고, $w$가 $W$를 한 번씩 움직이면 $sw$도 그렇습니다.

**(1) 방의 그린 함수.** $x \in \overline{C}$이고 $x = wy$라 합시다. $y$와 $wy$가 모두 $\overline{C}$에 있으므로 닫힌 방과 안정자의 (1)에 의해 $wy = y$이고, 그 (3)에 의해 $w = 1$입니다. 곧 $w \ne 1$이면 $wy \notin \overline{C}$입니다. 그래서 합의 항은 $x \ne y$이면 모두 정해지고, $w \ne 1$인 항은 $\overline{C}$를 포함하는 열린집합에서 조화입니다.

벽의 점 $x$에서는 $\langle x, \alpha \rangle = 0$인 $\alpha \in \Delta$가 있고 $s = s_\alpha$는 $x$를 고정합니다. $\mathfrak{v}(x - wy) = \mathfrak{v}(sx - swy) = \mathfrak{v}(x - swy)$이므로
$$
\begin{aligned}
\mathfrak{G}_C(x, y) &= \sum_{w \in W}\det(w)\,\mathfrak{v}(x - swy) \\
&= -\sum_{w \in W}\det(sw)\,\mathfrak{v}(x - swy) \\
&= -\mathfrak{G}_C(x, y)
\end{aligned}
$$
이고 값은 $0$입니다. 대칭은 $\mathfrak{v}(x - wy) = \mathfrak{v}(w^{-1}x - y)$와 $\det w = \det w^{-1}$에서 나옵니다.

**(2) 무한대와 부호.** $s$를 반사라 하면 $w$를 $sw$로 바꾸어 $\sum_w\det w = -\sum_w\det w$, 곧 $\sum_w\det w = 0$입니다. 따라서
$$
\begin{aligned}
&\mathfrak{G}_C(x, y) \\
&\ = \sum_{w \in W}\det(w)\bigl(\mathfrak{v}(x - wy) - \mathfrak{v}(x)\bigr)
\end{aligned}
$$
입니다. $\mathfrak{v}(x) = \varphi(\lVert x \rVert)$로 쓰면 $\varphi'(r) = 1/(n\kappa_nr^{n-1})$이므로, $\lVert x \rVert \ge 2\lVert y \rVert$일 때 평균값 정리에 의해 항마다 크기가
$$
\frac{2^{n-1}\lVert y \rVert}{n\kappa_n\lVert x \rVert^{n-1}} \qquad (\mathrm{B})
$$
이하이고, $n \ge 2$이므로 $0$으로 갑니다.

부호를 봅시다. $\varepsilon > 0$이라 합시다. $x \to y$이면 $\mathfrak{G}_C(x, y) \to -\infty$이므로 $y$에 가까운 곳에서는 음수이고, 벽에서는 $0$이며, 먼 곳에서는 크기가 $\varepsilon$ 이하입니다. $\overline{C}$를 큰 닫힌 공으로 자르고 $y$가 중심인 작은 열린 공을 뺀 콤팩트 집합에서 조화함수의 최댓값은 경계에서 잡히므로([[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]) 값은 $\varepsilon$ 이하입니다. $\varepsilon$이 임의이므로 $\mathfrak{G}_C(x, y) \le 0$입니다. 어떤 $x_0 \in C$에서 $0$이라 합시다. $C$는 볼록하므로 $x_0$에서 $y$로 가는 선분이 $C$ 안에 있습니다. 이 선분에서 $y$를 뺀 것의 점 가운데 값이 $0$인 것 전체는 닫혀 있고, 값이 $0$인 점은 최댓점이므로 평균값 성질([[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (3))에 의해 그 둘레에서도 값이 $0$이라 열려 있습니다. 그러면 선분 전체에서 $0$이 되어 $y$ 가까이에서 음수라는 것에 어긋납니다.

**(2) 유일성.** 셋째 문장부터 보입시다. $D$가 $\overline{C}$에서 연속이고 유계이며 $C$에서 조화이고 벽의 점에서 $0$이라 합시다. $x \in \overline{C}$, $w \in W$에 대하여
$$
\tilde{D}(wx) = \det(w)D(x)
$$
로 정합니다. 닫힌 방과 안정자의 (2)에 의해 $\mathbb{R}^n$의 모든 점이 $wx$의 꼴입니다. $wx = w'x'$이면 그 (1)에 의해 $x = x'$이고, $w^{-1}w'$은 $x$를 고정합니다. $x \in C$이면 $w = w'$이고, $x$가 벽의 점이면 $D(x) = 0$이므로 값은 하나로 정해집니다. $\tilde{D}$는 유한 개의 닫힌집합 $w(\overline{C})$ 위에서 저마다 연속이므로 $\mathbb{R}^n$에서 연속이고, 모든 $v \in W$에서 $\tilde{D}(vx) = \det(v)\tilde{D}(x)$입니다.

$p \in \mathbb{R}^n$이라 합시다. $p$와 직교하는 근이 없으면 [[chambers-and-simple-systems|방과 단순계]]의 (1)과 (3)에 의해 $p$는 어떤 $w(C)$에 속하고, $\tilde{D}$는 그 둘레에서 조화이므로 작은 반지름에서 평균값 성질을 가집니다. $p$와 직교하는 근 $\alpha$가 있으면 $s_\alpha p = p$이고 $\tilde{D}(p + r s_\alpha\omega) = -\tilde{D}(p + r\omega)$이므로, [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (3)에 의해 구면 위의 평균이 $0$이고 $\tilde{D}(p) = 0$입니다. 따라서 [[poisson-kernel-of-a-ball|공의 푸아송 핵]]의 (4)에 의해 $\tilde{D}$는 $\mathbb{R}^n$에서 조화이고, 유계이므로 [[interior-estimates-for-harmonic-functions|조화함수의 안쪽 어림]]의 (5)에 의해 상수입니다. $\tilde{D}(0) = 0$이므로 $D = 0$입니다.

둘째 문장의 함수와 $\mathfrak{G}_C(x, y)$의 차는 $C$ 위의 조화함수로 넓혀집니다. 그것은 $y$의 둘레에서는 연속이라 유계이고 그 밖에서는 두 유계 함수의 차이므로, 방금 보인 것에 의해 $0$입니다.

**(3) 공으로 자르기.** $\Omega$의 경계의 점 $p$는 $C$의 벽의 점이거나 $\lVert p \rVert = R$입니다. $\langle p, \alpha \rangle = 0$, $\alpha \in \Delta$이면 중심이 $p - \alpha$이고 반지름이 $\lVert \alpha \rVert$인 공의 점 $x$에서는 $\langle x, \alpha \rangle < 0$이므로 이 공은 $\Omega$와 만나지 않습니다. $\lVert p \rVert = R$이면 중심이 $2p$이고 반지름이 $R$인 공의 점은 노름이 $R$보다 큽니다. 그래서 [[boundary-continuity-by-barriers|바깥 공 조건]]이 성립합니다.

오른쪽의 합을 $S(x)$라 합시다. [[green-function-of-a-ball|공의 그린 함수]]의 (1)의 식은 $\lVert x \rVert$, $\lVert y \rVert$, $\langle x, y \rangle$만으로 적히므로 모든 $v \in W$에서 $\mathfrak{G}_{B(0, R)}(vx, vy) = \mathfrak{G}_{B(0, R)}(x, y)$입니다. 따라서 (1)의 셈이 그대로 통하여 $S$는 벽의 점에서 $0$입니다. $\lVert x \rVert = R$이면 항마다 $0$입니다. $w \ne 1$이면 $wy \notin \overline{C}$이므로 $S(x) - \mathfrak{v}(x - y)$는 $\overline{\Omega}$에서 연속이고 $\Omega$에서 조화인 함수로 넓혀집니다. 유계 열린집합의 그린 함수의 (1)에 의해 $S = \mathfrak{G}_\Omega(x, y)$입니다.

**(4) 쓸 수 없는 쐐기.** 그런 점과 수가 있다고 합시다. $p_0 = y$, $c_0 = 1$로 쓰고, 같은 점은 계수를 더해 하나로 모읍니다. $p_j \notin V$이므로 $y$의 계수는 그대로 $1$입니다. 평면의 점 $q$에 놓인 계수를 $c(q)$라 하고, 아무것도 놓이지 않은 점에서는 $0$으로 둡니다.

쐐기의 변 하나를 포함하는 직선 $\ell$을 잡고, 평면을 돌려 $\ell$이 실수축이고 변이 양의 실수 전체가 되게 합시다. 변 위의 점 $t$에서 함수가 $0$이므로 $t$로 미분한 것도 $0$입니다. $p = a + bi$이면
$$
\begin{aligned}
\frac{d}{dt}\ln|t - p| &= \frac{t - a}{(t - a)^2 + b^2} \\
&= \frac{1}{2}\Bigl(\frac{1}{t - p} + \frac{1}{t - \overline{p}}\Bigr)
\end{aligned}
$$
이므로, 유한 개를 뺀 모든 $t > 0$에서
$$
\sum_q c(q)\Bigl(\frac{1}{t - q} + \frac{1}{t - \overline{q}}\Bigr) = 0
$$
입니다. 분모를 모두 곱하면 $t$의 다항식이 무한히 많은 점에서 $0$이므로 영다항식입니다. 그래서 이 등식은 분모가 $0$이 아닌 모든 복소수 $t$에서 성립합니다. 양변에 $t - q$를 곱하고 $t \to q$로 보내면 $c(q) + c(\overline{q}) = 0$을 얻습니다. 곧 $\ell$에 대한 반사를 $s$라 하면 모든 점 $q$에서 $c(sq) = -c(q)$입니다.

이것을 두 변에 모두 씁니다. $y$의 극각을 $\theta$라 하면 $0 < \theta < 2\pi/3$입니다. 극각 $0$인 직선에 대한 반사는 극각 $\psi$를 $-\psi$로, 극각 $2\pi/3$인 직선에 대한 반사는 $4\pi/3 - \psi$로 바꿉니다. 둘째, 첫째, 둘째 반사를 차례로 하면 극각은
$$
\theta,\quad \frac{4\pi}{3} - \theta,\quad \theta - \frac{4\pi}{3},\quad \frac{8\pi}{3} - \theta
$$
가 되고, 마지막 것은 $2\pi/3 - \theta$와 같은 방향입니다. 그래서 $y$와 노름이 같고 극각이 $2\pi/3 - \theta$인 점 $q$에서 $c(q) = -1$입니다. $q \in V$인데 $V$ 안에 놓인 것은 $y$뿐이므로 $q = y$이고, 그러면 $c(y)$가 $1$이면서 $-1$입니다. 모순입니다.

**(5) 벌어진 각이 $\pi/m$인 쐐기.** [[dihedral-reflection-root-systems|계수가 2 인 반사 근계]]의 $\Phi(\mathrm{I}_2(m))$을 각 $\pi/m - \pi/2$만큼 돌린 것을 $\Phi$라 합시다. 그 항목의 (2)와 단순계와 양근의 (5)에 의해, 방향이 $\pi/m - \pi/2$와 $\pi/2$인 두 단위벡터가 $\Phi$의 단순계입니다. 점 $re^{i\theta}$($r > 0$)와 이 둘의 내적은 $r\sin(\pi/m - \theta)$와 $r\sin\theta$이므로 둘 다 양수인 것은 정확히 $0 < \theta < \pi/m$일 때입니다. 곧 $C$가 그 방입니다.

같은 항목의 (1)에 의해 돌리기 전의 군은 각 $2\pi k/m$의 회전과 [[plane-isometries-in-matrix-form|반사행렬]] $\operatorname{Rf}(\pi + 2\pi k/m)$으로 이루어집니다. 각 $\psi$만큼 돌리면 $\operatorname{Rf}(\varphi)$는 $\operatorname{Rf}(\varphi + 2\psi)$가 되고, $\psi = \pi/m - \pi/2$이면 $\operatorname{Rf}(2\pi(k + 1)/m)$을 얻습니다. 복소수로 적으면 회전은 $x$를 $\zeta^kx$로, 반사는 $\zeta^{k+1}\overline{x}$로 보냅니다. 그래서 반사한 점은 진술의 것이고, 회전의 행렬식은 $1$, 반사의 행렬식은 $-1$입니다.

$m$차 다항식 $X^m - y^m$의 근은 서로 다른 $m$개의 수 $\zeta^ky$이므로 $\prod_{k=0}^{m-1}(x - \zeta^ky) = x^m - y^m$이고, $\overline{y}$에 대해서도 같습니다. $\mathfrak{v}(x) = \frac{1}{2\pi}\ln|x|$를 더하면 진술의 식이 됩니다.

**(6) 노이만 조건.** 첫째 주장은 (1)에서와 같습니다. $s = s_\alpha$이면 $\mathfrak{N}_C(sx, y) = \mathfrak{N}_C(x, y)$가 $x$의 어떤 둘레에서 성립합니다. $sx = x$이고 $s\alpha = -\alpha$이므로 $t$의 함수 $\mathfrak{N}_C(x + t\alpha, y)$는 $0$의 둘레에서 짝함수이고 $t = 0$에서의 미분계수는 $0$입니다.

**(7) 푸아송 방정식.** $N = \operatorname{New} f$는 $\mathbb{R}^n$에서 연속이므로 $U$는 $\mathbb{R}^n$ 전체에서 정해지고 연속입니다. $v \in W$이면 $U(vx) = \det(v)U(x)$이므로, $v$를 벽의 반사로 잡으면 벽의 점에서 $U = 0$입니다. $N$은 $C$에서 두 번 연속미분가능하고 $\operatorname{lap}N = f$이며([[hoelder-continuous-data-for-the-poisson-equation|횔더 연속인 자료와 푸아송 방정식]]의 (4). $f = 0$인 먼 곳에서는 유계인 자료의 뉴턴 퍼텐셜의 (3)), $\overline{C}$ 밖에서 조화입니다. $x \in C$이고 $w \ne 1$이면 $w^{-1}x \notin \overline{C}$이므로 $w \ne 1$인 항은 $C$에서 조화입니다. 그래서 $\operatorname{lap}U = f$입니다. $\mathfrak{v}(w^{-1}x - y) = \mathfrak{v}(x - wy)$이므로 적분으로 적은 식도 성립합니다. $f$가 $0$이 아닌 $y$의 노름이 $\rho$보다 작으므로, $\lVert x \rVert \ge 2\rho$에서 (B)에 의해 $U$는 유계이고, 나머지에서는 연속이므로 유계입니다. 유일성은 (2)의 셋째 문장입니다.

## 예시와 반례

:::example[직각 구석의 점전하]
$Q = \{x_1 > 0,\ x_2 > 0\}$, $y = (2, 1)$, $x = (1, 1)$이라 합시다. 네 점과 부호, 그리고 $x$에서의 거리의 제곱은 다음과 같습니다.

| 점 | 부호 | 거리의 제곱 |
|---|---|---|
| $(2, 1)$ | $+$ | $1$ |
| $(2, -1)$ | $-$ | $5$ |
| $(-2, 1)$ | $-$ | $9$ |
| $(-2, -1)$ | $+$ | $13$ |

$\mathfrak{v}(x) = \frac{1}{4\pi}\ln\lVert x \rVert^2$이므로
$$
\mathfrak{G}_Q(x, y) = \frac{1}{4\pi}\ln\frac{1 \cdot 13}{5 \cdot 9} \approx -0.0988
$$
입니다. 벽의 점 $(1, 0)$에서는 거리의 제곱이 차례로 $2, 2, 10, 10$이고 분수가 $\frac{2 \cdot 10}{2 \cdot 10} = 1$이 되어 값이 $0$입니다.
:::

:::example[벌어진 각이 60도인 쐐기의 여섯 점]
$m = 3$이고 $y = e^{i\pi/9}$라 합시다. 극각은 $20$도입니다. 두 벽은 $0$도와 $60$도이고, 반사는 극각 $\psi$를 $-\psi$와 $120^\circ - \psi$로 바꿉니다. $20$도에서 시작하면 $100$도와 $340$도(부호 $-1$), 다시 $140$도와 $260$도(부호 $1$), 마지막으로 $220$도(부호 $-1$)에서 닫힙니다. 쐐기 안에는 $20$도뿐입니다.

$x = 2e^{i\pi/6}$이면 $x^3 = 8i$이고 $y^3 = e^{i\pi/3}$입니다. (5)의 식에서
$$
\begin{aligned}
\mathfrak{G}_C(x, y) &= \frac{1}{4\pi}\ln\frac{|8i - e^{i\pi/3}|^2}{|8i - e^{-i\pi/3}|^2} \\
&= \frac{1}{4\pi}\ln\frac{65 - 8\sqrt{3}}{65 + 8\sqrt{3}} \\
&\approx -0.0345
\end{aligned}
$$
입니다. 여섯 거리를 따로 셈할 필요가 없습니다.
:::

:::example[경계값을 반사하기]
점전하가 아니라 경계값이 주어져도 같은 생각을 씁니다. $g : [0, \infty) \to \mathbb{R}$가 연속이고 유계이며 $g(0) = 0$이라 합시다. 구석 $Q$에서 조화이고 아래쪽 벽에서 $g(x_1)$, 왼쪽 벽에서 $0$인 유계 함수를 구합니다.

$s < 0$에서 $g(s) = -g(-s)$로 두어 직선 전체의 유계 연속함수로 넓히고, 반평면의 푸아송 적분([[green-function-of-the-half-space|반공간의 그린 함수와 푸아송 핵]]의 (3))을 씁니다. $s$와 $-s$를 묶으면
$$
\begin{aligned}
&u(x) = \frac{x_2}{\pi}\int_0^\infty g(s) \\
&\qquad \cdot \Bigl(\frac{1}{(x_1 - s)^2 + x_2^2} \\
&\qquad\quad - \frac{1}{(x_1 + s)^2 + x_2^2}\Bigr)ds
\end{aligned}
$$
입니다. $x_1 = 0$이면 괄호가 $0$이므로 왼쪽 벽의 조건이 저절로 맞습니다. (2)에 의해 유계인 해는 이것뿐입니다.
:::

:::counterexample[반사한 점이 안에 떨어지는 쐐기]
벌어진 각이 $120$도인 쐐기에서 극각이 $40$도인 점을 반사해 봅시다. 반사는 극각 $\psi$를 $-\psi$와 $240^\circ - \psi$로 바꾸므로 점은 $40$, $80$, $160$, $200$, $280$, $320$도의 여섯 개에서 닫힙니다. 점의 개수는 유한하지만 $80$도인 점이 쐐기 안에 있고 그 부호는 $-1$입니다.

둘째 단계를 건너뛰고 여섯 항을 더하면 벽에서는 정말 $0$입니다. 그러나 이 함수는 쐐기 안의 두 점에서 특이하므로 극이 하나인 그린 함수가 아닙니다. 벽에서 $0$이라는 것만 확인하면 이 실수를 잡지 못합니다. (4)는 점을 더 영리하게 골라도 안 된다는 것입니다. 그린 함수가 없다는 뜻은 아닙니다. 점전하 유한 개로 적을 수 없을 뿐입니다.
:::

:::counterexample[부호를 모두 1 로 놓은 것과 디리클레 조건]
직각 구석의 예에서 네 부호를 모두 $+$로 놓으면 (6)의 함수이고, 벽의 점 $(1, 0)$에서의 값은 $\frac{1}{4\pi}\ln(2 \cdot 2 \cdot 10 \cdot 10) \ne 0$입니다. 대신 벽을 지나는 방향의 미분계수가 $0$입니다. $\mathbb{R}^2$에서는 이 함수가 무한대에서 $4\mathfrak{v}(x)$처럼 커집니다. (2)에서 무한대의 값이 $0$으로 간 것은 부호의 합이 $0$이기 때문이었고, 여기서는 그 합이 $4$입니다.
:::

## 확인 질문

:::check[$\mathbb{R}^3$의 구석 $x_1, x_2, x_3 > 0$에서 반사한 점은 몇 개이고 부호는 무엇입니까? 이것을 원점이 중심인 공으로 자르면 몇 개가 됩니까?]
세 좌표의 부호를 마음대로 바꾼 $8$개이고, 부호는 바꾼 좌표의 개수가 짝수이면 $1$, 홀수이면 $-1$입니다. 공으로 자르면 (3)에 의해 여덟 점마다 공의 반사점이 하나씩 더 생겨 $16$개입니다. 공의 반사점에는 부호만이 아니라 $R/\lVert y \rVert$의 크기도 곱해집니다.
:::

:::check[벌어진 각이 $\pi$인 쐐기, 곧 반평면에 (5)의 식을 $m = 1$로 쓰면 맞습니까?]
맞습니다. $\frac{1}{2\pi}\ln\left|\frac{x - y}{x - \overline{y}}\right|$은 반평면의 그린 함수입니다. (5)에서 $m \ge 2$로 둔 것은 그 항목의 근계 $\Phi(\mathrm{I}_2(m))$이 계수가 $2$인 것만 다루기 때문이고, 반평면은 계수가 $1$인 반사 근계 $\{\alpha, -\alpha\}$의 방입니다.
:::

:::check[벌어진 각이 $2\pi/5$인 쐐기에서 극각이 $30$도인 점을 거듭 반사하면 쐐기 안에 점이 몇 개 있습니까?]
두 벽은 $0$도와 $72$도이고 반사는 $\psi$를 $-\psi$와 $144^\circ - \psi$로 바꿉니다. 두 번 반사하면 $144$도를 더하는 것이고, $144$의 배수는 $360$을 법으로 $72$의 배수 전체와 같습니다. 그래서 점은 $30 + 72k$도와 $-30 + 72k$도의 열 개이고, 쐐기 안에는 $30$도와 $42$도의 둘이 있습니다. 이 방법은 쓸 수 없습니다.
:::

---
title: 기하광학의 근사해
title_en: The Geometric Optics Ansatz
aliases: [기하광학 근사, 광선 근사, 아이코날과 수송 방정식, WKB 꼴의 근사해, geometric optics approximation, ray approximation, eikonal and transport equations]
kind: method
field: partial-differential-equations
msc: ["35J05", "35C20", "78A05"]
level: grad
summary: 파장이 짧을 때 파동을 빠르게 도는 위상과 천천히 변하는 진폭의 곱으로 적는 방법이다. 위상은 아이코날 방정식을, 진폭은 광선을 따라가는 상미분방정식을 만족한다. 남는 오차를 정확히 적고, 광선이 모이기 전까지만 쓸 수 있다는 것과 남는 오차가 작아도 해에 가깝다는 보장이 따로 필요하다는 것을 본다.
requires: [time-harmonic-waves, complex-valued-integrals-over-open-sets, eikonal-equation, bounded-domain-with-smooth-boundary, wavenumber-explicit-bounds, second-partial-derivatives, liouville-formula, helmholtz-equation-on-an-interval, hankel-functions]
sources:
  - ref: dionne-partial-differential-equations
    loc: "General First Order Partial Differential Equations 절의 예, characteristics.tex:1346–1397"
    checked: original
    note: "두 변수에서 굴절률이 변하는 헬름홀츠 방정식에 진폭과 exp(ikφ) 의 곱을 넣고, k 가 크다는 것에서 φ 의 아이코날 방정식을 얻는다. 첫째 단계가 그것이다. 출처의 굴절률 n 의 제곱이 이 항목의 q 이다. 진폭의 방정식은 아래 출처의 것과 견주었고, (1)–(5)의 진술의 꼴과 증명은 이 사이트에서 썼다."
  - ref: komech-lectures-on-quantum-mechanics
    loc: "5.2절 식 (5.25), Theorem 5.10, 식 (5.27)–(5.32) pp.46–48"
    checked: original
    note: "시간이 있는 슈뢰딩거 방정식에서 해를 ħ 의 거듭제곱의 형식적 급수와 exp(iS/ħ) 의 곱으로 적고, 위상의 방정식과 진폭의 수송 방정식을 차례로 얻는다. 첫째 단계부터 넷째 단계까지와 같은 방법이며, 출처의 1/ħ 가 이 항목의 k 의 자리에 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수, $U \subseteq \mathbb{R}^n$은 열린집합, $q : U \to (0, \infty)$는 연속함수이고 $k > 0$이다. $q$는 굴절률의 제곱이고, $q = 1$이면 [[time-harmonic-waves|진동하는 파동과 헬름홀츠 방정식]]의 것이다. $J$는 $0$ 이상인 정수이다. 두 번 연속미분가능한 $w : U \to \mathbb{R}$와 [[complex-valued-integrals-over-open-sets|복소수값 함수]] $a$에 대하여
$$
\begin{aligned}
&\mathcal{T}_wa = 2\langle \operatorname{grad} w, \operatorname{grad} a \rangle \\
&\quad + a\operatorname{lap} w
\end{aligned}
$$
로 쓴다. $\langle \operatorname{grad} w, \operatorname{grad} a \rangle = \sum_j\partial_jw\,\partial_ja$이다.

**기하광학의 근사해**는 방정식 $\operatorname{lap} u + k^2qu = 0$에 대하여 $k$가 클 때 쓰는 다음 절차로 만든 함수이다.

- **쓸 수 있는 때.** 파장 $2\pi/k$가 $q$가 변하는 거리와 파면의 굽은 반지름보다 훨씬 짧고, 아래의 $w$가 두 번 연속미분가능한 영역 안일 때. 광선이 모이는 곳에 닿기 전까지이다((2)).
- **첫째 단계.** $U$에서 $\lVert \operatorname{grad} w \rVert^2 = q$인 $w$를 찾는다. $q = 1$이면 [[eikonal-equation|아이코날 방정식과 광선]]의 방정식이다.
- **둘째 단계.** $\mathcal{T}_wa_0 = 0$인 $a_0$을 찾는다. 이 방정식을 **수송 방정식**(transport equation)이라 한다.
- **셋째 단계.** $1 \le j \le J$이면 차례로 $\mathcal{T}_wa_j = -\operatorname{lap} a_{j-1}$인 $a_j$를 찾는다. $a_0, \dots, a_J$는 모두 두 번 연속미분가능해야 한다.
- **넷째 단계.** 다음을 근사해로 삼는다.
  $$
  u_J = e^{ikw}\sum_{j=0}^{J}\frac{a_j}{(ik)^j}
  $$
- **다섯째 단계.** $u_J$가 참인 해에 가까운지는 따로 확인한다((4)).
- **안 되는 때.** 광선이 모이는 곳((2)), 빛과 그림자의 경계, 물체의 모서리, $q$가 $0$이 되는 곳, 파장이 짧지 않을 때.

다음이 성립한다. (1)–(3)과 (5)에서는 $k$가 크다고 가정하지 않는다.

1. (**남는 것**) 위의 $w$, $a_0, \dots, a_J$에 대하여 $U$에서
   $$
   \begin{aligned}
   &\operatorname{lap} u_J + k^2q\,u_J \\
   &\quad = \frac{e^{ikw}}{(ik)^J}\operatorname{lap} a_J
   \end{aligned}
   $$
   이다.
2. (**광선의 관**) 첫째, 둘째 단계의 $w$, $a_0$에 대하여 다음이 성립한다.
   - (i) $\operatorname{div}(|a_0|^2\operatorname{grad} w) = 0$이다.
   - (ii) $n \ge 2$, $q = 1$이고 $V$, $\gamma$, $\nu$는 아이코날 방정식과 광선의 (1), (2)의 설정의 것이며 $X(s, r) = \gamma(s) + r\nu(s)$라 하자. $s \in V$이고 $I$는 $0$을 품는 구간이며, 모든 $r \in I$에 대하여 $(s, r)$에 충분히 가까운 $(s', r')$에서 $X(s', r') \in U$, $\operatorname{grad} w(X(s', r')) = \nu(s')$이라 하자. $\mathsf{J}(r)$를 열이 차례로 $\partial_i\gamma(s) + r\partial_i\nu(s)$($1 \le i \le n - 1$)와 $\nu(s)$인 행렬의 행렬식이라 하면, $I$에서 $\mathsf{J} \ne 0$이고
     $$
     \begin{aligned}
     &a_0(X(s, r)) \\
     &\quad = a_0(\gamma(s))\sqrt{\frac{\mathsf{J}(0)}{\mathsf{J}(r)}}
     \end{aligned}
     $$
     이다. 따라서 $r_\ast > 0$이 $\mathsf{J}(r_\ast) = 0$인 가장 작은 양수이면 위의 $I$는 $r_\ast$를 품지 못한다. $[0, r_\ast)$가 그런 구간이고 $a_0(\gamma(s)) \ne 0$이면 $r \to r_\ast$일 때 $|a_0(X(s, r))| \to \infty$이다.
   - (iii) $U = \mathbb{R}^n - \{0\}$, $q = 1$, $w(x) = \lVert x \rVert$이면 둘째 단계의 $a_0$은 정확히
     $$
     a_0(x) = \lVert x \rVert^{-(n-1)/2}\,b\Bigl(\frac{x}{\lVert x \rVert}\Bigr)
     $$
     꼴의 두 번 연속미분가능한 함수이다. $b$는 단위구면 위의 복소수값 함수이다.
3. (**정확한 경우와 첫 보정**) $q = 1$이라 하자.
   - (i) $\lVert d \rVert = 1$이면 $w(x) = \langle x, d \rangle$, $a_0 = 1$에서 $u_0$은 $\mathbb{R}^n$ 위의 정확한 해이다. $n = 3$이면 $w(x) = \lVert x \rVert$, $a_0(x) = \lVert x \rVert^{-1}$에서 $u_0$은 $\mathbb{R}^3 - \{0\}$ 위의 정확한 해이다.
   - (ii) $n = 2$이고 $w(x) = \lVert x \rVert = r$라 하자. $\beta_0 = 1$, $\beta_{j+1} = \dfrac{(2j + 1)^2}{8(j + 1)}\beta_j$이고 $a_j(x) = \beta_jr^{-j - 1/2}$이면 첫째, 둘째, 셋째 단계가 모두 성립하고
     $$
     \begin{aligned}
     &\operatorname{lap} u_J + k^2u_J \\
     &\quad = \frac{(2J + 1)^2\beta_J}{4(ik)^J}\,\frac{e^{ikr}}{r^{J + 5/2}}
     \end{aligned}
     $$
     이다. $a_1(x) = \frac18r^{-3/2}$이다.
4. (**남는 것이 작으면 오차가 작은가**)
   - (i) $\Omega \subset \mathbb{R}^n$은 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]이고 $\overline{\Omega} \subseteq U$, $q = 1$이라 하자. $\overline{\Omega}$에서 $\lVert x \rVert \le R$이고, 양수 $c_0$이 있어 $\partial\Omega$에서 바깥쪽 단위법벡터 $\nu$에 대하여 $\langle x, \nu(x) \rangle \ge c_0$이라 하자. $u \in C^2(\Omega) \cap C^1(\overline{\Omega})$가 $\Omega$에서 $\operatorname{lap} u + k^2u = 0$을 만족하고 $\partial\Omega$에서 $h = (\partial_\nu u - iku) - (\partial_\nu u_J - iku_J)$이면, $v = u - u_J$에 대하여
     $$
     \begin{aligned}
     &\int_\Omega\bigl(\lVert \operatorname{grad} v \rVert^2 + k^2|v|^2\bigr) \\
     &\ \le \frac{C_1^2}{k^{2J}}\int_\Omega|\operatorname{lap} a_J|^2 \\
     &\qquad + C_2\int_{\partial\Omega}|h|^2\,d\sigma
     \end{aligned}
     $$
     이다. $C_1$, $C_2$는 [[wavenumber-explicit-bounds|파수를 드러낸 어림]]의 (2)의 상수에서 $\gamma$를 $c_0$으로 쓴 것이고, $k \ge k_0 > 0$이면 $k$와 상관없는 수로 눌린다.
   - (ii) 이런 어림이 없는 문제에서는 남는 것이 작아도 아무것도 알 수 없다. $n = 1$이고 $m$이 자연수, $k = m\pi$이면 모든 $M$에서 $u(x) = M\sin(m\pi x)$는 $u'' + k^2u = 0$, $u(0) = u(1) = 0$을 오차 없이 만족한다.
5. (**평평한 벽에서의 반사**) $x^\vee$는 $x$의 마지막 좌표의 부호를 바꾼 점이고, $x \in U$이면 $x^\vee \in U$, $q(x^\vee) = q(x)$라 하자. $w$, $a_0, \dots, a_J$가 세 단계를 만족하면 $w^{\mathrm{r}}(x) = w(x^\vee)$, $a_j^{\mathrm{r}}(x) = \mp a_j(x^\vee)$도 그렇다. 이것으로 만든 근사해를 $u_J^{\mathrm{r}}$라 하면, $x_n = 0$인 $U$의 점에서 윗부호이면 $u_J + u_J^{\mathrm{r}} = 0$(부드러운 벽)이고 아랫부호이면 $\partial_n(u_J + u_J^{\mathrm{r}}) = 0$(단단한 벽)이다.
:::

:::english
Let $n$ be a natural number, $U \subseteq \mathbb{R}^n$ open, $q : U \to (0, \infty)$ continuous and $k > 0$. Here $q$ is the square of the refractive index, and $q = 1$ is the case of time-harmonic waves. Let $J$ be an integer with $J \ge 0$. For twice continuously differentiable $w : U \to \mathbb{R}$ and complex-valued $a$ write
$$
\begin{aligned}
&\mathcal{T}_wa = 2\langle \operatorname{grad} w, \operatorname{grad} a \rangle \\
&\quad + a\operatorname{lap} w ,
\end{aligned}
$$
where $\langle \operatorname{grad} w, \operatorname{grad} a \rangle = \sum_j\partial_jw\,\partial_ja$.

The **geometric optics ansatz** for $\operatorname{lap} u + k^2qu = 0$ with large $k$ is the function produced by the following procedure.

- **When it applies.** The wavelength $2\pi/k$ is much shorter than the distance over which $q$ varies and than the radii of curvature of the wave fronts, and we stay in a region where the $w$ below is twice continuously differentiable, that is, before the rays come together (see (2)).
- **First step.** Find $w$ with $\lVert \operatorname{grad} w \rVert^2 = q$ in $U$. For $q = 1$ this is the eikonal equation.
- **Second step.** Find $a_0$ with $\mathcal{T}_wa_0 = 0$. This equation is called the **transport equation**.
- **Third step.** For $1 \le j \le J$ find in turn $a_j$ with $\mathcal{T}_wa_j = -\operatorname{lap} a_{j-1}$. All of $a_0, \dots, a_J$ must be twice continuously differentiable.
- **Fourth step.** Take as approximate solution
  $$
  u_J = e^{ikw}\sum_{j=0}^{J}\frac{a_j}{(ik)^j} .
  $$
- **Fifth step.** Check separately whether $u_J$ is close to a true solution (see (4)).
- **When it fails.** Where rays come together (see (2)), at the boundary between light and shadow, at edges of bodies, where $q$ becomes $0$, and when the wavelength is not short.

The following hold. Parts (1)–(3) and (5) do not assume that $k$ is large.

1. (**What is left over**) For $w$, $a_0, \dots, a_J$ as above, in $U$
   $$
   \begin{aligned}
   &\operatorname{lap} u_J + k^2q\,u_J \\
   &\quad = \frac{e^{ikw}}{(ik)^J}\operatorname{lap} a_J .
   \end{aligned}
   $$
2. (**Tubes of rays**) Let $w$, $a_0$ be as in the first and second steps.
   - (i) $\operatorname{div}(|a_0|^2\operatorname{grad} w) = 0$.
   - (ii) Let $n \ge 2$, $q = 1$, let $V$, $\gamma$, $\nu$ be as in the setting of (1), (2) of the item on the eikonal equation, and $X(s, r) = \gamma(s) + r\nu(s)$. Let $s \in V$ and let $I$ be an interval containing $0$ such that for every $r \in I$, all $(s', r')$ close enough to $(s, r)$ satisfy $X(s', r') \in U$ and $\operatorname{grad} w(X(s', r')) = \nu(s')$. Let $\mathsf{J}(r)$ be the determinant of the matrix with columns $\partial_i\gamma(s) + r\partial_i\nu(s)$ ($1 \le i \le n - 1$) and $\nu(s)$. Then $\mathsf{J} \ne 0$ on $I$ and
     $$
     \begin{aligned}
     &a_0(X(s, r)) \\
     &\quad = a_0(\gamma(s))\sqrt{\frac{\mathsf{J}(0)}{\mathsf{J}(r)}} .
     \end{aligned}
     $$
     Hence, if $r_\ast > 0$ is the smallest positive number with $\mathsf{J}(r_\ast) = 0$, such an $I$ cannot contain $r_\ast$. If $[0, r_\ast)$ is such an interval and $a_0(\gamma(s)) \ne 0$, then $|a_0(X(s, r))| \to \infty$ as $r \to r_\ast$.
   - (iii) If $U = \mathbb{R}^n - \{0\}$, $q = 1$ and $w(x) = \lVert x \rVert$, then the $a_0$ of the second step are exactly the twice continuously differentiable functions of the form
     $$
     a_0(x) = \lVert x \rVert^{-(n-1)/2}\,b\Bigl(\frac{x}{\lVert x \rVert}\Bigr) ,
     $$
     where $b$ is a complex-valued function on the unit sphere.
3. (**Exact cases and the first correction**) Let $q = 1$.
   - (i) If $\lVert d \rVert = 1$, $w(x) = \langle x, d \rangle$ and $a_0 = 1$, then $u_0$ is an exact solution on $\mathbb{R}^n$. If $n = 3$, $w(x) = \lVert x \rVert$ and $a_0(x) = \lVert x \rVert^{-1}$, then $u_0$ is an exact solution on $\mathbb{R}^3 - \{0\}$.
   - (ii) Let $n = 2$ and $w(x) = \lVert x \rVert = r$. With $\beta_0 = 1$, $\beta_{j+1} = \dfrac{(2j + 1)^2}{8(j + 1)}\beta_j$ and $a_j(x) = \beta_jr^{-j - 1/2}$ the first, second and third steps all hold, and
     $$
     \begin{aligned}
     &\operatorname{lap} u_J + k^2u_J \\
     &\quad = \frac{(2J + 1)^2\beta_J}{4(ik)^J}\,\frac{e^{ikr}}{r^{J + 5/2}} .
     \end{aligned}
     $$
     Here $a_1(x) = \frac18r^{-3/2}$.
4. (**Does a small leftover mean a small error?**)
   - (i) Let $\Omega \subset \mathbb{R}^n$ be a bounded open set with smooth boundary, $\overline{\Omega} \subseteq U$ and $q = 1$. Let $\lVert x \rVert \le R$ on $\overline{\Omega}$, and let $c_0 > 0$ be such that $\langle x, \nu(x) \rangle \ge c_0$ on $\partial\Omega$, where $\nu$ is the outward unit normal. If $u \in C^2(\Omega) \cap C^1(\overline{\Omega})$ satisfies $\operatorname{lap} u + k^2u = 0$ in $\Omega$, and $h = (\partial_\nu u - iku) - (\partial_\nu u_J - iku_J)$ on $\partial\Omega$, then for $v = u - u_J$
     $$
     \begin{aligned}
     &\int_\Omega\bigl(\lVert \operatorname{grad} v \rVert^2 + k^2|v|^2\bigr) \\
     &\ \le \frac{C_1^2}{k^{2J}}\int_\Omega|\operatorname{lap} a_J|^2 \\
     &\qquad + C_2\int_{\partial\Omega}|h|^2\,d\sigma .
     \end{aligned}
     $$
     Here $C_1$, $C_2$ are the constants in (2) of the item on wavenumber-explicit bounds with $\gamma$ written as $c_0$, and for $k \ge k_0 > 0$ they are bounded by numbers independent of $k$.
   - (ii) For a problem without such a bound a small leftover says nothing. If $n = 1$, $m$ is a natural number and $k = m\pi$, then for every $M$ the function $u(x) = M\sin(m\pi x)$ satisfies $u'' + k^2u = 0$, $u(0) = u(1) = 0$ with no error at all.
5. (**Reflection in a flat wall**) Let $x^\vee$ be $x$ with the sign of its last coordinate changed, and suppose that $x \in U$ implies $x^\vee \in U$ and $q(x^\vee) = q(x)$. If $w$, $a_0, \dots, a_J$ satisfy the three steps, so do $w^{\mathrm{r}}(x) = w(x^\vee)$, $a_j^{\mathrm{r}}(x) = \mp a_j(x^\vee)$. Let $u_J^{\mathrm{r}}$ be the approximate solution built from them. At points of $U$ with $x_n = 0$, $u_J + u_J^{\mathrm{r}} = 0$ for the upper sign (soft wall) and $\partial_n(u_J + u_J^{\mathrm{r}}) = 0$ for the lower sign (hard wall).
:::

## 직관

파장이 아주 짧으면 파동은 가까이에서 보아 평면파와 거의 같습니다. 위상은 빠르게 돌고, 진폭과 나아가는 방향은 여러 파장을 지나야 조금 바뀝니다. 그래서 빠르게 도는 부분을 $e^{ikw}$로 떼어 내고 나머지를 천천히 변하는 진폭으로 적습니다.

방정식에 넣으면 $k^2$이 붙은 항, $k$가 붙은 항, $k$가 없는 항이 나옵니다. 크기가 다른 것끼리는 지울 수 없으니 큰 것부터 차례로 $0$으로 만듭니다. $k^2$의 항은 위상이 어떤 빠르기로 돌아야 하는지를 정하고(아이코날 방정식), $k$의 항은 진폭이 광선을 따라 어떻게 변하는지를 정합니다(수송 방정식). 끝까지 남는 것은 마지막 진폭의 $\operatorname{lap}$뿐입니다.

수송 방정식은 에너지의 보존입니다. 광선 다발로 된 가는 관을 생각하면 옆면으로는 에너지가 새지 않습니다. 관이 넓어지면 세기 $|a_0|^2$은 그만큼 약해지고, 관이 좁아지면 강해집니다. 관의 단면의 넓이가 $0$이 되는 곳에서는 진폭이 무한히 커집니다. 돋보기로 모은 빛의 초점이 그런 곳입니다. 실제 파동의 크기는 거기서도 유한하므로, 무한대는 파동이 아니라 이 방법이 무너졌다는 표시입니다.

방정식을 거의 만족하는 함수가 곧 해에 가까운 함수는 아닙니다. 벽이 소리를 흡수하는 방이라면 작은 잘못이 작은 오차로 끝나지만, 공명하는 방에서는 잘못이 하나도 없어도 다른 해만큼 떨어져 있을 수 있습니다. 그래서 다섯째 단계가 있습니다.

## 왜 올바른가

**(1) 남는 것.** $a$가 두 번 연속미분가능하면
$$
\begin{aligned}
&\operatorname{lap}(e^{ikw}a) + k^2qe^{ikw}a \\
&= e^{ikw}\bigl(k^2(q - \lVert \operatorname{grad} w \rVert^2)a \\
&\qquad + ik\,\mathcal{T}_wa + \operatorname{lap} a\bigr)
\end{aligned}
$$
입니다. $\partial_j(e^{ikw}a) = e^{ikw}(ik\,a\,\partial_jw + \partial_ja)$를 한 번 더 미분하고 $j$에 대하여 더한 것입니다. 첫째 단계에 의해 $k^2$의 항은 $0$입니다. $a = (ik)^{-j}a_j$를 넣고 더하면 괄호 안은
$$
\begin{aligned}
&\sum_{j=0}^{J}(ik)^{1-j}\mathcal{T}_wa_j \\
&\quad + \sum_{j=0}^{J}(ik)^{-j}\operatorname{lap} a_j
\end{aligned}
$$
입니다. $\mathcal{T}_wa_0 = 0$이고 $j \ge 1$이면 $(ik)^{1-j}\mathcal{T}_wa_j = -(ik)^{-(j-1)}\operatorname{lap} a_{j-1}$이므로 앞의 합은 뒤의 합에서 마지막 항만 남기고 모두 지웁니다.

**(2) 광선의 관.** (i) $\mathcal{T}_wa_0 = 0$에 $\overline{a_0}$을 곱하고 실수부를 잡으면 $\langle \operatorname{grad} w, \operatorname{grad}|a_0|^2 \rangle + |a_0|^2\operatorname{lap} w = 0$이고, 왼쪽이 $\operatorname{div}(|a_0|^2\operatorname{grad} w)$입니다.

(ii) $H(r)$를 점 $X(s, r)$에서 $w$의 [[second-partial-derivatives|이계 편도함수]]로 된 대칭행렬, $M(r)$를 행렬식이 $\mathsf{J}(r)$인 행렬이라 합시다. $\operatorname{grad} w(X(s', r)) = \nu(s')$을 $s_i'$으로 미분하고 $s' = s$로 두면 $H(r)(\partial_i\gamma + r\partial_i\nu) = \partial_i\nu$입니다. 또 $s' = s$로 두고 $r$로 미분하면 $H(r)\nu(s) = 0$입니다. 그러므로 $M'(r) = H(r)M(r)$이고, [[liouville-formula|리우빌 공식]]의 (3)에 의해
$$
\mathsf{J}(r) = \mathsf{J}(0)\exp\Bigl(\int_0^r\operatorname{tr} H\Bigr)
$$
입니다. $\operatorname{tr} H(r) = (\operatorname{lap} w)(X(s, r))$입니다. $\partial_1\gamma, \dots, \partial_{n-1}\gamma$는 일차독립이고 $\nu$는 이들에 수직인 단위벡터이므로 $\mathsf{J}(0) \ne 0$이고, 따라서 $I$에서 $\mathsf{J} \ne 0$이며 $\mathsf{J}(r)$와 $\mathsf{J}(0)$의 부호가 같습니다. 한편 $\alpha(r) = a_0(X(s, r))$라 하면 둘째 단계의 방정식은 $2\alpha' + \operatorname{tr} H\,\alpha = 0$이므로
$$
\begin{aligned}
\alpha(r) &= \alpha(0)\exp\Bigl(-\frac12\int_0^r\operatorname{tr} H\Bigr) \\
&= \alpha(0)\sqrt{\frac{\mathsf{J}(0)}{\mathsf{J}(r)}}
\end{aligned}
$$
입니다. $\mathsf{J}$는 $r$의 다항식이어서 연속이므로 $r \to r_\ast$일 때 $\mathsf{J}(r) \to 0$이고 나머지 말이 나옵니다.

(iii) $\operatorname{lap}\lVert x \rVert = \frac{n-1}{\lVert x \rVert}$입니다. 단위벡터 $\omega$마다 $\alpha(r) = a_0(r\omega)$는 $2\alpha' + \frac{n-1}{r}\alpha = 0$을 만족하고, 이것은 $r^{(n-1)/2}\alpha(r)$의 미분이 $0$이라는 것과 같습니다. 그 상수가 $b(\omega)$입니다.

**(3) 정확한 경우.** (i) $\operatorname{lap} w = 0$, $\operatorname{grad} a_0 = 0$, $\operatorname{lap} a_0 = 0$이므로 평면파에서는 (1)의 오른쪽이 $0$입니다. $n = 3$이면 $\lVert x \rVert^{-1}$은 (2)의 (iii)의 꼴이고 $\mathbb{R}^3 - \{0\}$에서 $\operatorname{lap}\lVert x \rVert^{-1} = 0$입니다.

(ii) $n = 2$이면 실수 $p$에 대하여 $\operatorname{lap} r^p = p^2r^{p-2}$이고 $\mathcal{T}_wr^p = (2p + 1)r^{p-1}$입니다. $p = -\frac12$이면 뒤의 것이 $0$입니다. $\mathcal{T}_wa_{j+1} = -2(j + 1)\beta_{j+1}r^{-j-5/2}$이고 $\operatorname{lap} a_j = \frac{(2j + 1)^2}{4}\beta_jr^{-j-5/2}$이므로 $\beta_{j+1}$의 식이 셋째 단계와 같습니다. 오른쪽의 식은 (1)에 $\operatorname{lap} a_J$를 넣은 것입니다.

**(4) 오차.** (i) $w$와 $a_j$는 $\overline{\Omega}$를 포함하는 열린집합에서 두 번 연속미분가능하므로 $v \in C^2(\Omega) \cap C^1(\overline{\Omega})$입니다. (1)에서 $f = -\operatorname{lap} v - k^2v = e^{ikw}(ik)^{-J}\operatorname{lap} a_J$이고, 이것은 $\overline{\Omega}$에서 연속이고 유계이며 $|f| = k^{-J}|\operatorname{lap} a_J|$입니다. 경계에서 $\partial_\nu v - ikv = h$입니다. 파수를 드러낸 어림의 (2)를 $v$에 쓰면 됩니다.

(ii) 대입하면 됩니다. [[helmholtz-equation-on-an-interval|구간의 헬름홀츠 방정식]]의 (1)의 공명입니다.

**(5) 반사.** 마지막 좌표의 부호를 바꾸는 것은 거리를 지키므로 $\operatorname{lap}$과 기울기의 내적이 그대로 옮겨집니다. 세 단계의 방정식은 모두 이 둘로 적혀 있고, 둘째와 셋째 단계는 $a_0, \dots, a_J$ 모두에 같은 상수 $\mp1$을 곱해도 그대로입니다. 그러므로 $u_J^{\mathrm{r}}(x) = \mp u_J(x^\vee)$이고, $x_n = 0$에서 $u_J^{\mathrm{r}} = \mp u_J$, $\partial_nu_J^{\mathrm{r}} = \pm\partial_nu_J$입니다.

## 예시와 반례

:::example[원기둥 모양의 파동에서 보정의 크기]
$n = 2$, $k = 1$에서 (3)의 (ii)의 $u_J$는 [[hankel-functions|한켈 함수와 노이만 함수]]의 $\sqrt{\frac{\pi}{2}}e^{i\pi/4}\operatorname{Hk}_0(r)$와 비교할 수 있습니다. 둘은 멀리에서 같은 첫째 항 $r^{-1/2}e^{ir}$를 갖습니다. $r = 5$에서 계산한 상대 오차는 $J = 0$이면 약 $0.025$, $J = 1$이면 약 $0.0027$, $J = 2$이면 약 $0.00055$입니다. 물결이 한 번도 채 돌지 않은 거리에서 벌써 잘 맞습니다.
:::

:::example[타원 안으로 모이는 파면]
$n = 2$이고 반축이 $A > B > 0$인 타원에서 안쪽으로 나가는 광선을 봅시다. 아이코날 방정식과 광선의 (4)에 의해 행렬식은 $\theta$마다 $\ell(\theta)(1 - \kappa(\theta)r)$의 꼴이므로 진폭은 처음 값의 $(1 - \kappa(\theta)r)^{-1/2}$배입니다. 긴 축의 끝에서 떠난 광선은 $r = B^2/A$에서 가장 먼저 진폭이 무한대가 됩니다. $A = 2$, $B = 1$이면 거리 $\frac12$입니다. 이 방법으로 쓸 수 있는 것은 그보다 안쪽으로 들어가기 전의 영역입니다.
:::

:::counterexample[초점까지 그대로 쓰기]
$n = 3$, $q = 1$에서 안으로 모이는 구면파 $u(x) = r^{-1}e^{-ikr}$는 $w = -r$, $a_0 = r^{-1}$의 근사해이고 $\mathbb{R}^3 - \{0\}$에서 오차가 없습니다. 그러나 원점에서 무한히 커지므로 원점을 품는 영역의 해는 아닙니다. 원점까지 매끄러운 해 $r^{-1}\sin(kr)$의 크기는 원점에서 $k$입니다. 모이는 파동과 퍼지는 파동이 초점 둘레에서 함께 있어야 하고, $e^{ikw}$ 하나로는 이것을 적을 수 없습니다.
:::

:::counterexample[평평하지 않은 벽에 평면파의 반사를 그대로 쓰기]
$n = 2$에서 단위원의 바깥으로 $w = x_1$인 평면파가 들어온다고 합시다. (5)에서처럼 반사된 위상을 $w^{\mathrm{r}} = -x_1$ 하나로 두면, 벽의 점 $(-1, 0)$에서는 $w^{\mathrm{r}} = w + 2$이므로 진폭에 $-e^{-2ik}$를 곱하면 벽의 조건이 맞습니다. 그러나 벽의 다른 점 $(\cos\theta, \sin\theta)$에서는 두 위상의 차가 $-2\cos\theta$여서 같은 상수로 맞출 수 없습니다. 벽이 휘면 벽에서 $w^{\mathrm{r}} = w$인 아이코날 방정식의 해를 새로 구해야 합니다.
:::

## 확인 질문

:::check[$n = 3$에서 점원의 파동의 진폭이 거리에 반비례하는 것을 광선의 관으로 어떻게 설명하나요?]
원점에서 나온 광선의 관의 단면의 넓이는 $r^2$에 비례합니다. 세기 $|a_0|^2$과 단면의 넓이의 곱이 일정하므로 $|a_0|$은 $r^{-1}$에 비례합니다.
:::

:::check[(1)에서 $\operatorname{lap} a_J = 0$이면 무엇을 알 수 있나요?]
$u_J$가 근사해가 아니라 정확한 해라는 것입니다. 평면파와 $3$차원의 구면파가 $J = 0$에서 그런 경우입니다.
:::

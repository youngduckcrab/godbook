---
title: 유한부피법과 CFL 조건
title_en: The Finite Volume Method and the CFL Condition
aliases: [유한부피법, 수치 유량, 격자해, 랙스–프리드릭스 유량, 이산 보존, finite volume method, numerical flux, conservative scheme, Lax–Friedrichs flux, discrete conservation]
kind: method
field: partial-differential-equations
msc: ["65M08", "65M12", "35L65"]
level: grad
summary: 스칼라 보존법칙의 해를 칸마다의 평균으로 어림하는 절차이다. 이웃한 두 칸의 값으로 칸의 경계를 지나는 유량을 정하고, 들어온 양과 나간 양의 차이만큼 평균을 고친다. 양의 합이 그대로 남는다는 것, 값이 한 걸음에 한 칸씩만 전해진다는 것, 그래서 시각 간격이 너무 크면 수렴할 수 없다는 것을 증명한다.
requires: [conservation-law, entropy-solution, transport-equation, derivative-and-monotonicity, integral-on-an-open-set, riemann-integral, darboux-sums-and-mesh, sum-over-a-finite-set, sum-of-nonnegative-terms-over-a-set, telescoping-sum, recursion-theorem, total-variation-on-the-line, smooth-bump-functions]
sources:
  - ref: eymard-gallouet-herbin-finite-volume-methods
    loc: "식 (21.1) (인쇄 p.135), (21.2)–(21.5), Definition 21.1 (p.136), Example 21.1 (p.137), 20.1절의 목록 1, 2 와 Remark 20.1 (p.128)"
    checked: original
    note: "출처는 칸의 너비가 고르지 않아도 되는 격자에서 방법을 정하고, 중심차분이 양수를 지키지 않고 최댓값을 키운다는 것을 계단 자료의 한 걸음으로 보인다. 이 항목은 너비가 같은 칸만 쓴다. 이름이 있는 유량은 출처의 예에서 왔고, 퍼짐 계수 D 의 부호와 자리는 출처의 (21.7)과 같다. 반례 '안정하지 않은 중심 유량'은 출처 20.1절의 둘째 예와 같은 발상을 버거스 방정식에서 계산한 것이다. 진술의 틀은 출처의 것이고 (1)–(5)로 묶은 진술과 그 증명은 이 사이트에서 썼다."
  - ref: bressan-conservation-laws-past-and-future
    loc: "3절, 식 (3.5), (3.6), Fig. 10 (p.10–11)"
    checked: original
    note: "칸의 네모에서 들어오고 나간 유량을 세어 새 평균을 얻는 설명이 있다. 직관은 이 설명을 따른다."
  - ref: fjordholm-lye-monotone-schemes
    loc: "1.2절, 식 (3), (4) (p.2)"
    checked: original
    note: "출처는 고른 격자에서 같은 점화식과 칸 평균의 초깃값을 적고, 수치 유량의 적합과 국소 립시츠를 부등식 하나 (4)로 적는다. 이 항목의 (가), (나)는 둘을 나누고 두 변수의 상수를 따로 둔다."
  - ref: ketcheson-leveque-delrazo-riemann-problems
    loc: "Introduction 노트북의 Godunov's method 절 (칸 20)"
    checked: original
    note: "칸마다 상수인 함수로 바꾸고, 경계마다 리만 문제를 풀고, 짧은 시각 뒤에 다시 평균을 내는 세 단계를 적는다. 이 항목의 절차는 둘째 단계를 수치 유량의 계산으로 바꾼 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$F : \mathbb{R} \to \mathbb{R}$는 [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 뜻으로 국소 립시츠이고 [[conservation-law|보존법칙]] $\partial_2 u + \partial_1(F(u)) = 0$의 유량함수이다. $f : \mathbb{R} \to \mathbb{R}$는 유계이고 상자마다 적분가능하다. 상자마다 적분가능과 $\int_{\mathbb{R}}$은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이고, $\operatorname{TV}$는 [[total-variation-on-the-line|함수의 전변동]]의 것이다.

**격자.** $h$와 $\tau$는 양의 실수이고
$$
r = \frac{\tau}{h}
$$
를 **격자비**라 한다. 열방정식의 차분법에서 쓰는 격자비는 시각 간격을 $h^2$으로 나눈 것이므로 다른 수이다. 정수 $j$와 $0$ 이상인 정수 $n$에 대하여 $x_j = jh$, $t_n = n\tau$, $I_j = [x_j, x_{j+1})$로 두고 $I_j$를 **칸**이라 부른다. $p \le q$인 정수에서 $\sum_{j=p}^{q}$는 $p \le j \le q$인 정수 $j$의 집합 위의 [[sum-over-a-finite-set|유한집합 위의 합]]이다. 항이 모두 $0$ 이상이면 $\sum_{j \in \mathbb{Z}}$는 [[sum-of-nonnegative-terms-over-a-set|집합 위의 합]]이고 $\infty$일 수 있다. 부호가 섞인 항에는 유한 개의 $j$를 뺀 모든 $j$에서 항이 $0$일 때만 $\sum_{j \in \mathbb{Z}}$를 쓰며, $0$이 아닌 항을 모두 담는 유한집합 위의 합을 뜻한다.

**수치 유량.** 함수 $\mathsf{g} : \mathbb{R}^2 \to \mathbb{R}$가 다음 둘을 만족하면 $\mathsf{g}$를 $F$의 **수치 유량**(numerical flux)이라 한다.

- (가) 모든 실수 $a$에서 $\mathsf{g}(a, a) = F(a)$이다.
- (나) 모든 실수 $\alpha \le \beta$에 대하여 $0$ 이상인 실수 $\Lambda_1$, $\Lambda_2$가 있어, $[\alpha, \beta]$의 모든 $a$, $a'$, $b$, $b'$에서
  $$
  \begin{aligned}
  |\mathsf{g}(a, b) - \mathsf{g}(a', b)| &\le \Lambda_1|a - a'|, \\
  |\mathsf{g}(a, b) - \mathsf{g}(a, b')| &\le \Lambda_2|b - b'|
  \end{aligned}
  $$
  이다.

(나)의 $\Lambda_1$, $\Lambda_2$를 $[\alpha, \beta]$에서의 $\mathsf{g}$의 첫째, 둘째 립시츠 상수라 한다. $\mathsf{g}$는 $r$에 따라 달라도 된다. 다음은 모두 수치 유량이다.

- $F(a)$를 **왼쪽 유량**, $F(b)$를 **오른쪽 유량**이라 한다. 값의 범위에서 $F$가 [[derivative-and-monotonicity|단조증가]]일 때의 왼쪽 유량과 단조감소일 때의 오른쪽 유량을 **상류 유량**(upwind flux)이라 한다.
- $\frac{1}{2}(F(a) + F(b))$를 **중심 유량**이라 한다.
- 실수 $D \ge 0$에 대하여
  $$
  \begin{aligned}
  \mathsf{g}_D(a, b) &= \frac{F(a) + F(b)}{2} \\
  &\quad - D(b - a)
  \end{aligned}
  $$
  를 퍼짐 계수가 $D$인 중심 유량이라 한다. $D = \frac{1}{2r}$인 것을 **랙스–프리드릭스 유량**(Lax–Friedrichs flux)이라 한다.

**유한부피법.** 실수 $u_j^n$($j$는 정수, $n$은 $0$ 이상인 정수)이 모든 $j$, $n$에서
$$
\begin{aligned}
&u_j^{n+1} = u_j^n \\
&\quad - r\bigl(\mathsf{g}(u_j^n, u_{j+1}^n) \\
&\qquad\quad - \mathsf{g}(u_{j-1}^n, u_j^n)\bigr)
\end{aligned}
$$
를 만족하면 $(u_j^n)$을 $\mathsf{g}$의 **격자해**라 한다. $(u_j^0)$을 정하면 격자해는 정확히 하나이다. 특히
$$
u_j^0 = \frac{1}{h}\int_{x_j}^{x_{j+1}} f(x)\,dx
$$
인 격자해를 초깃값이 $f$인 격자해라 하고, $x \in I_j$, $t_n \le t < t_{n+1}$일 때 $u_h(x, t) = u_j^n$인 함수 $u_h$를 그 **수치해**라 한다. 상미분방정식의 한 단계 방법의 수치해는 격자점에서만 정해진 값이고, 여기서는 평면의 함수이다.

**쓸 수 있는 때.** 방정식이 $\partial_2 u + \partial_1(F(u)) = 0$의 꼴이고 초깃값이 유계일 때. 초깃값과 해가 끊겨 있어도 된다.

**절차.**

1. $m \le f \le M$인 $m$, $M$을 잡고 $[m, M]$에서의 $F$의 립시츠 상수 $\Lambda$를 구한다. $F$가 연속미분가능하면 $[m, M]$에서의 $|F'|$의 최댓값이다.
2. 수치 유량을 고른다. $F$가 $[m, M]$에서 단조이면 상류 유량, 아니면 $2D \ge \Lambda$인 $\mathsf{g}_D$가 쓸 만하다.
3. 칸의 너비 $h$를 정하고, **CFL 조건**(Courant–Friedrichs–Lewy condition)
   $$
   r\Lambda \le 1
   $$
   이 성립하게 $\tau = rh$를 정한다. 유량에 따라 더 작은 $r$이 필요하면 그것을 따른다. $\mathsf{g}_D$에서는 $2Dr \le 1$도 지킨다.
4. 칸마다 $f$의 평균 $u_j^0$을 구한다.
5. 걸음마다 먼저 모든 칸의 경계에서 $\mathsf{g}(u_j^n, u_{j+1}^n)$을 구하고, 그다음에 모든 칸의 값을 고친다.
6. 아래 (3)의 합이 그대로인지, 값이 $[m, M]$에 드는지 확인한다. $h$를 반으로 줄여 다시 풀고 견준다.

**안 되는 때.** $F(s) = cs$에서 $|c|r > 1$이면 (5)에 의해 해에 다가가지 않는 자료가 있다. CFL 조건을 지켜도 중심 유량($D = 0$)처럼 값이 범위를 벗어나는 것이 있다. 상류 유량은 $F$가 값의 범위에서 단조가 아니면 정해지지 않는다.

**정리.** $(u_j^n)$은 $\mathsf{g}$의 격자해이다. 다음이 성립한다.

1. (칸마다 상수인 함수) $(v_j)_{j \in \mathbb{Z}}$가 실수의 족이고 $x \in I_j$일 때 $v_h(x) = v_j$라 하자. $v_h$는 상자마다 적분가능하고, $[0, \infty]$에서
   $$
   \begin{aligned}
   \operatorname{TV}(v_h) &= \sum_{j \in \mathbb{Z}} |v_{j+1} - v_j|, \\
   \int_{\mathbb{R}} |v_h| &= h\sum_{j \in \mathbb{Z}} |v_j|
   \end{aligned}
   $$
   이다. $u_h$는 $\{(x, t) \in \mathbb{R}^2 : 0 < t\}$에서 상자마다 적분가능하다.
2. (칸 평균) $g : \mathbb{R} \to \mathbb{R}$도 유계이고 상자마다 적분가능하며, $v_j$, $w_j$가 $I_j$에서의 $f$, $g$의 평균이고 $v_h$는 (1)의 것이라 하자.
   - (i) $m \le f \le M$이면 모든 $j$에서 $m \le v_j \le M$이다. $f \le g$이면 모든 $j$에서 $v_j \le w_j$이다.
   - (ii) $p \le q$이면 $h\sum_{j=p}^{q} |v_j - w_j| \le \int_{x_p}^{x_{q+1}} |f - g|$이다.
   - (iii) $\operatorname{TV}(v_h) \le \operatorname{TV}(f)$이고 $\int_{\mathbb{R}} |v_h - f| \le h\operatorname{TV}(f)$이다.
   - (iv) $R > 0$이면 $h \to 0$일 때 $\int_{-R}^{R} |v_h - f| \to 0$이다.
3. (**이산 보존**)
   - (i) $p \le q$이면
     $$
     \begin{aligned}
     &h\sum_{j=p}^{q} u_j^{n+1} - h\sum_{j=p}^{q} u_j^n \\
     &\quad = \tau\,\mathsf{g}(u_{p-1}^n, u_p^n) \\
     &\qquad - \tau\,\mathsf{g}(u_q^n, u_{q+1}^n)
     \end{aligned}
     $$
     이다.
   - (ii) 실수 $\kappa$가 있어 유한 개의 $j$를 뺀 모든 $j$에서 $u_j^0 = \kappa$이면, 모든 $n$에서도 그렇고 $\sum_{j \in \mathbb{Z}} (u_j^n - \kappa) = \sum_{j \in \mathbb{Z}} (u_j^0 - \kappa)$이다.
   - (iii) (시험함수를 곱한 꼴) $0 \le n_0 < n_1$이 정수이고, $n_0 \le n \le n_1$인 정수 $n$과 정수 $j$마다 실수 $\varphi_j^n$이 정해져 있으며, $n$마다 유한 개의 $j$를 뺀 모든 $j$에서 $\varphi_j^n = 0$이라 하자. 그러면
     $$
     \begin{aligned}
     &h\sum_{j \in \mathbb{Z}} u_j^{n_1}\varphi_j^{n_1} \\
     &= h\sum_{j \in \mathbb{Z}} u_j^{n_0}\varphi_j^{n_0} \\
     &\ + \sum_{n=n_0}^{n_1-1}\sum_{j \in \mathbb{Z}} \Bigl( h\,u_j^n \\
     &\qquad \times \bigl(\varphi_j^{n+1} - \varphi_j^n\bigr) \\
     &\quad + \tau\,\mathsf{g}(u_j^n, u_{j+1}^n) \\
     &\qquad \times \bigl(\varphi_{j+1}^{n+1} - \varphi_j^{n+1}\bigr) \Bigr)
     \end{aligned}
     $$
     이다.
4. (한 걸음에 한 칸)
   - (i) $u_j^n$은 $j - n \le i \le j + n$인 $u_i^0$으로 정해진다. 곧 $(v_j^n)$도 $\mathsf{g}$의 격자해이고 이런 $i$에서 $v_i^0 = u_i^0$이면 $v_j^n = u_j^n$이다. 초깃값이 $f$이면 $u_j^n$은 $[x_{j-n}, x_{j+n+1})$에서의 $f$의 값으로 정해진다.
   - (ii) 모든 $j$에서 $u_j^0 = \kappa$이면 모든 $j$, $n$에서 $u_j^n = \kappa$이다. $\rho \ge 0$이고 $|x| > \rho$인 모든 $x$에서 $f(x) = \kappa$이며 초깃값이 $f$이면, $|x| > \rho + (n + 1)h$인 모든 $x$에서 $u_h(x, t_n) = \kappa$이다.
   - (iii) $v_j^n = u_{j+1}^n$으로 둔 $(v_j^n)$도 격자해이다.
5. (**CFL 조건의 필요성**) $c$가 실수이고 $F(s) = cs$라 하자. $r$이 $|c|r > 1$인 수로 정해져 있고 $t > 0$이라 하자. 매끄러운 함수 $f : \mathbb{R} \to [0, 1]$과 $\delta > 0$이 있어, 유계인 구간 밖에서 $f = 0$이고 다음이 성립한다. $0 < h \le \delta$이고 $\tau = rh$이며 $t = n\tau$인 자연수 $n$이 있으면, $F$의 어느 수치 유량을 쓰더라도 초깃값이 $f$인 수치해는
   $$
   \begin{aligned}
   &\int_{-\delta}^{\delta} |u_h(x, t) - f(x - ct)|\,dx \\
   &\quad = 2\delta
   \end{aligned}
   $$
   를 만족한다. $f(x - ct)$는 초깃값이 $f$인 엔트로피 해이고, 이런 $h$는 얼마든지 작은 것이 있다.
:::

:::english
$F : \mathbb{R} \to \mathbb{R}$ is locally Lipschitz in the sense of the item on entropy solutions and is the flux function of the conservation law $\partial_2 u + \partial_1(F(u)) = 0$. $f : \mathbb{R} \to \mathbb{R}$ is bounded and integrable on every box. Integrability on every box and $\int_{\mathbb{R}}$ are those of the item on the integral over an open set, and $\operatorname{TV}$ is that of the item on the total variation.

**Grid.** $h$ and $\tau$ are positive real numbers and
$$
r = \frac{\tau}{h}
$$
is called the **grid ratio**. The grid ratio used in difference schemes for the heat equation is the time step divided by $h^2$, a different number. For an integer $j$ and an integer $n \ge 0$ put $x_j = jh$, $t_n = n\tau$, $I_j = [x_j, x_{j+1})$, and call $I_j$ a **cell**. For integers $p \le q$, $\sum_{j=p}^{q}$ is the sum over the finite set of integers $j$ with $p \le j \le q$. If all terms are nonnegative, $\sum_{j \in \mathbb{Z}}$ is the sum over a set and may be $\infty$. For terms of mixed sign we use $\sum_{j \in \mathbb{Z}}$ only when the terms vanish for all but finitely many $j$, and it means the sum over a finite set containing all nonzero terms.

**Numerical flux.** A function $\mathsf{g} : \mathbb{R}^2 \to \mathbb{R}$ is called a **numerical flux** for $F$ if it satisfies the following two conditions.

- (a) $\mathsf{g}(a, a) = F(a)$ for every real $a$.
- (b) For all real $\alpha \le \beta$ there are real numbers $\Lambda_1, \Lambda_2 \ge 0$ such that, for all $a$, $a'$, $b$, $b'$ in $[\alpha, \beta]$,
  $$
  \begin{aligned}
  |\mathsf{g}(a, b) - \mathsf{g}(a', b)| &\le \Lambda_1|a - a'|, \\
  |\mathsf{g}(a, b) - \mathsf{g}(a, b')| &\le \Lambda_2|b - b'|.
  \end{aligned}
  $$

The numbers $\Lambda_1$, $\Lambda_2$ in (b) are called a first and a second Lipschitz constant of $\mathsf{g}$ on $[\alpha, \beta]$. $\mathsf{g}$ may depend on $r$. The following are all numerical fluxes.

- $F(a)$ is called the **left flux** and $F(b)$ the **right flux**. The left flux when $F$ is increasing on the range of values, and the right flux when $F$ is decreasing there, are called the **upwind flux**.
- $\frac{1}{2}(F(a) + F(b))$ is called the **central flux**.
- For a real number $D \ge 0$,
  $$
  \begin{aligned}
  \mathsf{g}_D(a, b) &= \frac{F(a) + F(b)}{2} \\
  &\quad - D(b - a)
  \end{aligned}
  $$
  is called the central flux with spreading coefficient $D$. The one with $D = \frac{1}{2r}$ is called the **Lax–Friedrichs flux**.

**Finite volume method.** If real numbers $u_j^n$ ($j$ an integer, $n$ an integer $\ge 0$) satisfy
$$
\begin{aligned}
&u_j^{n+1} = u_j^n \\
&\quad - r\bigl(\mathsf{g}(u_j^n, u_{j+1}^n) \\
&\qquad\quad - \mathsf{g}(u_{j-1}^n, u_j^n)\bigr)
\end{aligned}
$$
for all $j$, $n$, then $(u_j^n)$ is called a **grid solution** for $\mathsf{g}$. Once $(u_j^0)$ is given there is exactly one grid solution. The one with
$$
u_j^0 = \frac{1}{h}\int_{x_j}^{x_{j+1}} f(x)\,dx
$$
is called the grid solution with initial value $f$, and the function $u_h$ with $u_h(x, t) = u_j^n$ for $x \in I_j$, $t_n \le t < t_{n+1}$ is called its **numerical solution**. The numerical solution of a one-step method for an ordinary differential equation consists of values at grid points only; here it is a function on the plane.

**When it applies.** When the equation has the form $\partial_2 u + \partial_1(F(u)) = 0$ and the initial value is bounded. The initial value and the solution may be discontinuous.

**Procedure.**

1. Take $m$, $M$ with $m \le f \le M$ and find a Lipschitz constant $\Lambda$ of $F$ on $[m, M]$. If $F$ is continuously differentiable, this is the maximum of $|F'|$ on $[m, M]$.
2. Choose a numerical flux. The upwind flux is suitable if $F$ is monotone on $[m, M]$; otherwise $\mathsf{g}_D$ with $2D \ge \Lambda$ is.
3. Fix the cell width $h$ and choose $\tau = rh$ so that the **Courant–Friedrichs–Lewy (CFL) condition**
   $$
   r\Lambda \le 1
   $$
   holds. If the flux requires a smaller $r$, follow that. For $\mathsf{g}_D$ also keep $2Dr \le 1$.
4. Compute the average $u_j^0$ of $f$ over each cell.
5. At each step first compute $\mathsf{g}(u_j^n, u_{j+1}^n)$ at all cell boundaries, and then update the values of all cells.
6. Check that the sum in (3) below is unchanged and that the values lie in $[m, M]$. Halve $h$, solve again and compare.

**When it fails.** If $F(s) = cs$ and $|c|r > 1$, then by (5) there are data for which the method does not approach the solution. Even under the CFL condition some fluxes, such as the central flux ($D = 0$), can leave the range of values. The upwind flux is not defined if $F$ is not monotone on the range of values.

**Theorem.** $(u_j^n)$ is a grid solution for $\mathsf{g}$. The following hold.

1. (Functions constant on cells) Let $(v_j)_{j \in \mathbb{Z}}$ be a family of real numbers and let $v_h(x) = v_j$ for $x \in I_j$. Then $v_h$ is integrable on every box, and in $[0, \infty]$
   $$
   \begin{aligned}
   \operatorname{TV}(v_h) &= \sum_{j \in \mathbb{Z}} |v_{j+1} - v_j|, \\
   \int_{\mathbb{R}} |v_h| &= h\sum_{j \in \mathbb{Z}} |v_j|.
   \end{aligned}
   $$
   The function $u_h$ is integrable on every box in $\{(x, t) \in \mathbb{R}^2 : 0 < t\}$.
2. (Cell averages) Let $g : \mathbb{R} \to \mathbb{R}$ also be bounded and integrable on every box, let $v_j$, $w_j$ be the averages of $f$, $g$ over $I_j$, and let $v_h$ be as in (1).
   - (i) If $m \le f \le M$, then $m \le v_j \le M$ for every $j$. If $f \le g$, then $v_j \le w_j$ for every $j$.
   - (ii) If $p \le q$, then $h\sum_{j=p}^{q} |v_j - w_j| \le \int_{x_p}^{x_{q+1}} |f - g|$.
   - (iii) $\operatorname{TV}(v_h) \le \operatorname{TV}(f)$ and $\int_{\mathbb{R}} |v_h - f| \le h\operatorname{TV}(f)$.
   - (iv) If $R > 0$, then $\int_{-R}^{R} |v_h - f| \to 0$ as $h \to 0$.
3. (**Discrete conservation**)
   - (i) If $p \le q$, then
     $$
     \begin{aligned}
     &h\sum_{j=p}^{q} u_j^{n+1} - h\sum_{j=p}^{q} u_j^n \\
     &\quad = \tau\,\mathsf{g}(u_{p-1}^n, u_p^n) \\
     &\qquad - \tau\,\mathsf{g}(u_q^n, u_{q+1}^n).
     \end{aligned}
     $$
   - (ii) If there is a real number $\kappa$ with $u_j^0 = \kappa$ for all but finitely many $j$, then the same holds for every $n$, and $\sum_{j \in \mathbb{Z}} (u_j^n - \kappa) = \sum_{j \in \mathbb{Z}} (u_j^0 - \kappa)$.
   - (iii) (Tested form) Let $0 \le n_0 < n_1$ be integers, let a real number $\varphi_j^n$ be given for every integer $n$ with $n_0 \le n \le n_1$ and every integer $j$, and suppose that for each $n$ we have $\varphi_j^n = 0$ for all but finitely many $j$. Then
     $$
     \begin{aligned}
     &h\sum_{j \in \mathbb{Z}} u_j^{n_1}\varphi_j^{n_1} \\
     &= h\sum_{j \in \mathbb{Z}} u_j^{n_0}\varphi_j^{n_0} \\
     &\ + \sum_{n=n_0}^{n_1-1}\sum_{j \in \mathbb{Z}} \Bigl( h\,u_j^n \\
     &\qquad \times \bigl(\varphi_j^{n+1} - \varphi_j^n\bigr) \\
     &\quad + \tau\,\mathsf{g}(u_j^n, u_{j+1}^n) \\
     &\qquad \times \bigl(\varphi_{j+1}^{n+1} - \varphi_j^{n+1}\bigr) \Bigr).
     \end{aligned}
     $$
4. (One cell per step)
   - (i) $u_j^n$ is determined by the $u_i^0$ with $j - n \le i \le j + n$. That is, if $(v_j^n)$ is also a grid solution for $\mathsf{g}$ and $v_i^0 = u_i^0$ for these $i$, then $v_j^n = u_j^n$. If the initial value is $f$, then $u_j^n$ is determined by the values of $f$ on $[x_{j-n}, x_{j+n+1})$.
   - (ii) If $u_j^0 = \kappa$ for every $j$, then $u_j^n = \kappa$ for all $j$, $n$. If $\rho \ge 0$, $f(x) = \kappa$ for every $x$ with $|x| > \rho$, and the initial value is $f$, then $u_h(x, t_n) = \kappa$ for every $x$ with $|x| > \rho + (n + 1)h$.
   - (iii) The family $(v_j^n)$ with $v_j^n = u_{j+1}^n$ is also a grid solution.
5. (**Necessity of the CFL condition**) Let $c$ be real and $F(s) = cs$. Let $r$ be a fixed number with $|c|r > 1$ and let $t > 0$. There are a smooth function $f : \mathbb{R} \to [0, 1]$, vanishing outside a bounded interval, and $\delta > 0$ with the following property. If $0 < h \le \delta$, $\tau = rh$ and $t = n\tau$ for some natural number $n$, then for every numerical flux for $F$ the numerical solution with initial value $f$ satisfies
   $$
   \begin{aligned}
   &\int_{-\delta}^{\delta} |u_h(x, t) - f(x - ct)|\,dx \\
   &\quad = 2\delta.
   \end{aligned}
   $$
   The function $f(x - ct)$ is the entropy solution with initial value $f$, and there are arbitrarily small such $h$.
:::

## 직관

칸을 물통이라 하고 $u_j^n$을 물통에 든 물의 높이라고 합시다. 이웃한 물통 사이에는 관이 하나씩 있고, 시간 $\tau$ 동안 그 관으로 $\tau\,\mathsf{g}$만큼의 물이 오른쪽으로 흐릅니다. 점화식은 새 물의 양이 옛 양에 왼쪽 관으로 들어온 양을 더하고 오른쪽 관으로 나간 양을 뺀 것이라는 말입니다. 한 물통에서 나간 물은 모두 옆 물통으로 들어가므로 전체의 양은 바뀌지 않습니다. 이것이 (3)입니다.

보존법칙의 해도 이 셈을 정확히 따릅니다. 해의 칸 평균이 시간 $\tau$ 동안 바뀌는 만큼은 칸의 두 경계를 지난 유량의 적분의 차이입니다. 유한부피법이 어림하는 것은 그 유량뿐입니다. 경계의 양쪽 평균 $a$, $b$만 알고 있을 때 경계를 지나는 유량을 얼마로 볼지 정하는 규칙이 $\mathsf{g}(a, b)$이고, 두 값이 같으면 $F(a)$여야 한다는 것이 (가)입니다.

CFL 조건은 소식이 전해지는 빠르기에 관한 조건입니다. 격자에서는 한 걸음에 한 칸, 곧 시간 $\tau$에 거리 $h$까지만 소식이 전해집니다. 방정식에서는 시간 $\tau$에 거리 $\Lambda\tau$까지 갈 수 있습니다. $\Lambda\tau > h$이면 방정식이 이미 들은 소식을 격자는 듣지 못할 수 있습니다. 듣지 못한 것을 수치 유량을 잘 골라 메울 수는 없다는 것이 (5)입니다.

## 왜 올바른가

수치 유량의 보기가 (나)를 만족하는 것은 $F$가 국소 립시츠이기 때문이다. $\Lambda$가 $[\alpha, \beta]$에서의 $F$의 립시츠 상수이면 왼쪽 유량에서는 $(\Lambda, 0)$, 오른쪽 유량에서는 $(0, \Lambda)$, $\mathsf{g}_D$에서는 둘 다 $\frac{1}{2}\Lambda + D$를 쓸 수 있다. 격자해가 정확히 하나라는 것은 $\mathbb{Z}$ 위의 실함수의 집합에서 [[recursion-theorem|재귀 정리]]를 쓴 것이다. 걸음의 번호가 $0$에서 시작하므로 번호를 하나 옮겨 쓴다.

**(1)의 증명.** 점 $jh$ 전체의 집합을 $N$이라 하면, 유계인 구간과 $N$의 교집합은 유한집합이고 $\mathbb{R} - N$은 열린집합이며 $v_h$는 그 위에서 연속이고 유계인 구간마다 유계이다. [[integral-on-an-open-set|열린집합 위의 적분]]의 (2)의 (ii)와 (6)의 (i), (iii)에 의해 $v_h$는 상자마다 적분가능하다. $u_h$에는 $N$ 대신 직선 $x = jh$와 $t = n\tau$ 전체를 쓴다. 상자 하나와 만나는 직선은 유한 개이므로 같은 논법이 통한다.

$y_0 < \cdots < y_l$이 실수이고 $y_i \in I_{k_i}$라 하자. $k_0 \le \cdots \le k_l$이고
$$
\begin{aligned}
&|v_h(y_i) - v_h(y_{i-1})| \\
&\quad \le \sum_{k_{i-1} \le j < k_i} |v_{j+1} - v_j|
\end{aligned}
$$
이다. $i$가 다르면 오른쪽의 $j$의 범위가 겹치지 않으므로, $i$에 대하여 더한 것은 $\sum_{j \in \mathbb{Z}} |v_{j+1} - v_j|$ 이하이다. 거꾸로 $y_i$를 $x_p, x_{p+1}, \dots, x_{q+1}$로 잡으면 $\sum_{j=p}^{q} |v_{j+1} - v_j| \le \operatorname{TV}(v_h)$이고, $\mathbb{Z}$의 모든 유한 부분집합은 이런 범위에 포함된다. 그래서 첫째 등식이 성립한다. 자연수 $K$에 대하여 $\int_{-Kh}^{Kh} |v_h| = h\sum_{j=-K}^{K-1} |v_j|$이고, $K \to \infty$일 때 왼쪽은 열린집합 위의 적분의 (3)의 (i)에 의해 $\int_{\mathbb{R}} |v_h|$로, 오른쪽은 같은 까닭으로 $h\sum_{j \in \mathbb{Z}} |v_j|$로 간다.

**(2)의 증명.** (i)은 [[riemann-integral|리만 적분]]의 범위와 단조이고, (ii)는 $h|v_j - w_j| \le \int_{x_j}^{x_{j+1}} |f - g|$를 더한 것이다.

(iii) $\operatorname{TV}(f) < \infty$라 하자. 그렇지 않으면 오른쪽이 $\infty$이다. $p \le q$이면
$$
\begin{aligned}
&\sum_{j=p}^{q} |v_{j+1} - v_j| \\
&\le \frac{1}{h}\int_0^h \sum_{j=p}^{q} \bigl|f(x_{j+1} + s) \\
&\qquad\qquad - f(x_j + s)\bigr|\,ds \\
&\le \operatorname{TV}(f)
\end{aligned}
$$
이므로 (1)에 의해 첫째 부등식이 성립한다. $I_j$의 점 $x$에서 $v_j$와 $f(x)$는 모두 $[x_j, x_{j+1}]$에서의 $f$의 하한과 상한 사이에 있으므로 $|v_j - f(x)| \le \operatorname{TV}(f; [x_j, x_{j+1}])$이다. 이것을 적분해 더하면 [[total-variation-on-the-line|함수의 전변동]]의 (1)의 (iii)에 의해 모든 $p \le q$에서
$$
\begin{aligned}
&\int_{x_p}^{x_{q+1}} |v_h - f| \\
&\quad \le h\operatorname{TV}(f; [x_p, x_{q+1}]) \\
&\quad \le h\operatorname{TV}(f)
\end{aligned}
$$
이다. $p \to -\infty$, $q \to \infty$로 보낸다.

(iv) $h \le 1$이라 하고 $J = [-R - 1, R + 1]$로 둔다. $J$의 두 끝과 $J$에 드는 점 $x_j$로 된 $J$의 분할을 $P$라 하면 그 작은 구간의 길이는 $h$ 이하이다. $[-R, R]$과 만나는 칸은 $J$에 포함되고, 그 칸에서 $|v_h - f|$는 칸의 닫힌구간에서의 $f$의 상한과 하한의 차 이하이다. 따라서 $\int_{-R}^{R} |v_h - f| \le U(P, f) - L(P, f)$이고, [[darboux-sums-and-mesh|다르부 합과 메시]]의 (4)에 의해 $h \to 0$일 때 오른쪽이 $0$으로 간다.

**(3)의 증명.** $g_j^n = \mathsf{g}(u_j^n, u_{j+1}^n)$으로 쓰면 $h\,u_j^{n+1} = h\,u_j^n - \tau(g_j^n - g_{j-1}^n)$이다. (i)은 이것을 $p \le j \le q$에서 더한 [[telescoping-sum|망원 합]]이다. (ii) $u_{j-1}^n = u_j^n = u_{j+1}^n = \kappa$이면 (가)에 의해 $u_j^{n+1} = \kappa - r(F(\kappa) - F(\kappa)) = \kappa$이므로, $n$에 대한 귀납으로 첫째 결론이 나온다. $p$를 충분히 작게, $q$를 충분히 크게 잡으면 (i)의 오른쪽은 $\tau F(\kappa) - \tau F(\kappa) = 0$이다.

(iii) 위의 식에 $\varphi_j^{n+1}$을 곱해 $j$에 대하여 더한다. $0$이 아닌 항이 유한 개이므로 번호를 하나 옮겨
$$
\begin{aligned}
&-\sum_{j \in \mathbb{Z}} (g_j^n - g_{j-1}^n)\varphi_j^{n+1} \\
&\quad = \sum_{j \in \mathbb{Z}} g_j^n\bigl(\varphi_{j+1}^{n+1} - \varphi_j^{n+1}\bigr)
\end{aligned}
$$
를 얻는다. 또 $u_j^n\varphi_j^{n+1} = u_j^n\varphi_j^n + u_j^n(\varphi_j^{n+1} - \varphi_j^n)$이다. 이렇게 얻은 식을 $n_0 \le n < n_1$에서 더하면 $h\sum_j u_j^n\varphi_j^n$의 차가 망원 합이 되어 결론이 나온다.

**(4)의 증명.** (i) $n = 0$이면 분명하다. $n$에서 성립한다고 하자. $u_j^{n+1}$은 $u_{j-1}^n$, $u_j^n$, $u_{j+1}^n$으로 정해지고, 이들은 귀납 가정에 의해 $j - 1 - n \le i \le j + 1 + n$인 $u_i^0$으로 정해진다. 이런 $u_i^0$은 $[x_{j-n-1}, x_{j+n+2})$에서의 $f$의 값으로 정해진다. (ii) 첫 문장은 (3)의 (ii)의 계산이다. $x \in I_j$이고 $|x| > \rho + (n + 1)h$이면 $[x_{j-n}, x_{j+n+1})$의 점은 $x$에서 거리 $(n + 1)h$ 이하에 있으므로 절댓값이 $\rho$보다 크다. 거기서 $f = \kappa$이므로 (i)에 의해 $u_j^n$은 초깃값이 상수 $\kappa$인 격자해의 값과 같다. (iii)은 점화식의 $j$를 $j + 1$로 바꾼 것이다.

**(5)의 증명.** $\delta = \frac{1}{4}\bigl(|c|t - \frac{t}{r}\bigr)$로 둔다. $|c|r > 1$이므로 $\delta > 0$이다. [[smooth-bump-functions|범프 함수]]의 (2)에 의해 $|x + ct| \le \delta$이면 $f(x) = 1$, $|x + ct| \ge 2\delta$이면 $f(x) = 0$인 매끄러운 함수 $f : \mathbb{R} \to [0, 1]$이 있다. $|x| \le \delta$이면 $|(x - ct) + ct| \le \delta$이므로 $f(x - ct) = 1$이다.

$h \le \delta$이고 $t = n\tau$이면 $nh = \frac{t}{r}$이다. $|x| \le \delta$이고 $x \in I_j$라 하자. $[x_{j-n}, x_{j+n+1})$의 점 $y$는 $|y - x| \le (n + 1)h$를 만족하므로
$$
\begin{aligned}
|y| &\le \delta + h + \frac{t}{r} \\
&\le 2\delta + \frac{t}{r} = |c|t - 2\delta
\end{aligned}
$$
이다. 따라서 $|y + ct| \ge |c|t - |y| \ge 2\delta$이고 $f(y) = 0$이다. (4)의 (i)과 (ii)에 의해 $u_h(x, t) = 0$이다. 그래서 적분은 $[-\delta, \delta]$에서의 $1$의 적분 $2\delta$이다. $\tau = rh$와 $t = n\tau$를 만족하는 $h$는 $\frac{t}{rn}$이므로 $n$을 키우면 얼마든지 작아진다.

$f(x - ct)$는 [[transport-equation|수송방정식]]의 (2)에 의해 연속미분가능한 해이고 유계이므로, 엔트로피 짝과 엔트로피 해의 (4)에 의해 초깃값이 $f$인 엔트로피 해이다.

## 예시와 반례

:::example[처음부터 끝까지: 버거스 방정식의 덩어리]
$F(s) = \frac{1}{2}s^2$이고 $f$가 $[0, 1)$에서 $1$, 나머지에서 $0$이라 합시다. $h = \frac{1}{2}$인 거친 격자에서 $t = \frac{1}{2}$까지 풉니다.

**단계 1, 2.** $0 \le f \le 1$이고 $F'(s) = s$이므로 $\Lambda = 1$입니다. $[0, 1]$에서 $F$가 단조증가이므로 왼쪽 유량 $\mathsf{g}(a, b) = \frac{1}{2}a^2$을 씁니다.

**단계 3.** $r = \frac{1}{2}$로 잡으면 $r\Lambda \le 1$이고 $\tau = \frac{1}{4}$입니다. 점화식은
$$
\begin{aligned}
&u_j^{n+1} = u_j^n \\
&\quad - \frac{(u_j^n)^2 - (u_{j-1}^n)^2}{4}
\end{aligned}
$$
입니다.

**단계 4, 5.** $u_0^0 = u_1^0 = 1$이고 나머지는 $0$입니다. 두 걸음의 값은 다음과 같습니다.

| $j$ | $0$ | $1$ | $2$ | $3$ | 합 |
|---|---|---|---|---|---|
| $n = 0$ | $1$ | $1$ | $0$ | $0$ | $2$ |
| $n = 1$ | $\frac{3}{4}$ | $1$ | $\frac{1}{4}$ | $0$ | $2$ |
| $n = 2$ | $\frac{39}{64}$ | $\frac{57}{64}$ | $\frac{31}{64}$ | $\frac{1}{64}$ | $2$ |

예를 들어 $u_2^2 = \frac{1}{4} - \frac{1}{4}\bigl(\frac{1}{16} - 1\bigr) = \frac{31}{64}$입니다.

**단계 6.** 합은 늘 $2$이고 값은 $[0, 1]$에 듭니다. $t = \frac{1}{2}$에서의 엔트로피 해는 $0 \le x < \frac{1}{2}$에서 $2x$, $\frac{1}{2} \le x < \frac{5}{4}$에서 $1$, 나머지에서 $0$입니다. 그 칸 평균은 $\frac{1}{2}, 1, \frac{1}{2}, 0$이고, 표의 마지막 줄과의 차이는 $\frac{7}{64}$ 이하입니다. $t = 1$까지 풀어 해와의 차의 적분을 구하면 $h = \frac{1}{4}, \frac{1}{8}, \frac{1}{16}, \frac{1}{32}$일 때 차례로 약 $0.264$, $0.161$, $0.095$, $0.055$입니다.
:::

:::example[랙스–프리드릭스 유량의 점화식]
$D = \frac{1}{2r}$이면 점화식에서 $u_j^n$이 지워집니다.
$$
\begin{aligned}
&u_j^{n+1} = \frac{u_{j-1}^n + u_{j+1}^n}{2} \\
&\quad - \frac{r}{2}\bigl(F(u_{j+1}^n) - F(u_{j-1}^n)\bigr)
\end{aligned}
$$
두 이웃의 평균에서 시작해 유량의 차이로 고치는 방법입니다. $F$가 단조인지 묻지 않고 $F$의 값만 쓰므로 어떤 유량함수에도 그대로 적을 수 있습니다. $r = \frac{1}{10}$이고 $F$가 상수이면 해는 움직이지 않는데도 값은 걸음마다 두 이웃의 평균으로 바뀝니다. $r$이 작으면 $D$가 커서 많이 퍼집니다.
:::

:::counterexample[안정하지 않은 중심 유량]
버거스 방정식에서 $j \le -1$이면 $u_j^0 = 1$, $j \ge 0$이면 $u_j^0 = 0$이라 하고 $r = 1$로 둡시다. 값의 범위가 $[0, 1]$이므로 $r\Lambda = 1$이고 CFL 조건이 성립합니다. 중심 유량 $\mathsf{g}(a, b) = \frac{1}{4}(a^2 + b^2)$을 쓰면 $\mathsf{g}(1, 1) = \frac{1}{2}$, $\mathsf{g}(1, 0) = \frac{1}{4}$이므로
$$
u_{-1}^1 = 1 - \Bigl(\frac{1}{4} - \frac{1}{2}\Bigr) = \frac{5}{4}
$$
입니다. 해의 값은 $0$과 $1$뿐인데 한 걸음 만에 $1$을 넘었습니다. 이산 보존은 이때도 성립합니다. 보존한다는 것과 값이 범위에 머문다는 것은 다른 성질입니다.
:::

:::counterexample[두 칸을 건너뛰어야 하는 수송]
$F(s) = s$이고 $r = 2$이면 해는 한 걸음에 두 칸을 갑니다. $u_0^0 = 1$이고 나머지가 $0$이면 한 걸음 뒤의 해는 칸 $I_2$에서 $1$이지만, (4)의 (ii)의 계산에서 보듯 세 점 $u_1^0$, $u_2^0$, $u_3^0$이 모두 $0$이므로 어느 수치 유량을 쓰더라도 $u_2^1 = 0$입니다. 이 자료는 $h$마다 다릅니다. (5)는 자료를 하나로 정해 놓아도 같은 일이 생긴다는 것을 말합니다.
:::

## 확인 질문

:::check[$F(s) = cs$이고 $c > 0$이며 $cr = 1$일 때, 랙스–프리드릭스 유량은 무엇을 내놓는가?]
$\frac{r}{2}\bigl(cu_{j+1}^n - cu_{j-1}^n\bigr) = \frac{1}{2}(u_{j+1}^n - u_{j-1}^n)$이므로 $u_j^{n+1} = u_{j-1}^n$입니다. 한 걸음에 한 칸씩 옮길 뿐이므로 해의 칸 평균과 정확히 같습니다.
:::

:::check[$f$가 $0 \le x < 1$에서 $3$, 나머지에서 $0$이고 $F(s) = s(1 - s)$이다. $h = \frac{1}{10}$인 격자에서 백 걸음 뒤의 $h\sum_{j \in \mathbb{Z}} u_j^{100}$은 얼마인가?]
$3$입니다. $h\sum_{j \in \mathbb{Z}} u_j^0 = \int_0^1 3\,dx = 3$이고 (3)의 (ii)에서 $\kappa = 0$으로 둔 것입니다. 수치 유량이나 $r$을 잘못 골라 값이 엉터리가 되어도 이 합은 $3$입니다. 그래서 합의 확인만으로 계산이 옳다고 말할 수 없습니다.
:::

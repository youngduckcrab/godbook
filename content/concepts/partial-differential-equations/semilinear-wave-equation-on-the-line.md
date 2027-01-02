---
title: 1차원 반선형 파동방정식의 국소 존재
title_en: Local Existence for Semilinear Wave Equations on the Line
aliases: [반선형 파동방정식, 반선형 파동방정식의 최대 존재 시각, 사인–고르돈 방정식, semilinear wave equation, maximal existence time, blow-up alternative, sine-Gordon equation]
kind: theorem
field: partial-differential-equations
msc: ["35L71", "35L05", "35A01"]
level: grad
summary: "힘이 변위의 연속미분가능한 함수로 정해지는 1차원 파동방정식은 유계인 자료에서 짧은 시간 동안 해를 정확히 하나 갖고, 해의 값은 속력 c 로만 전해진다. 해가 유한한 시각까지만 있다면 그 까닭은 해의 값이 유계가 아니게 되는 것뿐이고, 힘이 전체에서 립시츠이면 해는 모든 시각에 있다."
requires: [wave-equation-in-several-dimensions, finite-propagation-speed-of-waves, inhomogeneous-wave-equation, dalembert-formula, derivative-of-duhamel-integral, space-of-bounded-functions-is-banach, closed-subset-of-complete-space, contraction-mapping, banach-fixed-point-theorem, continuously-differentiable, continuous-on-compact-is-uniformly-continuous, mean-value-theorem, fundamental-theorem-of-calculus-second-form, chain-rule, vibrating-string, interval, integrals-of-real-rational-functions, trigonometric-addition-formulas, smooth-bump-functions]
proof: full
sources:
  - ref: miao-zheng-nonlinear-wave-dynamics
    loc: "1절, Definition 1.1 (p.2–3), 식 (1.6) (p.3), Definition 1.3 (p.3); 1.3절 Finite speed of propagation, Lemma 1.9 (pp.6–7)"
    checked: original
    note: "출처는 전체 공간의 방정식 ∂_tt u − Δu = μ|u|^{p−1}u 에서 고전적 해를 두 번 연속미분가능한 해로, 강한 해를 뒤아멜의 식 (1.6)을 만족하는 함수로 정하고, 짧은 시간의 존재와 유일성을 Definition 1.3 으로 정의한다. 진술의 틀은 이 정의들에서 왔다. Lemma 1.9 는 거듭제곱 꼴의 힘에서 공 안의 자료가 같은 두 해가 시간에 따라 줄어드는 공 안에서 같다는 것이고, 증명 없이 적혀 있다. (2)의 (i)과 같은 꼴이다. 공간이 한 차원이고 힘이 일반의 F(u) 인 (1)–(5)와 그 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$c$는 양의 실수이고 $F : \mathbb{R} \to \mathbb{R}$는 [[continuously-differentiable|연속미분가능]]하다. 점 $(x, t) \in \mathbb{R}^2$에서 $\partial_x = \partial_1$, $\partial_t = \partial_2$로 쓴다. 방정식
$$
\partial_t\partial_tu = c^2\,\partial_x\partial_xu + F(u) \quad (\ast)
$$
를 1차원의 **반선형 파동방정식**(semilinear wave equation)이라 한다. $U \subseteq \mathbb{R}$가 공집합이 아닌 열린집합이고 $I$가 점을 둘 이상 갖는 [[interval|구간]]일 때, $U \times I$에서 $(\ast)$의 해는 $(x, t)$에서의 값이 $F(u(x, t))$인 함수를 외력으로 보았을 때의 해이다. 해와 초깃값 $u(\cdot, 0)$, $\partial_tu(\cdot, 0)$은 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]에서 $n = 1$로 둔 것이다.

$f : \mathbb{R} \to \mathbb{R}$는 두 번, $g : \mathbb{R} \to \mathbb{R}$는 한 번 연속미분가능하고 $f$, $f'$, $g$는 유계라 하자. $M, N \ge 0$은 모든 $x$에서 $|f(x)| \le M$, $|g(x)| \le N$인 실수이다. 다음이 성립한다. (2)에서는 $f$, $g$와 그 유계 조건을 쓰지 않는다.

1. (**짧은 시간의 존재**) $|s| \le M + 1$에서 $|F(s)|$와 $|F'(s)|$의 최댓값을 차례로 $K$, $L$이라 하고, $T > 0$이
   $$
   TN + \frac{T^2}{2}K \le 1, \qquad T^2L \le 1
   $$
   을 만족한다고 하자. 그러면 $\mathbb{R} \times [0, T]$에서 $(\ast)$의 해이고 초깃값이 $f$, $g$인 $u$가 정확히 하나 있다. 이 $u$는 $|u| \le M + 1$을 만족한다.
2. (**유한한 전파 속도와 유일성**) $I$는 $0$을 원소로 갖는다고 하자.
   - (i) $p \in \mathbb{R}$, $t_0 > 0$, $[p - ct_0, p + ct_0] \subseteq U$, $[0, t_0] \subseteq I$라 하자. $u_1$, $u_2$가 $U \times I$에서 $(\ast)$의 해이고 $|x - p| < ct_0$인 모든 $x$에서 두 해의 초깃값이 같으면, $0 \le t \le t_0$이고 $|x - p| \le c(t_0 - t)$인 모든 $(x, t)$에서 $u_1(x, t) = u_2(x, t)$이다.
   - (ii) $\mathbb{R} \times I$에서 $(\ast)$의 해인 두 함수의 초깃값이 같으면 두 함수는 같다. 해의 크기에는 아무 조건도 없다.
   - (iii) $F(0) = 0$이고 $R \ge 0$이며 $u$가 $\mathbb{R} \times I$에서 $(\ast)$의 해라 하자. $|x| > R$인 모든 $x$에서 초깃값이 모두 $0$이면, $t \in I$이고 $|x| \ge R + c|t|$인 모든 $(x, t)$에서 $u(x, t) = 0$이다.
3. (**최대 존재 시각**) $\mathbb{R} \times [0, T]$에서 $(\ast)$의 해이고 유계이며 초깃값이 $f$, $g$인 함수가 있는 $T > 0$ 전체의 상한을 $T^* \in (0, \infty]$라 하자.
   - (i) $\mathbb{R} \times [0, T^*)$에서 $(\ast)$의 해이고 초깃값이 $f$, $g$인 $u$가 정확히 하나 있다. $0 < T < T^*$이면 $u$는 $\mathbb{R} \times [0, T]$에서 유계이다.
   - (ii) $T^* < \infty$이면 $u$는 $\mathbb{R} \times [0, T^*)$에서 유계가 아니다.
   - (iii) $f$와 $g$가 공통의 양수 주기를 갖거나, $F(0) = 0$이고 $f$, $g$가 어떤 닫힌구간 밖에서 $0$이라 하자. 그러면 $T > 0$일 때 초깃값이 $f$, $g$인 $(\ast)$의 해가 $\mathbb{R} \times [0, T]$에서 있는 것은 정확히 $T < T^*$일 때이다.

   $T^*$를 $f$, $g$의 **최대 존재 시각**(maximal existence time)이라 하고, $T^* < \infty$이면 해가 유한한 시각에 **폭발한다**(blow up)고 한다.
4. (**립시츠인 힘**) 실수 $\Lambda \ge 0$이 있어 모든 실수 $r$, $s$에서 $|F(r) - F(s)| \le \Lambda|r - s|$이면 $T^* = \infty$이다.
5. (**대칭과 구간의 문제**) $u$는 (3)의 (i)의 것이다.
   - (i) $b > 0$이고 모든 $x$에서 $f(x + b) = f(x)$, $g(x + b) = g(x)$이면 $u(x + b, t) = u(x, t)$이다. $F$가 홀함수이고 $a \in \mathbb{R}$이며 모든 $x$에서 $f(2a - x) = -f(x)$, $g(2a - x) = -g(x)$이면 $u(2a - x, t) = -u(x, t)$이고 $u(a, t) = 0$이다.
   - (ii) $F$가 홀함수이고 $\ell > 0$이라 하자. $f_0 : [0, \ell] \to \mathbb{R}$가 두 번, $g_0 : [0, \ell] \to \mathbb{R}$가 한 번 연속미분가능하고 $x = 0$과 $x = \ell$에서 $f_0$, $f_0''$, $g_0$의 값이 모두 $0$이라 하자. $f$, $g$가 $f_0$, $g_0$의 [[vibrating-string|홀인 2ℓ-주기 연장]]이면 $f$, $g$는 위의 가정을 모두 만족하고, $0 \le t < T^*$에서
     $$
     u(0, t) = u(\ell, t) = 0
     $$
     이다. $T^* < \infty$이면 $u$는 $[0, \ell] \times [0, T^*)$에서 유계가 아니다.
:::

:::english
Let $c$ be a positive real number and $F : \mathbb{R} \to \mathbb{R}$ continuously differentiable. Write $\partial_x = \partial_1$, $\partial_t = \partial_2$ at points $(x, t) \in \mathbb{R}^2$. The equation
$$
\partial_t\partial_tu = c^2\,\partial_x\partial_xu + F(u) \quad (\ast)
$$
is called a **semilinear wave equation** in one space dimension. If $U \subseteq \mathbb{R}$ is a non-empty open set and $I$ an interval with at least two points, a solution of $(\ast)$ on $U \times I$ is a solution in the sense of the wave equation in several dimensions with $n = 1$, where the function with value $F(u(x, t))$ at $(x, t)$ is regarded as the forcing term. Initial data $u(\cdot, 0)$, $\partial_tu(\cdot, 0)$ are understood in the same sense.

Let $f : \mathbb{R} \to \mathbb{R}$ be twice and $g : \mathbb{R} \to \mathbb{R}$ once continuously differentiable, with $f$, $f'$, $g$ bounded. Let $M, N \ge 0$ be real numbers with $|f(x)| \le M$ and $|g(x)| \le N$ for all $x$. Then the following hold. Part (2) does not use $f$, $g$ or their bounds.

1. (**Existence for a short time**) Let $K$ and $L$ be the maxima of $|F(s)|$ and $|F'(s)|$ over $|s| \le M + 1$, and let $T > 0$ satisfy
   $$
   TN + \frac{T^2}{2}K \le 1, \qquad T^2L \le 1.
   $$
   Then there is exactly one solution $u$ of $(\ast)$ on $\mathbb{R} \times [0, T]$ with initial data $f$, $g$. It satisfies $|u| \le M + 1$.
2. (**Finite speed of propagation and uniqueness**) Let $I$ contain $0$.
   - (i) Let $p \in \mathbb{R}$, $t_0 > 0$, $[p - ct_0, p + ct_0] \subseteq U$ and $[0, t_0] \subseteq I$. If $u_1$, $u_2$ are solutions of $(\ast)$ on $U \times I$ whose initial data agree at every $x$ with $|x - p| < ct_0$, then $u_1(x, t) = u_2(x, t)$ whenever $0 \le t \le t_0$ and $|x - p| \le c(t_0 - t)$.
   - (ii) Two solutions of $(\ast)$ on $\mathbb{R} \times I$ with the same initial data are equal. No condition is put on the size of the solutions.
   - (iii) Let $F(0) = 0$, $R \ge 0$, and let $u$ be a solution of $(\ast)$ on $\mathbb{R} \times I$. If both initial data vanish at every $x$ with $|x| > R$, then $u(x, t) = 0$ whenever $t \in I$ and $|x| \ge R + c|t|$.
3. (**Maximal existence time**) Let $T^* \in (0, \infty]$ be the supremum of all $T > 0$ for which there is a bounded solution of $(\ast)$ on $\mathbb{R} \times [0, T]$ with initial data $f$, $g$.
   - (i) There is exactly one solution $u$ of $(\ast)$ on $\mathbb{R} \times [0, T^*)$ with initial data $f$, $g$. If $0 < T < T^*$, then $u$ is bounded on $\mathbb{R} \times [0, T]$.
   - (ii) If $T^* < \infty$, then $u$ is unbounded on $\mathbb{R} \times [0, T^*)$.
   - (iii) Suppose that $f$ and $g$ have a common positive period, or that $F(0) = 0$ and $f$, $g$ vanish outside some closed interval. Then, for $T > 0$, a solution of $(\ast)$ on $\mathbb{R} \times [0, T]$ with initial data $f$, $g$ exists exactly when $T < T^*$.

   We call $T^*$ the **maximal existence time** of $f$, $g$, and if $T^* < \infty$ we say that the solution **blows up** in finite time.
4. (**Lipschitz forces**) If there is a real $\Lambda \ge 0$ with $|F(r) - F(s)| \le \Lambda|r - s|$ for all real $r$, $s$, then $T^* = \infty$.
5. (**Symmetry and the problem on an interval**) Let $u$ be as in (3)(i).
   - (i) If $b > 0$ and $f(x + b) = f(x)$, $g(x + b) = g(x)$ for all $x$, then $u(x + b, t) = u(x, t)$. If $F$ is odd, $a \in \mathbb{R}$, and $f(2a - x) = -f(x)$, $g(2a - x) = -g(x)$ for all $x$, then $u(2a - x, t) = -u(x, t)$ and $u(a, t) = 0$.
   - (ii) Let $F$ be odd and $\ell > 0$. Let $f_0 : [0, \ell] \to \mathbb{R}$ be twice and $g_0 : [0, \ell] \to \mathbb{R}$ once continuously differentiable, and let $f_0$, $f_0''$, $g_0$ all vanish at $x = 0$ and $x = \ell$. If $f$, $g$ are the odd $2\ell$-periodic extensions of $f_0$, $g_0$, then $f$, $g$ satisfy all the assumptions above, and for $0 \le t < T^*$
     $$
     u(0, t) = u(\ell, t) = 0.
     $$
     If $T^* < \infty$, then $u$ is unbounded on $[0, \ell] \times [0, T^*)$.
:::

## 직관

지금까지의 외력 $h(x, t)$는 미리 주어진 함수였습니다. 이제는 힘이 줄의 위치 $u$에 따라 정해집니다. 진자를 줄줄이 이은 사슬이라면 각 진자에 걸리는 힘은 기울어진 각의 사인에 비례합니다. 힘을 알려면 해를 알아야 하고, 해를 알려면 힘을 알아야 하는 셈입니다.

이 고리를 푸는 방법은 어림을 되풀이하는 것입니다. 아무 함수 $u$에서 힘 $F(u)$를 계산하고, 그 힘을 외력으로 하는 방정식을 달랑베르 식으로 풉니다. 나온 함수로 다시 힘을 계산합니다. 두 번 적분하는 사이에 시간 $T$가 두 번 곱해지므로, $T$가 작으면 두 어림의 차가 걸음마다 절반 이하로 줄어 한 함수로 모입니다.

이 걸음을 되풀이하면 해를 더 늦은 시각까지 이을 수 있습니다. 한 걸음에 갈 수 있는 시간은 지금 해의 크기와 속도의 크기로 정해집니다. 해의 값이 눌려 있으면 힘도 눌려 있고, 힘의 적분인 속도도 눌려 있습니다. 그래서 해가 어떤 시각을 넘지 못한다면 해의 값이 얼마든지 커졌다는 뜻입니다.

## 증명

:::idea
달랑베르 식에 힘의 이중적분을 더하는 사상을 유계인 연속함수의 공간의 닫힌 공에서 생각하고 축소 사상임을 보인다. 고정점은 처음에는 연속일 뿐이지만, 연속인 외력의 이중적분은 한 번 미분할 수 있으므로 매끄러움이 한 단계씩 올라간다. 유일성은 두 해의 차가 연속인 계수를 가진 선형 방정식의 해라는 데서 나온다.
:::

:::hint
$F(u_1) - F(u_2)$를 $q \cdot (u_1 - u_2)$로 쓰고 $q$가 연속임을 확인한다. 그러면 낮은 차수의 항이 있는 방정식의 의존 영역을 쓸 수 있다.
:::

:::hint
$T^* < \infty$인데 $u$가 유계라고 하자. (1)의 시간은 자료의 크기만으로 정해지므로, $T^*$에 아주 가까운 시각에서 다시 출발하면 $T^*$를 넘는다.
:::

:::proof
**연속인 외력.** $T > 0$이고 $h : \mathbb{R} \times [0, T] \to \mathbb{R}$가 연속이라 하자. $x \in \mathbb{R}$, $\tau, s \in [0, T]$에서
$$
\begin{aligned}
P(x, \tau, s) &= \frac{1}{2c}\int_{x - c\tau}^{x + c\tau} h(y, s)\,dy \\
&= \frac{\tau}{2}\int_{-1}^{1} h(x + c\tau\theta, s)\,d\theta
\end{aligned}
$$
로 두고
$$
w_h(x, t) = \int_0^t P(x, t - s, s)\,ds
$$
라 하자. $h$는 콤팩트 집합 위에서 [[continuous-on-compact-is-uniformly-continuous|고르게 연속]]이므로 둘째 식에서 $P$는 연속이고, 첫 식과 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리]]의 (4)에서 $P$는 $x$와 $\tau$로 미분할 수 있으며 그 미분계수는 연속함수
$$
\begin{aligned}
&\tfrac{1}{2c}\bigl(h(x + c\tau, s) - h(x - c\tau, s)\bigr), \\
&\tfrac{1}{2}\bigl(h(x + c\tau, s) + h(x - c\tau, s)\bigr)
\end{aligned}
$$
이다. $P(x, 0, s) = 0$이므로 [[derivative-of-duhamel-integral|뒤아멜 적분의 미분]]의 (1)–(3)에 의해 $w_h$는 연속이고, $x$와 $t$로 미분할 수 있으며 미분계수는 $\mathbb{R} \times [0, T]$에서 연속이다. $|h| \le H$이면 $|P(x, \tau, s)| \le \tau H$이므로
$$
|w_h(x, t)| \le \int_0^t (t - s)H\,ds = \frac{t^2}{2}H
$$
이다. 이 사실을 (가)라 하자.

$h$가 $x$로도 미분할 수 있고 그 미분계수가 $\mathbb{R} \times [0, T]$에서 연속이면 $w_h$는 [[inhomogeneous-wave-equation|비동차 파동방정식]]의 $w$이고, 그 항목의 (1)에 의해 $w_h$는 외력이 $h$이고 초깃값이 $0$, $0$인 해이다. 그 (1)의 (ii)가 해의 뜻의 (나)를 준다. 이 사실을 (나)라 하자.

**2의 증명.** (i) $w = u_1 - u_2$는 $U \times I$에서 외력이 $F(u_1) - F(u_2)$인 해이다.
$$
q(x, t) = \int_0^1 F'\bigl(u_2 + \theta(u_1 - u_2)\bigr)d\theta
$$
($u_1$, $u_2$는 $(x, t)$에서의 값이다)로 두면 $F(u_1) - F(u_2) = qw$이다. $F'$은 닫힌구간에서 고르게 연속이므로 $q$는 연속이다. 곧 $w$와 영함수는 같은 선형 방정식 $\partial_t\partial_tw = c^2\,\partial_x\partial_xw + qw$를 만족하고 $|x - p| < ct_0$에서 초깃값이 같다. [[finite-propagation-speed-of-waves|유한한 전파 속도]]의 (1)에 의해 주장이 나온다.

(ii) $(x_0, t_0) \in \mathbb{R} \times I$라 하자. $t_0 = 0$이면 가정이고, $t_0 > 0$이면 $p = x_0$으로 (i)을 쓴다. $t_0 < 0$이면 $u_i(x, -t)$가 구간 $\{-t : t \in I\}$에서 $(\ast)$의 해이고 초깃값이 서로 같으므로 앞의 경우에서 나온다.

(iii) $F(0) = 0$이므로 $F(u) = qu$, $q = \int_0^1 F'(\theta u)\,d\theta$이고 $q$는 연속이다. 유한한 전파 속도의 (3)을 쓴다.

**1의 증명.** $z$를 $f$, $g$의 [[dalembert-formula|달랑베르 식]]이라 하자. 그 (3)에 의해 $0 \le t \le T$에서 $|z| \le M + TN$이다. $\mathbb{R} \times [0, T]$의 유계인 연속함수의 공간 $C_b$는 고른 노름으로 [[space-of-bounded-functions-is-banach|바나흐 공간]]이고, 반지름이 $M + 1$이고 중심이 $0$인 닫힌 공 $X$는 [[closed-subset-of-complete-space|완비]]이다. $u \in X$에 대하여
$$
\Phi(u) = z + w_{F \circ u}
$$
로 두자. $|F \circ u| \le K$이므로 (가)에 의해 $|\Phi(u)| \le M + TN + \frac{T^2}{2}K \le M + 1$이고 $\Phi(u) \in X$이다. $u, v \in X$이면 [[mean-value-theorem|평균값 정리]]에 의해 $|F(u) - F(v)| \le L|u - v|$이므로
$$
\begin{aligned}
&\lVert \Phi(u) - \Phi(v) \rVert_\infty \\
&\quad \le \frac{T^2}{2}L\,\lVert u - v \rVert_\infty \\
&\quad \le \frac{1}{2}\lVert u - v \rVert_\infty
\end{aligned}
$$
이다. 곧 $\Phi$는 [[contraction-mapping|축소 사상]]이고 [[banach-fixed-point-theorem|바나흐 고정점 정리]]의 (2)에 의해 $u = \Phi(u)$인 $u \in X$가 있다.

$F \circ u$는 연속이므로 (가)에 의해 $u = z + w_{F \circ u}$는 $x$로 미분할 수 있고 $\partial_xu$는 $\mathbb{R} \times [0, T]$에서 연속이다. 그러면 [[chain-rule|연쇄 법칙]]에 의해 $F \circ u$도 $x$로 미분할 수 있고 미분계수 $F'(u)\,\partial_xu$는 연속이다. 이제 (나)에 의해 $w_{F \circ u}$는 외력이 $F \circ u$이고 초깃값이 $0$인 해이고, $u$는 초깃값이 $f$, $g$인 $(\ast)$의 해이다. 유일성은 (2)의 (ii)이다.

**3의 증명.** (1)의 조건을 만족하는 $T$가 있으므로 $T^* > 0$이다.

(i) $0 < T < T^*$이면 $T < T'$이고 $\mathbb{R} \times [0, T']$에서 유계인 해가 있는 $T'$이 있다. 이런 해들은 (2)의 (ii)에 의해 겹치는 곳에서 같으므로 $\mathbb{R} \times [0, T^*)$의 한 함수 $u$를 정하고, $u$는 해이다. 유일성도 (2)의 (ii)이다.

(**잇기**) $0 < t_0 < T^*$, $\tau > 0$이고, $\mathbb{R} \times [0, \tau]$에서 $(\ast)$의 해이며 유계이고 초깃값이 $u(\cdot, t_0)$, $\partial_tu(\cdot, t_0)$인 $v$가 있다고 하자. 그러면 $t_0 + \tau \le T^*$이다. 아니라면 $t_0 + \tau > T^*$이고, 이때 $u(x, t_0 + s)$는 $0 \le s < T^* - t_0$에서 $v$와 같은 초깃값을 갖는 해이므로 (2)의 (ii)에 의해 $v(x, s)$와 같다. 따라서 $t < T^*$에서는 $u(x, t)$, $t \ge t_0$에서는 $v(x, t - t_0)$으로 정한 함수는 $\mathbb{R} \times [0, t_0 + \tau]$에서 잘 정해진 해이다. 이것은 $\mathbb{R} \times [0, t_0]$과 그 나머지에서 모두 유계이므로 $T^*$의 뜻에 어긋난다.

(ii) $T^* < \infty$이고 $|u| \le M'$이라 하자. $|s| \le M'$에서 $|F(s)|$의 최댓값을 $K'$, $|f'| \le M_1$이라 하자. $u = z + w_{F \circ u}$이므로([[inhomogeneous-wave-equation|비동차 파동방정식]]의 (2)) 달랑베르 공식의 (1)의 (ii)와 비동차 파동방정식의 (1)의 (ii)에 의해 $0 < t < T^*$에서
$$
|\partial_tu(x, t)| \le cM_1 + N + T^*K' = N'
$$
이다. $M'$, $N'$으로 (1)의 조건을 만족하는 $\tau > 0$을 하나 잡고, $0 < t_0 < T^*$이고 $t_0 + \tau > T^*$인 $t_0$을 잡는다. $u(\cdot, t_0)$은 두 번, $\partial_tu(\cdot, t_0)$은 한 번 연속미분가능하고 그 크기는 $M'$, $N'$ 이하이므로 (1)의 증명에 의해 $\mathbb{R} \times [0, \tau]$에서 유계인 해가 이 초깃값으로 있다((1)의 증명은 $f'$의 유계를 쓰지 않는다). 이것은 잇기에 어긋난다.

(iii) $T < T^*$이면 (i)의 $u$를 제한한다. 거꾸로 $\mathbb{R} \times [0, T]$에서 해 $v$가 있다고 하자. $f$와 $g$의 공통 주기가 $b > 0$이면 $v(x + b, t)$도 초깃값이 같은 해이므로 $v$는 $x$에 대하여 주기가 $b$이다. $F(0) = 0$이고 $f$, $g$가 $[-R, R]$ 밖에서 $0$이면 (2)의 (iii)에 의해 $|x| \ge R + cT$에서 $v = 0$이다. 어느 쪽이든 $v$가 취하는 값은 콤팩트 집합 위의 값들과 $0$뿐이므로 $v$는 유계이고 $T \le T^*$이다. $T = T^*$이면 $v$는 $\mathbb{R} \times [0, T^*)$에서 $u$와 같아 $u$가 유계가 되므로 (ii)에 어긋난다.

**4의 증명.** $\tau > 0$을 $\tau^2\Lambda \le 1$이 되게 잡는다. $u$가 유계이면 $|F(u)| \le |F(0)| + \Lambda|u|$이므로 $F \circ u$도 유계이다. 그래서 유계인 자료마다 (1)의 증명의 $\Phi$를 $\mathbb{R} \times [0, \tau]$ 위의 $C_b$ **전체**에서 정할 수 있고, $\lVert \Phi(u) - \Phi(v) \rVert_\infty \le \frac{\tau^2}{2}\Lambda\lVert u - v \rVert_\infty$이므로 고정점이 있다. 곧 유계인 자료마다 $\mathbb{R} \times [0, \tau]$에서 유계인 해가 있고, $\tau$는 자료에 따르지 않는다. $T^* < \infty$라 하고 $0 < t_0 < T^* < t_0 + \tau$인 $t_0$을 잡자. $u$는 $\mathbb{R} \times [0, t_0]$에서 유계이므로 $F \circ u$도 그렇고, (3)의 (ii)에서처럼 $\partial_tu(\cdot, t_0)$도 유계이다. 이 초깃값의 해가 $\mathbb{R} \times [0, \tau]$에 있으므로 잇기에 어긋난다.

**5의 증명.** (i) $u(x + b, t)$와 $-u(2a - x, t)$는 $(\ast)$의 해이다. 뒤의 것에는 $-F(s) = F(-s)$를 썼다. 초깃값이 $f$, $g$이므로 (2)의 (ii)에 의해 $u$와 같다. $x = a$를 넣으면 $u(a, t) = -u(a, t)$이다.

(ii) 줄의 진동의 (2)에 의해 $f$는 두 번, $g$는 한 번 연속미분가능하다. $f$, $f'$, $g$는 주기를 갖는 연속함수이므로 유계이다. $f$, $g$는 홀함수이고 주기가 $2\ell$이므로 $a = 0$과 $a = \ell$에서 (i)의 가정을 만족한다. 따라서 $u(0, t) = u(\ell, t) = 0$이다. $u$는 $x$의 홀함수이고 주기가 $2\ell$이므로 $|u|$가 $\mathbb{R} \times [0, T^*)$에서 취하는 값은 모두 $[0, \ell] \times [0, T^*)$에서도 취하는 값이고, 마지막 주장은 (3)의 (ii)이다.
:::

## 예시와 반례

:::example[사인–고르돈 방정식의 꺾임]
$m > 0$이고 $F(s) = -m^2\sin s$라 하면 $|F'| \le m^2$이므로 (4)에 의해 모든 자료에서 $T^* = \infty$이다. 이 방정식을 **사인–고르돈 방정식**(sine-Gordon equation)이라 한다.

$|v| < c$이고 $\gamma = (1 - v^2/c^2)^{-1/2}$이라 하자. [[integrals-of-real-rational-functions|아크탄젠트]]를 써서
$$
\begin{aligned}
&u(x, t) = Y(\zeta), \\
&Y(\zeta) = 4\arctan(e^{\zeta}), \\
&\zeta = \frac{m\gamma(x - vt)}{c}
\end{aligned}
$$
로 둔다. $Y' = 4e^{\zeta}/(1 + e^{2\zeta}) = 2/\cosh\zeta$이고 $Y'' = -2\sinh\zeta/\cosh^2\zeta$이다. 한편 $\theta = \arctan(e^{\zeta})$라 하면
$$
\begin{aligned}
\sin 2\theta &= \frac{2e^{\zeta}}{1 + e^{2\zeta}} = \frac{1}{\cosh\zeta}, \\
\cos 2\theta &= \frac{1 - e^{2\zeta}}{1 + e^{2\zeta}} = -\frac{\sinh\zeta}{\cosh\zeta}
\end{aligned}
$$
이므로 $\sin Y = \sin 4\theta = 2\sin 2\theta\cos 2\theta = Y''$이다([[trigonometric-addition-formulas|덧셈정리]]). 따라서
$$
\begin{aligned}
&\partial_t\partial_tu - c^2\,\partial_x\partial_xu \\
&\quad = \frac{m^2\gamma^2}{c^2}(v^2 - c^2)\,Y''(\zeta) \\
&\quad = -m^2\sin u
\end{aligned}
$$
이다. 이 해는 $0$에서 $2\pi$로 올라가는 계단 하나가 모양을 바꾸지 않고 속도 $v$로 움직이는 것이다. 진자의 사슬로 보면 한 바퀴 꼬인 자리가 움직인다. $|v|$가 $c$에 가까울수록 $\gamma$가 커져 계단이 좁아진다.
:::

:::example[정리가 보장하는 시간과 실제의 시간]
$F(s) = s^3$이고 $f = \sqrt{2}$, $g = \sqrt{2}$가 상수함수라 하자. $y(t) = \sqrt{2}/(1 - t)$는 $y'' = y^3$, $y(0) = y'(0) = \sqrt{2}$를 만족하므로 $u(x, t) = y(t)$가 $\mathbb{R} \times [0, 1)$에서의 해이다. $0 < T < 1$이면 $[0, T]$에서 유계이고 $t \to 1$이면 한없이 커지므로 $T^* = 1$이다.

(1)이 주는 시간을 계산해 보자. $M = N = \sqrt{2}$이면 $M + 1 \approx 2.414$, $K = (M + 1)^3 \approx 14.07$, $L = 3(M + 1)^2 \approx 17.49$이다. $T^2L \le 1$에서 $T \le 0.239$이고, $T = 0.239$이면 $TN + \frac{T^2}{2}K \approx 0.74$이므로 첫 조건도 성립한다. (1)은 약 $0.239$까지의 해를 보장하고 실제의 해는 $1$ 바로 앞까지 있다.
:::

:::counterexample[힘이 연속이기만 하면 해가 둘일 수 있다]
$F(s) = 12\sqrt{|s|}$는 연속이지만 $0$에서 미분가능하지 않다. $u_1 = 0$과 $u_2(x, t) = t^4$은 둘 다 초깃값이 $0$, $0$이고, $\partial_t\partial_tu_2 = 12t^2 = 12\sqrt{t^4}$이므로 둘 다 $(\ast)$의 해이다. (2)의 (ii)가 깨진다.
:::

:::counterexample[자료가 유계가 아니면 어떤 짧은 시간에도 해가 없을 수 있다]
$F(s) = s^3$이라 하자. 자연수 $k$마다 $a_k = 6ck$로 두고, $|x - a_k| \le c$에서 $1$이고 $|x - a_k| \ge 2c$에서 $0$인 [[smooth-bump-functions|범프 함수]]를 $\beta_k$라 하자. $\beta_k$들이 $0$이 아닌 구간은 서로 겹치지 않으므로
$$
\begin{aligned}
f &= \sum_{k=1}^{\infty} \sqrt{2}\,k\,\beta_k, \\
g &= \sum_{k=1}^{\infty} \sqrt{2}\,k^2\,\beta_k
\end{aligned}
$$
은 매끄럽다. $T > 0$이고 $\mathbb{R} \times [0, T]$에서 초깃값이 $f$, $g$인 해 $u$가 있다고 하자. $\frac{1}{k} \le T$인 $k$를 잡는다. $y_k(t) = \sqrt{2}/(\frac{1}{k} - t)$는 $y_k'' = y_k^3$을 만족하고 $y_k(0) = \sqrt{2}\,k$, $y_k'(0) = \sqrt{2}\,k^2$이다. $0 < t_0 < \frac{1}{k}$이면 $|x - a_k| < ct_0$에서 두 해의 초깃값이 같으므로 (2)의 (i)에 의해 $u(a_k, t_0) = y_k(t_0)$이다. $t_0 \to \frac{1}{k}$이면 이 값은 한없이 커지는데 $u$는 $(a_k, \frac{1}{k})$에서 연속이므로 모순이다.
:::

## 확인 질문

:::check[(2)의 (iii)에서 $F(0) = 0$을 빼면 무엇이 잘못되나요?]
$F$가 상수함수 $1$이면 초깃값이 모두 $0$인 해는 $u(x, t) = \frac{t^2}{2}$입니다. $t \ne 0$이면 모든 자리에서 $0$이 아닙니다. 가만히 있던 곳에도 힘이 걸리므로, 다른 곳에서 소식이 오지 않아도 움직입니다. (2)의 (i)과는 어긋나지 않습니다. (i)은 두 해를 견주는 말이고, 이때 영함수는 해가 아닙니다.
:::

:::check[(3)의 (ii)에서 $u$의 값만 유계이면 되고 $\partial_tu$가 유계인지는 묻지 않아도 되는 까닭은 무엇인가요?]
$u$가 유계이면 힘 $F(u)$가 유계입니다. $\partial_tu$는 자료로 정해지는 항에 힘을 길이가 $T^*$ 이하인 시간 동안 적분한 것을 더한 것이므로 저절로 유계입니다. 이때 $f'$과 $g$가 유계라는 가정을 씁니다.
:::

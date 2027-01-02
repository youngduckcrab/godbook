---
title: 3차원 반선형 파동방정식의 국소 존재
title_en: Local Existence for Semilinear Wave Equations in Three Dimensions
aliases: [공간의 반선형 파동방정식, 여러 차원의 반선형 파동방정식의 전파 속도, semilinear wave equation in three dimensions, local well-posedness by retarded potentials]
kind: theorem
field: partial-differential-equations
msc: ["35L71", "35L05", "35A01"]
level: grad
summary: "힘이 변위의 세 번 연속미분가능한 함수로 정해지는 3차원 파동방정식은, 도함수까지 유계인 자료에서 짧은 시간 동안 두 번 연속미분가능한 해를 정확히 하나 갖는다. 공간의 이계 이하의 편도함수를 함께 재는 공간에서 지연 퍼텐셜로 축소 사상을 만들어 증명한다. 유일성과 유한한 전파 속도는 모든 차원에서 성립한다."
requires: [semilinear-wave-equation-on-the-line, wave-equation-in-several-dimensions, finite-propagation-speed-of-waves, kirchhoff-formula-for-the-wave-equation, retarded-potential, spherical-mean-in-rn, space-of-bounded-functions-is-banach, uniform-convergence-and-derivative, closed-subset-of-complete-space, contraction-mapping, banach-fixed-point-theorem, k-times-continuously-differentiable, cauchy-schwarz-inequality, continuous-on-compact-is-uniformly-continuous, mean-value-theorem, chain-rule, derivative-rules, interval, open-ball]
proof: full
sources:
  - ref: miao-zheng-nonlinear-wave-dynamics
    loc: "1절, Definition 1.1 (p.2–3), 식 (1.6) (p.3), Definition 1.3 (p.3); 1.3절 Finite speed of propagation, Lemma 1.9 (pp.6–7)"
    checked: original
    note: "출처는 일반의 차원에서 ∂_tt u − Δu = μ|u|^{p−1}u 의 고전적 해와 강한 해, 짧은 시간의 존재와 유일성의 뜻을 정의한다. 진술의 틀은 이 정의들에서 왔다. Lemma 1.9 는 거듭제곱 꼴의 힘에서 공 안의 자료가 같은 두 해가 시간에 따라 줄어드는 공 안에서 같다는 것이고, 증명 없이 적혀 있다. (2)의 (i)과 같은 꼴이다. 3차원에서 지연 퍼텐셜과 이계 이하의 편도함수의 고른 노름으로 하는 (1)의 증명과 (2), (3)은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $c$는 양의 실수이며 $F : \mathbb{R} \to \mathbb{R}$는 함수이다. 점 $(x, t)$, $\partial_t$, $\operatorname{lap}$, $\Omega \times I$에서의 해와 초깃값은 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 것이고 $I$는 점을 둘 이상 갖는 [[interval|구간]]이다. 방정식
$$
\partial_t\partial_tu = c^2\operatorname{lap} u + F(u) \quad (\ast)
$$
를 [[semilinear-wave-equation-on-the-line|1차원에서처럼]] **반선형 파동방정식**이라 한다. $(\ast)$의 해는 $(x, t)$에서의 값이 $F(u(x, t))$인 함수를 외력으로 보았을 때의 해이다. 다음이 성립한다.

1. (**짧은 시간의 존재**) $n = 3$이고 $F$가 [[k-times-continuously-differentiable|세 번 연속미분가능]]하며 $B \ge 0$이라 하자. 그러면 $c$, $F$, $B$만으로 정해지는 $T > 0$이 있어 다음이 성립한다. $f : \mathbb{R}^3 \to \mathbb{R}$가 세 번, $g : \mathbb{R}^3 \to \mathbb{R}$가 두 번 연속미분가능하고 $f$의 삼계 이하의 편도함수와 $g$의 이계 이하의 편도함수의 절댓값이 모두 $B$ 이하이면($f$와 $g$ 자신도 포함한다), $\mathbb{R}^3 \times [0, T]$에서 $(\ast)$의 해이고 초깃값이 $f$, $g$인 $u$가 정확히 하나 있다. 이 $u$의 $x$의 좌표에 대한 이계 이하의 편도함수는 모두 $\mathbb{R}^3 \times [0, T]$에서 있고 연속이며 유계이다.
2. (**유한한 전파 속도와 유일성**) $n$은 아무 자연수이고 $F$는 연속미분가능하며 $0 \in I$라 하자.
   - (i) $p \in \mathbb{R}^n$, $t_0 > 0$, $[0, t_0] \subseteq I$이고 $\Omega \subseteq \mathbb{R}^n$은 [[open-ball|닫힌 공]] $C(p, ct_0)$을 포함하는 열린집합이라 하자. $u_1$, $u_2$가 $\Omega \times I$에서 $(\ast)$의 해이고 $\lVert x - p \rVert < ct_0$인 모든 $x$에서 두 해의 초깃값이 같으면, $0 \le t \le t_0$이고 $\lVert x - p \rVert \le c(t_0 - t)$인 모든 $(x, t)$에서 $u_1(x, t) = u_2(x, t)$이다.
   - (ii) $\mathbb{R}^n \times I$에서 $(\ast)$의 해인 두 함수의 초깃값이 같으면 두 함수는 같다.
   - (iii) $F(0) = 0$이고 $R \ge 0$이며 $u$가 $\mathbb{R}^n \times I$에서 $(\ast)$의 해라 하자. $\lVert x \rVert > R$인 모든 $x$에서 초깃값이 모두 $0$이면, $t \in I$이고 $\lVert x \rVert \ge R + c|t|$인 모든 $(x, t)$에서 $u(x, t) = 0$이다.
3. (**평면**) (1)에서 $n = 3$과 $\mathbb{R}^3$을 $n = 2$와 $\mathbb{R}^2$으로 바꾼 것도 같은 $T$로 성립한다.
:::

:::english
Let $n$ be a natural number, $c$ a positive real number and $F : \mathbb{R} \to \mathbb{R}$ a function. Points $(x, t)$, $\partial_t$, $\operatorname{lap}$, solutions on $\Omega \times I$ and initial data are those of the wave equation in several dimensions, and $I$ is an interval with at least two points. As in one dimension, the equation
$$
\partial_t\partial_tu = c^2\operatorname{lap} u + F(u) \quad (\ast)
$$
is called a **semilinear wave equation**. A solution of $(\ast)$ is a solution for which the function with value $F(u(x, t))$ at $(x, t)$ is regarded as the forcing term. Then the following hold.

1. (**Existence for a short time**) Let $n = 3$, let $F$ be three times continuously differentiable and let $B \ge 0$. Then there is a $T > 0$, determined by $c$, $F$ and $B$ alone, with the following property. If $f : \mathbb{R}^3 \to \mathbb{R}$ is three times and $g : \mathbb{R}^3 \to \mathbb{R}$ twice continuously differentiable, and all partial derivatives of $f$ up to order three and of $g$ up to order two (including $f$ and $g$ themselves) are at most $B$ in absolute value, then there is exactly one solution $u$ of $(\ast)$ on $\mathbb{R}^3 \times [0, T]$ with initial data $f$, $g$. All partial derivatives of this $u$ up to order two in the coordinates of $x$ exist on $\mathbb{R}^3 \times [0, T]$ and are continuous and bounded there.
2. (**Finite speed of propagation and uniqueness**) Let $n$ be any natural number, $F$ continuously differentiable and $0 \in I$.
   - (i) Let $p \in \mathbb{R}^n$, $t_0 > 0$, $[0, t_0] \subseteq I$, and let $\Omega \subseteq \mathbb{R}^n$ be an open set containing the closed ball $C(p, ct_0)$. If $u_1$, $u_2$ are solutions of $(\ast)$ on $\Omega \times I$ whose initial data agree at every $x$ with $\lVert x - p \rVert < ct_0$, then $u_1(x, t) = u_2(x, t)$ whenever $0 \le t \le t_0$ and $\lVert x - p \rVert \le c(t_0 - t)$.
   - (ii) Two solutions of $(\ast)$ on $\mathbb{R}^n \times I$ with the same initial data are equal.
   - (iii) Let $F(0) = 0$, $R \ge 0$, and let $u$ be a solution of $(\ast)$ on $\mathbb{R}^n \times I$. If both initial data vanish at every $x$ with $\lVert x \rVert > R$, then $u(x, t) = 0$ whenever $t \in I$ and $\lVert x \rVert \ge R + c|t|$.
3. (**The plane**) Statement (1) remains true, with the same $T$, when $n = 3$ and $\mathbb{R}^3$ are replaced by $n = 2$ and $\mathbb{R}^2$.
:::

## 직관

1차원에서 쓴 방법은 세 단계였습니다. 힘을 계산하고, 그 힘을 외력으로 하는 방정식을 풀고, 이 걸음이 축소 사상임을 봅니다. 3차원에서도 그대로 하려면 외력에서 해를 만드는 식이 필요하고, 그것이 지연 퍼텐셜입니다.

달라지는 것은 매끄러움입니다. 1차원에서는 힘이 연속이기만 해도 이중적분이 한 번 미분되어, 연속함수에서 시작해 한 단계씩 올라갈 수 있었습니다. 3차원의 지연 퍼텐셜은 구면 위의 평균을 시각으로 적분한 것이라 그런 이득이 바로 보이지 않습니다. 대신 잃는 것도 없습니다. 공간의 미분은 지연 퍼텐셜을 그대로 지나가므로, 힘의 이계도함수까지 유계이면 퍼텐셜의 이계도함수까지 유계입니다.

그래서 처음부터 $u$와 공간의 일계, 이계 도함수를 한꺼번에 재는 공간을 잡습니다. 이 공간에서 시작하면 끝날 때도 이 공간에 있고, 이계도함수가 연속이면 지연 퍼텐셜은 진짜 해입니다. 그 대가로 자료에 더 많은 도함수를 요구합니다.

## 증명

:::idea
공간의 이계 이하의 편도함수가 모두 연속이고 유계인 함수의 공간을 완비인 노름공간으로 만든다. 키르히호프 공식의 해에 힘의 지연 퍼텐셜을 더하는 사상이 이 공간의 닫힌 공에서 축소 사상이 되도록 시간을 짧게 잡는다.
:::

:::hint
$\partial_j\partial_k(F(u)) = F''(u)\,\partial_ju\,\partial_ku + F'(u)\,\partial_j\partial_ku$이다. 두 함수 $u$, $v$에서 이 식의 차를 어림하려면 $F''$의 차를 눌러야 하고, 그래서 $F$를 세 번 미분한다.
:::

:::hint
(3)은 새로 증명할 것이 거의 없다. 평면의 자료를 셋째 좌표에 따르지 않는 공간의 자료로 본다.
:::

:::proof
**2의 증명.** (i) $w = u_1 - u_2$는 $\Omega \times I$에서 외력이 $F(u_1) - F(u_2)$인 해이고, $(x, t)$에서의 값을 넣어
$$
q = \int_0^1 F'\bigl(u_2 + \theta(u_1 - u_2)\bigr)d\theta
$$
로 두면 $F(u_1) - F(u_2) = qw$이다. $F'$은 닫힌구간에서 [[continuous-on-compact-is-uniformly-continuous|고르게 연속]]이므로 $q$는 연속이다. $w$와 영함수는 같은 방정식 $\partial_t\partial_tw = c^2\operatorname{lap} w + qw$를 만족하고 초깃값이 $\lVert x - p \rVert < ct_0$에서 같으므로 [[finite-propagation-speed-of-waves|유한한 전파 속도]]의 (1)에서 주장이 나온다. (ii)는 $\Omega = \mathbb{R}^n$에서 같은 $w$와 $q$에 유한한 전파 속도의 (2)를 쓴 것이다. (iii)은 $F(u) = qu$, $q = \int_0^1 F'(\theta u)\,d\theta$로 쓰고 같은 정리의 (3)을 쓴 것이다.

**공간 $Y_T$.** $0 < T \le 1$이라 하자. $D$는 $x$의 좌표에 대한 이계 이하의 편미분, 곧 $1$(미분하지 않음), $\partial_j$, $\partial_j\partial_k$ ($j, k \in \{1, 2, 3\}$) 열세 개 가운데 하나를 나타낸다. 모든 $Du$가 $\mathbb{R}^3 \times [0, T]$에서 있고 연속이며 유계인 $u$ 전체의 벡터공간을 $Y_T$라 하고
$$
\lVert u \rVert_Y = \max_D \lVert Du \rVert_\infty
$$
라 하자. 이것은 노름이고 $Y_T$는 완비이다. 실제로 $(u_i)$가 코시 수열이면 $D$마다 $(Du_i)$는 [[space-of-bounded-functions-is-banach|바나흐 공간]] $C_b(\mathbb{R}^3 \times [0, T])$의 코시 수열이므로 어떤 $u_D$로 고르게 수렴한다. $x$의 $j$번째 좌표만 움직이는 닫힌구간에서 [[uniform-convergence-and-derivative|고른 수렴과 미분]]의 (4)를 $u_i$와 $\partial_ju_i$에, 또 $\partial_ku_i$와 $\partial_j\partial_ku_i$에 쓰면 $u_1$($D = 1$의 극한)의 편도함수 $Du_1$이 $u_D$이다. 그러므로 $(u_i)$는 $Y_T$에서 $u_1$로 수렴한다.

**자료의 해.** $f$, $g$가 (1)과 같다고 하자. [[kirchhoff-formula-for-the-wave-equation|키르히호프 공식]]의 (1), (2)에 의해 초깃값이 $f$, $g$인 파동방정식의 해는
$$
\begin{aligned}
&z(x, t) = \mathsf{m}\bigl(f(x + ct\omega) \\
&\quad + ct\langle \operatorname{grad} f(x + ct\omega), \omega \rangle \\
&\quad + t\,g(x + ct\omega)\bigr)
\end{aligned}
$$
이다. $f$는 세 번, $g$는 두 번 연속미분가능하므로 괄호 안의 식은 $x$의 좌표로 두 번까지 미분할 수 있고 도함수는 $(x, t, \omega)$에 대하여 연속이다. [[spherical-mean-in-rn|구면 위의 평균]]의 (5)의 (ii)를 되풀이해 쓰면 $Dz$는 위의 식에서 $f$, $g$를 $Df$, $Dg$로 바꾼 것이고 연속이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $|\langle \operatorname{grad} Df, \omega \rangle| \le \sqrt{3}\,B$이므로 $0 \le t \le 1$에서
$$
|Dz| \le A, \quad A = (2 + \sqrt{3}\,c)B
$$
이다. 곧 $z \in Y_T$이고 $\lVert z \rVert_Y \le A$이다.

**힘의 어림.** $\rho = A + 1$이라 하고 $|s| \le \rho$에서 $|F|$, $|F'|$, $|F''|$, $|F'''|$의 값이 모두 $K$ 이하인 $K \ge 0$을 $F$와 $\rho$로 정한다(네 최댓값 가운데 가장 큰 것). $u, v \in Y_T$이고 $\lVert u \rVert_Y, \lVert v \rVert_Y \le \rho$, $d = \lVert u - v \rVert_Y$라 하자. [[chain-rule|연쇄 법칙]]과 [[derivative-rules|곱의 법칙]]에 의해
$$
\begin{aligned}
&\partial_j(F(u)) = F'(u)\,\partial_ju, \\
&\partial_j\partial_k(F(u)) \\
&\ = F''(u)\,\partial_ju\,\partial_ku + F'(u)\,\partial_j\partial_ku
\end{aligned}
$$
이고 모두 연속이며, 절댓값은 차례로 $K\rho$, $K(\rho^2 + \rho)$ 이하이다. 따라서
$$
\lVert F(u) \rVert_Y \le K(1 + \rho)^2
$$
이다. [[mean-value-theorem|평균값 정리]]에 의해 $F$, $F'$, $F''$의 $u$와 $v$에서의 값의 차는 $Kd$ 이하이다. 곱의 차를 인자마다 하나씩 바꾸어 어림하면
$$
\begin{aligned}
&|\partial_j(F(u) - F(v))| \\
&\quad \le K\rho d + Kd, \\
&|\partial_j\partial_k(F(u) - F(v))| \\
&\quad \le (K\rho^2 + 2K\rho)d + (K\rho + K)d
\end{aligned}
$$
이므로
$$
\lVert F(u) - F(v) \rVert_Y \le 2K(1 + \rho)^2d
$$
이다.

**1의 증명.** $T$를
$$
0 < T \le 1, \qquad 2T^2K(1 + \rho)^2 \le 1
$$
이 되게, 이를테면 $T = (1 + 2K(1 + \rho)^2)^{-1/2}$로 잡는다. 이것은 $c$, $F$, $B$로 정해진다. $h \in Y_T$이면 [[retarded-potential|지연 퍼텐셜]]의 (1)의 (i)과 (2)에 의해 $D(\operatorname{Ret} h) = \operatorname{Ret}(Dh)$이고 이것은 연속이며
$$
\lVert \operatorname{Ret} h \rVert_Y \le \frac{T^2}{2}\lVert h \rVert_Y
$$
이다. $X = \{u \in Y_T : \lVert u \rVert_Y \le \rho\}$는 [[closed-subset-of-complete-space|완비]]이다. $u \in X$에서
$$
\Phi(u) = z + \operatorname{Ret}(F(u))
$$
로 두면
$$
\begin{aligned}
&\lVert \Phi(u) \rVert_Y \\
&\quad \le A + \frac{T^2}{2}K(1 + \rho)^2 \le \rho, \\
&\lVert \Phi(u) - \Phi(v) \rVert_Y \\
&\quad \le T^2K(1 + \rho)^2\lVert u - v \rVert_Y \\
&\quad \le \tfrac{1}{2}\lVert u - v \rVert_Y
\end{aligned}
$$
이다. $\Phi$는 $X$에서 $X$로의 [[contraction-mapping|축소 사상]]이므로 [[banach-fixed-point-theorem|바나흐 고정점 정리]]의 (2)에 의해 $u = \Phi(u)$인 $u \in X$가 있다. $F(u) \in Y_T$이므로 지연 퍼텐셜의 (1)의 (ii)에 의해 $\operatorname{Ret}(F(u))$는 외력이 $F(u)$이고 초깃값이 $0$, $0$인 해이다. 따라서 $u$는 초깃값이 $f$, $g$인 $(\ast)$의 해이고 $u \in Y_T$이다. 유일성은 (2)의 (ii)이다.

**3의 증명.** $f$, $g$가 $\mathbb{R}^2$ 위에서 (1)의 조건을 만족한다고 하자. $\tilde{f}(x_1, x_2, x_3) = f(x_1, x_2)$, $\tilde{g}(x_1, x_2, x_3) = g(x_1, x_2)$는 같은 $B$로 (1)의 조건을 만족하므로 $\mathbb{R}^3 \times [0, T]$에서 해 $\tilde{u}$가 있다. 실수 $s$마다 $\tilde{u}(x_1, x_2, x_3 + s, t)$도 초깃값이 $\tilde{f}$, $\tilde{g}$인 해이므로 (2)의 (ii)에 의해 $\tilde{u}$와 같다. 곧 $\tilde{u}$는 $x_3$에 따르지 않고, $u(x_1, x_2, t) = \tilde{u}(x_1, x_2, 0, t)$로 두면 여러 차원의 파동방정식의 (2)에 의해 $u$는 $\mathbb{R}^2 \times (0, T)$에서 $(\ast)$의 해이다. $t = 0$과 $t = T$까지의 연속과 도함수의 유계는 $\tilde{u}$에서 물려받는다. 유일성은 (2)의 (ii)이다.
:::

## 예시와 반례

:::example[콤팩트 받침을 갖는 매끄러운 자료]
$f$, $g$가 매끄럽고 어떤 공 밖에서 $0$이면 편도함수들은 콤팩트 집합 밖에서 $0$인 연속함수이므로 유계이다. 따라서 $F(s) = s^3$이든 $F(s) = -s^3$이든 (1)에 의해 짧은 시간 동안 해가 있다. 두 경우 모두 $F(0) = 0$이므로, 자료가 $C(0, R)$ 밖에서 $0$이면 해는 (2)의 (iii)에 의해 시각 $t$에 $C(0, R + ct)$ 밖에서 $0$이다. 이 정리는 두 부호를 가르지 않는다. 부호의 차이는 오랜 시간을 볼 때 나타난다.
:::

:::example[공간을 지나가는 꺾임의 벽]
$m > 0$, $F(s) = -m^2\sin s$이고 $|v| < c$, $\gamma = (1 - v^2/c^2)^{-1/2}$이라 하자. 1차원의 예에서 본 꺾임을 첫째 좌표에 쓴
$$
\begin{aligned}
&u(x, t) \\
&\ = 4\arctan\Bigl(\exp\frac{m\gamma(x_1 - vt)}{c}\Bigr)
\end{aligned}
$$
는 여러 차원의 파동방정식의 (2)에 의해 $\mathbb{R}^3 \times \mathbb{R}$에서 $(\ast)$의 해이다. 초깃값의 편도함수는 모두 유계이므로 (1)의 가정도 만족한다. 초깃값은 먼 곳에서 $0$으로 가지 않는다($x_1 \to \infty$이면 $2\pi$로 간다). (1)은 이런 자료도 다룬다.
:::

:::counterexample[(1)의 $T$를 마음대로 크게 잡을 수는 없다]
$F(s) = s^3$이고 $f = g = \sqrt{2}$인 상수함수라 하자. 모든 편도함수가 유계이므로 (1)의 가정을 만족한다. $u(x, t) = \sqrt{2}/(1 - t)$는 $\mathbb{R}^3 \times [0, 1)$에서의 해이고, (2)의 (ii)에 의해 그곳에서 다른 해는 없다. $T \ge 1$이고 $\mathbb{R}^3 \times [0, T]$에서 해가 있다면 $t < 1$에서 이 $u$와 같아야 하는데, $t \to 1$일 때 $u$는 한없이 커지므로 $(0, 1)$에서의 연속에 어긋난다. 자료가 매끄럽고 유계이고 힘이 다항식이어도 해는 $t < 1$까지만 있다.
:::

## 확인 질문

:::check[$f$에는 삼계까지, $g$에는 이계까지의 도함수를 요구합니다. 하나 차이는 어디서 오나요?]
키르히호프 공식에는 $f$의 그래디언트가 들어 있고 $g$는 그대로 들어 있습니다. 해의 이계도함수를 누르려면 공식을 $x$로 두 번 미분해야 하므로 $f$는 세 번, $g$는 두 번 미분합니다. 1차원의 달랑베르 식에는 $f$ 자신만 나오므로, 1차원에서는 존재하는 시간을 $f$와 $g$의 크기만으로 정할 수 있었습니다.
:::

:::check[(2)는 왜 모든 차원에서 성립하고 (1)은 그렇지 않은가요?]
(2)는 두 해의 차에 대한 에너지 어림에서 나오고, 그 어림은 차원을 가리지 않습니다. (1)은 해를 만들어야 하므로 외력에서 해로 가는 사상이 이계 이하의 도함수를 잃지 않는다는 것이 필요합니다. 여기서는 3차원의 지연 퍼텐셜에서 그것을 확인했습니다. 차원이 더 높으면 공식에 도함수가 더 들어가므로 같은 공간으로는 이 증명이 되지 않습니다. 해가 없다는 뜻은 아닙니다.
:::

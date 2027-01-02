---
title: 열 반군과 매끄러워짐
title_en: The Heat Semigroup and Smoothing
aliases: [열 반군, 열흐름의 반군, 생성자, 반군의 생성자, 분해식과 라플라스 변환, 포물형 문제의 맞음 조건, heat semigroup, generator of a semigroup, resolvent formula, compatibility condition]
kind: theorem
field: partial-differential-equations
msc: ["47D06", "35K90", "35B65"]
level: grad
summary: "열원이 없는 포물형 문제에서 초깃값을 시각 t의 해로 보내는 작용소들은 반군을 이룬다. 반군을 0에서 미분하면 공간의 미분 작용소가 나오고, 양의 시각에는 그 작용소를 몇 번이든 쓸 수 있으며, 라플라스 변환하면 분해식이 나온다. 해가 처음 시각까지 미분가능한지는 초깃값이 그 작용소의 정의역에 드는지로 정해진다."
requires: [existence-of-weak-parabolic-solutions, weak-solution-of-a-parabolic-problem, hilbert-space-valued-functions-of-time, eigenvalues-of-a-compactly-embedded-form, self-adjoint-operator, orthonormal-basis-of-a-hilbert-space, integral-of-a-banach-valued-function, dirichlet-heat-problem-on-a-domain, l2-space-of-an-open-set, square-integrable-functions-on-an-open-set, sobolev-space-h1-zero, classical-and-weak-solutions, heat-kernel]
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "11.2 Weak solution of parabolic PDEs (pp.98–99)"
    checked: original
    note: "출처는 포물형 문제의 약한 꼴을 준다. 이 항목의 진술의 틀은 힐베르트 공간의 강연속 반군에 관한 표준적인 것이고, 증명은 고유벡터의 계수로 이 사이트에서 썼다."
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, Addendum 절 (heat.tex:1802–1810)"
    checked: original
    note: "출처는 포물형 방정식을 다루는 방법으로 반군 이론과 힐레–요시다 정리를 이름만 든다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$V$, $H$, $a$, $H_0$, $(\lambda_k)_{k \in I}$, $(e_k)_{k \in I}$와 약해는 [[weak-solution-of-a-parabolic-problem|포물형 문제의 약해]]의 것이고, $h \in H$의 계수는 $h_k = \langle h, e_k \rangle$이다. 시각의 함수의 미분과 $C^1(J; H)$는 [[hilbert-space-valued-functions-of-time|시각의 힐베르트 공간 값 함수]]의 것이다. $0^0 = 1$로 읽는다.

**열 반군.** $t \ge 0$과 $f \in H_0$에 대하여
$$
\mathsf{S}(t)f = \sum_{k \in I}e^{-\lambda_kt}f_ke_k
$$
로 둔다. 이것은 $F = 0$인 포물형 문제의 약해의 $t$에서의 값이다. 작용소 $\mathsf{S}(t) : H_0 \to H_0$의 족을 이 문제의 **열 반군**(heat semigroup)이라 한다.

**작용소 $A$와 거듭제곱.** $u \in V$ 가운데, 모든 $v \in V$에서 $a(v, u) = \langle v, h \rangle$인 $h \in H_0$이 있는 것 전체의 집합을 $D(A)$로 쓰고, $Au = h$로 둔다. $V$가 $H_0$에서 조밀하므로 $h$는 많아야 하나이다. 정수 $j \ge 0$에 대하여
$$
D(A^j) = \Bigl\{u \in H_0 : \sum_{k \in I}\lambda_k^{2j}u_k^2 < \infty\Bigr\}
$$
이고 $u \in D(A^j)$이면 $A^ju = \sum_{k \in I}\lambda_k^ju_ke_k$로 둔다. 아래 (2)의 (i)에 의해 $j = 1$일 때 두 뜻은 같다.

다음이 성립한다. $f \in H_0$이다.

1. (반군)
   - (i) $\mathsf{S}(0)$은 항등함수이고, $s, t \ge 0$이면 $\mathsf{S}(s + t) = \mathsf{S}(s)\mathsf{S}(t)$이다. $\mathsf{S}(t)$는 [[self-adjoint-operator|자기수반작용소]]이고 작용소 노름은 $e^{-\lambda_1t}$이다.
   - (ii) $t$를 $\mathsf{S}(t)f$로 보내는 함수 $[0, \infty) \to H$는 연속이다.
   - (iii) $V$가 무한차원이면 모든 $t > 0$에서 $\mathsf{S}(t) - \mathsf{S}(0)$의 작용소 노름은 $1$이다. 따라서 $t$를 $\mathsf{S}(t)$로 보내는 함수는 작용소 노름으로는 $0$에서 연속이 아니다.
2. (생성자)
   - (i) $u \in H_0$이 $D(A)$의 원소인 것은 정확히 $\sum_{k \in I}\lambda_k^2u_k^2 < \infty$일 때이고, 이때 $Au = \sum_{k \in I}\lambda_ku_ke_k$이다.
   - (ii) $t \to 0+$일 때 $t^{-1}(\mathsf{S}(t)f - f)$가 $H$에서 수렴하는 것은 정확히 $f \in D(A)$일 때이고, 그 극한은 $-Af$이다.
3. (매끄러워짐) $j \ge 0$은 정수이다.
   - (i) $t > 0$이면 $\mathsf{S}(t)f \in D(A^j)$이고
     $$
     \begin{aligned}
     &\lVert A^j\mathsf{S}(t)f \rVert^2 \\
     &\quad = \sum_{k \in I}\lambda_k^{2j}e^{-2\lambda_kt}f_k^2 \\
     &\quad \le \Bigl(\frac{j}{et}\Bigr)^{2j}\lVert f \rVert^2
     \end{aligned}
     $$
     이다. $f \in D(A^j)$이고 $t \ge 0$이면 $A^j\mathsf{S}(t)f = \mathsf{S}(t)A^jf$이고 그 노름은 $e^{-\lambda_1t}\lVert A^jf \rVert$ 이하이다.
   - (ii) $u(t) = \mathsf{S}(t)f$로 정한 $u : (0, \infty) \to H$는 몇 번이든 미분가능하고, $j$번째 도함수의 $t$에서의 값은 $(-1)^jA^j\mathsf{S}(t)f$이다.
4. (분해식) $s > 0$이라 하자. $D(A)$의 원소 $w$ 가운데 $sw + Aw = f$인 것은 정확히 하나이고
   $$
   \begin{aligned}
   w &= \sum_{k \in I}\frac{f_k}{s + \lambda_k}e_k \\
   &= \int_0^\infty e^{-st}\,\mathsf{S}(t)f\,dt
   \end{aligned}
   $$
   이다. 적분은 $R \to \infty$일 때 $\int_0^R e^{-st}\mathsf{S}(t)f\,dt$의 $H$에서의 극한이다. 이 $w$를 $(s + A)^{-1}f$로 쓴다.
5. (맞음 조건) $T > 0$이고 $u$가 자료 $f$, $F$의 약해라 하자.
   - (i) $F = 0$일 때, $u \in C^1([0, T]; H)$인 것은 정확히 $f \in D(A)$일 때이다.
   - (ii) $F \in C^1([0, T]; H)$이고 $f \in D(A)$이면 $u \in C^1([0, T]; H)$이다. 이때 모든 $t \in [0, T]$에서 $u(t) \in D(A)$이고 $u'(t) + Au(t) = \operatorname{proj}_{H_0}F(t)$이다.
6. (열방정식의 해와의 일치) $\Omega$가 $\mathbb{R}^n$의 공집합이 아닌 유계 열린집합, $V = \mathbf{H}^1_0(\Omega)$, $H = \mathbf{L}^2(\Omega)$, $a(v, w) = \langle \mathsf{D}v, \mathsf{D}w \rangle$이고 $f \in \mathbf{L}^2(\Omega)$라 하자. [[dirichlet-heat-problem-on-a-domain|유계 영역의 디리클레 문제]]의 (5)가 $f$에 대하여 주는 $\Omega \times (0, \infty)$의 매끄러운 해를 $U$라 하면, $t > 0$에서 $U(\cdot, t) \in \mathcal{R}^2(\Omega)$이고 이것이 주는 원소는 $\mathsf{S}(t)f$이다.
:::

:::english
$V$, $H$, $a$, $H_0$, $(\lambda_k)_{k \in I}$, $(e_k)_{k \in I}$ and weak solutions are as in the entry on weak solutions of a parabolic problem, and the coefficients of $h \in H$ are $h_k = \langle h, e_k \rangle$. Derivatives of functions of time and $C^1(J; H)$ are as in the entry on Hilbert-space-valued functions of time. We read $0^0 = 1$.

**The heat semigroup.** For $t \ge 0$ and $f \in H_0$ put
$$
\mathsf{S}(t)f = \sum_{k \in I}e^{-\lambda_kt}f_ke_k .
$$
This is the value at $t$ of the weak solution of the parabolic problem with $F = 0$. The family of operators $\mathsf{S}(t) : H_0 \to H_0$ is the **heat semigroup** of the problem.

**The operator $A$ and its powers.** Let $D(A)$ be the set of all $u \in V$ for which there is $h \in H_0$ with $a(v, u) = \langle v, h \rangle$ for all $v \in V$, and put $Au = h$. Since $V$ is dense in $H_0$, there is at most one such $h$. For an integer $j \ge 0$ let
$$
D(A^j) = \Bigl\{u \in H_0 : \sum_{k \in I}\lambda_k^{2j}u_k^2 < \infty\Bigr\}
$$
and put $A^ju = \sum_{k \in I}\lambda_k^ju_ke_k$ for $u \in D(A^j)$. By (2)(i) below the two meanings agree for $j = 1$.

The following hold for $f \in H_0$.

1. (Semigroup)
   - (i) $\mathsf{S}(0)$ is the identity, and $\mathsf{S}(s + t) = \mathsf{S}(s)\mathsf{S}(t)$ for $s, t \ge 0$. $\mathsf{S}(t)$ is a self-adjoint operator with operator norm $e^{-\lambda_1t}$.
   - (ii) The function $[0, \infty) \to H$ that sends $t$ to $\mathsf{S}(t)f$ is continuous.
   - (iii) If $V$ is infinite-dimensional, then $\mathsf{S}(t) - \mathsf{S}(0)$ has operator norm $1$ for every $t > 0$. Hence the function that sends $t$ to $\mathsf{S}(t)$ is not continuous at $0$ in the operator norm.
2. (Generator)
   - (i) An element $u \in H_0$ belongs to $D(A)$ exactly when $\sum_{k \in I}\lambda_k^2u_k^2 < \infty$, and then $Au = \sum_{k \in I}\lambda_ku_ke_k$.
   - (ii) As $t \to 0+$, $t^{-1}(\mathsf{S}(t)f - f)$ converges in $H$ exactly when $f \in D(A)$, and the limit is $-Af$.
3. (Smoothing) Let $j \ge 0$ be an integer.
   - (i) For $t > 0$ we have $\mathsf{S}(t)f \in D(A^j)$ and
     $$
     \begin{aligned}
     &\lVert A^j\mathsf{S}(t)f \rVert^2 \\
     &\quad = \sum_{k \in I}\lambda_k^{2j}e^{-2\lambda_kt}f_k^2 \\
     &\quad \le \Bigl(\frac{j}{et}\Bigr)^{2j}\lVert f \rVert^2 .
     \end{aligned}
     $$
     If $f \in D(A^j)$ and $t \ge 0$, then $A^j\mathsf{S}(t)f = \mathsf{S}(t)A^jf$, and its norm is at most $e^{-\lambda_1t}\lVert A^jf \rVert$.
   - (ii) The function $u : (0, \infty) \to H$ with $u(t) = \mathsf{S}(t)f$ can be differentiated any number of times, and the value at $t$ of its $j$th derivative is $(-1)^jA^j\mathsf{S}(t)f$.
4. (Resolvent) Let $s > 0$. There is exactly one $w \in D(A)$ with $sw + Aw = f$, and
   $$
   \begin{aligned}
   w &= \sum_{k \in I}\frac{f_k}{s + \lambda_k}e_k \\
   &= \int_0^\infty e^{-st}\,\mathsf{S}(t)f\,dt .
   \end{aligned}
   $$
   The integral is the limit in $H$ of $\int_0^R e^{-st}\mathsf{S}(t)f\,dt$ as $R \to \infty$. This $w$ is written $(s + A)^{-1}f$.
5. (Compatibility condition) Let $T > 0$ and let $u$ be the weak solution for the data $f$, $F$.
   - (i) If $F = 0$, then $u \in C^1([0, T]; H)$ exactly when $f \in D(A)$.
   - (ii) If $F \in C^1([0, T]; H)$ and $f \in D(A)$, then $u \in C^1([0, T]; H)$. In this case $u(t) \in D(A)$ and $u'(t) + Au(t) = \operatorname{proj}_{H_0}F(t)$ for all $t \in [0, T]$.
6. (Agreement with solutions of the heat equation) Let $\Omega$ be a nonempty bounded open subset of $\mathbb{R}^n$, $V = \mathbf{H}^1_0(\Omega)$, $H = \mathbf{L}^2(\Omega)$, $a(v, w) = \langle \mathsf{D}v, \mathsf{D}w \rangle$ and $f \in \mathbf{L}^2(\Omega)$. Let $U$ be the smooth solution in $\Omega \times (0, \infty)$ that part (5) of the entry on the Dirichlet problem on a bounded domain gives for $f$. Then for $t > 0$ we have $U(\cdot, t) \in \mathcal{R}^2(\Omega)$, and the element it gives is $\mathsf{S}(t)f$.
:::

## 직관

시각 $s$만큼 식힌 뒤 그 상태를 새 초깃값으로 삼아 $t$만큼 더 식히면 처음부터 $s + t$만큼 식힌 것과 같습니다. 이것이 반군의 등식입니다. 실수 전체에서는 [[heat-kernel|열핵]]의 (4)에서 합성곱으로 같은 등식을 보았습니다. 여기서는 핵을 적을 수 없는 영역에서도 작용소로 같은 말을 합니다.

계수로 보면 $\mathsf{S}(t)$는 $k$번째 좌표에 $e^{-\lambda_kt}$를 곱하는 일입니다. 숫자 $e^{-\lambda t}$가 $\lambda$로 정해지듯 반군은 $A$로 정해지고, $\mathsf{S}(t)$를 $e^{-tA}$로 적는 책도 많습니다. 다만 $A$는 $H_0$ 전체에서 정해지지 않습니다. $\lambda_k$가 한없이 커지면 $\lambda_k$를 곱한 계수의 제곱합이 발산할 수 있기 때문입니다. 그래서 $D(A)$가 필요합니다.

(3)은 시각이 조금만 지나도 이 걱정이 사라진다는 것입니다. 지수함수는 $\lambda_k$의 어떤 거듭제곱보다 세므로 $\mathsf{S}(t)f$에는 $A$를 몇 번이든 쓸 수 있습니다. 대신 $t = 0$까지 매끄러운지는 초깃값에 달려 있습니다. (5)에서 $f \in D(A)$는 초깃값이 경계 조건과 맞고 공간에서 두 번 미분될 만큼 좋다는 뜻입니다.

(4)는 이 반군의 라플라스 변환이 정상 문제를 푸는 작용소라는 것입니다. 시각에 대한 변환으로 포물형 문제를 정상 문제로 바꾸는 방법의 작용소 꼴입니다.

## 증명

:::idea
모든 주장을 계수로 옮긴다. 계수마다의 등식은 지수함수의 계산이고, 급수의 수렴은 제곱합의 꼬리가 고르게 작다는 것으로 확인한다. 미분은 시험벡터 $e_k$로 재고, 후보가 연속이라는 것을 먼저 보인다.
:::

:::hint
$x \ge 0$에서 $x^{2j}e^{-2tx}$의 최댓값은 어디에서 나오는가?
:::

:::hint
(2)의 (ii)에서 $0 \le \lambda - \frac{1 - e^{-\lambda t}}{t} \le \lambda$임을 써라.
:::

:::hint
(5)의 (ii)에서는 $\lambda\int_0^t e^{-\lambda(t - s)}G(s)\,ds$를 부분적분하여 $\lambda$를 없애라.
:::

:::proof
$\{e_k\}$는 $H_0$의 정규직교 기저이므로 $x, y \in H_0$이면 [[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]]의 (2)에 의해 $\langle x, y \rangle = \sum_k x_ky_k$, $\lVert x \rVert^2 = \sum_k x_k^2$이다. 제곱합이 유한한 계수는 $H_0$의 벡터를 하나 준다.

**(1).** $0 < e^{-\lambda_kt} \le 1$이므로 $\mathsf{S}(t)f$는 정해지고, [[existence-of-weak-parabolic-solutions|약해의 존재와 에너지 어림]]의 (1)에 의해 $F = 0$인 문제의 약해의 값이다. (i)의 두 등식은 계수의 등식 $e^0 = 1$, $e^{-\lambda_k(s + t)} = e^{-\lambda_ks}e^{-\lambda_kt}$이다. $\langle \mathsf{S}(t)x, y \rangle = \sum_k e^{-\lambda_kt}x_ky_k = \langle x, \mathsf{S}(t)y \rangle$이므로 자기수반작용소의 (1)에 의해 자기수반이다. $\lVert \mathsf{S}(t)x \rVert^2 \le e^{-2\lambda_1t}\lVert x \rVert^2$이고 $x = e_1$에서 등호가 성립하므로 작용소 노름은 $e^{-\lambda_1t}$이다. (ii)는 모든 $T$에서 약해가 $[0, T]$에서 연속이라는 것이다.

(iii). $(\mathsf{S}(t) - \mathsf{S}(0))x$의 계수는 $-(1 - e^{-\lambda_kt})x_k$이므로 작용소 노름은 $1$ 이하이다. $I = \mathbb{N}$이면 [[eigenvalues-of-a-compactly-embedded-form|콤팩트하게 들어가는 공간의 고윳값]]의 (1)에 의해 $\lambda_k \to \infty$이고, $x = e_k$에서의 노름 $1 - e^{-\lambda_kt}$은 $1$로 수렴한다.

**(2)의 (i).** $u \in D(A)$이고 $h = Au$이면 $v = e_k$를 넣어 $\lambda_ku_k = h_k$를 얻는다. 따라서 $\sum_k\lambda_k^2u_k^2 = \lVert h \rVert^2 < \infty$이고 $h = \sum_k\lambda_ku_ke_k$이다. 거꾸로 $u \in H_0$이고 $\sum_k\lambda_k^2u_k^2 < \infty$라 하자. $\lambda_k \ge \lambda_1 > 0$이므로 $\sum_k\lambda_ku_k^2 \le \lambda_1^{-1}\sum_k\lambda_k^2u_k^2 < \infty$이고, 고유계 항목의 (4)의 (ii)에 의해 $u \in V$이다. $h = \sum_k\lambda_ku_ke_k$로 두면 그 항목의 (3)에 의해 모든 $v \in V$에서 $a(v, u) = \sum_k\lambda_kv_ku_k = \langle v, h \rangle$이다.

**(2)의 (ii).** $t > 0$에서 $d_k(t) = t^{-1}(1 - e^{-\lambda_kt})$로 두면 $t^{-1}(\mathsf{S}(t)f - f)$의 계수는 $-d_k(t)f_k$이고, $t \to 0+$일 때 $d_k(t) \to \lambda_k$이다. 또 $0 \le 1 - e^{-y} \le y$($y \ge 0$)이므로 $0 \le d_k(t) \le \lambda_k$이다. 극한 $g$가 있으면 $g \in H_0$이고 $e_k$와의 내적을 취해 $g_k = -\lambda_kf_k$이므로 $\sum_k\lambda_k^2f_k^2 < \infty$이다. (i)에 의해 $f \in D(A)$이고 $g = -Af$이다. 거꾸로 $f \in D(A)$이면 모든 $N$에서
$$
\begin{aligned}
&\Bigl\lVert \frac{\mathsf{S}(t)f - f}{t} + Af \Bigr\rVert^2 \\
&\quad = \sum_{k \in I}(\lambda_k - d_k(t))^2f_k^2 \\
&\quad \le \sum_{k \le N}(\lambda_k - d_k(t))^2f_k^2 + \sum_{k > N}\lambda_k^2f_k^2
\end{aligned}
$$
이다. 둘째 합이 작아지게 $N$을 잡은 뒤 $t$를 $0$으로 보내면 된다.

**(3)의 (i).** $j \ge 1$일 때 $x \ge 0$에서 $x^{2j}e^{-2tx}$의 최댓값은 $x = \frac{j}{t}$에서의 $\bigl(\frac{j}{et}\bigr)^{2j}$이다. $j = 0$이면 최댓값은 $1$이다. 그러므로 $\sum_k\lambda_k^{2j}e^{-2\lambda_kt}f_k^2 \le \bigl(\frac{j}{et}\bigr)^{2j}\lVert f \rVert^2$이다. $f \in D(A^j)$이면 $A^j\mathsf{S}(t)f$와 $\mathsf{S}(t)A^jf$의 계수는 모두 $\lambda_k^je^{-\lambda_kt}f_k$이고, 노름의 어림은 (1)의 (i)이다.

**(3)의 (ii).** $u_j(t) = (-1)^jA^j\mathsf{S}(t)f$로 두자. $\tau > 0$이면 $t \ge \tau$에서
$$
\sum_{k > N}\lambda_k^{2j}e^{-2\lambda_kt}f_k^2 \le \Bigl(\frac{j}{e\tau}\Bigr)^{2j}\sum_{k > N}f_k^2
$$
이므로, 시각의 힐베르트 공간 값 함수의 (5)에 의해 $u_j$는 $[\tau, \infty)$에서 연속이고, 따라서 $(0, \infty)$에서 연속이다. $\langle e_k, u_j(t) \rangle = (-\lambda_k)^je^{-\lambda_kt}f_k$의 도함수는 $(-\lambda_k)^{j + 1}e^{-\lambda_kt}f_k = \langle e_k, u_{j + 1}(t) \rangle$이다. $e_k$들의 생성은 $H_0$에서 조밀하므로 같은 항목의 (2)의 (ii)를 힐베르트 공간 $H_0$에 쓰면 $u_j' = u_{j + 1}$이다. $u_0 = u$에서 시작해 되풀이하면 된다.

**(4).** $w \in D(A)$이면 $sw + Aw = f$는 모든 $k$에서 $(s + \lambda_k)w_k = f_k$라는 것과 같으므로 그런 $w$는 많아야 하나이다. $w_k = \frac{f_k}{s + \lambda_k}$로 두면 $w_k^2 \le s^{-2}f_k^2$이고 $\lambda_k^2w_k^2 \le f_k^2$이므로 (2)의 (i)에 의해 $w \in D(A)$이다. $R > 0$이라 하자. $e^{-st}\mathsf{S}(t)f$는 $[0, R]$에서 연속이고, [[integral-of-a-banach-valued-function|바나흐 공간값 함수의 적분]]의 (2)의 (iii)과 (iv)에 의해 $\int_0^R e^{-st}\mathsf{S}(t)f\,dt$는 $H_0$의 벡터이며 그 계수는
$$
\begin{aligned}
&\int_0^R e^{-(s + \lambda_k)t}f_k\,dt \\
&\quad = \bigl(1 - e^{-(s + \lambda_k)R}\bigr)w_k
\end{aligned}
$$
이다. 따라서 $w$와의 거리는 $e^{-sR}\lVert w \rVert$ 이하이고 $R \to \infty$일 때 $0$으로 간다.

**(5)의 (ii).** $f \in D(A)$, $F \in C^1([0, T]; H)$라 하고 $c_k(t) = \langle u(t), e_k \rangle$, $F_k(t) = \langle F(t), e_k \rangle$로 쓰자. $F_k$는 연속미분가능하고 $F_k' = \langle F', e_k \rangle$이다. 약해의 존재와 에너지 어림의 (1)에 의해
$$
\begin{aligned}
c_k(t) &= e^{-\lambda_kt}f_k \\
&\quad + e^{-\lambda_kt}\int_0^t e^{\lambda_ks}F_k(s)\,ds
\end{aligned}
$$
이고, 부분적분하면
$$
\begin{aligned}
&\lambda_ke^{-\lambda_kt}\int_0^t e^{\lambda_ks}F_k(s)\,ds \\
&\quad = F_k(t) - e^{-\lambda_kt}F_k(0) \\
&\qquad - \int_0^t e^{-\lambda_k(t - s)}F_k'(s)\,ds
\end{aligned}
$$
이다. $c_k' = -\lambda_kc_k + F_k$에 넣으면
$$
\begin{aligned}
c_k'(t) &= e^{-\lambda_kt}\bigl(F_k(0) - \lambda_kf_k\bigr) \\
&\quad + \int_0^t e^{-\lambda_k(t - s)}F_k'(s)\,ds
\end{aligned}
$$
이다. 오른쪽은 초깃값이 $\operatorname{proj}_{H_0}F(0) - Af \in H_0$이고 열원이 $F'$인 포물형 문제의 약해 $w$의 계수이다. $w \in C([0, T]; H)$이고 $[0, T]$에서 $\langle e_k, u \rangle' = \langle e_k, w \rangle$이므로, $H_0$에서 시각의 힐베르트 공간 값 함수의 (2)의 (ii)를 쓰면 $u \in C^1([0, T]; H)$이고 $u' = w$이다. $\lambda_kc_k(t) = F_k(t) - w_k(t)$의 제곱합은 유한하므로 (2)의 (i)에 의해 $u(t) \in D(A)$이고 $Au(t) = \operatorname{proj}_{H_0}F(t) - u'(t)$이다.

**(5)의 (i).** $f \in D(A)$이면 $F = 0$인 (ii)이다. 거꾸로 $u(t) = \mathsf{S}(t)f$가 $0$에서 미분가능하면 (2)의 (ii)에 의해 $f \in D(A)$이다.

**(6).** [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (2)에 의해 $H_0 = \mathbf{L}^2(\Omega)$이다. 유계 영역의 디리클레 문제의 (5)에 의해 $U(\cdot, t)$는 $\sum_k e^{-\lambda_kt}f_kU_k$의 합이고, 여기서 $U_k$는 $J_\Omega U_k = e_k$인 매끄러운 함수이며, 이 급수는 $\Omega \times (0, \infty)$의 콤팩트 집합마다 고르게 수렴한다. $t > 0$을 잡고 부분합을 $s_N$이라 하자. $\lVert J_\Omega s_N \rVert^2 = \sum_{k \le N}e^{-2\lambda_kt}f_k^2 \le \lVert f \rVert^2$이다.

$\varphi \in C_c(\Omega)$가 $0 \le \varphi \le 1$을 만족하면 $\varphi s_N^2$은 $\varphi U(\cdot, t)^2$으로 고르게 수렴하고 모두 같은 콤팩트 집합 밖에서 $0$이므로
$$
\begin{aligned}
\int_\Omega \varphi\,U(\cdot, t)^2 &= \lim_{N \to \infty}\int_\Omega \varphi s_N^2 \\
&\le \lVert f \rVert^2
\end{aligned}
$$
이다. 콤팩트 집합 $K \subseteq \Omega$에서 충분히 작은 $\delta > 0$을 잡아 $\varphi(x) = \max\{0, 1 - \delta^{-1}\operatorname{dist}(x, K)\}$로 두면 $K$에서 $1$인 이런 $\varphi$이므로 $\int_\Omega U(\cdot, t)^2 \le \lVert f \rVert^2$이고, $U(\cdot, t)$는 연속이므로 $\mathcal{R}^2(\Omega)$의 원소이다. $\varphi \in C_c(\Omega)$이면 같은 까닭으로
$$
\begin{aligned}
\langle J_\Omega\varphi, J_\Omega U(\cdot, t) \rangle &= \lim_{N \to \infty}\int_\Omega \varphi s_N \\
&= \langle J_\Omega\varphi, \mathsf{S}(t)f \rangle
\end{aligned}
$$
이다. 마지막 등호는 $J_\Omega s_N \to \mathsf{S}(t)f$이기 때문이다. [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]에 의해 $J_\Omega\varphi$ 전체는 조밀하므로 $J_\Omega U(\cdot, t) = \mathsf{S}(t)f$이다.
:::

## 예시와 반례

:::example[한 번은 미분되고 두 번은 미분되지 않는 출발]
$\Omega = (0, 1)$의 디리클레 문제에서 $f$가 $x(1 - x)$가 주는 원소라 합시다. 이 함수는 끝점에서 $0$이고 둘째 도함수가 $-2$이므로, [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $f \in V$이고 모든 $v \in V$에서 $a(v, f) = \langle v, J_\Omega2 \rangle$입니다. 곧 $f \in D(A)$이고 $Af = J_\Omega2$입니다. (5)에 의해 $u(t) = \mathsf{S}(t)f$는 $C^1([0, T]; H)$의 원소이고 $u'(0) = -J_\Omega2$입니다.

두 번째 도함수는 $0$까지 이어지지 않습니다. $u' = -\mathsf{S}(\cdot)Af$이므로 $u'$이 $C^1([0, T]; H)$에 들려면 $Af \in D(A)$여야 합니다. $Af$의 계수는 $k$가 홀수일 때 $\frac{4\sqrt{2}}{k\pi}$이고, $\lambda_k$를 곱하면 $4\sqrt{2}\,k\pi$가 되어 제곱합이 발산합니다. 상수함수 $2$가 경계 온도 $0$과 맞지 않기 때문입니다.
:::

:::example[분해식을 식으로]
같은 문제에서 $f = J_\Omega1$이고 $s = 1$이면 $w = (1 + A)^{-1}f$는 $w - w'' = 1$, $w(0) = w(1) = 0$의 해
$$
w(x) = 1 - \frac{\cosh(x - \frac{1}{2})}{\cosh\frac{1}{2}}
$$
가 주는 원소입니다. (4)에 의해 이것은 처음 온도가 $1$이고 양 끝의 온도가 $0$인 막대의 온도에 $e^{-t}$를 곱해 모든 시각에 걸쳐 더한 것입니다. 가운데의 값은 $1 - 1/\cosh\frac{1}{2} = 0.11318$입니다.
:::

:::counterexample[정의역 밖의 초깃값]
$f = J_\Omega1$이면 $\lambda_kf_k = 2\sqrt{2}\,k\pi$($k$는 홀수)의 제곱합이 발산하므로 $f \notin D(A)$입니다. 막대 안쪽의 온도는 처음에 거의 변하지 않지만 $t^{-1}(\mathsf{S}(t)f - f)$는 $H$에서 수렴하지 않습니다. 끝점 가까이에서 온도가 $1$에서 $0$으로 급히 떨어지는 부분이 $\mathbf{L}^2$의 노름으로 $t$보다 느리게 작아지기 때문입니다.
:::

:::counterexample[시각을 거꾸로 돌리기]
$V$가 무한차원이면 $t > 0$에서 $\mathsf{S}(t)$는 단사이지만 전사가 아닙니다. $\mathsf{S}(t)f = 0$이면 모든 $f_k = 0$이므로 단사입니다. 전사가 아닌 것은 $\lambda_k \to \infty$에서 나옵니다. 자연수 $n$마다 $e^{\lambda_kt} \ge n$이고 앞에서 정한 번호들보다 큰 가장 작은 $k$를 $k_n$이라 하고, $k_n$번째 계수가 $\frac{1}{n}$이고 나머지 계수가 $0$인 $g \in H_0$을 생각합니다. $g = \mathsf{S}(t)f$이려면 $f_{k_n} = \frac{1}{n}e^{\lambda_{k_n}t} \ge 1$이어야 하므로 제곱합이 발산합니다. 그래서 반군을 음의 시각으로 늘여 군으로 만들 수 없습니다.
:::

## 확인 질문

:::check[D(A)의 제곱]
$u \in D(A)$이고 $Au \in D(A)$인 것과 $u \in D(A^2)$인 것은 같습니까?

---

같습니다. $Au$의 계수는 $\lambda_ku_k$이므로 앞의 조건은 $\sum_k\lambda_k^2u_k^2 < \infty$와 $\sum_k\lambda_k^4u_k^2 < \infty$입니다. $\lambda_k^2 \le \lambda_1^{-2}\lambda_k^4$이므로 뒤의 것이 앞의 것을 줍니다.
:::

:::check[열원이 있을 때의 초깃값]
$F$가 시각에 상관없는 $h \in H_0$이고 $f = 0$이면 $u$는 $C^1([0, T]; H)$의 원소입니까? $h$가 경계에서 $0$이어야 합니까?

---

$0 \in D(A)$이고 상수인 $F$는 $C^1([0, T]; H)$의 원소이므로 (5)의 (ii)에 의해 그렇습니다. $u'(t) = \mathsf{S}(t)h$이고, $h$에는 $H_0$의 원소라는 것 말고 아무 조건도 필요 없습니다.
:::

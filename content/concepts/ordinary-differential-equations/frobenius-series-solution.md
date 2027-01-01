---
title: 프로베니우스 급수해
title_en: Frobenius Series Solutions
aliases: [프로베니우스 방법, 프로베니우스 급수, 결정방정식의 큰 근의 해, method of Frobenius, Frobenius series, Fuchs' theorem]
kind: theorem
field: ordinary-differential-equations
msc: ["34A30", "34A25"]
level: undergrad
summary: "확정 특이점을 갖는 방정식 x²y″ + xp(x)y′ + q(x)y = 0 에 x^t 과 멱급수의 곱을 넣었을 때의 계수의 식을 구하고, 그 점화식으로 정한 멱급수가 p, q 의 멱급수가 수렴하는 구간 전체에서 수렴한다는 것을 증명한다. 결정방정식의 큰 실근 r 마다 상수항이 1 인 멱급수를 x^r 에 곱한 해가 정확히 하나 있고, 두 근의 차가 정수가 아니면 작은 근의 해와 함께 해 공간의 기저이다. 0 이 보통점이면 모든 해가 멱급수이다."
requires: [real-number-arithmetic, order-properties-of-reals, archimedean-property, absolute-value, maximum-of-finite-set, strong-induction, recursion-theorem, real-valued-function, one-sided-limit, function-diverges-to-infinity, limits-of-exponential-logarithm-and-powers, derivative-rules, higher-derivative, real-power, exponential-power-series, series-indexed-from-zero, rearranging-a-finite-sum, cauchy-product, power-series, power-series-comparison-lemma, factorial-from-zero, linear-independence, basis, solution-space-of-order-n-equation, equation-with-a-regular-singular-point]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "4.2절 The Frobenius method for second-order equations, 식 (4.31)–(4.41) (pp.118–119), Theorem 4.5 (Fuchs) (pp.119–120)와 그 증명 (p.120)"
    checked: original
    note: "출처는 복소 계수 방정식을 다루고, 이 항목은 실계수 방정식을 x > 0 에서만 다룬다. (1)의 계수의 식은 (4.35)이고 합의 첨자를 뒤집어 적었다. (4)의 점화식은 (4.39), (5)는 Theorem 4.5 의 Case 1 이다. (2)의 증명은 Theorem 4.5 의 증명과 같은 생각, 곧 |h_j|R^j 이 유계라는 것을 |p_j|R^j, |q_j|R^j 의 합으로 어림해 귀납으로 보이는 것이다. 이 항목은 오른쪽에 수열 (d_n) 이 있는 경우까지 한 번에 다루고, 결정방정식의 근이 아닌 t 도 허락한다. 출처의 증명은 u₁, u₂ 가 분명히 일차독립이라고만 적고, (5)의 증명은 x 를 0 으로 보내 보인다."
  - ref: trench-differential-equations-bvp
    loc: "The Method of Frobenius I 절, Theorem 7.5.1, Theorem 7.5.2, Theorem 7.5.3, 이 판의 book/chapters/07/7.5.tex:47–75, 155–193, 208–241; 연습문제 7.5.52, 7.5.57, 7.5.58, 7.5.tex:719–735, 858–904"
    checked: original
    note: "출처의 정리들은 계수가 2차 이하 다항식인 경우이고, 수렴의 증명은 생략한다고 적는다(7.5.tex:191–193). 연습문제 7.5.57 과 7.5.58 이 멱급수 계수의 경우의 대입 공식과 점화식을 묻고, y″ 의 계수까지 멱급수로 둔 것이 (1)과 다르다. (5)의 일차독립의 증명은 연습문제 7.5.52 의 힌트와 같이 x^{r − s} 을 남기고 x 를 0 으로 보낸다. 예시 '결정방정식의 근이 $0$과 $1/2$인 방정식'은 연습문제 7.5.55 의 (c)의 꼴에 드는 방정식이다."
  - ref: lebl-diffyqs
    loc: "7.3.2소절 The method of Frobenius, Theorem 7.3.1 (p.345), 방법의 (i)–(iii) (p.346), 연습문제 7.3.1 의 (c) (p.348)"
    checked: original
    note: "쪽수는 2026년 12월 11일의 6.12판 PDF 로 확인했다. 출처는 확정 특이점이 있으면 x^r 에 멱급수를 곱한 꼴의 해가 적어도 하나 있다는 Theorem 7.3.1 을 증명 없이 적고, 근의 차가 정수가 아니면 일차독립인 해 둘을 얻는다고 적는다. 연습문제 7.3.1 의 (c)는 차수 1 인 베셀 방정식에 x^{−1}Σb_k x^k (b₀ ≠ 0) 꼴의 해가 없다는 것을 묻고, 반례 '작은 근에서 점화식이 막히는 방정식'은 다른 방정식에서 같은 일을 보인 것이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 설명 글의 일반 문장 넷(새 계수의 크기, b_N 의 선택, 로그가 나오는 경우, 반례 제목)과 반례의 계산을 고쳤다. 지휘자가 진술·증명과 예시의 계산을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
구간 $J$, $J$의 계수열 $(p_n)_{n \ge 0}$, $(q_n)_{n \ge 0}$과 그 합 $p$, $q$, $J$ 위의 $(p, q)$의 방정식, 보통점, 결정다항식 $\mathcal{I}$와 결정방정식의 실근은 [[equation-with-a-regular-singular-point|확정 특이점을 갖는 방정식]]의 것이다. 양수의 실수 거듭제곱 $x^t$은 [[real-power]]의 것이고, 해 공간과 기저는 [[solution-space-of-order-n-equation]]과 [[basis]]의 것이며, $0$에서 오른쪽에서 수렴한다는 것과 $0^+$에서 $\infty$로 발산한다는 것은 [[one-sided-limit]]과 [[function-diverges-to-infinity]]의 것이다.

**계수의 식.** 실수 $t$와 0부터 번호가 붙은 수열 $b = (b_n)_{n \ge 0}$과 $0$ 이상인 정수 $n$에 대하여
$$
\begin{aligned}
&\Lambda_n(t, b) = \mathcal{I}(t + n)b_n \\
&\quad + \sum_{k=0}^{n-1}\bigl((t + k)p_{n-k} + q_{n-k}\bigr)b_k
\end{aligned}
$$
로 쓴다. $n = 0$이면 합은 빈 합이므로 $\Lambda_0(t, b) = \mathcal{I}(t)b_0$이다.

다음이 성립한다. 아래에서 $t$는 실수이고, $b = (b_n)_{n \ge 0}$과 $(d_n)_{n \ge 0}$은 0부터 번호가 붙은 수열이다.

1. (대입) $b$가 $J$의 계수열이라 하고, $x \in J$에서 $u(x) = x^t\sum_{n=0}^{\infty} b_n x^n$이라 하자. 그러면 $u$는 $2$번 미분가능하고, $n$에서의 값이 $\Lambda_n(t, b)$인 수열은 $J$의 계수열이며, 모든 $x \in J$에서
   $$
   \begin{aligned}
   &x^2u''(x) + xp(x)u'(x) + q(x)u(x) \\
   &\quad = x^t\sum_{n=0}^{\infty} \Lambda_n(t, b)x^n
   \end{aligned}
   $$
   이다. 따라서 $u$가 $(p, q)$의 방정식의 해인 것은 정확히 $0$ 이상인 모든 정수 $n$에서 $\Lambda_n(t, b) = 0$일 때이다. 특히 $u$가 해이고 $b_0 \ne 0$이면 $\mathcal{I}(t) = 0$이다.
2. (수렴) $(d_n)_{n \ge 0}$이 $J$의 계수열이고, 자연수 $K$가 있어 $n \ge K$인 모든 정수 $n$에서 $\Lambda_n(t, b) = d_n$이면, $b$는 $J$의 계수열이다.
3. (점화식) $Z_t = \{n \in \mathbb{Z} : n \ge 0,\ \mathcal{I}(t + n) = 0\}$이라 하고, $n \in Z_t$마다 실수 $\beta_n$이 정해져 있다고 하자. 그러면 $n \in Z_t$이면 $b_n = \beta_n$이고, $0$ 이상이며 $Z_t$에 들지 않는 모든 정수 $n$에서 $\Lambda_n(t, b) = d_n$인 수열 $b$가 정확히 하나 있다. 이에 더해 $(d_n)_{n \ge 0}$이 $J$의 계수열이면 이 $b$도 $J$의 계수열이다.
4. (급수해) $r$이 결정방정식의 실근이고 모든 자연수 $n$에서 $\mathcal{I}(r + n) \ne 0$이라 하자. 그러면 $J$의 계수열 $(a_n)_{n \ge 0}$으로서 $a_0 = 1$이고, $x \in J$에서의 값이
   $$
   y(x) = x^r\sum_{n=0}^{\infty} a_n x^n
   $$
   인 함수 $y$가 $J$ 위에서 $(p, q)$의 방정식의 해인 것이 정확히 하나 있다. 이 수열은 $a_0 = 1$과, 모든 자연수 $n$에서의
   $$
   \begin{aligned}
   a_n &= -\mathcal{I}(r + n)^{-1} \\
   &\quad \cdot \sum_{k=0}^{n-1}\bigl((r + k)p_{n-k} + q_{n-k}\bigr)a_k
   \end{aligned}
   $$
   으로 정해진다. 이 $y$를 실근 $r$의 **프로베니우스 급수해**(Frobenius series solution)라 한다.
5. (두 실근) $r \ge s$이고 결정방정식의 실근이 $r$, $s$라 하자($r = s$여도 된다). $r$의 프로베니우스 급수해 $y_1$이 있다. $r - s$가 정수가 아니면 $s$의 프로베니우스 급수해 $y_2$도 있고, $y_1$, $y_2$는 $J$ 위의 해 공간의 기저이다.
6. ($0$ 근처) $y$가 실근 $r$의 프로베니우스 급수해라 하자. $x \in J$에서의 값이 $x^{-r}y(x)$인 함수는 $0$에서 오른쪽에서 $1$로 수렴한다. 따라서 양의 실수 $\delta$가 있어 $x < \delta$인 모든 $x \in J$에서 $0 < y(x)$이다. 또 $0$에서 오른쪽에서 $y$는 $r > 0$이면 $0$으로, $r = 0$이면 $1$로 수렴하고, $r < 0$이면 $y$는 $0^+$에서 $\infty$로 발산한다.
7. (보통점) $0$이 보통점이라 하자. 실수 $\beta_0$, $\beta_1$마다 $J$의 계수열 $(b_n)_{n \ge 0}$으로서 $b_0 = \beta_0$, $b_1 = \beta_1$이고 $x \in J$에서의 값이 $\sum_{n=0}^{\infty} b_n x^n$인 함수가 $(p, q)$의 방정식의 해인 것이 정확히 하나 있다. 이 수열은 $n \ge 2$인 모든 정수 $n$에서
   $$
   \begin{aligned}
   &n(n - 1)b_n \\
   &\quad = -\sum_{k=0}^{n-1}(kp_{n-k} + q_{n-k})b_k
   \end{aligned}
   $$
   를 만족한다. $J$ 위의 모든 해는 이런 꼴이고, $(\beta_0, \beta_1)$이 $(1, 0)$일 때와 $(0, 1)$일 때의 두 해는 해 공간의 기저이다.
:::

:::english
The interval $J$, coefficient sequences $(p_n)_{n \ge 0}$, $(q_n)_{n \ge 0}$ of $J$ and their sums $p$, $q$, the equation of $(p, q)$ on $J$, ordinary points, the indicial polynomial $\mathcal{I}$ and the real roots of the indicial equation are those of the entry on equations with a regular singular point. Real powers $x^t$ of positive numbers are those of the entry on real powers; solution spaces and bases are those of the respective entries; and convergence from the right at $0$ and divergence to $\infty$ at $0^+$ are those of the entries on one-sided limits and on functions diverging to infinity.

**The coefficient expression.** For a real number $t$, a sequence $b = (b_n)_{n \ge 0}$ indexed from zero and an integer $n \ge 0$, write
$$
\begin{aligned}
&\Lambda_n(t, b) = \mathcal{I}(t + n)b_n \\
&\quad + \sum_{k=0}^{n-1}\bigl((t + k)p_{n-k} + q_{n-k}\bigr)b_k.
\end{aligned}
$$
If $n = 0$ the sum is empty, so $\Lambda_0(t, b) = \mathcal{I}(t)b_0$.

The following hold. Below, $t$ is a real number, and $b = (b_n)_{n \ge 0}$ and $(d_n)_{n \ge 0}$ are sequences indexed from zero.

1. (Substitution) Let $b$ be a coefficient sequence of $J$ and let $u(x) = x^t\sum_{n=0}^{\infty} b_n x^n$ for $x \in J$. Then $u$ is twice differentiable, the sequence with value $\Lambda_n(t, b)$ at $n$ is a coefficient sequence of $J$, and for every $x \in J$
   $$
   \begin{aligned}
   &x^2u''(x) + xp(x)u'(x) + q(x)u(x) \\
   &\quad = x^t\sum_{n=0}^{\infty} \Lambda_n(t, b)x^n.
   \end{aligned}
   $$
   Hence $u$ is a solution of the equation of $(p, q)$ exactly when $\Lambda_n(t, b) = 0$ for every integer $n \ge 0$. In particular, if $u$ is a solution and $b_0 \ne 0$, then $\mathcal{I}(t) = 0$.
2. (Convergence) If $(d_n)_{n \ge 0}$ is a coefficient sequence of $J$ and there is a natural number $K$ such that $\Lambda_n(t, b) = d_n$ for every integer $n \ge K$, then $b$ is a coefficient sequence of $J$.
3. (Recurrence) Let $Z_t = \{n \in \mathbb{Z} : n \ge 0,\ \mathcal{I}(t + n) = 0\}$, and suppose a real number $\beta_n$ is given for each $n \in Z_t$. Then there is exactly one sequence $b$ such that $b_n = \beta_n$ if $n \in Z_t$, and $\Lambda_n(t, b) = d_n$ for every integer $n \ge 0$ not in $Z_t$. If in addition $(d_n)_{n \ge 0}$ is a coefficient sequence of $J$, then so is this $b$.
4. (Series solutions) Let $r$ be a real root of the indicial equation and suppose $\mathcal{I}(r + n) \ne 0$ for every natural number $n$. Then there is exactly one coefficient sequence $(a_n)_{n \ge 0}$ of $J$ such that $a_0 = 1$ and the function $y$ with value
   $$
   y(x) = x^r\sum_{n=0}^{\infty} a_n x^n
   $$
   at $x \in J$ is a solution on $J$ of the equation of $(p, q)$. This sequence is determined by $a_0 = 1$ and, for every natural number $n$,
   $$
   \begin{aligned}
   a_n &= -\mathcal{I}(r + n)^{-1} \\
   &\quad \cdot \sum_{k=0}^{n-1}\bigl((r + k)p_{n-k} + q_{n-k}\bigr)a_k.
   \end{aligned}
   $$
   This $y$ is called the **Frobenius series solution** of the real root $r$.
5. (Two real roots) Let $r \ge s$ and let the real roots of the indicial equation be $r$, $s$ ($r = s$ is allowed). The Frobenius series solution $y_1$ of $r$ exists. If $r - s$ is not an integer, then the Frobenius series solution $y_2$ of $s$ also exists, and $y_1$, $y_2$ is a basis of the solution space on $J$.
6. (Near $0$) Let $y$ be the Frobenius series solution of a real root $r$. The function with value $x^{-r}y(x)$ at $x \in J$ converges to $1$ from the right at $0$. Hence there is a positive real number $\delta$ such that $0 < y(x)$ for every $x \in J$ with $x < \delta$. Moreover, from the right at $0$, $y$ converges to $0$ if $r > 0$ and to $1$ if $r = 0$, and $y$ diverges to $\infty$ at $0^+$ if $r < 0$.
7. (Ordinary points) Let $0$ be an ordinary point. For real numbers $\beta_0$, $\beta_1$ there is exactly one coefficient sequence $(b_n)_{n \ge 0}$ of $J$ such that $b_0 = \beta_0$, $b_1 = \beta_1$ and the function with value $\sum_{n=0}^{\infty} b_n x^n$ at $x \in J$ is a solution of the equation of $(p, q)$. This sequence satisfies, for every integer $n \ge 2$,
   $$
   \begin{aligned}
   &n(n - 1)b_n \\
   &\quad = -\sum_{k=0}^{n-1}(kp_{n-k} + q_{n-k})b_k.
   \end{aligned}
   $$
   Every solution on $J$ has this form, and the two solutions for $(\beta_0, \beta_1)$ equal to $(1, 0)$ and $(0, 1)$ form a basis of the solution space.
:::

## 직관

오일러 방정식의 해는 $x^r$이었습니다. $p$와 $q$가 상수가 아니면 $x^r$만으로는 방정식이 맞지 않고, $x^{r+1}$, $x^{r+2}$, …의 항이 남습니다. 프로베니우스의 방법은 남은 항을 낮은 차수부터 하나씩 지워 가는 것입니다. $x^{r+1}$ 항을 지우려고 $a_1x^{r+1}$을 더하고, 그래서 새로 생긴 것까지 모아 $x^{r+2}$ 항을 $a_2x^{r+2}$로 지우고, 이것을 끝없이 되풀이합니다.

$n$번째 걸음에서 더하는 $a_nx^{r+n}$이 $x^{r+n}$ 항에 만드는 것은 $\mathcal{I}(r + n)a_n$입니다. 그래서 $\mathcal{I}(r + n) \ne 0$이면 $a_n$을 골라 그 항을 지울 수 있고, 고르는 방법은 하나뿐입니다. 큰 근 $r$에서 시작하면 결코 막히지 않습니다. 작은 근에서 시작하면 $r - s$가 자연수일 때 한 번 막힐 수 있습니다. (3)은 막히는 번호 $n \in Z_t$에서는 방정식을 포기하고 $b_n$을 마음대로 정한 뒤 계속 가는 꼴로 적어 두었습니다.

이렇게 얻은 급수가 정말 수렴할까요? $n$이 크면 $\mathcal{I}(t + n)$은 $n^2$만큼 크고, 지워야 할 합은 앞의 계수들에 많아야 $n$에 비례하는 수를 곱해 더한 것입니다. 그 합을 $n^2$만 한 수로 나누므로, $J$의 점 $\sigma$를 잡아 $|b_n|\sigma^n$으로 크기를 재면 어느 번호부터는 앞의 값들의 최댓값과 $1$ 가운데 큰 쪽을 넘지 못합니다. 그래서 해의 급수는 $J$의 모든 점에서 수렴합니다.

## 증명

:::idea
(1)은 $x^t$과 멱급수의 곱을 미분하고 코시 곱으로 계수를 모은 것이다. (2)는 $\sigma \in J$를 잡고 $|b_n|\sigma^n$이 유계라는 것을 보인다. $|\mathcal{I}(t + n)|$은 $n^2$의 크기로 자라고, $\Lambda_n(t, b) = d_n$의 나머지 항은 $n$의 크기에 앞의 $|b_k|\sigma^k$의 최댓값을 곱한 것으로 눌리기 때문이다. (3)–(7)은 점화식이 계수를 차례로 정한다는 것과 (1), (2)에서 나온다.
:::

:::hint
(2)에서 $n$이 충분히 크면
$$
|\mathcal{I}(t + n)| \ge (|t| + n)P + E + 1
$$
임을 먼저 보이세요. $P$는 $|p_j|\sigma^j + |q_j|\sigma^j$의 합, $E$는 $|d_n|\sigma^n$의 상계입니다.
:::

:::hint
(5)의 일차독립은 $c_1y_1 + c_2y_2 = 0$에 $x^{-s}$을 곱하고 $x$를 $0$으로 보내면 됩니다.
:::

:::proof
"특이점 (n)"은 [[equation-with-a-regular-singular-point|확정 특이점을 갖는 방정식]]의 번호, "급수 (n)"은 [[series-indexed-from-zero]]의 번호, "자리 (n)"은 [[function-diverges-to-infinity]]의 번호이다. $\mathbb{R}_{>0}$ 위의 함수가 $0^+$에서 수렴하거나 발산하면 $J$로 제한한 것도 그렇다(자리 (1)의 (vi)).

**(1).** $x \in J$에서 $f(x) = \sum_{n=0}^{\infty} b_n x^n$이라 하면 $u(x) = x^tf(x)$이다. 특이점 (1)의 (ii)와 [[real-power]]의 (7), [[derivative-rules|미분의 법칙]]의 (6)에 의해 $u$는 $2$번 미분가능하고
$$
\begin{aligned}
xu'(x) &= x^t\bigl(tf(x) + xf'(x)\bigr), \\
x^2u''(x) &= x^t\bigl(t(t - 1)f(x) \\
&\quad + 2txf'(x) + x^2f''(x)\bigr)
\end{aligned}
$$
이다. 특이점 (1)의 (ii)와 (v)에 의해 괄호 안은 $J$의 계수열의 합이고, 그 계수는 차례로 $(t + n)b_n$과
$$
\begin{aligned}
&\bigl(t(t - 1) + 2tn + n(n - 1)\bigr)b_n \\
&\quad = (t + n)(t + n - 1)b_n
\end{aligned}
$$
이다. 코시 곱의 대칭([[cauchy-product]]의 (2))과 특이점 (1)의 (v)에 의해 $x^{-t}\bigl(xp(x)u'(x) + q(x)u(x)\bigr)$는 $J$의 계수열의 합이고 그 $n$번째 계수는
$$
\sum_{k=0}^{n}\bigl((t + k)p_{n-k} + q_{n-k}\bigr)b_k
$$
이다. 이 합의 끝항 $\bigl((t + n)p_0 + q_0\bigr)b_n$을 떼어 $(t + n)(t + n - 1)b_n$에 더하면 $\mathcal{I}(t + n)b_n$이므로, 모두 더한 $n$번째 계수는 $\Lambda_n(t, b)$이다. 이것이 첫 결론이다.

$0 < x^t$이므로 특이점 (3)에 의해 $u$가 해인 것은 정확히 모든 $x \in J$에서 $\sum_{n=0}^{\infty} \Lambda_n(t, b)x^n = 0$일 때이고, 특이점 (1)의 (iv)에 의해 이것은 모든 $n$에서 $\Lambda_n(t, b) = 0$인 것과 같다. 끝 문장은 $\Lambda_0(t, b) = \mathcal{I}(t)b_0$에서 나온다.

**(2).** $x_0 \in J$라 하고, $b$의 멱급수가 $x_0$에서 수렴함을 보이자. $x_0 < \sigma$인 $\sigma \in J$를 잡는다. $J = (0, R)$이면 $\sigma = (x_0 + R)/2$, $J = \mathbb{R}_{>0}$이면 $\sigma = x_0 + 1$로 두면 된다. 특이점 (1)의 (i)에 의해 $p$, $q$, $(d_n)$의 멱급수는 $\sigma$에서 절대수렴하므로
$$
\begin{aligned}
P &= \sum_{j=0}^{\infty}(|p_j| + |q_j|)\sigma^j, \\
E &= \sum_{n=0}^{\infty}|d_n|\sigma^n
\end{aligned}
$$
이 있다. 급수 (10)의 (ii)에 의해 모든 $n$에서 $|d_n|\sigma^n \le E$이고, 급수 (3)과 (10)의 (ii)에 의해 모든 자연수 $n$에서
$$
\sum_{j=1}^{n}(|p_j| + |q_j|)\sigma^j \le P
$$
이다. $u_n = |b_n|\sigma^n$으로 두고, 자연수 $n$에 대하여 $u_0, \dots, u_{n-1}$과 $1$의 최댓값을 $B_n$이라 하자([[maximum-of-finite-set]]).

*한 걸음의 어림.* $n \ge K$라 하자. $n$은 자연수이다. $\Lambda_n(t, b) = d_n$에 $\sigma^n$을 곱하고 절댓값을 잡으면
$$
\begin{aligned}
&|\mathcal{I}(t + n)|u_n \le |d_n|\sigma^n \\
&\quad + \sum_{k=0}^{n-1}\bigl(|t + k||p_{n-k}| \\
&\qquad + |q_{n-k}|\bigr)\sigma^{n-k}u_k
\end{aligned}
$$
이다. $0 \le k < n$이면 $|t + k| \le |t| + n$이고 $1 \le |t| + n$이며 $u_k \le B_n$이다. 또 [[rearranging-a-finite-sum|유한 합의 재배열]]의 (4)의 (ii)에 의해(거기의 $c_i$를 $(|p_{i+1}| + |q_{i+1}|)\sigma^{i+1}$로 둔다) $\sum_{k=0}^{n-1}(|p_{n-k}| + |q_{n-k}|)\sigma^{n-k} = \sum_{j=1}^{n}(|p_j| + |q_j|)\sigma^j \le P$이다. $1 \le B_n$이므로
$$
\begin{aligned}
&|\mathcal{I}(t + n)|u_n \\
&\quad \le E + (|t| + n)PB_n \\
&\quad \le \bigl((|t| + n)P + E\bigr)B_n
\end{aligned}
$$
이다.

*결정다항식의 크기.* $\mathcal{I}(t + n) = n^2 + n(2t - 1 + p_0) + \mathcal{I}(t)$이다. 실수
$$
\begin{aligned}
C &= |2t - 1 + p_0| + |\mathcal{I}(t)| \\
&\quad + (|t| + 1)P + E + 1
\end{aligned}
$$
을 잡으면, $n \ge C$인 자연수 $n$에서 $1 \le n$이므로
$$
\begin{aligned}
&n|2t - 1 + p_0| + |\mathcal{I}(t)| \\
&\quad + (|t| + n)P + E + 1 \\
&\quad \le nC \le n^2
\end{aligned}
$$
이고, 따라서
$$
\begin{aligned}
&|\mathcal{I}(t + n)| \\
&\quad \ge n^2 - n|2t - 1 + p_0| - |\mathcal{I}(t)| \\
&\quad \ge (|t| + n)P + E + 1
\end{aligned}
$$
이다.

*유계.* [[archimedean-property]]의 (1)에 의해 $C$와 $K$보다 큰 자연수 $M$이 있다. $n \ge M$이면 위의 두 어림에서 $|\mathcal{I}(t + n)|u_n \le |\mathcal{I}(t + n)|B_n$이고 $0 < |\mathcal{I}(t + n)|$이므로 $u_n \le B_n$이다. [[strong-induction|강한 귀납법]]으로 모든 $n \ge 0$에서 $u_n \le B_M$이다. $n < M$이면 $B_M$의 정의이고, $n \ge M$이고 $k < n$인 모든 $k$에서 $u_k \le B_M$이면 $u_n \le B_n \le B_M$이다($1 \le B_M$). 따라서 모든 $n$에서 $|b_n|\sigma^n \le B_M$이고, $|x_0| < \sigma$이므로 [[power-series-comparison-lemma]]의 (1)에 의해 $b$의 멱급수는 $x_0$에서 수렴한다.

**(3).** $n \in Z_t$이면 $b_n = \beta_n$이고, $n \notin Z_t$이면 $\Lambda_n(t, b) = d_n$은
$$
\begin{aligned}
&b_n = \mathcal{I}(t + n)^{-1}\Bigl(d_n \\
&\quad - \sum_{k=0}^{n-1}\bigl((t + k)p_{n-k} + q_{n-k}\bigr)b_k\Bigr)
\end{aligned}
$$
과 같다. 두 경우 모두 조건은 $b_n$을 $b_0, \dots, b_{n-1}$로 정하는 식이다. 그 식의 오른쪽을 $G_n(b_0, \dots, b_{n-1})$로 쓰자.

*유일성.* $b$와 $b'$이 모두 조건을 만족하면, $k < n$인 모든 $k$에서 $b_k = b'_k$일 때 $b_n = b'_n$이므로 강한 귀납법으로 $b = b'$이다.

*존재.* 0부터 번호가 붙은 수열 전체의 집합을 $X$라 하자. 자연수 $n$과 $w \in X$에 대하여 $g(n, w) \in X$를, $n$에서의 값은 $G_n(w_0, \dots, w_{n-1})$이고 나머지 번호에서의 값은 $w$와 같은 수열로 정한다. $w^1 \in X$를 $0$에서의 값이 $G_0$이고 나머지 값이 $0$인 수열로 두면, [[recursion-theorem|재귀 정리]]에 의해 첫 항이 $w^1$이고 모든 자연수 $n$에서 $w^{n+1} = g(n, w^n)$인 $X$의 열이 있다. $w^{n+1}$은 $n$에서만 $w^n$과 다를 수 있으므로, $0 \le k < n$이면 $w^n$의 $k$에서의 값은 $w^{k+1}$의 $k$에서의 값과 같다. 따라서 $n$에서의 값이 $w^{n+1}$의 $n$에서의 값인 수열 $b$는 모든 $n$에서 $b_n = G_n(b_0, \dots, b_{n-1})$을 만족한다.

*수렴.* $(d_n)_{n \ge 0}$이 $J$의 계수열이라 하자. (2)의 증명의 "결정다항식의 크기"에 의해 어떤 자연수 $K$가 있어 $n \ge K$이면 $\mathcal{I}(t + n) \ne 0$, 곧 $n \notin Z_t$이다($J$의 원소 $\sigma$를 아무것이나 쓴다). 그러면 $n \ge K$에서 $\Lambda_n(t, b) = d_n$이므로 (2)에 의해 $b$는 $J$의 계수열이다.

**(4).** 가정에 의해 $Z_r = \{0\}$이다. (3)을 $t = r$, $\beta_0 = 1$, 모든 $n$에서 $d_n = 0$으로 쓰면, $a_0 = 1$이고 모든 자연수 $n$에서 $\Lambda_n(r, a) = 0$인 수열 $a = (a_n)_{n \ge 0}$이 정확히 하나 있고 이것은 $J$의 계수열이다. $\Lambda_0(r, a) = \mathcal{I}(r)a_0 = 0$이므로 (1)에 의해 $y$는 해이다. 거꾸로 진술의 조건을 만족하는 계수열은 (1)에 의해 모든 $n$에서 $\Lambda_n(r, a) = 0$을 만족하므로 이 $a$이다. 점화식은 $\Lambda_n(r, a) = 0$을 $a_n$에 대해 푼 것이다.

**(5).** 특이점 (4)의 (iii)에 의해 모든 자연수 $n$에서 $\mathcal{I}(r + n) \ne 0$이므로 (4)에서 $y_1$을 얻는다. $r - s$가 정수가 아니면 자연수도 아니므로 같은 (iii)에 의해 모든 자연수 $n$에서 $\mathcal{I}(s + n) \ne 0$이고, (4)에서 $y_2$를 얻는다.

실수 $c_1$, $c_2$에 대하여 $c_1y_1 + c_2y_2$가 값이 $0$인 상수함수라 하자. $y_1$, $y_2$의 계수열의 합을 $f_1$, $f_2$라 하면, 모든 $x \in J$에서
$$
c_1x^{r-s}f_1(x) + c_2f_2(x) = 0
$$
이다. 특이점 (1)의 (iii)에 의해 $f_1$과 $f_2$는 $0$에서 오른쪽에서 $1$로 수렴한다. $r - s$는 정수가 아니므로 $0 < r - s$이고, $x^{r-s}$은 $0^+$에서 $0$으로 수렴한다([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 극한]]의 (3)). 따라서 자리 (12)의 (ii)와 (1)의 (v)에 의해 $c_2 = 0$이다. 그러면 $c_1f_1 = 0$이고 같은 까닭으로 $c_1 = 0$이다. $y_1$, $y_2$는 일차독립이므로 특이점 (3)에 의해 기저이다.

**(6).** $x^{-r}y(x) = \sum_{n=0}^{\infty} a_n x^n$이고 $a_0 = 1$이므로 첫 문장은 특이점 (1)의 (iii)이다. 자리 (12)의 (v)에 의해 $0$의 오른쪽 가까이에서 $0 < x^{-r}y(x)$이고, $0 < x^r$이므로 둘째 문장이 성립한다. $y(x) = x^r \cdot x^{-r}y(x)$이고, $x^r$은 $r > 0$이면 $0^+$에서 $0$으로 수렴하고 $r = 0$이면 값이 $1$이며 $r < 0$이면 $\infty$로 발산하므로(지수·로그·거듭제곱의 극한의 (3)), 자리 (12)의 (ii)와 (9)의 (iii)에서 끝 문장을 얻는다.

**(7).** $p_0 = q_0 = 0$이므로 $\mathcal{I}(\rho) = \rho(\rho - 1)$이고, $t = 0$에서 $Z_0 = \{0, 1\}$이다. (3)에서 $d_n = 0$으로 두면, $b_0 = \beta_0$, $b_1 = \beta_1$이고 $n \ge 2$인 모든 $n$에서 $\Lambda_n(0, b) = 0$인 수열 $b$가 정확히 하나 있고 이것은 $J$의 계수열이다. $n \ge 2$에서의 이 조건이 진술의 점화식이다. 또 $\Lambda_0(0, b) = \mathcal{I}(0)b_0 = 0$이고, $q_1 = 0$이므로 $\Lambda_1(0, b) = \mathcal{I}(1)b_1 + (0 \cdot p_1 + q_1)b_0 = 0$이다. 따라서 (1)에 의해 그 합은 해이고, 거꾸로 진술의 조건을 만족하는 계수열은 이 $b$뿐이다.

$(1, 0)$과 $(0, 1)$의 해를 $f_1$, $f_2$라 하자. $c_1f_1 + c_2f_2$는 처음 두 계수가 $c_1$, $c_2$인 $J$의 계수열의 합이다(특이점 (1)의 (v)). 이것이 값이 $0$인 상수함수이면 특이점 (1)의 (iv)에 의해 $c_1 = c_2 = 0$이므로 $f_1$, $f_2$는 일차독립이고, 특이점 (3)에 의해 기저이다. 모든 해는 $c_1f_1 + c_2f_2$ 꼴이므로 진술의 꼴이다.
:::

## 예시와 반례

:::example[결정방정식의 근이 $0$과 $1/2$인 방정식]
$\mathbb{R}_{>0}$ 위에서 $2xy'' + y' - y = 0$을 생각합니다. $x/2$를 곱하면 $x^2y'' + \frac{1}{2}xy' - \frac{1}{2}xy = 0$이므로 $p(x) = 1/2$, $q(x) = -x/2$입니다. 결정다항식은 $\mathcal{I}(\rho) = \rho\bigl(\rho - \frac{1}{2}\bigr)$이고 두 근의 차 $1/2$은 정수가 아니므로 (5)에 의해 두 급수해가 기저입니다.

$0$이 아닌 $p_j$, $q_j$는 $p_0$과 $q_1 = -1/2$뿐이므로 점화식의 합에는 $k = n - 1$인 항만 남습니다. 근 $0$에서는 $n\bigl(n - \frac{1}{2}\bigr)a_n = \frac{1}{2}a_{n-1}$, 곧
$$
a_n = \frac{a_{n-1}}{n(2n - 1)} = \frac{2a_{n-1}}{2n(2n - 1)}
$$
이므로 $a_n = 2^n/(2n)!$입니다(계승은 [[factorial-from-zero]]). 근 $1/2$에서는 $n\bigl(n + \frac{1}{2}\bigr)a_n = \frac{1}{2}a_{n-1}$이므로 $a_n = 2^n/(2n + 1)!$입니다. 두 해는
$$
\begin{aligned}
&\sum_{n=0}^{\infty} \frac{(2x)^n}{(2n)!}, \\
&x^{1/2}\sum_{n=0}^{\infty} \frac{(2x)^n}{(2n + 1)!}
\end{aligned}
$$
입니다. [[exponential-power-series|지수함수의 멱급수]]에 의해, $z = \sqrt{2x}$로 쓰면 앞의 것은 $\bigl(\exp(z) + \exp(-z)\bigr)/2$이고, 뒤의 것은 $\bigl(\exp(z) - \exp(-z)\bigr)/2$를 $\sqrt{2}$로 나눈 것입니다.
:::

:::example[보통점에서의 급수해]
$\mathbb{R}_{>0}$ 위에서 $y'' + xy' + y = 0$을 생각합니다. $x^2$을 곱하면 $p(x) = x^2$, $q(x) = x^2$이므로 $0$은 보통점입니다. (7)의 점화식에서 $0$이 아닌 것은 $p_2 = q_2 = 1$이므로, $n \ge 2$에서
$$
n(n - 1)b_n = -\bigl((n - 2) + 1\bigr)b_{n-2}
$$
이고 $b_n = -b_{n-2}/n$입니다. $b_0 = 1$, $b_1 = 0$이면 홀수 번호의 계수는 모두 $0$이고 $b_{2m} = (-1)^m/(2^m m!)$이므로 해는
$$
\sum_{m=0}^{\infty} \frac{1}{m!}\Bigl(-\frac{x^2}{2}\Bigr)^m = \exp\Bigl(-\frac{x^2}{2}\Bigr)
$$
입니다. $b_0 = 0$, $b_1 = 1$이면 $x - x^3/3 + x^5/15 - \cdots$로 시작하는 해를 얻습니다.
:::

:::counterexample[작은 근에서 점화식이 막히는 방정식]
$\mathbb{R}_{>0}$ 위에서 $xy'' + 2y' + y = 0$, 곧 $p(x) = 2$, $q(x) = x$인 방정식을 생각합니다. $\mathcal{I}(\rho) = \rho(\rho + 1)$이므로 실근은 $0$과 $-1$이고 차는 $1$입니다. 작은 근 $-1$에서 시작하면
$$
\begin{aligned}
\Lambda_1(-1, b) &= \mathcal{I}(0)b_1 \\
&\quad + \bigl((-1)p_1 + q_1\bigr)b_0 \\
&= 0 \cdot b_1 + b_0 = b_0
\end{aligned}
$$
이므로, $b_0 \ne 0$이면 $b_1$을 어떻게 골라도 $\Lambda_1(-1, b) = 0$이 되지 않습니다. 따라서 (1)에 의해 $b_0 \ne 0$이고 $x^{-1}\sum_{n=0}^{\infty} b_n x^n$ 꼴인 해는 없습니다. (4)에서 모든 자연수 $n$에서 $\mathcal{I}(r + n) \ne 0$이라는 가정이 빠지면 이런 일이 생깁니다.
:::

:::counterexample[거듭제곱과 멱급수의 곱으로 쓸 수 없는 해]
$\mathbb{R}_{>0}$ 위의 방정식 $y'' + 2x^{-1}y' - x^{-4}y = 0$은 확정 특이점을 갖는 방정식의 꼴이 아니고, $\exp(x^{-1})$과 $\exp(-x^{-1})$을 해로 갖습니다. 어떤 $J$와 실수 $t$, $b_0 \ne 0$인 $J$의 계수열 $(b_n)_{n \ge 0}$에 대하여 $f(x) = \exp(-x^{-1})$이 $J$에서 $x^t\sum_{n=0}^{\infty} b_n x^n$과 같다면, $x^{-t}f(x)$는 $0$에서 오른쪽에서 $b_0 \ne 0$으로 수렴해야 합니다. 그러나 모든 실수 $t$에서 $x^{-t}\exp(-x^{-1})$은 $0^+$에서 $0$으로 수렴합니다([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 극한]]의 (7)). 그러므로 이 해는 그런 꼴로 쓸 수 없습니다.
:::

## 확인 질문

:::check[(4)의 급수해를 $5$배 한 함수도 해인데, 왜 해가 정확히 하나라고 하는가?]
(4)는 $a_0 = 1$인 것만 셉니다. $5$배 하면 상수항이 $5$인 계수열이 되므로 (4)의 조건에 맞지 않습니다. $a_0$을 다른 수 $\beta$로 정하면 (3)에 의해 점화식의 해는 $\beta a_n$이고, 얻는 함수는 $\beta y$입니다.
:::

:::check[$p(x) = 1/(1 - x)$, $q(x) = x$이면 급수해는 어디서 수렴한다고 말할 수 있는가?]
$p$의 급수 $\sum_{n=0}^{\infty} x^n$은 $|x| < 1$에서만 수렴하므로 $J = (0, 1)$로 둡니다. (4)에 의해 계수열 $(a_n)_{n \ge 0}$은 $J$의 계수열이므로 급수는 $(0, 1)$의 모든 점에서 수렴합니다. $1$ 이상인 $x$에서는 이 정리가 수렴도 발산도 말하지 않습니다. 결정다항식은 $\rho(\rho - 1) + \rho = \rho^2$이므로 실근은 $0$ 하나입니다.
:::

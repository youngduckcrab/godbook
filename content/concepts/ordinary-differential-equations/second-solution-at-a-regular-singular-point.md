---
title: 확정 특이점에서의 둘째 해
title_en: The Second Solution at a Regular Singular Point
aliases: [로그가 붙는 둘째 해, 결정방정식의 근의 차가 정수인 경우, logarithmic solution, second Frobenius solution]
kind: theorem
field: ordinary-differential-equations
msc: ["34A30", "34A25"]
level: undergrad
summary: "확정 특이점을 갖는 방정식의 결정방정식의 두 실근 r ≥ s 의 차가 정수 N 일 때, 둘째 해가 κ y₁ ln x 에 x^s 과 멱급수의 곱을 더한 꼴로 정확히 하나씩 있다는 것을 계수의 점화식으로 보인다. N = 0 이면 로그가 반드시 나오고, N ≥ 1 이면 κ 는 처음 N 개의 계수로 정해지며 0 일 수도 있다. 큰 근의 해에 비례하지 않는 해는 0 근처에서 그 해보다 한없이 크고, r ≥ 0 이고 s < 0 이거나 r = s = 0 이면 0 근처에서 유계인 해는 큰 근의 해의 상수배뿐이다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, strong-induction, real-valued-function, one-sided-limit, function-diverges-to-infinity, limits-of-exponential-logarithm-and-powers, derivative-rules, higher-derivative, natural-logarithm, real-power, power-series-of-cosine-and-sine, exponential-power-series, linear-independence, basis, solution-space-of-order-n-equation, equation-with-a-regular-singular-point, frobenius-series-solution]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "4.2절 The Frobenius method for second-order equations, Theorem 4.5 (Fuchs) 의 Case 2 (pp.119–120), 식 (4.50)–(4.56) (pp.120–121)"
    checked: original
    note: "출처는 복소 계수 방정식을 다루고, 이 항목은 실계수 방정식과 실근만 x > 0 에서 다룬다. (1)은 식 (4.51), (4.52)에, (3)의 점화식과 κ 는 (4.53)–(4.56)에 해당하며, 출처의 c 가 이 항목의 κ 이다. 출처는 m = 0 이면 0 이 아닌 c 를 아무것이나 고를 수 있고 h_{2,m} 도 고를 수 있다고 적는데, 이 항목은 κ = 1, b₀ = 0 과 b_N = 0 으로 정해 하나로 만들었다. 출처는 둘째 해의 꼴을 상수변화법 (4.42)–(4.47)로 찾고 수렴 반지름도 거기서 얻는다. 이 항목은 급수를 바로 넣고 프로베니우스 급수해의 (2)로 수렴을 보인다."
  - ref: trench-differential-equations-bvp
    loc: "The Method of Frobenius II, III 절, Theorem 7.6.1, Theorem 7.6.2, Theorem 7.7.1, 이 판의 book/chapters/07/7.6.tex:21–57, 98–109, 7.7.tex:21–62; 연습문제 7.6.53, 7.6.tex:638–658, 연습문제 7.7.48, 7.7.tex:690–736"
    checked: original
    note: "출처는 계수가 2차 이하 다항식(Theorem 7.7.1 은 1차 이하)일 때, 계수 a_n(r) 을 r 로 미분한 a_n′(r) 로 둘째 해를 적는다. 연습문제 7.7.48 이 멱급수 계수의 경우이고, 그 (d)에서 a_k(r₂) = 0 으로 두는 것이 이 항목의 b_N = 0 이다. 확인 질문 '(3)에서 $b_N = 0$ 대신 $b_N = 5$로 정하면 어떤 해를 얻는가?'는 그 (d)와 같은 내용이다. 이 항목은 r 에 대한 미분을 쓰지 않고 점화식으로 계수를 정한다. N = 0 이면 두 방법의 둘째 해가 같은 꼴(로그의 계수 1, 멱급수의 상수항 0)이다. (4)의 일차독립의 증명은 연습문제 7.6.53 의 힌트처럼 x 를 0 으로 보내는 것이다. 예시 '중근이라 로그가 나오는 방정식'은 출처의 라게르 방정식(7.5.tex:37)에서 λ = 0 인 것이고, 예시 '근의 차가 $1$인데 로그가 나오지 않는 방정식'의 두 해는 5.1절 연습문제(5.1.tex:809)에, 반례의 오일러 방정식과 두 해는 5.1절 연습문제(5.1.tex:1180–1186)에 나온다."
  - ref: lebl-diffyqs
    loc: "7.3.2소절 The method of Frobenius, 방법의 (iv), (v) (pp.346–347)"
    checked: original
    note: "쪽수는 2026년 12월 11일의 6.12판 PDF 로 확인했다. 출처는 중근이면 둘째 해의 꼴이 x^r 에 멱급수를 곱한 것 + (ln x)y₁, 근의 차가 정수이면 + C(ln x)y₁ 이고 C = 0 일 수 있다고 증명 없이 적는다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 설명 글의 일반 문장 넷(새 계수의 크기, b_N 의 선택, 로그가 나오는 경우, 반례 제목)과 반례의 계산을 고쳤다. 지휘자가 진술·증명과 예시의 계산을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
구간 $J$, $J$의 계수열 $(p_n)_{n \ge 0}$, $(q_n)_{n \ge 0}$과 그 합 $p$, $q$, $J$ 위의 $(p, q)$의 방정식, 결정다항식 $\mathcal{I}$와 결정방정식의 실근은 [[equation-with-a-regular-singular-point|확정 특이점을 갖는 방정식]]의 것이다. $\Lambda_n(t, b)$와 프로베니우스 급수해는 [[frobenius-series-solution|프로베니우스 급수해]]의 것이고, $\ln$은 [[natural-logarithm]], 양수의 실수 거듭제곱은 [[real-power]]의 것이다. 해 공간과 기저는 [[solution-space-of-order-n-equation]]과 [[basis]]의 것이고, $0^+$에서 $\infty$로 발산한다는 것은 [[function-diverges-to-infinity]]의 것이다.

결정방정식의 실근이 $r$, $s$이고 $r \ge s$라 하자($r = s$여도 된다). $y_1$은 $r$의 프로베니우스 급수해이고 $(a_n)_{n \ge 0}$은 그 계수열이다. 곧 $a_0 = 1$이고 $y_1(x) = x^r\sum_{n=0}^{\infty} a_n x^n$이다. $0$ 이상인 정수 $n$에 대하여
$$
\begin{aligned}
d_n &= \bigl(2(r + n) - 1 + p_0\bigr)a_n \\
&\quad + \sum_{k=0}^{n-1} p_{n-k}a_k
\end{aligned}
$$
로 둔다.

다음이 성립한다.

1. (로그를 곱한 것) $(d_n)_{n \ge 0}$은 $J$의 계수열이고 $d_0 = r - s$이다. $x \in J$에서 $w(x) = y_1(x)\ln x$라 하면 $w$는 $2$번 미분가능하고, 모든 $x \in J$에서
   $$
   \begin{aligned}
   &x^2w''(x) + xp(x)w'(x) + q(x)w(x) \\
   &\quad = x^r\sum_{n=0}^{\infty} d_n x^n
   \end{aligned}
   $$
   이다.
2. (중근) $r = s$라 하자. $J$의 계수열 $b = (b_n)_{n \ge 0}$으로서 $b_0 = 0$이고, $x \in J$에서의 값이
   $$
   y_2(x) = y_1(x)\ln x + x^r\sum_{n=0}^{\infty} b_n x^n
   $$
   인 함수 $y_2$가 $J$ 위에서 $(p, q)$의 방정식의 해인 것이 정확히 하나 있다. 이 $b$는 $b_0 = 0$과, 모든 자연수 $n$에서의
   $$
   \begin{aligned}
   &n^2b_n = -d_n \\
   &\quad - \sum_{k=0}^{n-1}\bigl((r + k)p_{n-k} + q_{n-k}\bigr)b_k
   \end{aligned}
   $$
   으로 정해진다.
3. (근의 차가 자연수) $r - s = N$이 자연수라 하자. 실수 $\kappa$와 $J$의 계수열 $b = (b_n)_{n \ge 0}$의 짝으로서 $b_0 = 1$, $b_N = 0$이고, $x \in J$에서의 값이
   $$
   \begin{aligned}
   y_2(x) &= \kappa y_1(x)\ln x \\
   &\quad + x^s\sum_{n=0}^{\infty} b_n x^n
   \end{aligned}
   $$
   인 함수 $y_2$가 $J$ 위에서 $(p, q)$의 방정식의 해인 것이 정확히 하나 있다. $S_n = \sum_{k=0}^{n-1}\bigl((s + k)p_{n-k} + q_{n-k}\bigr)b_k$로 쓰면 이 짝은 $b_0 = 1$, $b_N = 0$과 다음 식으로 정해진다.
   - (i) $1 \le n < N$이면 $n(n - N)b_n = -S_n$이다.
   - (ii) $\kappa = -S_N/N$이다.
   - (iii) $n > N$이면 $n(n - N)b_n = -S_n - \kappa d_{n-N}$이다.
4. (기저와 크기) $r - s$가 $0$이면 $y_2$를 (2)의 것, 자연수이면 (3)의 것, 정수가 아니면 $s$의 프로베니우스 급수해라 하자. 그러면 $y_1$, $y_2$는 $J$ 위의 해 공간의 기저이다. 또 $x < \delta$인 모든 $x \in J$에서 $0 < y_1(x)$인 양의 실수 $\delta$가 있다. 이 $\delta$에 대하여, $y$가 $y_1$의 상수배가 아닌 $J$ 위의 해이면, $x < \delta$인 $x \in J$에서의 값이 $|y(x)|/y_1(x)$인 함수는 $0^+$에서 $\infty$로 발산한다.
5. ($0$ 근처에서 유계인 해) $r \ge 0$이고 $s < 0$이거나, $r = s = 0$이라 하자. $y$가 $J$ 위의 해일 때 다음 둘은 서로 같은 말이다.
   - (a) $y$는 $y_1$의 상수배이다.
   - (b) 양의 실수 $\delta$와 실수 $M$이 있어 $x < \delta$인 모든 $x \in J$에서 $|y(x)| \le M$이다.

   $y$가 $y_1$의 상수배가 아니면 $|y|$는 $0^+$에서 $\infty$로 발산한다.
:::

:::english
The interval $J$, coefficient sequences $(p_n)_{n \ge 0}$, $(q_n)_{n \ge 0}$ of $J$ and their sums $p$, $q$, the equation of $(p, q)$ on $J$, the indicial polynomial $\mathcal{I}$ and the real roots of the indicial equation are those of the entry on equations with a regular singular point. $\Lambda_n(t, b)$ and Frobenius series solutions are those of the entry on Frobenius series solutions; $\ln$ is that of the entry on the natural logarithm, and real powers of positive numbers are those of the entry on real powers. Solution spaces and bases are those of the respective entries, and divergence to $\infty$ at $0^+$ is that of the entry on functions diverging to infinity.

Let the real roots of the indicial equation be $r$, $s$ with $r \ge s$ ($r = s$ is allowed). Let $y_1$ be the Frobenius series solution of $r$ and $(a_n)_{n \ge 0}$ its coefficient sequence; that is, $a_0 = 1$ and $y_1(x) = x^r\sum_{n=0}^{\infty} a_n x^n$. For an integer $n \ge 0$ put
$$
\begin{aligned}
d_n &= \bigl(2(r + n) - 1 + p_0\bigr)a_n \\
&\quad + \sum_{k=0}^{n-1} p_{n-k}a_k.
\end{aligned}
$$

The following hold.

1. (Multiplying by the logarithm) $(d_n)_{n \ge 0}$ is a coefficient sequence of $J$ and $d_0 = r - s$. If $w(x) = y_1(x)\ln x$ for $x \in J$, then $w$ is twice differentiable and for every $x \in J$
   $$
   \begin{aligned}
   &x^2w''(x) + xp(x)w'(x) + q(x)w(x) \\
   &\quad = x^r\sum_{n=0}^{\infty} d_n x^n.
   \end{aligned}
   $$
2. (Double root) Let $r = s$. There is exactly one coefficient sequence $b = (b_n)_{n \ge 0}$ of $J$ such that $b_0 = 0$ and the function $y_2$ with value
   $$
   y_2(x) = y_1(x)\ln x + x^r\sum_{n=0}^{\infty} b_n x^n
   $$
   at $x \in J$ is a solution on $J$ of the equation of $(p, q)$. This $b$ is determined by $b_0 = 0$ and, for every natural number $n$,
   $$
   \begin{aligned}
   &n^2b_n = -d_n \\
   &\quad - \sum_{k=0}^{n-1}\bigl((r + k)p_{n-k} + q_{n-k}\bigr)b_k.
   \end{aligned}
   $$
3. (Roots differing by a natural number) Let $r - s = N$ be a natural number. There is exactly one pair of a real number $\kappa$ and a coefficient sequence $b = (b_n)_{n \ge 0}$ of $J$ such that $b_0 = 1$, $b_N = 0$ and the function $y_2$ with value
   $$
   \begin{aligned}
   y_2(x) &= \kappa y_1(x)\ln x \\
   &\quad + x^s\sum_{n=0}^{\infty} b_n x^n
   \end{aligned}
   $$
   at $x \in J$ is a solution on $J$ of the equation of $(p, q)$. Writing $S_n = \sum_{k=0}^{n-1}\bigl((s + k)p_{n-k} + q_{n-k}\bigr)b_k$, this pair is determined by $b_0 = 1$, $b_N = 0$ and the following.
   - (i) If $1 \le n < N$, then $n(n - N)b_n = -S_n$.
   - (ii) $\kappa = -S_N/N$.
   - (iii) If $n > N$, then $n(n - N)b_n = -S_n - \kappa d_{n-N}$.
4. (Basis and size) Let $y_2$ be the function of (2) if $r - s$ is $0$, that of (3) if it is a natural number, and the Frobenius series solution of $s$ if it is not an integer. Then $y_1$, $y_2$ is a basis of the solution space on $J$. Moreover, there is a positive real number $\delta$ such that $0 < y_1(x)$ for every $x \in J$ with $x < \delta$. For this $\delta$, if $y$ is a solution on $J$ that is not a constant multiple of $y_1$, then the function with value $|y(x)|/y_1(x)$ at $x \in J$ with $x < \delta$ diverges to $\infty$ at $0^+$.
5. (Solutions bounded near $0$) Suppose that $r \ge 0$ and $s < 0$, or that $r = s = 0$. For a solution $y$ on $J$ the following two are equivalent.
   - (a) $y$ is a constant multiple of $y_1$.
   - (b) There are a positive real number $\delta$ and a real number $M$ such that $|y(x)| \le M$ for every $x \in J$ with $x < \delta$.

   If $y$ is not a constant multiple of $y_1$, then $|y|$ diverges to $\infty$ at $0^+$.
:::

## 직관

오일러 방정식에서 두 근이 같으면 둘째 해는 $x^r\ln x$였습니다. $p$와 $q$가 상수가 아니면, 두 근이 같지 않고 정수만큼 떨어져 있을 때도 로그가 나올 수 있습니다. 작은 근 $s$에서 시작해 계수를 하나씩 정해 가면 $N$걸음 뒤에 지수가 큰 근 $r = s + N$이 되고, 거기서는 $\mathcal{I}(r) = 0$이라 $b_N$을 어떻게 골라도 $x^r$ 항이 바뀌지 않습니다.

이때 도와주는 것이 $y_1\ln x$입니다. $y_1$이 해이므로 $y_1\ln x$를 방정식에 넣으면 로그가 붙은 항은 모두 사라지고 $Nx^r$로 시작하는 급수만 남습니다. 이것이 (1)입니다. 그래서 $\kappa y_1\ln x$를 더하고 $\kappa$를 잘 고르면 남아 있던 $x^r$ 항이 지워집니다. 만약 그 항이 우연히 처음부터 $0$이었다면 $\kappa = 0$이고 로그는 필요 없습니다. $N = 0$이면 시작하자마자 두 근이 부딪치므로 사정이 다릅니다. $y_1\ln x$가 만드는 첫 항도 $0 \cdot x^r$이 되어, 이번에는 로그의 계수를 $1$로 두고 나머지를 맞출 수 있습니다.

$b_N = 0$이나 $b_0 = 0$은 해를 하나로 정하려고 둔 약속입니다. $y_2$에 $y_1$의 상수배를 더해도 둘째 해의 구실을 하므로, 그 자유를 없앤 것입니다.

(4)와 (5)는 해의 공식을 몰라도 쓸 수 있는 결론입니다. $0$ 근처에서는 큰 근의 해 $y_1$의 상수배가 나머지 모든 해보다 작습니다. 물리 문제에서 "원점에서 값이 한없이 커지지 않는다"는 조건을 걸면 (5)의 경우에는 해가 $y_1$의 상수배로 좁혀집니다.

## 증명

:::idea
(1)은 곱의 미분이다. $y_1$이 해이므로 $\ln x$가 붙은 항이 지워진다. (2)와 (3)은 [[frobenius-series-solution|프로베니우스 급수해]]의 (1)로 방정식을 계수의 식으로 바꾸고, (3)의 점화식과 수렴으로 계수열을 얻는 것이다. (4)와 (5)는 $y_2/y_1$과 $y_2$가 $0$ 근처에서 어떻게 움직이는지를 로그와 거듭제곱의 극한으로 보는 것이다.
:::

:::hint
$y_2$를 방정식에 넣은 결과를 $x^s$으로 나누면, $n$번째 계수는 $n < N$이면 $\Lambda_n(s, b)$이고 $n \ge N$이면 $\Lambda_n(s, b) + \kappa d_{n-N}$입니다. $n = N$일 때를 따로 보세요.
:::

:::proof
"특이점 (n)"은 [[equation-with-a-regular-singular-point|확정 특이점을 갖는 방정식]]의 번호, "급수해 (n)"은 [[frobenius-series-solution|프로베니우스 급수해]]의 번호, "자리 (n)"은 [[function-diverges-to-infinity]]의 번호, "극한 (n)"은 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 극한]]의 번호이다. $\mathbb{R}_{>0}$ 위의 함수가 $0^+$에서 수렴하거나 발산하면 $J$의 부분집합 $\{x \in J : x < \delta\}$로 제한한 것도 그렇다(자리 (1)의 (vi)). $L[u]$는 $2$번 미분가능한 $u : J \to \mathbb{R}$에 대하여 $x \in J$에서의 값이 $x^2u''(x) + xp(x)u'(x) + q(x)u(x)$인 함수이다. $L[c_1u_1 + c_2u_2] = c_1L[u_1] + c_2L[u_2]$이고([[higher-derivative]]의 (6)), 특이점 (3)에 의해 $u$가 해인 것은 정확히 $L[u] = 0$일 때이다.

**(1).** $f_1(x) = \sum_{n=0}^{\infty} a_n x^n$이라 하자. [[derivative-rules|미분의 법칙]]의 (6)과 $\ln'(x) = x^{-1}$에 의해 $w$는 $2$번 미분가능하고
$$
\begin{aligned}
w'(x) &= y_1'(x)\ln x + x^{-1}y_1(x), \\
w''(x) &= y_1''(x)\ln x + 2x^{-1}y_1'(x) \\
&\quad - x^{-2}y_1(x)
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
L[w](x) &= L[y_1](x)\ln x + 2xy_1'(x) \\
&\quad - y_1(x) + p(x)y_1(x)
\end{aligned}
$$
이고 $L[y_1] = 0$이다. $y_1(x) = x^rf_1(x)$이므로 $xy_1'(x) = x^r\bigl(rf_1(x) + xf_1'(x)\bigr)$이고, 특이점 (1)의 (ii)와 (v)에 의해 $x^{-r}L[w](x)$는 $n$번째 계수가
$$
\bigl(2(r + n) - 1\bigr)a_n + \sum_{k=0}^{n} p_{n-k}a_k = d_n
$$
인 $J$의 계수열의 합이다. 특이점 (4)의 (i)에 의해 $p_0 - 1 = -(r + s)$이므로 $d_0 = 2r - 1 + p_0 = r - s$이다.

**(2).** $b$가 $J$의 계수열이고 $v(x) = x^r\sum_{n=0}^{\infty} b_n x^n$이면, 급수해 (1)과 위의 (1)에 의해
$$
\begin{aligned}
&L[w + v](x) \\
&\quad = x^r\sum_{n=0}^{\infty}\bigl(d_n + \Lambda_n(r, b)\bigr)x^n
\end{aligned}
$$
이다. 특이점 (1)의 (iv)에 의해 $y_2 = w + v$가 해인 것은 정확히 모든 $n \ge 0$에서 $\Lambda_n(r, b) = -d_n$일 때이다. $n = 0$에서는 $\Lambda_0(r, b) = \mathcal{I}(r)b_0 = 0$이고 $d_0 = r - s = 0$이므로 늘 성립한다. 특이점 (4)의 (ii)에 의해 $\mathcal{I}(r + n) = n^2$이므로 $n \ge 1$에서의 조건은 진술의 점화식이고, 급수해 (3)의 $Z_r$은 $\{0\}$이다. $(-d_n)_{n \ge 0}$은 (1)에 의해 $J$의 계수열이므로, 급수해 (3)을 $t = r$, $\beta_0 = 0$으로 쓰면 그런 $b$가 정확히 하나 있고 $J$의 계수열이다.

**(3).** $n < N$이면 $d'_n = 0$, $n \ge N$이면 $d'_n = d_{n-N}$이라 하자. 특이점 (1)의 (v)에 의해 $(d'_n)_{n \ge 0}$은 $J$의 계수열이고 그 합은 $x^N\sum_{n=0}^{\infty} d_n x^n$이다. $r = s + N$이므로, 실수 $\kappa$와 $J$의 계수열 $b$에 대하여 $v(x) = x^s\sum_{n=0}^{\infty} b_n x^n$이라 하면 급수해 (1)과 위의 (1)에 의해
$$
\begin{aligned}
&L[\kappa w + v](x) \\
&\quad = x^s\sum_{n=0}^{\infty}\bigl(\kappa d'_n + \Lambda_n(s, b)\bigr)x^n
\end{aligned}
$$
이다. 따라서 $y_2 = \kappa w + v$가 해인 것은 정확히 모든 $n \ge 0$에서 $\Lambda_n(s, b) = -\kappa d'_n$일 때이다.

특이점 (4)의 (ii)에 의해 $\mathcal{I}(s + n) = n(n - N)$이므로 $\Lambda_n(s, b) = n(n - N)b_n + S_n$이다. $n = 0$에서의 조건은 $0 = 0$이다. $1 \le n < N$이면 (i), $n > N$이면 (iii)이고, $n = N$이면 $S_N = -\kappa d_0 = -\kappa N$이므로 (ii)이다. 곧 $b_0 = 1$, $b_N = 0$인 짝이 진술의 조건을 만족하는 것은 정확히 (i), (ii), (iii)을 만족할 때이다.

*유일성.* (i)은 $b_1, \dots, b_{N-1}$을 차례로 하나씩 정한다. $S_N$은 $b_0, \dots, b_{N-1}$만으로 정해지므로 (ii)가 $\kappa$를 정하고, 이어 (iii)이 $n > N$인 $b_n$을 차례로 정한다([[strong-induction|강한 귀납법]]).

*존재.* 급수해 (3)에서 $Z_s = \{0, N\}$이다. 먼저 $t = s$, $\beta_0 = 1$, $\beta_N = 0$과 값이 모두 $0$인 수열에 급수해 (3)을 써서 얻은 수열을 $b^\circ$라 하고, $b^\circ$로 계산한 $S_N$으로 $\kappa = -S_N/N$을 정한다. 다음으로 같은 $t$, $\beta_0$, $\beta_N$과 $J$의 계수열 $(-\kappa d'_n)_{n \ge 0}$에 급수해 (3)을 써서 얻은 $J$의 계수열을 $b$라 하자. $n < N$이면 $-\kappa d'_n = 0$이므로 $b$와 $b^\circ$는 $n < N$에서 같은 식 (i)과 $b_0 = b^\circ_0 = 1$을 만족하고, 따라서 $n < N$에서 $b_n = b^\circ_n$이다. 그러므로 $b$로 계산한 $S_N$도 같은 수이고 (ii)가 성립한다. $n > N$에서 $\Lambda_n(s, b) = -\kappa d_{n-N}$은 (iii)이다.

**(4).** 급수해 (6)에 의해 $x < \delta$인 모든 $x \in J$에서 $0 < y_1(x)$인 $\delta > 0$이 있다. $f_1$은 (1)의 것이고, $f_2$는 $y_2$의 계수열의 합이라 하자. 정수가 아닌 $r - s$에서는 $\kappa = 0$으로 둔다. 특이점 (1)의 (iii)에 의해 $0$에서 오른쪽에서 $f_1$은 $1$로 수렴하고, $f_2$는 $r = s$이면 $0$으로, $r > s$이면 $1$로 수렴한다. $x < \delta$인 $x \in J$에서 $h(x) = y_2(x)/y_1(x)$라 하자. $|h|$가 $0^+$에서 $\infty$로 발산함을 보이자.

$r = s$이면 $h(x) = \ln x + f_2(x)/f_1(x)$이다. 극한 (2)에 의해 $\ln$은 $0^+$에서 $-\infty$로 발산하고 둘째 항은 $0$으로 수렴하므로(자리 (12)의 (iv)), $-h$는 $\infty$로 발산하고(자리 (9)의 (i)) $|h|$도 그렇다(자리 (8)). $r > s$이면
$$
x^{r-s}h(x) = \kappa x^{r-s}\ln x + \frac{f_2(x)}{f_1(x)}
$$
이고, 극한 (5)에 의해 첫 항은 $0$으로 수렴하므로 왼쪽은 $1$로 수렴한다. $h(x) = x^{-(r-s)} \cdot x^{r-s}h(x)$이고 극한 (3)에 의해 $x^{-(r-s)}$은 $\infty$로 발산하므로, 자리 (9)의 (iii)에 의해 $h$는 $\infty$로 발산하고 $|h|$도 그렇다.

*기저.* 실수 $c_1$, $c_2$에 대하여 $c_1y_1 + c_2y_2 = 0$이라 하자. $c_2 \ne 0$이면 $x < \delta$에서 $|h(x)| = |c_1/c_2|$이므로 $|h|$는 $\infty$로 발산하지 않고(자리 (5)), 위에 어긋난다. 따라서 $c_2 = 0$이고, $y_1$은 $x < \delta$에서 $0$이 아니므로 $c_1 = 0$이다. 특이점 (3)에 의해 $y_1$, $y_2$는 기저이다.

*크기.* $y$가 $y_1$의 상수배가 아닌 해이면 $y = c_1y_1 + c_2y_2$이고 $c_2 \ne 0$이다. $x < \delta$에서
$$
\begin{aligned}
\frac{|y(x)|}{y_1(x)} &= |c_1 + c_2h(x)| \\
&\ge |c_2||h(x)| - |c_1|
\end{aligned}
$$
이므로 자리 (9)와 (8)에 의해 왼쪽은 $\infty$로 발산한다.

**(5).** $r \ge 0$이므로 급수해 (6)에 의해 $y_1$은 $0$에서 오른쪽에서 수렴하고, 자리 (12)의 (iii)에 의해 $y_1$과 그 상수배는 (b)를 만족한다. $\infty$로 발산하는 함수는 (b)를 만족할 수 없으므로, 끝 문장을 보이면 된다.

$y = c_1y_1 + c_2y_2$이고 $c_2 \ne 0$이라 하자. $r = s = 0$이면 $y_1$은 $1$로 수렴하고 (4)에 의해 $|y|/y_1$은 $\infty$로 발산하므로, 그 곱 $|y|$도 그렇다(자리 (9)의 (iii)). $r \ge 0$이고 $s < 0$이면 $r > s$이고
$$
\begin{aligned}
x^{-s}y(x) &= c_1x^{r-s}f_1(x) \\
&\quad + c_2\kappa x^{r-s}f_1(x)\ln x \\
&\quad + c_2f_2(x)
\end{aligned}
$$
이다. $r - s > 0$이므로 극한 (3), (5)에 의해 오른쪽은 $c_2$로 수렴한다. 따라서 $|x^{-s}y(x)|$는 양수 $|c_2|$로 수렴하고, $s < 0$이므로 $x^s$은 $\infty$로 발산한다. 자리 (9)의 (iii)에 의해 $|y(x)| = x^s \cdot |x^{-s}y(x)|$는 $\infty$로 발산한다.
:::

## 예시와 반례

:::example[중근이라 로그가 나오는 방정식]
$\mathbb{R}_{>0}$ 위에서 $xy'' + (1 - x)y' = 0$, 곧 $p(x) = 1 - x$, $q(x) = 0$인 방정식을 생각합니다. $\mathcal{I}(\rho) = \rho^2$이므로 $r = s = 0$입니다. 상수함수 $y_1 = 1$이 해이고, $a_0 = 1$이며 나머지 $a_n$은 $0$입니다. 그러면 $d_0 = 0$, $d_1 = p_1 = -1$이고 $n \ge 2$이면 $d_n = 0$입니다.

(2)의 점화식의 합에서 $0$이 아닌 것은 $k = n - 1$인 항 $-(n - 1)b_{n-1}$뿐입니다. 그래서 $b_1 = 1$이고 $n \ge 2$이면 $n^2b_n = (n - 1)b_{n-1}$이며, 이것을 풀면 자연수 $n$에서 $b_n = 1/(n \cdot n!)$입니다. 둘째 해는
$$
y_2(x) = \ln x + \sum_{n=1}^{\infty} \frac{x^n}{n \cdot n!}
$$
입니다. 이 급수를 미분하면 $y_2'(x) = x^{-1} + \sum_{n=1}^{\infty} x^{n-1}/n! = x^{-1}\exp(x)$이고([[exponential-power-series|지수함수의 멱급수]]), $z = y_2'$은 정말 $xz' + (1 - x)z = 0$을 만족합니다. $0$ 근처에서 유계인 해는 (5)에 의해 상수함수뿐입니다.
:::

:::example[근의 차가 $1$이고 로그가 나오는 방정식]
$\mathbb{R}_{>0}$ 위에서 $xy'' + 2y' + y = 0$, 곧 $p(x) = 2$, $q(x) = x$인 방정식을 생각합니다. $r = 0$, $s = -1$, $N = 1$입니다. 큰 근에서 $n(n + 1)a_n = -a_{n-1}$이므로 $a_n = (-1)^n/\bigl(n!\,(n + 1)!\bigr)$입니다. $p_1$, $p_2$, …가 모두 $0$이므로 $d_n = (2n + 1)a_n$입니다.

$S_1 = \bigl((-1)p_1 + q_1\bigr)b_0 = 1$이므로 $\kappa = -1$입니다. $n \ge 2$에서 (iii)은 $n(n - 1)b_n = -b_{n-1} + d_{n-1}$이고, $b_1 = 0$, $d_1 = -3/2$, $d_2 = 5/12$이므로 $b_2 = -3/4$, $b_3 = (3/4 + 5/12)/6 = 7/36$입니다. 따라서
$$
\begin{aligned}
y_2(x) &= -y_1(x)\ln x \\
&\quad + x^{-1}\Bigl(1 - \frac{3}{4}x^2 \\
&\qquad + \frac{7}{36}x^3 + \cdots\Bigr)
\end{aligned}
$$
로 시작합니다.
:::

:::example[근의 차가 $1$인데 로그가 나오지 않는 방정식]
$\mathbb{R}_{>0}$ 위에서 $xy'' + 2y' + xy = 0$, 곧 $p(x) = 2$, $q(x) = x^2$인 방정식을 생각합니다. 이번에도 $r = 0$, $s = -1$, $N = 1$이지만 $S_1 = \bigl((-1)p_1 + q_1\bigr)b_0 = 0$이므로 $\kappa = 0$입니다. 실제로 $y_1(x) = x^{-1}\sin x$이고 $y_2(x) = x^{-1}\cos x$입니다. $y = x^{-1}v$로 쓰면 $xy'' + 2y' + xy = v'' + v$가 되므로 두 함수는 해이고, [[power-series-of-cosine-and-sine|코사인과 사인의 멱급수]]에 의해 (3)에서 정한 꼴이며 $a_0 = 1$, $b_0 = 1$, $b_1 = 0$입니다.

(5)에 의해 $0$ 근처에서 유계인 해는 $x^{-1}\sin x$의 상수배뿐이고, 나머지 해의 절댓값은 모두 $0^+$에서 $\infty$로 발산합니다.
:::

:::counterexample[두 근이 모두 양수이면 모든 해가 $0$ 근처에서 유계일 수 있다]
$\mathbb{R}_{>0}$ 위의 오일러 방정식 $x^2y'' - 2xy' + 2y = 0$은 $\mathcal{I}(\rho) = (\rho - 1)(\rho - 2)$이고 $r = 2$, $s = 1$입니다. 해는 모두 $c_1x^2 + c_2x$이고 $0$ 근처에서 유계입니다. (5)의 가정 가운데 $s < 0$이 빠진 경우이고, (b)에서 (a)가 나오지 않습니다. (4)는 그대로 성립합니다. 해 $x$와 $y_1(x) = x^2$의 비는 $x^{-1}$이고 이것은 $0^+$에서 $\infty$로 발산합니다.
:::

## 확인 질문

:::check[(3)에서 $b_N = 0$ 대신 $b_N = 5$로 정하면 어떤 해를 얻는가?]
$y_2 + 5y_1$을 얻습니다. $5y_1(x) = x^s\sum_{n=0}^{\infty} 5a_n x^{n+N}$이므로 이것을 더하면 $n < N$인 계수와 $\kappa$는 그대로이고 $N$번째 계수가 $0 + 5a_0 = 5$가 됩니다. $b_N$의 값을 정한 것은 이렇게 $y_1$의 상수배만큼 다른 해들 가운데 하나를 고른 것입니다.
:::

:::check[$x^2y'' + x(1 + x)y' - y = 0$에서 로그가 나오는가?]
$p_0 = 1$, $p_1 = 1$, $q_0 = -1$이고 나머지는 $0$입니다. $\mathcal{I}(\rho) = \rho^2 - 1$이므로 $r = 1$, $s = -1$, $N = 2$입니다. (3)의 (i)에서 $S_1 = (-1)p_1b_0 = -1$이고 $1 \cdot (1 - 2)b_1 = 1$이므로 $b_1 = -1$입니다. $S_2 = (-1)p_2b_0 + (0 \cdot p_1 + q_1)b_1 = 0$이므로 $\kappa = 0$이고 로그는 나오지 않습니다. 더 계산하면 $n \ge 3$인 $b_n$은 모두 $0$이고 $y_2(x) = x^{-1} - 1$입니다.
:::

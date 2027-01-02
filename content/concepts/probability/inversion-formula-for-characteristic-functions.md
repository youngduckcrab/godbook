---
title: 특성함수의 반전 공식과 유일성
title_en: "The Inversion Formula and Uniqueness for Characteristic Functions"
aliases: ["특성함수의 유일성", "레비의 반전 공식", "사인 적분의 극한", "특성함수가 적분가능할 때의 밀도", "inversion formula for characteristic functions", "uniqueness theorem for characteristic functions", "Lévy's inversion formula", "Dirichlet integral"]
kind: theorem
field: probability
msc: ["60E10", "42A38"]
level: grad
summary: "분포함수의 두 연속점에서의 값의 차를 특성함수의 적분의 극한으로 쓰는 반전 공식을 증명한다. 이로부터 특성함수가 같으면 분포함수가 같다는 것과, 특성함수가 절대적분가능하면 분포함수가 연속미분가능하고 그 도함수가 적분으로 주어진다는 것을 얻는다."
requires: [characteristic-function-of-a-distribution, distribution-function-and-stieltjes-mean, law-of-a-random-variable, riemann-lebesgue-lemma, dirichlet-kernel, dirichlet-test-for-improper-integrals, derivatives-of-cosine-and-sine, cosine-and-sine, trigonometric-values-and-pi-estimates, definition-of-pi, continuous-on-closed-interval-is-bounded, riemann-integral, oriented-integral, improper-integral, improper-integral-of-complex-valued-function, integral-of-complex-valued-function, properties-of-integral-of-complex-valued-function, fundamental-theorem-for-complex-valued-functions, fubini-theorem-on-a-rectangle, continuity-of-parameter-integral, fundamental-theorem-of-calculus-second-form, continuously-differentiable, complex-number, complex-conjugate, complex-exponential-function, modulus-of-complex-number, standard-normal-cumulative-function]
proof: full
sources:
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "Theorem 3.3.6 (p.41)"
    checked: original
    note: "(4)는 출처 Theorem 3.3.6 의 가정에서 얻는 결론이다. 출처는 밀도가 있다고 놓고 푸리에 반전으로 증명의 줄기만 적으며(Sketch of proof), 이 항목은 밀도가 있다는 것까지 (2)에서 끌어낸다. 출처는 이어서 연속이 아닌 확률변수의 반전 정리도 있다고만 적는다. (2)가 그런 정리이다."
  - ref: moshayedi-lectures-on-probability-theory
    loc: "2장 4절 Theorem 4.4 (p.37)"
    checked: original
    note: "(3)의 (ii)의 어려운 방향이 출처 Theorem 4.4 이고, 출처는 그 자리에서 증명을 적지 않는다('No proof here.')."
  - ref: mathlib4-measure-theoretic-probability
    loc: "MeasureTheory/Measure/CharacteristicFunction/Basic.lean:256"
    checked: original
    note: "출처는 특성함수가 같은 두 유한 측도가 같다는 것을 완비인 가분 내적공간에서 보인다. 이 항목은 직선 위의 확률에서 반전 공식을 거쳐 증명한다."
  - ref: guney-theory-of-statistics
    loc: "6.2절 Theorem 6.6 (p.43–44), 6.5절 Example 6.18 (p.48)"
    checked: original
    note: "(2), (3)의 (i), (4)가 이 정리 하나에 모두 있다. 적분과 기댓값의 순서를 바꾸고 사인 적분의 극한 π/2 를 쓰는 길도 같다. 출처는 극한이 a < X < b 의 확률에 양 끝점의 확률의 절반씩을 더한 것이라고 적는데, 끝점에 무게가 있는 반례가 이 현상이다. 독립인 정규분포의 합이 정규분포라는 예시는 Example 6.18 의 끝에도 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
분포함수와 같은 분포를 갖는다는 것은 [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 것이고, 특성함수 $\varphi_F$, $\varphi_X$는 [[characteristic-function-of-a-distribution|분포의 특성함수]]의 것이다. 원주율은 [[definition-of-pi|원주율]], 복소수값 함수의 적분은 [[integral-of-complex-valued-function|복소수값 함수의 적분]], $\mathbb{R}$ 위의 이상적분과 그 절대수렴은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 것이다. 아래에서 $F$, $G$는 분포함수이다.

$y \ne 0$이면 $s_0(y) = \sin y / y$, $s_0(0) = 1$로 두고
$$
\operatorname{Si}(x) = \int_0^x s_0(y)\,dy
$$
로 쓴다. $x < 0$이면 방향 있는 적분이다.

다음이 성립한다.

1. (사인 적분) $\operatorname{Si}(-x) = -\operatorname{Si}(x)$이다. 어떤 실수 $B$가 있어 모든 $x$에서 $|\operatorname{Si}(x)| \le B$이고, $x$가 $\infty$로 갈 때 $\operatorname{Si}(x)$는 $\pi/2$로 수렴한다.
2. (반전 공식) $a < b$이고 $F$가 $a$와 $b$에서 연속이라 하자. $t \ne 0$이면
   $$
   k(t) = \frac{\exp(-ita) - \exp(-itb)}{it}
   $$
   이고 $k(0) = b - a$라 두면 $k : \mathbb{R} \to \mathbb{C}$는 연속이고
   $$
   \begin{aligned}
   &F(b) - F(a) \\
   &\quad = \lim_{T \to \infty} \frac{1}{2\pi} \int_{-T}^{T} k(t)\,\varphi_F(t)\,dt
   \end{aligned}
   $$
   이다.
3. (유일성)
   - (i) 모든 실수 $t$에서 $\varphi_F(t) = \varphi_G(t)$이면 $F = G$이다.
   - (ii) 확률변수 $X$, $Y$가 서로 다른 확률공간 위에 있어도, $X$와 $Y$가 같은 분포를 갖는 것은 정확히 $\varphi_X = \varphi_Y$일 때이다.
   - (iii) 확률변수 $X$에 대하여, $\varphi_X$의 모든 값이 실수인 것은 정확히 $X$와 $-X$가 같은 분포를 가질 때이다.
4. (밀도) $\varphi_F$의 $\mathbb{R}$ 위의 이상적분이 절대수렴하면 $F$는 연속미분가능하고, 모든 $x$에서
   $$
   \begin{aligned}
   &F'(x) \\
   &\quad = \frac{1}{2\pi} \int_{-\infty}^{\infty} \exp(-itx)\,\varphi_F(t)\,dt
   \end{aligned}
   $$
   이다. 특히 오른쪽은 $0$ 이상인 실수이다.
:::

:::english
Let $F$, $G$ be distribution functions. Put $s_0(y) = \sin y / y$ for $y \ne 0$, $s_0(0) = 1$ and $\operatorname{Si}(x) = \int_0^x s_0(y)\,dy$; for $x < 0$ this is an oriented integral.

1. $\operatorname{Si}(-x) = -\operatorname{Si}(x)$; there is a real $B$ with $|\operatorname{Si}(x)| \le B$ for all $x$; and $\operatorname{Si}(x)$ converges to $\pi/2$ as $x$ tends to $\infty$.
2. (Inversion formula) Let $a < b$ and let $F$ be continuous at $a$ and at $b$. Put $k(t) = (\exp(-ita) - \exp(-itb))/(it)$ for $t \ne 0$ and $k(0) = b - a$. Then $k : \mathbb{R} \to \mathbb{C}$ is continuous and $F(b) - F(a) = \lim_{T \to \infty} \frac{1}{2\pi} \int_{-T}^{T} k(t)\,\varphi_F(t)\,dt$.
3. (Uniqueness) (i) If $\varphi_F(t) = \varphi_G(t)$ for all real $t$, then $F = G$. (ii) Random variables $X$, $Y$, possibly on different probability spaces, have the same law if and only if $\varphi_X = \varphi_Y$. (iii) All values of $\varphi_X$ are real if and only if $X$ and $-X$ have the same law.
4. (Density) If the improper integral of $\varphi_F$ over $\mathbb{R}$ converges absolutely, then $F$ is continuously differentiable and $F'(x) = \frac{1}{2\pi} \int_{-\infty}^{\infty} \exp(-itx)\,\varphi_F(t)\,dt$ for all $x$. In particular the right-hand side is a real number and at least $0$.
:::

## 직관

특성함수는 무게를 원에 감았을 때의 무게중심을 모은 것이었습니다. 무게중심만 남기면 정보가 사라질 것 같지만, 감는 빠르기를 모두 쓰면 원래의 분포를 되찾을 수 있습니다.

구간 $[a, b]$ 위에서 $1$이고 밖에서 $0$인 함수를 떠올려 봅시다. 이 함수의 평균이 구간에 놓인 무게입니다. 이 함수를 $\exp(itx)$들을 섞어 만들 수 있다면, 그 평균은 $\varphi_F(t)$들을 같은 비율로 섞은 것이 됩니다. 비율이 $k(t)$이고, $-T$부터 $T$까지만 섞은 것이 증명의 $K_T$입니다. $T$가 커지면 $K_T$는 구간 안에서 $1$, 밖에서 $0$으로 가지만 두 끝점 근처에서는 늘 출렁입니다. 끝점에 무게가 놓여 있지 않으면 그 출렁임은 평균에 거의 영향을 주지 않습니다. 그래서 두 끝점이 $F$의 연속점이라고 가정합니다.

## 증명

:::idea
적분과 평균의 순서를 바꾸면 (2)의 적분은 어떤 함수 $K_T$의 평균이 되고, $K_T$는 $\operatorname{Si}$ 두 개의 차로 계산된다. $K_T$가 $1$이나 $0$에서 멀 수 있는 곳은 $a$와 $b$의 작은 근방뿐이고, 그곳의 무게는 $F$의 연속성으로 작게 할 수 있다.
:::

:::hint
(1)의 극한값은 $x = (N + \frac{1}{2})\pi$에서만 구하면 된다. 디리클레 핵을 $[0, \pi]$에서 적분한 값이 $\pi$라는 것과 견주라.
:::

:::hint
(4)에서는 $k(t) = \int_a^b \exp(-itx)\,dx$라는 것을 쓰면 (2)의 적분이 $x$에 대한 적분으로 바뀐다.
:::

:::proof
"평균 항목"은 [[distribution-function-and-stieltjes-mean|분포함수와 그에 대한 평균]]이다.

**(1)** $s_0$은 연속인 짝함수이므로([[trigonometric-values-and-pi-estimates|삼각함수의 값과 원주율의 어림]]의 (4)) $\operatorname{Si}$는 홀함수이다. $x \ge 1$에서 $\sin$의 원시함수는 유계이고 $1/x$은 단조감소하며 $0$으로 수렴하므로 [[dirichlet-test-for-improper-integrals|이상적분의 디리클레 판정법]]의 (2)에 의해 $\int_1^\infty \sin y/y\,dy$가 수렴한다. 따라서 $x$가 $\infty$로 갈 때 $\operatorname{Si}(x)$는 어떤 실수 $L$로 수렴하고, 그 (4)와 $[0, 1]$에서의 유계성에 의해 $\operatorname{Si}$는 유계이다.

$L$을 구하자. $0 < t \le \pi$에서 $g(t) = \frac{1}{t} - \frac{1}{2\sin(t/2)}$, $g(0) = 0$으로 둔다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (4)의 어림 $y - y^3/6 \le \sin y \le y$($y \ge 0$)에 의해 $|2\sin(t/2) - t| \le t^3/24$이고, [[dirichlet-kernel|디리클레 핵]]의 (6)에 의해 $\sin(t/2) \ge t/6$이므로
$$
\begin{aligned}
&|g(t)| = \frac{|2\sin(t/2) - t|}{2t\sin(t/2)} \\
&\quad \le \frac{t^3/24}{t^2/3} = \frac{t}{8}
\end{aligned}
$$
이다. 따라서 $g$는 $[0, \pi]$에서 연속이다. $y = (N + \frac{1}{2})t$로 바꾸고 디리클레 핵의 (3), (5)를 쓰면
$$
\begin{aligned}
&\operatorname{Si}\bigl((N + \tfrac{1}{2})\pi\bigr) - \frac{\pi}{2} \\
&\quad = \int_0^\pi \frac{\sin((N + \frac{1}{2})t)}{t}\,dt \\
&\qquad - \frac{1}{2}\int_0^\pi D_N(t)\,dt \\
&\quad = \int_0^\pi g(t)\sin\bigl((N + \tfrac{1}{2})t\bigr)\,dt
\end{aligned}
$$
이다. 피적분함수들은 $t = 0$에서 연속이 되도록 값을 준 것으로 읽는다. 디리클레 핵의 (4)에 의해 마지막 적분은 $g(t)\cos(t/2)$와 $\sin(Nt)$의 곱의 적분과 $g(t)\sin(t/2)$와 $\cos(Nt)$의 곱의 적분의 합이므로, [[riemann-lebesgue-lemma|리만–르베그 보조정리]]의 (3)에 의해 $N$이 커지면 $0$으로 수렴한다. 그러므로 $L = \pi/2$이다.

**(2)** $t \ne 0$이면 [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분학의 기본정리]]의 (4)의 (i)에 의해
$$
k(t) = \int_a^b \exp(-itx)\,dx
$$
이고 $t = 0$에서도 그렇다. 이 식을 (가)라 한다. $k$는 [[continuity-of-parameter-integral|매개변수가 있는 적분의 연속성]]의 (3)을 실수부와 허수부에 쓰면 연속이다.

$T > 0$이라 하자. $k(t)\exp(itx)$의 실수부와 허수부는 $[-T, T] \times \mathbb{R}$에서 유계이고 $t$와 $x$에 대하여 연속이므로, 평균 항목의 (3)의 (v)와 (i)에 의해
$$
\begin{aligned}
&\frac{1}{2\pi}\int_{-T}^{T} k(t)\,\varphi_F(t)\,dt = I_F(K_T), \\
&K_T(x) \\
&\quad = \frac{1}{2\pi}\int_{-T}^{T} k(t)\exp(itx)\,dt
\end{aligned}
$$
이다. $t \ne 0$에서
$$
\begin{aligned}
&k(t)\exp(itx) \\
&\ = \frac{\exp(it(x - a)) - \exp(it(x - b))}{it}
\end{aligned}
$$
의 허수부는 $t$의 홀함수이고 실수부는 $\bigl(\sin(t(x - a)) - \sin(t(x - b))\bigr)/t$인 짝함수이다. 그러므로
$$
\begin{aligned}
&K_T(x) \\
&\quad = \frac{1}{\pi}\operatorname{Si}(T(x - a)) \\
&\qquad - \frac{1}{\pi}\operatorname{Si}(T(x - b))
\end{aligned}
$$
이다. 특히 $K_T$는 실숫값이고 (1)의 $B$로 $|K_T| \le 2B/\pi$이다.

$\varepsilon > 0$이라 하고 $C = 2B/\pi + 1$로 둔다. $F$가 $a$와 $b$에서 연속이므로 $\delta > 0$을
$$
\begin{aligned}
&F(a + 2\delta) - F(a - 2\delta) \le \varepsilon, \\
&F(b + 2\delta) - F(b - 2\delta) \le \varepsilon
\end{aligned}
$$
이 되게 잡는다. $y \ge R$이면 $|\operatorname{Si}(y) - \pi/2| \le \varepsilon$인 $R > 0$을 잡고 $T \ge R/\delta$라 하자. $|x - a| \ge \delta$이고 $|x - b| \ge \delta$이면, $a < x < b$일 때 $|K_T(x) - 1| \le 2\varepsilon/\pi \le \varepsilon$이고 $x < a$이거나 $x > b$일 때 $|K_T(x)| \le \varepsilon$이다.

$g$를 $[a, b]$에서 $1$, $a - \delta$ 이하와 $b + \delta$ 이상에서 $0$이고 그 사이에서 일차식인 연속함수라 하자. $e_a$를 $[a - \delta, a + \delta]$에서 $1$, $a - 2\delta$ 이하와 $a + 2\delta$ 이상에서 $0$이고 그 사이에서 일차식인 연속함수라 하고, $e_b$도 같은 방법으로 정한다. 그러면 모든 $x$에서
$$
\begin{aligned}
&|K_T(x) - g(x)| \\
&\quad \le \varepsilon + C\bigl(e_a(x) + e_b(x)\bigr)
\end{aligned}
$$
이다. 평균 항목의 (4)의 (ii)에 의해 $I_F(e_a) \le \varepsilon$, $I_F(e_b) \le \varepsilon$이므로 $|I_F(K_T) - I_F(g)| \le \varepsilon + 2C\varepsilon$이다. 같은 곳에 의해
$$
\begin{aligned}
&F(b) - F(a) \le I_F(g) \\
&\quad \le F(b + \delta) - F(a - \delta) \\
&\quad \le F(b) - F(a) + 2\varepsilon
\end{aligned}
$$
이다. 따라서 $T \ge R/\delta$이면 $|I_F(K_T) - (F(b) - F(a))| \le (3 + 2C)\varepsilon$이다.

**(3)** (i) (2)에 의해 $F$와 $G$가 모두 연속인 $a < b$에서 $F(b) - F(a) = G(b) - G(a)$이다. 평균 항목의 (1)의 (iii)에 의해 그런 점은 어느 구간에나 있다. 그런 $a$를 $F(a)$와 $G(a)$가 얼마든지 작게 잡을 수 있으므로 그런 $b$에서 $F(b) = G(b)$이다. 어떤 $x$에서나 $F(x)$와 $G(x)$는 $x$보다 큰 그런 점 $b$에서의 값의 하한이므로 $F = G$이다.

(ii) 같은 분포를 갖는 것은 $F_X = F_Y$와 같고, 특성함수는 분포함수로 정해진다. 거꾸로는 (i)이다.

(iii) $\varphi_{-X}(t) = \varphi_X(-t) = \overline{\varphi_X(t)}$이므로 (ii)이다.

**(4)** $x$에서의 값이 (4)의 오른쪽인 함수를 $f$라 하고 $J = \int_{-\infty}^{\infty} |\varphi_F(t)|\,dt$라 하자. $|\exp(-itx)\varphi_F(t)| = |\varphi_F(t)|$이므로 이상적분은 수렴한다. $T > 0$에 대하여
$$
\begin{aligned}
&f_T(x) \\
&\quad = \frac{1}{2\pi}\int_{-T}^{T} \exp(-itx)\,\varphi_F(t)\,dt
\end{aligned}
$$
로 두면 $x$에 관계없이
$$
\begin{aligned}
&|f_T(x) - f(x)| \\
&\quad \le \frac{1}{2\pi}\Bigl(J - \int_{-T}^{T} |\varphi_F(t)|\,dt\Bigr)
\end{aligned}
$$
이고 오른쪽은 $T$가 커지면 $0$으로 수렴한다([[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (8)). $f_T$는 매개변수가 있는 적분의 연속성에 의해 연속이므로 그 고른 극한인 $f$도 연속이다. $t$를 $-t$로 바꾸면 $f_T(x)$의 켤레가 자신과 같으므로 $f_T$와 $f$는 실숫값이다.

$F$가 $a < b$에서 연속이라 하자. (2)의 증명의 (가)를 넣고 [[fubini-theorem-on-a-rectangle|직사각형 위의 푸비니 정리]]의 (5)를 실수부와 허수부에 쓰면
$$
\begin{aligned}
&\frac{1}{2\pi}\int_{-T}^{T} k(t)\,\varphi_F(t)\,dt \\
&\quad = \int_a^b f_T(x)\,dx
\end{aligned}
$$
이고, $T$가 커지면 왼쪽은 $F(b) - F(a)$로, 오른쪽은 $\int_a^b f$로 수렴한다. 곧 그런 $a < b$에서 $F(b) - F(a) = \int_a^b f$이다. 일반의 $a < b$에서는 오른쪽에서 다가오는 연속점의 값으로 극한을 취하면 $F$가 오른쪽에서 연속이고 $\int_a^b f$가 $a$와 $b$에 대하여 연속이므로 같은 식이 성립한다. $f$가 연속이므로 [[fundamental-theorem-of-calculus-second-form|미적분학의 기본정리의 둘째 꼴]]에 의해 $F$는 연속미분가능하고 $F' = f$이다. $F$가 단조증가이므로 $f \ge 0$이다.
:::

## 예시와 반례

:::example[독립인 정규분포의 합]
$X$와 $Y$가 독립이고 분포함수가 $\Phi(x/\alpha)$, $\Phi(x/\beta)$라 합시다($\alpha, \beta > 0$). [[characteristic-function-of-a-distribution|분포의 특성함수]]의 (3)과 (5)에 의해
$$
\begin{aligned}
&\varphi_{X+Y}(t) \\
&\quad = \exp\Bigl(-\frac{(\alpha^2 + \beta^2)t^2}{2}\Bigr)
\end{aligned}
$$
입니다. 이것은 $\Phi(x/\sqrt{\alpha^2 + \beta^2})$의 특성함수이므로 (3)에 의해 $X + Y$의 분포함수는 $\Phi(x/\sqrt{\alpha^2 + \beta^2})$입니다. 밀도를 겹쳐 적분하지 않고 얻었습니다.
:::

:::example[표준정규에서 밀도 되찾기]
$\varphi_\Phi(t) = \exp(-t^2/2)$의 적분은 절대수렴합니다. (4)의 오른쪽은
$$
\begin{aligned}
&\frac{1}{2\pi}\int_{-\infty}^{\infty} \\
&\qquad \exp(-itx)\exp\Bigl(-\frac{t^2}{2}\Bigr)dt \\
&\quad = \frac{1}{2\pi} \cdot \sqrt{2\pi}\,\exp\Bigl(-\frac{x^2}{2}\Bigr)
\end{aligned}
$$
이고, 이것은 $\Phi'(x)$입니다. 표준정규의 특성함수를 구한 적분을 $x$와 $t$의 자리를 바꾸어 다시 쓴 것입니다.
:::

:::counterexample[끝점에 무게가 있을 때의 반전 공식]
무게 $1$이 모두 $0$에 놓인 분포함수 $F$에서 $a = 0$, $b = 1$이라 합시다. $F(1) - F(0) = 0$입니다. 그러나 $I_F(K_T) = K_T(0) = \frac{1}{\pi}(\operatorname{Si}(0) - \operatorname{Si}(-T)) = \frac{1}{\pi}\operatorname{Si}(T)$는 $1/2$로 수렴합니다. 끝점에 놓인 무게는 절반만 세어집니다.
:::

:::counterexample[정수 $t$에서만 같은 두 특성함수]
상수 확률변수 $0$과 $2\pi$의 특성함수는 $1$과 $\exp(2\pi it)$입니다. 모든 정수 $t$에서 두 값이 $1$로 같지만 분포는 다릅니다. (3)에서 모든 실수 $t$를 보아야 하는 까닭입니다.
:::

## 확인 질문

:::check[$[0, 1]$에 고르게 놓인 무게의 특성함수는 $\mathbb{R}$ 위의 이상적분이 절대수렴하는가?]
아닙니다. 분포함수는 $x \le 0$에서 $0$, $0 \le x \le 1$에서 $x$, $x \ge 1$에서 $1$입니다. 절대수렴한다면 (4)에 의해 이 함수가 $0$에서 미분가능해야 하는데, $0$의 왼쪽에서 기울기는 $0$이고 오른쪽에서 $1$입니다. 이 분포의 특성함수의 값은 $t \ne 0$에서 $(\exp(it) - 1)/(it)$입니다.
:::

:::check[$\varphi_X(t) = \cos t$이면 $X$의 분포는 무엇인가?]
$P(X = 1) = P(X = -1) = 1/2$인 확률변수의 특성함수가 $\cos t$이므로 (3)에 의해 $X$의 분포함수는 그 분포함수와 같습니다. 따라서 $P(X = 1) = P(X = -1) = 1/2$입니다.
:::

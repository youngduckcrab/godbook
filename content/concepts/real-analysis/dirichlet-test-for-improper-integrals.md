---
title: 이상적분의 디리클레 판정법
title_en: Dirichlet's Test for Improper Integrals
aliases: [이상적분의 디리클레 판정, Dirichlet's test for improper integrals, Dirichlet test for integrals]
kind: theorem
field: real-analysis
msc: ["26A42"]
level: undergrad
summary: 연속함수 f 의 a 부터 x 까지의 적분이 유계이고, 연속미분가능한 g 가 끝에서 0 으로 수렴하며 g′ 의 이상적분이 절대수렴하면 fg 의 이상적분은 수렴한다. g 가 단조이면 g′ 에 관한 가정이 저절로 성립하고, 같은 길로 곱의 이상적분이 발산한다는 판정도 얻는다. 수렴하는 이상적분의 a 부터 x 까지의 적분이 유계라는 것도 진술한다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, interval, unbounded-interval-notation, real-valued-function, continuous-function, continuity-of-sum-and-product, composition-of-continuous-functions, continuous-on-closed-interval-is-bounded, derivative, derivative-rules, derivative-and-monotonicity, continuously-differentiable, natural-logarithm, exponential-function, oriented-integral, linearity-of-the-integral, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, limit-at-infinity, limit-laws-at-infinity, function-diverges-to-infinity, improper-integral, properties-of-improper-integrals, p-integrals, improper-integral-of-nonnegative-function, absolute-convergence-of-improper-integrals]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "3.4 Improper Integrals, 소절 'Conditional Convergence' 안의 Example 3.4.14 와 Theorem 3.4.10 [Dirichlet's Test] 와 그 증명과 뒤 문단, trench_real_analysis.tex:11749–11825; Example 3.4.15, tex:11827–11850; Theorem 3.4.11 과 그 증명, tex:11857–11872; 연습문제 3.4.15, tex:12113–12123; 연습문제 3.4.17 (b), tex:12130–12142; 연습문제 3.4.19, tex:12159–12163; 연습문제 3.4.24, tex:12209–12216"
    checked: original
    note: "출처의 Theorem 3.4.10(tex:11786–11797)은 f 가 연속이고 F(x) = ∫_a^x f 가 [a, b) 에서 유계이며 g′ 이 [a, b) 에서 absolutely integrable 하고 x → b− 에서 g 가 0 으로 가면 ∫_a^b f g 가 수렴한다고 진술하고, 증명(tex:11799–11820)은 부분적분 ∫_a^c fg = F(c)g(c) − ∫_a^c F g′ 와 |F g′| ≤ M|g′| 의 비교로 ∫_a^b fg = −∫_a^b F g′ 을 얻는다. 출처의 진술은 g 가 미분가능하다는 것을 'g′ 이 absolutely integrable' 안에 담아 두고 g′ 의 연속을 가정하지 않는다. 이 항목의 (1)은 이 사이트의 부분적분이 두 함수가 연속미분가능할 때만 있으므로 g 를 연속미분가능으로 좁혀 진술하고, 같은 등식을 이상적분의 부분적분(properties-of-improper-integrals 의 (4))으로 얻는다. Example 3.4.14(tex:11749–11781)는 sin x/x^p 에 이 방법을 쓰고 tex:11783–11784 에서 그것이 이 정리의 특수한 경우라고 적는다. 연습문제 3.4.17 (b)(tex:12130–12142)는 g 가 단조이고 0 으로 가면 이 정리의 가정을 만족한다는 것을 보이라고 하고, 이 항목의 (2)가 그것이다. Theorem 3.4.11(tex:11857–11864)은 u 가 연속이고 ∫ u 가 발산하며 v 가 양수이고 미분가능하며 x → b− 에서 ∞ 로 가고 v′/v² 이 absolutely integrable 하면 ∫ uv 가 발산한다고 진술하고, 증명(tex:11865–11872)은 Theorem 3.4.10 을 f = uv, g = 1/v 에 쓴다. 그 증명은 g → 0 을 'lim_{x→∞} g(x) = 0' 으로 적는데(tex:11869) 끝이 b 이므로 x → b− 여야 한다. 이 항목의 (3)이 그 정리를 v 가 연속미분가능한 꼴로 쓴 것이다. 출처의 증명은 ∫ uv 가 수렴하면 F 가 유계라는 것을 따로 보이지 않고, 이 항목의 (4)가 그것을 진술한다. Example 3.4.15(tex:11827–11850)는 같은 길로 ∫_1^∞ x^q sin x dx 의 발산을 보이며, 피적분함수가 0 으로 가지 않는다는 것만으로는 발산을 말할 수 없다고 적는다. 확인 질문 'f 가 연속이고 1 부터 무한대까지 f 의 이상적분이 수렴하면 f(x)/x 의 이상적분도 수렴하는가?'는 연습문제 3.4.24(tex:12209–12216, f 가 연속이고 g > 0, g′ ≤ 0 이며 g′ 이 적분가능하고 ∫_a^b f 가 있으면 ∫_a^b fg 가 있다)에서 g(x) = 1/x 로 둔 것과 같다. 연습문제 3.4.15(tex:12113–12123)도 양수이고 증가하지 않는 g 와의 곱을 묻지만 ∫ f 가 고유적분이거나 절대수렴할 것을 가정한다. 확인 질문 '(1)의 가정에서 g 가 J 의 오른쪽 끝에서 0 이 아닌 실수 c 로 수렴하면, g − c 에 (1)을 쓸 수 있는가?'는 연습문제 3.4.19(tex:12159–12163, g 가 L 로 갈 때 ∫_0^∞ g(x) sin x dx 가 수렴하는 것은 정확히 L = 0 일 때)와 같은 발상이다."
  - ref: lebl-basic-analysis
    loc: 2.5절 연습문제 2.5.17 (p.99); 5.5절 Example 5.5.12 (p.220–222)
    checked: original
    note: "출처의 연습문제 2.5.17(p.99, 'Abel's theorem')은 부분합이 유계인 급수와 0 으로 가고 |λ_{n+1} − λ_n| 의 급수가 수렴하는 (λ_n) 의 곱의 급수가 수렴한다는 것을 증명하라고 하고, 이 항목의 (1)은 그 급수판의 적분판이다(g′ 의 절대수렴이 |λ_{n+1} − λ_n| 의 급수의 수렴 자리에 온다). 출처의 Example 5.5.12(p.220–222)는 sinc 의 이상적분이 수렴한다는 것을 [2πn, 2π(n + 1)] 위의 적분을 어림해 직접 보이고, 그것을 교대 조화급수의 연속판이라 부른다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 수열 판정의 역방향 대신 코시 판정법으로 썼고, sin 대신 계단 모양 함수와 물결 함수로 조건수렴의 예를 만들었다"
added: 2026-11-29
---

:::statement
반열린구간과 유계가 아닌 구간의 기호는 [[interval]]과 [[unbounded-interval-notation|유계가 아닌 구간의 기호]]의 것이고, 국소 적분가능, 이상적분, 구간의 오른쪽 끝에서 수렴한다는 것과 $\infty$로 발산한다는 것은 [[improper-integral|이상적분]]의 것이며, $b$ 자리에 $\infty$를 쓰는 약속은 [[properties-of-improper-integrals|이상적분의 성질]]의 것이고, 이상적분의 절대수렴은 [[absolute-convergence-of-improper-integrals|이상적분의 절대수렴과 조건수렴]]의 것이다. 연속미분가능과 도함수는 [[continuously-differentiable|연속미분가능한 함수]]의 것이고, 단조증가·단조감소는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이며, 실함수의 곱 $fg$, 절댓값 $|g'|$, 몫은 [[real-valued-function]]의 것이다.

아래에서 $a$는 실수이고 $b$는 실수이거나 $\infty$이며(실수이면 $a < b$), $J = [a, b)$이다. $J$ 위의 연속함수 $f$에 대하여 $F(x) = \int_a^x f$로 정한 $F : J \to \mathbb{R}$를 쓴다.

1. (**디리클레 판정법**) $f : J \to \mathbb{R}$가 연속함수이고, 실수 $B$가 $J$의 모든 원소 $x$에서 $|F(x)| \le B$를 만족한다고 하자. $g : J \to \mathbb{R}$가 연속미분가능하고, $g$가 $J$의 오른쪽 끝에서 $0$으로 수렴하며, $g'$의 이상적분이 절대수렴한다고 하자. 그러면 $fg$는 $J$에서 국소 적분가능하고 $\int_a^b fg$는 수렴하며, $Fg'$의 이상적분은 절대수렴하고
   $$
   \int_a^b fg = -\int_a^b F g'
   $$
   이다.
2. (단조인 $g$) (1)의 $f$, $B$에 대하여, $g : J \to \mathbb{R}$가 연속미분가능하고 단조증가이거나 단조감소이며 $J$의 오른쪽 끝에서 $0$으로 수렴한다고 하자. 그러면 $g'$의 이상적분은 절대수렴하고 $\int_a^b |g'| = |g(a)|$이다. 따라서 (1)의 결론이 성립한다.
3. (발산 판정) $u : J \to \mathbb{R}$가 연속함수이고 $\int_a^b u$가 수렴하지 않는다고 하자. $v : J \to \mathbb{R}$가 연속미분가능하고, $J$의 모든 원소 $x$에서 $0 < v(x)$이며, $v$가 $J$의 오른쪽 끝에서 $\infty$로 발산하고, $x$에서의 값이 $v'(x)\bigl(v(x)^2\bigr)^{-1}$인 함수의 이상적분이 절대수렴한다고 하자. 그러면 $\int_a^b uv$는 수렴하지 않는다.
4. (수렴하는 이상적분의 $F$는 유계) $h : J \to \mathbb{R}$가 $J$에서 국소 적분가능하고 $\int_a^b h$가 수렴하면, 실수 $B$가 있어 $J$의 모든 원소 $x$에서 $\left|\int_a^x h\right| \le B$이다.
:::

:::english
Half-open intervals and the notation for unbounded intervals are as in [[interval]] and [[unbounded-interval-notation]]; local integrability, improper integrals, and converging to a number or diverging to $\infty$ at the right end of an interval are as in [[improper-integral]]; the convention of writing $\infty$ in the place of $b$ is as in [[properties-of-improper-integrals]]; absolute convergence of improper integrals is as in [[absolute-convergence-of-improper-integrals]]. Continuous differentiability and derivatives are as in [[continuously-differentiable]]; increasing and decreasing are as in [[derivative-and-monotonicity]]; the product $fg$, the absolute value $|g'|$ and quotients of real functions are as in [[real-valued-function]].

Below, $a$ is real, $b$ is real or $\infty$ (with $a < b$ when $b$ is real), and $J = [a, b)$. For a continuous function $f$ on $J$ we write $F : J \to \mathbb{R}$ for the function defined by $F(x) = \int_a^x f$.

1. (**Dirichlet's test**) Let $f : J \to \mathbb{R}$ be continuous and let a real $B$ satisfy $|F(x)| \le B$ for every element $x$ of $J$. Let $g : J \to \mathbb{R}$ be continuously differentiable, let $g$ converge to $0$ at the right end of $J$, and let the improper integral of $g'$ converge absolutely. Then $fg$ is locally integrable on $J$, $\int_a^b fg$ converges, the improper integral of $Fg'$ converges absolutely, and
   $$
   \int_a^b fg = -\int_a^b F g'.
   $$
2. (Monotone $g$) For $f$, $B$ as in (1), let $g : J \to \mathbb{R}$ be continuously differentiable, increasing or decreasing, and convergent to $0$ at the right end of $J$. Then the improper integral of $g'$ converges absolutely and $\int_a^b |g'| = |g(a)|$. Hence the conclusion of (1) holds.
3. (A divergence test) Let $u : J \to \mathbb{R}$ be continuous with $\int_a^b u$ not convergent. Let $v : J \to \mathbb{R}$ be continuously differentiable with $0 < v(x)$ for every element $x$ of $J$, let $v$ diverge to $\infty$ at the right end of $J$, and let the improper integral of the function whose value at $x$ is $v'(x)\bigl(v(x)^2\bigr)^{-1}$ converge absolutely. Then $\int_a^b uv$ does not converge.
4. (For a convergent improper integral, $F$ is bounded) If $h : J \to \mathbb{R}$ is locally integrable on $J$ and $\int_a^b h$ converges, then there is a real $B$ such that $\left|\int_a^x h\right| \le B$ for every element $x$ of $J$.
:::

## 직관

급수의 [[dirichlet-test|디리클레 판정법]]은 부분합이 유계인 수열에 $0$으로 줄어드는 수열을 곱하면 급수가 수렴한다는 것이었습니다. 이 항목은 그 적분판입니다. 부분합의 자리에 $F(x) = \int_a^x f$가, 부분합으로 바꾸어 더하기의 자리에 부분적분이 들어갑니다. 물결치며 오르내려 적분이 한곳에 머무는 $f$에, 끝으로 갈수록 작아지는 $g$를 곱하면 물결이 갈수록 작아져 적분이 한 수로 모인다는 그림입니다. 비유가 맞지 않는 곳은, $g$가 단조가 아니어도 $g'$의 이상적분이 절대수렴하기만 하면 된다는 것입니다.

가정이 쓰이는 곳은 다음과 같습니다. 부분적분 $\int_a^x fg = F(x)g(x) - \int_a^x F g'$에서, $F$의 유계와 $g \to 0$은 경계의 항 $F(x)g(x)$를 $0$으로 보내고, $F$의 유계와 $g'$의 절대수렴은 남은 적분 $\int_a^x F g'$을 비교로 수렴하게 합니다. $f$의 연속과 $g$의 연속미분가능은 부분적분을 쓰는 데 쓰입니다.

이 판정법이 제 몫을 하는 것은 $fg$의 이상적분이 절대수렴하지 않을 때입니다. 절대수렴하는 것을 알면 [[absolute-convergence-of-improper-integrals|이상적분의 절대수렴과 조건수렴]]의 (2)로 이미 수렴을 알기 때문입니다. (1) 자체는 $f$의 부호에 대해 아무것도 요구하지 않고, 아래 예시는 가정을 확인하는 연습으로 단순한 함수를 씁니다.

## 증명

:::idea
이상적분의 부분적분에서 $u = F$, $v = g$로 둔다. 경계의 항 $Fg$는 끝에서 $0$으로 가고, $|Fg'| \le B|g'|$이므로 $Fg'$의 이상적분은 절대수렴한다.
:::

:::hint
$F$는 $f$가 연속이므로 미적분의 기본정리 (둘째 꼴)에 의해 연속미분가능하고 $F' = f$입니다.
:::

:::hint
(3)은 귀류법으로 $f = uv$, $g = 1/v$에 (1)을 씁니다. 그러려면 $\int_a^x uv$가 유계라는 것, 곧 (4)가 필요합니다.
:::

:::proof
"성질 (4)"처럼 쓴 것은 [[properties-of-improper-integrals|이상적분의 성질]]의 번호이고, "절대수렴 (4)"는 [[absolute-convergence-of-improper-integrals]]의 번호, "이상적분 (2)"는 [[improper-integral|이상적분]]의 번호, "발산 함수 (10)"은 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 번호이다.

**4의 증명.** $I = \int_a^b h$라 하고 $H(x) = \int_a^x h$라 하자. $H$는 $J$의 오른쪽 끝에서 $I$로 수렴하므로 $J$의 원소 $r$가 있어 $r \le x$인 $x \in J$에서 $|H(x) - I| < 1$이고, [[triangle-inequality|삼각부등식]]의 (1)에 의해 $|H(x)| < |I| + 1$이다. $r = a$이면 이것으로 끝난다. $a < r$이면 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (2)에 의해 $H$는 $[a, r]$ 위에서 연속이므로 [[continuous-on-closed-interval-is-bounded|닫힌구간 위의 연속함수는 유계이다]]의 (2)에 의해 $[a, r]$의 모든 $x$에서 $|H(x)| \le B_1$인 $B_1$이 있다. $J$의 모든 $x$는 $x \le r$이거나 $r \le x$이므로([[order-properties-of-reals]]의 (1)의 (iv)) $B = \max\{B_1, |I| + 1\}$로 두면 된다([[absolute-value|절댓값]]의 (10)).

**1의 증명.** $f$가 연속함수이므로 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $F$는 연속미분가능하고 $F' = f$이다. 이상적분의 성질 (4)를 $u = F$, $v = g$에 쓰려면 $Fg$가 $J$의 오른쪽 끝에서 수렴해야 한다. 양수 $\varepsilon$에 대하여, $g$가 오른쪽 끝에서 $0$으로 수렴하므로 $J$의 원소 $r$가 있어 $r \le x$인 $x \in J$에서 $|g(x)| < \varepsilon(B + 1)^{-1}$이고, [[absolute-value|절댓값]]의 (4)와 [[order-properties-of-reals]]의 (4)의 (iii)에 의해
$$
\begin{aligned}
|F(x)\,g(x) - 0| &= |F(x)|\,|g(x)| \\
&\le B\,\varepsilon(B + 1)^{-1} \\
&< \varepsilon
\end{aligned}
$$
이다($0 \le B$이고 $B < B + 1$). 곧 $Fg$는 $J$의 오른쪽 끝에서 $0$으로 수렴한다. 성질 (4)에 의해 $Fg'$과 $F'g = fg$는 $J$에서 국소 적분가능하고, $\int_a^b F g'$이 수렴하는 것은 정확히 $\int_a^b fg$가 수렴할 때이며, 그때 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (6)의 $F(a) = 0$에 의해
$$
\begin{aligned}
\int_a^b fg &= 0 - F(a)\,g(a) \\
&\quad - \int_a^b F g' \\
&= -\int_a^b F g'
\end{aligned}
$$
이다. 남은 것은 $\int_a^b F g'$이 수렴한다는 것이다. $J$의 모든 $x$에서 $|F(x)\,g'(x)| \le B\,|g'(x)|$이고(절댓값 (4), 순서 성질 (4)의 (iii)), $|g'|$의 이상적분이 수렴하므로 성질 (1)에 의해 $B|g'|$의 이상적분도 수렴한다. 절대수렴 (4)에 의해 $Fg'$의 이상적분은 절대수렴하고, 절대수렴 (2)에 의해 수렴한다.

**2의 증명.** $g$가 단조감소라 하자. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $J$의 모든 $x$에서 $g'(x) \le 0$이므로 [[absolute-value|절댓값]]의 (1)에 의해 $|g'| = (-1)g'$이다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해 $J$의 모든 $x$에서
$$
\begin{aligned}
\int_a^x |g'| &= -\bigl(g(x) - g(a)\bigr) \\
&= g(a) - g(x)
\end{aligned}
$$
이고([[oriented-integral]]과 [[linearity-of-the-integral|적분의 선형성]]의 (6)), $g$가 오른쪽 끝에서 $0$으로 수렴하므로 이 함수는 오른쪽 끝에서 $g(a)$로 수렴한다($|(g(a) - g(x)) - g(a)| = |g(x) - 0|$). 곧 $\int_a^b |g'| = g(a)$이다. $J$의 모든 $x$에서 $g(x) \le g(a)$이고 이상적분 (2)의 (i), (ii)로 $g$의 오른쪽 끝에서의 수렴을 $b^-$나 $\infty$에서의 수렴으로 보면 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (12)의 (vi)에 의해 $0 \le g(a)$이므로, 절댓값 (1)에 의해 $g(a) = |g(a)|$이다. $g$가 단조증가이면 $0 \le g'$이고 $|g'| = g'$이며 $\int_a^x |g'| = g(x) - g(a)$가 $-g(a)$로 수렴하고, 같은 꼴로 $g(a) \le 0$이므로 $-g(a) = |g(a)|$이다. 어느 경우든 $g'$의 이상적분은 절대수렴하므로 (1)의 가정이 모두 성립한다.

**3의 증명.** $\int_a^b uv$가 수렴한다고 하자. $uv$는 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)과 [[continuously-differentiable]]의 (1)에 의해 연속함수이므로 (4)를 $h = uv$에 써서 $J$의 모든 $x$에서 $\left|\int_a^x uv\right| \le B$인 $B$를 얻는다. $g = 1/v$로 두면 $0 < v$이므로 [[continuously-differentiable]]의 (6)에 의해 $g$는 연속미분가능하고 $g'(x) = -v'(x)\bigl(v(x)^2\bigr)^{-1}$이다. [[absolute-value|절댓값]]의 (3)에 의해 $|g'|$은 가정의 함수의 절댓값과 같으므로 $g'$의 이상적분은 절대수렴한다. $\alpha$를 $b$가 실수이면 $b^-$, $\infty$이면 $\infty$로 두면, 이상적분 (6)의 (i), (ii)에 의해 $v$는 $\alpha$에서 $\infty$로 발산하고, 발산 함수 (10)의 (i)에 의해 $1/v$는 $\alpha$에서 $0$으로 수렴하며($0 < v$이므로 $1/v$의 정의역은 $J$이다), 이상적분 (2)의 (i), (ii)에 의해 $g$는 $J$의 오른쪽 끝에서 $0$으로 수렴한다. (1)을 $f = uv$, 이 $g$에 쓰면 $\int_a^b (uv)g$가 수렴한다. 그런데 $J$의 모든 $x$에서 $u(x)v(x)\,v(x)^{-1} = u(x)$이므로 $\int_a^b u$가 수렴하게 되어 가정과 어긋난다. $\blacksquare$
:::

## 예시와 반례

:::example[(1 − x)exp(−x) 와 1/(1 + x) 의 곱]
$J = [0, \infty)$ 위에서 $E(x) = \exp(-x)$로 둡니다. [[exponential-function|지수함수]]의 (5)에 의해 $E(x) = \exp(x)^{-1}$이고, 같은 항목의 (3)과 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (5)에 의해 $E'(x) = -\exp(x)\exp(x)^{-2} = -E(x)$입니다. $H(x) = x\,E(x)$로 두면 같은 항목의 (6)과 [[derivative]]의 (1)에 의해 $H'(x) = E(x) - x\,E(x) = (1 - x)\exp(-x)$입니다. $f(x) = (1 - x)\exp(-x)$는 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3), 지수함수의 (2), [[composition-of-continuous-functions|연속함수의 합성]]의 (3)에 의해 연속함수이고, [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해 $F(x) = H(x) - H(0) = x\exp(-x)$입니다.

$0 \le F(x) \le 1$입니다. $0 \le x$이고 $0 < \exp(-x)$이므로 $0 \le F(x)$입니다. $x = 0$이면 $F(0) = 0$이고, $0 < x$이면 $t = \exp(x)$는 $1$보다 크므로 [[natural-logarithm]]의 (6)에 의해 $x = \ln t < t - 1 < t$이고, 양수 $\exp(-x)$를 곱하면 $F(x) < 1$입니다. 따라서 $B = 1$로 (1)의 유계 조건이 성립합니다.

$g(x) = (1 + x)^{-1}$은 [[continuously-differentiable]]의 (4), (6)에 의해 연속미분가능하고 $g'(x) = -(1 + x)^{-2} < 0$이므로 순감소이며([[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)), $0 < x$이면 $0 < (1 + x)^{-1} < x^{-1}$이므로([[order-properties-of-reals]]의 (6)의 (ii)) [[limit-at-infinity]]의 (6)의 (iii)으로 $0$보다 큰 $x$로 줄여 [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (4)와 (3)의 (iii)(조임)을 쓰면 $g$는 $\infty$에서 $0$으로 수렴하고, [[improper-integral|이상적분]]의 (2)의 (ii)에 의해 $J$의 오른쪽 끝에서 $0$으로 수렴합니다. (2)에 의해
$$
\begin{aligned}
&\int_0^\infty \frac{(1 - x)\exp(-x)}{1 + x}\,dx \\
&\quad = \int_0^\infty \frac{x\exp(-x)}{(1 + x)^2}\,dx
\end{aligned}
$$
이고 두 이상적분이 수렴합니다. 이 $f$는 $x = 1$에서 한 번만 부호가 바뀌므로 이 예는 비교 판정법으로도 수렴을 알 수 있고, 디리클레 판정법은 여기서 두 적분의 등식을 함께 줍니다.
:::

:::counterexample[F 가 유계가 아닌 곱]
$J = [1, \infty)$ 위에서 $f$를 값이 $1$인 상수함수, $g(x) = x^{-1}$로 둡니다. $g$는 연속미분가능하고 순감소이며 $\infty$에서 $0$으로 수렴하므로 (2)의 $g$에 관한 가정은 모두 성립합니다. 그러나 $F(x) = \int_1^x 1\,dt = x - 1$은([[oriented-integral]]의 (4)) 유계가 아니고, $fg = g$의 이상적분은 [[p-integrals|p-적분]]의 (1)에서 $p = 1$이므로 $\infty$로 발산합니다. $F$가 유계라는 가정을 빼면 (1), (2)의 결론이 성립하지 않을 수 있습니다.
:::

## 확인 질문

:::check[f 가 연속이고 1 부터 무한대까지 f 의 이상적분이 수렴하면 f(x)/x 의 이상적분도 수렴하는가?]
수렴합니다. (4)에 의해 $F(x) = \int_1^x f$는 유계입니다. $g(x) = x^{-1}$은 $[1, \infty)$ 위에서 연속미분가능하고 단조감소이며 $\infty$에서 $0$으로 수렴하므로, (2)에 의해 $\int_1^\infty f(x)\,x^{-1}\,dx$가 수렴하고 $-\int_1^\infty F(x)\,(-x^{-2})\,dx = \int_1^\infty F(x)\,x^{-2}\,dx$와 같습니다.
:::

:::check[(1)의 가정에서 g 가 J 의 오른쪽 끝에서 0 이 아닌 실수 c 로 수렴하면, g − c 에 (1)을 쓸 수 있는가?]
$g - c$는 (1)의 $g$의 가정을 모두 만족합니다(도함수가 같으므로 $g'$의 절대수렴도 그대로입니다). 따라서 $\int_a^b f(g - c)$는 수렴합니다. 그러나 $fg = f(g - c) + cf$이므로 [[properties-of-improper-integrals|이상적분의 성질]]의 (1)에 의해 $\int_a^b fg$가 수렴하는 것은 정확히 $\int_a^b f$가 수렴할 때입니다. 그래서 $g \to 0$을 빼고 같은 결론을 얻으려면 $\int_a^b f$의 수렴을 따로 가정해야 합니다.
:::

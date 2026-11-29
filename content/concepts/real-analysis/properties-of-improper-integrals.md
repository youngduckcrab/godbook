---
title: 이상적분의 성질
title_en: Properties of Improper Integrals
aliases: [이상적분의 선형성, 이상적분의 단조성, 이상적분의 부분적분, linearity of improper integrals, integration by parts for improper integrals]
kind: theorem
field: real-analysis
msc: ["26A42"]
level: undergrad
summary: 수렴하는 이상적분의 상수배·합·차가 수렴한다는 것, 끝까지 남은 이상적분이 0 으로 간다는 것, 함숫값의 부등식이 이상적분의 부등식이 된다는 것, 곱이 끝에서 수렴하는 두 연속미분가능 함수의 부분적분을 한 끝이 이상인 적분과 양 끝이 이상인 적분에 대하여 증명한다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, interval, unbounded-interval-notation, real-valued-function, limit-at-infinity, function-diverges-to-infinity, limits-of-exponential-logarithm-and-powers, real-power, exponential-function, derivative, derivative-rules, continuously-differentiable, oriented-integral, linearity-of-the-integral, monotonicity-of-the-integral, integration-by-parts, fundamental-theorem-of-calculus-first-form, improper-integral, improper-integral-on-open-interval]
proof: full
sources:
  - ref: lebl-basic-analysis
    loc: 5.5절 Proposition 5.5.3 과 그 앞 문장 (p.215); Proposition 5.5.5 와 그 증명 (p.216–217); Example 5.5.7 (p.217–218); 5.3절 연습문제 5.3.5 (p.205)
    checked: original
    note: "출처의 Proposition 5.5.3(p.215)은 [a, ∞) 위의 f 에 대하여 b > a 이면 ∫_b^∞ f 와 ∫_a^∞ f 가 함께 수렴하고 ∫_a^∞ f = ∫_a^b f + ∫_b^∞ f 라는 꼬리 명제이고, 출처는 그 앞 문장에서 한 꼴만 진술하고 나머지 꼴은 증명이 같다고 적는다. 이 사이트에서는 그 명제가 improper-integral 의 (5)이고, 이 항목의 (2)는 그것으로 꼬리가 0 으로 간다는 것을 보이고, 출처도 Proposition 5.5.5 의 증명(p.216)에서 Proposition 5.5.3 으로 ∫_b^∞ g 가 b 가 커질 때 0 으로 간다고 적는다. 확인 질문 'J 위에서 f ≤ g 이고 g 의 이상적분이 수렴하면 f 의 이상적분도 수렴하는가?'는 출처 Proposition 5.5.5(p.216, 비교 판정)가 f ≤ g 가 아니라 |f(x)| ≤ g(x) 를 가정하는 까닭을 보인다. 반례 '합만 수렴하는 두 상수함수'는 출처 Example 5.5.7(p.217–218)이 수렴하는 ∫_2^∞ 2/(x² − 1) dx 를 두 발산하는 적분의 차로 나눌 수 없다고 적는 것과 같은 발상이다(합이 수렴해도 각 조각은 수렴하지 않을 수 있다). 출처는 부분적분을 연습문제 5.3.5(p.205)로 두고, 이 사이트의 integration-by-parts 가 그것이다. 이 항목의 (4)와 (6)은 그것을 이상적분으로 옮긴 것이다."
  - ref: trench-real-analysis
    loc: "3.4 Improper Integrals, Theorem 3.4.4 와 그 증명, trench_real_analysis.tex:11284–11311; 소절 Improper Integrals of Nonnegative Functions 의 꼬리 문단, tex:11437–11465; Example 3.4.14, tex:11749–11784; Theorem 3.4.10 의 증명, tex:11800–11820; 연습문제 3.4.5 (a), tex:12009–12022; 연습문제 3.4.6, tex:12024–12030"
    checked: original
    note: "출처의 Theorem 3.4.4(tex:11284–11298)는 [a, b) 에서 국소 적분가능한 f_1, …, f_n 의 이상적분이 수렴하면 상수 c_1, …, c_n 에 대하여 일차결합의 이상적분이 수렴하고 그 값이 각 값의 일차결합이라고 진술한다. 진술의 본문은 수렴하는 적분을 'c₁f + c₂f₁ + ⋯ + c_nf_n' 의 적분으로 적고(tex:11290), 바로 아래의 식(tex:11292)과 증명은 c₁f₁ + c₂f₂ + ⋯ + c_nf_n 으로 적는다. 이 항목의 (1)은 두 함수와 상수배로 진술하고, 증명은 출처처럼 [a, c] 위의 선형성에서 c 를 끝으로 보내는 것을 r 꼴로 쓴다. 출처의 꼬리 문단(tex:11437–11465)은 a_1 ∈ [a, b) 에서 ∫_a^b f 와 ∫_{a_1}^b f 가 함께 수렴한다고 적고, 연습문제 3.4.6(tex:12024–12030)은 ∫_a^b f 가 있으면 lim_{x→b−} ∫_x^b f(t) dt = 0 임을 증명하라고 한다. 이 항목의 (2)가 그것이다. 출처는 Example 3.4.14(tex:11749–11784)와 Theorem 3.4.10 의 증명(tex:11800–11820)에서 ∫_a^c 의 부분적분을 쓰고 c 를 끝으로 보내며, 이 항목의 (4)는 그 방법을 정리로 진술한 것이다. 이 사이트의 부분적분(integration-by-parts)은 두 함수가 연속미분가능할 때만이므로 (4)도 그 범위로 둔다. 예시 '부분적분으로 구하는 지수함수의 이상적분'은 출처 연습문제 3.4.5 (a)(tex:12009–12022, ∫_0^∞ e^{−x} x^n dx)에서 n = 1 인 경우이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). '끝에서 수렴한다'를 r 꼴로 정의해 실수 끝과 무한 끝을 한 문장으로 다뤘고, 치환에 열린구간 판을 더했다"
added: 2026-11-29
---

:::statement
구간과 반열린구간·열린구간의 기호는 [[interval]]과 [[unbounded-interval-notation|유계가 아닌 구간의 기호]]의 것이고, 국소 적분가능, 구간의 끝에서 수렴한다는 것과 끝 가까이에서 성립한다는 것, 한 끝이 이상인 이상적분, 더 큰 정의역의 약속은 [[improper-integral|이상적분]]의 것이며, 양 끝이 이상인 적분과 네 경우를 한 번에 쓰는 약속은 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 것이다. 방향 있는 적분은 [[oriented-integral]]의 것이고, 연속미분가능과 도함수는 [[continuously-differentiable|연속미분가능한 함수]]와 [[derivative]]의 것이며, 실함수의 합·차·곱·상수배는 [[real-valued-function]]의 것이다.

**한 번에 쓰는 약속.** 이 항목에서도 $b$는 실수이거나 기호 $\infty$이고 $a$는 실수이거나 기호 $-\infty$이며, 둘 다 실수이면 $a < b$이다. (1)–(4)에서는 $a$가 실수이고 $J = [a, b)$, 곧 $b$가 실수이면 반열린구간 $[a, b)$, $b$가 $\infty$이면 $[a, \infty)$이다. 기호 $\int_a^b$의 $b$ 자리에도 $\infty$가 그대로 들어간다. $k$는 실수이다.

1. (선형성) $f$, $g : J \to \mathbb{R}$가 $J$에서 국소 적분가능하면 $kf$, $f + g$, $f - g$도 $J$에서 국소 적분가능하다. $\int_a^b f$와 $\int_a^b g$가 수렴하면 $kf$, $f + g$, $f - g$의 이상적분도 수렴하고
   $$
   \begin{gathered}
   \int_a^b kf = k \int_a^b f, \\
   \int_a^b (f + g) = \int_a^b f + \int_a^b g, \\
   \int_a^b (f - g) = \int_a^b f - \int_a^b g
   \end{gathered}
   $$
   이다.
2. (남은 꼬리는 $0$으로) $f : J \to \mathbb{R}$가 $J$에서 국소 적분가능하고 $\int_a^b f$가 수렴하면, $J$의 모든 원소 $x$에서 $\int_x^b f$가 수렴하고, $x$에서의 값이 $\int_x^b f$인 함수 $J \to \mathbb{R}$는 $J$의 오른쪽 끝에서 $0$으로 수렴한다.
3. (단조성) $f$, $g : J \to \mathbb{R}$가 $J$에서 국소 적분가능하고, $\int_a^b f$와 $\int_a^b g$가 수렴하며, $J$의 모든 원소 $x$에서 $f(x) \le g(x)$이면 $\int_a^b f \le \int_a^b g$이다. 특히 $J$의 모든 원소 $x$에서 $0 \le f(x)$이고 $\int_a^b f$가 수렴하면 $0 \le \int_a^b f$이다.
4. (부분적분) $u$, $v : J \to \mathbb{R}$가 연속미분가능하고, 곱 $uv$가 $J$의 오른쪽 끝에서 실수 $K$로 수렴한다고 하자. 그러면 $uv'$과 $u'v$는 $J$에서 국소 적분가능하고, $\int_a^b u v'$이 수렴하는 것은 정확히 $\int_a^b u' v$가 수렴할 때이며, 이때
   $$
   \begin{aligned}
   \int_a^b u v' &= K - u(a)\,v(a) \\
   &\quad - \int_a^b u' v
   \end{aligned}
   $$
   이다.
5. (왼쪽 끝) $b$가 실수이고 $J = (a, b]$, 곧 $a$가 실수이면 $(a, b]$, $a$가 $-\infty$이면 $(-\infty, b]$라 하자. (1)과 (3)은 이 $J$에서도 그대로 성립한다. (2)는 "$\int_a^b f$가 수렴하면 $J$의 모든 원소 $x$에서 $\int_a^x f$가 수렴하고, $x$에서의 값이 $\int_a^x f$인 함수 $J \to \mathbb{R}$는 $J$의 왼쪽 끝에서 $0$으로 수렴한다"가 된다. (4)는 "$u$, $v : J \to \mathbb{R}$가 연속미분가능하고 $uv$가 $J$의 왼쪽 끝에서 $K$로 수렴하면, $uv'$과 $u'v$는 국소 적분가능하고, $\int_a^b u v'$과 $\int_a^b u' v$는 함께 수렴하거나 함께 수렴하지 않으며, 수렴할 때 $\int_a^b u v' = u(b)\,v(b) - K - \int_a^b u' v$이다"가 된다.
6. (양 끝) $J = (a, b)$라 하자.
   - (i) $f$, $g : J \to \mathbb{R}$가 $J$에서 국소 적분가능하고 그 이상적분이 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 뜻으로 수렴하면, $kf$, $f + g$, $f - g$의 이상적분도 수렴하고 (1)의 세 등식이 성립한다. 여기에 더해 $J$의 모든 원소 $x$에서 $f(x) \le g(x)$이면 $\int_a^b f \le \int_a^b g$이다.
   - (ii) $u$, $v : J \to \mathbb{R}$가 연속미분가능하고, $uv$가 $J$의 왼쪽 끝에서 실수 $K_1$로, 오른쪽 끝에서 실수 $K_2$로 수렴한다고 하자. 그러면 $uv'$과 $u'v$는 $J$에서 국소 적분가능하고, 그 이상적분은 함께 수렴하거나 함께 수렴하지 않으며, 수렴할 때
   $$
   \begin{aligned}
   \int_a^b u v' &= K_2 - K_1 - \int_a^b u' v
   \end{aligned}
   $$
   이다.
:::

:::english
Intervals and the notation for half-open and open intervals are as in [[interval]] and [[unbounded-interval-notation]]; local integrability, convergence at an end of an interval and holding near an end, improper integrals with one improper end, and the convention on larger domains are as in [[improper-integral]]; improper integrals at both ends and the convention for writing four cases at once are as in [[improper-integral-on-open-interval]]. Oriented integrals are as in [[oriented-integral]], continuous differentiability and derivatives as in [[continuously-differentiable]] and [[derivative]], and sums, differences, products and constant multiples of real-valued functions as in [[real-valued-function]].

**A convention for writing at once.** In this entry too, $b$ is a real number or the symbol $\infty$, $a$ is a real number or the symbol $-\infty$, and if both are real then $a < b$. In (1)–(4), $a$ is real and $J = [a, b)$; that is, $J$ is the half-open interval $[a, b)$ if $b$ is real and $[a, \infty)$ if $b$ is $\infty$. In the symbol $\int_a^b$, $\infty$ likewise goes into the place of $b$. The letter $k$ denotes a real number.

1. (Linearity) If $f$, $g : J \to \mathbb{R}$ are locally integrable on $J$, then so are $kf$, $f + g$, $f - g$. If $\int_a^b f$ and $\int_a^b g$ converge, then the improper integrals of $kf$, $f + g$, $f - g$ converge and
   $$
   \begin{gathered}
   \int_a^b kf = k \int_a^b f, \\
   \int_a^b (f + g) = \int_a^b f + \int_a^b g, \\
   \int_a^b (f - g) = \int_a^b f - \int_a^b g.
   \end{gathered}
   $$
2. (The remaining tail tends to $0$) If $f : J \to \mathbb{R}$ is locally integrable on $J$ and $\int_a^b f$ converges, then $\int_x^b f$ converges for every element $x$ of $J$, and the function $J \to \mathbb{R}$ whose value at $x$ is $\int_x^b f$ converges to $0$ at the right end of $J$.
3. (Monotonicity) If $f$, $g : J \to \mathbb{R}$ are locally integrable on $J$, $\int_a^b f$ and $\int_a^b g$ converge, and $f(x) \le g(x)$ for every element $x$ of $J$, then $\int_a^b f \le \int_a^b g$. In particular, if $0 \le f(x)$ for every element $x$ of $J$ and $\int_a^b f$ converges, then $0 \le \int_a^b f$.
4. (Integration by parts) Let $u$, $v : J \to \mathbb{R}$ be continuously differentiable, and suppose the product $uv$ converges to a real number $K$ at the right end of $J$. Then $uv'$ and $u'v$ are locally integrable on $J$, $\int_a^b u v'$ converges exactly when $\int_a^b u' v$ converges, and in that case
   $$
   \begin{aligned}
   \int_a^b u v' &= K - u(a)\,v(a) \\
   &\quad - \int_a^b u' v.
   \end{aligned}
   $$
5. (Left end) Let $b$ be real and $J = (a, b]$; that is, $(a, b]$ if $a$ is real and $(-\infty, b]$ if $a$ is $-\infty$. Then (1) and (3) hold on this $J$ as stated. (2) becomes: "if $\int_a^b f$ converges, then $\int_a^x f$ converges for every element $x$ of $J$, and the function $J \to \mathbb{R}$ whose value at $x$ is $\int_a^x f$ converges to $0$ at the left end of $J$". (4) becomes: "if $u$, $v : J \to \mathbb{R}$ are continuously differentiable and $uv$ converges to $K$ at the left end of $J$, then $uv'$ and $u'v$ are locally integrable, $\int_a^b u v'$ and $\int_a^b u' v$ converge together or not at all, and when they converge, $\int_a^b u v' = u(b)\,v(b) - K - \int_a^b u' v$".
6. (Both ends) Let $J = (a, b)$.
   - (i) If $f$, $g : J \to \mathbb{R}$ are locally integrable on $J$ and their improper integrals converge in the sense of [[improper-integral-on-open-interval]], then the improper integrals of $kf$, $f + g$, $f - g$ converge and the three equations of (1) hold. If moreover $f(x) \le g(x)$ for every element $x$ of $J$, then $\int_a^b f \le \int_a^b g$.
   - (ii) Let $u$, $v : J \to \mathbb{R}$ be continuously differentiable, and suppose $uv$ converges to a real number $K_1$ at the left end of $J$ and to a real number $K_2$ at the right end. Then $uv'$ and $u'v$ are locally integrable on $J$, their improper integrals converge together or not at all, and when they converge,
   $$
   \begin{aligned}
   \int_a^b u v' &= K_2 - K_1 - \int_a^b u' v.
   \end{aligned}
   $$
:::

## 직관

이상적분은 $\int_a^x f$의 끝에서의 극한입니다. 닫힌구간 위의 적분이 가진 성질(선형성, 단조성, 부분적분)은 $[a, x]$마다 성립하고, 극한은 합과 상수배와 부등식을 지키므로, 그 성질들이 끝까지 옮겨 갑니다. 저금통에 매일 넣은 돈의 합계를 두 사람 몫으로 나누어 적는 것에 비유하면, 두 사람의 합계가 각각 어떤 금액에 다가가면 둘을 합친 합계도 그 합에 다가갑니다((1)). 비유가 맞지 않는 곳은, 거꾸로 합친 합계만 다가가고 두 사람의 몫은 각각 다가가지 않을 수 있다는 것입니다(아래 반례).

부분적분 (4)에서는 경계에 남는 항 $u(x)\,v(x)$가 끝에서 수렴해야 합니다. 이 항이 수렴하면 두 적분 $\int_a^x u v'$과 $\int_a^x u' v$의 합이 끝에서 수렴하므로, 한쪽이 수렴하는 것과 다른 쪽이 수렴하는 것이 같아집니다.

## 증명

:::idea
닫힌구간 $[a, x]$ 위의 선형성·단조성·부분적분의 등식을 쓰고, 끝에서 수렴한다는 것을 $J$의 한 점 $r$로 쓴 정의로 $x$를 끝으로 보낸다.
:::

:::hint
$F_f(x) = \int_a^x f$, $F_g(x) = \int_a^x g$로 두면 $\int_a^x (f + g) = F_f(x) + F_g(x)$이고, 두 수렴의 $r$ 가운데 큰 것을 잡습니다.
:::

:::hint
부분적분에서는 $\int_a^x u v' = u(x)v(x) - u(a)v(a) - \int_a^x u' v$를 이항해 두 적분 가운데 어느 쪽이 수렴하든 다른 쪽을 표시합니다.
:::

:::proof
"이상적분 (5)"처럼 쓴 것은 [[improper-integral|이상적분]]의 번호이고, "양 끝 (1)"은 [[improper-integral-on-open-interval]]의 번호, "순서 성질 (1)"은 [[order-properties-of-reals]]의 번호, "절댓값 (10)"은 [[absolute-value]]의 번호이다. 국소 적분가능한 함수 $h : J \to \mathbb{R}$에 대하여 $F_h(x) = \int_a^x h$($x \in J$)로 쓴다. 이상적분 (1)의 (i)에 의해 $h$는 $J$의 어느 두 점 사이에서도 적분가능하므로 $F_h$가 있다. 다음 사실을 여러 번 쓴다.

- (ㄱ) $\varphi$, $\psi : J \to \mathbb{R}$가 $J$의 오른쪽 끝에서 각각 $A$, $B$로 수렴하고 $\varepsilon$이 양수이면, $J$의 원소 $r$가 있어 $r \le x$인 $x \in J$에서 $|\varphi(x) - A| < \varepsilon/2$이고 $|\psi(x) - B| < \varepsilon/2$이다. 각각의 정의의 $r_1$, $r_2$를 두고 $r = \max\{r_1, r_2\}$로 두면 절댓값 (10)에 의해 $r \in J$, $r_1 \le r$, $r_2 \le r$이므로 이상적분 (3)의 (i)에 의해 그렇다. 이때 [[triangle-inequality|삼각부등식]]의 (1), (3)에 의해 $|(\varphi(x) \pm \psi(x)) - (A \pm B)| \le |\varphi(x) - A| + |\psi(x) - B| < \varepsilon$이다(복부호 같은 순서). 왼쪽 끝이면 "$r \le x$"를 "$x \le r$"로, $\max$를 $\min$으로, 이상적분 (3)의 (i)을 (3)의 (iii)으로 바꾼다.

**1의 증명.** $c < d$인 $J$의 원소 $c$, $d$에서 $f$와 $g$는 $[c, d]$에서 적분가능하고, $[c, d]$로의 제한에서 $(kf)|_{[c, d]} = k\,(f|_{[c, d]})$, $(f \pm g)|_{[c, d]} = f|_{[c, d]} \pm g|_{[c, d]}$이므로([[real-valued-function]]의 (2), (6)) [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 $kf$, $f \pm g$도 $[c, d]$에서 적분가능하다. 곧 셋은 국소 적분가능하다. 같은 항목의 (6)에 의해 $J$의 모든 $x$에서 $F_{kf}(x) = k F_f(x)$, $F_{f \pm g}(x) = F_f(x) \pm F_g(x)$이다. $\int_a^b f = A$, $\int_a^b g = B$라 하자. (ㄱ)에 의해 $F_{f \pm g}$는 $J$의 오른쪽 끝에서 $A \pm B$로 수렴한다. 양수 $\varepsilon$에 대하여 $\varepsilon(|k| + 1)^{-1}$에 대한 $F_f$의 $r$를 잡으면, $r \le x$인 $x \in J$에서 $|F_{kf}(x) - kA| = |k|\,|F_f(x) - A| \le |k|\,\varepsilon(|k| + 1)^{-1} < \varepsilon$이다([[absolute-value|절댓값]]의 (4), 순서 성질 (4)의 (iii), (i)). 따라서 세 이상적분은 수렴하고 값은 등식의 오른쪽이다.

**2의 증명.** $x \in J$이면 이상적분 (5)에 의해 $\int_x^b f$가 수렴하고 $\int_a^b f = \int_a^x f + \int_x^b f$이다. 곧 $I = \int_a^b f$로 두면 $\int_x^b f = I - F_f(x)$이고 $\bigl|\int_x^b f - 0\bigr| = |F_f(x) - I|$이다([[absolute-value|절댓값]]의 (3)). $F_f$가 $J$의 오른쪽 끝에서 $I$로 수렴하므로, 양수 $\varepsilon$에 대한 그 $r$로 $r \le x$이면 $\bigl|\int_x^b f\bigr| < \varepsilon$이다.

**3의 증명.** $x \in J$이면 $a \le x$이고 $a$와 $x$ 사이의 모든 $t$에서 $f(t) \le g(t)$이므로 [[monotonicity-of-the-integral|적분의 단조성]]의 (6)의 (i)에 의해 $F_f(x) \le F_g(x)$이다. $A = \int_a^b f$, $B = \int_a^b g$라 하고 $B < A$라 하자. $\varepsilon = A - B$는 양수이고, (ㄱ)의 $r$로 $x = r$에서 $|F_f(r) - A| < \varepsilon/2$, $|F_g(r) - B| < \varepsilon/2$이다. [[absolute-value|절댓값]]의 (8)에 의해 $A - \varepsilon/2 < F_f(r)$이고 $F_g(r) < B + \varepsilon/2$이며, $A - \varepsilon/2 = B + \varepsilon/2$이므로 $F_g(r) < F_f(r)$가 되어 $F_f(r) \le F_g(r)$와 순서 성질 (1)의 (i)에 의해 모순이다. 따라서 $A \le B$이다. 둘째 문장은 $g$를 값이 $0$인 상수함수로 두면 [[oriented-integral]]의 (4)에 의해 $F_g = 0$이어서 $\int_a^b g = 0$이므로 첫 문장에서 나온다.

**4의 증명.** [[integration-by-parts|부분적분]]의 (2)를 구간 $J$에 쓰면 $uv'$과 $u'v$는 $J$의 어느 두 점 사이에서도 적분가능하므로 이상적분 (1)의 (i)에 의해 국소 적분가능하고, $J$의 모든 $x$에서
$$
\begin{aligned}
F_{uv'}(x) &= u(x)\,v(x) - u(a)\,v(a) \\
&\quad - F_{u'v}(x)
\end{aligned}
$$
이다. $\int_a^b u' v = B$로 수렴하면, $C = K - u(a)v(a) - B$로 두어 $F_{uv'}(x) - C = (u(x)v(x) - K) - (F_{u'v}(x) - B)$이므로 (ㄱ)과 같은 계산으로 $F_{uv'}$는 $J$의 오른쪽 끝에서 $C$로 수렴한다. 곧 $\int_a^b uv' = C$이다. 거꾸로 $\int_a^b uv' = C$로 수렴하면 $F_{u'v}(x) = u(x)v(x) - u(a)v(a) - F_{uv'}(x)$이므로 같은 계산으로 $F_{u'v}$는 $K - u(a)v(a) - C$로 수렴하고, 이것을 이항하면 등식이 된다.

**5의 증명.** $J = (a, b]$이면 이상적분의 정의의 $G_h(x) = \int_x^b h$를 쓴다. (1): 국소 적분가능은 위와 같고, [[linearity-of-the-integral|적분의 선형성]]의 (6)에 의해 $G_{kf} = k G_f$, $G_{f \pm g} = G_f \pm G_g$이며, (ㄱ)의 왼쪽 판과 위의 상수배 계산(이번에는 $x \le r$)으로 수렴한다. (3): $x \in J$이면 $x \le b$이므로 [[monotonicity-of-the-integral|적분의 단조성]]의 (6)의 (i)에 의해 $G_f(x) \le G_g(x)$이고, 위와 같이 $B < A$이면 (ㄱ)의 왼쪽 판의 $r$에서 $G_g(r) < G_f(r)$가 되어 모순이다. (2): 이상적분 (5)의 왼쪽 판에 의해 $\int_a^x f$가 수렴하고 $\int_a^b f = \int_a^x f + \int_x^b f$이므로 $\int_a^x f = I - G_f(x)$이고, $G_f$가 왼쪽 끝에서 $I$로 수렴하므로 $\int_a^x f$는 왼쪽 끝에서 $0$으로 수렴한다. (4): [[integration-by-parts|부분적분]]의 (2)에 의해 $G_{uv'}(x) = u(b)v(b) - u(x)v(x) - G_{u'v}(x)$이다. $\int_a^b u'v = B$이면 $G_{uv'}(x) - (u(b)v(b) - K - B) = -(u(x)v(x) - K) - (G_{u'v}(x) - B)$이므로 (ㄱ)의 왼쪽 판으로 $G_{uv'}$는 $u(b)v(b) - K - B$로 수렴한다. 거꾸로도 $G_{u'v}(x) = u(b)v(b) - u(x)v(x) - G_{uv'}(x)$로 같다.

**6의 증명.** $J$의 원소 $c$를 하나 잡고 $J' = [c, b)$, $J'' = (a, c]$라 하자. 양 끝이 이상인 적분의 정의와 양 끝 (1)에 의해, 그 이상적분이 수렴하는 것은 정확히 $\int_a^c$와 $\int_c^b$가 모두 수렴할 때이고 값은 그 합이다. $J'$, $J''$ 위로의 제한에 대하여 $(f + g)|_{J'} = f|_{J'} + g|_{J'}$ 등이 성립한다([[real-valued-function]]의 (2), (6)).

(i) (1)을 $J'$ 위의 $f|_{J'}$, $g|_{J'}$에, (5)의 (1)을 $J''$ 위의 $f|_{J''}$, $g|_{J''}$에 쓰면 $kf$, $f \pm g$의 두 조각이 모두 수렴하고, 예를 들어 $\int_a^b (f + g) = \int_a^c (f + g) + \int_c^b (f + g) = (\int_a^c f + \int_a^c g) + (\int_c^b f + \int_c^b g) = \int_a^b f + \int_a^b g$이다. 부등식은 (3)과 (5)의 (3)을 두 조각에 써서 더한다(순서 성질 (2)의 (iii)).

(ii) [[continuously-differentiable]]의 (2)에 의해 $u|_{J'}$, $v|_{J'}$은 연속미분가능하고 $(u|_{J'})' = u'|_{J'}$이다. 이상적분 (3)의 (ii)에 의해 $(uv)|_{J'}$은 $J'$의 오른쪽 끝에서 $K_2$로 수렴하므로, (4)를 $J'$에 쓰면 $\int_c^b uv'$과 $\int_c^b u'v$는 함께 수렴하고, 수렴할 때 $\int_c^b uv' = K_2 - u(c)v(c) - \int_c^b u'v$이다. 같은 꼴로 이상적분 (3)의 (iii)과 (5)의 (4)를 $J''$에 쓰면 $\int_a^c uv'$과 $\int_a^c u'v$는 함께 수렴하고, 수렴할 때 $\int_a^c uv' = u(c)v(c) - K_1 - \int_a^c u'v$이다. 국소 적분가능은 [[integration-by-parts|부분적분]]의 (2)와 이상적분 (1)의 (i)로 $J$ 위에서 성립한다. $u'v$의 이상적분이 수렴하면 두 조각이 모두 수렴하므로 $uv'$의 두 조각이 모두 수렴하고, 두 식을 더해 $\int_a^b uv' = K_2 - K_1 - \int_a^b u'v$이다. 거꾸로 $uv'$의 이상적분이 수렴하면 같은 이유로 $u'v$의 두 조각이 수렴한다. $\blacksquare$
:::

## 예시와 반례

:::example[부분적분으로 구하는 지수함수의 이상적분]
$J = [0, \infty)$ 위에서 $\int_0^\infty x\,\exp(-x)\,dx$를 구합니다. $u(x) = x$, $v(x) = -\exp(-x)$로 둡니다. [[exponential-function|지수함수]]의 (5)와 역수의 유일성([[real-number-arithmetic]]의 (K8))에 의해 $\exp(-x) = 1/\exp(x)$이고, 같은 항목의 (3)과 [[derivative-rules|미분 법칙]]의 (5), (1)에 의해 $v'(x) = \exp(x)/\exp(x)^2 = \exp(-x)$이며, [[continuously-differentiable]]의 (6), (3), (4)에 의해 $u$, $v$는 연속미분가능합니다. 그러면 $u v'(x) = x\exp(-x)$이고 $u' v(x) = -\exp(-x)$입니다.

경계의 항: $u(x)v(x) = -x\exp(-x)$입니다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)을 $p = 1$로 쓰면 $\mathbb{R}_{>0}$ 위의 $x^1\exp(-x) = x\exp(-x)$([[real-power]]의 (1))는 $\infty$에서 $0$으로 수렴하고 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (12)의 (ii)에 의해 그 $-1$배도 그렇습니다. [[limit-at-infinity|무한대에서의 극한]]의 (6)의 (iii)을 $a = 0$으로 써서($J$의 원소 가운데 $0$보다 큰 것의 집합은 $\mathbb{R}_{>0}$이고 거기서 $uv$는 그 함수와 같습니다) $J$ 위의 $uv$도 $\infty$에서 $0$으로 수렴하고, [[improper-integral|이상적분]]의 (2)의 (ii)에 의해 $J$의 오른쪽 끝에서 $K = 0$으로 수렴합니다.

$u'v$의 이상적분: [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)를 $v$에 쓰면 $\int_0^x \exp(-t)\,dt = v(x) - v(0) = 1 - \exp(-x)$이고, 같은 극한 항목의 (6)을 $a = 1$로 쓰면 $\mathbb{R}$ 위의 $\exp(-x)$는 $\infty$에서 $0$으로 수렴하고, [[limit-at-infinity|무한대에서의 극한]]의 (6)의 (ii)로 $J$에 제한한 뒤 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (12)의 (i), (ii)를 쓰면 $1 - \exp(-x)$는 $\infty$에서 $1$로 수렴합니다. [[improper-integral|이상적분]]의 (2)의 (ii)에 의해 $\int_0^\infty \exp(-t)\,dt = 1$입니다. (1)에 의해 $\int_0^\infty u'v = -1$입니다. 따라서 (4)에 의해
$$
\begin{aligned}
&\int_0^\infty x\exp(-x)\,dx \\
&\quad = 0 - u(0)v(0) - (-1) \\
&\quad = 0 - 0 + 1 = 1
\end{aligned}
$$
입니다.
:::

:::counterexample[합만 수렴하는 두 상수함수]
$J = [0, \infty)$ 위의 값이 $1$인 상수함수 $f$와 값이 $-1$인 상수함수 $g$를 봅시다. $f + g$는 값이 $0$인 상수함수이므로 [[oriented-integral]]의 (4)에 의해 $\int_0^x (f + g) = 0$이고 $\int_0^\infty (f + g) = 0$으로 수렴합니다. 그러나 $\int_0^x f = x$는 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (11)의 (i)에 의해 $\infty$에서 $\infty$로 발산하므로, [[improper-integral|이상적분]]의 (6)의 (ii), (iv)에 의해 $f$의 이상적분은 $\infty$로 발산하고 수렴하지 않습니다. $g$도 같은 이유로 수렴하지 않습니다. (1)의 거꾸로, 곧 "합의 이상적분이 수렴하면 각각도 수렴한다"는 이 경우에 성립하지 않습니다.
:::

## 확인 질문

:::check[J 위에서 f ≤ g 이고 g 의 이상적분이 수렴하면 f 의 이상적분도 수렴하는가?]
그렇다고 할 수 없습니다. $J = [0, \infty)$ 위에서 $f$를 값이 $-1$인 상수함수, $g$를 값이 $0$인 상수함수로 두면 $f \le g$이고 $\int_0^\infty g = 0$이지만, $\int_0^x f = -x$는 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (11)의 (i)과 (3)에 의해 $\infty$에서 $-\infty$로 발산하므로 $f$의 이상적분은 발산합니다([[improper-integral|이상적분]]의 (6)의 (ii), (iv)). (3)은 두 이상적분이 모두 수렴한다는 것을 가정합니다.
:::

:::check[f + g 와 f 의 이상적분이 모두 수렴하면 g 의 이상적분도 수렴하는가?]
수렴합니다. $g = (f + g) - f$이므로([[real-valued-function]]의 (2)로 값마다 확인합니다) (1)의 $f - g$의 경우를 $f + g$와 $f$에 쓰면 $g$의 이상적분이 수렴하고 $\int_a^b g = \int_a^b (f + g) - \int_a^b f$입니다.
:::

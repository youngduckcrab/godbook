---
title: 양 끝이 이상인 적분
title_en: Improper Integral at Both Ends
aliases: [두 끝의 이상적분, 열린구간 위의 이상적분, 실직선 위의 이상적분, improper integral over the real line, doubly improper integral]
kind: definition
field: real-analysis
msc: ["26A42"]
level: undergrad
summary: 열린구간이나 실수 전체 위의 국소 적분가능한 함수는 안쪽의 한 점에서 나눈 두 이상적분이 모두 수렴할 때 이상적분이 수렴한다고 하고 두 값의 합을 값으로 삼는다. 나누는 점에 무관하다는 것, 한 끝씩 차례로 보내는 두 겹의 극한과 같다는 것, 두 끝을 함께 보내도 값에 가깝다는 것, 한 끝만 이상인 적분도 이 정의로 같은 값을 갖는다는 것을 증명한다.
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, bounded-function, interval, unbounded-interval-notation, real-valued-function, continuous-function, continuity-of-sum-and-product, derivative, derivative-rules, riemann-integral, oriented-integral, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, improper-integral]
sources:
  - ref: trench-real-analysis
    loc: "3.4 Improper Integrals, Definition 3.4.3 과 그 뒤 문단, trench_real_analysis.tex:11113–11139; Example 3.4.7, tex:11265–11282; 연습문제 3.4.2, 3.4.3, tex:11977–11984; 연습문제 3.4.5 (c), tex:12009–12022"
    checked: original
    note: "출처의 Definition 3.4.3(tex:11113–11122)은 (a, b) 에서 국소 적분가능한 f 에 대하여 a < α < b 인 α 에서 ∫_a^α f 와 ∫_α^b f 가 모두 있을 때 ∫_a^b f 를 그 합으로 정하고(a, b 는 확장된 실수일 수 있다), 그 뒤 문단(tex:11124–11127)은 있음과 값이 α 에 무관하다는 것을 연습문제 3.4.2 로 둔다. 이 항목의 정의는 출처의 것과 같고, (1)이 그 연습문제이다. 출처 연습문제 3.4.3(tex:11982–11984)은 Definition 3.4.1 이나 3.4.2 의 뜻으로 있는 ∫_a^b f 가 Definition 3.4.3 의 뜻으로도 있다는 것을 증명하라고 하고, (4)가 그것에 값이 같다는 것을 더한 것이다. 출처는 Definition 3.4.3 뒤의 둘째 문단(tex:11134–11139)에서 이상적분에 관한 정리를 Definition 3.4.1 꼴로만 진술하고 나머지 꼴은 독자에게 맡긴다고 적는다. 반례 '일차함수 2x 의 대칭인 적분과 발산'은 출처 Example 3.4.7(tex:11265–11282)이 lim_{R→∞} ∫_{−R}^R x dx = 0 이지만 ∫_{−∞}^∞ x dx 가 발산한다고 적는 것과 상수배만 다른 함수(x)의 같은 결론이고, 출처는 이 대칭 극한을 주요값(principal value)이라 부른다. 출처 연습문제 3.4.5 (c)(tex:12009–12022)의 ∫_{−∞}^∞ x/(x² + 1) dx 도 홀함수의 같은 발상이다."
  - ref: lebl-basic-analysis
    loc: 5.5절 Definition 5.5.8 과 그 뒤 문단, Example 5.5.9 (p.218); Proposition 5.5.10 과 그 증명, Example 5.5.11 (p.219); 5.5.2 소절 연습문제 5.5.13 (p.225)
    checked: original
    note: "출처의 Definition 5.5.8(p.218)은 f : (a, b) → ℝ 가 a < c < d < b 인 모든 [c, d] 에서 적분가능할 때 ∫_a^b f := lim_{c→a+} lim_{d→b−} ∫_c^d f 로, f : ℝ → ℝ 에 대하여 ∫_{−∞}^∞ f := lim_{c→−∞} lim_{d→∞} ∫_c^d f 로 정하고, 한 끝이 무한이고 다른 끝이 유한인 경우는 독자에게 맡긴다. 그 뒤 문단은 두 극한의 순서를 바꿀 수 있음을 증명해야 한다고 적는다. 이 항목은 두 겹의 극한을 정의로 쓰지 않고 출처 Trench 의 '한 점에서 나누기'로 정의한 뒤, (2)에서 두 겹의 극한의 두 순서가 모두 이 정의와 같다는 것을 a, b 가 실수이든 아니든 한꺼번에 증명한다. 출처의 Proposition 5.5.10(p.219)은 f : ℝ → ℝ 에 대하여 두 순서의 겹극한이 함께 수렴하고 같으며, 수렴하면 lim_{a→∞} ∫_{−a}^a f 가 그 값이라고 진술한다. 앞부분은 (2)를 ℝ 위에서 본 것이고, 뒷부분은 (3)에서 c = −d 로 둔 것이다. 출처의 증명은 0 에서 나누어 겹극한을 두 극한의 합으로 바꾸고 나머지 방향을 '비슷한 계산'으로 둔다. 이 항목은 두 방향을 모두 쓴다. 반례 '일차함수 2x 의 대칭인 적분과 발산'은 출처 Example 5.5.11(p.219)의 f(x) = |x|/x(f(0) = 0)과 같은 발상이고(대칭인 적분이 0 이지만 이상적분은 발산), 출처 연습문제 5.5.13 d)(p.225)는 [−1, 1] 위의 홀함수의 주요값이 0 이라는 것을 묻는다. 예시 '실수 전체 위의 이상적분의 계산'은 출처 Example 5.5.9(p.218, ∫_{−∞}^∞ 1/(1 + x²) dx = π)와 같은 발상이다(두 끝이 모두 무한대인 짝함수의 이상적분을 원시함수로 구한다)."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). '끝에서 수렴한다'를 r 꼴로 정의해 실수 끝과 무한 끝을 한 문장으로 다뤘고, 치환에 열린구간 판을 더했다"
added: 2026-11-29
---

:::statement
구간, 열린구간 $(a, b)$와 반열린구간은 [[interval]]의 것이고, $(a, \infty)$, $(-\infty, b)$, $[c, \infty)$, $(-\infty, c]$는 [[unbounded-interval-notation|유계가 아닌 구간의 기호]]의 것이다. 국소 적분가능, 구간의 오른쪽·왼쪽 끝에서 수렴한다는 것, 한 끝이 이상인 이상적분과 그 기호, 더 큰 정의역의 약속은 [[improper-integral|이상적분]]의 것이고, 방향 있는 적분은 [[oriented-integral]]의 것이다. 절댓값과 $\max\{p, q\}$, $\min\{p, q\}$는 [[absolute-value]]의 것이다.

**네 경우를 한 번에 쓰는 약속.** 이 항목에서 $a$는 실수이거나 기호 $-\infty$이고, $b$는 실수이거나 기호 $\infty$이며, 둘 다 실수이면 $a < b$이다. $(a, b)$는 둘 다 실수이면 열린구간, $a$가 실수이고 $b$가 $\infty$이면 $(a, \infty)$, $a$가 $-\infty$이고 $b$가 실수이면 $(-\infty, b)$, $a$가 $-\infty$이고 $b$가 $\infty$이면 $\mathbb{R}$을 뜻한다. $J = (a, b)$의 원소 $c$에 대하여 $[c, b)$와 $(a, c]$도 같은 꼴로, $b$가 $\infty$이면 $[c, \infty)$를, $a$가 $-\infty$이면 $(-\infty, c]$를 뜻하고, 적분 기호 $\int_c^b$, $\int_a^c$, $\int_a^b$의 $b$, $a$ 자리에도 $\infty$, $-\infty$가 그대로 들어간다. $-\infty$와 $\infty$는 여전히 실수가 아니라 기호의 일부이다.

**양 끝이 이상인 적분.** $J = (a, b)$이고 $f : J \to \mathbb{R}$가 $J$에서 국소 적분가능하다고 하자. $J$의 원소 $c$마다 $[c, b) \subseteq J$이고 $(a, c] \subseteq J$이며, $b$가 실수이면 $b \notin J$, $a$가 실수이면 $a \notin J$이다. [[improper-integral|이상적분]]의 (1)의 (ii)와 더 큰 정의역의 약속에 의해, $\int_c^b f$는 $f|_{[c, b)}$의 이상적분이고 $\int_a^c f$는 $f|_{(a, c]}$의 이상적분이다. $f$의 ($J$ 위의) **이상적분이 수렴한다**는 것은 정확히, $J$의 원소 $c$가 있어 $\int_a^c f$와 $\int_c^b f$가 모두 수렴할 때이다. 그때 아래 (1)에 의해 합 $\int_a^c f + \int_c^b f$는 그런 $c$를 어떻게 잡든 같으므로, 그 합을 $f$의 이상적분의 값이라 하고
$$
\int_a^b f = \int_a^c f + \int_c^b f
$$
로 쓴다. 곧 $J = (a, b)$, $(a, \infty)$, $(-\infty, b)$, $\mathbb{R}$이면 각각 $\int_a^b f$, $\int_a^\infty f$, $\int_{-\infty}^b f$, $\int_{-\infty}^\infty f$이다. 적분 변수를 써서 $\int_a^b f(x)\,dx$로도 쓴다. 수렴하지 않으면 **발산한다**고 한다.

**기호의 약속.** $f$의 정의역 $J$에 $a$와 $b$가 모두 들지 않으므로(실수인 것에 대하여), [[riemann-integral]]의 (4), [[oriented-integral]], [[improper-integral|이상적분]]의 한 끝이 이상인 적분은 이 $f$에 기호 $\int_a^b f$의 뜻을 주지 않고, 위의 기호는 그것들과 부딪치지 않는다. $D \subseteq \mathbb{R}$이고 $h : D \to \mathbb{R}$이며 $J \subseteq D$이고 $a$, $b$ 가운데 실수인 것이 $D$에 들지 않으며 $h|_J$가 $J$에서 국소 적분가능하면, $\int_a^b h$는 $h|_J$의 이 항목의 이상적분을 뜻한다. $a$, $b$ 가운데 실수인 것이 $D$에 들면 이 약속은 쓰이지 않는다. 그 가운데 하나만 $D$에 들면 [[improper-integral|이상적분]]의 한 끝이 이상인 적분의 약속이 쓰이고, 아래 (4)에 의해 두 뜻의 값은 같다.

다음이 성립한다. (1)–(3)에서 $J = (a, b)$이고 $f : J \to \mathbb{R}$는 $J$에서 국소 적분가능하다.

1. (나누는 점에 무관) $J$의 원소 $c$에서 $\int_a^c f$와 $\int_c^b f$가 모두 수렴하면, $J$의 모든 원소 $c'$에서 $\int_a^{c'} f$와 $\int_{c'}^b f$가 모두 수렴하고
   $$
   \int_a^{c'} f + \int_{c'}^b f = \int_a^c f + \int_c^b f
   $$
   이다.
2. (두 겹의 극한) 실수 $I$에 대하여 다음 세 조건은 서로 같다.
   - (i) $f$의 이상적분이 수렴하고 $\int_a^b f = I$이다.
   - (ii) $J$의 모든 원소 $c$에서 $\int_c^b f$가 수렴하고, $H(c) = \int_c^b f$로 정한 함수 $H : J \to \mathbb{R}$가 $J$의 왼쪽 끝에서 $I$로 수렴한다.
   - (iii) $J$의 모든 원소 $d$에서 $\int_a^d f$가 수렴하고, $K(d) = \int_a^d f$로 정한 함수 $K : J \to \mathbb{R}$가 $J$의 오른쪽 끝에서 $I$로 수렴한다.
3. (두 끝을 함께 보내기) $f$의 이상적분이 수렴하고 $\int_a^b f = I$이면, 모든 양의 실수 $\varepsilon$에 대하여 $r < s$인 $J$의 원소 $r$, $s$가 있어, $c \le r$이고 $s \le d$인 $J$의 모든 원소 $c$, $d$에서
   $$
   \left|\int_c^d f - I\right| < \varepsilon
   $$
   이다. 여기서 $\int_c^d f$는 방향 있는 적분이다.
4. (한 끝만 이상인 적분) $a$가 실수이고 $f : [a, b) \to \mathbb{R}$가 $[a, b)$에서 국소 적분가능하며 [[improper-integral|이상적분]]의 뜻의 $\int_a^b f$가 수렴하면, $f|_{(a, b)}$는 $(a, b)$에서 국소 적분가능하고 그 이상적분은 이 항목의 뜻으로 수렴하며 값은 같다. $b$가 실수이고 $f : (a, b] \to \mathbb{R}$가 $(a, b]$에서 국소 적분가능하며 $\int_a^b f$가 수렴하는 경우도 같다.
:::

:::english
Intervals, the open interval $(a, b)$ and half-open intervals are as in [[interval]], and $(a, \infty)$, $(-\infty, b)$, $[c, \infty)$, $(-\infty, c]$ are as in [[unbounded-interval-notation]]. Local integrability, convergence at the right or left end of an interval, improper integrals with one improper end and their notation, and the convention on larger domains are as in [[improper-integral]]; oriented integrals are as in [[oriented-integral]]. The absolute value and $\max\{p, q\}$, $\min\{p, q\}$ are as in [[absolute-value]].

**A convention for writing four cases at once.** In this entry $a$ is a real number or the symbol $-\infty$, $b$ is a real number or the symbol $\infty$, and if both are real then $a < b$. The notation $(a, b)$ means the open interval if both are real, $(a, \infty)$ if $a$ is real and $b$ is $\infty$, $(-\infty, b)$ if $a$ is $-\infty$ and $b$ is real, and $\mathbb{R}$ if $a$ is $-\infty$ and $b$ is $\infty$. For an element $c$ of $J = (a, b)$, $[c, b)$ and $(a, c]$ are read the same way: $[c, \infty)$ if $b$ is $\infty$, and $(-\infty, c]$ if $a$ is $-\infty$; and $\infty$, $-\infty$ go into the places of $b$, $a$ in the integral symbols $\int_c^b$, $\int_a^c$, $\int_a^b$. As before, $-\infty$ and $\infty$ are not real numbers but parts of the symbols.

**Improper integrals at both ends.** Let $J = (a, b)$ and let $f : J \to \mathbb{R}$ be locally integrable on $J$. For each element $c$ of $J$ we have $[c, b) \subseteq J$ and $(a, c] \subseteq J$, and $b \notin J$ if $b$ is real, $a \notin J$ if $a$ is real. By (ii) of (1) of [[improper-integral]] and the convention on larger domains, $\int_c^b f$ is the improper integral of $f|_{[c, b)}$ and $\int_a^c f$ is the improper integral of $f|_{(a, c]}$. The **improper integral** of $f$ (over $J$) **converges** exactly when there is an element $c$ of $J$ such that both $\int_a^c f$ and $\int_c^b f$ converge. Then, by (1) below, the sum $\int_a^c f + \int_c^b f$ is the same however such a $c$ is taken, so the sum is called the value of the improper integral of $f$ and written
$$
\int_a^b f = \int_a^c f + \int_c^b f.
$$
That is, if $J = (a, b)$, $(a, \infty)$, $(-\infty, b)$, $\mathbb{R}$, it is $\int_a^b f$, $\int_a^\infty f$, $\int_{-\infty}^b f$, $\int_{-\infty}^\infty f$ respectively. With a variable of integration we also write $\int_a^b f(x)\,dx$. If it does not converge, we say it **diverges**.

**Conventions on the symbols.** Since neither $a$ nor $b$ (whichever is real) lies in the domain $J$ of $f$, neither (4) of [[riemann-integral]], nor [[oriented-integral]], nor the improper integrals with one improper end in [[improper-integral]] give the symbol $\int_a^b f$ a meaning for this $f$, and the symbol above does not clash with them. If $D \subseteq \mathbb{R}$, $h : D \to \mathbb{R}$, $J \subseteq D$, those of $a$, $b$ that are real do not lie in $D$, and $h|_J$ is locally integrable on $J$, then $\int_a^b h$ means the improper integral of this entry of $h|_J$. If one of $a$, $b$ that is real lies in $D$, this convention is not used. If exactly one of them lies in $D$, the convention of [[improper-integral]] for integrals with one improper end applies, and by (4) below the two meanings give the same value.

The following hold. In (1)–(3), $J = (a, b)$ and $f : J \to \mathbb{R}$ is locally integrable on $J$.

1. (Independence of the dividing point) If $\int_a^c f$ and $\int_c^b f$ both converge for an element $c$ of $J$, then for every element $c'$ of $J$ both $\int_a^{c'} f$ and $\int_{c'}^b f$ converge and
   $$
   \int_a^{c'} f + \int_{c'}^b f = \int_a^c f + \int_c^b f.
   $$
2. (Iterated limits) For a real number $I$ the following three conditions are equivalent.
   - (i) The improper integral of $f$ converges and $\int_a^b f = I$.
   - (ii) For every element $c$ of $J$, $\int_c^b f$ converges, and the function $H : J \to \mathbb{R}$ given by $H(c) = \int_c^b f$ converges to $I$ at the left end of $J$.
   - (iii) For every element $d$ of $J$, $\int_a^d f$ converges, and the function $K : J \to \mathbb{R}$ given by $K(d) = \int_a^d f$ converges to $I$ at the right end of $J$.
3. (Letting both ends go together) If the improper integral of $f$ converges and $\int_a^b f = I$, then for every positive real $\varepsilon$ there are elements $r$, $s$ of $J$ with $r < s$ such that
   $$
   \left|\int_c^d f - I\right| < \varepsilon
   $$
   for all elements $c$, $d$ of $J$ with $c \le r$ and $s \le d$. Here $\int_c^d f$ is an oriented integral.
4. (Integrals with only one improper end) If $a$ is real, $f : [a, b) \to \mathbb{R}$ is locally integrable on $[a, b)$, and $\int_a^b f$ in the sense of [[improper-integral]] converges, then $f|_{(a, b)}$ is locally integrable on $(a, b)$, its improper integral converges in the sense of this entry, and the values are equal. The same holds if $b$ is real, $f : (a, b] \to \mathbb{R}$ is locally integrable on $(a, b]$, and $\int_a^b f$ converges.
:::

## 직관

구간의 두 끝이 모두 문제이면 두 끝을 따로 다룹니다. 안쪽의 한 점 $c$에서 구간을 둘로 자르면 왼쪽 조각은 왼쪽 끝만, 오른쪽 조각은 오른쪽 끝만 문제인 [[improper-integral|이상적분]]이 되고, 둘이 모두 수렴할 때 그 합을 전체의 값으로 삼습니다. 긴 다리를 가운데 교각에서 둘로 나누어 양쪽 길이를 따로 재는 것과 같습니다. 어느 교각에서 나누든 전체 길이가 같다는 것이 (1)입니다. 비유가 맞지 않는 곳은, 다리의 길이는 언제나 있지만 이상적분은 한쪽 조각만 발산해도 전체가 발산한다는 것입니다.

두 끝을 "따로" 보낸다는 것이 중요합니다. 두 끝을 같은 빠르기로 함께 보내면, 한쪽의 큰 값과 다른 쪽의 큰 값이 서로 지워져 수렴하는 것처럼 보일 수 있습니다(아래 반례). 거꾸로 정의대로 수렴하면, 두 끝을 어떤 빠르기로 함께 보내도 값에 가까워진다는 것이 (3)입니다.

## 성질의 증명

:::proof
"이상적분 (5)"처럼 쓴 것은 [[improper-integral|이상적분]]의 번호이고, "방향 (5)"는 [[oriented-integral]]의 번호, "기본정리 (1)"은 [[fundamental-theorem-of-calculus-second-form|기본정리 (둘째 꼴)]]의 번호, "순서 성질 (1)"은 [[order-properties-of-reals]]의 번호, "절댓값 (10)"은 [[absolute-value]]의 번호이다. $f$가 $J$에서 국소 적분가능하므로 이상적분 (1)의 (i)에 의해 $f$는 $J$의 어느 두 점 사이에서도 적분가능하고, 기본정리 (1)에 의해 $J$의 원소 $p$, $q$, $t$에서 $\int_p^t f = \int_p^q f + \int_q^t f$이다. 이것을 (ㄱ)이라 부른다. 또 $p$, $q$가 $J$의 원소이고 $J_0$이 $p$와 $q$를 품는 $J$의 부분집합인 구간이면, $p$와 $q$ 사이의 점은 방향 (1)에 의해 $J_0$에 들고 거기서 $f|_{J_0}$과 $f$는 값이 같으므로, 방향 (5)에 의해 $\int_p^q f|_{J_0} = \int_p^q f$이다. 이것을 (ㄴ)이라 부른다.

**정의에 쓰인 사실.** $c \in J$이면 $[c, b)$의 원소 $x$는 $c \le x$이고(그리고 $b$가 실수이면 $x < b$), $J$의 원소는 $a$가 실수이면 $a$보다 크므로 $a < c \le x$에서 $x \in J$이다. 곧 $[c, b) \subseteq J$이다. $(a, c] \subseteq J$도 부등식의 방향을 바꾸어 같다. $J$의 원소는 $b$보다 작고 $a$보다 크므로 실수인 $b$, $a$는 $J$에 들지 않는다. $[c, b)$와 $(a, c]$는 [[interval]]의 (1) 또는 [[unbounded-interval-notation]]의 (1)에 의해 구간이다($c < b$인 것은 $c \in J$에서 온다).

**1의 증명.** $c' \in J$라 하자. $c \le c'$이면 $c' \in [c, b)$이다. 이상적분 (5)를 $f|_{[c, b)}$와 점 $c'$에 쓰면, $\{x \in [c, b) : c' \le x\} = [c', b)$이고 그 위로의 제한은 $f|_{[c', b)}$이므로, $\int_{c'}^b f$가 수렴하고 (ㄴ)에 의해 $\int_c^b f = \int_c^{c'} f + \int_{c'}^b f$이다. 또 $c \in (a, c']$이므로 이상적분 (5)의 왼쪽 판을 $f|_{(a, c']}$와 점 $c$에 쓰면, $\int_a^{c'} f$가 수렴하는 것은 정확히 $\int_a^c f$가 수렴할 때이고, 그러므로 $\int_a^{c'} f$가 수렴하며 $\int_a^{c'} f = \int_a^c f + \int_c^{c'} f$이다. 두 식을 더하면
$$
\begin{aligned}
&\int_a^{c'} f + \int_{c'}^b f \\
&\quad = \Bigl(\int_a^c f + \int_c^{c'} f\Bigr) \\
&\qquad + \Bigl(\int_c^b f - \int_c^{c'} f\Bigr) \\
&\quad = \int_a^c f + \int_c^b f
\end{aligned}
$$
이다. $c' < c$이면 $c' \in (a, c]$이고 $c \in [c', b)$이다. 이상적분 (5)의 왼쪽 판을 $f|_{(a, c]}$와 점 $c'$에 쓰면 $\int_a^{c'} f$가 수렴하고 $\int_a^c f = \int_a^{c'} f + \int_{c'}^c f$이며, 이상적분 (5)를 $f|_{[c', b)}$와 점 $c$에 쓰면, $\int_c^b f$가 수렴하므로 $\int_{c'}^b f$가 수렴하고 $\int_{c'}^b f = \int_{c'}^c f + \int_c^b f$이다. 더하면 $\int_a^{c'} f + \int_{c'}^b f = \int_a^c f - \int_{c'}^c f + \int_{c'}^c f + \int_c^b f = \int_a^c f + \int_c^b f$이다.

**2의 증명.** (i)에서 (ii). $J$의 원소 $c_0$을 하나 잡는다. (1)에 의해 $J$의 모든 원소 $c$에서 $\int_a^c f$와 $\int_c^b f$가 수렴하고 $I = \int_a^c f + \int_c^b f$이므로 $H(c) = I - \int_a^c f$이다. $A = \int_a^{c_0} f$로 두고 $J'' = (a, c_0]$이라 하자. $c \in J''$이면 이상적분 (5)의 왼쪽 판을 $f|_{J''}$과 점 $c$에 써서 $A = \int_a^c f + \int_c^{c_0} f$이다. 이상적분의 정의에 의해 $G(c) = \int_c^{c_0} f|_{J''}$로 정한 $G : J'' \to \mathbb{R}$는 $J''$의 왼쪽 끝에서 $A$로 수렴하고, (ㄴ)에 의해 $G(c) = \int_c^{c_0} f$이다. 따라서 $c \in J''$에서
$$
\begin{aligned}
|H(c) - I| &= \Bigl|\int_a^c f\Bigr| \\
&= |A - G(c)| \\
&= |G(c) - A|
\end{aligned}
$$
이고([[absolute-value|절댓값]]의 (3)), 양수 $\varepsilon$에 대한 $G$의 $r \in J''$로 $x \le r$인 $x \in J''$에서 $\bigl|H|_{J''}(x) - I\bigr| < \varepsilon$이다. 곧 $H|_{J''}$은 $J''$의 왼쪽 끝에서 $I$로 수렴하고, 이상적분 (3)의 (iii)에 의해 $H$는 $J$의 왼쪽 끝에서 $I$로 수렴한다.

(ii)에서 (i). $J$의 원소 $c_0$을 하나 잡고 $J'' = (a, c_0]$, $B = \int_{c_0}^b f$라 하자. $c \in J''$이면 $c_0 \in [c, b)$이므로 이상적분 (5)를 $f|_{[c, b)}$와 점 $c_0$에 써서 $H(c) = \int_c^{c_0} f + B$이다. 가정과 이상적분 (3)의 (iii)에 의해 $H|_{J''}$은 $J''$의 왼쪽 끝에서 $I$로 수렴하고, $G(c) = \int_c^{c_0} f|_{J''} = \int_c^{c_0} f = H(c) - B$이므로 $|G(c) - (I - B)| = |H(c) - I|$이다. 따라서 $G$는 $J''$의 왼쪽 끝에서 $I - B$로 수렴하고, 곧 $\int_a^{c_0} f$가 수렴하며 값은 $I - B$이다. $\int_{c_0}^b f$도 수렴하므로 정의에 의해 $f$의 이상적분이 수렴하고 $\int_a^b f = (I - B) + B = I$이다.

(i)에서 (iii). $c_0 \in J$, $J' = [c_0, b)$, $B = \int_{c_0}^b f$로 두자. (1)에 의해 모든 $d \in J$에서 $\int_a^d f$와 $\int_d^b f$가 수렴하고 $K(d) = I - \int_d^b f$이다. $d \in J'$이면 이상적분 (5)를 $f|_{J'}$과 점 $d$에 써서 $B = \int_{c_0}^d f + \int_d^b f$이다. 이상적분의 정의에 의해 $F(d) = \int_{c_0}^d f|_{J'}$, 곧 (ㄴ)에 의해 $F(d) = \int_{c_0}^d f$는 $J'$의 오른쪽 끝에서 $B$로 수렴한다. $d \in J'$에서 $|K(d) - I| = |\int_d^b f| = |B - F(d)|$이므로 $K|_{J'}$은 $J'$의 오른쪽 끝에서 $I$로 수렴하고, 이상적분 (3)의 (ii)에 의해 $K$는 $J$의 오른쪽 끝에서 $I$로 수렴한다.

(iii)에서 (i). $c_0 \in J$, $J' = [c_0, b)$, $A = \int_a^{c_0} f$로 두자. $d \in J'$이면 $c_0 \in (a, d]$이므로 이상적분 (5)의 왼쪽 판을 $f|_{(a, d]}$와 점 $c_0$에 써서 $K(d) = A + \int_{c_0}^d f$이다. 가정과 이상적분 (3)의 (ii)에 의해 $K|_{J'}$은 $J'$의 오른쪽 끝에서 $I$로 수렴하고, $F(d) = \int_{c_0}^d f = K(d) - A$이므로 $|F(d) - (I - A)| = |K(d) - I|$이다. 따라서 $\int_{c_0}^b f$가 수렴하고 값은 $I - A$이다. $\int_a^{c_0} f$도 수렴하므로 $f$의 이상적분이 수렴하고 $\int_a^b f = A + (I - A) = I$이다.

**3의 증명.** $c_0 \in J$를 잡고 $A = \int_a^{c_0} f$, $B = \int_{c_0}^b f$라 하면 정의에 의해 $I = A + B$이다. 양수 $\varepsilon$을 잡는다. 위의 $G(c) = \int_c^{c_0} f$($c \in (a, c_0]$)는 $(a, c_0]$의 왼쪽 끝에서 $A$로 수렴하므로 $r \in (a, c_0]$가 있어 $c \le r$인 $c \in (a, c_0]$에서 $|G(c) - A| < \varepsilon/2$이다. $F(d) = \int_{c_0}^d f$($d \in [c_0, b)$)는 $[c_0, b)$의 오른쪽 끝에서 $B$로 수렴하므로 $s_1 \in [c_0, b)$가 있어 $s_1 \le d$인 $d \in [c_0, b)$에서 $|F(d) - B| < \varepsilon/2$이다. $[c_0, b)$는 최댓값을 갖지 않으므로(이상적분 (2)의 (i), (ii)) $c_0$은 그 최댓값이 아니고, 최댓값의 정의와 순서 성질 (1)의 (iii)에 의해 $c_0 < y$인 $y \in [c_0, b)$가 있다. 절댓값 (10)에 의해 $s = \max\{s_1, y\}$는 $[c_0, b)$의 원소이고 $s_1 \le s$, $c_0 < y \le s$이다. 이상적분 (3)의 (i)에 의해 $s$도 $s_1$의 자리에 쓸 수 있다. $r \le c_0 < s$이므로 순서 성질 (1)의 (v)에 의해 $r < s$이다.

$c, d \in J$이고 $c \le r$, $s \le d$라 하자. $c \le r \le c_0$이므로 $c \in (a, c_0]$이고, $c_0 < s \le d$이므로 $d \in [c_0, b)$이다. (ㄱ)에 의해 $\int_c^d f = \int_c^{c_0} f + \int_{c_0}^d f = G(c) + F(d)$이므로, [[triangle-inequality|삼각부등식]]의 (1)에 의해
$$
\begin{aligned}
&\Bigl|\int_c^d f - I\Bigr| \\
&= \bigl|(G(c) - A) + (F(d) - B)\bigr| \\
&\le |G(c) - A| + |F(d) - B| \\
&< \varepsilon
\end{aligned}
$$
이다(순서 성질 (2)의 (iv)).

**4의 증명.** 첫 문장. $J = (a, b)$라 하자. $(a, b)$는 구간이고 $[a, b)$의 부분집합이므로 이상적분 (1)의 (ii)에 의해 $f|_J$는 $J$에서 국소 적분가능하다. $J$의 원소 $c$를 하나 잡는다(예컨대 $b$가 실수이면 $\frac{a + b}{2}$, $b$가 $\infty$이면 $a + 1$). $a < c$이고 $a, c \in [a, b)$이므로 $f$는 $[a, c]$에서 적분가능하다. [[riemann-integral]]의 (6)과 [[bounded-function|유계인 함수]]의 (2)에 의해 양수 $B$가 있어 $[a, c]$의 모든 $t$에서 $|f(t)| \le B$이다.

왼쪽 조각. $\int_a^c f|_J$는 $f|_{(a, c]}$의 이상적분이고, (ㄴ)에 의해 $x \in (a, c]$에서 $G(x) = \int_x^c f$이다. $f$는 이상적분 (1)의 (i)에 의해 $[a, b)$의 어느 두 점 사이에서도 적분가능하므로 기본정리 (1)을 $[a, b)$ 위의 $f$에 써서 $\int_a^c f = \int_a^x f + \int_x^c f$이고, $a$와 $x$ 사이의 모든 $t$는 $[a, c]$의 원소이므로 [[oriented-integral]]의 (3)을 $k = 0$으로 써서
$$
\begin{aligned}
\Bigl|\int_a^c f - G(x)\Bigr| &= \Bigl|\int_a^x f\Bigr| \\
&\le B\,(x - a)
\end{aligned}
$$
이다. 양수 $\varepsilon$에 대하여 $r = \min\{c, a + \varepsilon(B + 1)^{-1}\}$로 두자. 절댓값 (10)에 의해 $r$는 $c$이거나 $a + \varepsilon(B + 1)^{-1}$이고, $\varepsilon(B + 1)^{-1}$은 양수이므로 어느 쪽이든 $a < r \le c$, 곧 $r \in (a, c]$이다. $x \in (a, c]$이고 $x \le r$이면 $0 < x - a \le \varepsilon(B + 1)^{-1}$이고, $0 < B < B + 1$이고 $\varepsilon(B + 1)^{-1}$이 양수이므로 순서 성질 (4)의 (iii), (i)에 의해
$$
B(x - a) \le B\,\varepsilon(B + 1)^{-1} < \varepsilon
$$
이다. 따라서 $G$는 $(a, c]$의 왼쪽 끝에서 $\int_a^c f$(방향 있는 적분)로 수렴하고, $\int_a^c f|_J$는 수렴하며 그 값은 $[a, c]$ 위의 적분 $\int_a^c f$이다.

오른쪽 조각. 이상적분 (5)를 $[a, b)$ 위의 $f$와 점 $c$에 쓰면, $\int_a^b f$가 수렴하므로 $\int_c^b f$가 수렴하고 $\int_a^b f = \int_a^c f + \int_c^b f$이다. 여기서 $\int_c^b f$는 $f|_{[c, b)}$의 이상적분이고 $f|_{[c, b)} = (f|_J)|_{[c, b)}$이므로([[real-valued-function]]의 (2), (6)), 이것은 $\int_c^b f|_J$이다. 두 조각이 모두 수렴하므로 $f|_J$의 이상적분은 이 항목의 뜻으로 수렴하고, 그 값은 $\int_a^c f + \int_c^b f = \int_a^b f$이다.

둘째 문장. $J = (a, b)$, $b$는 실수이고 $f : (a, b] \to \mathbb{R}$라 하자. 위와 같이 $f|_J$는 국소 적분가능하고, $c \in J$를 잡으면 $f$는 $[c, b]$에서 적분가능하며 $[c, b]$의 모든 $t$에서 $|f(t)| \le B$인 양수 $B$가 있다. 오른쪽 조각: $x \in [c, b)$에서 $F(x) = \int_c^x f$이고 $\int_c^b f = \int_c^x f + \int_x^b f$이므로 $|\int_c^b f - F(x)| = |\int_x^b f| \le B(b - x)$이다. 양수 $\varepsilon$에 대하여 $r = \max\{c, b - \varepsilon(B + 1)^{-1}\}$로 두면 $c \le r < b$이고, $r \le x < b$이면 $0 < b - x \le \varepsilon(B + 1)^{-1}$이어서 $B(b - x) < \varepsilon$이다. 따라서 $\int_c^b f|_J$가 수렴하고 값은 $[c, b]$ 위의 적분이다. 왼쪽 조각: 이상적분 (5)의 왼쪽 판을 $(a, b]$ 위의 $f$와 점 $c$에 쓰면 $\int_a^c f$가 수렴하고 $\int_a^b f = \int_a^c f + \int_c^b f$이다. 따라서 $f|_J$의 이상적분은 수렴하고 값은 $\int_a^b f$이다. $\blacksquare$
:::

## 예시와 반례

:::example[실수 전체 위의 이상적분의 계산]
$f(x) = 1/(1 + |x|)^2$으로 정한 $f : \mathbb{R} \to \mathbb{R}$를 봅니다. $g(x) = (1 + |x|)(1 + |x|)$는 항등함수, 그 절댓값, 상수함수의 합과 곱이므로 [[continuous-function]]의 (4)와 [[continuity-of-sum-and-product|연속함수의 연산]]의 (3)에 의해 연속함수이고, $1 \le 1 + |x|$이므로 $g(x) \ne 0$이어서 $f = 1/g$도 같은 (3)에 의해 연속함수입니다. [[improper-integral|이상적분]]의 (1)의 (iii)에 의해 $f$는 $\mathbb{R}$에서 국소 적분가능합니다. 나누는 점은 $c = 0$으로 잡습니다.

오른쪽: $0 \le x$이면 $|x| = x$이므로 $f(x) = 1/(1 + x)^2$입니다. $P(x) = -1/(1 + x)$로 정한 $P : [0, \infty) \to \mathbb{R}$는 [[derivative]]의 (1)과 [[derivative-rules|미분 법칙]]의 (5), (1)에 의해 $P'(x) = 1/(1 + x)^2$이므로, [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해 $0 \le d$이면 $\int_0^d f = P(d) - P(0) = 1 - (1 + d)^{-1}$입니다. 양수 $\varepsilon$에 대하여 $r = \varepsilon^{-1}$로 두면, $r \le d$일 때 $\varepsilon^{-1} \le d < 1 + d$이므로 $(1 + d)^{-1} < \varepsilon$이고, $\int_0^\infty f = 1$입니다.

왼쪽: $x \le 0$이면 $|x| = -x$이므로 $f(x) = 1/(1 - x)^2$입니다. $Q(x) = 1/(1 - x)$로 정한 $Q : (-\infty, 0] \to \mathbb{R}$는 같은 근거로 $Q'(x) = 1/(1 - x)^2$이므로, $c \le 0$이면 $\int_c^0 f = Q(0) - Q(c) = 1 - (1 - c)^{-1}$입니다. $r = -\varepsilon^{-1}$로 두면, $c \le r$일 때 $\varepsilon^{-1} \le -c < 1 - c$이므로 $(1 - c)^{-1} < \varepsilon$이고, $\int_{-\infty}^0 f = 1$입니다. 따라서
$$
\int_{-\infty}^\infty \frac{dx}{(1 + |x|)^2} = 1 + 1 = 2
$$
입니다. 두 부등식에서 역수를 취하는 단계는 [[order-properties-of-reals]]의 (6)의 (ii)입니다.
:::

:::counterexample[일차함수 2x 의 대칭인 적분과 발산]
$f(x) = 2x$로 정한 $f : \mathbb{R} \to \mathbb{R}$는 연속함수이므로 국소 적분가능합니다. $u(x) = x x$로 정한 함수는 [[derivative-rules|미분 법칙]]의 (4)와 [[derivative]]의 (1)에 의해 $u'(x) = x + x = 2x$이므로, [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해 모든 실수 $\alpha$, $\beta$에서 $\int_\alpha^\beta f = \beta\beta - \alpha\alpha$입니다. 특히 모든 양수 $R$에서 $\int_{-R}^R f = RR - (-R)(-R) = 0$이어서, 두 끝을 같은 빠르기로 함께 보내면 $0$에 머뭅니다.

그러나 $f$의 이상적분은 발산합니다. 수렴한다면 (1)에 의해 $\int_0^\infty f$가 수렴해야 합니다. $F(d) = \int_0^d f = dd$가 $[0, \infty)$의 오른쪽 끝에서 실수 $L$로 수렴한다고 하면, $\varepsilon = 1$에 대한 $r \in [0, \infty)$가 있어 $r \le d$이면 $|dd - L| < 1$입니다. $d = \max\{r, |L| + 1\}$로 두면 $r \le d$이고 $1 \le d$이므로 $d \le dd$이며([[order-properties-of-reals]]의 (4)의 (iii)), $dd - L \ge d - |L| \ge 1$이어서 모순입니다. 대칭인 적분이 수렴해도 이 항목의 뜻의 이상적분은 발산할 수 있습니다.
:::

## 확인 질문

:::check[0 보다 크고 1 보다 작은 실수에서 값이 3 인 상수함수의 이상적분은 무엇인가?]
$3$입니다. 값이 $3$인 상수함수를 $[0, 1)$ 위의 함수 $f$로 보면 연속함수이므로 [[improper-integral|이상적분]]의 (1)의 (iii)에 의해 국소 적분가능하고, [[oriented-integral]]의 (4)에 의해 $0 \le x < 1$에서 $\int_0^x f = 3x$입니다. 양수 $\varepsilon$에 대하여 $r = \max\{0, 1 - \varepsilon/6\}$로 두면 $r \in [0, 1)$이고, $r \le x < 1$일 때 $1 - \varepsilon/6 \le r \le x$이므로 $|3x - 3| = 3(1 - x) \le \varepsilon/2 < \varepsilon$입니다([[absolute-value]]의 (10)). 따라서 $\int_0^1 f = 3$이고, (4)에 의해 $(0, 1)$ 위의 상수함수의 이상적분도 수렴하며 값은 $3$입니다.
:::

:::check[실수 전체 위의 이상적분이 수렴하면 0 부터 무한대까지의 이상적분도 수렴하는가?]
그렇습니다. $f : \mathbb{R} \to \mathbb{R}$의 이상적분이 수렴하면 정의에 의해 어떤 실수 $c$에서 $\int_{-\infty}^c f$와 $\int_c^\infty f$가 모두 수렴하고, (1)을 $c' = 0$으로 쓰면 $\int_0^\infty f$와 $\int_{-\infty}^0 f$가 모두 수렴합니다. 그리고 $\int_{-\infty}^\infty f = \int_{-\infty}^0 f + \int_0^\infty f$입니다.
:::

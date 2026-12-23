---
title: 번스타인 다항식
title_en: Bernstein Polynomials
aliases: [번스타인 근사, 베른시테인 다항식, 번스타인 다항식의 고른 수렴, 바이어슈트라스 근사 정리의 번스타인 증명, Bernstein polynomial, Bernstein approximation, Bernstein's proof of the Weierstrass theorem]
kind: theorem
field: numerical-analysis
msc: ["41A10", "41A25", "41A36"]
level: undergrad
summary: 구간 [0, 1] 위의 함수의 값 f(k/n) 을 이항계수의 무게로 섞은 번스타인 다항식을 정의하고, 연속함수에서 그것이 f 로 고르게 수렴함을 오차의 어림과 함께 증명한다. 립시츠 연속인 함수에서는 오차가 n 의 제곱근에 반비례하는 수 이하이고, 이것으로 최량 근사 오차를 어림한다.
requires: [best-uniform-approximation, polynomial-function, product-of-polynomial-functions, series-indexed-from-zero, finite-sums-in-a-ring, binomial-coefficient, binomial-theorem, linearity-and-order-of-finite-sums, space-of-bounded-functions-is-banach, weierstrass-approximation-theorem, continuous-on-closed-interval-is-uniformly-continuous, lipschitz-continuity, square-root-exists, archimedean-property, least-upper-bound-property, upper-bound-and-supremum, power-of-a-real-number, interval, absolute-value, triangle-inequality]
proof: full
sources:
  - ref: mathlib4-numerical-analysis
    loc: "bernstein.variance, Mathlib/Analysis/SpecialFunctions/Bernstein.lean:115; bernsteinApproximation_uniform, 같은 파일:183; sum, sum_smul, sum_mul_smul, variance, Mathlib/RingTheory/Polynomial/Bernstein.lean:273, 284, 320, 365"
    checked: original
    note: "(1)의 셋째 식과 (2)의 (iii)은 앞의 네 정리의 내용이고, (4)의 고른 수렴이 bernsteinApproximation_uniform 이다. 고른 수렴의 증명은 길이 같다: 점 k/n 이 x 에 가까운 항과 먼 항을 나누고, 먼 항은 (x − k/n)²/δ² 을 곱해 누른다. 이 항목은 두 경우를 부등식 하나로 합쳤고 n 에 관한 어림을 진술에 적었다. (1)의 둘째와 셋째 식은 출처가 (x + y)ⁿ 을 미분해 얻고, 이 항목은 이항계수의 흡수 등식으로 얻는다. 출처의 파일 첫머리는 1912 년 번스타인의 원래 증명이 확률적이었다고 적는다."
  - ref: dionne-numerical-analysis
    loc: "Parametric Curves: Bézier Curves, interpolation_B.tex:1198–1213"
    checked: original
    note: "정의가 같고, 연속함수에서 고르게 수렴한다는 것을 증명 없이 적으며 바이어슈트라스 근사 정리의 증명 하나가 이것에 바탕을 둔다고 적는다. 출처의 기호는 B_m(t; f) 이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
다항함수와 $\mathcal{P}_n$은 [[polynomial-function|다항함수]], 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이고, $0$부터의 유한 합은 [[series-indexed-from-zero|0부터 번호가 붙은 수열과 급수]]의 것이다. $\lVert \cdot \rVert_\infty$와 $E_n$은 [[best-uniform-approximation|고른 노름의 최량 근사]], 립시츠 상수는 [[lipschitz-continuity|립시츠 연속]]의 것이다. $x^0 = 1$이고 $0^0 = 1$이다. $n$은 자연수이다.

**번스타인 다항식.** $f : [0, 1] \to \mathbb{R}$가 함수일 때, 실수 $x$에서의 값이
$$
\begin{aligned}
&\operatorname{Bern}_n f(x) \\
&\quad = \sum_{k=0}^{n} f\bigl(\tfrac{k}{n}\bigr)\,C(n, k)\,x^k(1 - x)^{n-k}
\end{aligned}
$$
인 함수 $\operatorname{Bern}_n f : \mathbb{R} \to \mathbb{R}$를 $f$의 $n$번째 **번스타인 다항식**(Bernstein polynomial)이라 한다. $\operatorname{Bern}_n f \in \mathcal{P}_n$이다. 칸토어–베른슈타인 정리와는 관계없는 말이다.

다음이 성립한다. $f$, $g$는 $[0, 1]$ 위의 실함수이다.

1. (무게) $\beta_{n,k}(x) = C(n, k)\,x^k(1 - x)^{n-k}$로 두자. $0 \le x \le 1$이면 $\beta_{n,k}(x) \ge 0$이다. 모든 실수 $x$에서
   $$
   \begin{gathered}
   \sum_{k=0}^{n} \beta_{n,k}(x) = 1, \\
   \sum_{k=0}^{n} \frac{k}{n}\,\beta_{n,k}(x) = x, \\
   \sum_{k=0}^{n} \Bigl(\frac{k}{n} - x\Bigr)^2\beta_{n,k}(x) = \frac{x(1-x)}{n}
   \end{gathered}
   $$
   이다.
2. (성질)
   - (i) 실수 $c$에서 $\operatorname{Bern}_n(cf + g) = c\operatorname{Bern}_n f + \operatorname{Bern}_n g$이다.
   - (ii) $[0, 1]$에서 $f \le g$이면 $[0, 1]$에서 $\operatorname{Bern}_n f \le \operatorname{Bern}_n g$이다.
   - (iii) $\operatorname{Bern}_n f(0) = f(0)$이고 $\operatorname{Bern}_n f(1) = f(1)$이다. $f$가 $t^0$, $t$, $t^2$의 제한이면 $\operatorname{Bern}_n f$는 각각 $t^0$, $t$, $t^2 + \tfrac{1}{n}(t - t^2)$이다.
3. (립시츠 연속인 함수) $L$이 $f$의 립시츠 상수이면 $0 \le x \le 1$인 모든 $x$에서
   $$
   \begin{aligned}
   &|f(x) - \operatorname{Bern}_n f(x)| \\
   &\quad \le L\sqrt{\frac{x(1-x)}{n}} \le \frac{L}{2\sqrt{n}}
   \end{aligned}
   $$
   이다.
4. (연속함수) $f$가 연속이고 $\varepsilon$, $\delta$가 양수이며 $|s - s'| < \delta$인 $[0, 1]$의 모든 $s$, $s'$에서 $|f(s) - f(s')| \le \varepsilon$이면, $0 \le x \le 1$인 모든 $x$에서
   $$
   \begin{aligned}
   &|f(x) - \operatorname{Bern}_n f(x)| \\
   &\quad \le \varepsilon + \frac{\lVert f \rVert_\infty}{2n\delta^2}
   \end{aligned}
   $$
   이다. 따라서 모든 양수 $\varepsilon$에 대하여 자연수 $N$이 있어, $n \ge N$이면 $\lVert f - \operatorname{Bern}_n f \rVert_\infty < \varepsilon$이다. 이것은 [[weierstrass-approximation-theorem|바이어슈트라스 근사 정리]]의 (1)을 $[0, 1]$에서 쓰지 않고 얻은 것이다.
5. (위에서 누르는 경우) $[0, 1]$의 모든 $u$, $v$와 $0 \le s \le 1$인 모든 $s$에서 $f((1 - s)u + sv) \le (1 - s)f(u) + sf(v)$이면, $[0, 1]$에서 $f \le \operatorname{Bern}_n f$이다.
6. ($[a, b]$로 옮기기) $a < b$이고 $g : [a, b] \to \mathbb{R}$의 립시츠 상수가 $L$이라 하자. $s \in [0, 1]$에서의 값이 $g(a + s(b - a))$인 함수를 $h$라 하고 $x$에서의 값이 $\operatorname{Bern}_n h\bigl(\tfrac{x - a}{b - a}\bigr)$인 함수를 $q$라 하면, $q \in \mathcal{P}_n$이고
   $$
   E_n(g) \le \lVert g - q \rVert_\infty \le \frac{L(b - a)}{2\sqrt{n}}
   $$
   이다.
:::

:::english
Polynomial functions and $\mathcal{P}_n$ are those of the entry on polynomial functions, binomial coefficients $C(n, k)$ those of the entry on binomial coefficients, and finite sums from $0$ those of the entry on sequences and series indexed from zero. $\lVert \cdot \rVert_\infty$ and $E_n$ are those of the entry on best uniform approximation, and Lipschitz constants those of the entry on Lipschitz continuity. We have $x^0 = 1$ and $0^0 = 1$. $n$ is a natural number.

**Bernstein polynomials.** For a function $f : [0, 1] \to \mathbb{R}$, the function $\operatorname{Bern}_n f : \mathbb{R} \to \mathbb{R}$ whose value at a real number $x$ is
$$
\begin{aligned}
&\operatorname{Bern}_n f(x) \\
&\quad = \sum_{k=0}^{n} f\bigl(\tfrac{k}{n}\bigr)\,C(n, k)\,x^k(1 - x)^{n-k}
\end{aligned}
$$
is called the $n$th **Bernstein polynomial** of $f$. We have $\operatorname{Bern}_n f \in \mathcal{P}_n$. The notion is unrelated to the Cantor–Bernstein theorem.

The following hold. $f$, $g$ are real functions on $[0, 1]$.

1. (Weights) Put $\beta_{n,k}(x) = C(n, k)\,x^k(1 - x)^{n-k}$. If $0 \le x \le 1$, then $\beta_{n,k}(x) \ge 0$. For all real $x$,
   $$
   \begin{gathered}
   \sum_{k=0}^{n} \beta_{n,k}(x) = 1, \\
   \sum_{k=0}^{n} \frac{k}{n}\,\beta_{n,k}(x) = x, \\
   \sum_{k=0}^{n} \Bigl(\frac{k}{n} - x\Bigr)^2\beta_{n,k}(x) = \frac{x(1-x)}{n}.
   \end{gathered}
   $$
2. (Properties)
   - (i) For real $c$, $\operatorname{Bern}_n(cf + g) = c\operatorname{Bern}_n f + \operatorname{Bern}_n g$.
   - (ii) If $f \le g$ on $[0, 1]$, then $\operatorname{Bern}_n f \le \operatorname{Bern}_n g$ on $[0, 1]$.
   - (iii) $\operatorname{Bern}_n f(0) = f(0)$ and $\operatorname{Bern}_n f(1) = f(1)$. If $f$ is the restriction of $t^0$, $t$, $t^2$, then $\operatorname{Bern}_n f$ is $t^0$, $t$, $t^2 + \tfrac{1}{n}(t - t^2)$ respectively.
3. (Lipschitz functions) If $L$ is a Lipschitz constant of $f$, then for all $x$ with $0 \le x \le 1$
   $$
   \begin{aligned}
   &|f(x) - \operatorname{Bern}_n f(x)| \\
   &\quad \le L\sqrt{\frac{x(1-x)}{n}} \le \frac{L}{2\sqrt{n}}.
   \end{aligned}
   $$
4. (Continuous functions) Let $f$ be continuous and let $\varepsilon$, $\delta$ be positive numbers such that $|f(s) - f(s')| \le \varepsilon$ for all $s$, $s'$ in $[0, 1]$ with $|s - s'| < \delta$. Then for all $x$ with $0 \le x \le 1$
   $$
   \begin{aligned}
   &|f(x) - \operatorname{Bern}_n f(x)| \\
   &\quad \le \varepsilon + \frac{\lVert f \rVert_\infty}{2n\delta^2}.
   \end{aligned}
   $$
   Hence for every positive $\varepsilon$ there is a natural number $N$ such that $\lVert f - \operatorname{Bern}_n f \rVert_\infty < \varepsilon$ whenever $n \ge N$. This is (1) of the Weierstrass approximation theorem on $[0, 1]$, obtained without using that theorem.
5. (A case of approximation from above) If $f((1 - s)u + sv) \le (1 - s)f(u) + sf(v)$ for all $u$, $v$ in $[0, 1]$ and all $s$ with $0 \le s \le 1$, then $f \le \operatorname{Bern}_n f$ on $[0, 1]$.
6. (Moving to $[a, b]$) Let $a < b$ and let $L$ be a Lipschitz constant of $g : [a, b] \to \mathbb{R}$. Let $h$ be the function whose value at $s \in [0, 1]$ is $g(a + s(b - a))$ and $q$ the function whose value at $x$ is $\operatorname{Bern}_n h\bigl(\tfrac{x - a}{b - a}\bigr)$. Then $q \in \mathcal{P}_n$ and
   $$
   E_n(g) \le \lVert g - q \rVert_\infty \le \frac{L(b - a)}{2\sqrt{n}}.
   $$
:::

## 직관

앞면이 나올 확률이 $x$인 동전을 $n$번 던져 앞면이 $k$번 나오면 $f(k/n)$원을 받는다고 합시다. $\beta_{n,k}(x)$는 앞면이 $k$번 나올 확률이고, $\operatorname{Bern}_n f(x)$는 받는 돈의 평균입니다. $n$이 크면 앞면의 비율 $k/n$은 대개 $x$에 가까우므로 평균은 $f(x)$에 가까울 것입니다.

(1)의 세 식이 이 그림을 수로 바꿉니다. 무게의 합은 $1$이고, 비율의 평균은 $x$이며, 비율이 평균에서 벗어난 정도의 제곱은 평균해서 $x(1-x)/n$입니다. 마지막 수가 $n$과 함께 $0$으로 가는 것이 수렴의 까닭입니다. 증명에는 확률의 말을 쓰지 않고 이 세 식만 씁니다.

번스타인 다항식은 보간다항식이 아닙니다. 점 $k/n$에서 $f$의 값을 쓰지만 양 끝이 아닌 점에서는 그 값을 지나지 않을 수 있습니다. 값을 맞추는 대신 $f$의 부등식을 지키고, 어떤 연속함수에서도 고르게 수렴합니다. 그 대가로 빠르기가 느립니다. $f(x) = x^2$처럼 다항식인 함수에서도 오차가 $x(1-x)/n$만큼 남습니다.

## 증명

:::idea
이항정리로 무게의 합, 평균, 흩어진 정도를 구한다. 오차는 $\beta_{n,k}(x)$를 무게로 한 $f(x) - f(k/n)$의 평균이므로, $|f(x) - f(k/n)|$을 $(k/n - x)^2$의 배수로 누르고 (1)의 셋째 식을 쓴다.
:::

:::hint
$k\,C(n, k) = n\,C(n - 1, k - 1)$을 쓰면 $\sum k\,\beta_{n,k}(x)$는 어떤 이항정리가 되는가?
:::

:::hint
(4)에서 $k/n$이 $x$에서 $\delta$ 이상 떨어져 있으면 $|f(x) - f(k/n)| \le 2\lVert f \rVert_\infty$이고 $1 \le (k/n - x)^2/\delta^2$이다. 두 경우를 한 부등식으로 적어 보라.
:::

:::hint
(5)에서는 $x$에서 $f$와 만나고 $[0, 1]$에서 $f$ 이하인 일차함수를 찾고 (2)를 쓴다.
:::

:::proof
$0 \le k \le n$이면 $x$에서의 값이 $x^k(1 - x)^{n-k}$인 함수는 [[product-of-polynomial-functions|다항함수의 곱]]의 (4)와 (6)에 의해 $\mathcal{P}_n$에 든다. 따라서 그 일차결합 $\operatorname{Bern}_n f$도 $\mathcal{P}_n$에 든다.

**(1).** $0 \le x \le 1$이면 $C(n, k)$, $x^k$, $(1 - x)^{n-k}$이 모두 $0$ 이상이다. 이제 $x$를 임의의 실수라 하자. 체 $\mathbb{R}$은 단위원을 갖는 가환환이고 [[binomial-theorem|이항정리]]의 합은 [[finite-sums-in-a-ring|환의 유한 합]]의 (5)와 (10)에 의해 여기의 합과 같다. $0$ 이상인 모든 정수 $N$에서
$$
\sum_{k=0}^{N} C(N, k)\,x^k(1 - x)^{N-k} = 1
$$
이다. 이항정리의 (1)을 $a = x$, $b = 1 - x$에 쓴 것이다. $N = n$이 첫째 식이다.

[[binomial-coefficient|이항계수]]의 (4)에 의해 $k\,C(n, k) = n\,C(n - 1, k - 1)$이고 $k = 0$인 항은 $0$이므로, 첨자를 옮기면
$$
\begin{aligned}
&\sum_{k=0}^{n} k\,\beta_{n,k}(x) \\
&\quad = nx\sum_{k=1}^{n} C(n-1, k-1) \\
&\qquad\qquad \cdot x^{k-1}(1-x)^{n-k} \\
&\quad = nx
\end{aligned}
$$
이다. 마지막은 앞의 식의 $N = n - 1$이다. $n$으로 나누면 둘째 식이다. 또
$$
\begin{aligned}
&\sum_{k=0}^{n} k(k-1)\,\beta_{n,k}(x) \\
&\quad = n(n-1)x^2
\end{aligned}
$$
이다. $n = 1$이면 양쪽이 $0$이다. $n \ge 2$이면 $k(k-1)C(n, k) = n(k-1)C(n-1, k-1) = n(n-1)C(n-2, k-2)$이고 $k = 0, 1$인 항은 $0$이므로 $N = n - 2$인 식에서 나온다. 두 합을 더하면 $\sum k^2\beta_{n,k}(x) = n(n-1)x^2 + nx$이고
$$
\begin{aligned}
&\sum_{k=0}^{n} \Bigl(\frac{k}{n} - x\Bigr)^2\beta_{n,k}(x) \\
&\quad = \frac{n(n-1)x^2 + nx}{n^2} \\
&\qquad - 2x \cdot x + x^2 \\
&\quad = \frac{x - x^2}{n}
\end{aligned}
$$
이다.

**(2).** (i)은 합의 선형성이다. (ii)는 $0 \le x \le 1$에서 $\beta_{n,k}(x) \ge 0$이라는 것과 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (3)이다. (iii) $x = 0$이면 $k = 0$인 항만 남아 $f(0)$이고, $x = 1$이면 $k = n$인 항만 남아 $f(1)$이다. $t^0$과 $t$는 (1)의 첫째 식과 둘째 식이고, $t^2$은 $\sum (k/n)^2\beta_{n,k}(x) = \bigl(n(n-1)x^2 + nx\bigr)/n^2 = x^2 + \tfrac{1}{n}(x - x^2)$이다.

(3)과 (4)에서 $0 \le x \le 1$이라 하자. (1)의 첫째 식에 의해 $f(x) = \sum_{k=0}^{n} f(x)\beta_{n,k}(x)$이므로
$$
\begin{aligned}
&|f(x) - \operatorname{Bern}_n f(x)| \\
&\quad \le \sum_{k=0}^{n} \Bigl|f(x) - f\bigl(\tfrac{k}{n}\bigr)\Bigr|\,\beta_{n,k}(x)
\end{aligned}
$$
이다. 이 부등식을 (가)라 하자.

**(3).** $x = 0$이거나 $x = 1$이면 (2)의 (iii)에 의해 왼쪽이 $0$이다. $0 < x < 1$이라 하고 $V = x(1 - x)/n > 0$, $c = \sqrt{V}$로 두자. 모든 실수 $u$에서 $(|u| - c)^2 \ge 0$이므로 $|u| \le \tfrac{1}{2}(u^2/c + c)$이다. $u = k/n - x$로 두고 (1)의 첫째 식과 셋째 식을 쓰면
$$
\begin{aligned}
&\sum_{k=0}^{n} \Bigl|\frac{k}{n} - x\Bigr|\,\beta_{n,k}(x) \\
&\quad \le \frac{1}{2}\Bigl(\frac{V}{c} + c\Bigr) = \sqrt{V}
\end{aligned}
$$
이다. $|f(x) - f(k/n)| \le L\,|k/n - x|$이므로 (가)에서 첫 부등식을 얻는다. $x(1 - x) = \tfrac{1}{4} - (x - \tfrac{1}{2})^2 \le \tfrac{1}{4}$이므로 둘째 부등식이 성립한다.

**(4).** $|x - k/n| < \delta$이면 $|f(x) - f(k/n)| \le \varepsilon$이고, $|x - k/n| \ge \delta$이면 $|f(x) - f(k/n)| \le 2\lVert f \rVert_\infty \le 2\lVert f \rVert_\infty(k/n - x)^2/\delta^2$이다. 두 경우 모두
$$
\begin{aligned}
&\Bigl|f(x) - f\bigl(\tfrac{k}{n}\bigr)\Bigr| \\
&\quad \le \varepsilon + \frac{2\lVert f \rVert_\infty}{\delta^2}\Bigl(\frac{k}{n} - x\Bigr)^2
\end{aligned}
$$
이다. (가)에 넣고 (1)을 쓰면 오차는 $\varepsilon + 2\lVert f \rVert_\infty\,x(1-x)/(n\delta^2)$ 이하이고, $x(1-x) \le \tfrac{1}{4}$이므로 첫 결론을 얻는다.

이제 $\varepsilon > 0$이라 하자. [[continuous-on-closed-interval-is-uniformly-continuous|닫힌구간 위의 연속함수는 고르게 연속이다]]의 (1)에 의해 $\varepsilon/2$에 대하여 가정을 만족하는 $\delta > 0$이 있다. [[archimedean-property|아르키메데스 성질]]에 의해 $N > \lVert f \rVert_\infty/(\varepsilon\delta^2)$인 자연수 $N$이 있고, $n \ge N$이면 오차는 $\varepsilon/2 + \lVert f \rVert_\infty/(2n\delta^2) < \varepsilon$이다. 이 어림은 $x$에 의존하지 않고 $|f - \operatorname{Bern}_n f|$는 최댓값을 가지므로 $\lVert f - \operatorname{Bern}_n f \rVert_\infty < \varepsilon$이다.

**(5).** $x = 0$과 $x = 1$에서는 (2)의 (iii)에 의해 등호가 성립한다. $0 < x < 1$이라 하자. $0 \le u < x < v \le 1$이면 $s = (x - u)/(v - u)$에서 $x = (1 - s)u + sv$이고, 가정 $f(x) \le (1 - s)f(u) + sf(v)$는 $(v - x)\bigl(f(x) - f(u)\bigr) \le (x - u)\bigl(f(v) - f(x)\bigr)$로 고쳐 쓸 수 있다. 곧
$$
\frac{f(x) - f(u)}{x - u} \le \frac{f(v) - f(x)}{v - x}
$$
이다. 따라서 $0 \le u < x$인 $u$에서의 왼쪽 값 전체는 공집합이 아니고 위로 유계이며, [[least-upper-bound-property|최소상계 성질]]에 의해 상한 $\alpha$가 있다. $\alpha$는 $x < v \le 1$인 모든 $v$에서 오른쪽 값 이하이다. 그러므로 $[0, 1]$의 모든 $y$에서
$$
f(y) \ge f(x) + \alpha(y - x)
$$
이다. 오른쪽을 $y$에서의 값으로 갖는 일차함수를 $\ell$이라 하면 (2)의 (i), (iii)에 의해 $\operatorname{Bern}_n \ell = \ell$이고, (2)의 (ii)에 의해 $\operatorname{Bern}_n f(x) \ge \ell(x) = f(x)$이다.

**(6).** $h$의 립시츠 상수로 $L(b - a)$를 잡을 수 있다. $q$는 $\mathcal{P}_n$의 원소와 일차함수의 합성이므로 고른 노름의 최량 근사의 (5)를 증명할 때와 같이 다항함수의 곱의 (6)에 의해 $\mathcal{P}_n$에 든다. $x = a + s(b - a)$이면 $g(x) - q(x) = h(s) - \operatorname{Bern}_n h(s)$이므로 (3)에서 둘째 부등식을 얻는다. 첫 부등식은 $E_n$의 정의이다.
:::

## 예시와 반례

:::example[절댓값 함수의 오차]
$f(x) = |x - \tfrac{1}{2}|$의 립시츠 상수는 $1$이므로 (3)의 어림은 $1/(2\sqrt{n})$입니다. $n = 16$이면 $0.125$이고 $x = \tfrac{1}{2}$에서의 실제 오차는 약 $0.098$입니다. $n = 64$이면 어림은 $0.0625$, 실제 오차는 약 $0.050$입니다. $n$을 네 배로 하면 오차가 반쯤으로 줍니다. $n = 2$에서는 $\operatorname{Bern}_2 f = \tfrac{1}{2}(1 - t)^2 + \tfrac{1}{2}t^2$이고 $\tfrac{1}{2}$에서의 값이 $\tfrac{1}{4}$입니다.
:::

:::example[제곱 함수]
$f(x) = x^2$이면 (2)의 (iii)에 의해 오차는 $\tfrac{1}{n}(x - x^2)$이고 최댓값은 $\tfrac{1}{4n}$입니다. $f$ 자신이 $\mathcal{P}_2$의 원소의 제한이라 $n \ge 2$에서 $E_n(f) = 0$인데도 번스타인 다항식의 오차는 $0$이 되지 않습니다. 오차가 언제나 $0$ 이상인 것은 (5)와 맞습니다.
:::

:::counterexample[연속이 아닌 함수]
$f$가 $x = \tfrac{1}{2}$에서 $1$이고 나머지에서 $0$이라 합시다. $n$이 홀수이면 $\tfrac{1}{2}$은 $k/n$ 꼴이 아니므로 $\operatorname{Bern}_n f$는 영함수이고, $\tfrac{1}{2}$에서의 오차는 $n$이 아무리 커도 $1$입니다. (4)에서 연속을 뺄 수 없습니다.
:::

:::counterexample[값을 지나지 않는 점]
$f(x) = |x - \tfrac{1}{2}|$과 $n = 2$에서 $f(\tfrac{1}{2}) = 0$이지만 $\operatorname{Bern}_2 f(\tfrac{1}{2}) = \tfrac{1}{4}$입니다. $k/n$에서의 값을 써서 만들었어도 (2)의 (iii)이 말하는 양 끝이 아닌 점에서는 값이 달라질 수 있습니다.
:::

## 확인 질문

:::check[n이 1일 때]
$\operatorname{Bern}_1 f$는 어떤 함수인가요?

$\operatorname{Bern}_1 f(x) = f(0)(1 - x) + f(1)x$입니다. 두 끝점을 잇는 일차함수이고, 마디 $0$, $1$의 보간다항식과 같습니다. 이때 (5)의 결론은 $f$의 그래프가 두 끝점을 잇는 선분 위로 올라가지 않는다는 말입니다.
:::

:::check[오차를 0.01 이하로]
$[0, 1]$에서 립시츠 상수가 $1$인 함수의 번스타인 다항식의 오차를 (3)으로 $0.01$ 이하로 보장하려면 $n$이 얼마 이상이면 되나요?

$\tfrac{1}{2\sqrt{n}} \le \tfrac{1}{100}$이면 되므로 $\sqrt{n} \ge 50$, 곧 $n \ge 2500$입니다. 차수가 이렇게 커지는 것은 (3)이 모든 립시츠 함수에 한꺼번에 통하는 어림이기 때문이고, 개별 함수의 오차는 이보다 작을 수 있습니다.
:::

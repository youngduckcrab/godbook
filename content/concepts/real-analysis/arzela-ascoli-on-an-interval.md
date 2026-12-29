---
title: 닫힌구간의 아르첼라–아스콜리 정리
title_en: The Arzelà–Ascoli Theorem on a Closed Interval
aliases: [아르첼라–아스콜리 정리, 아스콜리 정리, 동등연속, 동등연속인 함수열, Arzelà–Ascoli theorem, Arzela-Ascoli theorem, Ascoli theorem, equicontinuous sequence, equicontinuity]
kind: theorem
field: real-analysis
msc: ["26A15", "40A30"]
level: undergrad
summary: 닫힌구간 위의 함수열이 고르게 유계이고 동등연속이면 고르게 수렴하는 부분수열을 갖는다. 그 부분수열의 첨자열은 함수열만으로 정해지는 식으로 고른다.
requires: [interval, absolute-value, square-root-exists, finite-sum-of-reals, maximum-of-finite-set, archimedean-property, bernoulli-inequality, mean-value-theorem, derivatives-of-cosine-and-sine, continuous-function, cauchy-sequence, cauchy-iff-convergent, limits-preserve-inequalities, subsequence, lipschitz-map, uniform-convergence, uniform-limit-of-continuous-maps, weakly-convergent-subsequence]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "2.7절 Euler's method and the Peano theorem, Theorem 2.18 과 그 증명 (p.55)"
    checked: original
    note: "출처는 콤팩트 구간 위의 ℝⁿ 값 연속함수의 열이 동등연속이고 유계이면 고르게 수렴하는 부분수열을 갖는다고 진술한다. 조밀한 점열을 잡아 점마다 부분수열을 고르고 대각선 부분수열을 취한 뒤 유한 개의 점으로 고른 코시를 얻는다. (2)의 증명은 같은 길을 따르되, 조밀한 점열을 이분점의 식으로 적고 부분수열을 정해진 첨자열로 잡아 고르는 단계를 없앤다. ℝⁿ 값 함수의 열은 성분마다 (4)를 쓰면 된다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
고른 수렴과 부분수열 $(f_{r(j)})$는 [[uniform-convergence|고른 수렴]]의 것이고, 첨자열은 [[subsequence|부분수열]]의 것이며, $M$-립시츠는 [[lipschitz-map|거리공간 사이의 립시츠 사상]]의 것이다. $a$, $b$는 $a < b$인 실수이고, $(f_n)$은 $[a, b]$에서 $\mathbb{R}$로 가는 함수의 열이다.

**고르게 유계.** 실수 $B$가 있어 모든 자연수 $n$과 모든 $x \in [a, b]$에서 $|f_n(x)| \le B$일 때 $(f_n)$이 **고르게 유계**(uniformly bounded)라 한다.

**동등연속.** 모든 실수 $\varepsilon > 0$에 대하여 실수 $\delta > 0$이 있어, 모든 자연수 $n$과 $|x - x'| < \delta$인 모든 $x$, $x' \in [a, b]$에서 $|f_n(x) - f_n(x')| < \varepsilon$일 때 $(f_n)$이 **동등연속**(equicontinuous)이라 한다. $\delta$는 $x$에도 $n$에도 따르지 않는다.

다음이 성립한다.

1. (한 점의 유계로 충분하다) $(f_n)$이 동등연속이고, 어떤 $c \in [a, b]$와 실수 $B_0$이 모든 $n$에서 $|f_n(c)| \le B_0$을 만족하면, $(f_n)$은 고르게 유계이다.
2. (아르첼라–아스콜리 정리) $(f_n)$이 고르게 유계이고 동등연속이면, 부분수열 $(f_{r(j)})$가 어떤 연속함수 $f : [a, b] \to \mathbb{R}$로 고르게 수렴하는 첨자열 $r$이 있다. $r$은 $(f_n)$만으로 정해지는 식으로 잡을 수 있다.
3. (립시츠 함수의 열) $M \ge 0$이고 모든 $f_n$이 $M$-립시츠이면 $(f_n)$은 동등연속이고, $(f_n)$의 부분수열의 고른 극한은 $M$-립시츠이다. 따라서 모든 $f_n$이 $M$-립시츠이고 한 점에서의 값 $f_n(c)$가 유계이면 (2)의 결론이 성립하고 그 $f$는 $M$-립시츠이다.
4. (여러 함수열을 함께) $N$이 자연수이고 $1 \le i \le N$인 $i$마다 $[a, b]$ 위의 실함수의 열 $(f^{(i)}_n)$이 고르게 유계이고 동등연속이면, 첨자열 $r$ 하나가 있어 모든 $i$에서 $(f^{(i)}_{r(j)})$가 연속함수로 고르게 수렴한다. $r$은 주어진 $N$개의 열만으로 정해지는 식으로 잡을 수 있다.
:::

:::english
Let $a < b$ be real numbers and let $(f_n)$ be a sequence of functions $[a, b] \to \mathbb{R}$.

The sequence is **uniformly bounded** when some real $B$ satisfies $|f_n(x)| \le B$ for all $n$ and all $x \in [a, b]$. It is **equicontinuous** when for every $\varepsilon > 0$ there is $\delta > 0$ such that $|f_n(x) - f_n(x')| < \varepsilon$ for all $n$ and all $x, x' \in [a, b]$ with $|x - x'| < \delta$; here $\delta$ depends neither on $x$ nor on $n$.

The following hold.

1. (A bound at one point is enough) If $(f_n)$ is equicontinuous and $|f_n(c)| \le B_0$ for all $n$, for some $c \in [a, b]$ and some real $B_0$, then $(f_n)$ is uniformly bounded.
2. (Arzelà–Ascoli theorem) If $(f_n)$ is uniformly bounded and equicontinuous, then there is an index sequence $r$ such that $(f_{r(j)})$ converges uniformly to a continuous function $f : [a, b] \to \mathbb{R}$. The sequence $r$ can be given by a rule determined by $(f_n)$ alone.
3. (Lipschitz functions) If $M \ge 0$ and every $f_n$ is $M$-Lipschitz, then $(f_n)$ is equicontinuous, and a uniform limit of a subsequence of $(f_n)$ is $M$-Lipschitz. Hence if every $f_n$ is $M$-Lipschitz and the values $f_n(c)$ at one point are bounded, the conclusion of (2) holds with an $M$-Lipschitz $f$.
4. (Several sequences at once) Let $N$ be a natural number and, for each $1 \le i \le N$, let $(f^{(i)}_n)$ be a uniformly bounded equicontinuous sequence of real functions on $[a, b]$. Then a single index sequence $r$ makes $(f^{(i)}_{r(j)})$ converge uniformly to a continuous function for every $i$. The sequence $r$ can be given by a rule determined by the $N$ given sequences alone.
:::

## 직관

유계인 수열은 수렴하는 부분수열을 갖습니다. 함수의 열에서는 유계만으로 모자랍니다. 점마다 따로 부분수열을 잡아 수렴시켜도, 함수들이 점점 가팔라지면 점과 점 사이에서 무슨 일이 일어나는지 알 수 없기 때문입니다.

동등연속은 모든 함수에 같은 "가파름의 한도"를 거는 조건입니다. 같은 $\delta$가 모든 함수에 통하므로, 촘촘한 유한 개의 점에서 값을 알면 나머지 점의 값도 $\varepsilon$쯤의 오차로 알게 됩니다. 그래서 할 일이 둘로 나뉩니다. 구간을 $2$등분, $4$등분, $8$등분하며 얻는 점(아래에서 **이분점**이라 부릅니다) 전체에서 함께 수렴하는 부분수열을 하나 찾고, 그 수렴이 점 사이로 고르게 퍼진다는 것을 확인합니다.

첫째 일은 힐베르트 공간 강의에서 약하게 수렴하는 부분수열을 얻을 때 쓴 대각선 논법과 같습니다. 정칙함수의 열을 다루는 [[montel-theorem|몽텔 정리]]도 같은 두 걸음으로 증명합니다. 거기서는 동등연속을 가정하지 않는데, 정칙함수에서는 국소 유계라는 것만으로 가파름의 한도가 나오기 때문입니다.

## 증명

:::idea
구간을 거듭 반으로 나누어 얻는 이분점을 식으로 한 줄로 세우고, 모든 이분점에서 값이 수렴하는 부분수열을 정해진 첨자열로 잡는다. $\delta$보다 촘촘한 유한 개의 이분점과 동등연속으로, 그 부분수열이 고르게 코시라는 것을 보인다.
:::

:::hint
자연수 $k$를 $k = 2^m + j$, $0 \le j < 2^m$으로 쓰면 $k$마다 이분점 $a + j(b - a)/2^m$이 하나 정해진다.
:::

:::hint
$x$에 가까운 이분점 $u$를 잡고 $|f_n(x) - f_l(x)|$를 $u$를 거쳐 세 조각으로 나누어라.
:::

:::proof
$\ell = b - a$로 둔다.

**(1).** $\varepsilon = 1$에 대한 동등연속의 $\delta$를 잡고, [[archimedean-property|아르키메데스 성질]]의 (2)에 의해 $\ell < N\delta$인 자연수 $N$을 잡는다. $x \in [a, b]$이고 $0 \le i \le N$일 때 $t_i = c + i(x - c)/N$으로 두면 $t_i \in [a, b]$이고 $|t_i - t_{i-1}| = |x - c|/N \le \ell/N < \delta$이다. 따라서 모든 $n$에서
$$
\begin{aligned}
|f_n(x)| &\le |f_n(c)| \\
&\quad + \sum_{i=1}^{N} |f_n(t_i) - f_n(t_{i-1})| \\
&\le B_0 + N
\end{aligned}
$$
이다.

**(2).** *이분점의 나열.* $k$가 자연수일 때, $2^m \le k$인 정수 $m \ge 0$은 $m = 0$을 포함하고, [[bernoulli-inequality|베르누이 부등식]]에 의해 $1 + m \le 2^m \le k$이므로 유한 개이다. 그 가운데 가장 큰 것을 $m(k)$라 하고([[maximum-of-finite-set|유한집합의 최댓값]]의 (1))
$$
d_k = a + \frac{(k - 2^{m(k)})\,\ell}{2^{m(k)}}
$$
로 둔다. $2^{m(k)} \le k < 2^{m(k)+1}$이므로 $a \le d_k < b$이다. $m \ge 0$이고 $0 \le j < 2^m$이면 $k = 2^m + j$에서 $m(k) = m$이므로 $d_k = a + j\ell/2^m$이다. 곧 이런 꼴의 점은 모두 $d_k$로 나온다.

*부분수열.* 자연수 $k$마다 $n$번째 항이 $f_n(d_k)$인 실수열을 $\alpha_k$라 하자. $(f_n)$이 고르게 유계이므로 $\alpha_k$는 유계이다. [[weakly-convergent-subsequence|유계 수열의 약하게 수렴하는 부분수열]]의 (2)는 $\alpha_1, \alpha_2, \dots$만으로 정해지는 첨자열 $r$을 주고, 모든 $k$에서 $(f_{r(j)}(d_k))_j$는 수렴한다. $\alpha_k$는 $(f_n)$만으로 정해지므로 $r$도 그렇다. $g_j = f_{r(j)}$로 쓴다.

*고른 코시.* $\varepsilon > 0$이라 하자. $\varepsilon/3$에 대한 동등연속의 $\delta$를 잡는다. $2^m \ge 1 + m$이므로 $\ell < 2^m\delta$인 정수 $m \ge 0$이 있다. $0 \le j < 2^m$인 $j$마다 $u_j = a + j\ell/2^m$으로 둔다. $u_j$마다 $(g_i(u_j))_i$가 수렴하므로 [[cauchy-iff-convergent|코시 수열]]이고, $u_j$는 유한 개이므로 자연수 $I$가 있어 $i$, $l \ge I$이면 모든 $j$에서 $|g_i(u_j) - g_l(u_j)| < \varepsilon/3$이다. $x \in [a, b]$이면 $[u_j, u_j + \ell/2^m]$에 $x$가 드는 $j$가 있고 $|x - u_j| \le \ell/2^m < \delta$이다. 따라서 $i$, $l \ge I$이면
$$
\begin{aligned}
&|g_i(x) - g_l(x)| \\
&\quad \le |g_i(x) - g_i(u_j)| \\
&\qquad + |g_i(u_j) - g_l(u_j)| \\
&\qquad + |g_l(u_j) - g_l(x)| \\
&\quad < \varepsilon
\end{aligned}
$$
이다. $I$는 $x$에 따르지 않는다.

*극한.* 특히 $x$마다 $(g_i(x))$는 코시 수열이므로 수렴한다([[cauchy-iff-convergent|코시 수열은 수렴한다]]의 (1)). 극한을 $f(x)$라 하자. 위 부등식에서 $l$을 키우면 [[limits-preserve-inequalities|극한과 부등식]]에 의해 $i \ge I$와 모든 $x$에서 $|g_i(x) - f(x)| \le \varepsilon$이다. $\varepsilon$은 아무 양수이므로 $(g_i)$는 $f$로 고르게 수렴한다. 동등연속인 열의 각 함수는 연속이므로 [[uniform-limit-of-continuous-maps|연속 사상의 고른 극한]]의 (3)에 의해 $f$는 연속이다.

**(3).** $|f_n(x) - f_n(x')| \le M|x - x'|$이므로 $\delta = \varepsilon/(M + 1)$이 모든 $n$에 통한다. 고른 극한은 점별 극한이므로 연속 사상의 고른 극한의 (5)에 의해 $M$-립시츠이다. 마지막 문장은 (1)과 (2)에서 나온다.

**(4).** $N$에 대한 귀납법으로 보인다. $N = 1$이면 (2)이다. $N$개에 대해 성립한다고 하고 $N + 1$개의 열이 주어졌다고 하자. 앞의 $N$개에 대한 첨자열 $r$을 잡는다. $j$번째 함수가 $f^{(N+1)}_{r(j)}$인 열도 같은 $B$와 $\delta$로 고르게 유계이고 동등연속이므로, (2)가 주는 첨자열 $q$에 대하여 $(f^{(N+1)}_{r(q(j))})$는 연속함수로 고르게 수렴한다. $r \circ q$는 첨자열이고(부분수열의 (5)), $i \le N$이면 $(f^{(i)}_{r(q(j))})$는 고르게 수렴하는 열의 부분수열이므로 고르게 수렴한다(고른 수렴의 (5)). $r$과 $q$가 주어진 열로 정해지므로 $r \circ q$도 그렇다.
:::

## 예시와 반례

:::example[사인 함수의 열]
$[0, 1]$에서 $f_n(x) = \sin(x + n)$이라 하면 $|f_n| \le 1$이고 $|f_n'| \le 1$이므로 [[mean-value-theorem|평균값 정리]]에 의해 모두 $1$-립시츠입니다. (3)에 의해 고르게 수렴하는 부분수열이 있습니다. 어떤 $n$을 골라야 하는지는 식만 보아서는 알기 어렵지만, 정리는 부분수열이 있다는 것과 그것을 고르는 규칙을 함께 줍니다.
:::

:::counterexample[점점 가팔라지는 함수]
$[0, 1]$에서 $f_n(x) = \min\{nx, 1\}$이라 하면 $0 \le f_n \le 1$이므로 고르게 유계입니다. $x = 0$에서 값은 늘 $0$이고 $0 < x \le 1$이면 $n \ge 1/x$에서 값이 $1$이므로, 모든 부분수열이 $0$에서 $0$이고 나머지에서 $1$인 함수로 점별 수렴합니다. 이 함수는 연속이 아니므로 고르게 수렴하는 부분수열은 없습니다. 실제로 $f_n(1/n) - f_n(0) = 1$이어서 동등연속이 아닙니다.
:::

:::counterexample[위로 달아나는 상수함수]
$f_n(x) = n$인 상수함수의 열은 동등연속이지만 고르게 유계가 아닙니다. 어떤 부분수열도 한 점에서조차 수렴하지 않습니다.
:::

:::counterexample[구간이 끝없이 길 때]
실수 전체에서 $f_n(x) = \max\{0, 1 - |x - n|\}$이라 합시다. 모두 $0$과 $1$ 사이에 있고 $1$-립시츠입니다. 점마다 $0$으로 수렴하지만 $f_n(n) = 1$이므로 고르게 수렴하는 부분수열이 없습니다. 닫힌구간에서는 유한 개의 점으로 구간 전체를 촘촘히 덮을 수 있다는 것이 증명에 쓰였습니다.
:::

## 확인 질문

:::check[$[0, 1]$에서 $f_n(x) = \sqrt{x + 1/n}$인 열은 동등연속인가? 한 상수 $M$으로 모두 $M$-립시츠인가?]
동등연속이지만 그런 $M$은 없습니다. $0 \le s \le t$이면 $\sqrt{t} - \sqrt{s} \le \sqrt{t - s}$이므로 $|f_n(x) - f_n(x')| \le \sqrt{|x - x'|}$이고, $\delta = \varepsilon^2$이 모든 $n$에 통합니다. 한편 $f_n'(0) = \tfrac{1}{2}\sqrt{n}$은 유계가 아닙니다. (3)은 (2)보다 좁은 경우를 다룹니다.
:::

:::check[(2)에서 원래의 열 전체가 고르게 수렴한다고 할 수 있는가?]
할 수 없습니다. $f_n$이 $n$이 짝수이면 상수함수 $1$, 홀수이면 상수함수 $0$인 열은 고르게 유계이고 동등연속이지만 수렴하지 않습니다. 정리가 주는 것은 부분수열입니다.
:::

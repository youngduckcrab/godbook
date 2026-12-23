---
title: 단조인 함수의 반복
title_en: Iteration of Monotone Maps
aliases: [단조인 구간 사상, 단조증가 함수의 반복, 단조감소 함수의 반복, iteration of monotone functions, monotone interval maps]
kind: theorem
field: dynamical-systems
msc: ["37E05", "26A18", "26A48"]
level: undergrad
summary: 닫힌구간에서 자기 자신으로 가는 연속함수는 고정점을 갖는다. 단조증가인 함수의 반복은 단조수열이어서 주기점이 고정점뿐이고, 닫힌구간 위에서는 모든 반복이 고정점으로 수렴한다. 단조감소인 함수에서는 고정점이 하나뿐이고 주기는 1 과 2 뿐이며, 짝수 번째와 홀수 번째 반복이 따로 수렴함을 증명한다.
requires: [subset, function, function-composition, mathematical-induction, even-and-odd, divisibility, division-theorem, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, sequence, limit-of-sequence, limit-is-unique, subsequence, limits-preserve-inequalities, geometric-sequence-limit, monotone-convergence-theorem, interval, real-valued-function, continuous-function, composition-of-continuous-functions, continuity-of-sum-and-product, intermediate-value-theorem, derivative-and-monotonicity, convergence-in-metric-spaces, continuity-preserves-convergence, metric-space-is-hausdorff, continuity-agrees-with-analysis, iterates-of-a-map, periodic-point-of-a-map]
sources:
  - ref: ruette-chaos-on-the-interval
    loc: "1.4절 Chains of intervals and periodic points, Lemma 1.11 과 그 증명 (p.7); 3.2절 Periodic points and transitivity, 첫 문단 (p.36)"
    checked: original
    note: "(1)은 출처 Lemma 1.11 의 앞부분(f([a, b]) ⊂ [a, b] 인 경우)이고, f(x) − x 에 사잇값 정리를 쓰는 증명도 같다. 출처의 'increasing' 은 이 사이트의 순증가, 'non decreasing' 은 단조증가이다. 예시의 [0, 1] 위의 1 − x 는 출처 p.36 에도 다른 물음의 예로 나온다."
  - ref: teschl-ode-dynamical-systems
    loc: "1.6절, (1.84) 와 그 설명, Problem 1.33 (p.31)"
    checked: original
    note: "출처는 고정점이 둘인 순증가이고 오목한 함수 P 에서 Pⁿ(x) 가 단조수열이고 극한이 고정점이라는 것을 보인다. (3)의 증명은 같은 생각(단조인 반복, 단조수렴정리, 극한은 고정점)을 오목하다는 가정 없이 닫힌구간 위의 단조증가인 연속함수에 쓴 것이다. (2)와 (4)의 증명은 이 사이트가 썼다."
  - ref: lebl-basic-analysis
    loc: "3.3.3소절 Exercises, Exercise 3.3.10 (p.137)"
    checked: original
    note: "연속함수 f : [0, 1] → [0, 1] 에 고정점이 있음을 보이라는 연습문제이다. (1)의 a = 0, b = 1 인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
proof: full
---

:::statement
반복 $f^n$, 고정점, 구간 사상은 [[iterates-of-a-map|함수의 반복과 궤도]], 주기점과 주기 $n$인 점은 [[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 것이다. 함수의 단조증가와 단조감소는 [[derivative-and-monotonicity|도함수와 증가·감소 항목]]의 것이고(등호를 허락한다), 수열의 단조증가와 단조감소는 [[sequence]]의 것이다. $a < b$인 실수 $a$, $b$의 닫힌구간은 $[a, b]$이다.

1. (고정점의 존재) $f$가 $[a, b]$ 위의 구간 사상이면 $f$는 고정점을 갖는다.
2. (단조인 함수의 주기) $S \subseteq \mathbb{R}$이고 $f : S \to S$가 함수라 하자. $f$의 연속은 가정하지 않는다.
   - (i) $f$가 단조증가이고 $x \in S$라 하자. $x \le f(x)$이면 $0$ 이상인 모든 정수 $n$에서 $f^n(x) \le f^{n+1}(x)$이고, $f(x) \le x$이면 $0$ 이상인 모든 정수 $n$에서 $f^{n+1}(x) \le f^n(x)$이다. $f$의 주기점은 모두 고정점이다.
   - (ii) $f$가 단조감소이면 $f^2$은 단조증가이고, $f$의 주기점의 가장 작은 주기는 $1$이거나 $2$이다. $f$의 고정점은 많아야 하나이다.
3. (단조증가인 구간 사상) $f$가 $[a, b]$ 위의 단조증가인 구간 사상이면, 모든 $x \in [a, b]$에서 $f^n(x)$는 $f$의 고정점으로 수렴한다.
4. (단조감소인 구간 사상) $f$가 $[a, b]$ 위의 단조감소인 구간 사상이면 $f$의 고정점은 정확히 하나이다. 또 모든 $x \in [a, b]$에 대하여 $f^2(q) = q$인 $q \in [a, b]$가 있어 $f^{2n}(x)$는 $q$로, $f^{2n+1}(x)$는 $f(q)$로 수렴한다. $f^n(x)$가 수렴하는 것은 정확히 $q$가 $f$의 고정점일 때이다.
:::

:::english
The iterates $f^n$, fixed points and interval maps are as in the entry on iterates and orbits of a map, and periodic points and points of period $n$ are as in the entry on periodic points and least periods. Increasing and decreasing functions are as in the entry on the derivative and monotonicity (equality is allowed), and increasing and decreasing sequences are as in the entry on sequences. For real numbers $a < b$, the closed interval is $[a, b]$.

1. (Existence of a fixed point) If $f$ is an interval map on $[a, b]$, then $f$ has a fixed point.
2. (Periods of monotone functions) Let $S \subseteq \mathbb{R}$ and let $f : S \to S$ be a function. Continuity of $f$ is not assumed.
   - (i) Let $f$ be increasing and $x \in S$. If $x \le f(x)$, then $f^n(x) \le f^{n+1}(x)$ for every integer $n \ge 0$, and if $f(x) \le x$, then $f^{n+1}(x) \le f^n(x)$ for every integer $n \ge 0$. Every periodic point of $f$ is a fixed point.
   - (ii) If $f$ is decreasing, then $f^2$ is increasing, and the least period of a periodic point of $f$ is $1$ or $2$. The function $f$ has at most one fixed point.
3. (Increasing interval maps) If $f$ is an increasing interval map on $[a, b]$, then for every $x \in [a, b]$, $f^n(x)$ converges to a fixed point of $f$.
4. (Decreasing interval maps) If $f$ is a decreasing interval map on $[a, b]$, then $f$ has exactly one fixed point. Moreover, for every $x \in [a, b]$ there is a $q \in [a, b]$ with $f^2(q) = q$ such that $f^{2n}(x)$ converges to $q$ and $f^{2n+1}(x)$ converges to $f(q)$. The sequence $f^n(x)$ converges exactly when $q$ is a fixed point of $f$.
:::

## 직관

단조증가인 함수는 두 점의 순서를 뒤집지 않습니다. 첫걸음에 오른쪽으로 갔다면, 곧 $x \le f(x)$라면, 양쪽에 $f$를 적용해도 순서가 그대로여서 다음 걸음도 오른쪽입니다. 한 번 정해진 방향은 바뀌지 않습니다. 그러니 떠난 점으로 되돌아오는 길은 처음부터 움직이지 않는 것뿐이고, 주기점은 고정점밖에 없습니다. 한쪽으로만 가는데 구간의 끝이 막고 있으면 어딘가에 쌓일 수밖에 없고, $f$가 연속이면 쌓이는 곳은 고정점입니다.

단조감소인 함수는 순서를 뒤집습니다. 거울에 한 번 비추면 왼쪽과 오른쪽이 바뀌고 두 번 비추면 도로 제자리이듯, $f^2$은 순서를 지킵니다. 그래서 두 걸음씩 보면 앞 문단의 이야기가 그대로 통합니다. 짝수 번째 점들과 홀수 번째 점들이 각각 한 방향으로 가서 쌓이는데, 쌓이는 두 곳은 같을 수도 있고 다를 수도 있습니다. 다르면 그 두 점이 주기 $2$인 주기 궤도입니다.

(1)은 그림으로 분명합니다. 정사각형의 왼쪽 변에서 오른쪽 변까지 끊기지 않고 그은 선은 대각선 $y = x$와 만납니다. 왼쪽 끝에서는 선이 대각선 위나 위쪽에 있고, 오른쪽 끝에서는 대각선 위나 아래쪽에 있기 때문입니다.

## 증명

:::proof
**1의 증명.** $g(x) = f(x) - x$는 [[continuity-of-sum-and-product|연속함수의 합과 곱]]의 (3)에 의해 연속함수이다. $f(a), f(b) \in [a, b]$이므로 $g(b) \le 0 \le g(a)$이다. [[intermediate-value-theorem|사잇값 정리]]의 (2)에 의해 $g(p) = 0$, 곧 $f(p) = p$인 $p \in [a, b]$가 있다.

**2의 증명.** (i) 단조증가의 정의에서 $u \le v$이면 $f(u) \le f(v)$이다($u = v$이면 등호가 성립한다). $x \le f(x)$라 하자. $f^n(x) \le f^{n+1}(x)$이면 양쪽에 $f$를 적용해 $f^{n+1}(x) \le f^{n+2}(x)$를 얻으므로 귀납법에 의해 결론이 성립한다. $f(x) \le x$일 때도 부등호를 뒤집어 같게 한다. $f^m(x) = x$이고 $m \ge 1$이라 하자. $x \le f(x)$이면 $x \le f(x) \le f^2(x) \le \dots \le f^m(x) = x$이므로 $f(x) = x$이고, $f(x) \le x$이면 같은 꼴로 $f(x) = x$이다. 두 경우 가운데 하나는 성립한다.

(ii) $f$가 단조감소이면 $u \le v$일 때 $f(v) \le f(u)$이고, 다시 $f$를 적용하면 $f^2(u) \le f^2(v)$이므로 $f^2$은 단조증가이다. $x$가 $f$의 주기 $m$인 점이면 $(f^2)^m(x) = (f^m)^2(x) = x$이므로 $x$는 $f^2$의 주기점이고, (i)에 의해 $f^2(x) = x$이다. 주기점과 가장 작은 주기의 (1)에 의해 $m \mid 2$이고 $m$은 $1$이거나 $2$이다. $p < q$가 모두 $f$의 고정점이면 $q = f(q) \le f(p) = p$가 되어 모순이므로 고정점은 많아야 하나이다.

**3의 증명.** $x \in [a, b]$라 하자. (2)의 (i)에 의해 $n$번째 항이 $f^n(x)$인 수열은 단조증가이거나 단조감소이고, 모든 항이 $[a, b]$에 속하므로 [[monotone-convergence-theorem|단조수렴정리]]에 의해 어떤 실수 $p$로 수렴한다. [[limits-preserve-inequalities]]의 (3)에 의해 $p \in [a, b]$이다. [[iterates-of-a-map|함수의 반복과 궤도]]의 (5)에 의해 $p$는 $f$의 고정점이다. 이 (5)를 $[a, b]$의 연속함수와 실수열의 수렴에 쓸 수 있다는 것은 [[continuity-agrees-with-analysis|구간 위의 두 가지 연속의 일치]]의 (2), [[convergence-in-metric-spaces|거리공간의 수렴]]의 (2), [[metric-space-is-hausdorff|거리공간의 하우스도르프 성질]]의 (1)에 의한다.

**4의 증명.** (1)과 (2)의 (ii)에 의해 고정점은 정확히 하나이다. $f^2$은 단조증가인 구간 사상이므로 (3)에 의해 $f^{2n}(x) = (f^2)^n(x)$는 $f^2(q) = q$인 어떤 $q \in [a, b]$로 수렴한다. $f$는 연속이므로 [[continuity-preserves-convergence|연속함수와 수렴]]의 (2)에 의해 $f^{2n+1}(x) = f(f^{2n}(x))$는 $f(q)$로 수렴한다.

$f(q) = q$이면, 양의 실수 $\varepsilon$에 대하여 $n \ge M$이면 $|f^{2n}(x) - q| < \varepsilon$이고 $|f^{2n+1}(x) - q| < \varepsilon$인 자연수 $M$이 있고, 짝수와 홀수를 모두 보면 $m \ge 2M$인 모든 $m$에서 $|f^m(x) - q| < \varepsilon$이다. 곧 $f^m(x)$는 $q$로 수렴한다. 거꾸로 $f^m(x)$가 어떤 $r$로 수렴하면 $m$이 짝수인 항과 홀수인 항도 각각 $r$로 수렴하므로, 극한이 하나뿐이라는 것에 의해 $q = r = f(q)$이다.
:::

## 예시와 반례

:::example[제곱근을 되풀이해 누르기]
$f(x) = \sqrt{x + 2}$로 정한 $f : [0, 4] \to [0, 4]$를 봅시다. $0 \le x \le 4$이면 $0 < \sqrt{x + 2} \le \sqrt6 < 4$이므로 $f$는 $[0, 4]$에서 $[0, 4]$로 갑니다. [[square-root-exists]]의 (2)에 의해 단조증가이고, $|\sqrt{u} - \sqrt{v}| = \dfrac{|u - v|}{\sqrt{u} + \sqrt{v}}$에서 $u, v \ge 2$일 때 분모가 $2$ 이상이므로 $|f(x) - f(y)| \le |x - y|$이고 $f$는 연속입니다. 고정점은 $x^2 = x + 2$이고 $x \ge 0$인 $x = 2$ 하나이므로, (3)에 의해 $[0, 4]$의 어느 점에서 출발해도 $f^n(x)$는 $2$로 수렴합니다.
:::

:::example[고정점으로 가지 않는 단조감소 함수]
$f(x) = 1 - x$로 정한 $f : [0, 1] \to [0, 1]$은 단조감소이고 고정점은 $\frac12$ 하나입니다. $x$에서 출발하면 $f^{2n}(x) = x$, $f^{2n+1}(x) = 1 - x$이므로 (4)의 $q$는 $x$ 자신입니다. $x \ne \frac12$이면 $f^n(x)$는 수렴하지 않습니다. 고정점이 하나뿐이어도 반복이 모두 그 점으로 가는 것은 아닙니다.
:::

:::counterexample[닫힌구간이 아닐 때 고정점이 없는 함수]
열린구간 $(0, 1)$ 위의 $f(x) = \dfrac{x}{2}$는 단조증가이고 $(0, 1)$에서 $(0, 1)$로 가는 연속함수입니다. $\frac{x}{2} = x$의 해는 $0$뿐이고 $0 \notin (0, 1)$이므로 고정점이 없습니다. $f^n(x) = \left(\frac12\right)^n x$는 실수열로서 $0$으로 수렴하지만 $0$은 구간의 점이 아닙니다. $\mathbb{R}$ 위의 $x + 1$도 단조증가이고 고정점이 없습니다.
:::

:::counterexample[단조가 아닐 때 나타나는 주기 3]
$\{1, 2, 3\}$에서 $f(1) = 2$, $f(2) = 3$, $f(3) = 1$로 정하면 $1$은 주기 $3$인 점입니다. $f(1) < f(2)$이고 $f(2) > f(3)$이므로 $f$는 단조증가도 단조감소도 아닙니다. (2)는 이런 함수에는 아무것도 말하지 않습니다.
:::

## 확인 질문

:::check[1/(1 + x) 의 반복]
$f(x) = \dfrac{1}{1 + x}$로 정한 $f : [0, 1] \to [0, 1]$에서 $f^n(x)$가 모든 $x$에서 수렴함을 (4)로 보이고 극한을 구해 보세요.

---

$0 \le x \le 1$이면 $\frac12 \le f(x) \le 1$이고, $f$는 연속이고 단조감소입니다. (4)에 의해 $f^{2n}(x)$는 $f^2(q) = q$인 $q$로 수렴합니다. $f^2(x) = \dfrac{1}{1 + \frac{1}{1+x}} = \dfrac{1 + x}{2 + x}$이므로 $f^2(q) = q$이면 $1 + q = 2q + q^2$, 곧 $q^2 + q - 1 = 0$이고, $[0, 1]$에 있는 해는 $q = \dfrac{\sqrt5 - 1}{2}$ 하나입니다. $f$의 고정점의 식 $x(1 + x) = 1$도 같은 식이므로 $q$는 $f$의 고정점이고, $f^n(x)$는 $\dfrac{\sqrt5 - 1}{2}$로 수렴합니다.
:::

:::check[불연속인 단조증가 함수]
$f : [0, 1] \to [0, 1]$이 단조증가이지만 연속이 아니면 $f^n(x)$의 극한이 고정점이 아닐 수 있을까요?

---

그럴 수 있습니다. $0 \le x < \frac12$이면 $f(x) = \dfrac{x}{2} + \dfrac14$, $\frac12 \le x \le 1$이면 $f(x) = 1$로 정합시다. $x < \frac12$이면 $f(x) < \frac12$이므로 $f$는 단조증가입니다. $f(x) - \frac12 = \frac12\left(x - \frac12\right)$이므로 $0$에서 출발하면 $f^n(0) = \frac12 - \left(\frac12\right)^{n+1}$이고 $\frac12$로 수렴합니다. 그러나 $f\left(\frac12\right) = 1$이므로 $\frac12$은 고정점이 아닙니다. 연속을 가정하지 않은 (2)의 (i)은 이 함수에도 그대로 성립합니다.
:::

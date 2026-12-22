---
title: ℚ 의 동시 근사 정리
title_en: Simultaneous Approximation in the Rational Numbers
aliases: [동시 근사 정리, 유리수체의 약한 근사 정리, 약한 근사, weak approximation theorem]
kind: theorem
field: number-theory
msc: ["11S99", "12J10", "11A07"]
level: undergrad
summary: "유한 개의 서로 다른 소수마다 유리수 하나씩과 실수 하나를 목표로 정하면, 각 소수의 p진 거리로 그 목표에, 보통 거리로 그 실수에 한꺼번에 원하는 만큼 가까운 유리수가 있다. 그런 유리수를 식으로 적고 오차를 어림한다. 보통 거리의 조건을 빼면 목표의 p진 절댓값이 모두 1 이하일 때 정확히 정수로 근사할 수 있다. 서로 동치가 아닌 자명하지 않은 절댓값 여럿에 대해서도 같은 결론이 나온다."
requires: [absolute-value-on-a-field, non-archimedean-absolute-value, p-adic-absolute-value, powers-of-an-absolute-value, equivalent-absolute-values, ostrowski-theorem, product-formula-for-absolute-values, rational-numbers-field, finite-sums-in-a-ring, finite-product-of-reals, rationals-are-dense, geometric-sequence-limit, maximum-of-finite-set, real-power, prime-power-divisors, inverse-modulo-n, ideal, comaximal-ideals, chinese-remainder-theorem-for-rings, prime-number]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "14.3 Weak Approximation, Theorem 14.3.1, p.153, 증명 p.154–155, Example 14.3.3, p.155"
    checked: original
    note: "출처의 정리는 아무 체에서 서로 동치가 아닌 자명하지 않은 절댓값 유한 개에 대한 것이고, (4)는 유리수체에서의 이 정리이다. 출처는 한 절댓값에서는 1 보다 크고 나머지에서는 1 보다 작은 원소 c 를 귀납으로 찾고 cʳ/(1 + cʳ) 의 합을 쓴다. 이 항목의 (2)는 그런 원소를 소수의 곱의 비로 바로 적은 꼴이다. 출처도 p진 절댓값만 있을 때 정리가 중국인의 나머지 정리와 관계있다고 적는다(p.154). Example 14.3.3 은 2진 절댓값과 보통 절댓값에서의 계산 예이다."
  - ref: stein-algebraic-number-theory
    loc: "20장 Exercises, 연습문제 6, p.209; 18.4 Strong Approximation, Theorem 18.4.4 (Strong Approximation), p.193"
    checked: original
    note: "연습문제 6 은 7진, 11진, 보통 절댓값에서 정해진 세 정수에 1/10 보다 가까운 유리수를 찾으라는 것이고 (1)의 한 경우이다. Theorem 18.4.4 는 절댓값 하나를 뺀 나머지 모두에서 조건을 거는 정리이다. (3)은 유리수체에서 보통 절댓값을 뺀 경우와 같은 종류의 진술이다."
  - ref: mathlib4-p-adic-numbers
    loc: "Analysis/AbsoluteValue/Equivalence.lean:415 (denseRange_algebraMap_pi)"
    checked: original
    note: "아무 체에서 자명하지 않고 둘씩 동치가 아닌 절댓값 유한 개에 대한 정리를 조밀성의 꼴로 적은 것이다. (4)는 유리수체의 경우를 부등식으로 적은 것이다."
  - ref: chen-napkin
    loc: "Bonus: A hint of p-adic numbers 장, Problems 절의 연습문제, tex/calculus/p-adic.tex:685–693"
    checked: original
    note: "보통 거리로 0 에, p진 거리로 2021 에 수렴하는 유리수의 수열을 찾는 문제이다. (2)에서 s = 1, a₁ = 2021, r = 0 으로 둔 수열이 그런 수열이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\mathbb{Q}$는 [[rational-numbers-field|유리수체]]이고 $|\cdot|_{\infty}$는 그 보통 절댓값([[absolute-value-on-a-field|체 위의 절댓값]]의 (4)), $|\cdot|_p$는 소수 $p$의 [[p-adic-absolute-value|p진 절댓값]]이다. 실수 $t$의 절댓값은 $|t|$로 쓴다. $t \in \mathbb{Q}$이면 $|t| = |t|_{\infty}$이다. $s \ge 0$은 정수이고 $p_1, \dots, p_s$는 서로 다른 [[prime-number|소수]]의 열이며 $a_1, \dots, a_s$는 유리수의 열이다. 합의 기호 $\sum$은 [[finite-sums-in-a-ring|환의 유한 합]]의 것이고, 유한 곱은 [[finite-product-of-reals|실수의 유한 곱]]의 것이다.

1. (동시 근사) 모든 실수 $a$와 양의 실수 $\varepsilon$, 자연수 $K$에 대하여, $1 \le i \le s$인 모든 $i$에서
   $$
   |x - a_i|_{p_i} \le p_i^{-K}
   $$
   이고 $|x - a| < \varepsilon$인 유리수 $x$가 있다.
2. (식으로 적은 근사) $s \ge 1$이고 $r$이 유리수라 하자. $Q = p_1 \cdots p_s$, $P_i = Q/p_i$로 두고 자연수 $n$에 대하여
   $$
   \begin{gathered}
   y_n = \sum_{i=1}^{s} a_i\,\frac{P_i^n}{P_i^n + p_i^n}, \\
   x_n = \frac{y_n + r\,Q^n}{1 + Q^n}
   \end{gathered}
   $$
   으로 정한다. 다음이 성립한다. 따라서 수열 $(x_n)$은 $1 \le i \le s$인 모든 $i$에서 $p_i$진으로 $a_i$에, 보통 거리로 $r$에 수렴한다.
   - (i) 실수 $A$가 $a_1, \dots, a_s, r$ 모두의 $p_i$진 절댓값 이상이면 $|x_n - a_i|_{p_i} \le A\,p_i^{-n}$이다.
   - (ii) 실수 $B$가 $a_1, \dots, a_s, r$ 모두의 보통 절댓값 이상이면 $|x_n - r| \le (s + 1)B/Q^n$이다.
3. (정수로 하는 근사) 다음 세 조건은 서로 동치이다.
   - (i) $1 \le i \le s$인 모든 $i$에서 $|a_i|_{p_i} \le 1$이다.
   - (ii) 모든 자연수 $K$에 대하여, $1 \le i \le s$인 모든 $i$에서 $|x - a_i|_{p_i} \le p_i^{-K}$인 정수 $x$가 있다.
   - (iii) $1 \le i \le s$인 모든 $i$에서 $|x - a_i|_{p_i} \le 1$인 정수 $x$가 있다.
4. (서로 동치가 아닌 절댓값) $m \ge 1$이고 $|\cdot|_{(1)}, \dots, |\cdot|_{(m)}$이 $\mathbb{Q}$ 위의 자명하지 않은 절댓값의 열로서 어느 두 항도 [[equivalent-absolute-values|동치]]가 아니라 하자. 유리수의 열 $b_1, \dots, b_m$과 양의 실수 $\varepsilon$에 대하여, $1 \le j \le m$인 모든 $j$에서 $|x - b_j|_{(j)} < \varepsilon$인 유리수 $x$가 있다.
:::

:::english
Let $\mathbb{Q}$ be the field of rational numbers, $|\cdot|_{\infty}$ its usual absolute value, and $|\cdot|_p$ the $p$-adic absolute value for a prime $p$. The absolute value of a real number $t$ is written $|t|$, so that $|t| = |t|_{\infty}$ for $t \in \mathbb{Q}$. Let $s \ge 0$ be an integer, $p_1, \dots, p_s$ a list of distinct primes, and $a_1, \dots, a_s$ a list of rational numbers. The symbol $\sum$ denotes finite sums in a ring, and finite products are finite products of real numbers.

1. (Simultaneous approximation) For every real number $a$, every positive real number $\varepsilon$ and every natural number $K$ there is a rational number $x$ such that $|x - a_i|_{p_i} \le p_i^{-K}$ for all $i$ with $1 \le i \le s$, and $|x - a| < \varepsilon$.
2. (An explicit approximation) Let $s \ge 1$ and let $r$ be a rational number. Put $Q = p_1 \cdots p_s$ and $P_i = Q/p_i$, and for each natural number $n$ let
   $$
   \begin{gathered}
   y_n = \sum_{i=1}^{s} a_i\,\frac{P_i^n}{P_i^n + p_i^n}, \\
   x_n = \frac{y_n + r\,Q^n}{1 + Q^n}
   \end{gathered}
   $$
   Then the following hold. Consequently the sequence $(x_n)$ converges $p_i$-adically to $a_i$ for every $i$ with $1 \le i \le s$, and converges to $r$ in the usual metric.
   - (i) If a real number $A$ is at least the $p_i$-adic absolute value of each of $a_1, \dots, a_s, r$, then $|x_n - a_i|_{p_i} \le A\,p_i^{-n}$.
   - (ii) If a real number $B$ is at least the usual absolute value of each of $a_1, \dots, a_s, r$, then $|x_n - r| \le (s + 1)B/Q^n$.
3. (Approximation by integers) The following three conditions are equivalent.
   - (i) $|a_i|_{p_i} \le 1$ for all $i$ with $1 \le i \le s$.
   - (ii) For every natural number $K$ there is an integer $x$ with $|x - a_i|_{p_i} \le p_i^{-K}$ for all $i$ with $1 \le i \le s$.
   - (iii) There is an integer $x$ with $|x - a_i|_{p_i} \le 1$ for all $i$ with $1 \le i \le s$.
4. (Pairwise inequivalent absolute values) Let $m \ge 1$ and let $|\cdot|_{(1)}, \dots, |\cdot|_{(m)}$ be a list of nontrivial absolute values on $\mathbb{Q}$ no two of which are equivalent. For every list $b_1, \dots, b_m$ of rational numbers and every positive real number $\varepsilon$ there is a rational number $x$ with $|x - b_j|_{(j)} < \varepsilon$ for all $j$ with $1 \le j \le m$.
:::

## 직관

$2$진으로는 $1$에, $3$진으로는 $0$에, 보통 거리로는 $\pi$에 가까운 유리수가 있을까요? 있습니다. 보통 절댓값과 유한 개의 $p$진 절댓값은 서로에게 아무런 제약도 주지 않습니다. 한 거리에서 어디에 있을지를 정해도 다른 거리에서 어디에 있을지는 여전히 자유입니다.

$p$진 조건만 있고 목표가 정수이면 이것은 중국인의 나머지 정리입니다. $p$진으로 가깝다는 말이 $p$의 큰 거듭제곱을 법으로 합동이라는 말이기 때문입니다. 정수로는 보통 거리까지 마음대로 할 수 없습니다. 정수들은 보통 거리로 서로 $1$ 이상 떨어져 있습니다. 분모를 쓰면 이 제약이 사라집니다.

(2)의 식은 스위치를 여러 개 이어 붙인 것입니다. $\dfrac{P_i^n}{P_i^n + p_i^n}$은 $p_i$진으로는 $1$에 가깝고 다른 $p_j$진으로는 $0$에 가깝습니다. 그래서 $y_n$은 각 $p_i$진 거리에서 $a_i$만 골라냅니다. $x_n$에서 $y_n$에 곱한 $\dfrac{1}{1 + Q^n}$과 $r$에 곱한 $\dfrac{Q^n}{1 + Q^n}$은 $p$진 거리와 보통 거리를 갈라놓는 스위치입니다. 어느 $p_i$진으로도 앞의 것은 $1$에, 뒤의 것은 $0$에 가깝지만, 보통 거리로는 거꾸로입니다.

절댓값이 유한 개라는 것이 중요합니다. 모든 소수에서 한꺼번에 조건을 걸면 곱 공식이 말하는 관계 때문에 이 자유를 잃습니다.

## 증명

:::idea
(2)의 두 오차를 직접 어림합니다. $P_i$는 $p_i$로 나누어떨어지지 않고 다른 $p_j$로는 나누어떨어지므로, 스위치가 $1$이나 $0$에서 벗어난 만큼의 $p_i$진 절댓값이 정확히 $p_i^{-n}$입니다. (1)은 (2)에서 $n$을 크게 잡은 것이고, (4)는 오스트로프스키 정리로 (1)에 옮깁니다. (3)은 분모의 역원을 법 $p_i^K$에서 구해 나머지 정리를 씁니다.
:::

:::hint
$|P_j|_{p_i}$는 $j = i$이면 $1$이고 $j \ne i$이면 $1/p_i$입니다.
:::

:::hint
$x_n - a_i$를 분모가 $1 + Q^n$인 분수로 쓰면 분자는 $(y_n - a_i) + (r - a_i)Q^n$입니다.
:::

:::hint
(4)에서 $|y|^c < \varepsilon$은 $|y| < \varepsilon^{1/c}$과 같은 조건입니다.
:::

:::proof
$p$진 절댓값의 값은 [[p-adic-absolute-value|p진 절댓값]]의 (2)의 (i)로 계산하고, 강한 삼각부등식과 그 따름은 [[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (2), (3)을 쓴다.

**(2).** $1 \le i, j \le s$에 대하여
$$
\lambda_j = \frac{P_j^n}{P_j^n + p_j^n}
$$
으로 둔다. $P_j$와 $p_j$는 양수이므로 분모는 $0$이 아니고 $0 < \lambda_j < 1$이다.

(i) $i$를 하나 정하고, 이 (i)에서만 $|\cdot| = |\cdot|_{p_i}$, $\delta = p_i^{-n}$으로 쓴다. $\delta < 1$이다. [[product-formula-for-absolute-values|절댓값의 곱 공식]]의 (1)에 의해 $|Q| = |p_1| \cdots |p_s|$이고, $i$번째 항은 $1/p_i$, 나머지 항은 모두 $1$이므로 $|Q| = 1/p_i$이다([[finite-product-of-reals|실수의 유한 곱]]의 (6), (4)). 따라서 $|P_i| = |Q|/|p_i| = 1$이고, $j \ne i$이면 $|P_j| = |Q|/|p_j| = 1/p_i$이다. 그러므로 다음이 성립한다.

- $|P_i^n| = 1$이고 $|p_i^n| = \delta < 1$이므로 $|P_i^n + p_i^n| = 1$이고
  $$
  |\lambda_i - 1| = \Bigl|\frac{-p_i^n}{P_i^n + p_i^n}\Bigr| = \delta
  $$
  이다.
- $j \ne i$이면 $|P_j^n| = \delta < 1$이고 $|p_j^n| = 1$이므로 $|P_j^n + p_j^n| = 1$이고 $|\lambda_j| = \delta$이다.
- $|Q^n| = \delta < 1$이므로 $|1 + Q^n| = 1$이다.

$\mu_i = \lambda_i - 1$이고 $j \ne i$이면 $\mu_j = \lambda_j$라 하자. $y_n = \sum_{j=1}^{s} a_j \lambda_j$이므로 $x_n$의 정의와 [[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (ii), (v)에서
$$
\begin{aligned}
x_n - a_i &= \frac{(y_n - a_i) + (r - a_i)Q^n}{1 + Q^n}, \\
y_n - a_i &= \sum_{j=1}^{s} a_j \mu_j
\end{aligned}
$$
이다. 모든 $j$에서 $|a_j \mu_j| \le A\delta$이고, $|r - a_i| \le \max\{|r|, |a_i|\} \le A$이므로 $|(r - a_i)Q^n| \le A\delta$이다. 강한 삼각부등식에 의해 첫 식의 분자의 절댓값은 $A\delta$ 이하이고 $|1 + Q^n| = 1$이므로 $|x_n - a_i| \le A\delta = A\,p_i^{-n}$이다.

(ii) $x_n$의 정의에서
$$
x_n - r = \frac{y_n - r}{1 + Q^n}
$$
이다. 모든 $j$에서 $|a_j \lambda_j| \le B$이므로 [[absolute-value-on-a-field|체 위의 절댓값]]의 (2)의 (ii)에 의해 $|y_n - r| \le |y_n| + |r| \le sB + B$이다. $B \ge 0$이고 $1 + Q^n > Q^n > 0$이므로 $|x_n - r| \le (s + 1)B/Q^n$이다.

(수렴) $0 < p_i^{-n} = (1/p_i)^n$이고 $Q \ge 2$이므로 $(1/p_i)^n$과 $(1/Q)^n$은 $0$으로 수렴한다([[geometric-sequence-limit|등비수열의 극한]]의 (1)). $A$와 $B$로는 해당하는 $s + 1$개의 절댓값의 최댓값을 쓸 수 있으므로([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)) (i)과 (ii)에서 두 수렴이 나온다.

**(1).** [[rationals-are-dense|유리수의 조밀성]]의 (2)에 의해 $a - \varepsilon/2 < r < a + \varepsilon/2$인 유리수 $r$이 있고, $|r - a| < \varepsilon/2$이다. $s = 0$이면 $p$진 조건이 없으므로 $x = r$이면 된다.

$s \ge 1$이라 하자. $1 \le i \le s$인 모든 $i$에 걸친 $a_1, \dots, a_s, r$의 $p_i$진 절댓값 전체의 최댓값을 $A$, 이 수들의 보통 절댓값의 최댓값을 $B$라 하자. $(1/2)^n$은 $0$으로 수렴하므로
$$
\begin{gathered}
n \ge K, \qquad \frac{2^K A}{2^n} \le 1, \\
\frac{(s + 1)B}{2^n} < \frac{\varepsilon}{2}
\end{gathered}
$$
를 모두 만족하는 자연수 $n$이 있다. 이 $n$에 대하여 (2)의 $x_n$을 $x$라 하자. $p_i \ge 2$이고 $n - K \ge 0$이므로 $A\,p_i^{-(n-K)} \le A/2^{n-K} \le 1$이고, (2)의 (i)에 의해 $|x - a_i|_{p_i} \le A\,p_i^{-n} \le p_i^{-K}$이다. $Q \ge 2$이므로 (2)의 (ii)에 의해 $|x - r| < \varepsilon/2$이고 $|x - a| \le |x - r| + |r - a| < \varepsilon$이다.

**(3).** $s = 0$이면 세 조건은 모두 성립한다($x = 0$). $s \ge 1$이라 하자.

(ii)이면 (iii)이다: $K = 1$로 둔 정수 $x$는 $|x - a_i|_{p_i} \le 1/p_i \le 1$을 만족한다.

(iii)이면 (i)이다: 정수 $x$는 $|x|_{p_i} \le 1$이므로([[p-adic-absolute-value|p진 절댓값]]의 (3)의 (i)) $|a_i|_{p_i} \le \max\{|x|_{p_i}, |x - a_i|_{p_i}\} \le 1$이다.

(i)이면 (ii)이다: $K$를 자연수라 하자. $|a_i|_{p_i} \le 1$이므로 $a_i = c/d$이고 $p_i \nmid d$인 정수 $c$, $d$가 있다([[p-adic-absolute-value|p진 절댓값]]의 (4)의 (ii)). [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (4)에 의해 $\gcd(d, p_i^K) = 1$이고, [[inverse-modulo-n|법 n에 대한 역원]]의 1에 의해 $de \equiv 1 \pmod{p_i^K}$인 정수 $e$가 있다. $z = ce$라 하면
$$
z - a_i = \frac{c}{d}\,(de - 1)
$$
이고 $p_i^K \mid de - 1$이므로 $|z - a_i|_{p_i} \le p_i^{-K}$이다(p진 절댓값의 (3)의 (ii)). 곧 $i$마다 $|z - a_i|_{p_i} \le p_i^{-K}$인 정수 $z$가 있다. 그런 정수 가운데 $0$ 이상 $p_i^K$ 미만인 것이 정확히 하나 있으므로 그것을 $z_i$라 하자. 강한 삼각부등식에 의해, 조건을 만족하는 정수 $z$에 대하여 정수 $z'$가 조건을 만족하는 것은 정확히 $|z' - z|_{p_i} \le p_i^{-K}$, 곧 $p_i^K \mid z' - z$일 때이기 때문이다.

$i \ne j$이면 $|p_j^K|_{p_i} = 1$이므로 $p_i \nmid p_j^K$이고(p진 절댓값의 (3)의 (iii)), 소수의 거듭제곱과 그 약수의 (4)에 의해 $\gcd(p_i^K, p_j^K) = 1$이다. [[comaximal-ideals|서로소인 아이디얼]]의 (5)에 의해 $\mathbb{Z}$의 [[ideal|아이디얼]]의 열 $p_1^K\mathbb{Z}, \dots, p_s^K\mathbb{Z}$는 쌍마다 서로소이다. [[chinese-remainder-theorem-for-rings|환의 중국인의 나머지 정리]]의 (4)에 의해 모든 $i$에서 $x - z_i \in p_i^K\mathbb{Z}$인 정수 $x$가 있다. 그러면
$$
\begin{aligned}
&|x - a_i|_{p_i} \\
&\quad \le \max\{|x - z_i|_{p_i},\ |z_i - a_i|_{p_i}\} \\
&\quad \le p_i^{-K}
\end{aligned}
$$
이다.

**(4).** 열의 항은 모두 자명하지 않으므로 [[ostrowski-theorem|오스트로프스키 정리]]의 (1)에 의해 각 $j$에서 $|\cdot|_{(j)} = |\cdot|_{\infty}^{\,c_j}$이거나 $|\cdot|_{(j)} = |\cdot|_{q_j}^{\,c_j}$이고, 여기서 양의 실수 $c_j$와 소수 $q_j$는 하나로 정해진다. 이 표기는 [[powers-of-an-absolute-value|절댓값의 거듭제곱]]의 것이다. 같은 정리의 (2)에 의해 한 절댓값은 $|\cdot|_{\infty}$나 어느 $|\cdot|_p$ 가운데 정확히 하나와 동치이고, 동치는 동치관계이다([[equivalent-absolute-values|동치인 절댓값]]의 (2)). 열의 어느 두 항도 동치가 아니므로 앞의 꼴인 $j$는 많아야 하나이고, 뒤의 꼴인 $j$들의 소수 $q_j$는 서로 다르다.

뒤의 꼴인 $j$를 작은 것부터 늘어놓아 그 $q_j$를 $p_1, \dots, p_s$로, $b_j$를 $a_1, \dots, a_s$로 쓰고, 앞의 꼴인 $j$가 있으면 $a = b_j$, 없으면 $a = 0$이라 하자. $1 \le j \le m$에서의 양수 $\varepsilon^{1/c_j}$의 최솟값을 $\eta$라 하자. $\eta > 0$이므로 $(1/2)^K < \eta$인 자연수 $K$가 있다. (1)을 $\eta$와 $K$에 쓰면, 모든 $i$에서 $|x - a_i|_{p_i} \le p_i^{-K} \le (1/2)^K < \eta$이고 $|x - a| < \eta$인 유리수 $x$가 있다.

$c$가 양의 실수이고 $t$가 $0 < t < \varepsilon^{1/c}$인 실수이면 $t^c < (\varepsilon^{1/c})^c = \varepsilon$이다([[real-power|양수의 실수 거듭제곱]]의 (6)의 (ii), (4)의 (iii)). $x - b_j = 0$이면 $|x - b_j|_{(j)} = 0 < \varepsilon$이다. 따라서 모든 $j$에서 $|x - b_j|_{(j)} < \varepsilon$이다.
:::

## 예시와 반례

:::example[2진으로 1, 3진으로 0, 보통 거리로 0에 가까운 수]
$p_1 = 2$, $p_2 = 3$, $a_1 = 1$, $a_2 = 0$, $r = 0$이면 $Q = 6$, $P_1 = 3$이고
$$
x_n = \frac{3^n}{(2^n + 3^n)(1 + 6^n)}
$$
입니다. $n = 3$이면 $x_3 = \dfrac{27}{35 \cdot 217} = \dfrac{27}{7595}$입니다. $27 = 3^3$이고 $3 \nmid 7595$이므로 $|x_3|_3 = 1/27$입니다. $x_3 - 1 = -\dfrac{7568}{7595}$이고 $7568 = 2^4 \cdot 473$이므로 $|x_3 - 1|_2 = 1/16$입니다. (2)가 보장하는 $1/8$보다 더 가깝습니다. 보통 절댓값으로는 $x_3 < 1/200$입니다.
:::

:::example[정수로 하는 근사]
$2$진으로 $1/3$에 $1/8$ 이내로, $5$진으로 $2$에 $1/25$ 이내로 가까운 정수를 찾아봅시다. $|1/3|_2 = 1$이므로 (3)에 의해 그런 정수가 있습니다. $3 \cdot 3 \equiv 1 \pmod 8$이므로 첫 조건은 $x \equiv 3 \pmod 8$이고, 둘째 조건은 $x \equiv 2 \pmod{25}$입니다. $x = 27$이 둘을 모두 만족합니다. 실제로 $27 - 1/3 = 80/3$이고 $80 = 2^4 \cdot 5$이므로 $2$진 거리는 $1/16$이고, $27 - 2 = 25$의 $5$진 절댓값은 $1/25$입니다.
:::

:::counterexample[정수에게 보통 거리의 조건까지 요구하면]
(3)의 정수 $x$에 보통 거리의 조건을 더하면 그런 정수가 없을 수 있습니다. $|x - 1|_2 \le 1/2$이고 $|x| < 1/2$인 정수 $x$는 없습니다. 둘째 조건을 만족하는 정수는 $0$뿐인데 $|0 - 1|_2 = 1$이기 때문입니다. 유리수로는 $x = 1/3$이 두 조건을 모두 만족합니다. $|1/3 - 1|_2 = |-2/3|_2 = 1/2$입니다.
:::

:::counterexample[모든 소수에 한꺼번에 거는 조건]
(1)에서 소수가 유한 개라는 조건은 뺄 수 없습니다. 모든 소수 $p$에서 $|x|_p \le 1$이고 $|x - 1/2| < 1/2$인 유리수 $x$는 없습니다. 앞의 조건을 모두 만족하는 유리수는 정수뿐인데([[product-formula-for-absolute-values|절댓값의 곱 공식]]의 (5)), $0$과 $1$ 사이에는 정수가 없습니다.
:::

:::counterexample[동치인 두 절댓값]
(4)에서 어느 두 항도 동치가 아니라는 가정은 뺄 수 없습니다. $|\cdot|_2$와 $|\cdot|_2^{\,2}$에 목표 $0$과 $1$을 주고 $\varepsilon = 1/2$로 두면, $|x|_2 < 1/2$에서 $|x - 1|_2 = 1$이 되어 $|x - 1|_2^{\,2} < 1/2$일 수 없습니다.
:::

## 확인 질문

:::check[$|x|_3 \le 1/9$이고 $|x - 1| < 1/10$인 유리수 $x$를 하나 찾아봅시다.]
$s = 1$, $p_1 = 3$, $a_1 = 0$, $r = 1$로 (2)의 식을 쓰면 $x_n = 3^n/(1 + 3^n)$입니다. $n = 2$이면 $9/10$이어서 $|x_2 - 1|$이 정확히 $1/10$이므로 모자랍니다. $n = 3$이면 $x_3 = 27/28$이고 $|x_3|_3 = 1/27$, $|x_3 - 1| = 1/28$이므로 됩니다.
:::

:::check[$2$진으로 $-1$에 $1/8$ 이내로 가까우면서 $0 < x < 1/10$인 유리수 $x$가 있을까요?]
있습니다. $-1$이 음수라는 것은 $2$진 거리에서 아무 뜻이 없습니다. (1)을 $a_1 = -1$, $K = 3$, $a = 1/20$, $\varepsilon = 1/20$으로 쓰면 됩니다. 직접 찾으면 $x = 7/81$이 그런 수입니다. $7/81 + 1 = 88/81$이고 $88 = 2^3 \cdot 11$이므로 $2$진 거리는 $1/8$이고, $7/81 < 7/70 = 1/10$입니다.
:::

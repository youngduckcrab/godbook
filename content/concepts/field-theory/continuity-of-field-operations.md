---
title: 절댓값과 극한
title_en: Absolute Values and Limits
aliases: [체의 연산의 연속성, 절댓값을 갖는 체의 극한, continuity of field operations, limits with respect to an absolute value]
kind: proposition
field: field-theory
msc: ["12J05", "54H13"]
level: undergrad
summary: "절댓값이 주어진 체의 수열에서도 합, 차, 곱의 극한은 극한의 합, 차, 곱이고, 극한이 0 이 아니면 어느 번호부터 항이 0 이 아니며 역원의 극한은 극한의 역원이다. 다항식의 값과 절댓값도 극한을 따라간다. 거듭제곱의 수열이 0 으로 가는 것은 절댓값이 1 보다 작을 때뿐이고, 코시 수열의 합과 곱은 코시 수열이다."
requires: [absolute-value-on-a-field, field, sequence-in-a-space, convergence-in-metric-spaces, limit-unique-in-hausdorff, metric-space-is-hausdorff, cauchy-sequence-in-metric-space, bounded-sequence-in-metric-space, limit-of-sequence, limit-of-sum-and-product, comparison-with-null-sequence, limits-preserve-inequalities, geometric-sequence-limit, order-properties-of-reals, power-of-a-real-number, polynomial-ring, evaluation-homomorphism, finite-sums-in-a-ring, cauchy-sequence]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "14.1 Topology, Lemma 14.1.2 와 증명, p.145, Proposition 14.1.4 의 증명의 첫 문장, p.146; 14.2 Completeness, Theorem 14.2.3 의 증명, p.147–148; 20장 Exercises, 연습문제 2, p.209"
    checked: original
    note: "출처의 Lemma 14.1.2 는 절댓값이 정하는 위상에서 합, 곱, 역원이 연속이라고 진술하고, 증명은 곱의 경우의 부등식만 보기로 적는다. 연습문제 2 가 같은 진술이다. 이 항목은 수열의 극한으로 진술하고 역원의 경우를 (3)에서 증명한다. |x| < 1 인 것과 xⁿ 이 0 으로 수렴하는 것이 같다는 것((5))은 Proposition 14.1.4 의 증명이 쓴다. Theorem 14.2.3 의 증명은 체의 연산이 연속이므로 코시 수열의 동치류 위에서 항마다 하는 연산이 정해진다고 적는다. (6)의 (ii), (iii)이 이 대목에 해당한다."
  - ref: semmes-p-adic-numbers
    loc: "p.4, 식 (23), (24)와 그 사이의 문단; p.5, 식 (29) 뒤의 문장"
    checked: original
    note: "출처는 p진 거리를 준 유리수의 수열에서 합과 곱의 극한이 극한의 합과 곱이라고 증명 없이 적는다. 수렴하는 수열이 코시 수열이라는 말도 같은 쪽에 있다. p.5 에는 p진수체의 수열에 대한 같은 말이 있다. 이 항목의 (2)는 아무 체의 절댓값에서 그것을 증명한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$K$는 [[field|체]]이고 $|\cdot|$은 $K$ 위의 [[absolute-value-on-a-field|절댓값]]이다. $K$에는 이 절댓값이 정하는 거리와 그 거리위상을 준다. $K$의 수열과 그 수렴, $M$-꼬리는 [[sequence-in-a-space|위상공간의 수열과 수렴]]의 것이고, 코시 수열은 [[cauchy-sequence-in-metric-space|거리공간의 코시 수열]]의 것이다. [[metric-space-is-hausdorff|거리공간은 하우스도르프 공간]]이므로 수열의 극한은 있으면 하나뿐이고, 그것을 $\lim_{n \to \infty} x_n$으로 쓴다([[limit-unique-in-hausdorff|극한의 유일성]]의 (2)). 실수열의 수렴은 [[limit-of-sequence|수열의 극한]]의 것이다. 다항식 $f \in K[X]$에 $x$를 대입한 값 $f(x)$는 [[evaluation-homomorphism|대입 준동형]]의 것이다.

아래에서 $(x_n)$, $(y_n)$은 $K$의 수열이고 $x, y \in K$이다.

1. (절댓값의 극한) $(x_n)$이 $x$로 수렴하는 것은 정확히 $n$번째 항이 $|x_n - x|$인 실수열이 $0$으로 수렴할 때이다. 특히 $(x_n)$이 $0$으로 수렴하는 것은 정확히 $n$번째 항이 $|x_n|$인 실수열이 $0$으로 수렴할 때이다. $(x_n)$이 $x$로 수렴하면 $n$번째 항이 $|x_n|$인 실수열은 $|x|$로 수렴한다.
2. (합, 차, 곱) $(x_n)$이 $x$로, $(y_n)$이 $y$로 수렴하면 $n$번째 항이 $x_n + y_n$, $x_n - y_n$, $x_n y_n$인 $K$의 수열은 차례로 $x + y$, $x - y$, $xy$로 수렴한다.
3. (역원) $(x_n)$이 $x$로 수렴하고 $x \ne 0$이라 하자.
   - (i) 자연수 $M$이 있어 $n \ge M$인 모든 자연수 $n$에서 $|x_n| > |x|/2$이다. 따라서 그런 $n$에서 $x_n \ne 0$이다.
   - (ii) (i)의 모든 $M$에 대하여, $n$번째 항이 $x_{n+M}^{-1}$인 수열은 $x^{-1}$로 수렴한다. 특히 모든 $n$에서 $x_n \ne 0$이면 $n$번째 항이 $x_n^{-1}$인 수열은 $x^{-1}$로 수렴한다.
4. (다항식의 값) $f \in K[X]$이고 $(x_n)$이 $x$로 수렴하면 $n$번째 항이 $f(x_n)$인 수열은 $f(x)$로 수렴한다.
5. (거듭제곱의 수열) $n$번째 항이 $x^n$인 $K$의 수열이 $0$으로 수렴하는 것은 정확히 $|x| < 1$일 때이다.
6. (코시 수열) $(x_n)$과 $(y_n)$이 코시 수열이라 하자.
   - (i) $n$번째 항이 $|x_n|$인 실수열은 코시 수열이고, 모든 $n$에서 $|x_n| \le B$인 실수 $B$가 있다.
   - (ii) $n$번째 항이 $x_n + y_n$, $x_n - y_n$, $x_n y_n$인 수열은 코시 수열이다.
   - (iii) $(x_n)$이 $0$으로 수렴하지 않으면, 양의 실수 $r$과 자연수 $M$이 있어 $n \ge M$인 모든 자연수 $n$에서 $|x_n| \ge r$이다. 이때 $n$번째 항이 $x_{n+M}^{-1}$인 수열은 코시 수열이다.
:::

:::english
Let $K$ be a field and $|\cdot|$ an absolute value on $K$. Give $K$ the metric defined by this absolute value and its metric topology. Convergence and $M$-tails of sequences in $K$ are those of a topological space, and Cauchy sequences are those of a metric space. Metric spaces are Hausdorff, so a sequence has at most one limit, written $\lim_{n \to \infty} x_n$. Convergence of real sequences has its usual meaning. For a polynomial $f \in K[X]$, $f(x)$ is the value of $f$ at $x$.

Below, $(x_n)$ and $(y_n)$ are sequences in $K$ and $x, y \in K$.

1. (Limits and the absolute value) $(x_n)$ converges to $x$ if and only if the real sequence with $n$th term $|x_n - x|$ converges to $0$. In particular $(x_n)$ converges to $0$ if and only if the real sequence with $n$th term $|x_n|$ converges to $0$. If $(x_n)$ converges to $x$, then the real sequence with $n$th term $|x_n|$ converges to $|x|$.
2. (Sums, differences, products) If $(x_n)$ converges to $x$ and $(y_n)$ converges to $y$, then the sequences in $K$ with $n$th terms $x_n + y_n$, $x_n - y_n$, $x_n y_n$ converge to $x + y$, $x - y$, $xy$ respectively.
3. (Inverses) Suppose $(x_n)$ converges to $x$ and $x \ne 0$.
   - (i) There is a natural number $M$ such that $|x_n| > |x|/2$ for all natural numbers $n \ge M$. Hence $x_n \ne 0$ for those $n$.
   - (ii) For every $M$ as in (i), the sequence with $n$th term $x_{n+M}^{-1}$ converges to $x^{-1}$. In particular, if $x_n \ne 0$ for all $n$, the sequence with $n$th term $x_n^{-1}$ converges to $x^{-1}$.
4. (Values of a polynomial) If $f \in K[X]$ and $(x_n)$ converges to $x$, then the sequence with $n$th term $f(x_n)$ converges to $f(x)$.
5. (Sequences of powers) The sequence in $K$ with $n$th term $x^n$ converges to $0$ if and only if $|x| < 1$.
6. (Cauchy sequences) Suppose $(x_n)$ and $(y_n)$ are Cauchy sequences.
   - (i) The real sequence with $n$th term $|x_n|$ is a Cauchy sequence, and there is a real number $B$ with $|x_n| \le B$ for all $n$.
   - (ii) The sequences with $n$th terms $x_n + y_n$, $x_n - y_n$, $x_n y_n$ are Cauchy sequences.
   - (iii) If $(x_n)$ does not converge to $0$, there are a positive real number $r$ and a natural number $M$ such that $|x_n| \ge r$ for all natural numbers $n \ge M$. In that case the sequence with $n$th term $x_{n+M}^{-1}$ is a Cauchy sequence.
:::

## 직관

실수의 극한에서 합과 곱의 극한을 계산할 수 있었던 까닭을 되짚어 보면, 쓴 것은 삼각부등식과 $|xy| = |x|\,|y|$뿐입니다. 체 위의 절댓값은 바로 그 두 성질을 갖춘 것이므로 같은 계산이 그대로 통합니다. 그래서 크기를 재는 방법이 아주 낯설어도, 극한의 사칙연산은 다시 의심하지 않아도 됩니다.

조심할 곳은 역원입니다. $x_n$이 $0$에 가까우면 $x_n^{-1}$은 매우 커질 수 있습니다. 극한이 $0$이 아니면 어느 번호부터 $|x_n|$이 $|x|/2$보다 커서 이런 일이 생기지 않습니다. 코시 수열에서도 마찬가지입니다. $0$으로 가지 않는 코시 수열은 어느 번호부터 $0$에서 일정한 거리 이상 떨어져 있습니다. 항들이 서로 가까우므로, $0$에서 떨어진 항이 뒤쪽에 하나만 있어도 나머지가 그 곁에 머물기 때문입니다.

## 증명

:::idea
모든 진술을 "차의 절댓값인 실수열이 $0$으로 간다"는 꼴로 바꾸고, 삼각부등식과 곱의 등식으로 그 실수열을 이미 아는 실수열로 누릅니다.
:::

:::hint
곱은 $x_n y_n - xy = (x_n - x)(y_n - y) + x(y_n - y) + (x_n - x)y$로 나누어 봅니다.
:::

:::hint
역원은 $x_n^{-1} - x^{-1} = (x - x_n)\,x_n^{-1}x^{-1}$입니다. $|x_n|$이 $0$에 가까워지지 않는다는 것을 먼저 확인합니다.
:::

:::proof
$|\cdot|$이 정하는 거리를 $d(u, v) = |u - v|$로 쓴다. 아래의 실수열과 $K$의 수열은 모두 항을 식으로 정한 것이다.

**(1).** 첫 문장은 [[convergence-in-metric-spaces|거리공간의 수렴]]의 (2)이고, 둘째 문장은 $x = 0$인 경우이다. $(x_n)$이 $x$로 수렴하면 [[absolute-value-on-a-field|체 위의 절댓값]]의 (2)의 (i)에 의해 모든 $n$에서 $\bigl|\,|x_n| - |x|\,\bigr| \le |x_n - x|$이고 오른쪽은 $0$으로 수렴하므로, [[comparison-with-null-sequence|0 으로 가는 수열과의 비교]]의 (3)에 의해 $|x_n|$은 $|x|$로 수렴한다.

**(2).** 삼각부등식에 의해
$$
\begin{aligned}
&|(x_n + y_n) - (x + y)| \\
&\quad \le |x_n - x| + |y_n - y|, \\
&|(x_n - y_n) - (x - y)| \\
&\quad \le |x_n - x| + |y_n - y|
\end{aligned}
$$
이다. 또 $x_n y_n - xy = (x_n - x)(y_n - y) + x(y_n - y) + (x_n - x)y$이므로
$$
\begin{aligned}
|x_n y_n - xy| &\le |x_n - x|\,|y_n - y| \\
&\quad + |x|\,|y_n - y| \\
&\quad + |x_n - x|\,|y|
\end{aligned}
$$
이다. (1)에 의해 실수열 $|x_n - x|$와 $|y_n - y|$는 $0$으로 수렴하므로 [[limit-of-sum-and-product|극한의 사칙연산]]의 (1), (3), (5)에 의해 세 부등식의 오른쪽은 모두 $0$으로 수렴한다. [[comparison-with-null-sequence|0 으로 가는 수열과의 비교]]의 (3)에 의해 왼쪽도 $0$으로 수렴하고, (1)에 의해 결론을 얻는다.

**(3).** (i) $x \ne 0$이므로 $0 < |x|/2$이고, (1)과 [[limit-of-sequence|수열의 극한]]의 정의에 의해 자연수 $M$이 있어 $n \ge M$이면 $|x_n - x| < |x|/2$이다. 이때 $|x| - |x_n| \le |x - x_n| < |x|/2$이므로 $|x_n| > |x|/2 > 0$이고 $x_n \ne 0$이다.

(ii) $M$이 (i)의 성질을 갖는다고 하자. $m \ge M$이면 $x_m^{-1} - x^{-1} = (x - x_m)\,x_m^{-1}x^{-1}$이고, $|x_m|^{-1} < 2|x|^{-1}$이다([[order-properties-of-reals]]의 (6)의 (ii)). 따라서
$$
\begin{aligned}
|x_m^{-1} - x^{-1}| &= |x - x_m|\,|x_m|^{-1}|x|^{-1} \\
&\le 2|x|^{-1}|x|^{-1}\,|x_m - x|
\end{aligned}
$$
이다. $m = n + M$으로 두자. $(x_n)$의 $M$-꼬리는 $x$로 수렴하므로([[sequence-in-a-space|위상공간의 수열과 수렴]]의 (6)) 오른쪽은 $0$으로 수렴하고, $n$번째 항이 $x_{n+M}^{-1}$인 수열은 $x^{-1}$로 수렴한다. 모든 $x_n$이 $0$이 아니면 이 수열은 $n$번째 항이 $x_n^{-1}$인 수열의 $M$-꼬리이므로 같은 (6)에 의해 그 수열도 $x^{-1}$로 수렴한다.

**(4).** $N$을 $k > N$인 모든 $k$에서 $\operatorname{coef}_k(f) = 0$인 $0$ 이상의 정수라 하고($f = 0$이면 $N = 0$으로 둘 수 있다) $c_k = \operatorname{coef}_k(f)$라 하면, 모든 $u \in K$에서 $f(u) = \sum_{k=0}^{N} c_k u^k$이다. 여기서 $\operatorname{coef}_k$는 [[polynomial-ring|다항식환]]의 계수이다.

먼저 $0$ 이상인 모든 정수 $k$에서 $n$번째 항이 $x_n^k$인 수열이 $x^k$로 수렴한다. $k = 0$이면 모든 항이 $1$이고, $k$에서 성립하면 $x_n^{k+1} = x_n^k x_n$에 (2)를 쓴다. 모든 항이 $c_k$인 상수 수열은 $c_k$로 수렴하므로 (2)에 의해 $n$번째 항이 $c_k x_n^k$인 수열은 $c_k x^k$로 수렴한다. 이제 $0$ 이상인 정수 $l$에 대한 귀납으로, $n$번째 항이 $\sum_{k=0}^{l} c_k x_n^k$인 수열이 $\sum_{k=0}^{l} c_k x^k$로 수렴한다. $l = 0$이면 방금 보인 것이고, 귀납 단계는 [[finite-sums-in-a-ring|환의 유한 합]]의 (2)로 끝항을 떼고 (2)를 쓴 것이다. $l = N$이 구하는 것이다.

**(5).** 모든 자연수 $n$에서 $|x^n| = |x|^n$이므로([[absolute-value-on-a-field|체 위의 절댓값]]의 (1)의 (iii)) (1)에 의해 실수열 $|x|^n$이 $0$으로 수렴하는지를 보면 된다. $|x| < 1$이면 $|x|$의 실수로서의 절댓값은 $|x|$ 자신이므로 [[geometric-sequence-limit|등비수열의 극한]]의 (1)에 의해 $0$으로 수렴한다. $|x| \ge 1$이면 모든 $n$에서 $|x|^n \ge 1^n = 1$이므로([[power-of-a-real-number]]의 (6)의 (ii)) $0$으로 수렴하지 않는다([[limits-preserve-inequalities|극한과 부등식]]의 (3)).

**(6).** (i) $\bigl|\,|x_n| - |x_k|\,\bigr| \le |x_n - x_k|$이므로 $|x_n|$은 [[cauchy-sequence]]의 뜻으로 코시 수열이다. $(x_n)$은 유계이므로([[cauchy-sequence-in-metric-space|거리공간의 코시 수열]]의 (4)) [[bounded-sequence-in-metric-space|거리공간의 유계인 수열]]의 (1)을 점 $0$에 쓰면, 모든 $n$에서 $|x_n| = d(x_n, 0) \le B$인 실수 $B$가 있다.

(ii) $\varepsilon$을 양의 실수라 하자. (i)에 의해 모든 $n$에서 $|x_n| \le B$, $|y_n| \le B$인 양의 실수 $B$가 있다(두 수열의 상계와 $1$ 가운데 가장 큰 것). 두 코시 조건의 번호 가운데 큰 것을 $M$으로 잡아, $n, k \ge M$이면 $|x_n - x_k| < \varepsilon/(2B)$이고 $|y_n - y_k| < \varepsilon/(2B)$이게 하자. $x_n y_n - x_k y_k = x_n(y_n - y_k) + (x_n - x_k)y_k$이므로
$$
\begin{aligned}
&|x_n y_n - x_k y_k| \\
&\quad \le B\,|y_n - y_k| + |x_n - x_k|\,B \\
&\quad < \varepsilon
\end{aligned}
$$
이다. 또 $|(x_n + y_n) - (x_k + y_k)|$와 $|(x_n - y_n) - (x_k - y_k)|$는 모두 $|x_n - x_k| + |y_n - y_k|$ 이하이므로, 두 코시 조건을 $\varepsilon/2$로 쓰면 합과 차의 경우를 얻는다.

(iii) $(x_n)$이 $0$으로 수렴하지 않으므로, [[convergence-in-metric-spaces|거리공간의 수렴]]의 (1)에 의해 양의 실수 $\varepsilon$이 있어 모든 자연수 $M$에 대하여 $m \ge M$이고 $|x_m| \ge \varepsilon$인 자연수 $m$이 있다. 코시 조건으로 $n, k \ge M$이면 $|x_n - x_k| < \varepsilon/2$인 자연수 $M$을 잡고, 이 $M$에 대한 위의 $m$을 하나 잡자. $n \ge M$이면
$$
\begin{aligned}
|x_n| &\ge |x_m| - |x_m - x_n| \\
&> \varepsilon - \varepsilon/2 = \varepsilon/2
\end{aligned}
$$
이다. $r = \varepsilon/2$로 두면 된다.

이제 $r$과 $M$이 진술의 성질을 갖는다고 하자. $n, k \ge M$이면 $x_n$, $x_k$는 $0$이 아니고
$$
\begin{aligned}
|x_n^{-1} - x_k^{-1}| &= |x_k - x_n|\,|x_n|^{-1}|x_k|^{-1} \\
&\le r^{-1}r^{-1}\,|x_n - x_k|
\end{aligned}
$$
이다. 양의 실수 $\varepsilon'$에 대하여 $n, k \ge M'$이면 $|x_n - x_k| < r^2\varepsilon'$인 자연수 $M'$을 잡으면, $n, k \ge M'$일 때 $n + M$과 $k + M$은 $M$ 이상이고 $M'$ 이상이므로 $|x_{n+M}^{-1} - x_{k+M}^{-1}| < \varepsilon'$이다.
:::

## 예시와 반례

:::example[보통 절댓값을 준 유리수체]
$\mathbb{Q}$에 보통 절댓값 $|\cdot|_{\infty}$를 주고 $x_n = 2 + 1/n$이라 합시다. $(x_n)$은 $2$로 수렴하고 모든 항이 $0$이 아니므로 (3)에 의해 $x_n^{-1} = n/(2n + 1)$은 $1/2$로 수렴합니다. $f = X^2 - 3X \in \mathbb{Q}[X]$에 (4)를 쓰면 $f(x_n) = -2 + 1/n + 1/n^2$은 $f(2) = -2$로 수렴합니다. 모두 실수의 극한으로 직접 계산한 것과 같습니다.
:::

:::example[자명한 절댓값에서의 극한]
자명한 절댓값을 준 체에서는 서로 다른 두 원소의 거리가 $1$이므로, 수열이 $x$로 수렴하는 것은 정확히 어느 번호부터 모든 항이 $x$일 때입니다. (5)도 확인해 봅시다. $x \ne 0$이면 모든 $n$에서 $x^n \ne 0$이므로 $x^n$은 $0$으로 가지 않고, $|x| = 1$은 $1$보다 작지 않습니다. $x = 0$이면 $x^n = 0$이고 $|x| = 0 < 1$입니다.
:::

:::counterexample[극한이 0인 수열의 역원]
(3)에서 $x \ne 0$이라는 가정과 (6)의 (iii)에서 $0$으로 수렴하지 않는다는 가정은 뺄 수 없습니다. $|\cdot|_{\infty}$를 준 $\mathbb{Q}$에서 $x_n = 1/n$은 $0$이 아닌 항만 갖고 $0$으로 수렴하는 코시 수열이지만, $x_n^{-1} = n$은 유계가 아니므로 코시 수열도 아니고 수렴하지도 않습니다.
:::

:::counterexample[절댓값만 수렴하는 수열]
(1)의 마지막 문장은 거꾸로 되지 않습니다. $|\cdot|_{\infty}$를 준 $\mathbb{Q}$에서 $x_n = (-1)^n$이면 $|x_n|_{\infty} = 1$은 $1$로 수렴하지만 $(x_n)$은 수렴하지 않습니다. 극한이 $0$일 때만 절댓값의 수렴에서 원래 수열의 수렴을 얻습니다.
:::

## 확인 질문

:::check[$(x_n)$과 $(x_n y_n)$이 모두 수렴하면 $(y_n)$도 수렴할까요?]
$\lim_{n \to \infty} x_n \ne 0$이면 그렇습니다. (3)의 (i)의 $M$에 대하여 $y_{n+M} = x_{n+M}^{-1}(x_{n+M}y_{n+M})$이므로 (2)와 (3)에 의해 $(y_n)$의 $M$-꼬리가 수렴하고, 따라서 $(y_n)$도 수렴합니다. 극한이 $0$이면 그렇지 않을 수 있습니다. 모든 $x_n$이 $0$이면 $(y_n)$이 무엇이든 $x_n y_n = 0$입니다.
:::

:::check[$|x| > 1$이면 $n$번째 항이 $x^{-n}$인 수열은 어디로 갈까요?]
$0$으로 수렴합니다. $|x^{-1}| = |x|^{-1} < 1$이고 $x^{-n} = (x^{-1})^n$이므로 (5)를 $x^{-1}$에 쓰면 됩니다.
:::

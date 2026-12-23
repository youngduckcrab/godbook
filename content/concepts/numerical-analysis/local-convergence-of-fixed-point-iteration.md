---
title: 고정점 반복의 국소 수렴
title_en: Local Convergence of Fixed-Point Iteration
aliases: [고정점 반복, 반복열이 정의된다, 고정점 반복의 수렴 차수, fixed-point iteration, order of fixed-point iteration]
kind: theorem
field: numerical-analysis
msc: ["65H05"]
level: undergrad
summary: "정의역을 벗어날 수도 있는 함수에서 반복열이 정의된다는 말을 정하고, 고정점에서의 미분계수로 그 가까이의 반복열을 가른다. 미분계수의 절댓값이 1 보다 작으면 가까이에서 시작한 반복열은 고정점으로 적어도 일차로 수렴하고, m - 1 계까지의 도함수가 고정점에서 0 이면 적어도 m 차로 수렴한다. 절댓값이 1 보다 크면 고정점으로 수렴하는 반복열은 유한 번 만에 고정점에 닿는 것뿐이다."
requires: [real-number-arithmetic, order-properties-of-reals, interval, open-set-in-metric-space, power-of-a-real-number, absolute-value, triangle-inequality, sequence, limit-of-sequence, limit-is-unique, monotone-convergence-theorem, limit-of-sum-and-product, limits-preserve-inequalities, geometric-sequence-limit, tail-of-a-sequence, continuous-function, sequences-and-continuity, limits-of-functions-and-inequalities, limit-laws-for-functions, derivative, higher-derivative, factorial-from-zero, taylor-theorem, recursion-theorem, contraction-mapping, banach-fixed-point-theorem, contraction-on-intervals, bisection-and-order-of-convergence]
proof: full
sources:
  - ref: vaes-numerical-analysis
    loc: "Fixed point methods 절과 Convergence of fixed point methods 절, notes/mainmatter/nonlinear_equations.typ:169–440, A numerical experiment 절 831–927"
    checked: original
    note: "여러 변수의 반복에서 고정점에서의 야코비 행렬의 노름이 1보다 작으면 가까이에서 수렴한다는 것(371–400)을 전미분의 정의로 증명한다. (2)의 (i)은 그 증명을 한 변수에서 쓴 것이다. 오차가 q제곱으로 눌리면 차수가 적어도 q라는 것은 428–440에 있다. 408–426은 고정점에서의 야코비 행렬이 0이면 일차보다 빠르게 수렴한다는 것으로, (2)의 (iii)에서 미분계수가 0인 경우에 해당한다. 831–927은 2의 제곱근을 고정점으로 갖는 여러 반복의 속도를 셈으로 견준다. 예시 '같은 방정식의 세 가지 반복'과 같은 발상이다."
  - ref: dionne-numerical-analysis
    loc: "Order of Convergence 절, 정리 solve_equ_A.tex:775–794와 증명 796–824, Fixed Point Method 절 330–438"
    checked: original
    note: "고정점에서 처음으로 0이 아닌 도함수의 계수가 수렴의 차수라는 정리를 테일러 전개로 증명한다. (2), (3)과 같은 길이다. 출처의 차수는 비의 극한으로 정한 것이라 항이 고정점과 다르다는 것이 필요하다. (3)은 그 조건 없이 '적어도 m차'를 말하고 비의 극한은 항이 고정점과 다를 때만 말한다. 닫힌구간을 자기 안으로 보내는 축소 사상의 정리는 이 사이트의 구간 위의 축소 사상 항목에 있다."
  - ref: dionne-numerical-analysis
    loc: "Exercises 절, solve_equ_A.tex:2397–2405, 2430–2480, 2592–2635; Fixed Point Method 절 506–541; Appendix 절 Qualitative Study 소절, discrete_dyn.tex:222–230"
    checked: original
    note: "둘째 연습문제(2430–2437, 풀이 2439–2480)가 미분계수의 절댓값이 1보다 클 때 고정점으로 수렴하는 수열을 모두 적으라고 묻는다. (4)와 같은 물음이고 풀이도 같은 길이다. discrete_dyn.tex 의 명제는 미분계수의 절댓값이 1보다 크면 고정점이 아닌 점에서 시작한 반복이 고정점 둘레의 구간을 벗어난다고 적는다. 첫째는 닫힌구간에서 미분계수의 절댓값이 1보다 작고 고정점이 가운데 점일 때 어디서 시작하든 수렴하는지 묻는다. (2)와 가깝다. 2592–2626은 뉴턴 반복을 고친 함수가 정확히 삼차로 수렴할 조건을, 2628–2635는 f에 함수를 곱해 더한 반복의 차수를 묻는다. 확인 질문 '차수가 3인 반복'처럼 (3)을 쓰는 물음이다. 506–541의 예는 한 삼차방정식을 네 가지 고정점 반복으로 바꾸어 견준다. 예시 '같은 방정식의 세 가지 반복'과 같은 발상이고 방정식이 다르다."
  - ref: lebl-basic-analysis
    loc: "7.6절 Fixed point theorem and Picard's theorem again, 연습문제 7.6.8 (p.300)"
    checked: original
    note: "(a)는 거리공간의 축소 사상에서 처음 두 항의 거리로 오차를 어림하게 한다. (2)의 (ii)의 둘째 부등식은 이웃한 두 항의 차로 오차를 어림하는 가까운 꼴이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
구간은 [[interval|구간]], 미분가능과 미분계수는 [[derivative|미분계수와 도함수]], $m$번 미분가능과 $g^{(m)}$은 [[higher-derivative|고계 도함수]], 계승은 [[factorial-from-zero|0부터의 계승]]의 것이다. 고정점은 [[contraction-mapping|축소 사상과 고정점]], 적어도 일차로 수렴한다는 것과 적어도 $m$차로 수렴한다는 것은 [[bisection-and-order-of-convergence|이분법과 수렴의 차수]]의 것이고, $\mathbb{R}$에는 보통 거리를 준다.

**반복열이 정의된다.** $X$가 집합, $S \subseteq X$이고 $g : S \to X$이며 $a \in X$라 하자. $S$의 원소로 된 수열 $(x_n)$으로서
$$
x_1 = a, \qquad x_{n+1} = g(x_n)
$$
(모든 자연수 $n$)인 것이 있으면, $a$에서 시작하는 $g$의 반복열이 **정의된다**고 하고 이 $(x_n)$을 $a$에서 시작하는 $g$의 **반복열**이라 한다. 모든 항이 $S$에 들어야 하므로, 어떤 번호에서 $g$의 값이 $S$를 벗어나면 반복열은 정의되지 않는다. $S \ne X$이더라도 $g(p) = p$인 $p \in S$를 $g$의 고정점이라 한다.

1. (반복열)
   - (i) $a$에서 시작하는 $g$의 반복열은 많아야 하나이다. $S = X$이면 늘 정의되고, [[banach-fixed-point-theorem|바나흐 고정점 정리]] 항목의 반복열과 같다.
   - (ii) $A \subseteq S$이고 $a \in A$이며 모든 $x \in A$에서 $g(x) \in A$이면, $a$에서 시작하는 $g$의 반복열은 정의되고 모든 항이 $A$에 든다.
   - (iii) $X = \mathbb{R}$이고 $g$의 반복열 $(x_n)$이 $p \in S$로 수렴하며 $g$가 $p$에서 연속이면 $g(p) = p$이다.

아래에서 $I$는 $\mathbb{R}$의 열린집합인 구간이고, $g : I \to \mathbb{R}$이며, $p \in I$이고 $g(p) = p$이다.

2. (미분계수의 절댓값이 $1$보다 작을 때) $g$가 $p$에서 미분가능하다고 하자.
   - (i) 실수 $k$가 $|g'(p)| < k$이면, 양수 $\delta$가 있어 $[p - \delta, p + \delta] \subseteq I$이고 $|t - p| \le \delta$인 모든 $t$에서 $|g(t) - p| \le k|t - p|$이다.
   - (ii) $k < 1$이고 $\delta$가 (i)과 같으면, $|x_1 - p| \le \delta$인 모든 $x_1$에 대하여 $x_1$에서 시작하는 $g$의 반복열 $(x_n)$이 정의되고 모든 $n$에서 $|x_n - p| \le k^{n-1}|x_1 - p|$이며
     $$
     \begin{aligned}
     &|x_{n+1} - p| \\
     &\quad \le \frac{k}{1 - k}\,|x_{n+1} - x_n|
     \end{aligned}
     $$
     이다. $(x_n)$은 $p$로 적어도 일차로 수렴한다.
   - (iii) $(x_n)$이 $p$로 수렴하는 $g$의 반복열이고 모든 $n$에서 $x_n \ne p$이면, $n$번째 항이 $\dfrac{x_{n+1} - p}{x_n - p}$인 수열은 $g'(p)$로 수렴한다. 이때 $|g'(p)|$의 크기에 조건은 없다.
3. (도함수가 $0$일 때의 차수) $m \ge 2$이고 $g$가 $m$번 미분가능하며 $g^{(m)}$이 $p$에서 연속이고, $1 \le j \le m - 1$인 모든 $j$에서 $g^{(j)}(p) = 0$이라 하자.
   - (i) $0$ 이상인 실수 $C$와 양수 $\delta$가 있어 $[p - \delta, p + \delta] \subseteq I$이고, $|t - p| \le \delta$인 모든 $t$에서 $|g(t) - p| \le C|t - p|^m$이다.
   - (ii) 양수 $\delta$가 있어 $|x_1 - p| \le \delta$인 모든 $x_1$에서 시작하는 $g$의 반복열이 정의되고 $p$로 수렴한다. $p$로 수렴하는 $g$의 반복열은 모두 $p$로 적어도 $m$차로 수렴한다.
   - (iii) $(x_n)$이 $p$로 수렴하는 $g$의 반복열이고 모든 $n$에서 $x_n \ne p$이면, $n$번째 항이 $\dfrac{x_{n+1} - p}{(x_n - p)^m}$인 수열은 $\dfrac{g^{(m)}(p)}{m!}$로 수렴한다.
4. (미분계수의 절댓값이 $1$보다 클 때) $g$가 $p$에서 미분가능하고 $|g'(p)| > 1$이라 하자. $p$로 수렴하는 $g$의 반복열 $(x_n)$에 대하여, 자연수 $N$이 있어 $n \ge N$인 모든 $n$에서 $x_n = p$이다.
5. (미분계수의 절댓값이 $1$일 때) $I = \mathbb{R}$, $p = 0$이라 하자. $g(t) = t - t^3$과 $g(t) = t + t^3$은 모두 $g(0) = 0$, $g'(0) = 1$을 만족한다. $g(t) = t - t^3$이면 $0 < x_1 < 1$인 모든 $x_1$에서 시작하는 반복열은 $0$으로 수렴하지만 적어도 일차로 수렴하지는 않는다. $g(t) = t + t^3$이면 $x_1 \ne 0$인 모든 $x_1$에서 시작하는 반복열은 $0$으로 수렴하지 않는다.
:::

:::english
Let $S \subseteq X$ and $g : S \to X$. The sequence of iterates of $g$ from $a$ **is defined** if there is a sequence $(x_n)$ in $S$ with $x_1 = a$ and $x_{n+1} = g(x_n)$ for all $n$.

1. (i) There is at most one such sequence, and it always exists if $S = X$. (ii) It exists and stays in $A$ if $a \in A \subseteq S$ and $g(A) \subseteq A$. (iii) If $X = \mathbb{R}$, the iterates converge to $p \in S$ and $g$ is continuous at $p$, then $g(p) = p$.

Now let $I$ be an open interval, $g : I \to \mathbb{R}$ and $g(p) = p \in I$.

2. Let $g$ be differentiable at $p$. (i) If $|g'(p)| < k$, there is $\delta > 0$ with $[p - \delta, p + \delta] \subseteq I$ and $|g(t) - p| \le k|t - p|$ there. (ii) If moreover $k < 1$, then for $|x_1 - p| \le \delta$ the iterates are defined, $|x_n - p| \le k^{n-1}|x_1 - p|$, $|x_{n+1} - p| \le \frac{k}{1-k}|x_{n+1} - x_n|$, and they converge at least linearly to $p$. (iii) If iterates converge to $p$ and never equal $p$, then $(x_{n+1} - p)/(x_n - p) \to g'(p)$.
3. Let $m \ge 2$, let $g$ be $m$ times differentiable with $g^{(m)}$ continuous at $p$, and $g'(p) = \cdots = g^{(m-1)}(p) = 0$. (i) $|g(t) - p| \le C|t - p|^m$ near $p$ for some $C$. (ii) Iterates starting close enough to $p$ are defined and converge to $p$; all iterates converging to $p$ do so with order at least $m$. (iii) If they never equal $p$, then $(x_{n+1} - p)/(x_n - p)^m \to g^{(m)}(p)/m!$.
4. If $|g'(p)| > 1$, a sequence of iterates converging to $p$ equals $p$ from some index on.
5. For $g(t) = t - t^3$ iterates from $0 < x_1 < 1$ converge to $0$, but not at least linearly; for $g(t) = t + t^3$ iterates from $x_1 \ne 0$ do not converge to $0$. Here $g(0) = 0$ and $g'(0) = 1$ in both cases.
:::

## 직관

방정식 $f(x) = 0$을 $x = g(x)$ 꼴로 고치면, 아무 수에서 시작해 $g$를 거듭 적용해 볼 수 있습니다. 수렴한다면 극한은 (1)의 (iii)에 의해 고정점입니다. 문제는 수렴하는지와 얼마나 빨리 다가가는지입니다.

고정점 $p$ 가까이에서 $g(t) - p$는 $g'(p)(t - p)$와 비슷합니다. 그래서 한 번 반복할 때마다 오차에 $g'(p)$가 곱해지는 셈입니다. 절댓값이 $1$보다 작으면 오차가 줄고, 크면 늡니다. $g'(p) = 0$이면 일차항이 없으므로 다음 항인 제곱이나 더 높은 거듭제곱이 오차를 정하고, 이때 차수가 올라갑니다.

[[contraction-on-intervals|구간 위의 축소 사상]]은 구간 전체에서 도함수를 눌러 고정점의 존재와 수렴을 함께 줍니다. (2)는 고정점을 이미 알 때 그 한 점의 미분계수만으로 가까이의 반복열을 말합니다. 대신 $\delta$가 얼마나 작아야 하는지는 $g$에 따라 다르고, 멀리서 시작한 반복열에 대해서는 아무것도 말하지 않습니다.

(2)의 (ii)의 둘째 부등식은 $p$를 몰라도 오차를 어림하게 해 줍니다. 오른쪽은 이웃한 두 항의 차라서 셈하는 도중에 알 수 있습니다.

## 증명

:::idea
$g(t) - p$를 차분몫과 $t - p$의 곱으로 쓰면 (2), (4)가 나오고, $p$에서의 테일러 정리로 쓰면 (3)이 나옵니다. 반복열이 정의된다는 것은 $p$를 가운데 둔 닫힌구간이 $g$에 의해 자기 안으로 가는 것에서 나옵니다.
:::

:::hint
$|g'(p)| < k$이면 $p$ 가까이의 차분몫의 절댓값도 $k$보다 작습니다.
:::

:::hint
(4)에서는 $p$ 가까이에서 $|g(t) - p| \ge k|t - p|$인 $k > 1$을 잡고, 한 번도 $p$에 닿지 않는 반복열이 $p$로 수렴할 수 있는지 보세요.
:::

:::proof
**1의 증명.** (i) 두 반복열의 $n$번째 항이 같으면 $n + 1$번째 항도 같으므로 귀납으로 모든 항이 같다. $S = X$이면 바나흐 고정점 정리 항목에서 [[recursion-theorem|재귀 정리]]로 정한 수열이 조건을 만족한다. (ii) $g$를 $A$로 제한하면 $A$에서 $A$로의 함수이므로 재귀 정리에 의해 $A$의 수열 $(x_n)$이 있다. $A \subseteq S$이므로 이것이 $g$의 반복열이다. (iii) [[sequences-and-continuity|수열로 본 극한과 연속]]의 (2)에 의해 $x_{n+1} = g(x_n)$은 $g(p)$로 수렴하고, [[tail-of-a-sequence|수열의 꼬리]]의 (1)에 의해 $p$로도 수렴한다. 극한은 하나이므로 $g(p) = p$이다.

**2의 증명.** (i) $t \ne p$에서의 차분몫을 $q(t) = \dfrac{g(t) - p}{t - p}$라 하면 $q$는 $p$에서 $g'(p)$로 수렴하고, [[limit-laws-for-functions|함수의 극한의 사칙연산]]의 (7)에 의해 $|q|$는 $|g'(p)|$로 수렴한다. [[limits-of-functions-and-inequalities|함수의 극한과 부등식]]의 (1)에 의해 $|q(t)| < k$가 $p$ 가까이에서 성립한다. $I$가 열린집합이므로 $\delta > 0$을 $[p - \delta, p + \delta] \subseteq I$이고 $0 < |t - p| \le \delta$에서 $|q(t)| < k$이도록 작게 잡을 수 있다. $t = p$이면 부등식의 양쪽이 $0$이다.

(ii) $A = [p - \delta, p + \delta]$로 둔다. $t \in A$이면 $|g(t) - p| \le k|t - p| \le \delta$이므로 $g(t) \in A$이다. (1)의 (ii)에 의해 반복열이 정의되고 모든 항이 $A$에 든다. $|x_{n+1} - p| \le k|x_n - p|$이므로 적어도 일차로 수렴하고, 귀납으로 $|x_n - p| \le k^{n-1}|x_1 - p|$이다. 또
$$
\begin{aligned}
&|x_{n+1} - p| \le k|x_n - p| \\
&\quad \le k|x_n - x_{n+1}| + k|x_{n+1} - p|
\end{aligned}
$$
이므로 마지막 항을 옮기고 $1 - k > 0$으로 나누면 된다.

(iii) $x_n \ne p$이고 $(x_n)$이 $p$로 수렴하므로, 수열로 본 극한과 연속의 (1)을 $q$에 쓰면 $q(x_n)$은 $g'(p)$로 수렴한다. $q(x_n)$이 진술의 $n$번째 항이다.

**3의 증명.** $\varepsilon > 0$이라 하자. $g^{(m)}$이 $p$에서 연속이므로 $\delta > 0$이 있어 $[p - \delta, p + \delta] \subseteq I$이고 $|s - p| \le \delta$이면 $|g^{(m)}(s) - g^{(m)}(p)| \le \varepsilon$이다. $0 < |t - p| \le \delta$라 하자. [[taylor-theorem|테일러 정리]]의 (3)을 $n = m - 1$, $x_0 = p$로 쓰면, $1 \le j \le m - 1$에서 $g^{(j)}(p) = 0$이므로 $p$와 $t$ 사이의 $s$가 있어
$$
g(t) - p = \frac{g^{(m)}(s)}{m!}\,(t - p)^m
$$
이다. $|s - p| < \delta$이므로
$$
\left| \frac{g(t) - p}{(t - p)^m} - \frac{g^{(m)}(p)}{m!} \right| \le \frac{\varepsilon}{m!} \qquad (*)
$$
이다. (i) $\varepsilon = 1$로 두고 그때의 $\delta$와 $C = \dfrac{|g^{(m)}(p)| + 1}{m!}$을 쓴다. $t = p$이면 양쪽이 $0$이다. (ii) $m \ge 2$이므로 $g'(p) = 0$이고, (2)를 $k = 1/2$로 쓰면 앞 문장이 나온다. $p$로 수렴하는 반복열은 어느 번호부터 (i)의 $[p - \delta, p + \delta]$에 드므로 그 뒤로 $|x_{n+1} - p| \le C|x_n - p|^m$이다. (iii) $\varepsilon$마다 어느 번호부터 $0 < |x_n - p| \le \delta$이므로 $(*)$를 $t = x_n$에 쓴다.

**4의 증명.** $1 < k < |g'(p)|$인 $k$를 $k = \frac{1 + |g'(p)|}{2}$로 정한다. (2)의 (i)의 증명과 같이, $|q|$가 $p$에서 $|g'(p)| > k$로 수렴하므로 $\delta > 0$이 있어 $|t - p| \le \delta$이면 $t \in I$이고 $|g(t) - p| \ge k|t - p|$이다. $(x_n)$이 $p$로 수렴하므로 $n_0$이 있어 $n \ge n_0$이면 $|x_n - p| \le \delta$이다. $x_N = p$인 $N \ge n_0$이 있으면 $g(p) = p$이므로 그 뒤의 항은 모두 $p$이다. 그런 $N$이 없다고 하자. 그러면 $n \ge n_0$에서 $|x_{n+1} - p| \ge k|x_n - p| > |x_n - p|$이므로 $|x_n - p| \ge |x_{n_0} - p| > 0$이고, 이것은 $(x_n)$이 $p$로 수렴한다는 것과 어긋난다.

**5의 증명.** $g(0) = 0$, $g'(0) = 1$은 바로 나온다. $g(t) = t - t^3$이고 $0 < t < 1$이면 $g(t) = t(1 - t^2)$이므로 $0 < g(t) < t < 1$이다. (1)의 (ii)에 의해 반복열의 모든 항은 $0$과 $1$ 사이에 있고 $(x_n)$은 단조감소이다. [[monotone-convergence-theorem|단조수렴정리]]에 의해 수렴하고, (1)의 (iii)에 의해 극한 $L$은 $L = L - L^3$, 곧 $L = 0$이다. 비 $x_{n+1}/x_n = 1 - x_n^2$은 $1$로 수렴하므로, $C < 1$이 무엇이든 어느 번호부터 $x_{n+1} > Cx_n$이다. $g(t) = t + t^3$이면 $|g(t)| = |t|(1 + t^2)$이므로 $x_1 \ne 0$일 때 $|x_n| \ge |x_1| > 0$이다.
:::

## 예시와 반례

:::example[같은 방정식의 세 가지 반복]
$t^2 = 3$의 양의 해 $p = \sqrt{3}$은 다음 세 함수의 고정점입니다. 정의역은 모두 양수 전체의 집합입니다.

$g_1(t) = 3/t$는 $g_1'(p) = -1$입니다. $g_1(g_1(t)) = t$이므로 $x_1 \ne \sqrt{3}$이면 반복열은 두 값을 오가며 수렴하지 않습니다.

$g_2(t) = t - \frac{1}{4}(t^2 - 3)$은 $g_2'(p) = 1 - \frac{\sqrt{3}}{2}$이고 $0$과 $1$ 사이의 수입니다. (2)에 의해 $\sqrt{3}$ 가까이에서 시작하면 적어도 일차로 수렴합니다. $x_1 = 2$이면 $x_2 = 7/4$, $x_3 = 111/64$입니다.

$g_3(t) = \frac{1}{2}\bigl(t + \frac{3}{t}\bigr)$은 $g_3'(p) = \frac{1}{2}\bigl(1 - \frac{3}{p^2}\bigr) = 0$이므로 (3)에 의해 $\sqrt{3}$ 가까이에서 시작하면 적어도 이차로 수렴합니다. $x_1 = 2$이면 $x_2 = 7/4$, $x_3 = 97/56$입니다. $x_3 - \sqrt{3}$은 $g_2$에서 약 $0.0023$이고 $g_3$에서 약 $0.00009$입니다.
:::

:::example[밀어내는 고정점에 유한 번 만에 닿기]
$g(t) = t(3 - 2t)$는 $g(1) = 1$, $g(0) = 0$이고 $g'(0) = 3$입니다. $x_1 = 3/2$에서 시작하면 $x_2 = 0$이고 그 뒤로 모두 $0$입니다. 이 반복열은 $0$으로 수렴하지만 (4)가 말한 대로 유한 번 만에 닿은 것입니다. $|t| \le 1/2$이면 $|g(t)| = |t|\,|3 - 2t| \ge 2|t|$이므로, $0$이 아닌 채로 $0$ 가까이에 머무는 반복열은 없습니다.
:::

:::counterexample[정의역을 벗어나 정의되지 않는 반복열]
$I$가 열린구간 $(0, 3)$이고 $g(t) = 4t(1 - t)$라 합시다. $g(3/4) = 3/4$이므로 고정점이 있습니다. $x_1 = 2$에서 $g(2) = -8$은 $I$에 없으므로 반복열이 정의되지 않습니다. $x_1 = 1/2$에서도 $g(1/2) = 1$, $g(1) = 0$이고 $0$은 $I$에 없으므로 셋째 항에서 멈춥니다. 고정점의 존재만으로는 반복열이 정의된다고 할 수 없습니다.
:::

## 확인 질문

:::check[이웃한 항의 차로 멈출 때]
$g(t) = \dfrac{t}{2} + \dfrac{1}{t + 1}$은 $t \ge 0$에서 $g(t) \ge 0$이고 $g(1) = 1$입니다. $1$ 가까이의 반복열에서 $|g(t) - 1| \le \frac{1}{2}|t - 1|$을 확인하고, $|x_{n+1} - x_n| \le 10^{-6}$이면 $x_{n+1}$의 오차가 얼마 이하인지 답하세요.

---

$g(t) - 1 = \dfrac{t - 1}{2} - \dfrac{t - 1}{2(t + 1)} = \dfrac{t(t - 1)}{2(t + 1)}$이고, $t \ge 0$이면 $0 \le \dfrac{t}{t + 1} < 1$이므로 $|g(t) - 1| \le \frac{1}{2}|t - 1|$입니다. $k = 1/2$이면 $\dfrac{k}{1 - k} = 1$이므로 (2)의 (ii)에 의해 $|x_{n+1} - 1| \le |x_{n+1} - x_n| \le 10^{-6}$입니다.
:::

:::check[차수가 3인 반복]
$g(t) = \dfrac{t^3 + 3t}{3t^2 + 1}$은 $g(1) = 1$입니다. $1$로 수렴하는 $g$의 반복열이 적어도 삼차로 수렴함을 보이세요.

---

$g(t) - 1 = \dfrac{t^3 - 3t^2 + 3t - 1}{3t^2 + 1} = \dfrac{(t - 1)^3}{3t^2 + 1}$이고 분모는 $1$ 이상입니다. 따라서 모든 $t$에서 $|g(t) - 1| \le |t - 1|^3$이고, 이것이 $C = 1$인 적어도 삼차의 부등식입니다. (3)으로 보려면 이 식에서 $g'(1) = g''(1) = 0$을 읽으면 됩니다. 항이 $1$에 닿지 않으면 비 $(x_{n+1} - 1)/(x_n - 1)^3 = 1/(3x_n^2 + 1)$은 $1/4$로 수렴하고, (3)의 (iii)에 의해 이것이 $g^{(3)}(1)/3!$입니다.
:::

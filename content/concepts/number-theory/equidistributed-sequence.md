---
title: 법 1로 등분포인 수열
title_en: Sequences Equidistributed Modulo 1
aliases: [등분포, 법 1 등분포, 고르게 분포한 수열, equidistributed sequence, uniformly distributed modulo 1, equidistribution]
kind: definition
field: number-theory
msc: ["11K06"]
level: undergrad
summary: 실수열의 항에서 바닥을 뺀 수가 0 이상 1 미만의 어느 구간에나 그 길이만큼의 비율로 들어갈 때 법 1로 등분포라 한다. 한 점에 놓이는 항의 비율이 0 으로 간다는 것, 어느 구간에나 항이 무한히 많이 들어간다는 것, 연속인 1-주기 함수의 평균이 적분으로 간다는 것과 같은 말임을 증명한다. 정수나 상수를 더해도 등분포라는 것과, 바닥을 뺀 값이 유한 개뿐이면 등분포가 아니라는 것도 다룬다.
requires: [function, function-composition, mathematical-induction, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, archimedean-property, floor-function, sequence, limit-of-sequence, limit-is-unique, limit-of-sum-and-product, comparison-with-null-sequence, limits-preserve-inequalities, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, finite-sum-of-reals, linearity-and-order-of-finite-sums, finite-double-sum-of-reals, interval, real-valued-function, continuous-function, continuity-of-sum-and-product, composition-of-continuous-functions, continuity-agrees-with-analysis, continuity-of-complex-operations, dirichlet-function, riemann-integral, continuous-implies-integrable, additivity-of-the-integral, linearity-of-the-integral, monotonicity-of-the-integral, periodic-function, integral-of-periodic-function]
sources:
  - ref: planetmath-dynamical-systems
    loc: "uniformly distributed, 11K06-UniformlyDistributed.tex:38–51"
    checked: original
    note: "출처는 0 ≤ α < β ≤ 1 마다 α ≤ (u_n mod 1) < β 인 n ∈ [1..N] 의 개수를 Z(N, α, β) 로 쓰고, 그것을 N 으로 나눈 수의 극한이 언제나 β − α 일 때 'uniformly distributed modulo $1$' 이라 한다. 같은 항목의 별명 칸(16행)에 'equidistributed' 가 있다. 이 항목은 'u_n mod 1' 을 x_n − ⌊x_n⌋ 으로 쓴 같은 정의이다. 출처는 이어서(53–60행) 유한 측도공간과 집합족에 대한 꼴도 적는다. (1)–(6)의 증명은 이 사이트가 썼다."
  - ref: garaev-uniform-distribution
    loc: "1절 Introduction, p.1; 2절, p.4"
    checked: original
    note: "출처는 같은 개수를 F(N, x_n; α, β) 로 쓰고, 모든 0 ≤ α < β ≤ 1 에 걸친 |F/N − (β − α)| 의 상한이 0 으로 간다는 것을 정의로 삼는다. 이 항목의 정의는 구간마다 따로 극한을 말하는 꼴이고, 두 정의가 같은지는 이 항목에서 다루지 않는다. p.4 는 {x_n} − α 로 옮긴 수열의 개수를 세어 짧은 구간의 경우를 긴 구간의 경우로 바꾸는데, 상수를 더하는 (5)와 닿아 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수열은 [[sequence]], 극한은 [[limit-of-sequence]], [[limit-is-unique]], 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique]], 유한 합은 [[finite-sum-of-reals|실수의 유한 합]], 연속함수는 [[continuous-function]], $1$-주기는 [[periodic-function|주기함수]], $\int_0^1 u$는 [[riemann-integral]]의 것이다.

$(x_n)$을 실수열이라 하자. 자연수 $n$마다 $t_n = x_n - \lfloor x_n \rfloor$으로 쓴다. 바닥 함수의 (3)에 의해 $0 \le t_n < 1$이다. 자연수 $N$과 $0 \le a < b \le 1$인 실수 $a$, $b$에 대하여
$$
\begin{aligned}
Z(N; a, b) = |\{&n \in \mathbb{N} : n \le N, \\
&a \le t_n < b\}|
\end{aligned}
$$
로 둔다. 오른쪽은 $\{1, \dots, N\}$의 부분집합이므로 유한집합이다. 어느 수열의 것인지는 문맥으로 밝힌다.

**등분포.** $(x_n)$이 **법 $1$로 등분포**(equidistributed modulo $1$)라는 것은 정확히 $0 \le a < b \le 1$인 모든 실수 $a$, $b$에 대하여
$$
\lim_{N \to \infty} \frac{Z(N; a, b)}{N} = b - a
$$
일 때이다.

다음이 성립한다. 아래에서 $a$, $b$는 $0 \le a < b \le 1$인 실수이다.

1. (세기) $a \le t_n < b$이면 $e_n = 1$, 그렇지 않으면 $e_n = 0$으로 두면 $Z(N; a, b) = \sum_{n=1}^{N} e_n$이다. 모든 $N$에서 $Z(N; 0, 1) = N$이다. 따라서 등분포인지는 $b - a < 1$인 $a$, $b$에서만 확인하면 된다.
2. (한 점과 구간의 끝) $(x_n)$이 법 $1$로 등분포라 하자.
   - (i) $0 \le c < 1$이면 $t_n = c$이고 $n \le N$인 $n$의 개수를 $N$으로 나눈 수는 $N \to \infty$일 때 $0$으로 간다.
   - (ii) $Z(N; a, b)$의 조건 $a \le t_n < b$를 $a \le t_n \le b$, $a < t_n \le b$, $a < t_n < b$ 가운데 어느 것으로 바꾸어도, 개수를 $N$으로 나눈 수는 $b - a$로 간다.
3. (어느 구간에나 들어간다) $(x_n)$이 법 $1$로 등분포이면 $a \le t_n < b$인 자연수 $n$은 무한히 많다. 따라서 $0 \le y \le 1$인 모든 실수 $y$와 모든 양의 실수 $\varepsilon$에 대하여 $|t_n - y| < \varepsilon$인 자연수 $n$이 무한히 많다.
4. (연속함수의 평균) $(x_n)$이 법 $1$로 등분포인 것은 정확히, 연속인 모든 $1$-주기 실함수 $u : \mathbb{R} \to \mathbb{R}$에 대하여
   $$
   \lim_{N \to \infty} \frac{1}{N} \sum_{n=1}^{N} u(x_n) = \int_0^1 u
   $$
   일 때이다.
5. (바꾸어도 등분포) $(x_n)$이 법 $1$로 등분포이고 $(y_n)$이 실수열이라 하자.
   - (i) 자연수 $K$가 있어 $K$ 이상인 모든 자연수 $n$에서 $y_n - x_n$이 정수이면 $(y_n)$도 법 $1$로 등분포이다.
   - (ii) 실수 $c$에 대하여 $n$번째 항이 $x_n + c$인 수열도 법 $1$로 등분포이다.
6. (값이 유한 개뿐이면) $\{t_n : n \in \mathbb{N}\}$이 유한집합이면 $(x_n)$은 법 $1$로 등분포가 아니다. 특히 $\alpha$가 유리수이고 $\beta$가 실수이면 $n$번째 항이 $n\alpha + \beta$인 수열은 법 $1$로 등분포가 아니다.
:::

:::english
Sequences are as in the entry on sequences, limits as in the entries on the limit of a sequence and its uniqueness, and the floor $\lfloor x \rfloor$ is that of the floor function. The number of elements $|A|$, finite sums, continuous functions, the notion of a $1$-periodic function and $\int_0^1 u$ are as in the corresponding entries.

Let $(x_n)$ be a sequence of real numbers. For each natural number $n$ write $t_n = x_n - \lfloor x_n \rfloor$. By (3) of the floor function, $0 \le t_n < 1$. For a natural number $N$ and real numbers $a$, $b$ with $0 \le a < b \le 1$, put
$$
\begin{aligned}
Z(N; a, b) = |\{&n \in \mathbb{N} : n \le N, \\
&a \le t_n < b\}|.
\end{aligned}
$$
The set on the right is a subset of $\{1, \dots, N\}$, hence finite. The sequence meant is made clear by the context.

**Equidistribution.** The sequence $(x_n)$ is **equidistributed modulo $1$** exactly when, for all real numbers $a$, $b$ with $0 \le a < b \le 1$,
$$
\lim_{N \to \infty} \frac{Z(N; a, b)}{N} = b - a.
$$

The following hold. Below, $a$ and $b$ are real numbers with $0 \le a < b \le 1$.

1. (Counting) Put $e_n = 1$ if $a \le t_n < b$ and $e_n = 0$ otherwise. Then $Z(N; a, b) = \sum_{n=1}^{N} e_n$. For every $N$, $Z(N; 0, 1) = N$. Hence equidistribution needs to be checked only for $a$, $b$ with $b - a < 1$.
2. (Single points and endpoints) Let $(x_n)$ be equidistributed modulo $1$.
   - (i) If $0 \le c < 1$, then the number of $n \le N$ with $t_n = c$, divided by $N$, tends to $0$ as $N \to \infty$.
   - (ii) If the condition $a \le t_n < b$ in $Z(N; a, b)$ is replaced by any of $a \le t_n \le b$, $a < t_n \le b$, $a < t_n < b$, the number of such $n$ divided by $N$ still tends to $b - a$.
3. (Every interval is visited) If $(x_n)$ is equidistributed modulo $1$, there are infinitely many natural numbers $n$ with $a \le t_n < b$. Hence for every real $y$ with $0 \le y \le 1$ and every positive real $\varepsilon$ there are infinitely many natural numbers $n$ with $|t_n - y| < \varepsilon$.
4. (Averages of continuous functions) The sequence $(x_n)$ is equidistributed modulo $1$ exactly when, for every continuous $1$-periodic real function $u : \mathbb{R} \to \mathbb{R}$,
   $$
   \lim_{N \to \infty} \frac{1}{N} \sum_{n=1}^{N} u(x_n) = \int_0^1 u.
   $$
5. (Changes that keep equidistribution) Let $(x_n)$ be equidistributed modulo $1$ and let $(y_n)$ be a sequence of real numbers.
   - (i) If there is a natural number $K$ such that $y_n - x_n$ is an integer for every natural number $n \ge K$, then $(y_n)$ is equidistributed modulo $1$.
   - (ii) For a real number $c$, the sequence whose $n$th term is $x_n + c$ is equidistributed modulo $1$.
6. (Finitely many values) If $\{t_n : n \in \mathbb{N}\}$ is a finite set, then $(x_n)$ is not equidistributed modulo $1$. In particular, if $\alpha$ is rational and $\beta$ is real, the sequence whose $n$th term is $n\alpha + \beta$ is not equidistributed modulo $1$.
:::

## 직관

둘레가 $1$인 원에 실을 감는다고 생각합니다. 실수 $x$는 실의 길이이고, 한 바퀴를 넘은 부분을 떼어 낸 $x - \lfloor x \rfloor$이 원 위의 자리입니다. 수열의 항을 차례로 원 위에 찍을 때, 길이가 $0.1$인 호에는 찍은 점의 약 $10\%$가, 길이가 $0.37$인 호에는 약 $37\%$가 놓이고 그 비율이 갈수록 정확해지면 등분포입니다. 어느 호도 제 몫보다 많이도 적게도 받지 않습니다.

(3)은 등분포이면 점들이 어느 곳이나 빠뜨리지 않고 찾아간다는 것, 곧 $0$ 이상 $1$ 이하의 수 가까이에 언제나 점이 있다는 것입니다. 거꾸로는 되지 않습니다. 모든 구간을 찾아가면서도 어떤 구간에 오래 머무는 수열이 있을 수 있기 때문입니다. 등분포는 "찾아가는가"가 아니라 "얼마나 자주 찾아가는가"를 묻습니다.

(4)는 세는 일을 평균 내는 일로 바꿉니다. $Z(N; a, b)/N$은 구간 안에서 $1$, 밖에서 $0$인 함수의 평균이고, 그 적분이 $b - a$입니다. $b - a < 1$이면 이 함수는 구간의 끝에서 값이 뛰지만, 끝을 조금 비스듬하게 만든 사다리꼴 모양의 연속함수 둘로 위와 아래에서 끼울 수 있습니다. 그래서 연속함수의 평균만 알아도 개수의 비율을 압니다. 연속함수만 다루면 된다는 점이 다음 항목들에서 쓰입니다.

## 증명

:::idea
(4)가 중심이다. 등분포이면 연속함수를 폭이 $1/K$인 계단으로 바꾸어 계산하고, 거꾸로는 구간의 특성함수를 연속인 주기함수 둘 사이에 끼운다. 구간의 끝이 $0$이나 $1$이면 사다리꼴이 정수를 넘어 걸치는데, 처음부터 $1$-주기함수로 만들면 이 경우를 따로 다루지 않아도 된다. 길이가 $1$인 구간은 (1)로 끝난다.
:::

:::hint
(2)의 (i)은 $c$를 왼쪽 끝으로 하는 짧은 구간 $c \le t < d$의 비율로 누른다.
:::

:::hint
(4)의 "$\Leftarrow$"에서는 $q - p + 2\eta < 1$인 $p < q$와 $\eta > 0$에 대하여, $p$와 $q$ 사이에서 $1$이고 $p - \eta$와 $q + \eta$에서 $0$까지 곧게 내려가는 연속인 $1$-주기함수를 만든다. 위에서 누를 때는 $p = a$, $q = b$로, 아래에서 누를 때는 $p = a + \eta$, $q = b - \eta$로 둔다.
:::

:::hint
(5)의 (ii)는 (4)로 옮긴다. $u(x + c)$도 $x$에 대하여 연속인 $1$-주기함수이고 한 주기의 적분이 같다.
:::

:::proof
**(1)** $N$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $N = 0$이면 집합은 공집합이고 합은 빈 합이라 둘 다 $0$이다. $\{n : n \le N + 1,\ a \le t_n < b\}$는 $\{n : n \le N,\ a \le t_n < b\}$에 $e_{N+1} = 1$이면 $N + 1$을 더한 것이고 $e_{N+1} = 0$이면 그대로이므로, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 개수는 $e_{N+1}$만큼 늘어난다. 합도 그렇다. 모든 $n$에서 $0 \le t_n < 1$이므로 $Z(N; 0, 1) = N$이고, $a = 0$, $b = 1$이면 $Z(N; a, b)/N = 1 = b - a$이다. $0 \le a < b \le 1$이고 $b - a = 1$인 것은 $a = 0$, $b = 1$뿐이므로 나머지 주장을 얻는다.

**(2)** (i) $D_c(N)$을 $n \le N$이고 $t_n = c$인 $n$의 개수라 하자. $\varepsilon > 0$이라 하고 $c < d \le 1$이고 $d - c < \varepsilon$인 $d$를 잡는다. $t_n = c$이면 $c \le t_n < d$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $0 \le D_c(N) \le Z(N; c, d)$이다. $Z(N; c, d)/N$은 $d - c$로 가고 $d - c < \varepsilon$이므로 $N$이 크면 $0 \le D_c(N)/N < \varepsilon$이다.

(ii) $b = 1$이면 $t_n = b$인 $n$은 없고, $b < 1$이면 $t_n = b$이고 $n \le N$인 $n$의 개수를 $N$으로 나눈 수는 (i)에 의해 $0$으로 간다. $a < b \le 1$이므로 $0 \le a < 1$이고, $t_n = a$인 $n$에 대해서도 같다. 세 조건으로 센 개수는 각각 $Z(N; a, b)$에 $t_n = b$인 것의 개수를 더한 것, 거기서 $t_n = a$인 것의 개수를 뺀 것, $Z(N; a, b)$에서 $t_n = a$인 것의 개수를 뺀 것이다(서로소인 합집합의 원소의 개수의 (1), (2)). [[limit-of-sum-and-product|극한의 사칙연산]]의 (1), (2)에 의해 $N$으로 나눈 극한은 모두 $b - a$이다.

**(3)** $a \le t_n < b$인 $n$이 유한 개, 곧 $C$개뿐이라 하자. 모든 $N$에서 $0 \le Z(N; a, b)/N \le C/N$이므로 이 비율은 $0$으로 간다. 등분포이면 극한은 $b - a > 0$이므로 극한이 하나뿐이라는 것에 어긋난다.

$0 \le y \le 1$이고 $\varepsilon > 0$이라 하자. $a = \max\{0, y - \varepsilon/2\}$, $b = \min\{1, y + \varepsilon/2\}$로 두면 $0 \le a \le y \le b \le 1$이다. $a = y$이면 $y = 0$이고 $b > 0$이므로, 어느 경우에나 $a < b$이다. $a \le t_n < b$이면 $|t_n - y| \le \varepsilon/2 < \varepsilon$이고, 그런 $n$은 무한히 많다.

**(4)의 "$\Rightarrow$".** $(x_n)$이 등분포이고 $u$가 연속인 $1$-주기 실함수라 하자. $\lfloor x_n \rfloor$은 정수이므로 [[periodic-function|주기함수]]의 (2)에 의해 $u(x_n) = u(t_n)$이다. $\varepsilon > 0$이라 하자. 주기함수의 (7)에 의해 $\delta > 0$이 있어 $|x - y| < \delta$이면 $|u(x) - u(y)| < \varepsilon$이다. $1/K < \delta$인 자연수 $K$를 잡고, $1 \le j \le K$인 정수 $j$마다 $(j - 1)/K \le t_n < j/K$이면 $e_{n,j} = 1$, 아니면 $e_{n,j} = 0$으로 둔다. $0 \le t_n < 1$이므로 $n$마다 $e_{n,j} = 1$인 $j$는 $j = \lfloor K t_n \rfloor + 1$ 하나뿐이다. 그 $j$에서 $|t_n - j/K| \le 1/K < \delta$이므로
$$
\Bigl| u(x_n) - \sum_{j=1}^{K} u(j/K)\, e_{n,j} \Bigr| < \varepsilon
$$
이다. $Z_j(N) = Z(N; (j-1)/K, j/K)$로 쓰자. $n = 1, \dots, N$에 대하여 더하고 [[finite-double-sum-of-reals|이중 합의 순서 바꾸기]]와 (1)을 쓴 뒤 $N$으로 나누면
$$
\begin{aligned}
\Bigl| &\frac{1}{N} \sum_{n=1}^{N} u(x_n) \\
&- \sum_{j=1}^{K} u(j/K)\, \frac{Z_j(N)}{N} \Bigr| \le \varepsilon
\end{aligned}
$$
이다. 한편 $[(j-1)/K, j/K]$의 모든 $x$에서 $|u(x) - u(j/K)| < \varepsilon$이므로, 이 구간 위의 적분은 $u(j/K)/K$와의 차가 $\varepsilon/K$ 이하이다([[monotonicity-of-the-integral|적분의 단조성]]의 (3)). $j$에 대하여 더하면 [[additivity-of-the-integral|적분의 구간 덧셈]]의 (3)에 의해
$$
\Bigl| \int_0^1 u - \sum_{j=1}^{K} \frac{u(j/K)}{K} \Bigr| \le \varepsilon
$$
이다. 등분포이므로 $j$마다 $Z_j(N)/N$은 $1/K$로 가고, $K$는 고정되어 있으므로 극한의 사칙연산의 (1), (5)를 $K$번 써서 $\sum_{j=1}^{K} u(j/K) Z_j(N)/N$은 $\sum_{j=1}^{K} u(j/K)/K$로 간다. 그래서 $N$이 크면 두 합의 차는 $\varepsilon$보다 작고, 이때 $u(x_n)$의 평균과 $\int_0^1 u$의 차는 $3\varepsilon$보다 작다. $\varepsilon$은 아무 양수여도 되었으므로 평균은 $\int_0^1 u$로 간다.

**사다리꼴 함수.** 실수 $p < q$와 $\eta > 0$이 $q - p + 2\eta < 1$을 만족한다고 하자. $\kappa(s) = \frac{1}{2}(|s| - |s - 1| + 1)$로 두면 $\kappa$는 연속함수이고, $s \le 0$이면 $\kappa(s) = 0$, $0 \le s \le 1$이면 $\kappa(s) = s$, $1 \le s$이면 $\kappa(s) = 1$이다. $m = (p + q)/2$, $h = (q - p)/2$로 두고 $J = [p - \eta, p - \eta + 1]$의 $x$에서
$$
g_0(x) = \kappa\Bigl(\frac{h + \eta - |x - m|}{\eta}\Bigr)
$$
로 정한다. $g_0$는 연속이고 값은 $0$ 이상 $1$ 이하이다. $|x - m| \le h$이면, 곧 $p \le x \le q$이면 $g_0(x) = 1$이고, $|x - m| \ge h + \eta$이면 $g_0(x) = 0$이다. $J$의 왼쪽 끝에서는 $|x - m| = h + \eta$이고, 오른쪽 끝은 $q + \eta$보다 크므로 $|x - m| > h + \eta$이다. 그래서 두 끝에서 $g_0$의 값은 $0$으로 같고, 주기함수의 (4)와 (5)에 의해 $g_0$의 $1$-주기적 연장 $T_{p,q,\eta} : \mathbb{R} \to \mathbb{R}$는 연속이며 $J$에서 $g_0$와 같다. (주기함수의 (5)는 복소수값 함수에 대한 것이므로 $\iota \circ g_0$에 쓰고 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (1)로 실수부를 읽는다. 두 뜻의 연속은 [[continuity-agrees-with-analysis]]의 (2), (3)에 의해 같다.) [[integral-of-periodic-function|주기함수의 적분]]의 (1), (5)에 의해 $\int_0^1 T_{p,q,\eta} = \int_J g_0$이다. $g_0$는 $[p, q]$에서 $1$, $[q + \eta, p - \eta + 1]$에서 $0$이고 어디서나 $0$ 이상 $1$ 이하이므로
$$
q - p \le \int_0^1 T_{p,q,\eta} \le q - p + 2\eta
$$
이다.

**(4)의 "$\Leftarrow$".** 모든 연속인 $1$-주기 실함수에서 평균이 적분으로 간다고 하자. (1)에 의해 $0 < b - a < 1$이라 해도 된다. $\varepsilon > 0$이라 하고, $2\eta$가 $b - a$, $1 - (b - a)$, $\varepsilon$ 셋보다 모두 작은 $\eta > 0$을 잡는다. $u_+ = T_{a,b,\eta}$, $u_- = T_{a + \eta,\, b - \eta,\, \eta}$로 둔다. 앞의 것은 $(b - a) + 2\eta < 1$이고, 뒤의 것은 $a + \eta < b - \eta$이고 $(b - a - 2\eta) + 2\eta = b - a < 1$이라 정해진다. $e_n$을 (1)의 것이라 하고, 모든 $n$에서
$$
u_-(x_n) \le e_n \le u_+(x_n)
$$
임을 보인다. 두 함수는 $1$-주기이므로 $x_n$을 $t_n$으로 바꾸어도 된다.

$e_n = 1$이라 하자. $u_-(t_n) \le 1$이므로 왼쪽 부등식은 성립한다. $a \le t_n < b$이고 $b < a - \eta + 1$이므로 $t_n$은 $u_+$를 만든 구간 $[a - \eta, a - \eta + 1]$에 들고, $a \le t_n \le b$이므로 $u_+(t_n) = 1$이다.

$e_n = 0$이라 하자. $0 \le u_+(t_n)$이므로 오른쪽 부등식은 성립한다. $u_-(t_n) \ne 0$이라 가정하자. $u_-$를 만든 구간은 $[a, a + 1]$이다. 주기함수의 (4)에 의해 $a \le t_n - k < a + 1$인 정수 $k$가 있고 $u_-(t_n) = u_-(t_n - k)$는 $g_0$의 $t_n - k$에서의 값이다. 이것이 $0$이 아니므로 $t_n - k$와 $(a + b)/2$의 거리는 $(b - a)/2$보다 작고, 곧 $a < t_n - k < b$이다. $0 \le a$이고 $b \le 1$이므로 $0 < t_n - k < 1$이고, $0 \le t_n < 1$과 함께 $|k| < 1$, 곧 $k = 0$이다. 그러면 $a < t_n < b$이므로 $e_n = 1$이 되어 어긋난다. 따라서 $u_-(t_n) = 0$이다.

(1)로 더하면
$$
\begin{aligned}
\frac{1}{N} \sum_{n=1}^{N} u_-(x_n) &\le \frac{Z(N; a, b)}{N} \\
&\le \frac{1}{N} \sum_{n=1}^{N} u_+(x_n)
\end{aligned}
$$
이다. 왼쪽은 $\int_0^1 u_- \ge b - a - 2\eta > b - a - \varepsilon$으로, 오른쪽은 $\int_0^1 u_+ \le b - a + 2\eta < b - a + \varepsilon$으로 간다. 그래서 $N$이 크면 $b - a - \varepsilon < Z(N; a, b)/N < b - a + \varepsilon$이다.

**(5)** (i) $n \ge K$이면 $y_n = x_n + k_n$인 정수 $k_n$이 있으므로 바닥 함수의 (2)에 의해 $y_n - \lfloor y_n \rfloor = t_n$이다. 그래서 $(x_n)$의 $Z(N; a, b)$와 $(y_n)$의 것은 많아야 $K$만큼 다르고, $N$으로 나눈 차는 $K/N$ 이하라 $0$으로 간다.

(ii) $u$를 연속인 $1$-주기 실함수라 하고 $v(x) = u(x + c)$로 두면 $v$도 연속이고 주기함수의 (3)에 의해 $1$-주기이다. (4)의 "$\Rightarrow$"에 의해 $u(x_n + c) = v(x_n)$의 평균은 $\int_0^1 v$로 가고, 주기함수의 적분의 (3), (5)에 의해 $\int_0^1 v = \int_0^1 u$이다. $u$는 아무것이나 잡았으므로 (4)의 "$\Leftarrow$"에 의해 $n$번째 항이 $x_n + c$인 수열은 등분포이다.

**(6)** $\{t_n : n \in \mathbb{N}\}$의 서로 다른 원소가 $c_1, \dots, c_q$라 하자. 모두 $0$ 이상 $1$ 미만이고, 자연수 $n \le N$마다 $t_n$은 이 가운데 꼭 하나이므로 (2)의 증명의 기호로 $N = \sum_{j=1}^{q} D_{c_j}(N)$이다. $(x_n)$이 등분포이면 (2)의 (i)에 의해 $D_{c_j}(N)/N$은 $j$마다 $0$으로 가므로 $1 = \sum_{j=1}^{q} D_{c_j}(N)/N$도 $0$으로 가야 하는데, 이것은 거짓이다.

$\alpha = p/q$이고 $p$는 정수, $q$는 자연수라 하자(유리수는 이렇게 쓸 수 있다). $x_n = n\alpha + \beta$이면 $x_{n+q} = x_n + p$이므로 바닥 함수의 (2)에 의해 $t_{n+q} = t_n$이다. 그래서 $t_n$은 $t_1, \dots, t_q$ 가운데 하나이고, 앞의 결과를 쓸 수 있다.
:::

## 예시와 반례

:::example[분모를 하나씩 늘려 가는 수열]
$0$; $0, \frac{1}{2}$; $0, \frac{1}{3}, \frac{2}{3}$; $0, \frac{1}{4}, \frac{2}{4}, \frac{3}{4}$; …을 이어 붙인 수열은 법 $1$로 등분포입니다. $m$번째 묶음은 $\frac{0}{m}, \dots, \frac{m-1}{m}$의 $m$개입니다.

$0 \le a < b \le 1$이라 합시다. $m$번째 묶음에서 $a \le \frac{j}{m} < b$인 $j$는 $ma \le j < mb$인 정수 $j$이고(이런 $j$는 저절로 $0$ 이상 $m$ 미만입니다), 그 개수와 $m(b - a)$의 차는 $1$보다 작습니다. $N$번째 항이 $(M + 1)$번째 묶음의 $r$번째 항이라 하면 $N = \frac{M(M+1)}{2} + r$, $1 \le r \le M + 1$입니다. 다 찬 $M$개의 묶음이 만드는 차는 모두 합쳐 $M$ 이하이고, 마지막 $r$개가 만드는 차는 $r \le M + 1$ 이하입니다. 그래서 $M \ge 1$이면
$$
\begin{aligned}
&\Bigl| \frac{Z(N; a, b)}{N} - (b - a) \Bigr| \\
&\quad \le \frac{2M + 1}{N} \le \frac{2(2M + 1)}{M(M + 1)} \\
&\quad \le \frac{4}{M}
\end{aligned}
$$
이고, $N$이 커지면 $M$도 한없이 커지므로 이 수는 $0$으로 갑니다.
:::

:::counterexample[두 점을 번갈아 찾는 수열]
$x_n = n/2$이면 $t_n$은 $\frac{1}{2}, 0, \frac{1}{2}, 0, \dots$입니다. 구간 $0 \le t < \frac{1}{2}$에서는 $Z(N; 0, \frac{1}{2})/N$이 구간의 길이 $\frac{1}{2}$로 갑니다. 그러나 길이가 그 절반인 $0 \le t < \frac{1}{4}$에서도 비율은 여전히 $\frac{1}{2}$로 가고, 이것은 $\frac{1}{4}$이 아닙니다. 구간 몇 개에서 비율이 맞는 것만으로는 등분포가 아닙니다. (6)이 말하는 대로입니다.
:::

:::counterexample[유리수에서 1인 함수의 평균]
(4)에서 $u$가 연속이라는 가정을 빼면 어떤 일이 생기는지 봅시다. 유리수에서 $1$, 무리수에서 $0$인 함수 $u : \mathbb{R} \to \mathbb{R}$는 $1$-주기입니다. 앞의 예시의 수열은 등분포이고 항이 모두 유리수이므로 $u(x_n)$의 평균은 늘 $1$입니다. 그러나 $u$의 $[0, 1]$로의 제한은 [[dirichlet-function|디리클레 함수]]이고 리만 적분가능하지 않으므로 $\int_0^1 u$가 정해지지 않습니다. (4)의 등식은 뜻조차 갖지 못합니다.
:::

## 확인 질문

:::check[등분포인 수열에서 $t_n = 0$인 항이 무한히 많을 수 있을까?]
있습니다. 예시의 '분모를 하나씩 늘려 가는 수열'에서는 묶음마다 첫 항이 $0$이므로 $t_n = 0$인 $n$이 무한히 많습니다. (2)의 (i)이 말하는 것은 그런 $n$이 드물다는 것입니다. 실제로 이 수열의 처음 $\frac{M(M+1)}{2}$개의 항 가운데 $0$은 $M$개이고, 비율 $\frac{2}{M + 1}$은 $0$으로 갑니다.
:::

:::check[$0 \le x_n < 1$인 수열 $(x_n)$이 등분포이면, $n$번째 항이 $x_n/2$인 수열도 등분포일까?]
아닙니다. $0 \le x_n/2 < \frac{1}{2}$이므로 이 수열에서 $t_n = x_n/2$이고, $\frac{1}{2} \le t_n < 1$인 $n$은 하나도 없습니다. 그래서 $Z(N; \frac{1}{2}, 1)/N$은 늘 $0$이고 $\frac{1}{2}$로 가지 않습니다. 반대로 상수를 더한 수열 $x_n + c$는 (5)의 (ii)에 의해 등분포입니다.
:::

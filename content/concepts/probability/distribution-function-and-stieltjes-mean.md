---
title: 분포함수와 그에 대한 평균
title_en: "Distribution Functions and the Mean with Respect to Them"
aliases: ["분포함수의 불연속점", "분포함수에 대한 평균", "리만–스틸체스 합", "distribution function", "mean with respect to a distribution function", "Riemann–Stieltjes sum"]
kind: definition
field: probability
msc: ["60E05", "26A42"]
level: grad
summary: "분포함수 F 와 유계 연속함수 f 에 대하여 f 의 F 에 대한 평균을 격자 위의 합의 극한으로 정한다. 확률변수가 주어져 있지 않아도 뜻이 있고, 주어져 있으면 기댓값과 같다. 분포함수의 불연속점이 가산이라는 것과 평균이 분포함수를 정한다는 것을 증명한다."
requires: [law-of-a-random-variable, probability-space, bounded-function, continuous-function, derivative-and-monotonicity, upper-bound-and-supremum, finite-sum-of-reals, limit-of-sequence, cauchy-sequence, limits-of-monotone-functions, monotone-functions-and-continuity, countable-union-of-enumerated-sets, null-set-of-reals, continuous-on-closed-interval-is-uniformly-continuous, continuity-of-parameter-integral, continuous-function-on-a-rectangle, uniform-riemann-sums, riemann-integral, linearity-of-the-measure-integral, standard-normal-cumulative-function, normal-mean-of-bounded-continuous-function, indicator-function, rationals-are-countable]
proof: full
sources:
  - ref: mathlib4-measure-theoretic-probability
    loc: "MeasureTheory/Measure/Stieltjes.lean:112, 270, 544"
    checked: original
    note: "출처는 오른쪽 연속인 단조함수를 구조로 정하고(112행), 왼쪽 극한과 값이 다른 점이 가산이라는 것(270행)과 그 함수가 정하는 측도에서 반열린구간의 측도가 두 끝의 값의 차라는 것(544행)을 보인다. 이 항목은 측도를 만들지 않고 같은 차를 무게로 쓰는 유한 합의 극한만 쓴다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "Definition 3.3.7 (p.41)"
    checked: original
    note: "출처는 분포함수를 확률변수 없이 그 자체로 다루는 수렴을 여기서 정한다. 이 항목의 평균은 그런 분포함수에 쓰려고 정한 것이다."
  - ref: guney-theory-of-statistics
    loc: "2.2절 Theorem 2.8, Corollary 2.10, Proposition 2.11 (p.10)"
    checked: original
    note: "출처는 분포함수의 불연속점이 많아야 가산이라는 것을, 뛰는 크기가 1/k 보다 큰 점의 개수를 세어 보인다. (1)의 (ii)와 같은 길이다. Theorem 2.8 은 세 조건을 만족하는 함수가 모두 어떤 확률변수의 분포함수라는 것까지 적으며 (0, 1) 위의 르베그 측도를 쓴다. 이 항목의 평균은 그런 확률변수가 있는지 묻지 않는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
분포함수, 확률변수 $X$의 $F_X$는 [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 것이고, 확률변수와 $\mathbb{E}$는 [[probability-space|확률공간과 확률변수]]의 것이다. 유계는 [[bounded-function|유계인 함수]], 연속은 [[continuous-function|연속함수]]의 것이며, 유한 합은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다. 아래에서 $F$, $G$는 분포함수이고, 유계 연속함수는 모두 $\mathbb{R}$에서 $\mathbb{R}$로의 함수이다. 실수 $x$에서
$$
F(x-) = \sup\{F(s) : s < x\}
$$
로 쓴다.

**분포함수에 대한 평균.** $f$가 유계 연속함수라 하자. 자연수 $N$에 대하여 $s_j = -N + j\,2^{-N}$($0 \le j \le 2N \cdot 2^N$)으로 두고
$$
\begin{aligned}
&S_N(f) = \sum_{j=1}^{2N \cdot 2^N} f(s_j) \\
&\qquad \cdot \bigl(F(s_j) - F(s_{j-1})\bigr)
\end{aligned}
$$
이라 하자. 아래 (2)의 (i)에 의해 수열 $(S_N(f))$는 수렴한다. 그 극한을 $f$의 **$F$에 대한 평균**(mean with respect to $F$)이라 하고 $I_F(f)$로 쓴다. 이 정의는 $F$를 분포함수로 갖는 확률변수가 있는지 묻지 않는다.

다음이 성립한다. 아래에서 $f$, $g$는 유계 연속함수이고, 실수 $M \ge 0$은 모든 $x$에서 $|f(x)| \le M$을 만족한다.

1. (불연속점)
   - (i) $F$가 $x$에서 연속인 것은 정확히 $F(x-) = F(x)$일 때이다.
   - (ii) 자연수 $k$에 대하여 $F(x) - F(x-) \ge 1/k$인 $x$는 $k$개를 넘지 않는다. $F$의 불연속점 전체의 집합은 가산이다.
   - (iii) $F_1, \dots, F_m$이 분포함수이고 $a < b$이면, $a < x < b$이고 $F_1, \dots, F_m$이 모두 연속인 점 $x$가 있다.
2. (격자로 어림하기)
   - (i) $(S_N(f))$는 수렴한다.
   - (ii) $a = s_0 < s_1 < \dots < s_r = b$이고 $\varepsilon \ge 0$이며, $1 \le i \le r$이고 $s_{i-1} \le x \le s_i$이면 늘 $|f(x) - f(s_i)| \le \varepsilon$이라 하자. 그러면
     $$
     \begin{aligned}
     &\Bigl|I_F(f) - \sum_{i=1}^{r} f(s_i) \\
     &\qquad \cdot \bigl(F(s_i) - F(s_{i-1})\bigr)\Bigr| \\
     &\quad \le \varepsilon \\
     &\quad + M\bigl(F(a) + 1 - F(b)\bigr)
     \end{aligned}
     $$
     이다.
   - (iii) $a < b$이고 $\varepsilon > 0$이면 $\delta > 0$이 있어, $a = s_0 < \dots < s_r = b$이고 이웃한 두 점의 간격이 모두 $\delta$보다 작으면 (ii)의 가정이 성립한다.
3. (평균의 성질)
   - (i) $c$, $d$가 실수이면 $I_F(cf + dg) = c\,I_F(f) + d\,I_F(g)$이다. 값이 $c$인 상수함수의 평균은 $c$이다. 모든 $x$에서 $f(x) \le g(x)$이면 $I_F(f) \le I_F(g)$이다. 특히 $|I_F(f)| \le M$이다.
   - (ii) $|f| \le K$, $|g| \le K$이고 $a < b$이며 $a \le x \le b$인 모든 $x$에서 $|f(x) - g(x)| \le \eta$이면
     $$
     \begin{aligned}
     &|I_F(f) - I_F(g)| \\
     &\quad \le \eta \\
     &\quad + 2K\bigl(F(a) + 1 \\
     &\qquad\quad - F(b)\bigr)
     \end{aligned}
     $$
     이다.
   - (iii) $(f_n)$이 유계 연속함수의 열이고 모든 $n$에서 $|f_n| \le K$이며, 모든 $a < b$에서 $(f_n)$이 $[a, b]$ 위에서 $f$로 고르게 수렴하면 $(I_F(f_n))$은 $I_F(f)$로 수렴한다.
   - (iv) $c > 0$이고 $d$가 실수이면 $G(x) = F((x - d)/c)$로 정한 $G$는 분포함수이고, $I_G(f)$는 $x$에서의 값이 $f(cx + d)$인 함수의 $F$에 대한 평균이다.
   - (v) (적분과 순서 바꾸기) $\alpha < \beta$이고 $h : [\alpha, \beta] \times \mathbb{R} \to \mathbb{R}$가 유계이며 모든 $a < b$에서 $[\alpha, \beta] \times [a, b]$ 위의 [[continuous-function-on-a-rectangle|연속함수]]라 하자. $x$에서의 값이 $h(t, x)$인 함수를 $h_t$로, $\int_\alpha^\beta h(t, x)\,dt$인 함수를 $H$로 쓰면, $t$에서의 값이 $I_F(h_t)$인 함수는 $[\alpha, \beta]$ 위에서 연속이고 $H$는 유계 연속함수이며
     $$
     \int_\alpha^\beta I_F(h_t)\,dt = I_F(H)
     $$
     이다.
4. (분포함수와의 비교) 모든 $x$에서 $0 \le f(x) \le 1$이라 하자.
   - (i) $x \le a$인 모든 $x$에서 $f(x) = 1$이면 $F(a) \le I_F(f)$이다. $x \ge b$인 모든 $x$에서 $f(x) = 0$이면 $I_F(f) \le F(b)$이다.
   - (ii) $a < b$이고 $a \le x \le b$인 모든 $x$에서 $f(x) = 1$이면 $F(b) - F(a) \le I_F(f)$이다. $a < b$이고 $a < x < b$가 아닌 모든 $x$에서 $f(x) = 0$이면 $I_F(f) \le F(b) - F(a)$이다.
   - (iii) 어떤 유계인 구간 밖에서 $0$인 모든 연속함수 $u$에서 $I_F(u) = I_G(u)$이면 $F = G$이다.
5. (기댓값과의 일치)
   - (i) 확률변수 $X$가 $F_X = F$를 만족하면 $I_F(f) = \mathbb{E}(f(X))$이다.
   - (ii) [[standard-normal-cumulative-function|표준정규 누적함수]] $\Phi$는 분포함수이고, $I_\Phi(f)$는 [[normal-mean-of-bounded-continuous-function|표준정규 밀도로 잰 평균]] $\int f\varphi$와 같다.
:::

:::english
Let $F$, $G$ be distribution functions, and let bounded continuous functions be functions from $\mathbb{R}$ to $\mathbb{R}$. Write $F(x-) = \sup\{F(s) : s < x\}$. For a bounded continuous $f$ and a natural number $N$ put $s_j = -N + j\,2^{-N}$ for $0 \le j \le 2N \cdot 2^N$ and $S_N(f) = \sum_{j=1}^{2N \cdot 2^N} f(s_j)(F(s_j) - F(s_{j-1}))$. By (2)(i) below the sequence $(S_N(f))$ converges; its limit $I_F(f)$ is the **mean with respect to $F$** of $f$. The definition does not ask whether a random variable with distribution function $F$ exists. Let $f$, $g$ be bounded continuous with $|f| \le M$, $M \ge 0$.

1. (i) $F$ is continuous at $x$ if and only if $F(x-) = F(x)$. (ii) At most $k$ points $x$ satisfy $F(x) - F(x-) \ge 1/k$; the set of discontinuities of $F$ is countable. (iii) If $F_1, \dots, F_m$ are distribution functions and $a < b$, some $x$ with $a < x < b$ is a point of continuity of all of them.
2. (i) $(S_N(f))$ converges. (ii) If $a = s_0 < s_1 < \dots < s_r = b$, $\varepsilon \ge 0$ and $|f(x) - f(s_i)| \le \varepsilon$ whenever $1 \le i \le r$ and $s_{i-1} \le x \le s_i$, then $|I_F(f) - \sum_{i=1}^{r} f(s_i)(F(s_i) - F(s_{i-1}))| \le \varepsilon + M(F(a) + 1 - F(b))$. (iii) For $a < b$ and $\varepsilon > 0$ there is $\delta > 0$ such that the hypothesis of (ii) holds for every grid $a = s_0 < \dots < s_r = b$ all of whose gaps are less than $\delta$.
3. (i) For real $c$, $d$, $I_F(cf + dg) = c\,I_F(f) + d\,I_F(g)$; the mean of the constant function $c$ is $c$; $f \le g$ implies $I_F(f) \le I_F(g)$; in particular $|I_F(f)| \le M$. (ii) If $|f| \le K$, $|g| \le K$, $a < b$ and $|f(x) - g(x)| \le \eta$ for $a \le x \le b$, then $|I_F(f) - I_F(g)| \le \eta + 2K(F(a) + 1 - F(b))$. (iii) If $(f_n)$ is a sequence of bounded continuous functions with $|f_n| \le K$ for all $n$, converging to $f$ uniformly on $[a, b]$ for all $a < b$, then $(I_F(f_n))$ converges to $I_F(f)$. (iv) If $c > 0$ and $d$ is real, then $G(x) = F((x - d)/c)$ is a distribution function and $I_G(f)$ is the mean with respect to $F$ of the function with value $f(cx + d)$ at $x$. (v) Let $\alpha < \beta$ and let $h : [\alpha, \beta] \times \mathbb{R} \to \mathbb{R}$ be bounded and continuous on $[\alpha, \beta] \times [a, b]$ for all $a < b$. Write $h_t$ for the function with value $h(t, x)$ at $x$ and $H$ for the function with value $\int_\alpha^\beta h(t, x)\,dt$ at $x$. Then $I_F(h_t)$ is continuous in $t$ on $[\alpha, \beta]$, $H$ is bounded and continuous, and $\int_\alpha^\beta I_F(h_t)\,dt = I_F(H)$.
4. Let $0 \le f(x) \le 1$ for all $x$. (i) If $f(x) = 1$ for all $x \le a$, then $F(a) \le I_F(f)$. If $f(x) = 0$ for all $x \ge b$, then $I_F(f) \le F(b)$. (ii) If $a < b$ and $f(x) = 1$ for $a \le x \le b$, then $F(b) - F(a) \le I_F(f)$. If $a < b$ and $f(x) = 0$ for all $x$ not satisfying $a < x < b$, then $I_F(f) \le F(b) - F(a)$. (iii) If $I_F(u) = I_G(u)$ for every continuous $u$ that is $0$ outside some bounded interval, then $F = G$.
5. (i) If a random variable $X$ satisfies $F_X = F$, then $I_F(f) = \mathbb{E}(f(X))$. (ii) The standard normal cumulative function $\Phi$ is a distribution function, and $I_\Phi(f)$ equals the mean $\int f\varphi$ of $f$ against the standard normal density.
:::

## 직관

분포함수 $F$는 무게 $1$을 수직선에 나누어 놓은 모습을 적은 것으로 볼 수 있습니다. 구간 $(s, t]$에 놓인 무게가 $F(t) - F(s)$입니다. 함수 $f$의 평균을 구하려면 수직선을 잘게 자르고, 조각마다 $f$의 값 하나에 그 조각의 무게를 곱해 더하면 됩니다. 조각 안에서 $f$가 거의 변하지 않으면 조각 안의 어느 값을 쓰든 결과는 비슷합니다. 아주 먼 곳에 놓인 무게는 작으므로 유한한 범위만 잘라도 됩니다. (2)의 (ii)의 두 항이 바로 이 두 오차입니다.

확률변수가 이미 있으면 이것은 기댓값과 같아서 새로울 것이 없습니다. 그러나 분포함수의 열의 극한을 다룰 때에는 극한으로 나온 함수를 분포함수로 갖는 확률변수가 손에 없습니다. 그래서 $F$만으로 평균을 정해 둡니다.

분포함수는 뛸 수 있습니다. 하지만 전체 무게가 $1$이니 $1/2$ 이상 뛰는 곳은 두 곳을 넘지 않고, $1/3$ 이상 뛰는 곳은 세 곳을 넘지 않습니다. 그래서 뛰는 곳은 다 모아도 가산이고, 어느 구간에나 뛰지 않는 점이 남습니다.

## 증명

:::idea
두 격자의 합을 견줄 때에는 두 격자의 점을 모두 모은 격자로 옮겨 적는다. 그러면 같은 조각에 곱해진 두 값의 차만 보면 된다. 넓은 격자에서 $[a, b]$ 밖에 있는 조각은 무게의 합이 $F(a) + 1 - F(b)$ 이하이다. 이 비교 하나에서 수렴과 나머지 성질이 모두 나온다.
:::

:::hint
(3)의 (v)는 $t$에 대한 적분을 균등한 분할의 합으로 바꾸면 유한 합과 평균의 순서를 바꾸는 일이 된다. 합의 함수가 유계인 구간에서 고르게 수렴하는지 확인하라.
:::

:::hint
(4)의 (iii)에서는 $a < b$와 작은 $\delta$에 대하여 $[a + \delta, b]$에서 $1$이고 $a$ 이하와 $b + \delta$ 이상에서 $0$인 함수를 쓰라. 분포함수가 오른쪽에서 연속이므로 $\delta$를 $0$으로 보낼 수 있다.
:::

:::proof
$F$는 단조증가이고 $0 \le F \le 1$이며 $-\infty$에서 $0$, $\infty$에서 $1$로 수렴한다([[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 (3)의 (i)).

**(1)** (i) [[limits-of-monotone-functions|단조함수의 한쪽 극한과 무한대에서의 극한]]의 (1), (2)에 의해 $x$에서의 왼쪽 극한은 $F(x-)$이고, 오른쪽 극한은 $\inf\{F(s) : s > x\} = F(x)$이다. 따라서 [[monotone-functions-and-continuity|단조함수의 연속]]의 (1)의 (i)이다.

(ii) $x_1 < \dots < x_{k+1}$에서 모두 $F(x_i) - F(x_i-) \ge 1/k$라 하자. $F(x_i) \le F(x_{i+1}-)$이므로
$$
\begin{aligned}
&\sum_{i=1}^{k+1} \bigl(F(x_i) - F(x_i-)\bigr) \\
&\quad \le F(x_{k+1}) - F(x_1-) \le 1
\end{aligned}
$$
인데 왼쪽은 $(k + 1)/k > 1$ 이상이어서 모순이다. 조건을 만족하는 $x$의 집합을 $D_k$라 하자. $D_k$의 $j$번째로 작은 원소를 $e(k, j)$로, 그런 원소가 없으면 $e(k, j) = 0$으로 둔다. 불연속점의 집합은 (i)에 의해 $D_1, D_2, \dots$의 합집합이므로 [[countable-union-of-enumerated-sets|열거가 주어진 가산집합들의 합집합]]의 (2)에 의해 가산이다.

(iii) $F_i$의 불연속점의 집합은 [[null-set-of-reals|영집합]]의 (3)에 의해 영집합이고, 그 합집합도 (5)에 의해 영집합이다. (7)에 의해 $[(a + b)/2, b)$는 영집합에 포함되지 않는다.

**(2)** (iii) $f$는 $[a, b]$에서 고르게 연속이다([[continuous-on-closed-interval-is-uniformly-continuous|닫힌구간 위의 연속함수는 고르게 연속이다]]의 (2)).

(ii)와 (i). (ii)의 격자를 $\Gamma$, 그 합을 $S_\Gamma$라 하자. $N$을 $-N \le a$, $b \le N$이 되게 잡고, $S_N(f)$의 격자를 $\Gamma_N$이라 하자. $\Gamma_N$의 조각 $[s_{j-1}, s_j]$ 가운데 $[a, b]$와 만나는 것에서 $|f(x) - f(s_j)|$의 상한들의 최댓값을 $\varepsilon_N$이라 하자. 그런 조각은 $[a - 1, b + 1]$에 들고 길이가 $2^{-N}$이므로, $[a - 1, b + 1]$ 위의 고른 연속에 의해 $(\varepsilon_N)$은 $0$으로 수렴한다.

$\Gamma$와 $\Gamma_N$의 점을 모두 모은 것을 $t_0 < \dots < t_m$이라 하자. $t_0 = -N$, $t_m = N$이다. $F$의 차를 나누어 쓰면
$$
\begin{aligned}
&S_N(f) \\
&\quad = \sum_{l=1}^{m} f(u_l)\bigl(F(t_l) - F(t_{l-1})\bigr)
\end{aligned}
$$
이다. $u_l$은 $[t_{l-1}, t_l]$을 포함하는 $\Gamma_N$의 조각의 오른쪽 끝이다. 마찬가지로 $S_\Gamma$는 $a \le t_{l-1}$이고 $t_l \le b$인 $l$에 대한 $f(v_l)(F(t_l) - F(t_{l-1}))$의 합이고, $v_l$은 $[t_{l-1}, t_l]$을 포함하는 $\Gamma$의 조각의 오른쪽 끝이다. 그런 $l$에서는
$$
\begin{aligned}
&|f(u_l) - f(v_l)| \\
&\quad \le |f(u_l) - f(t_l)| \\
&\qquad + |f(t_l) - f(v_l)| \\
&\quad \le \varepsilon_N + \varepsilon
\end{aligned}
$$
이다. 나머지 $l$에서는 $|f(u_l)| \le M$이고 무게의 합은 $F(a) - F(-N) + F(N) - F(b)$이다. 따라서
$$
\begin{aligned}
&|S_N(f) - S_\Gamma| \\
&\quad \le \varepsilon + \varepsilon_N \\
&\qquad + M\bigl(F(a) + 1 - F(b)\bigr)
\end{aligned}
$$
이다. 이 식을 (가)라 한다. 양수 $\eta$가 주어지면 $M(F(a) + 1 - F(b)) \le \eta$인 $a < b$를 잡고, (iii)으로 $\varepsilon = \eta$인 격자 $\Gamma$를 잡는다. (가)에 의해 충분히 큰 모든 $N$에서 $|S_N(f) - S_\Gamma| \le 3\eta$이므로 $(S_N(f))$는 [[cauchy-sequence|코시 수열]]이고 수렴한다. 이제 (가)에서 $N$을 키워 극한을 취하면 (ii)이다.

**(3)** (i) 모든 $N$에서 $S_N(cf + dg) = c\,S_N(f) + d\,S_N(g)$이고, $f \le g$이면 $S_N(f) \le S_N(g)$이며, 상수함수 $1$에서 $S_N(1) = F(N) - F(-N)$이다. 극한을 취한다. 마지막 문장은 $-M \le f \le M$에서 나온다.

(ii) $u = f - g$라 하면 $|u| \le 2K$이다. $\varepsilon > 0$에 대하여 (2)의 (iii)의 격자를 $u$와 $[a, b]$에 잡으면 합의 절댓값은 $\eta(F(b) - F(a)) \le \eta$ 이하이다. (2)의 (ii)에 의해 $|I_F(u)| \le \eta + \varepsilon + 2K(F(a) + 1 - F(b))$이고 $\varepsilon$은 임의의 양수이다.

(iii) $|f| \le K$이다. $\eta > 0$에 대하여 $2K(F(a) + 1 - F(b)) \le \eta$인 $a < b$를 잡는다. 충분히 큰 모든 $n$에서 $[a, b]$ 위에서 $|f_n - f| \le \eta$이므로 (ii)에 의해 $|I_F(f_n) - I_F(f)| \le 2\eta$이다.

(iv) $x$를 $(x - d)/c$로 보내는 것은 순서를 지키는 전단사이므로 $G$는 분포함수의 조건을 만족한다. $f(cx + d)$인 함수를 $f^*$라 하자. $a < b$와 $\varepsilon > 0$에 대하여 $f$에 대한 (2)의 (iii)의 격자 $s_0 < \dots < s_r$을 잡고 $s_i^* = (s_i - d)/c$로 두면, 이것은 $f^*$에 대하여 (2)의 (ii)의 가정을 만족하고 $f(s_i) = f^*(s_i^*)$, $G(s_i) = F(s_i^*)$이므로 두 합이 같다. 따라서
$$
\begin{aligned}
&|I_G(f) - I_F(f^*)| \\
&\quad \le 2\varepsilon + 2M\bigl(G(a) + 1 - G(b)\bigr)
\end{aligned}
$$
이고 오른쪽은 얼마든지 작게 할 수 있다.

(v) $|h| \le K$라 하자. $a < b$와 $\eta > 0$에 대하여 [[continuity-of-parameter-integral|매개변수가 있는 적분의 연속성]]의 (1)에 의해 $\delta > 0$이 있어, $|t - t'| < \delta$이고 $a \le x \le b$이면 $|h(t, x) - h(t', x)| \le \eta$이다. (ii)에 의해
$$
\begin{aligned}
&|I_F(h_t) - I_F(h_{t'})| \\
&\quad \le \eta + 2K\bigl(F(a) + 1 - F(b)\bigr)
\end{aligned}
$$
이고, $a$, $b$, $\eta$를 차례로 고르면 오른쪽이 얼마든지 작으므로 $I_F(h_t)$는 $t$에 대하여 연속이다. $H$는 그 항목의 (4)에 의해 모든 $[a, b]$ 위에서 연속이고 $|H| \le K(\beta - \alpha)$이다.

$w = (\beta - \alpha)/n$, $t_k = \alpha + kw$로 두고
$$
H_n(x) = w \sum_{k=1}^{n} h(t_k, x)
$$
라 하자. $w < \delta$이고 $a \le x \le b$이면 $[t_{k-1}, t_k]$마다 견주어 $|H_n(x) - H(x)| \le \eta(\beta - \alpha)$이다. 곧 $(H_n)$은 유계인 구간에서 $H$로 고르게 수렴하고 $|H_n| \le K(\beta - \alpha)$이다. (iii)에 의해 $I_F(H_n)$은 $I_F(H)$로 수렴한다. 한편 (i)에 의해 $I_F(H_n) = w \sum_{k=1}^{n} I_F(h_{t_k})$이고, 이것은 [[uniform-riemann-sums|균등 분할의 리만 합]]의 (2)에 의해 $\int_\alpha^\beta I_F(h_t)\,dt$로 수렴한다.

**(4)** (i), (ii) $\eta > 0$에 대하여 $A < B$를 $A$가 $a$, $b$보다 작고 $B$가 $a$, $b$보다 크며 $F(A) + 1 - F(B) \le \eta$가 되게 잡는다((i)에서는 나오는 글자 하나만 생각한다). $[A, B]$의 격자를 $a$와 $b$가 격자점이고 (2)의 (ii)의 가정이 $\varepsilon = \eta$로 성립하게 잡으면 그 합 $S$는 $|I_F(f) - S| \le 2\eta$를 만족한다.

(i)의 첫 주장에서는 $s_i \le a$인 항만 더해 $S \ge F(a) - F(A) \ge F(a) - \eta$이다. 둘째 주장에서는 $s_i \ge b$인 항이 $0$이므로 $S \le F(b) - F(A) \le F(b)$이다. (ii)의 첫 주장에서는 $a < s_i \le b$인 항만 더해 $S \ge F(b) - F(a)$이다. 둘째 주장에서는 $s_i \le a$이거나 $s_i \ge b$인 항이 $0$이므로 $S \le F(b) - F(a)$이다. $\eta$는 임의의 양수이므로 네 부등식을 얻는다.

(iii) $a < b$이고 $0 < \delta < b - a$라 하자. $u$를 $[a + \delta, b]$에서 $1$, $a$ 이하와 $b + \delta$ 이상에서 $0$이고 그 사이에서 일차식인 연속함수라 하면 (ii)에 의해
$$
\begin{aligned}
&F(b) - F(a + \delta) \\
&\quad \le I_F(u) = I_G(u) \\
&\quad \le G(b + \delta) - G(a)
\end{aligned}
$$
이다. $\delta$를 $0$으로 보내면 분포함수의 정의에 의해 $F(b) - F(a) \le G(b) - G(a)$이고, $a$를 $-\infty$로 보내면 $F(b) \le G(b)$이다. $F$와 $G$를 바꾸어도 같으므로 $F = G$이다.

**(5)** (i) $f(X)$는 유계인 확률변수이므로 적분가능하다. (2)의 (ii)의 격자에 대하여
$$
Y = \sum_{i=1}^{r} f(s_i)\,\chi_{\{s_{i-1} < X \le s_i\}}
$$
라 하자. [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 (3)의 (ii)에 의해 $\mathbb{E}(Y)$가 (2)의 (ii)의 합이다. $a < X(\omega) \le b$이면 $|f(X(\omega)) - Y(\omega)| \le \varepsilon$이고, 그 밖의 $\omega$에서는 $M$ 이하이며 그런 사건의 확률은 $F(a) + 1 - F(b)$이다. 따라서
$$
\begin{aligned}
&|\mathbb{E}(f(X)) - \mathbb{E}(Y)| \\
&\quad \le \varepsilon + M\bigl(F(a) + 1 - F(b)\bigr)
\end{aligned}
$$
이고, (2)의 (ii)와 합치면 $|\mathbb{E}(f(X)) - I_F(f)|$는 오른쪽의 두 배 이하이다. $a$, $b$와 격자를 잘 고르면 오른쪽은 얼마든지 작다.

(ii) $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 (4), (5)에 의해 연속이고 단조증가이며 양 끝의 극한이 $0$과 $1$이므로 분포함수이다. $-A$에서 $A$까지의 격자에 [[normal-mean-of-bounded-continuous-function|표준정규 밀도로 잰 평균]]의 (4)와 이 항목의 (2)의 (ii)를 쓰면, 그 (3)에 의해 $\Phi(-A) + 1 - \Phi(A) = 2(1 - \Phi(A))$이므로
$$
\begin{aligned}
&\Bigl|I_\Phi(f) - \int f\varphi\Bigr| \\
&\quad \le 2\varepsilon + 4M\bigl(1 - \Phi(A)\bigr)
\end{aligned}
$$
이다. $\varepsilon > 0$과 $A$는 임의이므로 두 수는 같다.
:::

## 예시와 반례

:::example[한 점에 모두 놓인 무게]
실수 $c$에 대하여 $x < c$이면 $F(x) = 0$, $x \ge c$이면 $F(x) = 1$이라 합시다. $S_N(f)$에서 $F(s_j) - F(s_{j-1})$이 $0$이 아닌 것은 $s_{j-1} < c \le s_j$인 $j$ 하나뿐이므로($N > |c|$일 때), $S_N(f) = f(s_j)$이고 $s_j$는 $c$로 다가갑니다. 그래서 $I_F(f) = f(c)$입니다. 상수 확률변수 $c$의 기댓값 $\mathbb{E}(f(c)) = f(c)$와 맞습니다.
:::

:::example[구간에 고르게 놓인 무게]
$x \le 0$이면 $F(x) = 0$, $0 \le x \le 1$이면 $F(x) = x$, $x \ge 1$이면 $F(x) = 1$이라 합시다. $s_i = i/r$을 $[0, 1]$의 격자로 쓰면 $F(0) + 1 - F(1) = 0$이므로 (2)의 (ii)의 둘째 오차가 없습니다. 합은 $\frac{1}{r}\sum_{i=1}^{r} f(i/r)$이고, $r$을 키우면 $I_F(f) = \int_0^1 f(x)\,dx$를 얻습니다.
:::

:::counterexample[불연속점이 $\mathbb{Q}$ 전체인 분포함수]
$r_k$를 [[rationals-are-countable|유리수의 열거]]라 하고 $F(x) = \sum_{k : r_k \le x} 2^{-k}$으로 둡시다. 합은 $r_k \le x$인 번호 $k$에 대한 것입니다. $F$는 단조증가이고, 번호가 큰 항의 합이 작으므로 오른쪽에서 연속이며 양 끝의 극한은 $0$과 $1$입니다. $F(r_k) - F(r_k-) = 2^{-k}$이므로 모든 유리수에서 불연속입니다. 불연속점이 어느 구간에나 있어도 (1)의 (iii)대로 어느 구간에나 연속인 점(무리수)이 있습니다.
:::

## 확인 질문

:::check[$F(x) - F(x-) \ge 1/k$인 점이 꼭 $k$개인 분포함수가 있는가?]
있습니다. $1, 2, \dots, k$에 무게를 $1/k$씩 놓은 분포함수입니다. 곧 $F(x)$는 $x$ 이하인 $1, \dots, k$의 개수를 $k$로 나눈 것입니다. (1)의 (ii)의 한계는 더 줄일 수 없습니다.
:::

:::check[(2)의 (ii)에서 $a$와 $b$가 $F$의 연속점일 필요가 있는가?]
없습니다. 조각 $(s_{i-1}, s_i]$마다 오른쪽 끝의 값 $f(s_i)$를 쓰고 무게 $F(s_i) - F(s_{i-1})$도 오른쪽 끝을 넣은 조각의 것이므로, 격자점에서 $F$가 뛰어도 그 무게는 정확히 한 조각에 들어갑니다.
:::

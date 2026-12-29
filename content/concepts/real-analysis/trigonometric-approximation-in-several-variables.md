---
title: 여러 변수의 삼각다항식에 의한 고른 근사
title_en: Uniform Approximation by Real Trigonometric Polynomials in Several Variables
aliases: [실삼각다항식, 여러 변수의 삼각다항식, 여러 변수의 삼각근사, real trigonometric polynomial in several variables, trigonometric approximation in several variables]
kind: theorem
field: real-analysis
msc: ["42B05", "41A10"]
level: undergrad
summary: "변수마다 cos(πmt/L) 이나 sin(πmt/L) 을 하나씩 골라 곱한 것들의 유한 일차결합을 주기가 2L 인 k변수 실삼각다항식이라 한다. 닫힌 상자 |xᵢ| ≤ A 밖에서 0 인 연속함수 h 는, A < L 이면 상자 |xᵢ| ≤ L 에서 이런 함수 P 로 원하는 만큼 고르게 가까이 갈 수 있고, 그 P 는 모든 점에서 |P| ≤ max|h| + ε 이다. 변수의 개수에 대한 귀납과 모자 모양의 함수로 증명한다."
requires: [function, real-function-space, recursion-theorem, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, archimedean-property, upper-bound-and-supremum, finite-product-of-reals, finite-sum-of-reals, linearity-and-order-of-finite-sums, sum-over-a-finite-set, standard-basis, standard-inner-product, euclidean-metric-on-rn, rn-identifications-and-concatenation, metric-space-examples, continuous-map, continuity-in-metric-spaces, composition-of-continuous-maps, continuity-of-maps-into-rn, heine-borel-in-rn, continuous-on-compact-is-uniformly-continuous, uniform-partition, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, trigonometric-addition-formulas, derivatives-of-cosine-and-sine, complex-field, continuity-of-complex-operations, periodic-function, trigonometric-polynomial, density-of-trigonometric-polynomials]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.7절 The Stone–Weierstrass theorem, Theorem 11.7.16 (p.188), Example 11.7.17 (p.189), Exercise 11.7.8 (p.190); 11.8.1 Trigonometric polynomials (p.192); 11.8.5 Localization 의 끝 (p.203)"
    checked: original
    note: "Exercise 11.7.8 은 양 끝값이 같은 연속함수 [−π, π] → ℂ 를 복소 지수함수의 유한 합으로 고르게 근사하는 문제이고, (3)에서 k = 1 인 경우와 닿아 있다. Example 11.7.17 은 [0, 1] × [0, 1] 위의 연속함수를 f_j(x)g_j(y) 꼴의 유한 합으로 고르게 근사할 수 있다는 것을 복소함수의 스톤–바이어슈트라스 정리(Theorem 11.7.16)에서 얻는다. 이 항목의 증명은 스톤–바이어슈트라스 정리를 쓰지 않고, 한 변수의 근사와 모자 모양의 함수로 변수의 개수에 대한 귀납을 한다. (3)의 (ii)의 |P| ≤ H + ε 는 P 의 주기에서 나온다. 11.8.1 은 한 변수의 삼각다항식을 상수와 cos(nx), sin(nx) 의 유한 일차결합으로 정하고, x 의 눈금을 바꾸면 다른 주기로 쓸 수 있다고 적는다. 11.8.5 의 끝은 양 끝값이 같은 연속함수를 삼각다항식으로 고르게 근사할 수 있다고 다시 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이고 $\pi$는 [[definition-of-pi|원주율]]의 것이다. $\mathbb{R}^k$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고, 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 표준내적 $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|ℝⁿ 의 표준내적]]의 것이고, 이어 붙인 벡터 $x \frown y$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 것이며, 실수의 열의 곱은 [[finite-product-of-reals|실수의 유한 곱]]의 것이다. $k$, $l$은 자연수이고 $L$은 양의 실수이다.

**삼각단항식.** $0$ 이상인 정수 $m$에 대하여 $t$에서의 값이 $\cos(\pi m t/L)$인 함수와 $\sin(\pi m t/L)$인 함수 $\mathbb{R} \to \mathbb{R}$ 전체의 집합을 $\mathcal{B}_L$로 쓴다. $g_1, \dots, g_k$가 $\mathcal{B}_L$의 원소의 열일 때, $x \in \mathbb{R}^k$에서의 값이 $g_1(x_1) \cdots g_k(x_k)$인 함수 $\mathbb{R}^k \to \mathbb{R}$를 주기가 $2L$인 $k$변수 **삼각단항식**(trigonometric monomial)이라 한다.

**실삼각다항식.** 자연수 $r$, 실수 $\alpha_1, \dots, \alpha_r$, 주기가 $2L$인 $k$변수 삼각단항식 $u_1, \dots, u_r$가 있어 모든 $x \in \mathbb{R}^k$에서
$$
P(x) = \sum_{j=1}^{r} \alpha_j u_j(x)
$$
인 함수 $P : \mathbb{R}^k \to \mathbb{R}$를 주기가 $2L$인 $k$변수 **실삼각다항식**(real trigonometric polynomial)이라 한다. 한 변수의 복소수값 삼각다항식([[trigonometric-polynomial|삼각다항식]])과는 다른 이름으로 부른다.

다음이 성립한다. 아래에서 실삼각다항식의 주기는 모두 $2L$이다.

1. (연산, 연속, 주기)
   - (i) 상수함수는 실삼각다항식이고, 변수의 개수가 같은 두 실삼각다항식의 합과 실수배는 실삼각다항식이다. $P$가 $k$변수, $Q$가 $l$변수 실삼각다항식이면, $x \frown y$에서의 값이 $P(x)Q(y)$인 함수 $\mathbb{R}^{k+l} \to \mathbb{R}$는 실삼각다항식이다.
   - (ii) 실삼각다항식 $P$는 연속이고, 실수 $B$가 있어 모든 $x$에서 $|P(x)| \le B$이다. 모든 성분이 정수인 $q \in \mathbb{R}^k$와 모든 $x \in \mathbb{R}^k$에서 $P(x + 2Lq) = P(x)$이다.
2. (일차식의 코사인과 사인) 함수 $P : \mathbb{R}^k \to \mathbb{R}$가 실삼각다항식인 것은 정확히, $P$가 다음 두 꼴의 함수의 유한 일차결합(실수 계수)일 때이다. 모든 성분이 정수인 $q \in \mathbb{R}^k$에 대하여 $x$에서의 값이
   $$
   \cos\Bigl(\frac{\pi}{L}\langle q, x \rangle\Bigr), \quad \sin\Bigl(\frac{\pi}{L}\langle q, x \rangle\Bigr)
   $$
   인 함수이다.
3. (고른 근사) $0 < A < L$이고 $h : \mathbb{R}^k \to \mathbb{R}$가 연속이며, $|x_i| > A$인 $i$가 있는 모든 $x$에서 $h(x) = 0$이라 하자. 그러면 $|h|$의 값에는 최댓값 $H$가 있다. 또 모든 양의 실수 $\varepsilon$에 대하여 실삼각다항식 $P$가 있어 다음이 모두 성립한다.
   - (i) 모든 $i$에서 $|x_i| \le L$인 모든 $x$에서 $|h(x) - P(x)| < \varepsilon$이다.
   - (ii) $\mathbb{R}^k$의 모든 점 $x$에서 $|P(x)| \le H + \varepsilon$이다.
   - (iii) $|x_i| > L$인 $i$가 있는 모든 $x$에서 $|h(x) - P(x)| \le H + \varepsilon$이다.
:::

:::english
The cosine and sine are as in the entry on cosine and sine, and $\pi$ is as in the entry on its definition. We give $\mathbb{R}^k$ the Euclidean metric, and continuity is as in the entry on continuous maps between topological spaces. The standard inner product $\langle \cdot, \cdot \rangle$ is as in the entry on it, the concatenation $x \frown y$ is as in (4) of the entry on identifications and concatenation, and products of finite sequences of reals are as in the entry on finite products. Let $k$, $l$ be natural numbers and $L$ a positive real.

**Trigonometric monomials.** Write $\mathcal{B}_L$ for the set of all functions $\mathbb{R} \to \mathbb{R}$ whose value at $t$ is $\cos(\pi m t/L)$ or $\sin(\pi m t/L)$ for some integer $m \ge 0$. If $g_1, \dots, g_k$ is a sequence of elements of $\mathcal{B}_L$, the function $\mathbb{R}^k \to \mathbb{R}$ whose value at $x$ is $g_1(x_1) \cdots g_k(x_k)$ is called a **trigonometric monomial** in $k$ variables with period $2L$.

**Real trigonometric polynomials.** A function $P : \mathbb{R}^k \to \mathbb{R}$ is a **real trigonometric polynomial** in $k$ variables with period $2L$ if there are a natural number $r$, reals $\alpha_1, \dots, \alpha_r$ and trigonometric monomials $u_1, \dots, u_r$ in $k$ variables with period $2L$ such that for all $x \in \mathbb{R}^k$
$$
P(x) = \sum_{j=1}^{r} \alpha_j u_j(x) .
$$
The name is kept distinct from that of the complex-valued trigonometric polynomials in one variable.

The following hold. Below, all real trigonometric polynomials have period $2L$.

1. (Operations, continuity, period)
   - (i) Constant functions are real trigonometric polynomials, and so are sums and real multiples of real trigonometric polynomials in the same number of variables. If $P$ and $Q$ are real trigonometric polynomials in $k$ and $l$ variables, then the function $\mathbb{R}^{k+l} \to \mathbb{R}$ whose value at $x \frown y$ is $P(x)Q(y)$ is a real trigonometric polynomial.
   - (ii) A real trigonometric polynomial $P$ is continuous, and there is a real $B$ with $|P(x)| \le B$ for all $x$. For every $q \in \mathbb{R}^k$ with integer components and every $x \in \mathbb{R}^k$, $P(x + 2Lq) = P(x)$.
2. (Cosines and sines of linear forms) A function $P : \mathbb{R}^k \to \mathbb{R}$ is a real trigonometric polynomial exactly when it is a finite linear combination, with real coefficients, of functions of the following two forms: for $q \in \mathbb{R}^k$ with integer components, the functions whose values at $x$ are
   $$
   \cos\Bigl(\frac{\pi}{L}\langle q, x \rangle\Bigr), \quad \sin\Bigl(\frac{\pi}{L}\langle q, x \rangle\Bigr) .
   $$
3. (Uniform approximation) Let $0 < A < L$, let $h : \mathbb{R}^k \to \mathbb{R}$ be continuous, and suppose that $h(x) = 0$ whenever $|x_i| > A$ for some $i$. Then the values of $|h|$ have a maximum $H$. Moreover, for every positive real $\varepsilon$ there is a real trigonometric polynomial $P$ with all of the following properties.
   - (i) $|h(x) - P(x)| < \varepsilon$ for all $x$ with $|x_i| \le L$ for every $i$.
   - (ii) $|P(x)| \le H + \varepsilon$ at every point $x$ of $\mathbb{R}^k$.
   - (iii) $|h(x) - P(x)| \le H + \varepsilon$ for all $x$ with $|x_i| > L$ for some $i$.
:::

## 직관

변수가 하나이면 연속인 주기함수는 코사인과 사인의 유한 합으로 고르게 가까이 갈 수 있습니다([[density-of-trigonometric-polynomials|삼각다항식의 조밀성]]). 이 항목은 같은 일을 변수가 여럿일 때 합니다. 쓰는 재료는 변수마다 파동을 하나씩 골라 곱한 것이고, (2)에 따르면 그것은 비스듬한 방향으로 나아가는 파동 $\cos(\tfrac{\pi}{L}\langle q, x \rangle)$, $\sin(\tfrac{\pi}{L}\langle q, x \rangle)$를 섞은 것과 같습니다. 변수를 하나씩 적분할 때는 앞의 꼴이, 확률변수의 일차결합을 다룰 때는 뒤의 꼴이 편합니다.

증명의 생각은 산의 모양을 얇은 단면으로 나누는 것입니다. 두 변수의 함수 $h(x, s)$를 $s = t_1, t_2, \dots$에서 자르면 단면마다 변수가 하나 적은 함수 $h(x, t_j)$가 나옵니다. 이웃한 두 단면 사이는 직선으로 이어 채웁니다. 단면이 촘촘하면 채운 것이 원래의 산과 거의 같습니다. 직선으로 잇는 일은 $t_j$에서 $1$이고 이웃한 자리에서 $0$인 모자 모양의 함수 $w_j(s)$를 곱해 더하는 일이므로, $h$는 "$x$의 함수와 $s$의 함수의 곱"의 유한 합에 가까워집니다. 이제 $x$의 함수와 $s$의 함수를 따로 근사하면 됩니다.

$P$는 주기가 있어서 상자 밖에서 $0$으로 줄어들지 않습니다. 상자 안의 무늬가 바닥 타일처럼 끝없이 되풀이됩니다. 그래서 상자 밖에서 $P$가 $h$에 가깝기를 바랄 수는 없지만, 되풀이될 뿐이므로 크기가 $H + \varepsilon$을 넘지도 않습니다. (3)의 (ii)가 이것입니다. $h$를 $P$로 바꾸어 적분하거나 기댓값을 구할 때, 상자 밖의 오차를 "상자 밖에 있는 양의 $H + \varepsilon$배"로 누를 수 있는 것은 이 덕분입니다.

## 증명

:::idea
(1)은 정의를 펼친 것이고, (2)는 덧셈정리로 곱을 합으로, 합을 곱으로 바꾸는 일을 변수의 개수만큼 되풀이한다. (3)은 $k$에 대한 귀납이다. $k = 1$은 한 변수의 근사이다. $k + 1$에서는 마지막 변수의 구간 $[-L, L]$을 잘게 나누어 모자 모양의 함수로 $h$를 곱 꼴의 유한 합으로 바꾸고, 두 인수를 따로 근사한다. 상자 안의 근사를 얻으면 주기로 모든 점을 상자 안으로 옮겨 (ii)를 얻는다.
:::

:::hint
$t_j$를 $[-L, L]$의 균등 분할의 점, $\delta$를 그 간격이라 하고 $w_j(s) = \max\{0, 1 - |s - t_j|/\delta\}$로 두세요. $[-L, L]$에서 $w_j(s)$를 모두 더하면 얼마인가요?
:::

:::hint
$h$는 상자 $|x_i| \le A$ 밖에서 $0$이고 $A < L$입니다. 그래서 $s = \pm L$에서의 단면은 $0$이고, 남는 $w_j$는 모두 양 끝에서 값이 $0$입니다. 한 변수의 근사에는 양 끝값이 같다는 가정이 필요합니다.
:::

:::proof
식으로 정한 함수는 [[recursion-theorem|재귀 정리]]의 (1)과 [[real-function-space|실숫값 함수의 공간]]의 (G)로 얻는다. $\mathbb{R}^1$의 원소 $te_1$은 실수 $t$와 같은 것으로 보아, 한 변수 실삼각다항식을 $\mathbb{R}$ 위의 함수로도 쓴다. [[rn-identifications-and-concatenation|이어 붙이기 항목]]의 (2)에 의해 $t$를 $te_1$로 보내는 함수는 거리를 보존하는 전단사이므로 연속도 옮겨진다. 정수배만큼 옮길 때는 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)를 쓴다. 실수의 계산은 [[real-number-arithmetic]]과 [[order-properties-of-reals]]의 것이다.

**1의 증명.** (i) $\cos 0 = 1$([[cosine-and-sine|코사인과 사인]]의 (2))이므로 $m = 0$인 코사인을 $k$개 곱한 삼각단항식의 값은 모두 $1$이고, 그 $c$배는 값이 $c$인 상수함수이다. 두 실삼각다항식의 합은 두 열을 이어 붙인 것으로, 실수배는 계수에 그 수를 곱한 것으로 나타난다. 이제 $P = \sum_{i=1}^{r} \alpha_i u_i$, $Q = \sum_{j=1}^{s} \beta_j v_j$라 하자. [[sum-over-a-finite-set|유한집합 위의 합]]의 (8)에 의해 $P(x)Q(y)$는 유한집합 $\{1, \dots, r\} \times \{1, \dots, s\}$ 위에서 $\alpha_i\beta_j u_i(x)v_j(y)$를 더한 것이다. $u_i(x) = g_1(x_1) \cdots g_k(x_k)$이고 $v_j(y) = g'_1(y_1) \cdots g'_l(y_l)$이면, [[finite-product-of-reals|실수의 유한 곱]]의 (2)에 의해 $u_i(x)v_j(y)$는 열 $g_1, \dots, g_k, g'_1, \dots, g'_l$이 정하는 $k + l$변수 삼각단항식의 $x \frown y$에서의 값이다. 이 유한집합을 늘어놓으면 정의의 꼴이 된다.

(ii) 합과 상수배에 대해서는 유한 합의 성질로 내려오므로 삼각단항식에 대해 보인다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 코사인과 사인은 연속이므로 $\mathcal{B}_L$의 원소는 연속이다. $x$에서의 값이 $g_i(x_i)$인 함수는 좌표 함수와의 합성이라 연속이고([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4), [[composition-of-continuous-maps|연속함수의 합성]]의 (1)), 연속인 실숫값 함수의 유한 곱과 유한 합은 연속이다(같은 항목의 (2)를 되풀이한다). [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $\mathcal{B}_L$의 원소의 값은 절댓값이 $1$ 이하이므로 삼각단항식의 값도 그렇고, $B = \sum_{j=1}^{r} |\alpha_j|$로 둘 수 있다([[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (5)). $n$이 정수이면 $\pi m(t + 2Ln)/L = \pi mt/L + 2\pi mn$이므로 $\mathcal{B}_L$의 원소 $g$는 $g(t + 2Ln) = g(t)$를 만족한다. 이것을 변수마다 쓰면 마지막 문장이 나온다.

**2의 증명.** $q \in \mathbb{R}^k$의 성분이 모두 정수일 때, $x$에서의 값이 $\cos(\tfrac{\pi}{L}\langle q, x \rangle)$, $\sin(\tfrac{\pi}{L}\langle q, x \rangle)$인 함수를 이 증명에서 $k$변수의 *파동*이라 하자.

*삼각단항식은 파동의 유한 일차결합이다.* $k$에 대한 귀납으로 보인다. $k = 1$이면 삼각단항식은 $q = me_1$인 파동이다. $k$에서 성립한다고 하고, $k + 1$변수 삼각단항식의 $x \frown se_1$에서의 값을 $u(x)g(s)$로 쓰자. 여기서 $u$는 $k$변수 삼각단항식이고 $g \in \mathcal{B}_L$이다. 귀납 가정에 의해 $u$는 $k$변수 파동의 일차결합이므로, 파동 하나와 $g$의 곱이 $k + 1$변수 파동의 일차결합임을 보이면 된다. $a = \tfrac{\pi}{L}\langle q, x \rangle$, $b = \pi ms/L$로 두면 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1)과 (2)를 더하고 빼서
$$
\begin{aligned}
\cos a\cos b &= \tfrac12\cos(a + b) \\
&\qquad + \tfrac12\cos(a - b), \\
\sin a\sin b &= \tfrac12\cos(a - b) \\
&\qquad - \tfrac12\cos(a + b), \\
\sin a\cos b &= \tfrac12\sin(a + b) \\
&\qquad + \tfrac12\sin(a - b), \\
\cos a\sin b &= \tfrac12\sin(a + b) \\
&\qquad - \tfrac12\sin(a - b)
\end{aligned}
$$
를 얻는다. [[rn-identifications-and-concatenation|이어 붙이기 항목]]의 (4)의 (iii)에 의해 $a \pm b$는 $q' = q \frown (\pm m)e_1$에 대한 $\tfrac{\pi}{L}\langle q', x \frown se_1 \rangle$이고 $q'$의 성분은 정수이다. 따라서 네 곱은 모두 $k + 1$변수 파동의 일차결합이다. 실삼각다항식은 삼각단항식의 유한 일차결합이므로 파동의 유한 일차결합이다.

*파동은 실삼각다항식이다.* 역시 $k$에 대한 귀납이다. $k = 1$이고 $q = ne_1$이라 하자. $n \ge 0$이면 정의의 삼각단항식이고, $n < 0$이면 [[cosine-and-sine|코사인과 사인]]의 (3)에 의해 $-n$에 대한 코사인이거나 $-n$에 대한 사인의 $-1$배이다. $k$에서 성립한다고 하자. $k + 1$변수의 $q'$을 [[rn-identifications-and-concatenation|이어 붙이기 항목]]의 (4)의 (i)로 $q \frown ne_1$로 쓰고 $a = \tfrac{\pi}{L}\langle q, x \rangle$, $b = \pi ns/L$로 두면, $x \frown se_1$에서의 파동의 값은 $\cos(a + b)$ 또는 $\sin(a + b)$이다. 덧셈정리의 (1)에 의해 이것은 $x$의 파동과 $s$의 파동의 곱 두 개의 합이나 차이다. 귀납 가정과 $k = 1$인 경우에 의해 두 인수는 실삼각다항식이므로, (1)의 (i)에 의해 파동은 실삼각다항식이다. 다시 (1)의 (i)에 의해 파동의 유한 일차결합도 실삼각다항식이다.

**3의 증명.** $r > 0$에 대하여 $\mathbb{R}^k$의 닫힌 상자를 $Q(r) = \{x : \text{모든 } i \text{에서 } |x_i| \le r\}$로 쓴다. [[heine-borel-in-rn|하이네–보렐 정리]]의 (1)에 의해 $Q(r)$는 콤팩트이다.

*최댓값 $H$.* $|h|$는 연속이고 $Q(A)$는 공집합이 아닌 콤팩트 집합이므로, 같은 정리의 (4)에 의해 $Q(A)$ 위에서 $|h|$의 최댓값 $H \ge 0$이 있다. $Q(A)$ 밖에서는 $h$의 값이 $0$이므로 $H$는 $\mathbb{R}^k$ 전체에서의 최댓값이다.

*한 변수의 근사.* 다음을 먼저 보인다. (가) $g : [-L, L] \to \mathbb{R}$가 연속이고 $g(-L) = g(L)$이면, 모든 양의 실수 $\eta$에 대하여 한 변수 실삼각다항식 $p$가 있어 $[-L, L]$의 모든 $s$에서 $|g(s) - p(s)| < \eta$이다.

$[-\pi, \pi]$의 $y$에서 $G(y) = g(Ly/\pi)$로 두면 $G$는 연속이고 $G(-\pi) = G(\pi)$이다. $G$의 실함수인 $2\pi$-주기적 연장을 $v : \mathbb{R} \to \mathbb{R}$라 하자([[periodic-function|주기함수]]의 (4)의 (ii)). 같은 항목의 (1)에 의해 $\iota \circ v$는 $2\pi$-주기이고 $[-\pi, \pi)$에서 $\iota \circ G$와 같으므로 $\iota \circ G$의 $2\pi$-주기적 연장이다. $\iota \circ G$는 연속이고([[continuity-of-complex-operations|복소수 연산의 연속]]의 (2)) 양 끝값이 같으므로, [[periodic-function|주기함수]]의 (5)에 의해 $\iota \circ v$는 연속이고 $[-\pi, \pi]$의 모든 $y$에서 $v(y) = G(y)$이다. [[continuity-of-complex-operations|복소수 연산의 연속]]의 (1)에 의해 $v = \operatorname{Re}(\iota \circ v)$는 연속이다([[complex-field]]). [[density-of-trigonometric-polynomials|삼각다항식의 조밀성]]의 (3)에 의해 $0$ 이상인 정수 $M$과 실수 $a_0, \dots, a_M$, $b_1, \dots, b_M$이 있어, $T(y) = a_0/2 + \sum_{n=1}^{M}(a_n\cos(ny) + b_n\sin(ny))$로 두면 모든 실수 $y$에서 $|v(y) - T(y)| < \eta$이다. $p(s) = T(\pi s/L)$로 두면 $p$는 $\cos(\pi ns/L)$, $\sin(\pi ns/L)$의 일차결합이므로 한 변수 실삼각다항식이다. $s \in [-L, L]$이면 $y = \pi s/L \in [-\pi, \pi]$이고 $v(y) = G(y) = g(s)$이므로 $|g(s) - p(s)| < \eta$이다.

*상자 안의 근사.* 다음을 $k$에 대한 귀납으로 보인다. (나) $h$가 진술의 가정을 만족하면, 모든 양의 실수 $\varepsilon$에 대하여 $k$변수 실삼각다항식 $P$가 있어 $Q(L)$의 모든 $x$에서 $|h(x) - P(x)| < \varepsilon$이다.

$k = 1$이면 $s \in [-L, L]$에서 $g(s) = h(se_1)$로 둔다. $A < L$이므로 $g(-L) = 0 = g(L)$이고, (가)에서 결론이 나온다.

$k$에서 성립한다고 하고 $h : \mathbb{R}^{k+1} \to \mathbb{R}$가 가정을 만족한다고 하자. $\mathbb{R}^{k+1}$의 원소를 $x \in \mathbb{R}^k$와 실수 $s$로 $x \frown se_1$로 쓰고, $h(x \frown se_1)$을 $h(x, s)$로 줄여 쓴다. $\mathbb{R}^{k+1}$의 상자 $\{z : |z_i| \le L\}$는 콤팩트이므로 [[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상에 관한 정리]]의 (2)에 의해 양의 실수 $\delta_0$이 있어, 이 상자의 점 $z$와 $\lVert z - z' \rVert < \delta_0$인 모든 $z'$에서 $|h(z) - h(z')| < \varepsilon/3$이다. [[uniform-partition|균등 분할]]의 (2)에 의해 $\delta = 2L/N < \delta_0$인 자연수 $N \ge 2$가 있다. $0 \le j \le N$인 정수 $j$마다
$$
\begin{aligned}
t_j &= -L + j\delta, \\
w_j(s) &= \max\Bigl\{0,\ 1 - \frac{|s - t_j|}{\delta}\Bigr\}
\end{aligned}
$$
로 둔다. $w_j$는 연속이고 $0 \le w_j(s) \le 1$이며, $w_j(s) > 0$인 것은 정확히 $|s - t_j| < \delta$일 때이다.

$[-L, L]$의 모든 $s$에서 $\sum_{j=0}^{N} w_j(s) = 1$이다. $s = L = t_N$이면 $w_N(s) = 1$이고 $j < N$에서는 $|s - t_j| \ge \delta$라 나머지 항이 $0$이다. $s < L$이면 $t_i \le s < t_{i+1}$인 $i$($0 \le i \le N - 1$)가 있고, $w_i(s) = 1 - (s - t_i)/\delta$, $w_{i+1}(s) = 1 - (t_{i+1} - s)/\delta = (s - t_i)/\delta$이며, 나머지 $j$에서는 $|s - t_j| \ge \delta$라 항이 $0$이다.

$x \in Q(L)$이고 $s \in [-L, L]$이라 하자. $w_j(s) > 0$이면 [[rn-identifications-and-concatenation|이어 붙이기 항목]]의 (4)의 (viii)에 의해 $x \frown se_1$과 $x \frown t_je_1$의 거리는 $|s - t_j| < \delta_0$이므로 $|h(x, s) - h(x, t_j)| < \varepsilon/3$이다. 따라서
$$
\begin{aligned}
&\Bigl|h(x, s) - \sum_{j=0}^{N} h(x, t_j)w_j(s)\Bigr| \\
&= \Bigl|\sum_{j=0}^{N} \bigl(h(x, s) - h(x, t_j)\bigr)w_j(s)\Bigr| \\
&\le \frac{\varepsilon}{3}\sum_{j=0}^{N} w_j(s) = \frac{\varepsilon}{3}
\end{aligned}
$$
이다. $|t_0| = |t_N| = L > A$이므로 $h(x, t_0) = h(x, t_N) = 0$이고, 위의 합에서 $j = 0$과 $j = N$인 항은 없애도 된다.

$|h|$의 최댓값을 $H$라 하고
$$
\eta = \min\Bigl\{1,\ \frac{\varepsilon}{3N(H + 2)}\Bigr\}
$$
로 둔다. $1 \le j \le N - 1$이라 하자. $x$에서의 값이 $h_j(x) = h(x, t_j)$인 함수 $h_j : \mathbb{R}^k \to \mathbb{R}$는 연속이고(같은 (viii)), $|x_i| > A$인 $i$가 있는 $x$에서 $0$이며 $|h_j(x)| \le H$이다. 귀납 가정에 의해 $k$변수 실삼각다항식 $P_j$가 있어 $Q(L)$에서 $|h_j(x) - P_j(x)| < \eta$이다. 또 $|{\pm L} - t_j| \ge \delta$이므로 $w_j(-L) = 0 = w_j(L)$이고, (가)에 의해 한 변수 실삼각다항식 $p_j$가 있어 $[-L, L]$에서 $|w_j(s) - p_j(s)| < \eta$이다. $x \in Q(L)$, $s \in [-L, L]$이면 $|P_j(x)| \le H + \eta \le H + 1$이므로
$$
\begin{aligned}
&|h_j(x)w_j(s) - P_j(x)p_j(s)| \\
&\le |h_j(x) - P_j(x)|\,w_j(s) \\
&\qquad + |P_j(x)|\,|w_j(s) - p_j(s)| \\
&\le \eta + (H + 1)\eta = (H + 2)\eta
\end{aligned}
$$
이다. (1)의 (i)에 의해 $x \frown se_1$에서의 값이 $P_j(x)p_j(s)$인 함수는 $k + 1$변수 실삼각다항식이다. 곧 $1 \le j \le N - 1$인 $j$마다, 상자에서 $h_j(x)w_j(s)$와의 차가 $(H + 2)\eta$ 이하인 $k + 1$변수 실삼각다항식이 있다. $1 \le n \le N - 1$인 $n$에 대한 귀납으로, 상자에서 $\sum_{j=1}^{n} h_j(x)w_j(s)$와의 차가 $n(H + 2)\eta$ 이하인 $k + 1$변수 실삼각다항식이 있다. $n = 1$은 방금 보인 것이고, $n$에서 얻은 것에 $j = n + 1$에서 있는 것을 더하면 (1)의 (i)과 [[triangle-inequality|삼각부등식]]에 의해 $n + 1$에서도 성립한다. $n = N - 1$에서 얻은 것을 $P$라 하면 상자의 모든 점에서
$$
\begin{aligned}
&|h(x, s) - P(x \frown se_1)| \\
&\le \frac{\varepsilon}{3} + (N - 1)(H + 2)\eta \\
&\le \frac{\varepsilon}{3} + \frac{\varepsilon}{3} < \varepsilon
\end{aligned}
$$
이다. 귀납이 끝났고 (나)가 성립한다.

*(i)–(iii).* (나)의 $P$는 (i)을 만족한다. $x \in \mathbb{R}^k$라 하자. [[periodic-function|주기함수]]의 (4)의 (i)을 $a = -L$, $p = 2L$로 쓰면 $1 \le i \le k$마다 $-L \le x_i - 2Lq_i < L$인 정수 $q_i$가 정확히 하나 있다. $q = (q_1, \dots, q_k)$, $x' = x - 2Lq$로 두면 $x' \in Q(L)$이고 (1)의 (ii)에 의해 $P(x) = P(x')$이다. 따라서
$$
\begin{aligned}
|P(x)| &= |P(x')| \\
&\le |h(x')| + |P(x') - h(x')| \\
&\le H + \varepsilon
\end{aligned}
$$
이고 (ii)가 성립한다. $|x_i| > L$인 $i$가 있으면 $A < L$이므로 $h(x) = 0$이고, $|h(x) - P(x)| = |P(x)|$이므로 (iii)은 (ii)에서 나온다.
:::

## 예시와 반례

:::example[두 변수의 곱을 비스듬한 파동으로 쓰기]
$L = \pi$, $k = 2$로 두면 삼각단항식은 $\cos(m_1x_1)\sin(m_2x_2)$ 같은 함수입니다. (2)의 증명을 따라가면
$$
\begin{aligned}
&\cos(2x_1)\sin(3x_2) \\
&= \tfrac12\sin(2x_1 + 3x_2) \\
&\qquad - \tfrac12\sin(2x_1 - 3x_2)
\end{aligned}
$$
입니다. $q = (2, 3)$과 $q = (2, -3)$인 두 파동의 일차결합입니다. 삼각단항식에서는 $m_1$, $m_2$가 $0$ 이상이지만, 비스듬한 파동으로 쓰면 음수인 성분이 나타납니다.
:::

:::counterexample[상자 밖에서는 $h$에 가까워지지 않는다]
$k = 1$, $A = 1$, $L = 2$이고 $h(t) = \max\{0, 1 - |t|\}$라 합시다. $H = 1$이고 $h(4) = 0$입니다. $\varepsilon < \tfrac12$이고 $P$가 (3)의 실삼각다항식이면 $P$의 주기는 $4$이므로 $P(4) = P(0)$이고, $|h(0) - P(0)| < \varepsilon$에서 $P(4) > 1 - \varepsilon > \tfrac12$입니다. 따라서 $|h(4) - P(4)| > \tfrac12$이고, (i)의 부등식은 $t = 4$에서 성립하지 않습니다. 상자 밖에서 말할 수 있는 것은 (iii)의 $|h(4) - P(4)| \le 1 + \varepsilon$입니다.
:::

:::counterexample[상자의 경계에서 $0$이 아닌 함수]
$k = 1$, $L = 1$이고 $[-1, 1]$에서 $f(t) = t$라 합시다. 주기가 $2$인 실삼각다항식 $P$는 $P(1) = P(-1)$을 만족합니다. $[-1, 1]$에서 $|f - P| < \varepsilon$이면
$$
\begin{aligned}
2 &= |f(1) - f(-1)| \\
&\le |f(1) - P(1)| \\
&\qquad + |P(-1) - f(-1)| < 2\varepsilon
\end{aligned}
$$
이므로 $\varepsilon > 1$입니다. (3)의 가정 $A < L$은 $h$가 상자의 경계에서 $0$이 되게 해 이런 일을 막습니다.
:::

## 확인 질문

:::check[$h$가 모든 점에서 $0$이면 (3)의 $H$와 $P$는 무엇으로 둘 수 있는가?]
$H = 0$이고, $P$로는 값이 $0$인 상수함수를 쓸 수 있습니다. (1)의 (i)에 의해 상수함수는 실삼각다항식입니다. 증명은 $\eta$의 분모에 $H$가 아니라 $H + 2$를 두었기 때문에 이 경우에도 그대로 통합니다.
:::

:::check[증명에서 $w_0$과 $w_N$을 (가)로 근사할 수 없는 까닭은 무엇인가? 그래도 괜찮은 까닭은?]
$w_0(-L) = 1$이고 $w_0(L) = 0$이라 양 끝값이 다릅니다. 주기가 $2L$인 함수는 $-L$과 $L$에서 값이 같으므로 $w_0$에 고르게 가까이 갈 수 없습니다. $w_N$도 같습니다. 그런데 $h(x, \pm L) = 0$이라 두 함수가 곱해지는 항은 처음부터 $0$이고, 근사할 필요가 없습니다.
:::

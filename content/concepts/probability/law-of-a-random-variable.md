---
title: 확률변수의 분포와 변수 바꾸기
title_en: "The Law of a Random Variable and Change of Variables"
aliases: ["확률변수의 분포(측도론)", "상측도로서의 분포", "분포함수", "여러 확률변수를 묶은 함수의 분포", "ℝᵈ 의 보렐 σ-대수", "law of a random variable", "distribution function", "change of variables formula", "random vector"]
kind: theorem
field: probability
msc: ["60E05", "28A12", "60A10"]
level: grad
summary: "가측함수가 확률을 옮겨 만든 분포를 정의하고, 합성함수의 기댓값이 분포에 대한 적분과 같다는 것을 증명한다. 분포함수의 성질을 보이고, 분포가 분포함수로도, 유계 연속함수의 기댓값으로도 정해진다는 것과 그 여러 변수 꼴을 π-λ 정리로 증명한다."
requires: [probability-space, pi-lambda-theorem, measure, measure-examples, properties-of-measures, sigma-algebra, generated-sigma-algebra, sequence-of-sets, borel-sigma-algebra-on-reals, measurable-function, extended-measurable-function, simple-function-approximation, operations-on-measurable-functions, integral-of-nonnegative-simple-function, integral-of-nonnegative-measurable-function, monotone-convergence-theorem-for-integrals, integrable-function-for-a-measure, bounded-convergence-theorem-for-finite-measures, cumulative-distribution-function, indicator-function, real-function-space, euclidean-metric-on-rn, open-set-in-metric-space, open-ball, topology-examples, continuous-map, continuous-function, limit-at-infinity, upper-bound-and-supremum, derivative-and-monotonicity, rationals-are-dense, rationals-are-countable, operations-on-countable-sets, archimedean-property, absolute-value]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "Definition 1.1, Definition 1.2 (p.25), Proposition 1.6 (p.27), Remark 1.12 (p.28); 2.3절 (p.33)"
    checked: original
    note: "분포는 출처에서도 가측함수로 옮긴 측도이다. (2)는 출처 Proposition 1.6(p.27)과 같은 사실이다. 2.3절(p.33)은 분포함수가 커지고 오른쪽에서 연속이라는 것, P[X = a] 가 그 점에서 뛰는 크기라는 것, 분포함수가 같으면 분포가 같다는 것을 적는다. 이 항목의 (3)과 (4)에 해당한다. 반례 '성분마다 분포가 같아도 벡터의 분포가 다른 경우'는 출처 Remark 1.12(p.28)와 같은 발상이다. 출처는 독립인 두 성분의 벡터 (X₁, X₂) 와 (X₁, X₁) 을 견준다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "Example 1.4.3 (p.7–8), Definition 1.4.4 (p.8); Definition 2.2.7 (p.23)"
    checked: original
    note: "출처의 분포함수는 F_X(x) = P(X ≤ x) 로 이 항목과 같고, 두 확률변수의 결합분포함수도 (5)와 같은 꼴이다. Example 1.4.3 은 한 확률공간 위의 서로 다른 두 함수 ω 와 1 − ω 가 같은 분포를 갖는 예이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
확률공간, 확률변수, $\mathbb{E}$는 [[probability-space|확률공간과 확률변수]]의 것이다. 두 가측공간 사이의 가측함수는 [[measurable-function|가측함수]]의 것이고, $[0, \infty]$ 값 함수의 가측성은 [[extended-measurable-function|∞ 까지의 값을 갖는 가측함수]]의 것이다. 단조증가는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이다. 위상공간의 보렐 σ-대수는 [[borel-sigma-algebra-on-reals|ℝ 의 보렐 σ-대수]]의 것이다. 아래에서 $(\Omega, \mathcal{F}, P)$는 확률공간이고 $d$는 자연수이다.

**분포.** $(S, \mathcal{S})$가 가측공간이고 $T : \Omega \to S$가 $\mathcal{F}$와 $\mathcal{S}$에 대하여 가측이라 하자. $B \in \mathcal{S}$에서
$$
P_T(B) = P(T \in B) = P(T^{-1}(B))
$$
로 정한 함수 $P_T$를 $T$의 **분포**(law)라 한다. 확률변수 $X$의 분포 $P_X$는 $\mathscr{B}(\mathbb{R})$ 위의 함수이다. 두 확률변수는 서로 다른 확률공간 위에 있어도 분포가 같을 때 **같은 분포를 갖는다**고 한다.

**분포함수.** 단조증가인 함수 $F : \mathbb{R} \to \mathbb{R}$가 모든 실수 $x$에서 $F(x) = \inf\{F(s) : s > x\}$이고 $\inf\{F(x) : x \in \mathbb{R}\} = 0$, $\sup\{F(x) : x \in \mathbb{R}\} = 1$일 때 $F$를 **분포함수**(distribution function)라 한다. 확률변수 $X$에 대하여 $F_X(x) = P(X \le x)$로 쓴다.

**$\mathbb{R}^d$의 보렐 집합과 여러 확률변수.** [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 거리위상을 준 $\mathbb{R}^d$의 보렐 σ-대수를 $\mathscr{B}(\mathbb{R}^d)$로 쓴다. 확률변수 $X_1, \dots, X_d$에 대하여 $\omega$에서의 값이 $(X_1(\omega), \dots, X_d(\omega))$인 함수를 $\vec{X} : \Omega \to \mathbb{R}^d$로 쓴다. $c \in \mathbb{R}^d$에 대하여
$$
\begin{aligned}
R_c = \{&x \in \mathbb{R}^d : \\
&\text{모든 } i \text{에서 } x_i \le c_i\}
\end{aligned}
$$
로 둔다.

다음이 성립한다. 아래에서 $X$는 확률변수이다.

1. (분포는 확률이다) $P_T$는 $(S, \mathcal{S})$ 위의 측도이고 $P_T(S) = 1$이다.
2. (변수 바꾸기) $B \in \mathcal{S}$라 하자.
   - (i) $g : S \to [0, \infty]$가 $\mathcal{S}$-가측이면 $g \circ T$는 $\mathcal{F}$-가측이고
     $$
     \int_{\{T \in B\}} g \circ T\,dP = \int_B g\,dP_T
     $$
     이다.
   - (ii) $g : S \to \mathbb{R}$가 $\mathcal{S}$-가측이면, 확률변수 $g(T) = g \circ T$가 적분가능한 것은 정확히 $g$가 $P_T$-적분가능할 때이고, 이때 (i)의 등식이 성립한다. 특히 $\mathbb{E}(g(T)) = \int g\,dP_T$이다.
3. (분포함수)
   - (i) 분포함수 $F$는 모든 점에서 $0 \le F(x) \le 1$이고 $-\infty$에서 $0$으로, $\infty$에서 $1$로 수렴한다.
   - (ii) $F_X$는 분포함수이다. $s < t$이면 $P(s < X \le t) = F_X(t) - F_X(s)$이다.
   - (iii) $P(X < x) = \sup\{F_X(s) : s < x\}$이다. $F_X$가 $x$에서 연속인 것은 정확히 $P(X = x) = 0$일 때이다.
   - (iv) 이산 확률공간에서 $F_X$는 $X$의 [[cumulative-distribution-function|누적분포함수]]이다.
4. (분포를 정하는 것) $Y$가 확률공간 $(\Omega', \mathcal{F}', P')$ 위의 확률변수라 하자. 다음은 서로 같은 말이다.
   - (a) $X$와 $Y$는 같은 분포를 갖는다.
   - (b) $F_X = F_Y$이다.
   - (c) 모든 유계 연속함수 $g : \mathbb{R} \to \mathbb{R}$에서 $\mathbb{E}(g(X)) = \mathbb{E}'(g(Y))$이다.
5. (여러 변수)
   - (i) $R_c$ 꼴의 집합 전체는 $\mathbb{R}^d$ 위의 π-계이고 $\mathscr{B}(\mathbb{R}^d)$를 생성한다. $B_1, \dots, B_d$가 보렐 집합이면, 모든 $i$에서 $x_i \in B_i$인 $x \in \mathbb{R}^d$ 전체는 $\mathscr{B}(\mathbb{R}^d)$의 원소이다.
   - (ii) 함수 $(X_1, \dots, X_d) : \Omega \to \mathbb{R}^d$가 $\mathcal{F}$와 $\mathscr{B}(\mathbb{R}^d)$에 대하여 가측인 것은 정확히 모든 $X_i$가 확률변수일 때이다.
   - (iii) 연속함수 $g : \mathbb{R}^d \to \mathbb{R}$는 $\mathscr{B}(\mathbb{R}^d)$-가측이다. $g$가 $\mathscr{B}(\mathbb{R}^d)$-가측이면 $g(X_1, \dots, X_d)$는 확률변수이다.
   - (iv) 확률변수 $X_1, \dots, X_d$와 $(\Omega', \mathcal{F}', P')$ 위의 확률변수 $Y_1, \dots, Y_d$에서 $\vec{X}$와 $\vec{Y}$의 분포가 같은 것은 정확히 모든 $c \in \mathbb{R}^d$에서
     $$
     P(\vec{X} \in R_c) = P'(\vec{Y} \in R_c)
     $$
     일 때이다. 왼쪽은 $P(X_1 \le c_1, \dots, X_d \le c_d)$이다.
:::

:::english
Let $(\Omega, \mathcal{F}, P)$ be a probability space and $d$ a natural number. If $(S, \mathcal{S})$ is a measurable space and $T : \Omega \to S$ is measurable, the function $P_T(B) = P(T \in B)$, $B \in \mathcal{S}$, is the **law** of $T$. For a random variable $X$ the law $P_X$ is defined on $\mathscr{B}(\mathbb{R})$. Two random variables, possibly on different probability spaces, **have the same law** if their laws are equal. An increasing function $F : \mathbb{R} \to \mathbb{R}$ is a **distribution function** if $F(x) = \inf\{F(s) : s > x\}$ for all $x$, $\inf F = 0$ and $\sup F = 1$. Put $F_X(x) = P(X \le x)$. Let $\mathscr{B}(\mathbb{R}^d)$ be the Borel σ-algebra of $\mathbb{R}^d$ with the Euclidean metric. For random variables $X_1, \dots, X_d$ let $\vec{X}$ be the function whose value at $\omega$ is $(X_1(\omega), \dots, X_d(\omega))$, and for $c \in \mathbb{R}^d$ let $R_c = \{x \in \mathbb{R}^d : x_i \le c_i \text{ for all } i\}$.

1. $P_T$ is a measure on $(S, \mathcal{S})$ with $P_T(S) = 1$.
2. Let $B \in \mathcal{S}$. (i) If $g : S \to [0, \infty]$ is measurable, then $g \circ T$ is $\mathcal{F}$-measurable and $\int_{\{T \in B\}} g \circ T\,dP = \int_B g\,dP_T$. (ii) If $g : S \to \mathbb{R}$ is measurable, then $g(T) = g \circ T$ is integrable if and only if $g$ is $P_T$-integrable, and then the same equation holds; in particular $\mathbb{E}(g(T)) = \int g\,dP_T$.
3. (i) A distribution function has values in $[0, 1]$ and tends to $0$ at $-\infty$ and to $1$ at $\infty$. (ii) $F_X$ is a distribution function, and $P(s < X \le t) = F_X(t) - F_X(s)$ for $s < t$. (iii) $P(X < x) = \sup\{F_X(s) : s < x\}$, and $F_X$ is continuous at $x$ if and only if $P(X = x) = 0$. (iv) On a discrete probability space $F_X$ is the cumulative distribution function of $X$.
4. Let $Y$ be a random variable on a probability space $(\Omega', \mathcal{F}', P')$. The following are equivalent: (a) $X$ and $Y$ have the same law; (b) $F_X = F_Y$; (c) $\mathbb{E}(g(X)) = \mathbb{E}'(g(Y))$ for every bounded continuous $g : \mathbb{R} \to \mathbb{R}$.
5. (i) The sets $R_c$ form a π-system on $\mathbb{R}^d$ generating $\mathscr{B}(\mathbb{R}^d)$. If $B_1, \dots, B_d$ are Borel sets, the set of all $x \in \mathbb{R}^d$ with $x_i \in B_i$ for all $i$ is in $\mathscr{B}(\mathbb{R}^d)$. (ii) A function $(X_1, \dots, X_d) : \Omega \to \mathbb{R}^d$ is measurable with respect to $\mathcal{F}$ and $\mathscr{B}(\mathbb{R}^d)$ if and only if every $X_i$ is a random variable. (iii) Continuous functions $g : \mathbb{R}^d \to \mathbb{R}$ are $\mathscr{B}(\mathbb{R}^d)$-measurable, and if $g$ is $\mathscr{B}(\mathbb{R}^d)$-measurable then $g(X_1, \dots, X_d)$ is a random variable. (iv) For random variables $X_1, \dots, X_d$ and random variables $Y_1, \dots, Y_d$ on $(\Omega', \mathcal{F}', P')$, $\vec{X}$ and $\vec{Y}$ have the same law if and only if $P(X_1 \le c_1, \dots, X_d \le c_d) = P'(Y_1 \le c_1, \dots, Y_d \le c_d)$ for all $c \in \mathbb{R}^d$.
:::

## 직관

확률변수의 평균이나 분산을 구할 때 우리는 표본공간이 무엇이었는지를 거의 잊고 지냅니다. 필요한 것은 어떤 값이 얼마나 자주 나오는가뿐입니다. 분포는 바로 그 정보입니다. 시험 답안지를 모두 점수별로 쌓아 놓으면 누가 쓴 답안인지는 사라지지만 평균을 구하는 데는 지장이 없는 것과 같습니다. 변수 바꾸기 공식이 그것을 식으로 적은 것입니다.

분포는 보렐 집합 전체에서 정해진 함수라서 통째로 적기 어렵습니다. 그런데 π-λ 정리 덕분에 $X \le x$의 확률, 곧 실수 하나마다 수 하나를 적은 분포함수만 알면 충분합니다. 분포함수는 왼쪽에서 오른쪽으로 쓸어 가며 모인 확률을 적은 눈금이고, 어떤 점에서 뛰는 만큼이 그 점 하나의 확률입니다.

## 증명

:::idea
(2)는 지시함수에서 시작해 단순함수, 단조 수렴으로 넓힌다. (3)은 측도의 연속성을 반직선의 열에 쓴 것이다. (4)에서 분포함수가 분포를 정하는 것은 반직선 전체가 보렐 집합을 생성하는 π-계이기 때문이다. 연속함수에서 분포함수로 돌아올 때에는 반직선의 지시함수를 꺾은선 모양의 연속함수로 위에서 누른다. (5)는 열린집합을 유리수 끝점의 상자들로 덮는다.
:::

:::hint
(4)에서 $x$와 자연수 $n$을 정하고, $t \le x$에서 $1$, $t \ge x + 1/n$에서 $0$이며 그 사이를 곧게 잇는 함수의 기댓값을 $F_X(x)$와 $F_Y(x + 1/n)$ 사이에 끼우라.
:::

:::hint
(5)의 (i)에서 먼저 $\{x : x_i \le c\}$가 $R_c$들의 가산 합집합임을 보이라. 그러면 좌표 하나를 읽는 함수가 모두 가측이다.
:::

:::proof
**(1)** $P_T$는 [[measure-examples|측도의 예]]의 (7)의 상측도를 $\mathcal{S}$로 줄인 것이고 $P_T(S) = P(\Omega) = 1$이다. (M1), (M2)는 $\mathcal{S}$로 줄여도 성립한다.

**(2)** (i) $a \ge 0$이면 $\{g \circ T > a\} = T^{-1}(\{g > a\}) \in \mathcal{F}$이다. 먼저 $B = S$인 경우를 보자. $A \in \mathcal{S}$이면 $\chi_A \circ T = \chi_{T^{-1}(A)}$의 적분은 $P(T \in A) = P_T(A)$이므로 $g = \chi_A$에서 성립하고, [[integral-of-nonnegative-simple-function|0 이상인 단순함수의 적분]]의 (4)에 의해 $0$ 이상인 단순함수에서도 성립한다. 일반적인 $g$에서는 [[simple-function-approximation|단순함수와 단순함수로 근사하기]]의 (6)의 표준 근사열 $s_k^g$가 점마다 증가하며 $g$로 가고, $s_k^g \circ T$는 증가하며 $g \circ T$로 간다. [[monotone-convergence-theorem-for-integrals|적분의 단조 수렴 정리]]의 (1)을 두 쪽에 쓰면 등식을 얻는다. $B$가 일반적이면 $g\chi_B$에 이것을 쓴다. $(g\chi_B) \circ T = (g \circ T)\chi_{\{T \in B\}}$이기 때문이다.

(ii) $|g| \circ T = |g \circ T|$이고 $g^{\pm} \circ T = (g \circ T)^{\pm}$이므로 (i)을 $|g|$, $g^+$, $g^-$에 쓰면 된다.

**(3)** (i) $\inf$와 $\sup$의 값에서 $0 \le F(x) \le 1$이다. $\varepsilon > 0$이면 $F(b) > 1 - \varepsilon$인 $b$가 있고, 단조증가이므로 $x \ge b$인 모든 $x$에서 $1 - \varepsilon < F(x) \le 1$이다. $-\infty$에서도 같다.

(ii) $x \le y$이면 $\{X \le x\} \subseteq \{X \le y\}$이므로 단조증가이고, 차의 식은 [[measure|측도와 측도공간]]의 (2)이다. $\{X \le x\}$는 감소하는 사건 $\{X \le x + 1/n\}$의 교집합이므로 [[properties-of-measures|측도의 연속성]]의 (2)에 의해 $F_X(x) = \inf\{F_X(x + 1/n) : n \in \mathbb{N}\}$이고, 단조증가이므로 이것은 $\inf\{F_X(s) : s > x\}$이다. 사건 $\{X \le -n\}$은 감소하고 교집합이 $\emptyset$이므로 $\inf F_X = 0$이고, $\{X \le n\}$은 증가하고 합집합이 $\Omega$이므로 그 항목의 (1)에 의해 $\sup F_X = 1$이다.

(iii) $\{X < x\}$는 증가하는 사건 $\{X \le x - 1/n\}$의 합집합이므로 $P(X < x)$는 $F_X(x - 1/n)$의 상한이고, 단조증가이므로 첫 등식을 얻는다. 따라서
$$
\begin{aligned}
&P(X = x) \\
&\quad = F_X(x) - \sup\{F_X(s) : s < x\}
\end{aligned}
$$
이다. 이것이 $0$이면 $\varepsilon > 0$에 대하여 $F_X(s) > F_X(x) - \varepsilon$인 $s < x$와 $F_X(t) < F_X(x) + \varepsilon$인 $t > x$가 있고, $(s, t)$ 안의 모든 점에서 $F_X$의 값은 $F_X(x)$와 $\varepsilon$보다 적게 차이 난다. 곧 $x$에서 연속이다. $P(X = x) = \delta > 0$이면 $s < x$인 모든 $s$에서 $F_X(s) \le F_X(x) - \delta$이므로 연속이 아니다.

(iv) 두 함수의 정의가 같은 식이다.

**(4)** (b)이면 (a)이다. $\{t : t \le c\}$ 꼴의 집합 전체는 $c$, $c'$에서 나온 둘의 교집합이 $\min\{c, c'\}$에서 나온 것이므로 π-계이고, [[borel-sigma-algebra-on-reals|ℝ 의 보렐 σ-대수]]의 (3)의 (vi)에 의해 $\mathscr{B}(\mathbb{R})$를 생성한다. $P_X$와 $P'_Y$는 이 위에서 같고 전체의 측도가 모두 $1$이므로 [[pi-lambda-theorem|π-λ 정리와 유한 측도의 유일성]]의 (3)에 의해 같다.

(a)이면 (c)이다. 유계 연속함수는 [[measurable-function|가측함수]]의 (4)의 (iii)에 의해 보렐 가측이고 [[bounded-convergence-theorem-for-finite-measures|유한 측도에서의 유계 수렴 정리]]의 (3)에 의해 유한 측도에 대하여 적분가능하므로 (2)의 (ii)에 의해 두 쪽은 같은 측도에 대한 $g$의 적분이다.

(c)이면 (b)이다. 실수 $x$와 자연수 $n$에 대하여
$$
\begin{aligned}
&g_n(t) \\
&\quad = \min\{1, \max\{0, 1 - n(t - x)\}\}
\end{aligned}
$$
로 두자. $g_n$은 값이 $0$과 $1$ 사이인 연속함수이고, $t \le x$이면 $g_n(t) = 1$, $t \ge x + 1/n$이면 $g_n(t) = 0$이다. 그래서
$$
\begin{aligned}
F_X(x) &\le \mathbb{E}(g_n(X)) = \mathbb{E}'(g_n(Y)) \\
&\le F_Y(x + 1/n)
\end{aligned}
$$
이다. 모든 $n$에서 성립하므로 (3)의 (ii)에 의해 $F_X(x) \le F_Y(x)$이다. $X$와 $Y$를 바꾸면 거꾸로 된 부등식을 얻는다.

**(5)** (i) $R_c \cap R_{c'}$은 $i$번째 성분이 $\min\{c_i, c'_i\}$인 점에서 나온 것이므로 π-계이다. 이 집합족이 생성한 σ-대수를 $\mathcal{G}$라 하고, $x$에서의 값이 $x_i$인 함수를 $p_i : \mathbb{R}^d \to \mathbb{R}$라 하자. $|x_i - y_i| \le \lVert x - y \rVert$이므로 $p_i$는 연속이고 $\{p_i \le c\}$는 닫힌집합이다. $R_c$는 이런 닫힌집합 $d$개의 교집합이므로 $\mathcal{G} \subseteq \mathscr{B}(\mathbb{R}^d)$이다.

거꾸로 실수 $c$와 $i$를 정하면 $\{p_i \le c\}$는, $i$번째 성분이 $c$이고 나머지가 $n$인 점 $c^{(n)}$에서 나온 $R_{c^{(n)}}$들의 합집합이므로 $\mathcal{G}$의 원소이다. 그래서 모든 $p_i$는 $\mathcal{G}$-가측이고, $a, b \in \mathbb{R}^d$에 대하여 $a_i < x_i < b_i$가 모든 $i$에서 성립하는 $x$ 전체 $Q(a, b)$는 $\mathcal{G}$의 원소이다. $U \subseteq \mathbb{R}^d$가 열린집합이고 $x \in U$라 하자. $\lVert y - x \rVert < r$인 모든 $y$가 $U$에 드는 $r > 0$을 잡고, 유리수 $a_i$, $b_i$를 $x_i - r/d < a_i < x_i < b_i < x_i + r/d$가 되게 잡으면([[rationals-are-dense|유리수의 조밀성]]의 (2)), [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 (3)의 (iii)에 의해 $x \in Q(a, b) \subseteq U$이다. 곧 $U$는 성분이 모두 유리수이고 $Q(a, b) \subseteq U$인 $(a, b)$에서 나온 $Q(a, b)$ 전체의 합집합이다. 성분이 유리수인 $(a, b)$ 전체는 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (3)과 (4)의 (iii)에 의해 가산이므로 한 열로 늘어놓고, $Q(a, b) \subseteq U$가 아닌 번호에는 $\emptyset$을 두면 $U \in \mathcal{G}$를 얻는다. 따라서 $\mathscr{B}(\mathbb{R}^d) = \mathcal{G}$이다. 마지막 문장의 집합은 $p_i^{-1}(B_i)$ $d$개의 교집합이다.

(ii) $\vec{X}$가 가측이면 $X_i = p_i \circ \vec{X}$가 가측이다. 거꾸로 모든 $X_i$가 확률변수이면 $\vec{X}^{-1}(R_c)$는 사건 $\{X_i \le c_i\}$들의 교집합이므로 [[measurable-function|가측함수]]의 (1)과 (i)에 의해 $\vec{X}$는 가측이다.

(iii) 첫 문장은 [[borel-sigma-algebra-on-reals|ℝ 의 보렐 σ-대수]]의 (5)이고, 둘째는 (ii)와 가측함수의 합성이다.

(iv) $\mathscr{B}(\mathbb{R}^d)$ 위의 확률 $P_{\vec{X}}$와 $P'_{\vec{Y}}$가 모든 $R_c$에서 같으면, (i)과 [[pi-lambda-theorem|π-λ 정리와 유한 측도의 유일성]]의 (3)에 의해 같다. 거꾸로는 분명하다.
:::

## 예시와 반례

:::example[다른 확률공간 위에 있으면서 분포가 같은 두 확률변수]
주사위의 확률공간 $\{1, \dots, 6\}$에서 눈이 짝수이면 $1$, 홀수이면 $0$인 확률변수를 $X$라 하고, 동전의 확률공간 $\{0, 1\}$에서 $Y(\omega) = \omega$라 합시다. 둘 다 $x < 0$에서 $0$, $0 \le x < 1$에서 $1/2$, $1 \le x$에서 $1$인 분포함수를 가지므로 (4)에 의해 분포가 같습니다. 따라서 $\mathbb{E}(g(X))$와 $\mathbb{E}'(g(Y))$는 모든 유계 연속함수 $g$에서 $\tfrac12 g(0) + \tfrac12 g(1)$로 같습니다.
:::

:::counterexample[성분마다 분포가 같아도 벡터의 분포가 다른 경우]
$\Omega = \{-1, 1\}$ 위의 균등 확률공간에서 $X(\omega) = \omega$, $Y(\omega) = -\omega$라 합시다. $X$와 $Y$는 같은 분포를 갖습니다. 그러나 $(X, X)$와 $(X, Y)$의 분포는 다릅니다. $P(X \le -1, X \le -1) = 1/2$인데 $P(X \le -1, Y \le -1) = 0$입니다. (5)의 (iv)에서 성분마다의 분포함수만 견주어서는 모자랍니다.
:::

## 확인 질문

:::check[$P(X = c) = 1$이면 $X$의 분포함수는 어떤 함수인가?]
$x < c$에서 $0$, $x \ge c$에서 $1$입니다. $c$에서 왼쪽 값들의 상한은 $0$이고 $F_X(c) = 1$이므로 (3)의 (iii)대로 뛰는 크기 $1$이 $P(X = c)$입니다. 그 밖의 점에서는 연속입니다.
:::

:::check[분포함수의 정의에서 오른쪽 조건 $F(x) = \inf\{F(s) : s > x\}$를 왼쪽 조건으로 바꾸면 $F_X$가 그것을 만족하는가?]
일반적으로는 아닙니다. 왼쪽 조건 $F(x) = \sup\{F(s) : s < x\}$는 (3)의 (iii)에 의해 $P(X = x) = 0$이라는 뜻이므로, 값이 $c$인 상수 확률변수에서는 $x = c$에서 깨집니다. $P(X < x)$를 분포함수로 삼는 책에서는 왼쪽 조건이 성립합니다.
:::

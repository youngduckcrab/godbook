---
title: 감마밀도와 베타밀도
title_en: Gamma and Beta Densities
aliases: [감마분포, 베타분포, 지수밀도, 지수분포, 베타 함수, "감마–베타 관계", 되돌림 조건, gamma distribution, beta distribution, exponential distribution, beta function, "gamma–beta relation"]
kind: theorem
field: probability
msc: ["60E05", "62E15", "33B15"]
level: undergrad
summary: "양수 전체 위의 감마밀도와 구간 (0, 1) 위의 베타밀도를 정하고, 모든 실수 지수의 적률이 언제 유한한지와 그 값을 감마함수로 적는다. 비율이 같고 독립인 두 감마 통계량의 합과 비가 독립이라는 것, 합은 감마밀도를, 비는 베타밀도를 가진다는 것을 변수 바꾸기로 증명한다. 좌표공간에서 구한 밀도를 임의의 표본공간 위의 통계량으로 옮기는 조건도 함께 적는다."
requires: [probability-density-on-an-open-set, expectation-with-respect-to-a-density, density-of-a-statistic, independence-and-samples-with-densities, integral-on-an-open-set, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, integral-over-a-jordan-measurable-set, jordan-measurable-set, continuously-differentiable-map, invertible-linear-maps, determinant, extreme-value-theorem-for-compact-spaces, gamma-function, gamma-functional-equation, real-power, exponential-function, extended-nonnegative-reals]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "표기표의 Gamma(α, β), Exp(λ) 줄; 3.3절, Example 3.15 (p.20); 3.4.3절 (p.22); 4.2절 Main Theorems and Proofs, Theorem 4.10, Remark 4.11 (p.27); 4.3절 Worked Examples, Example 4.16, Example 4.17 (p.28); 8.3절, Example 8.14 (p.66); 부록 A 의 첫머리 (p.217)"
    checked: original
    note: "출처는 감마분포를 모양 α 와 비율 β 로 적는다. 이 항목의 모양 a 와 비율 λ 에 해당한다. (7)의 (i)은 Example 4.17 과 같은 변환 x = uv, y = u(1 − v) 로 계산한다. 출처는 비율이 1 인 경우를 적었고 이 항목은 비율이 λ 로 같은 경우를 적는다. (7)의 (ii)는 Example 4.16 이 지수분포에서 합성곱과 귀납법으로 보인 것을 (i)의 귀납법으로 증명한다. (1), (2)는 이 사이트의 밀도와 사건의 정의에서 필요한 것이다. Example 3.15(p.20)의 지수분포의 적률 k!/λ^k 는 (4)에서 a = 1 로 둔 것이다. 3.4.3절(p.22)의 Gamma(5, 1) 에서 E[1/X] = 1/4 과 Example 8.14(p.66)의 E[1/T] = λ/(n − 1) 은 (4)를 지수 −1 에서 쓴 값이다. 부록 A 의 첫머리(p.217)는 B(a, b) = Γ(a)Γ(b)/Γ(a + b) 를 적는다."
  - ref: statproofbook
    loc: "Definition: Gamma distribution (D/gam), Beta distribution (D/beta); Proof: gam-pdf, gam-scal, gam-mean, gam-var, exp-gam, beta-pdf, beta-mean, beta-var"
    checked: original
    note: "출처는 감마분포를 Gam(a, b), 베타분포를 Bet(α, β) 로 적고 밀도, 평균, 분산을 따로 증명한다. 평균과 분산은 거듭제곱을 밀도에 합쳐 모수가 바뀐 밀도의 적분이 1 이라는 것으로 계산한다(gam-mean, gam-var, beta-mean, beta-var). (4)와 (6)은 같은 계산을 모든 실수 지수에서 하고 값이 ∞ 인 경우를 함께 적는다. (5)의 척도 식은 gam-scal 의 것이고, 지수밀도가 모양이 1 인 감마밀도라는 것은 exp-gam 의 것이다."
  - ref: kolesar-eco517-lecture-notes
    loc: "1강 5.2절의 Beta, Exponential (p.15)"
    checked: original
    note: "베타분포와 지수분포의 밀도와 평균, 분산을 적은 목록이다. 증명은 이 항목의 (4)와 (6)이 한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
밀도, 사건, 확률은 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 것이고, 기댓값과 분산은 [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 것이다. 통계량의 밀도와 $\{T \in B\}$는 [[density-of-a-statistic|연속인 통계량의 밀도]]의 것이고, 묶음 $x(i)$, $q_1 \otimes \cdots \otimes q_r$, $(T_1, \dots, T_r)$, 밀도의 뜻으로 독립, 표본은 [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 것이다. $\int_U f$와 뺄 수 있는 집합은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이고, $V_1 \frown V_2$는 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 것이다. 감마함수 $\Gamma$는 [[gamma-function|감마함수]]의 것이고, 양수의 실수 거듭제곱은 [[real-power]]의 것이며, $e^x$은 [[exponential-function|지수함수]] $\exp(x)$이다. $[0, \infty]$와 그 연산은 [[extended-nonnegative-reals]]의 것이다. $n$, $r$는 자연수이고, $U$, $V$, $W$는 유클리드 공간의 공집합이 아닌 열린집합이며, $p$는 $U$ 위의 밀도이다.

**되돌림 조건.** 연속인 사상 $T : U \to V$가 다음을 모두 만족할 때 $T$가 **되돌림 조건**을 만족한다고 하자. 이 이름은 밀도를 옮기는 데 쓰려고 이 항목에서 정한 것이다. 이 조건은 $U$, $V$, $T$만으로 정해지고 밀도에 따르지 않는다.

- $V$의 모든 사건 $B$에서 $\{T \in B\}$는 $U$의 사건이다.
- $V$에서 뺄 수 있는 모든 집합 $M$에서 $\{T \in M\}$은 $U$에서 뺄 수 있는 집합이다.

**감마밀도.** 양의 실수 $a$, $\lambda$에 대하여
$$
\gamma_{a,\lambda}(x) = \frac{\lambda^a}{\Gamma(a)}\,x^{a-1}e^{-\lambda x}
$$
로 정한 함수 $\gamma_{a,\lambda} : (0, \infty) \to \mathbb{R}$를 모양이 $a$이고 비율이 $\lambda$인 **감마밀도**(gamma density)라 한다. $\gamma_{1,\lambda}(x) = \lambda e^{-\lambda x}$를 비율이 $\lambda$인 **지수밀도**(exponential density)라 한다.

**베타 함수와 베타밀도.** 양의 실수 $a$, $b$에 대하여
$$
\begin{aligned}
&\operatorname{Beta}(a, b) \\
&\quad = \int_{(0,1)} u^{a-1}(1-u)^{b-1}\,du
\end{aligned}
$$
를 **베타 함수**(beta function)의 값이라 하고((6)에 의해 양의 실수이다),
$$
\beta_{a,b}(u) = \frac{u^{a-1}(1-u)^{b-1}}{\operatorname{Beta}(a, b)}
$$
로 정한 함수 $\beta_{a,b} : (0, 1) \to \mathbb{R}$를 **베타밀도**(beta density)라 한다.

다음이 성립한다. $a$, $b$, $\lambda$는 양의 실수이다.

1. (되돌림 조건의 확인)
   - (i) $p$가 연속이고 모든 값이 양수이며 연속인 $T : U \to V$가 $p$에 관한 밀도를 가지면, $T$는 되돌림 조건을 만족한다.
   - (ii) $U$와 $V$가 같은 $\mathbb{R}^n$의 열린집합이고 $T : U \to V$가 [[continuously-differentiable-map|연속미분가능]]하고 단사이며 모든 점에서 전미분이 [[invertible-linear-maps|가역]]이면, $T$는 되돌림 조건을 만족한다.
   - (iii) $U = V_1 \frown \cdots \frown V_r$이면, $x$를 $x(i)$로 보내는 사상 $U \to V_i$는 되돌림 조건을 만족한다.
   - (iv) $T : U \to V$와 $S : V \to W$가 되돌림 조건을 만족하면 $S \circ T$도 그렇다.
2. (밀도 옮기기) $T : U \to V$가 되돌림 조건을 만족하고 $q$가 $T$의 밀도라 하자. $M$이 $V$에서 뺄 수 있는 집합이고($M = \emptyset$이어도 된다), $S : V - M \to W$가 연속이며, $s$가 밀도 $q|_{V-M}$에 관한 $S$의 밀도라 하자. 그러면 $N = \{T \in M\}$은 $U$에서 뺄 수 있는 집합이고, $s$는 $x$를 $S(T(x))$로 보내는 통계량 $U - N \to W$의 ($p|_{U-N}$에 관한) 밀도이다.
3. (감마 적분) 실수 $c$에 대하여 $[0, \infty]$에서, $c > 0$이면
   $$
   \int_{(0,\infty)} x^{c-1}e^{-\lambda x}\,dx = \frac{\Gamma(c)}{\lambda^c}
   $$
   이고 $c \le 0$이면 왼쪽은 $\infty$이다. 따라서 $\gamma_{a,\lambda}$는 $(0, \infty)$ 위의 밀도이고, 연속이며 모든 값이 양수이다.
4. (감마밀도의 적률) $T : U \to (0, \infty)$가 $\gamma_{a,\lambda}$를 밀도로 가진다고 하자. 실수 $c$에 대하여 $a + c > 0$이면
   $$
   \mathbb{E}_p(T^c) = \frac{\Gamma(a+c)}{\Gamma(a)\,\lambda^c}
   $$
   이고, $a + c \le 0$이면 $\mathbb{E}_p(T^c) = \infty$이다. 특히 $\mathbb{E}_p(T) = a/\lambda$, $\operatorname{Var}_p(T) = a/\lambda^2$이다. $a > 1$이면 $\mathbb{E}_p(1/T) = \lambda/(a-1)$이고, $a \le 1$이면 $\mathbb{E}_p(1/T) = \infty$이다.
5. (척도와 지수밀도) $T : U \to (0, \infty)$가 $\gamma_{a,\lambda}$를 밀도로 가지고 $c > 0$이면, $cT$는 $\gamma_{a,\lambda/c}$를 밀도로 가진다. 특히 $2\lambda T$는 $\gamma_{a,1/2}$를 밀도로 가진다. $a = 1$이면 $0$ 이상인 모든 실수 $c$에서 $\{T > c\}$는 사건이고 $P_p(T > c) = e^{-\lambda c}$이다.
6. (베타 함수와 베타밀도의 적률) $0 < \operatorname{Beta}(a, b) < \infty$이고
   $$
   \operatorname{Beta}(a, b) = \frac{\Gamma(a)\,\Gamma(b)}{\Gamma(a+b)}
   $$
   이다. 따라서 $\operatorname{Beta}(a, b) = \operatorname{Beta}(b, a)$이고, $\beta_{a,b}$는 $(0, 1)$ 위의 밀도이며 연속이고 모든 값이 양수이다. $T : U \to (0, 1)$이 $\beta_{a,b}$를 밀도로 가지고 $c$, $d$가 실수이면, $a + c > 0$이고 $b + d > 0$일 때
   $$
   \begin{aligned}
   &\mathbb{E}_p\bigl(T^c(1-T)^d\bigr) \\
   &\quad = \frac{\operatorname{Beta}(a+c, b+d)}{\operatorname{Beta}(a, b)}
   \end{aligned}
   $$
   이고, 그렇지 않으면 왼쪽은 $\infty$이다. 특히
   $$
   \begin{aligned}
   \mathbb{E}_p(T) &= \frac{a}{a+b}, \\
   \operatorname{Var}_p(T) &= \frac{ab}{(a+b)^2(a+b+1)}
   \end{aligned}
   $$
   이다.
7. (합과 비)
   - (i) $X : U \to (0, \infty)$와 $Y : U \to (0, \infty)$가 밀도의 뜻으로 독립이고 각각 $\gamma_{a,\lambda}$, $\gamma_{b,\lambda}$를 밀도로 가지며 $(X, Y)$가 되돌림 조건을 만족한다고 하자. 그러면 $X + Y$와 $X/(X + Y)$는 밀도의 뜻으로 독립이고, 각각 $\gamma_{a+b,\lambda}$, $\beta_{a,b}$를 밀도로 가진다.
   - (ii) $a_1, \dots, a_r$가 양의 실수이고, $X_1, \dots, X_r : U \to (0, \infty)$가 밀도의 뜻으로 독립이며 $X_i$가 $\gamma_{a_i,\lambda}$를 밀도로 가지고 $(X_1, \dots, X_r)$가 되돌림 조건을 만족한다고 하자. 그러면 $X_1 + \cdots + X_r$는 $\gamma_{a_1+\cdots+a_r,\lambda}$를 밀도로 가진다. 특히 $\gamma_{1,\lambda}$에서 뽑은 크기 $n$인 표본에서 $X_1 + \cdots + X_n$은 $\gamma_{n,\lambda}$를 밀도로 가진다.

(7)의 되돌림 조건은 $p$가 연속이고 모든 값이 양수이면 (1)의 (i)에 의해, $U = (0, \infty)^r$이고 $X_i(x) = x(i)$이면 (1)의 (ii)에 의해 저절로 성립한다.
:::

:::english
Densities, events and probabilities are those of the entry on probability densities on an open set, and expectations and variances those of the entry on expectation with respect to a density. The density of a statistic and $\{T \in B\}$ are those of the entry on the density of a continuous statistic; the blocks $x(i)$, the product $q_1 \otimes \cdots \otimes q_r$, the map $(T_1, \dots, T_r)$, independence with densities and samples are those of the entry on independence with densities. The integral $\int_U f$ and negligible relatively closed subsets are those of the entry on the integral on an open set, and $V_1 \frown V_2$ is that of the entry on iterated integrals on open sets. $\Gamma$ is the gamma function, real powers of positive numbers are as in the entry on real powers, and $e^x$ is the exponential function $\exp(x)$. The set $[0, \infty]$ and its operations are those of the entry on extended nonnegative reals. Here $n$, $r$ are positive integers, $U$, $V$, $W$ are nonempty open subsets of Euclidean spaces, and $p$ is a density on $U$.

**Pull-back condition.** We say that a continuous map $T : U \to V$ satisfies the **pull-back condition** if both of the following hold. The name is chosen in this entry for transferring densities. The condition is determined by $U$, $V$ and $T$ alone and does not depend on a density.

- For every event $B$ of $V$, $\{T \in B\}$ is an event of $U$.
- For every negligible relatively closed subset $M$ of $V$, $\{T \in M\}$ is a negligible relatively closed subset of $U$.

**Gamma densities.** For positive reals $a$, $\lambda$, the function $\gamma_{a,\lambda} : (0, \infty) \to \mathbb{R}$ defined by
$$
\gamma_{a,\lambda}(x) = \frac{\lambda^a}{\Gamma(a)}\,x^{a-1}e^{-\lambda x}
$$
is the **gamma density** with shape $a$ and rate $\lambda$. The function $\gamma_{1,\lambda}(x) = \lambda e^{-\lambda x}$ is the **exponential density** with rate $\lambda$.

**The beta function and beta densities.** For positive reals $a$, $b$,
$$
\begin{aligned}
&\operatorname{Beta}(a, b) \\
&\quad = \int_{(0,1)} u^{a-1}(1-u)^{b-1}\,du
\end{aligned}
$$
is the value of the **beta function** (a positive real by (6)), and the function $\beta_{a,b} : (0, 1) \to \mathbb{R}$ defined by
$$
\beta_{a,b}(u) = \frac{u^{a-1}(1-u)^{b-1}}{\operatorname{Beta}(a, b)}
$$
is the **beta density**.

The following hold, where $a$, $b$, $\lambda$ are positive reals.

1. (Checking the pull-back condition)
   - (i) If $p$ is continuous with all values positive and a continuous $T : U \to V$ has a density with respect to $p$, then $T$ satisfies the pull-back condition.
   - (ii) If $U$ and $V$ are open subsets of the same $\mathbb{R}^n$ and $T : U \to V$ is continuously differentiable and injective with invertible total derivative at every point, then $T$ satisfies the pull-back condition.
   - (iii) If $U = V_1 \frown \cdots \frown V_r$, then the map $U \to V_i$ sending $x$ to $x(i)$ satisfies the pull-back condition.
   - (iv) If $T : U \to V$ and $S : V \to W$ satisfy the pull-back condition, so does $S \circ T$.
2. (Transfer of densities) Let $T : U \to V$ satisfy the pull-back condition and let $q$ be a density of $T$. Let $M$ be a negligible relatively closed subset of $V$ ($M = \emptyset$ is allowed), let $S : V - M \to W$ be continuous, and let $s$ be a density of $S$ with respect to the density $q|_{V-M}$. Then $N = \{T \in M\}$ is a negligible relatively closed subset of $U$, and $s$ is a density (with respect to $p|_{U-N}$) of the statistic $U - N \to W$ sending $x$ to $S(T(x))$.
3. (Gamma integral) For a real $c$, in $[0, \infty]$: if $c > 0$ then
   $$
   \int_{(0,\infty)} x^{c-1}e^{-\lambda x}\,dx = \frac{\Gamma(c)}{\lambda^c},
   $$
   and if $c \le 0$ the left side is $\infty$. Hence $\gamma_{a,\lambda}$ is a density on $(0, \infty)$, continuous with all values positive.
4. (Moments of gamma densities) Let $T : U \to (0, \infty)$ have density $\gamma_{a,\lambda}$. For a real $c$, if $a + c > 0$ then
   $$
   \mathbb{E}_p(T^c) = \frac{\Gamma(a+c)}{\Gamma(a)\,\lambda^c},
   $$
   and if $a + c \le 0$ then $\mathbb{E}_p(T^c) = \infty$. In particular $\mathbb{E}_p(T) = a/\lambda$ and $\operatorname{Var}_p(T) = a/\lambda^2$. If $a > 1$ then $\mathbb{E}_p(1/T) = \lambda/(a-1)$, and if $a \le 1$ then $\mathbb{E}_p(1/T) = \infty$.
5. (Scaling and exponential densities) If $T : U \to (0, \infty)$ has density $\gamma_{a,\lambda}$ and $c > 0$, then $cT$ has density $\gamma_{a,\lambda/c}$. In particular $2\lambda T$ has density $\gamma_{a,1/2}$. If $a = 1$, then for every real $c \ge 0$ the set $\{T > c\}$ is an event and $P_p(T > c) = e^{-\lambda c}$.
6. (The beta function and moments of beta densities) We have $0 < \operatorname{Beta}(a, b) < \infty$ and
   $$
   \operatorname{Beta}(a, b) = \frac{\Gamma(a)\,\Gamma(b)}{\Gamma(a+b)}.
   $$
   Hence $\operatorname{Beta}(a, b) = \operatorname{Beta}(b, a)$, and $\beta_{a,b}$ is a density on $(0, 1)$, continuous with all values positive. If $T : U \to (0, 1)$ has density $\beta_{a,b}$ and $c$, $d$ are reals, then
   $$
   \begin{aligned}
   &\mathbb{E}_p\bigl(T^c(1-T)^d\bigr) \\
   &\quad = \frac{\operatorname{Beta}(a+c, b+d)}{\operatorname{Beta}(a, b)}
   \end{aligned}
   $$
   when $a + c > 0$ and $b + d > 0$, and otherwise the left side is $\infty$. In particular
   $$
   \begin{aligned}
   \mathbb{E}_p(T) &= \frac{a}{a+b}, \\
   \operatorname{Var}_p(T) &= \frac{ab}{(a+b)^2(a+b+1)}.
   \end{aligned}
   $$
7. (Sum and ratio)
   - (i) Let $X : U \to (0, \infty)$ and $Y : U \to (0, \infty)$ be independent with densities, with densities $\gamma_{a,\lambda}$ and $\gamma_{b,\lambda}$ respectively, and let $(X, Y)$ satisfy the pull-back condition. Then $X + Y$ and $X/(X + Y)$ are independent with densities, and their densities are $\gamma_{a+b,\lambda}$ and $\beta_{a,b}$ respectively.
   - (ii) Let $a_1, \dots, a_r$ be positive reals, let $X_1, \dots, X_r : U \to (0, \infty)$ be independent with densities, let $X_i$ have density $\gamma_{a_i,\lambda}$, and let $(X_1, \dots, X_r)$ satisfy the pull-back condition. Then $X_1 + \cdots + X_r$ has density $\gamma_{a_1+\cdots+a_r,\lambda}$. In particular, for a sample of size $n$ from $\gamma_{1,\lambda}$, $X_1 + \cdots + X_n$ has density $\gamma_{n,\lambda}$.

The pull-back condition in (7) holds automatically by (i) of (1) if $p$ is continuous with all values positive, and by (ii) of (1) if $U = (0, \infty)^r$ and $X_i(x) = x(i)$.
:::

## 직관

감마밀도는 $x^{a-1}$과 $e^{-\lambda x}$을 곱한 것을 넓이가 $1$이 되게 나눈 것입니다. $\lambda$는 자를 바꾸는 모수입니다. $x$를 $c$배로 늘이면 비율이 $\lambda/c$로 줄어들 뿐 모양은 그대로입니다. $a$는 $0$ 가까이의 모양을 정합니다. $a > 1$이면 $0$으로 갈 때 밀도가 $0$으로 가고, $a = 1$이면 $\lambda$로 가고, $a < 1$이면 한없이 커집니다.

적률의 계산이 쉬운 까닭은 $x^c$을 곱해도 같은 꼴이 남기 때문입니다. $x^c \cdot x^{a-1}$은 $x^{(a+c)-1}$이므로 적분은 다시 감마함수이고, 유한한지는 $a + c$의 부호만으로 정해집니다. 베타밀도도 같습니다.

(7)은 독립인 두 양의 크기를 "합"과 "합에서 차지하는 몫"으로 바꾸어 적은 것입니다. $x = su$, $y = s(1-u)$이면 지수 부분은 $e^{-\lambda x}e^{-\lambda y} = e^{-\lambda s}$이 되어 $u$가 사라집니다. 비율 $\lambda$가 같아서 생기는 일입니다. 남는 거듭제곱은 $s$만의 식과 $u$만의 식의 곱이므로 합과 몫은 독립입니다.

되돌림 조건은 계산과는 상관없는 뒷정리입니다. 우리는 두 좌표가 $x$, $y$인 가장 간단한 공간에서 밀도를 계산하고, 그 결과를 다른 표본공간의 통계량 $(X, Y)$에 쓰고 싶습니다. 그러려면 좌표공간의 사건을 되돌린 집합이 다시 사건이어야 합니다. 표본공간의 밀도가 연속이고 양수이면 걱정할 것이 없다는 것이 (1)의 (i)입니다.

## 증명

:::idea
(1)은 앞 항목들의 사실을 모은 것이고, 새로 확인할 것은 되돌린 집합의 부피가 $0$이라는 것뿐이다. (6)의 등식과 (7)은 같은 변수 바꾸기 $x = su$, $y = s(1-u)$에서 나온다. $x^{a-1}y^{b-1}e^{-x-y}$을 두 가지로 적분하면 (6)이, 두 감마밀도의 곱을 옮기면 (7)이 나온다. 임의의 표본공간에서는 (2)로 옮긴다.
:::

:::hint
$s \frown u$를 $su \frown s(1-u)$로 보내는 사상의 야코비 행렬식은 얼마인가? 이 사상은 $(0, \infty) \frown (0, 1)$을 무엇으로 보내는가?
:::

:::hint
$[0, \infty]$에서는 $a$와 $b$가 양수가 아니어도 두 적분의 등식이 성립한다. 이것으로 베타 적분이 언제 $\infty$인지도 알 수 있다.
:::

:::proof
[[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (n)을 "밀도 (n)", [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 (n)을 "기댓값 (n)", [[density-of-a-statistic|연속인 통계량의 밀도]]의 (n)을 "통계량 (n)", [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 (n)을 "독립 (n)", [[integral-on-an-open-set|열린집합 위의 적분]]의 (n)을 "적분 (n)", [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (n)을 "반복 (n)", [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (n)을 "바꾸기 (n)"이라 부른다. 지수법칙은 [[real-power]]의 (4)와 [[exponential-function|지수함수]]의 것이다. 아래에 나오는 연속함수는 적분 (2)의 (ii)에 의해 모두 상자마다 적분가능하다.

**(1)의 증명.**

(iv) $B$가 $W$의 사건이면 $\{S \in B\}$는 $V$의 사건이고, $\{S \circ T \in B\} = \{T \in \{S \in B\}\}$는 $U$의 사건이다. 뺄 수 있는 집합도 같다.

(i) 통계량 (2)의 (iii)(그 (나)의 경우)에 의해 첫째 조건이 성립한다. $M$이 $V$에서 뺄 수 있는 집합이라 하고 $N = \{T \in M\}$이라 하자. $V - M$은 열린집합이고 $T$는 연속이므로 $U - N = \{T \in V - M\}$은 열린집합이다. $q$를 $T$의 밀도라 하자. 밀도 (3)의 (iii)에 의해 $M$은 사건이므로 $N$도 사건이고, 통계량 (2)의 (iii)과 밀도 (5)의 (iii)에 의해 $P_p(N) = P_q(M) = 0$이다. $Q$를 $U$에 포함되는 비퇴화 닫힌 상자라 하자. $N \cap Q$는 $Q$에서 닫힌 집합이므로 콤팩트이고 밀도 (2)에 의해 조르당 가측이다. $p$는 연속이고 양수이므로 [[extreme-value-theorem-for-compact-spaces|콤팩트 공간의 최대·최소 정리]]의 (2)에 의해 양수 $m$이 있어 $Q$에서 $m \le p$이다. 따라서 밀도 (3)의 (ii)와 (5)의 (i)에 의해
$$
\begin{aligned}
m \operatorname{vol}(N \cap Q) &= \int_{N \cap Q} m \\
&\le \int_{N \cap Q} p \\
&= P_p(N \cap Q) \\
&\le P_p(N) = 0
\end{aligned}
$$
이다([[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]). 곧 조르당 가측 집합 $N \cap Q$의 부피가 $0$이므로 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (3)에 의해 $N \cap Q$는 부피가 $0$인 집합이다. $N$은 $U$에서 뺄 수 있는 집합이다.

(ii) 첫째 조건은 통계량 (2)의 (iii)(그 (다)의 경우)이다. $M$이 $V$에서 뺄 수 있는 집합이라 하자. 바꾸기의 첫머리에 의해 $V' = T(U)$는 열린집합이고, 역함수 $V' \to U$도 연속미분가능하고 단사이며 모든 점에서 전미분이 가역이다. 적분 (6)의 (i)에 의해 $M \cap V'$은 $V'$에서 뺄 수 있는 집합이고, 바꾸기 (8)의 (i)을 역함수에 쓰면 그 상 $\{T \in M\}$은 $U$에서 뺄 수 있는 집합이다.

(iii) 먼저 $U = V_1 \frown V_2$라 하자. 첫째 조건은 통계량 (2)의 (iii)(그 (라)의 경우)이다. $M$이 $V_1$에서 뺄 수 있는 집합이면 $x \frown y$를 $x$로 보내는 사상으로 $M$을 되돌린 집합은 $M \frown V_2$이고, 이것은 반복 (1)의 (iii)에 의해 $U$에서 뺄 수 있는 집합이다. $V_2$로 가는 사상도 같다. 일반의 $r$에서는, $x$를 앞의 $i$개의 묶음을 이어 붙인 것으로 보내고($i = r$이면 항등사상이다) 그 결과를 마지막 묶음으로 보내면($i = 1$이면 항등사상이다) $x(i)$가 된다. 두 사상이 모두 조건을 만족하므로 (iv)에 의해 합성도 그렇다.

**(2)의 증명.** 되돌림 조건에 의해 $N$은 $U$에서 뺄 수 있는 집합이다. 통계량 (8)의 (ii)에 의해 $q|_{V-M}$은 $T$를 제한한 $T' : U - N \to V - M$의 밀도이다. $R$를 $W$에 포함되는 닫힌 상자라 하자. $s$가 $S$의 밀도이므로 $B = \{S \in R\}$은 $V - M$의 사건이다. $B \cap M = \emptyset$이므로 밀도 (8)의 (i)에 의해 $B$는 $V$의 사건이고, 되돌림 조건에 의해 $\{T \in B\}$는 $U$의 사건이다. $\{T \in B\} \cap N = \emptyset$이므로 다시 밀도 (8)의 (i)에 의해 $\{T \in B\}$는 $U - N$의 사건이고, 이것은 $\{S \circ T' \in R\}$이다. 따라서 통계량 (6)의 (i)에 의해 $s$는 $S \circ T'$의 밀도이다.

**(3)의 증명.** $t$에서의 값이 $t/\lambda$인 함수 $(0, \infty) \to (0, \infty)$에 바꾸기 (7)을 쓰면
$$
\begin{aligned}
&\int_{(0,\infty)} x^{c-1}e^{-\lambda x}\,dx \\
&\quad = \int_{(0,\infty)} \Bigl(\frac{t}{\lambda}\Bigr)^{c-1}e^{-t}\,\frac{1}{\lambda}\,dt \\
&\quad = \frac{1}{\lambda^c}\int_{(0,\infty)} t^{c-1}e^{-t}\,dt
\end{aligned}
$$
이다. 적분 (9)의 (ii)와 [[gamma-function|감마함수]]의 (1), (2)에 의해 마지막 적분은 $c > 0$이면 $\Gamma(c)$, $c \le 0$이면 $\infty$이다. $c = a$로 두면 $\int_{(0,\infty)} \gamma_{a,\lambda} = 1$이다. $\Gamma(a) > 0$이므로([[gamma-function|감마함수]]의 (3)) $\gamma_{a,\lambda}$의 값은 모두 양수이다.

**(4)의 증명.** $x$에서의 값이 $x^c$인 함수는 $(0, \infty)$에서 연속이고 $0$ 이상이므로, 통계량 (2)의 (ii)와 (3)에 의해
$$
\begin{aligned}
\mathbb{E}_p(T^c) &= \frac{\lambda^a}{\Gamma(a)}\int_{(0,\infty)} x^{a+c-1}e^{-\lambda x}\,dx
\end{aligned}
$$
이다. $a + c > 0$이면 이것은 $\lambda^a\,\Gamma(a+c)/(\Gamma(a)\lambda^{a+c})$이고, $a + c \le 0$이면 $\infty$이다. [[gamma-functional-equation|감마함수의 점화식]]의 (1)에 의해 $\Gamma(a+1) = a\Gamma(a)$, $\Gamma(a+2) = (a+1)a\Gamma(a)$이므로 $\mathbb{E}_p(T) = a/\lambda$, $\mathbb{E}_p(T^2) = a(a+1)/\lambda^2$이고, 기댓값 (3)의 (i)에 의해 $\operatorname{Var}_p(T) = a/\lambda^2$이다. $a > 1$이면 $\Gamma(a) = (a-1)\Gamma(a-1)$이므로 $c = -1$의 값은 $\lambda/(a-1)$이다.

**(5)의 증명.** 통계량 (6)의 (iii)에 의해 $cT$의 밀도로
$$
\begin{aligned}
\frac{1}{c}\,\gamma_{a,\lambda}\Bigl(\frac{x}{c}\Bigr) &= \frac{\lambda^a}{c\,\Gamma(a)}\Bigl(\frac{x}{c}\Bigr)^{a-1}e^{-\lambda x/c} \\
&= \frac{(\lambda/c)^a}{\Gamma(a)}\,x^{a-1}e^{-(\lambda/c)x}
\end{aligned}
$$
을 잡을 수 있고, 이것은 $\gamma_{a,\lambda/c}(x)$이다. $c = 2\lambda$이면 비율은 $1/2$이다.

$a = 1$이라 하자. $c = 0$이면 $\{T > 0\} = U$이므로 분명하다. $c > 0$이라 하자. 통계량 (7)의 (i)에 의해 $\{T \le c\}$는 사건이고 $P_p(T > c)$는 $(0, \infty)$의 사건 $(c, \infty)$의 $\gamma_{1,\lambda}$에 관한 확률이다. 점 $c$를 빼고(적분 (6)) 적분 (5)의 (iii)으로 $(0, c)$와 $(c, \infty)$로 나눈 뒤 $x = t + c$로 바꾸면(바꾸기 (7))
$$
\begin{aligned}
P_p(T > c) &= \int_{(c,\infty)} \lambda e^{-\lambda x}\,dx \\
&= e^{-\lambda c}\int_{(0,\infty)} \lambda e^{-\lambda t}\,dt \\
&= e^{-\lambda c}
\end{aligned}
$$
이다.

**변수 바꾸기.** $V = (0, \infty) \frown (0, \infty)$, $V' = (0, \infty) \frown (0, 1)$이라 하고 $G : V' \to \mathbb{R}^2$를 $G(s \frown u) = su \frown s(1-u)$로 정한다. 성분이 다항식이므로 $G$는 [[continuously-differentiable-map|연속미분가능]]하고, 야코비 행렬의 [[determinant|행렬식]]은
$$
\det\begin{pmatrix} u & s \\ 1-u & -s \end{pmatrix} = -s \ne 0
$$
이다. $su \frown s(1-u) = x \frown y$이면 $s = x + y$이고 $u = x/(x+y)$이므로 $G$는 단사이고, $x, y > 0$이면 이 $s$, $u$는 $s > 0$, $0 < u < 1$을 만족하므로 $G(V') = V$이다. 따라서 $G$는 바꾸기의 가정을 만족하고, 역함수 $H : V \to V'$, $H(x \frown y) = (x+y) \frown x/(x+y)$도 연속미분가능하고 단사이며 모든 점에서 전미분이 가역이다.

**(6)의 증명.** 실수 $c$, $d$에 대하여(양수가 아니어도 된다)
$$
I(c, d) = \int_{(0,1)} u^{c-1}(1-u)^{d-1}\,du
$$
로 두자. 이것은 $[0, \infty]$의 원소이고, 피적분함수가 연속이고 모든 값이 양수이므로 적분 (7)의 (i)에 의해 $0$이 아니다. $x \frown y$에서의 값이 $x^{c-1}y^{d-1}e^{-x-y}$인 함수를 $V$ 위에서 적분하자. 반복 (4)에 의해, 또 바꾸기 (3)을 $G$에 쓰고 반복 (4)를 다시 쓰면 $[0, \infty]$에서
$$
\begin{aligned}
&\int_{(0,\infty)} x^{c-1}e^{-x}\,dx \\
&\quad \cdot \int_{(0,\infty)} y^{d-1}e^{-y}\,dy \\
&= \int_{V'} (su)^{c-1}(s(1-u))^{d-1} \\
&\qquad \cdot e^{-s}\,s\,d(s \frown u) \\
&= \int_{(0,\infty)} s^{c+d-1}e^{-s}\,ds \cdot I(c, d)
\end{aligned}
$$
이다. $c, d > 0$이면 (3)에 의해 이 식은 $\Gamma(c)\Gamma(d) = \Gamma(c+d)\,I(c, d)$이고, $\Gamma$의 값은 양의 실수이므로 $I(c, d)$는 양의 실수 $\Gamma(c)\Gamma(d)/\Gamma(c+d)$이다. 이것이 $\operatorname{Beta}$의 식이고, 대칭성과 $\beta_{a,b}$가 연속이고 양수인 밀도라는 것이 따라온다.

$c \le 0$이거나 $d \le 0$이면 $I(c, d) = \infty$임을 보이자. $1 - u$로 바꾸면(바꾸기 (7)) $I(c, d) = I(d, c)$이므로 $c \le 0$이라 해도 된다. $d > 0$이라 하고 $c' = \max(c, -d/2)$로 두자. $c \le c' \le 0$이고 $c' + d > 0$이다. 위의 식을 $c'$, $d$에 쓰면 왼쪽은 (3)에 의해 $\infty \cdot \Gamma(d) = \infty$이고 오른쪽은 $\Gamma(c'+d)\,I(c', d)$이므로 $I(c', d) = \infty$이다. $0 < u < 1$에서 $u^{c'-1} \le u^{c-1}$이므로 $I(c, d) = \infty$이다. $d \le 0$이면 $0 < u < 1$에서 $1 \le (1-u)^{d-1}$이므로 $I(c, 1) \le I(c, d)$이고, 앞의 경우에 의해 $I(c, 1) = \infty$이다.

$T$가 $\beta_{a,b}$를 밀도로 가지면 통계량 (2)의 (ii)에 의해
$$
\mathbb{E}_p\bigl(T^c(1-T)^d\bigr) = \frac{I(a+c, b+d)}{\operatorname{Beta}(a, b)}
$$
이므로 적률의 진술이 따라온다. $\Gamma(a+1) = a\Gamma(a)$이고 $\Gamma(a+b+1) = (a+b)\Gamma(a+b)$이므로
$$
\begin{aligned}
\mathbb{E}_p(T) &= \frac{\Gamma(a+1)\,\Gamma(a+b)}{\Gamma(a+b+1)\,\Gamma(a)} \\
&= \frac{a}{a+b}, \\
\mathbb{E}_p(T^2) &= \frac{a(a+1)}{(a+b)(a+b+1)}
\end{aligned}
$$
이고, 분산은
$$
\begin{aligned}
&\frac{a(a+1)}{(a+b)(a+b+1)} - \frac{a^2}{(a+b)^2} \\
&= a\,\frac{(a+1)(a+b) - a(a+b+1)}{(a+b)^2(a+b+1)} \\
&= \frac{ab}{(a+b)^2(a+b+1)}
\end{aligned}
$$
이다.

**(7)의 (i)의 증명.** 먼저 $V$ 위의 밀도 $q = \gamma_{a,\lambda} \otimes \gamma_{b,\lambda}$에 관한 $H$의 밀도를 구한다. 통계량 (4)에 의해 $s \frown u$에서의 값이
$$
\begin{aligned}
&\gamma_{a,\lambda}(su)\,\gamma_{b,\lambda}(s(1-u))\,s \\
&= \frac{\lambda^{a+b}}{\Gamma(a)\Gamma(b)}\,s^{a+b-1}e^{-\lambda s} \\
&\qquad \cdot u^{a-1}(1-u)^{b-1} \\
&= \gamma_{a+b,\lambda}(s)\,\beta_{a,b}(u)
\end{aligned}
$$
인 함수가 $H$의 밀도이다. 마지막 등식은 (6)이다. $X$와 $Y$가 밀도의 뜻으로 독립이므로 독립 (2)의 (i)에 의해 $q$는 $(X, Y) : U \to V$의 밀도이다. $(X, Y)$가 되돌림 조건을 만족하므로 (2)를 $M = \emptyset$, $S = H$로 쓰면 $\gamma_{a+b,\lambda} \otimes \beta_{a,b}$는 $H \circ (X, Y) = (X + Y,\, X/(X+Y))$의 밀도이다. 이것은 두 통계량이 밀도의 뜻으로 독립이라는 말이고, 각각의 밀도는 독립 (2)의 (i)이 준다.

**(7)의 (ii)의 증명.** (2)에 의해, $V_r = (0, \infty)^r$ 위의 밀도 $q_r = \gamma_{a_1,\lambda} \otimes \cdots \otimes \gamma_{a_r,\lambda}$에 관해 $x$를 $x(1) + \cdots + x(r)$로 보내는 통계량이 $\gamma_{a_1+\cdots+a_r,\lambda}$를 밀도로 가진다는 것을 보이면 된다. $r$에 대한 귀납법을 쓴다. $r = 1$이면 분명하다. $r$에서 성립한다고 하고 $V_{r+1}$ 위의 $q_{r+1}$을 생각하자. $q_{r+1}$은 연속이고 모든 값이 양수이다. 독립 (5)의 (i)과 (3)의 (i)에 의해 처음 $r$개의 좌표를 묶은 것과 $x(r+1)$은 밀도의 뜻으로 독립이고 각각 $q_r$, $\gamma_{a_{r+1},\lambda}$를 밀도로 가진다. 귀납 가정과 독립 (3)의 (ii)에 의해 $X(x) = x(1) + \cdots + x(r)$와 $Y(x) = x(r+1)$은 밀도의 뜻으로 독립이고, 각각 $\gamma_{a_1+\cdots+a_r,\lambda}$, $\gamma_{a_{r+1},\lambda}$를 밀도로 가진다. $(X, Y)$는 밀도를 가지므로 (1)의 (i)에 의해 되돌림 조건을 만족하고, (i)에 의해 $X + Y$는 $\gamma_{a_1+\cdots+a_{r+1},\lambda}$를 밀도로 가진다.

표본에서는 표본공간이 $(0, \infty)^n$이고 $X_i(x) = x(i)$이므로 방금 보인 것에서 $a_i = 1$로 두면 된다.

마지막 문장을 확인하자. $p$가 연속이고 모든 값이 양수이면 독립이라는 가정에 의해 $(X_1, \dots, X_r)$가 밀도를 가지므로 (1)의 (i)을 쓸 수 있다. $U = (0, \infty)^r$이고 $X_i(x) = x(i)$이면 $(X_1, \dots, X_r)$는 항등사상이므로 (1)의 (ii)를 쓸 수 있다.
:::

## 예시와 반례

:::example[비율이 같은 두 지수밀도]
$\gamma_{1,\lambda}$에서 뽑은 크기 $2$인 표본 $X_1$, $X_2$를 봅시다. (7)에 의해 $X_1 + X_2$의 밀도는 $\gamma_{2,\lambda}(s) = \lambda^2 s e^{-\lambda s}$이고, $X_1/(X_1 + X_2)$의 밀도는 $\beta_{1,1}(u) = 1$입니다. 합이 얼마였는지 알아도, 그 가운데 첫째가 차지하는 몫은 $(0, 1)$에 고르게 퍼져 있습니다.

크기 $n$인 표본에서는 합이 $\gamma_{n,\lambda}$를 밀도로 가지므로, (4)에 의해 합의 역수의 기댓값은 $n \ge 2$이면 $\lambda/(n-1)$이고 $n = 1$이면 $\infty$입니다.
:::

:::example[모양이 1/2 인 감마밀도]
$\gamma_{1/2,\lambda}(x) = \sqrt{\lambda/\pi}\;x^{-1/2}e^{-\lambda x}$는 $x$가 $0$으로 갈 때 한없이 커집니다. [[gamma-function|감마함수]]의 (1)이 $\Gamma(1/2)$의 적분이 수렴한다고 말하므로 이것도 밀도입니다. 평균은 $1/(2\lambda)$, 분산은 $1/(2\lambda^2)$이지만, $\tfrac{1}{2} + c \le 0$인 $c$에서는 $x^c$의 기댓값이 $\infty$입니다. $c = -1/2$이 그 경계이고 여기서도 $\infty$입니다.
:::

:::counterexample[비율이 다른 두 지수밀도]
$(0, \infty)^2$ 위의 밀도 $\gamma_{1,1} \otimes \gamma_{1,2}$에서 두 좌표를 $X$, $Y$라 합시다. (7)의 증명처럼 계산하면 $(X + Y, X/(X+Y))$의 밀도는
$$
q(s \frown u) = 2s\,e^{-2s}\,e^{su}
$$
입니다. $u$로 적분하면 $X + Y$의 밀도 $2(e^{-s} - e^{-2s})$를, $s$로 적분하면 $X/(X+Y)$의 밀도 $2/(2-u)^2$을 얻습니다. 두 통계량이 밀도의 뜻으로 독립이라면 이 둘의 곱도 $(X + Y, X/(X+Y))$의 밀도입니다. 그러면 연속인 두 밀도는 모든 점에서 같아야 하는데, $q(s \frown u)/q(s \frown u') = e^{s(u-u')}$은 $s$에 따라 달라지므로 $q$는 $s$만의 식과 $u$만의 식의 곱이 아닙니다. 따라서 두 통계량은 독립이 아닙니다.

$X + Y$의 밀도는 감마밀도도 아닙니다. $s$가 $0$으로 갈 때 $2(e^{-s} - e^{-2s})/s$는 $2$로 가므로, 감마밀도라면 모양이 $2$이고 $\lambda^2 = 2$여야 합니다. 그러면 평균은 $2/\sqrt{2} = \sqrt{2}$인데, 실제 평균은 $1 + 1/2 = 3/2$입니다.
:::

:::counterexample[독립이 아닌 두 감마 통계량]
$X$가 $\gamma_{1,1}$을 밀도로 가지고 $Y = X$라 합시다. $X$와 $Y$는 각각 $\gamma_{1,1}$을 밀도로 가지지만 $X + Y = 2X$의 밀도는 (5)에 의해 $\gamma_{1,1/2}$이고 $\gamma_{2,1}$이 아닙니다. 평균은 둘 다 $2$이지만 분산은 $4$와 $2$로 다릅니다.
:::

:::counterexample[값이 0 인 밀도와 되돌림 조건]
$U = V = (0, 2)$이고 $p$는 $(0, 1)$에서 $1$, $[1, 2)$에서 $0$이라 합시다. $T(x) = \min(x, 1)$은 연속이고, $p$ 자신이 $T$의 밀도입니다. $(0, 1)$에서는 $T(x) = x$이고 $[1, 2)$의 확률은 $0$이기 때문입니다. 그런데 $M = \{1\}$은 $V$에서 뺄 수 있는 집합이지만 $\{T \in M\} = [1, 2)$는 뺄 수 있는 집합이 아닙니다. (1)의 (i)에서 $p$의 값이 양수라는 가정을 빼면 결론이 성립하지 않습니다.
:::

## 확인 질문

:::check[$\gamma_{a,\lambda}$를 밀도로 가지는 통계량의 평균이 6 이고 분산이 12 이면 a 와 λ 는 얼마인가요?]
$a/\lambda = 6$이고 $a/\lambda^2 = 12$이므로 $\lambda = 6/12 = 1/2$이고 $a = 3$입니다.
:::

:::check[독립이고 비율이 같은 감마 통계량 X, Y, Z 에서 X/(X+Y) 와 X+Y+Z 는 독립인가요?]
표본공간의 밀도가 연속이고 모든 값이 양수이면 그렇습니다. (7)의 (i)에 의해 $X + Y$와 $X/(X+Y)$가 독립이고, 이 둘을 묶은 것은 $Z$와 독립입니다. 따라서 $X + Y$, $X/(X+Y)$, $Z$의 셋이 독립이고, $X/(X+Y)$는 $X + Y$와 $Z$로 만든 $(X + Y) + Z$와도 독립입니다.
:::

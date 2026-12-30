---
title: 경로 공간 위의 기댓값
title_en: Expectation on a Path Space
aliases: [유한 시각의 함수, 급수 표현의 족, 표준 급수 표현, 경로 공간의 기댓값, function of finitely many times, family of series representations, expectation on a path space]
kind: theorem
field: probability
msc: ["60A10", "28A25", "60G05"]
level: undergrad
summary: "경로 공간에서 유한한 시각의 상태만으로 정해지는 함수의 기댓값이 이산 확률공간에서 셈한 기댓값과 같다는 것을 보이고, 끝없이 많은 시각에 기대는 함수까지 기댓값을 넓힌다. 여러 함수의 급수 표현을 한꺼번에 식으로 주는 급수 표현의 족을 정의하고, 새 족을 만드는 방법을 증명한다."
requires: [path-space-over-countable-times, integral-on-a-set-algebra, simple-functions-on-a-set-algebra, null-sets-for-a-set-algebra, expectation, expectation-from-distribution, independent-random-variables, sum-of-nonnegative-terms-over-a-set, absolutely-summable-function, absolute-value, pairing-of-natural-numbers, operations-on-countable-sets, well-ordering-principle]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "2장 1절 General definitions, Definition 1.3, Remark 1.4 (p.26)"
    checked: original
    note: "출처는 확률공간 위의 기댓값을 확률측도에 대한 적분으로 정하고, 값이 가산 개인 확률변수의 기댓값이 값과 그 값을 가질 확률의 곱의 합이라는 것을 적는다. (1)은 유한한 시각의 상태만으로 정해지는 함수에서 그것에 해당한다. 이 항목의 적분은 집합대수 위의 급수 표현으로 정한 것이고, (5)는 함수마다 급수 표현을 따로 고르지 않으려고 표현들을 하나의 족으로 다루는 방법을 모은 것이다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "6.1절, Example 6.2 (p.226–227), Example 6.3 (p.227)"
    checked: original
    note: "공정한 동전을 앞면이 나올 때까지 던진 횟수의 기댓값이 2 이고, n번 만에 끝나면 2ⁿ 달러를 받는 내기의 기댓값의 급수는 발산한다. 반례 '한 시각만 보는데 기댓값이 무한한 함수'의 두 함수가 이것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
경로 공간 $S^T$, 시각과 상태, $[W]_F$, $[u]$, $\mathcal{C}_{T,S}$, 일관된 족 $(\pi_F)$와 그것이 정하는 확률 $P$, 단사함수 $c_F : S^F \to \mathbb{N}$은 [[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]]의 것이다. $c_F$들은 그 항목의 (1)의 (iv)의 것을 하나 정해 둔다. 단순함수는 [[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]], 급수 표현, 적분가능, $\int f\,dP$, $\lVert f \rVert_1$은 [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]], $P$-거의 모든 $x$는 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 것이고, 모두 집합대수 확률공간 $(S^T, \mathcal{C}_{T,S}, P)$에서의 말이다. 이산 확률공간 위의 기댓값은 [[expectation|기댓값]], 서로 독립은 [[independent-random-variables|독립인 확률변수]]의 것이다. $T$는 가산집합, $S$는 공집합이 아닌 가산집합, $P$는 일관된 족 $(\pi_F)$가 정하는 확률이고, $F$는 $T$의 유한 부분집합이다.

**유한 시각의 함수.** $V$가 집합이고 $f : S^T \to V$라 하자. 모든 $x$에서 $f(x) = g(x|_F)$인 함수 $g : S^F \to V$가 있을 때 $f$를 **$F$의 함수**라 한다. 이때 $g$는 하나뿐이다. 어떤 유한집합 $F$의 함수인 것을 **유한 시각의 함수**(function of finitely many times)라 한다. $F$의 함수는 $F \subseteq G$인 유한집합 $G$의 함수이기도 하다.

**기댓값.** $f : S^T \to \mathbb{R}$가 $P$에 대하여 적분가능할 때
$$
\mathbb{E}(f) = \int f\,dP
$$
를 $f$의 **기댓값**(expectation)이라 한다. 값이 $0$ 이상인 유한 시각의 함수가 적분가능하지 않으면 $\mathbb{E}(f) = \infty$로 쓴다.

**표준 급수 표현.** $f : S^T \to \mathbb{R}$가 $F$의 함수일 때, 자연수 $k$마다 $c_F(x|_F) = k$이면 $\varphi_k(x) = f(x)$, 아니면 $\varphi_k(x) = 0$으로 정한 함수열 $(\varphi_k)$를 $f$의 $F$에 대한 **표준 급수 표현**이라 한다.

**급수 표현의 족.** $J$가 집합이고 $j \in J$마다 함수 $f_j : S^T \to \mathbb{R}$가 정해져 있다고 하자. $j \in J$와 자연수 $i$마다 정해진 단순함수 $\varphi_{j,i}$들이 $(f_j)_{j \in J}$의 **급수 표현의 족**(family of series representations)인 것은 정확히 다음 둘이 성립할 때이다.

- (a) 모든 $j \in J$에서 $\sum_{i=1}^{\infty} \lVert \varphi_{j,i} \rVert_1 < \infty$이다.
- (b) $P$-거의 모든 $x$에서, 모든 $j \in J$에 대하여 $f_j(x) = \sum_{i=1}^{\infty} \varphi_{j,i}(x)$이다.

이때 $(\varphi_{j,i})_i$는 $f_j$의 급수 표현이고 모든 $f_j$는 적분가능하다. (b)는 예외인 $x$의 집합 하나가 모든 $j$에 함께 통한다는 뜻이다.

다음이 성립한다.

1. (유한 시각의 함수의 기댓값) $f(x) = g(x|_F)$인 $f : S^T \to \mathbb{R}$에 대하여
   - (i) $f$가 적분가능한 것은 정확히 $\sum_{u \in S^F} |g(u)|\,\pi_F(u) < \infty$일 때, 곧 이산 확률공간 $(S^F, \pi_F)$ 위의 확률변수 $g$의 기댓값이 있을 때이다. 이때
     $$
     \mathbb{E}(f) = \sum_{u \in S^F} g(u)\,\pi_F(u)
     $$
     이고, 이것은 $(S^F, \pi_F)$ 위의 $g$의 기댓값이다. $f$의 값이 모두 $0$ 이상이면 이 등식은 적분가능하지 않을 때에도 $[0, \infty]$에서 성립한다.
   - (ii) $f$가 적분가능하면 $F$에 대한 표준 급수 표현은 $f$의 급수 표현이고, 모든 $x$에서 $f(x) = \sum_{k=1}^{\infty} \varphi_k(x)$이며 $\sum_{k=1}^{\infty} \lVert \varphi_k \rVert_1 = \mathbb{E}(|f|)$이다.
2. (유계인 함수) $f$가 유한 시각의 함수이고 모든 $x$에서 $|f(x)| \le C$인 실수 $C$가 있으면 $f$는 적분가능하고 $|\mathbb{E}(f)| \le C$이다.
3. (유한 시각의 계산 옮기기) $V$가 집합, $n$이 자연수, $Y_1, \dots, Y_n : S^T \to V$가 $F$의 함수이고 $Y_i(x) = g_i(x|_F)$라 하자.
   - (i) $D \subseteq V^n$이면 $\{x : (Y_1(x), \dots, Y_n(x)) \in D\}$는 $\mathcal{C}_{T,S}$의 원소이고, 그 확률은 $(S^F, \pi_F)$에서 $(g_1(u), \dots, g_n(u)) \in D$인 $u$ 전체의 확률과 같다.
   - (ii) (독립) 모든 $v_1, \dots, v_n \in V$에서
     $$
     \begin{aligned}
     &P\Bigl(\bigcap_{i=1}^{n} \{Y_i = v_i\}\Bigr) \\
     &\quad = \prod_{i=1}^{n} P(Y_i = v_i)
     \end{aligned}
     $$
     일 때 $Y_1, \dots, Y_n$이 **서로 독립**이라 한다. 이것은 정확히 $g_1, \dots, g_n$이 $(S^F, \pi_F)$ 위에서 서로 독립일 때이고, $F$를 잡는 방법에 관계없다. 유한 시각의 함수의 족 $(Y_j)_{j \in J}$는 서로 다른 유한 개의 번호로 고른 함수들이 언제나 서로 독립일 때 서로 독립이라 한다.
   - (iii) (분포로 구하기) $D \subseteq V$이고 $(D, \mu)$가 이산 확률공간이며 모든 $v \in D$에서 $P(Y_1 = v) = \mu(v)$라 하자. $h : V \to \mathbb{R}$에 대하여 $h(Y_1)$이 적분가능한 것은 정확히 $\sum_{v \in D} |h(v)|\,\mu(v) < \infty$일 때이고, 이때 $\mathbb{E}(h(Y_1)) = \sum_{v \in D} h(v)\,\mu(v)$이다.
4. (유한 시각의 상태로 나누기) $f : S^T \to \mathbb{R}$가 적분가능하면(유한 시각의 함수가 아니어도 된다) $\sum_{u \in S^F} \mathbb{E}(|f|\,\chi_{[u]}) = \mathbb{E}(|f|)$이고
   $$
   \mathbb{E}(f) = \sum_{u \in S^F} \mathbb{E}(f\,\chi_{[u]})
   $$
   이다. 오른쪽은 절대합가능한 함수의 합이다.
5. (급수 표현의 족을 만드는 방법)
   - (i) $J$가 유한집합이고 모든 $f_j$가 적분가능하면 $(f_j)_{j \in J}$의 급수 표현의 족이 있다. $J$가 아무 집합이고 모든 $f_j$가 적분가능한 유한 시각의 함수이면, $f_j$가 $F_j$의 함수인 유한집합 $F_j$를 $f_j$에서 한꺼번에 정할 수 있고, $F_j$에 대한 $f_j$의 표준 급수 표현들은 $(f_j)_{j \in J}$의 급수 표현의 족이다.
   - (ii) (유한 개를 묶은 함수) $(\varphi_{j,i})$가 $(f_j)_{j \in J}$의 급수 표현의 족이고, 집합 $K$의 원소 $k$마다 자연수 $n_k$, $J$의 원소 $j(k,1), \dots, j(k,n_k)$, 실수 $L_k \ge 0$과 함수 $\theta_k : \mathbb{R}^{n_k} \to \mathbb{R}$가 정해져 있어 모든 $a, b \in \mathbb{R}^{n_k}$에서
     $$
     \begin{aligned}
     &|\theta_k(a) - \theta_k(b)| \\
     &\quad \le L_k \sum_{r=1}^{n_k} |a_r - b_r|
     \end{aligned}
     $$
     라 하자. $h_k(x) = \theta_k(f_{j(k,1)}(x), \dots, f_{j(k,n_k)}(x))$이면 $(h_k)_{k \in K}$의 급수 표현의 족이 $\varphi_{j,i}$와 $\theta_k$만으로 정해진다. 일차결합, 절댓값, 유한 개의 최댓값과 최솟값이 이런 $\theta_k$이다.
   - (iii) (급수) $K$가 가산집합이고, $k \in K$와 자연수 $l$마다 정해진 함수 $f_{k,l}$들의 급수 표현의 족이 주어져 있으며, 모든 $k$에서 $\sum_{l=1}^{\infty} \lVert f_{k,l} \rVert_1 < \infty$라 하자. 그러면 $P$-거의 모든 $x$에서, 모든 $k \in K$에 대하여 $\sum_{l=1}^{\infty} |f_{k,l}(x)| < \infty$이다. 또 $P$-거의 모든 $x$에서 모든 $k$에 대하여 $f_k(x) = \sum_{l=1}^{\infty} f_{k,l}(x)$이면, $(f_k)_{k \in K}$의 급수 표현의 족이 주어진 족만으로 정해지고 모든 $k$에서 $\mathbb{E}(f_k) = \sum_{l=1}^{\infty} \mathbb{E}(f_{k,l})$이다.
   - (iv) (유계인 함수와의 곱) $J$가 가산집합이고 $(f_j)_{j \in J}$의 급수 표현의 족이 주어져 있으며, $j$마다 $F_j$의 함수 $Y_j : S^T \to \mathbb{R}$와 모든 $x$에서 $|Y_j(x)| \le C_j$인 실수 $C_j$가 정해져 있으면, $(f_j Y_j)_{j \in J}$의 급수 표현의 족이 이것들만으로 정해지고 $|\mathbb{E}(f_j Y_j)| \le C_j\,\mathbb{E}(|f_j|)$이다.
:::

:::english
The path space $S^T$, times and states, $[W]_F$, $[u]$, $\mathcal{C}_{T,S}$, consistent families $(\pi_F)$ and the probability $P$ they determine, and the injective functions $c_F : S^F \to \mathbb{N}$ are as in the entry on path space over countably many times. We fix one choice of the $c_F$ from (1)(iv) of that entry. Simple functions are as in the entry on simple functions on an algebra of sets, series representations, integrability, $\int f\,dP$ and $\lVert f \rVert_1$ as in the entry on integrable functions on an algebra of sets, and "for $P$-almost every $x$" as in the entry on null sets of a set-algebra probability space; all of these refer to the set-algebra probability space $(S^T, \mathcal{C}_{T,S}, P)$. Expectations on discrete probability spaces are as in the entry on expectation, and mutual independence as in the entry on independent random variables. $T$ is a countable set, $S$ a nonempty countable set, $P$ the probability determined by a consistent family $(\pi_F)$, and $F$ a finite subset of $T$.

**Functions of finitely many times.** Let $V$ be a set and $f : S^T \to V$. If there is a function $g : S^F \to V$ with $f(x) = g(x|_F)$ for all $x$, then $f$ is called a **function of $F$**. Then $g$ is unique. A function of some finite set $F$ is called a **function of finitely many times**. A function of $F$ is also a function of every finite set $G$ with $F \subseteq G$.

**Expectation.** If $f : S^T \to \mathbb{R}$ is integrable with respect to $P$, then
$$
\mathbb{E}(f) = \int f\,dP
$$
is called the **expectation** of $f$. If a function of finitely many times with values at least $0$ is not integrable, we write $\mathbb{E}(f) = \infty$.

**Standard series representation.** Let $f : S^T \to \mathbb{R}$ be a function of $F$. The sequence $(\varphi_k)$ given for each natural number $k$ by $\varphi_k(x) = f(x)$ if $c_F(x|_F) = k$ and $\varphi_k(x) = 0$ otherwise is called the **standard series representation** of $f$ with respect to $F$.

**Families of series representations.** Let $J$ be a set and let a function $f_j : S^T \to \mathbb{R}$ be given for each $j \in J$. Simple functions $\varphi_{j,i}$, given for each $j \in J$ and natural number $i$, form a **family of series representations** of $(f_j)_{j \in J}$ if and only if the following two conditions hold.

- (a) $\sum_{i=1}^{\infty} \lVert \varphi_{j,i} \rVert_1 < \infty$ for every $j \in J$.
- (b) For $P$-almost every $x$, $f_j(x) = \sum_{i=1}^{\infty} \varphi_{j,i}(x)$ for all $j \in J$.

Then $(\varphi_{j,i})_i$ is a series representation of $f_j$ and every $f_j$ is integrable. Condition (b) means that a single exceptional set of $x$ serves all $j$ together.

The following hold.

1. (Expectation of a function of finitely many times) For $f : S^T \to \mathbb{R}$ with $f(x) = g(x|_F)$:
   - (i) $f$ is integrable if and only if $\sum_{u \in S^F} |g(u)|\,\pi_F(u) < \infty$, that is, if and only if the random variable $g$ on the discrete probability space $(S^F, \pi_F)$ has an expectation. In that case
     $$
     \mathbb{E}(f) = \sum_{u \in S^F} g(u)\,\pi_F(u),
     $$
     which is the expectation of $g$ on $(S^F, \pi_F)$. If all values of $f$ are at least $0$, this equality holds in $[0, \infty]$ even when $f$ is not integrable.
   - (ii) If $f$ is integrable, the standard series representation with respect to $F$ is a series representation of $f$, $f(x) = \sum_{k=1}^{\infty} \varphi_k(x)$ for all $x$, and $\sum_{k=1}^{\infty} \lVert \varphi_k \rVert_1 = \mathbb{E}(|f|)$.
2. (Bounded functions) If $f$ is a function of finitely many times and there is a real number $C$ with $|f(x)| \le C$ for all $x$, then $f$ is integrable and $|\mathbb{E}(f)| \le C$.
3. (Transferring computations at finitely many times) Let $V$ be a set, $n$ a natural number, and $Y_1, \dots, Y_n : S^T \to V$ functions of $F$ with $Y_i(x) = g_i(x|_F)$.
   - (i) If $D \subseteq V^n$, then $\{x : (Y_1(x), \dots, Y_n(x)) \in D\}$ is an element of $\mathcal{C}_{T,S}$, and its probability equals the probability in $(S^F, \pi_F)$ of the set of all $u$ with $(g_1(u), \dots, g_n(u)) \in D$.
   - (ii) (Independence) $Y_1, \dots, Y_n$ are called **mutually independent** if for all $v_1, \dots, v_n \in V$
     $$
     \begin{aligned}
     &P\Bigl(\bigcap_{i=1}^{n} \{Y_i = v_i\}\Bigr) \\
     &\quad = \prod_{i=1}^{n} P(Y_i = v_i).
     \end{aligned}
     $$
     This holds if and only if $g_1, \dots, g_n$ are mutually independent on $(S^F, \pi_F)$, and it does not depend on the choice of $F$. A family $(Y_j)_{j \in J}$ of functions of finitely many times is called mutually independent if the functions chosen by finitely many distinct indices are always mutually independent.
   - (iii) (Computing from the distribution) Let $D \subseteq V$, let $(D, \mu)$ be a discrete probability space, and let $P(Y_1 = v) = \mu(v)$ for all $v \in D$. For $h : V \to \mathbb{R}$, $h(Y_1)$ is integrable if and only if $\sum_{v \in D} |h(v)|\,\mu(v) < \infty$, and then $\mathbb{E}(h(Y_1)) = \sum_{v \in D} h(v)\,\mu(v)$.
4. (Splitting by the states at finitely many times) If $f : S^T \to \mathbb{R}$ is integrable (it need not be a function of finitely many times), then $\sum_{u \in S^F} \mathbb{E}(|f|\,\chi_{[u]}) = \mathbb{E}(|f|)$ and
   $$
   \mathbb{E}(f) = \sum_{u \in S^F} \mathbb{E}(f\,\chi_{[u]}).
   $$
   The right-hand side is the sum of an absolutely summable function.
5. (Ways to build families of series representations)
   - (i) If $J$ is finite and every $f_j$ is integrable, there is a family of series representations of $(f_j)_{j \in J}$. If $J$ is any set and every $f_j$ is an integrable function of finitely many times, then finite sets $F_j$ such that $f_j$ is a function of $F_j$ can be determined from the $f_j$ all at once, and the standard series representations of the $f_j$ with respect to $F_j$ form a family of series representations of $(f_j)_{j \in J}$.
   - (ii) (Functions combining finitely many) Let $(\varphi_{j,i})$ be a family of series representations of $(f_j)_{j \in J}$, and for each element $k$ of a set $K$ let a natural number $n_k$, elements $j(k,1), \dots, j(k,n_k)$ of $J$, a real number $L_k \ge 0$ and a function $\theta_k : \mathbb{R}^{n_k} \to \mathbb{R}$ be given such that for all $a, b \in \mathbb{R}^{n_k}$
     $$
     \begin{aligned}
     &|\theta_k(a) - \theta_k(b)| \\
     &\quad \le L_k \sum_{r=1}^{n_k} |a_r - b_r|.
     \end{aligned}
     $$
     If $h_k(x) = \theta_k(f_{j(k,1)}(x), \dots, f_{j(k,n_k)}(x))$, then a family of series representations of $(h_k)_{k \in K}$ is determined by the $\varphi_{j,i}$ and $\theta_k$ alone. Linear combinations, absolute values, and maxima and minima of finitely many numbers are such $\theta_k$.
   - (iii) (Series) Let $K$ be a countable set, let a family of series representations of functions $f_{k,l}$, given for $k \in K$ and natural numbers $l$, be given, and let $\sum_{l=1}^{\infty} \lVert f_{k,l} \rVert_1 < \infty$ for every $k$. Then for $P$-almost every $x$, $\sum_{l=1}^{\infty} |f_{k,l}(x)| < \infty$ for all $k \in K$. Moreover, if for $P$-almost every $x$ we have $f_k(x) = \sum_{l=1}^{\infty} f_{k,l}(x)$ for all $k$, then a family of series representations of $(f_k)_{k \in K}$ is determined by the given family alone, and $\mathbb{E}(f_k) = \sum_{l=1}^{\infty} \mathbb{E}(f_{k,l})$ for every $k$.
   - (iv) (Products with bounded functions) Let $J$ be countable, let a family of series representations of $(f_j)_{j \in J}$ be given, and for each $j$ let a function $Y_j : S^T \to \mathbb{R}$ of $F_j$ and a real number $C_j$ with $|Y_j(x)| \le C_j$ for all $x$ be given. Then a family of series representations of $(f_j Y_j)_{j \in J}$ is determined by these data alone, and $|\mathbb{E}(f_j Y_j)| \le C_j\,\mathbb{E}(|f_j|)$.
:::

## 직관

경로 전체의 공간은 크지만, 셋째 날의 상태에만 기대는 상금의 기댓값을 셈할 때 그 큰 공간이 필요하지는 않습니다. 셋째 날의 상태가 무엇일 확률이 얼마인지만 알면 됩니다. (1)은 유한한 시각만 보는 함수에서는 언제나 그렇다고 말합니다. 그래서 이산 확률에서 배운 계산은 그대로 옮겨 쓸 수 있습니다.

상태가 무한히 많으면 조심할 것이 하나 있습니다. 첫 시각의 상태만 읽는 함수도 값이 무한히 많을 수 있어 단순함수가 아닙니다. 표준 급수 표현은 이런 함수를 상태마다 한 조각씩 떼어 더하는 방법입니다. 점마다 $0$이 아닌 조각은 하나 이하이므로 수렴을 걱정할 것이 없습니다.

끝없이 많은 시각에 기대는 함수, 예를 들어 상금의 끝없는 합은 급수로 만듭니다. 함수 하나라면 급수 표현이 있다는 것만으로 충분합니다. 함수가 끝없이 많을 때에는 사정이 다릅니다. 조리법이 있다는 말을 백 번 듣는 것과 조리법 책 한 권을 받는 것의 차이와 같습니다. 급수 표현의 족은 모든 함수의 표현이 한 번에 적힌 책이고, (5)는 책 한 권에서 다음 책을 옮겨 적는 규칙입니다. 유한 시각의 함수에서 출발하면 책은 처음부터 주어져 있습니다.

## 증명

:::idea
유한 시각의 함수는 $S^F$의 원소마다 한 조각씩 나누면 조각마다 단순함수이고, 조각들의 크기의 합은 이산 확률공간에서 셈한 절댓값의 기댓값이다. (5)에서는 급수 표현의 부분합에 함수 $\theta_k$를 씌운 뒤 이웃한 것끼리 빼고, 급수의 급수는 적분가능한 함수의 항별 적분에서 이미 식으로 정해진 표현을 쓴다. 예외인 점의 집합이 번호마다 달라지는 곳에서는 그 영 덮개열도 식으로 정해진다는 것을 확인한다.
:::

:::hint
(1)의 (i)에서 $f$가 적분가능할 때 합이 유한하다는 것은, 처음 몇 조각의 절댓값의 합이 $|f|$ 이하라는 것에서 나온다.
:::

:::hint
(5)의 (iii)에서는 $\sum_i |\psi_{k,i}(x)| = \infty$인 $x$의 집합의 영 덮개열이 적분의 (1)의 (i)에서 식으로 주어진다. $k$에 걸쳐 합친 뒤, 그 밖에서는 급수를 묶어 더해도 된다.
:::

:::proof
[[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 번호를 "적분의 (n)"으로, [[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 번호를 "단순함수의 (n)"으로, [[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]]의 번호를 "경로 공간의 (n)"으로, [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]과 [[absolutely-summable-function|절대합가능한 함수와 그 합]]의 번호를 "합의 (n)", "절대합의 (n)"으로 인용한다. $S \ne \emptyset$이므로 $S^F$의 원소는 모두 어떤 경로의 제한이고(경로 공간의 (1)의 (i)의 $W = S^F$), 정의의 $g$는 하나뿐이다. $A_{F,k} = \{x : c_F(x|_F) = k\}$로 쓰자. $c_F$가 단사이므로 $A_{F,k}$는 $c_F(u) = k$인 $u$가 있으면 $[u]$, 없으면 $\emptyset$이고, $\mathcal{C}_{T,S}$의 원소이다. $k$가 자연수 전체를 지날 때 $A_{F,k}$들은 서로소이고 합집합은 $S^T$이다.

**(1)** $(\varphi_k)$를 $F$에 대한 표준 급수 표현이라 하자. $c_F(u) = k$이면 $\varphi_k = g(u)\chi_{[u]}$이고, 그런 $u$가 없으면 $\varphi_k$는 값이 $0$인 상수함수이다. 따라서 $\varphi_k$는 단순함수이고, $\lVert \varphi_k \rVert_1$은 $|g(u)|\,\pi_F(u)$이거나 $0$이다. $c_F$는 $S^F$에서 $c_F(S^F) \subseteq \mathbb{N}$으로의 전단사이므로 합의 (7), (3), (10)의 (i)에 의해
$$
\sum_{k=1}^{\infty} \lVert \varphi_k \rVert_1 = \sum_{u \in S^F} |g(u)|\,\pi_F(u)
$$
이다. 이 값을 $M$이라 하자. $x$가 드는 $A_{F,k}$는 하나이므로 모든 $x$에서 $\varphi_k(x)$ 가운데 $0$이 아닌 것은 하나 이하이고 $f(x) = \sum_{k=1}^{\infty} \varphi_k(x)$이다. $M < \infty$이면 $(\varphi_k)$는 $f$의 급수 표현이고, 절대합의 (6), (5), (9)의 (i)에 의해
$$
\begin{aligned}
\int f\,dP &= \sum_{k=1}^{\infty} \int \varphi_k\,dP \\
&= \sum_{u \in S^F} g(u)\,\pi_F(u)
\end{aligned}
$$
이다. 이것과 $M$은 [[expectation|기댓값]]의 정의의 $\mathbb{E}(g)$와 $\mathbb{E}(|g|)$이다. $|f|$의 표준 급수 표현은 $(|\varphi_k|)$이므로 $M = \mathbb{E}(|f|)$이다. 거꾸로 $f$가 적분가능하면 $|f|$도 적분가능하고(적분의 (3)의 (ii)), 모든 자연수 $K$에서 $\sum_{k=1}^{K} |\varphi_k| \le |f|$이므로 적분의 (2)의 (i)에 의해 $\sum_{k=1}^{K} \lVert \varphi_k \rVert_1 \le \lVert f \rVert_1$이다. 따라서 $M \le \lVert f \rVert_1 < \infty$이다. $f \ge 0$이고 적분가능하지 않으면 $M = \infty$이고 등식의 양쪽은 $\infty$이다.

**(2)** $M \le C \sum_{u \in S^F} \pi_F(u) = C$이므로 (1)에서 나온다.

**(3)** (i) 이 집합은 $W = \{u \in S^F : (g_1(u), \dots, g_n(u)) \in D\}$에 대한 $[W]_F$이고, 경로 공간의 (2)에 의해 $P([W]_F) = \sum_{u \in W} \pi_F(u)$이다. (ii) (i)에 의해 등식의 양쪽은 $(S^F, \pi_F)$에서 $g_1, \dots, g_n$에 대한 양쪽과 같다. 왼쪽 조건은 $P$로만 적혀 있으므로 $F$에 관계없다. (iii) $(S^F, \pi_F)$ 위에서 $g_1$은 $(D, \mu)$를 따르므로 [[expectation-from-distribution|분포로 구하는 기댓값]]의 (4)의 (ii)와 (1)에서 나온다.

**(4)** $(\varphi_j)$를 $f$의 급수 표현, $f_k = f\chi_{A_{F,k}}$, $\varphi_{k,j} = \varphi_j\chi_{A_{F,k}}$라 하자. $\lVert \varphi_{k,j} \rVert_1 \le \lVert \varphi_j \rVert_1$이고, $f(x) = \sum_{j=1}^{\infty} \varphi_j(x)$인 $x$에서는 모든 $k$에 대하여 $f_k(x) = \sum_{j=1}^{\infty} \varphi_{k,j}(x)$이다. $\sum_{k=1}^{K} |f_k| \le |f|$이므로 $\sum_{k=1}^{\infty} \lVert f_k \rVert_1 \le \lVert f \rVert_1$이다. 모든 $x$에서 $f(x) = \sum_{k=1}^{\infty} f_k(x)$이므로 적분의 (6)에 의해 $\mathbb{E}(f) = \sum_{k=1}^{\infty} \mathbb{E}(f_k)$이고, $|\mathbb{E}(f_k)| \le \lVert f_k \rVert_1$이므로 이 급수는 절대수렴한다. $f_k$는 $c_F(u) = k$인 $u$가 있으면 $f\chi_{[u]}$, 없으면 $0$이므로 절대합의 (9)의 (i), (5), (6)에 의해 $S^F$ 위의 합으로 적은 등식이 나온다. $|f|$에 쓰면 첫 등식이다.

**(5)** (i) $J$가 유한집합이면 $j$마다 급수 표현 하나를 유한 번 잡고, 예외인 점의 집합들의 유한 합집합이 영집합임을 쓴다([[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 (2)의 (ii)). 유한 시각의 함수일 때에는 단사함수 $b : T \to \mathbb{N}$을 하나 정하고 $F^{(m)} = \{t \in T : b(t) \le m\}$이라 하자. $F^{(m)}$은 유한집합이고, $T$의 유한 부분집합은 모두 어떤 $F^{(m)}$의 부분집합이다. $f_j$가 $F^{(m)}$의 함수인 가장 작은 자연수 $m$에 대한 $F^{(m)}$을 $F_j$로 정한다. (1)의 (ii)에 의해 (a)가 성립하고, (b)의 등식은 모든 $x$에서 성립한다.

(ii) $s_{j,i} = \sum_{r=1}^{i} \varphi_{j,r}$이라 하고
$$
\begin{aligned}
&\eta_{k,i}(x) \\
&\ = \theta_k(s_{j(k,1),i}(x), \dots, s_{j(k,n_k),i}(x))
\end{aligned}
$$
로 두자. 유한 개의 단순함수의 값의 묶음은 유한 개이고, 묶음마다 그 값을 갖는 $x$의 집합은 $\mathcal{C}_{T,S}$의 원소의 유한 교집합이므로 $\eta_{k,i}$는 단순함수이다(단순함수의 (1)의 (i)). $\psi_{k,1} = \eta_{k,1}$, $i \ge 2$이면 $\psi_{k,i} = \eta_{k,i} - \eta_{k,i-1}$로 정한다. $i \ge 2$이면 모든 점에서 $|\psi_{k,i}| \le L_k \sum_{r=1}^{n_k} |\varphi_{j(k,r),i}|$이므로 $\sum_{i=1}^{\infty} \lVert \psi_{k,i} \rVert_1 < \infty$이다. (b)의 등식이 모든 $j$에서 성립하는 $x$에서는 모든 $k$에 대하여
$$
\begin{aligned}
&|\eta_{k,i}(x) - h_k(x)| \\
&\ \le L_k \sum_{r=1}^{n_k} |s_{j(k,r),i}(x) - f_{j(k,r)}(x)|
\end{aligned}
$$
이고 오른쪽은 $0$으로 수렴한다. $(\psi_{k,i})_i$의 $i$번째 부분합이 $\eta_{k,i}$이므로 $(\psi_{k,i})$는 $(h_k)$의 급수 표현의 족이다. 일차결합에서는 계수의 절댓값의 최댓값을, 절댓값과 최댓값, 최솟값에서는 $1$을 $L_k$로 둔다([[absolute-value|절댓값]]의 삼각부등식).

(iii) $(\varphi_{(k,l),j})$를 주어진 족이라 하자. $k$를 정하면 함수열 $(f_{k,l})_l$은 적분의 (6)의 (a), (b), (c)를 만족하고, 그 항목은 단순함수열 $(\psi_{k,i})_i$를 $\varphi_{(k,l),j}$들만으로 정한다. 곧 $l$마다 가장 작은 번호로 정한 $m_{k,l}$에 대하여
$$
\begin{aligned}
\psi'_{k,l,1} &= \sum_{j=1}^{m_{k,l}} \varphi_{(k,l),j}, \\
\psi'_{k,l,r} &= \varphi_{(k,l),\,m_{k,l}+r-1} \quad (r \ge 2)
\end{aligned}
$$
로 두고 $\psi_{k,i} = \psi'_{k,\kappa_1(i),\kappa_2(i)}$로 둔 것이다($\kappa_1$, $\kappa_2$는 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 것). 이것은 $l$번째 함수가 $f_{k,l}$인 급수의 합의 급수 표현이므로 $\sum_{i=1}^{\infty} \lVert \psi_{k,i} \rVert_1 < \infty$이다. $N_k = \{x : \sum_{i=1}^{\infty} |\psi_{k,i}(x)| = \infty\}$이라 하면 적분의 (1)의 (i)에 의해 $N_k$의 $P$-영 덮개열이 $(\psi_{k,i})_i$만으로 정해진다. 단사함수 $K \to \mathbb{N}$으로 $k$에 번호를 붙이고 쓰이지 않는 번호에는 $\emptyset$과 모든 항이 $\emptyset$인 덮개열을 두면, 영집합의 (3)에 의해 $\bigcup_{k \in K} N_k$는 $P$-영집합이다.

$x$가 이 합집합 밖에 있고 주어진 족의 (b)의 등식을 모든 $(k, l)$에서 만족한다고 하자. $P$-거의 모든 $x$가 그렇다. $k \in K$이면 절대합의 (9)의 (ii), (8)에 의해 $(l, r)$에서의 값이 $\psi'_{k,l,r}(x)$인 함수는 $\mathbb{N} \times \mathbb{N}$ 위에서 절대합가능하고
$$
\begin{aligned}
\sum_{i=1}^{\infty} \psi_{k,i}(x) &= \sum_{l=1}^{\infty} \sum_{r=1}^{\infty} \psi'_{k,l,r}(x) \\
&= \sum_{l=1}^{\infty} f_{k,l}(x)
\end{aligned}
$$
이다. 처음 $m_{k,l}$개의 항을 하나로 묶어도 급수의 합은 바뀌지 않으므로 안쪽 합은 $f_{k,l}(x)$이고, $\sum_{l=1}^{\infty} |f_{k,l}(x)| \le \sum_{i=1}^{\infty} |\psi_{k,i}(x)| < \infty$이다. 이것이 첫 주장이다. 나아가 $P$-거의 모든 $x$에서 모든 $k$에 대하여 $f_k(x) = \sum_{l=1}^{\infty} f_{k,l}(x)$이면, $P$-거의 모든 $x$에서 모든 $k$에 대하여 $f_k(x) = \sum_{i=1}^{\infty} \psi_{k,i}(x)$이므로 $(\psi_{k,i})$는 $(f_k)$의 급수 표현의 족이다. 기댓값의 등식은 적분의 (6)이다.

(iv) $(\varphi_{j,i})$를 주어진 족이라 하고, $j \in J$와 자연수 $l$마다 $w_{j,l} = Y_j\chi_{A_{F_j,l}}$로 두자. 이것은 $F_j$에 대한 $Y_j$의 표준 급수 표현의 항이고 단순함수이다. $\varphi_{j,i}w_{j,l}$들은 $f_jw_{j,l}$들의 급수 표현의 족이고($|\varphi_{j,i}w_{j,l}| \le C_j|\varphi_{j,i}|$이므로 크기의 합이 유한하고, 예외인 점의 집합은 주어진 족의 것이다. $C_j \ge 0$이다), $\sum_{l=1}^{L} |f_jw_{j,l}| \le C_j|f_j|$이므로 $\sum_{l=1}^{\infty} \lVert f_jw_{j,l} \rVert_1 \le C_j \lVert f_j \rVert_1$이다. 모든 $x$에서 $f_j(x)Y_j(x) = \sum_{l=1}^{\infty} f_j(x)w_{j,l}(x)$이므로 (iii)을 쓴다. $|f_jY_j| \le C_j|f_j|$에서 마지막 부등식이 나온다.
:::

## 예시와 반례

:::example[처음 세 번의 앞면의 개수]
공정한 동전을 끝없이 던지는 공간($T = \mathbb{N}$, $S = \{0, 1\}$, $\pi_F(u) = (\tfrac{1}{2})^{|F|}$)에서 $f(x) = x(1) + x(2) + x(3)$은 $\{1, 2, 3\}$의 함수입니다. (1)에 의해 $\mathbb{E}(f)$는 원소가 여덟 개인 공간에서 셈한 $\tfrac{0 + 3 \cdot 1 + 3 \cdot 2 + 3}{8} = \tfrac{3}{2}$입니다.
:::

:::example[끝없이 이어지는 상금]
같은 공간에서 $n$번째에 앞면이 나오면 $(\tfrac{1}{2})^n$을 받는다고 합시다. $f_n(x) = (\tfrac{1}{2})^n x(n)$은 유한 시각의 함수이고 $\lVert f_n \rVert_1 = (\tfrac{1}{2})^{n+1}$이므로 크기의 합은 $\tfrac{1}{2}$입니다. 표준 급수 표현들이 족을 이루므로 (5)의 (iii)에 의해 상금의 합 $f(x) = \sum_{n=1}^{\infty} (\tfrac{1}{2})^n x(n)$은 적분가능하고 $\mathbb{E}(f) = \tfrac{1}{2}$입니다. 모든 시각의 값이 $f$에 쓰이므로 $f$는 유한 시각의 함수가 아닙니다.
:::

:::counterexample[한 시각만 보는데 기댓값이 무한한 함수]
$T = \{1\}$, $S = \mathbb{N}$이고 $\pi_{\{1\}}$이 $x(1) = k$에 $(\tfrac{1}{2})^k$을 준다고 합시다. $f(x) = x(1)$의 기댓값은 $\sum_{k=1}^{\infty} k(\tfrac{1}{2})^k = 2$이지만, $f(x) = 2^{x(1)}$이면 $\sum_{k=1}^{\infty} 2^k(\tfrac{1}{2})^k = \infty$입니다. 두 번째 함수는 유한 시각의 함수이지만 적분가능하지 않습니다. (2)의 유계라는 가정이 빠지면 결론이 깨질 수 있습니다.
:::

## 확인 질문

:::check[(5)의 (iii)에서 $K$의 원소가 하나이면 이 문장은 무엇을 말하는가?]
적분가능한 함수들의 급수를 항별로 적분하는 정리와 같은 말입니다. $K$가 무한집합일 때 새로 얻는 것은 예외인 $x$의 집합 하나가 모든 $k$에 함께 통한다는 것과, 급수들의 표현이 다시 하나의 족을 이룬다는 것입니다.
:::

:::check[$f$가 유한 시각의 함수일 때 어느 $F$로 셈해도 기댓값이 같은 까닭은?]
$\mathbb{E}(f)$는 $\int f\,dP$로 정했고 이 수에는 $F$가 들어 있지 않습니다. (1)은 어느 $F$로 셈해도 이 수가 나온다고 말합니다. $F \subseteq G$일 때 $S^F$ 위의 합과 $S^G$ 위의 합이 같다는 것은 일관성에서 바로 볼 수도 있습니다.
:::

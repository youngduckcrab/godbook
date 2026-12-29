---
title: 밀도에 관한 기댓값과 분산
title_en: Expectation and Variance with Respect to a Density
aliases: [밀도에 관한 기댓값, 밀도에 관한 분산, 밀도에 관한 공분산, 연속형 기댓값, 밀도에 관한 체비쇼프 부등식, expectation with respect to a density, variance with respect to a density, covariance for densities, Chebyshev inequality for densities, Cauchy-Schwarz inequality for densities]
kind: definition
field: probability
msc: ["60A05", "60E15"]
level: undergrad
summary: "열린집합 위의 밀도 p 에 대하여, 상자마다 적분가능한 함수 X 의 기댓값을 Xp 의 적분으로, 분산을 X 에서 기댓값을 뺀 것의 제곱의 기댓값으로 정한다. 선형성과 단조성, 분산과 공분산의 계산 공식, 합의 분산, 코시–슈바르츠 부등식과 등호 조건, 마르코프 부등식과 체비쇼프 부등식을 이산형의 짝으로 증명한다. 기댓값이 밀도를 고르는 방법에 따르지 않는다는 것과, 제곱의 기댓값이 0 일 때 어디까지 값이 0 인지를 함께 적는다."
requires: [probability-density-on-an-open-set, integral-on-an-open-set, decreasing-limits-of-integrals, extended-nonnegative-reals, expectation, variance, covariance-and-correlation]
sources:
  - ref: guney-theory-of-statistics
    loc: "3.1절 Definitions, Definition 3.1 (p.17), Definition 3.3 (p.17–18); 3.2절 Main Theorems and Proofs, Proposition 3.7, Theorem 3.8 (p.18), Corollary 3.9 (p.19); 3.3절 Worked Examples, Example 3.17 (p.20); 3.7절 Exercise 3.3 (p.23); 5.2절 Probability Inequalities, Theorem 5.5, 5.6 (p.34)과 Theorem 5.6 의 증명 (p.35)"
    checked: original
    note: "출처 Definition 3.3 은 분산, 공분산, 상관없음을 정한다. Proposition 3.7 은 기댓값의 선형성과 단조성, Var(aX + b) = a²Var(X), 두 변수와 여러 변수의 합의 분산을 적고, 증명은 단순한 확률변수에서 시작해 단조수렴 정리로 극한을 잡는다고 요약한다. 이 항목의 (1), (3), (5), (6)은 그 가운데 밀도가 있는 경우를 열린집합 위의 적분의 선형성으로 직접 증명한다. Theorem 3.8 은 코시–슈바르츠 부등식과 등호 조건(어떤 (a, b) ≠ (0, 0) 에서 확률 1 로 aX + bY = 0)이고 판별식으로 증명한다. (7)은 이차식에 최솟값을 주는 t 를 넣어 같은 부등식을 얻고, 등호 조건은 확률 1 로 같다는 말 대신 제곱의 기댓값이 0 이라는 말로 적은 뒤 (4)로 뜻을 밝힌다. Corollary 3.9(p.19)는 상관계수의 절댓값이 1 이하라는 것이고 (7)의 (ii)에 해당한다. Exercise 3.3(p.23)은 (3)의 (iii)에 해당하는 문제이다. Theorem 5.5, 5.6 은 마르코프 부등식과 체비쇼프 부등식이다. 이 항목의 (8)은 {X ≥ c} 가 사건이 아닐 수 있으므로 사건이라는 가정을 붙이고, 그 집합에 포함되는 모든 사건에 대한 부등식을 함께 적는다. 둘째 확인 질문은 Example 3.17 (표준정규분포에서 X 와 X²)과 같은 현상을 구간 (−1, 1) 위의 상수 밀도에서 보인 것이다."
  - ref: kolesar-eco517-lecture-notes
    loc: "1강 3절 Expectations (p.7–9), 4.3절 Covariance (p.11); 2강 1절, Theorem 1, Corollary 2 (p.1)"
    checked: original
    note: "1강 3절은 기댓값이 있을 조건, 선형성, 분산의 두 식과 var(aX + b) = a² var(X) 를 적고, (1)과 (3)이 이것에 해당한다. 4.3절은 공분산의 성질을 번호를 붙여 늘어놓으며, 5번이 코시–슈바르츠 부등식의 꼴이고 7번이 상관없는 확률변수의 합의 분산이다. (5)–(7)과 같은 내용이다. 2강의 Theorem 1 과 Corollary 2 는 마르코프 부등식과 체비쇼프 부등식이고, (8)은 여기에 사건이라는 가정을 붙인 꼴이다."
  - ref: statproofbook
    loc: "Proof: mean-mse, cuni-mean, cuni-var"
    checked: original
    note: "mean-mse 는 평균이 E[(X − a)²] 을 가장 작게 하는 a 라는 것을 보이며, (3)의 (iii)의 식에서 나오는 사실이다. cuni-mean 과 cuni-var 는 구간 위의 균등분포의 평균과 분산이고, 예시 '단위구간의 균등밀도'의 값 1/2 과 1/12 은 구간이 (0, 1) 인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $U$는 $\mathbb{R}^n$의 공집합이 아닌 열린집합이며 $p$는 $U$ 위의 밀도이다. 밀도, 사건, 확률 $P$, $\{X \ge c\}$ 따위는 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 것이다. 상자마다 적분가능, 절대적분가능, $\int_U f$, 뺄 수 있는 집합은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이고, "$U$의 상자마다 영집합"은 [[decreasing-limits-of-integrals|0 으로 줄어드는 함수열의 적분]]의 것이며, $[0, \infty]$와 그 순서, 덧셈, 곱셈은 [[extended-nonnegative-reals]]의 것이다. 아래에서 $X$, $Y$, $Z$, $X_1, \dots, X_N$은 $U$에서 상자마다 적분가능한 함수 $U \to \mathbb{R}$이고 $a$, $b$, $c$는 실수이다. $aX + b$, $XY$, $X^2$ 따위는 점마다 정한 함수이고, $X \le Y$는 모든 점에서의 부등식이며, 실수는 상수함수로도 읽는다. 이 함수들도 모두 상자마다 적분가능하다.

**기댓값.** $0 \le X$이면
$$
\mathbb{E}(X) = \int_U Xp \in [0, \infty]
$$
로 두고 $X$의 **기댓값**(expected value)이라 한다. 일반의 $X$는 $\mathbb{E}(|X|) < \infty$일 때 **기댓값이 있다**고 하고, 그때 같은 식으로 $\mathbb{E}(X) = \int_U Xp$라 둔다. 이 값은 실수이다.

**분산과 공분산.** $\mathbb{E}(X^2) < \infty$일 때 $X$의 **분산이 있다**고 한다. 그때 아래 (3)의 (i)에 의해 $X$의 기댓값이 있고,
$$
\operatorname{Var}(X) = \mathbb{E}\bigl((X - \mathbb{E}(X))^2\bigr)
$$
를 $X$의 **분산**(variance)이라 한다. $X$와 $Y$의 분산이 있을 때
$$
\begin{aligned}
&\operatorname{Cov}(X, Y) \\
&\quad = \mathbb{E}\bigl((X - \mathbb{E}(X))(Y - \mathbb{E}(Y))\bigr)
\end{aligned}
$$
를 $X$와 $Y$의 **공분산**(covariance)이라 하고((5)의 (i)에 의해 정해진다), 이것이 $0$이면 $X$와 $Y$는 **상관없다**고 한다. $i \ne j$일 때마다 $\operatorname{Cov}(X_i, X_j) = 0$이면 $X_1, \dots, X_N$은 **쌍마다 상관없다**고 한다.

이것은 이산 확률공간의 [[expectation|기댓값]], [[variance|분산]], [[covariance-and-correlation|공분산]]의 합을 적분으로 바꾼 것이고, 같은 기호를 쓴다. 밀도를 밝혀야 하면 $\mathbb{E}_p$, $\operatorname{Var}_p$, $\operatorname{Cov}_p$로 쓴다.

다음이 성립한다.

1. (기댓값의 성질)
   - (i) $A$가 사건이면 $\mathbb{E}(\chi_A) = P(A)$이다. $\mathbb{E}(c) = c$이다.
   - (ii) $0 \le X$, $0 \le Y$, $0 \le a$이면 $[0, \infty]$에서 $\mathbb{E}(aX + Y) = a\,\mathbb{E}(X) + \mathbb{E}(Y)$이다. $0 \le X \le Y$이면 $\mathbb{E}(X) \le \mathbb{E}(Y)$이다.
   - (iii) $X$, $Y$의 기댓값이 있으면 $aX + Y$의 기댓값이 있고 $\mathbb{E}(aX + Y) = a\,\mathbb{E}(X) + \mathbb{E}(Y)$이다. $X \le Y$이면 $\mathbb{E}(X) \le \mathbb{E}(Y)$이고, $|\mathbb{E}(X)| \le \mathbb{E}(|X|)$이다. $X_1, \dots, X_N$의 기댓값이 있으면 $X_1 + \cdots + X_N$의 기댓값이 있고 그 값은 $\sum_{i=1}^{N} \mathbb{E}(X_i)$이다.
   - (iv) $|X| \le Y$이고 $\mathbb{E}(Y) < \infty$이면 $X$의 기댓값이 있다. 특히 $X$가 유계이면 $X$의 기댓값과 분산이 있다.
2. (밀도를 고르는 방법에 따르지 않음)
   - (i) $\{x \in U : X(x)p(x) \ne Y(x)p(x)\}$가 $U$의 상자마다 영집합이면, $X$의 기댓값이 있는 것은 정확히 $Y$의 기댓값이 있을 때이고 그때 $\mathbb{E}(X) = \mathbb{E}(Y)$이다. $0 \le X$, $0 \le Y$이면 기댓값이 $\infty$여도 두 값은 같다.
   - (ii) $p'$이 $U$ 위의 밀도이고 $p$와 같은 확률을 주면, $X$의 기댓값이 $p$에 관해 있는 것은 정확히 $p'$에 관해 있을 때이고 두 값은 같다. $0 \le X$이면 언제나 두 값이 같다.
   - (iii) $N$이 $U$에서 뺄 수 있는 집합이면, $X$를 $U - N$으로 제한한 함수의 밀도 $p|_{U - N}$에 관한 기댓값에 대해서도 (ii)와 같은 말이 성립한다.
3. (분산)
   - (i) $X$의 분산이 있으면 $X$의 기댓값이 있고, $\operatorname{Var}(X) = \mathbb{E}(X^2) - \mathbb{E}(X)^2$이며 이것은 $0$ 이상인 실수이다.
   - (ii) $X$의 분산이 있으면 $aX + b$의 분산이 있고 $\operatorname{Var}(aX + b) = a^2\operatorname{Var}(X)$이다.
   - (iii) $\mathbb{E}\bigl((X - c)^2\bigr) < \infty$인 실수 $c$가 하나라도 있으면 $X$의 분산이 있고, 분산이 있으면 모든 실수 $c$에서 $\mathbb{E}\bigl((X - c)^2\bigr) = \operatorname{Var}(X) + (\mathbb{E}(X) - c)^2$이다.
4. (제곱의 기댓값이 $0$인 함수) $\mathbb{E}(Z^2) = 0$인 것은 정확히 $\{x \in U : Z(x)p(x) \ne 0\}$이 $U$의 상자마다 영집합일 때이다. 이때 $Z$와 $p$가 모두 $x$에서 연속이고 $p(x) > 0$이면 $Z(x) = 0$이다. 또 이때 모든 $Y$에서 $ZY$의 기댓값이 있고 $\mathbb{E}(ZY) = 0$이다. 특히 $\operatorname{Var}(X) = 0$이면 $X$와 $p$가 모두 연속이고 $p$의 값이 양수인 모든 점에서 $X(x) = \mathbb{E}(X)$이다.
5. (공분산) $X$, $Y$, $Z$의 분산이 있다고 하자.
   - (i) $XY$의 기댓값이 있고 $aX + bY + c$의 분산이 있다. $\operatorname{Cov}(X, Y) = \mathbb{E}(XY) - \mathbb{E}(X)\,\mathbb{E}(Y)$이다.
   - (ii) $\operatorname{Cov}(X, Y) = \operatorname{Cov}(Y, X)$, $\operatorname{Cov}(X, X) = \operatorname{Var}(X)$이고
     $$
     \begin{aligned}
     &\operatorname{Cov}(aX + bY + c, Z) \\
     &\quad = a\operatorname{Cov}(X, Z) \\
     &\qquad + b\operatorname{Cov}(Y, Z)
     \end{aligned}
     $$
     이다.
6. (합의 분산) $X_1, \dots, X_N$의 분산이 있으면 $S = X_1 + \cdots + X_N$의 분산이 있고
   $$
   \operatorname{Var}(S) = \sum_{i=1}^{N} \sum_{j=1}^{N} \operatorname{Cov}(X_i, X_j)
   $$
   이다. $X_1, \dots, X_N$이 쌍마다 상관없으면 $\operatorname{Var}(S) = \sum_{i=1}^{N} \operatorname{Var}(X_i)$이다.
7. (코시–슈바르츠 부등식) $X$, $Y$의 분산이 있다고 하자.
   - (i) $\mathbb{E}(XY)^2 \le \mathbb{E}(X^2)\,\mathbb{E}(Y^2)$이다. 등호가 성립하는 것은 정확히 $\mathbb{E}(X^2) = 0$이거나 $\mathbb{E}\bigl((Y - tX)^2\bigr) = 0$인 실수 $t$가 있을 때이다. 뒤의 경우 $X$, $Y$, $p$가 모두 연속이고 $p$의 값이 양수인 모든 점에서 $Y(x) = tX(x)$이다.
   - (ii) $\operatorname{Cov}(X, Y)^2 \le \operatorname{Var}(X)\operatorname{Var}(Y)$이다. 등호가 성립하는 것은 정확히 $\operatorname{Var}(X) = 0$이거나 $\mathbb{E}\bigl((Y - tX - s)^2\bigr) = 0$인 실수 $t$, $s$가 있을 때이다.
8. (마르코프 부등식과 체비쇼프 부등식) $\varepsilon$은 양수이다.
   - (i) $0 \le X$, $c > 0$이고 $A$가 $\{X \ge c\}$에 포함되는 사건이면 $c\,P(A) \le \mathbb{E}(X)$이다. 따라서 $\{X \ge c\}$가 사건이면 $c\,P(X \ge c) \le \mathbb{E}(X)$이다.
   - (ii) $X$의 분산이 있고 $\mu = \mathbb{E}(X)$라 하자. $A$가 $\{|X - \mu| \ge \varepsilon\}$에 포함되는 사건이면 $P(A) \le \operatorname{Var}(X)/\varepsilon^2$이다. 따라서 $\{|X - \mu| \ge \varepsilon\}$가 사건이면
     $$
     P(|X - \mu| \ge \varepsilon) \le \frac{\operatorname{Var}(X)}{\varepsilon^2}
     $$
     이다.
   - (iii) $X$가 연속이고 $\{X = \mu - \varepsilon\}$과 $\{X = \mu + \varepsilon\}$이 $U$의 상자마다 영집합이면 $\{|X - \mu| \ge \varepsilon\}$는 사건이다.
:::

:::english
Throughout, $n$ is a natural number, $U$ is a nonempty open subset of $\mathbb{R}^n$ and $p$ is a density on $U$, with events and the probability $P$ as in the entry on densities. $X$, $Y$, $Z$, $X_1, \dots, X_N$ are functions $U \to \mathbb{R}$ integrable on every box, and $a$, $b$, $c$ are real numbers. Operations and inequalities are pointwise, and a real number is also read as a constant function. All functions formed below are again integrable on every box.

**Expected value.** If $0 \le X$, put
$$
\mathbb{E}(X) = \int_U Xp \in [0, \infty],
$$
the **expected value** of $X$. A general $X$ is said to **have an expected value** when $\mathbb{E}(|X|) < \infty$, and then $\mathbb{E}(X) = \int_U Xp$, a real number.

**Variance and covariance.** $X$ is said to **have a variance** when $\mathbb{E}(X^2) < \infty$. Then $X$ has an expected value by (3)(i) below, and
$$
\operatorname{Var}(X) = \mathbb{E}\bigl((X - \mathbb{E}(X))^2\bigr)
$$
is the **variance** of $X$. If $X$ and $Y$ have variances,
$$
\begin{aligned}
&\operatorname{Cov}(X, Y) \\
&\quad = \mathbb{E}\bigl((X - \mathbb{E}(X))(Y - \mathbb{E}(Y))\bigr)
\end{aligned}
$$
is their **covariance** (defined by (5)(i)); $X$ and $Y$ are **uncorrelated** when it is $0$, and $X_1, \dots, X_N$ are **pairwise uncorrelated** when $\operatorname{Cov}(X_i, X_j) = 0$ whenever $i \ne j$.

These are the notions for discrete probability spaces with sums replaced by integrals, and the same symbols are used. When the density has to be named we write $\mathbb{E}_p$, $\operatorname{Var}_p$, $\operatorname{Cov}_p$.

The following hold.

1. (Properties of expected value)
   - (i) $\mathbb{E}(\chi_A) = P(A)$ for an event $A$, and $\mathbb{E}(c) = c$.
   - (ii) If $0 \le X$, $0 \le Y$, $0 \le a$, then $\mathbb{E}(aX + Y) = a\,\mathbb{E}(X) + \mathbb{E}(Y)$ in $[0, \infty]$. If $0 \le X \le Y$, then $\mathbb{E}(X) \le \mathbb{E}(Y)$.
   - (iii) If $X$ and $Y$ have expected values, so does $aX + Y$, and $\mathbb{E}(aX + Y) = a\,\mathbb{E}(X) + \mathbb{E}(Y)$. If $X \le Y$, then $\mathbb{E}(X) \le \mathbb{E}(Y)$, and $|\mathbb{E}(X)| \le \mathbb{E}(|X|)$. If $X_1, \dots, X_N$ have expected values, so does $X_1 + \cdots + X_N$, with value $\sum_{i=1}^{N} \mathbb{E}(X_i)$.
   - (iv) If $|X| \le Y$ and $\mathbb{E}(Y) < \infty$, then $X$ has an expected value. In particular a bounded $X$ has an expected value and a variance.
2. (Independence of the choice of density)
   - (i) If $\{x \in U : X(x)p(x) \ne Y(x)p(x)\}$ is null on every box of $U$, then $X$ has an expected value exactly when $Y$ does, and then $\mathbb{E}(X) = \mathbb{E}(Y)$. If $0 \le X$ and $0 \le Y$, the two values agree even when they are $\infty$.
   - (ii) If $p'$ is a density on $U$ giving the same probability as $p$, then $X$ has an expected value with respect to $p$ exactly when it does with respect to $p'$, and the values agree. If $0 \le X$, they always agree.
   - (iii) If $N$ is a removable set of $U$, the same holds for the restriction of $X$ to $U - N$ and the density $p|_{U - N}$.
3. (Variance)
   - (i) If $X$ has a variance, it has an expected value, and $\operatorname{Var}(X) = \mathbb{E}(X^2) - \mathbb{E}(X)^2$ is a nonnegative real number.
   - (ii) If $X$ has a variance, so does $aX + b$, and $\operatorname{Var}(aX + b) = a^2\operatorname{Var}(X)$.
   - (iii) If $\mathbb{E}\bigl((X - c)^2\bigr) < \infty$ for at least one real $c$, then $X$ has a variance; and if $X$ has a variance, then $\mathbb{E}\bigl((X - c)^2\bigr) = \operatorname{Var}(X) + (\mathbb{E}(X) - c)^2$ for every real $c$.
4. (Functions whose square has expected value $0$) $\mathbb{E}(Z^2) = 0$ exactly when $\{x \in U : Z(x)p(x) \ne 0\}$ is null on every box of $U$. In that case $Z(x) = 0$ at every point $x$ where $Z$ and $p$ are continuous and $p(x) > 0$. Also in that case $ZY$ has an expected value and $\mathbb{E}(ZY) = 0$ for every $Y$. In particular, if $\operatorname{Var}(X) = 0$, then $X(x) = \mathbb{E}(X)$ at every point where $X$ and $p$ are continuous and $p$ is positive.
5. (Covariance) Let $X$, $Y$, $Z$ have variances.
   - (i) $XY$ has an expected value and $aX + bY + c$ has a variance. $\operatorname{Cov}(X, Y) = \mathbb{E}(XY) - \mathbb{E}(X)\,\mathbb{E}(Y)$.
   - (ii) $\operatorname{Cov}(X, Y) = \operatorname{Cov}(Y, X)$, $\operatorname{Cov}(X, X) = \operatorname{Var}(X)$ and
     $$
     \begin{aligned}
     &\operatorname{Cov}(aX + bY + c, Z) \\
     &\quad = a\operatorname{Cov}(X, Z) \\
     &\qquad + b\operatorname{Cov}(Y, Z).
     \end{aligned}
     $$
6. (Variance of a sum) If $X_1, \dots, X_N$ have variances, so does $S = X_1 + \cdots + X_N$, and
   $$
   \operatorname{Var}(S) = \sum_{i=1}^{N} \sum_{j=1}^{N} \operatorname{Cov}(X_i, X_j).
   $$
   If $X_1, \dots, X_N$ are pairwise uncorrelated, then $\operatorname{Var}(S) = \sum_{i=1}^{N} \operatorname{Var}(X_i)$.
7. (Cauchy–Schwarz inequality) Let $X$, $Y$ have variances.
   - (i) $\mathbb{E}(XY)^2 \le \mathbb{E}(X^2)\,\mathbb{E}(Y^2)$. Equality holds exactly when $\mathbb{E}(X^2) = 0$ or there is a real $t$ with $\mathbb{E}\bigl((Y - tX)^2\bigr) = 0$. In the latter case $Y(x) = tX(x)$ at every point where $X$, $Y$, $p$ are continuous and $p$ is positive.
   - (ii) $\operatorname{Cov}(X, Y)^2 \le \operatorname{Var}(X)\operatorname{Var}(Y)$. Equality holds exactly when $\operatorname{Var}(X) = 0$ or there are real $t$, $s$ with $\mathbb{E}\bigl((Y - tX - s)^2\bigr) = 0$.
8. (Markov and Chebyshev inequalities) Let $\varepsilon$ be positive.
   - (i) If $0 \le X$, $c > 0$ and $A$ is an event contained in $\{X \ge c\}$, then $c\,P(A) \le \mathbb{E}(X)$. Hence $c\,P(X \ge c) \le \mathbb{E}(X)$ if $\{X \ge c\}$ is an event.
   - (ii) Let $X$ have a variance and $\mu = \mathbb{E}(X)$. If $A$ is an event contained in $\{|X - \mu| \ge \varepsilon\}$, then $P(A) \le \operatorname{Var}(X)/\varepsilon^2$. Hence, if $\{|X - \mu| \ge \varepsilon\}$ is an event,
     $$
     P(|X - \mu| \ge \varepsilon) \le \frac{\operatorname{Var}(X)}{\varepsilon^2}.
     $$
   - (iii) If $X$ is continuous and $\{X = \mu - \varepsilon\}$ and $\{X = \mu + \varepsilon\}$ are null on every box of $U$, then $\{|X - \mu| \ge \varepsilon\}$ is an event.
:::

## 직관

이산 확률공간의 기댓값은 값에 질량을 곱해 더한 것이고, 여기의 기댓값은 값에 밀도를 곱해 적분한 것입니다. 합의 성질 가운데 선형성과 단조성만 쓰는 증명은 적분에서도 그대로 통합니다. 그래서 (1), (3), (5), (6)은 이산형의 정리와 글자까지 거의 같습니다.

달라지는 곳은 "확률 $1$로 같다"는 말입니다. 이산형에서 $\mathbb{E}(Z^2) = 0$이면 질량이 양수인 모든 점에서 $Z = 0$입니다. 밀도에서는 적분이 $0$이라는 것만으로 모든 점의 값을 알 수 없고, $Z$와 $p$가 연속이고 $p$가 양수인 점에서만 $Z = 0$이라고 말할 수 있습니다((4)). 코시–슈바르츠 부등식의 등호 조건도 이 말로 읽습니다.

또 하나는 사건입니다. 체비쇼프 부등식의 왼쪽을 적으려면 $\{|X - \mu| \ge \varepsilon\}$가 사건이어야 합니다. 사건이 아니면 확률이 정해지지 않으므로 부등식을 적을 수조차 없습니다. 그래서 (8)은 그 집합에 포함되는 사건에 대한 부등식을 먼저 말하고, (iii)에서 확인하는 방법을 줍니다.

## 성질의 증명

:::proof
"열린 적분 ($n$)"은 [[integral-on-an-open-set|열린집합 위의 적분]]의 번호이고, "밀도 ($n$)"은 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 번호이다. $X$와 $p$가 상자마다 적분가능하므로 열린 적분 (2)의 (iv)에 의해 $Xp$와 위의 함수들은 모두 상자마다 적분가능하다. $0 \le p$이므로 $|Xp| = |X|p$이다. 따라서 $X$의 기댓값이 있는 것은 정확히 $Xp$가 절대적분가능할 때이다.

**1의 증명.** (i)의 앞은 확률의 정의이고, 뒤는 $\int_U cp = c\int_U p = c$이다(열린 적분 (4)의 (ii)). (ii)와 (iii)은 $p$를 곱한 함수에 열린 적분 (4)의 (i)과 (ii)를 쓴 것이다. $0 \le p$이므로 $X \le Y$이면 $Xp \le Yp$이다. $N$개의 합은 $N$에 대한 귀납법이다. (iv)의 앞은 열린 적분 (4)의 (iii)이다. $|X| \le \beta$이면 $|X| \le \beta$와 $X^2 \le \beta^2$에 이것을 쓴다.

**2의 증명.** (i)은 $Xp$와 $Yp$에 열린 적분 (6)의 (iv)를 쓴 것이다. (ii): 밀도 (7)의 (i)에 의해 $\{p \ne p'\}$은 $U$의 상자마다 영집합이고 그 밖에서 $Xp = Xp'$이므로, 다시 열린 적분 (6)의 (iv)를 쓴다. (iii)은 $Xp$에 열린 적분 (6)의 (ii)를 쓴 것이고, $p|_{U - N}$이 밀도라는 것은 밀도 (8)의 (i)이다.

**3의 증명.** (i): $|X| \le 1 + X^2$이므로 (1)의 (ii)와 (iv)에 의해 기댓값이 있다. $\mu = \mathbb{E}(X)$라 하면 $(X - \mu)^2 = X^2 - 2\mu X + \mu^2$이고 (1)의 (iii)에 의해 $\operatorname{Var}(X) = \mathbb{E}(X^2) - 2\mu^2 + \mu^2$이다. $0 \le (X - \mu)^2$이므로 $0$ 이상이다.

(ii): $(aX + b)^2 \le 2a^2X^2 + 2b^2$이므로 분산이 있다. $\mathbb{E}(aX + b) = a\mu + b$이고 $(aX + b - a\mu - b)^2 = a^2(X - \mu)^2$이다.

(iii): $X^2 \le 2(X - c)^2 + 2c^2$이므로 앞의 말이 성립한다. 뒤는 $(X - c)^2 = (X - \mu)^2 + 2(\mu - c)(X - \mu) + (\mu - c)^2$의 기댓값을 (1)의 (iii)으로 계산한 것이다. $\mathbb{E}(X - \mu) = 0$이다.

**4의 증명.** $Z^2p$는 $0$ 이상이고 상자마다 적분가능하며, $Z(x)^2p(x) \ne 0$인 것과 $Z(x)p(x) \ne 0$인 것은 같다. 이런 점의 집합을 $E$라 하자. $\int_U Z^2p = 0$이면 열린 적분 (7)의 (i)에 의해 $E$의 점은 $Z^2p$의 불연속점이고, 밀도 (1)에 의해 불연속점 전체의 집합은 $U$의 상자마다 영집합이므로 그 부분집합 $E$도 그렇다. 거꾸로 $E$가 그러면 열린 적분 (6)의 (iv)에 의해 $\int_U Z^2p = \int_U 0 = 0$이다.

이제 $\mathbb{E}(Z^2) = 0$이라 하자. $Z$와 $p$가 $x$에서 연속이면 $Z^2p$도 그러므로 $Z(x)^2p(x) = 0$이고, $p(x) > 0$이면 $Z(x) = 0$이다. $ZYp$는 $E$ 밖에서 $0$이므로 (2)의 (i)을 $ZY$와 상수함수 $0$에 쓴다. 마지막 문장은 $Z = X - \mathbb{E}(X)$로 둔 것이다.

**5의 증명.** (i): $|XY| \le X^2 + Y^2$이므로 (1)의 (ii)와 (iv)에 의해 $XY$의 기댓값이 있다. $(aX + bY + c)^2 \le 3a^2X^2 + 3b^2Y^2 + 3c^2$이므로 분산이 있다. (여기서 $(u + v + w)^2 \le 3u^2 + 3v^2 + 3w^2$은 오른쪽에서 왼쪽을 뺀 것이 $(u - v)^2 + (v - w)^2 + (u - w)^2$이기 때문이다.) $\mu = \mathbb{E}(X)$, $\nu = \mathbb{E}(Y)$라 하면 $X - \mu$, $Y - \nu$도 분산이 있으므로 곱의 기댓값이 있고, $(X - \mu)(Y - \nu) = XY - \nu X - \mu Y + \mu\nu$의 기댓값은 $\mathbb{E}(XY) - \mu\nu$이다.

(ii): 앞의 둘은 정의에서 나온다. 마지막 식은 $aX + bY + c$에서 그 기댓값을 뺀 것이 $a(X - \mu) + b(Y - \nu)$라는 것과 (1)의 (iii)이다.

**6의 증명.** (5)의 (i)을 되풀이하면 $S$의 분산이 있다. $S - \mathbb{E}(S) = \sum_{i=1}^{N} (X_i - \mathbb{E}(X_i))$이고, 그 제곱은 모든 $i$, $j$에 걸친 $(X_i - \mathbb{E}(X_i))(X_j - \mathbb{E}(X_j))$의 합이다. (1)의 (iii)에 의해 기댓값은 $\operatorname{Cov}(X_i, X_j)$의 합이다. 쌍마다 상관없으면 $i = j$인 항만 남는다.

**7의 증명.** (i): $m = \mathbb{E}(X^2)$, $r = \mathbb{E}(XY)$라 하자. $m = 0$이면 (4)에 의해 $r = 0$이고 등호가 성립한다. $m > 0$이면 실수 $t$마다
$$
\begin{aligned}
&\mathbb{E}\bigl((Y - tX)^2\bigr) \\
&\quad = \mathbb{E}(Y^2) - 2tr + t^2m \\
&\quad = \mathbb{E}(Y^2) - \frac{r^2}{m} + m\Bigl(t - \frac{r}{m}\Bigr)^2
\end{aligned}
$$
이다. $t = r/m$을 넣으면 왼쪽이 $0$ 이상이므로 $r^2 \le m\,\mathbb{E}(Y^2)$이다. 등호가 성립하면 이 $t$에서 왼쪽이 $0$이다. 거꾸로 어떤 $t$에서 왼쪽이 $0$이면, 오른쪽의 $\mathbb{E}(Y^2) - r^2/m$과 마지막 항이 모두 $0$ 이상이므로 둘 다 $0$이고 등호가 성립한다. 마지막 문장은 (4)를 $Z = Y - tX$에 쓴 것이다.

(ii): $X - \mathbb{E}(X)$와 $Y - \mathbb{E}(Y)$에 (i)을 쓴다. 등호의 조건에서 $\mathbb{E}\bigl((Y - \mathbb{E}(Y) - t(X - \mathbb{E}(X)))^2\bigr) = 0$이면 $s = \mathbb{E}(Y) - t\,\mathbb{E}(X)$로 둔다. 거꾸로 $\mathbb{E}\bigl((Y - tX - s)^2\bigr) = 0$이면 (3)의 (iii)을 $Y - tX$와 $c = s$에 써서 $\operatorname{Var}(Y - tX) = 0$을 얻고, 이것은 $\mathbb{E}\bigl((Y - \mathbb{E}(Y) - t(X - \mathbb{E}(X)))^2\bigr)$이다.

**8의 증명.** (i): $A$의 점에서 $c \le X$이고 $0 \le X$이므로 $c\,\chi_A \le X$이다. (1)의 (i)과 (ii)를 쓴다. (ii): $A$의 점에서 $\varepsilon^2 \le (X - \mu)^2$이므로 (i)을 $(X - \mu)^2$과 $c = \varepsilon^2$에 쓴다. (iii): 밀도 (4)의 (i)에 의해 $\{X \le \mu - \varepsilon\}$과 $\{X \ge \mu + \varepsilon\}$은 사건이고, 밀도 (3)의 (i)에 의해 그 합집합도 사건이다.
:::

## 예시와 반례

:::example[단위구간의 균등밀도]
$U = (0, 1)$, $p = 1$이고 $X(x) = x$라 합시다. $\mathbb{E}(X) = \int_0^1 x\,dx = 1/2$, $\mathbb{E}(X^2) = 1/3$이므로 $\operatorname{Var}(X) = 1/3 - 1/4 = 1/12$입니다. $\varepsilon = 1/4$이면 $\{|X - 1/2| \ge 1/4\}$는 두 구간의 합집합이고 확률은 $1/2$입니다. 체비쇼프 부등식이 주는 위쪽 값은 $16/12 = 4/3$이어서 이때는 아무 말도 하지 못합니다. $\varepsilon = 2/5$이면 확률은 $1/5$이고 부등식의 오른쪽은 $25/48$입니다.
:::

:::counterexample[기댓값은 있고 분산은 없는 함수]
$U = (1, \infty)$에서 $p(x) = 2/x^3$은 밀도입니다. $X(x) = x$라 하면 $\mathbb{E}(X) = \int_1^\infty 2/x^2\,dx = 2$이지만, $\mathbb{E}(X^2) = \int_1^\infty 2/x\,dx = \infty$이므로 $X$의 분산은 없습니다. 같은 $U$에서 밀도를 $1/x^2$으로 바꾸면 $\mathbb{E}(X) = \int_1^\infty 1/x\,dx = \infty$이므로 기댓값도 없습니다. 분산이 있으면 기댓값이 있다는 (3)의 (i)을 거꾸로 할 수는 없습니다.
:::

:::counterexample[분산이 0 이지만 상수가 아닌 함수]
$U = (0, 2)$에서 $x < 1$이면 $p(x) = 1$, $x \ge 1$이면 $p(x) = 0$이라 합시다. $x < 1$이면 $X(x) = 3$, $x \ge 1$이면 $X(x) = x$로 정하면 $Xp$는 $(0, 1)$에서 $3$이고 그 밖에서 $0$이므로 $\mathbb{E}(X) = 3$, $\mathbb{E}\bigl((X - 3)^2\bigr) = 0$입니다. $X$는 상수가 아니지만, (4)가 말하는 대로 $X$와 $p$가 연속이고 $p$가 양수인 점, 곧 $0 < x < 1$에서는 값이 $3$입니다.
:::

## 확인 질문

:::check[$\{X \ge c\}$가 사건이 아니면 마르코프 부등식에서 무엇을 말할 수 있나요?]
$\{X \ge c\}$에 포함되는 모든 사건 $A$에서 $c\,P(A) \le \mathbb{E}(X)$입니다. 특히 $U$에 포함되는 유한 개의 닫힌 상자로 $\{X \ge c\}$를 안에서 어림하면, 그 상자들의 확률은 모두 $\mathbb{E}(X)/c$ 이하입니다.
:::

:::check[$\operatorname{Cov}(X, Y)$가 $0$이고 $U = (-1, 1)$, $p = 1/2$, $X(x) = x$, $Y(x) = x^2$이면 $X$와 $Y$는 서로 아무 관계가 없나요?]
아닙니다. $\mathbb{E}(X) = 0$이고 $\mathbb{E}(XY) = \int_{-1}^{1} x^3/2\,dx = 0$이므로 상관없지만, $Y = X^2$이어서 $X$의 값을 알면 $Y$의 값을 압니다. 공분산이 $0$이라는 것은 일차식으로 드러나는 관계가 없다는 뜻입니다.
:::

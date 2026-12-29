---
title: 밀도의 뜻으로 독립인 통계량과 표본
title_en: Independence and Samples with Densities
aliases: [밀도의 뜻으로 독립, 곱밀도, 곱밀도로 독립, 밀도에서 뽑은 표본, 표본평균의 분산, 밀도가 있을 때의 약한 큰 수의 법칙, independence with densities, product density, random sample from a density, sample from a density, weak law of large numbers for densities]
kind: definition
field: probability
msc: ["60E05", "60F05", "62D05"]
level: undergrad
summary: "연속인 통계량 T₁, …, T_r 을 이어 붙인 사상이 각 밀도의 곱을 밀도로 가질 때 밀도의 뜻으로 독립이라 한다. 이것은 상자에 드는 확률이 곱으로 나뉘는 것과 같다. 묶어서 만든 통계량의 독립, 곱의 기댓값, 밀도 p 에서 뽑은 크기 n 인 표본을 다루고, 표본평균의 기댓값이 μ 이고 분산이 σ²/n 이라는 것과 약한 큰 수의 법칙을 증명한다. 점마다의 확률로 정한 이산형의 독립과는 다른 정의이다."
requires: [probability-density-on-an-open-set, expectation-with-respect-to-a-density, density-of-a-statistic, integral-on-an-open-set, iterated-integrals-on-open-sets, finite-product-of-reals, independent-random-variables, weak-law-of-large-numbers, archimedean-property, continuity-of-maps-into-rn]
sources:
  - ref: guney-theory-of-statistics
    loc: "3.2절, Proposition 3.7 의 3번 (p.18); 4.1절 Definitions, Definition 4.3 (p.25); 4.2절 Main Theorems and Proofs, Theorem 4.7 과 그 증명, Remark 4.8 (p.26), Proposition 4.12 의 3번 (p.27); 4.3절 Worked Examples, Example 4.16, 4.17 (p.28); 5.3절 Laws of Large Numbers, Theorem 5.11 과 그 증명, Remark 5.12 (p.36)"
    checked: original
    note: "출처 Definition 4.3 은 모든 보렐집합에 대해 확률이 곱으로 나뉘는 것을 독립이라 하고, Theorem 4.7 은 결합밀도가 있을 때 독립인 것과 결합밀도가 거의 모든 점에서 g(x)h(y) 꼴인 것이 같다고 한다. 이 항목은 곱밀도를 정의로 삼고, 보렐집합 대신 닫힌 상자의 확률로 하는 판정을 (2)의 (ii)에, Theorem 4.7 의 한쪽 방향에 해당하는 곱꼴의 판정을 (2)의 (iv)에 둔다. (2)의 (iv)의 상수 c_i 는 그 정리의 증명에 나오는 상수와 같다. Proposition 3.7 의 3번(p.18)은 독립인 확률변수의 곱의 기댓값이고 (4)가 이것이다. Theorem 5.11 은 약한 큰 수의 법칙이고 그 증명은 표본평균의 평균 μ 와 분산 σ²/n 을 구한 뒤 체비쇼프 부등식을 쓴다. (6)은 같은 길을 가되 부등식의 왼쪽이 사건의 확률인지를 확인한다. Remark 5.12 는 상관없고 분산이 고르게 유계이면 충분하다고 적는다. 반례 '식은 상수이지만 독립이 아닌 두 좌표'는 Remark 4.8 이 x < y 인 삼각형에서 말하는 것을 x + y < 1 인 삼각형에서 상자의 확률로 보인 것이다. 예시 '지수함수 꼴 밀도의 합과 비'는 Example 4.17 에서 α = β = 1 로 둔 경우이고, 합의 밀도는 Example 4.16 에서 λ = 1 로 둔 것과 같다. Proposition 4.12 의 3번(p.27)은 공분산행렬이 특이인 다변량 정규 벡터에는 결합밀도가 없다고 적으며, 반례 '저마다 밀도가 있지만 함께 묶으면 밀도가 없는 두 통계량'과 같은 현상이다."
  - ref: kolesar-eco517-lecture-notes
    loc: "1강 4.1절 (p.9–10), 4.2절 (p.11); 2강 4절, Theorem 8 (p.7); 3강 1절, Remark 1 (p.2)"
    checked: original
    note: "1강은 결합밀도가 주변밀도의 곱인 것(p.9–10)과, 독립인 확률변수의 함수도 독립이고 곱의 기댓값이 기댓값의 곱이라는 것(p.11)을 적는다. (2)–(4)에 해당한다. 2강의 Theorem 8 은 상관없고 분산이 고르게 유계인 경우의 약한 큰 수의 법칙이고, (6)은 표본의 경우이다. 3강의 Remark 1 은 표본의 밀도를 곱으로 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$r$, $n$, $k_1, \dots, k_r$는 자연수이다. 밀도, 사건, 확률은 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 것이고, 기댓값, 분산, 상관없다는 것은 [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 것이며, 연속인 사상의 밀도는 [[density-of-a-statistic|연속인 통계량의 밀도]]의 것이다. 상자마다 적분가능, 절대적분가능은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이고, 이어 붙이기 $x \frown y$와 $A \frown B$는 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 것이다. 실수의 열의 곱은 [[finite-product-of-reals|실수의 유한 곱]]의 것이고, $[0, \infty]$의 원소의 곱도 차례로 곱한 것이다.

**묶음.** $m = k_1 + \cdots + k_r$라 하자. $x \in \mathbb{R}^m$과 $1 \le i \le r$에 대하여, $x$의 성분 가운데 앞의 $k_1 + \cdots + k_{i-1}$개를 지나 그다음 $k_i$개로 이루어진 $\mathbb{R}^{k_i}$의 점을 $x(i)$로 쓰고 $x$의 $i$번째 **묶음**이라 한다. $V_i \subseteq \mathbb{R}^{k_i}$가 공집합이 아닌 열린집합일 때, 모든 $i$에서 $x(i) \in V_i$인 $x \in \mathbb{R}^m$ 전체의 집합을 $V_1 \frown \cdots \frown V_r$로 쓴다. 함수 $f_i : V_i \to \mathbb{R}$에 대하여, $x$에서의 값이 $f_1(x(1)) \cdots f_r(x(r))$인 함수 $V_1 \frown \cdots \frown V_r \to \mathbb{R}$를 $f_1 \otimes \cdots \otimes f_r$로 쓴다. $q_i$가 $V_i$ 위의 밀도이면 $q_1 \otimes \cdots \otimes q_r$를 **곱밀도**(product density)라 한다((1)의 (ii)에 의해 밀도이다).

**밀도의 뜻으로 독립.** $U \subseteq \mathbb{R}^n$이 공집합이 아닌 열린집합이고 $p$가 $U$ 위의 밀도이며 $T_i : U \to V_i$가 연속이라 하자($1 \le i \le r$). $x$에서의 값의 $i$번째 묶음이 $T_i(x)$인 사상 $U \to V_1 \frown \cdots \frown V_r$를 $(T_1, \dots, T_r)$로 쓴다. $V_i$ 위의 밀도 $q_i$가 있어 $q_1 \otimes \cdots \otimes q_r$가 $(T_1, \dots, T_r)$의 밀도일 때, $T_1, \dots, T_r$는 **밀도의 뜻으로 독립**(independent with densities)이라 한다. 점마다의 확률로 정한 이산형의 [[independent-random-variables|독립]]과는 다른 정의이고, 밀도가 없는 통계량에는 쓰지 않는다. $r = 1$이면 $T_1$의 밀도가 있다는 말이다.

**표본.** $U \subseteq \mathbb{R}^k$가 공집합이 아닌 열린집합이고 $p$가 $U$ 위의 밀도라 하자. $U$를 $n$번 이어 붙인 열린집합을 $U^n \subseteq \mathbb{R}^{kn}$으로, $p$를 $n$번 곱한 곱밀도 $p \otimes \cdots \otimes p$를 $p^{(n)}$으로 쓰고, $x \in U^n$을 $x(i)$로 보내는 사상을 $X_i : U^n \to U$로 쓴다. $U^n$ 위의 밀도 $p^{(n)}$과 $X_1, \dots, X_n$을 $p$에서 뽑은 크기 $n$인 **표본**(sample)이라 하고, $p^{(n)}$에 관한 확률, 기댓값, 분산을 $P_n$, $\mathbb{E}_n$, $\operatorname{Var}_n$으로 쓴다.

다음이 성립한다. (2)–(4)에서 $U$, $p$, $V_i$, $T_i$는 독립의 정의에서와 같다.

1. (곱의 적분)
   - (i) $V_1 \frown \cdots \frown V_r$는 $\mathbb{R}^m$의 공집합이 아닌 열린집합이고, $r \ge 2$이면 $(V_1 \frown \cdots \frown V_{r-1}) \frown V_r$와 같다. 여기에 포함되는 닫힌 상자는 정확히 $V_i$에 포함되는 닫힌 상자 $R_i$들을 이어 붙인 $R_1 \frown \cdots \frown R_r$이다.
   - (ii) $f_i : V_i \to \mathbb{R}$가 모두 상자마다 적분가능하면 $f_1 \otimes \cdots \otimes f_r$도 그렇다. 모든 $f_i$가 $0$ 이상이면 $[0, \infty]$에서
     $$
     \begin{aligned}
     &\int_{V_1 \frown \cdots \frown V_r} f_1 \otimes \cdots \otimes f_r \\
     &\quad = \int_{V_1} f_1 \cdots \int_{V_r} f_r
     \end{aligned}
     $$
     이다. 모든 $f_i$가 절대적분가능하면 $f_1 \otimes \cdots \otimes f_r$도 그렇고 같은 식이 성립한다. 특히 곱밀도는 밀도이다.
2. (독립의 판정)
   - (i) $T_1, \dots, T_r$가 밀도의 뜻으로 독립이고 $q_i$가 정의의 밀도이면 $q_i$는 $T_i$의 밀도이다. 또 $q'_i$가 $T_i$의 밀도이기만 하면 $q'_1 \otimes \cdots \otimes q'_r$는 $(T_1, \dots, T_r)$의 밀도이다.
   - (ii) $T_1, \dots, T_r$가 모두 밀도를 가진다고 하자. 이들이 밀도의 뜻으로 독립인 것은 정확히, $V_i$에 포함되는 모든 닫힌 상자 $R_i$에 대하여, 모든 $i$에서 $T_i(x) \in R_i$인 $x$ 전체의 집합의 확률이 곱
     $$
     P_p(T_1 \in R_1) \cdots P_p(T_r \in R_r)
     $$
     과 같을 때이다.
   - (iii) (일부와 순서) $T_1, \dots, T_r$가 밀도의 뜻으로 독립이고 $i_1, \dots, i_s$가 $\{1, \dots, r\}$의 서로 다른 원소이면 $T_{i_1}, \dots, T_{i_s}$도 그렇다.
   - (iv) (곱꼴의 밀도) $f_i : V_i \to \mathbb{R}$가 $0$ 이상이고 상자마다 적분가능하며 $f_1 \otimes \cdots \otimes f_r$가 $(T_1, \dots, T_r)$의 밀도이면, $c_i = \int_{V_i} f_i$는 모두 양의 실수이고 $T_1, \dots, T_r$는 밀도의 뜻으로 독립이며 $f_i/c_i$는 $T_i$의 밀도이다.
3. (묶기와 함수) $T_1, \dots, T_r$가 밀도의 뜻으로 독립이고 $q_i$가 $T_i$의 밀도라 하자.
   - (i) $0 = j_0 < j_1 < \cdots < j_s = r$인 정수들에 대하여 $T_{j_{a-1}+1}, \dots, T_{j_a}$를 묶은 사상을 $T^{[a]}$라 하면, $T^{[1]}, \dots, T^{[s]}$는 밀도의 뜻으로 독립이고 $T^{[a]}$는 $q_{j_{a-1}+1} \otimes \cdots \otimes q_{j_a}$를 밀도로 가진다.
   - (ii) $W_i$가 유클리드 공간의 공집합이 아닌 열린집합이고 $S_i : V_i \to W_i$가 연속이며 $g_i$가 $q_i$에 관한 $S_i$의 밀도라 하자. $W_i$에 포함되는 모든 닫힌 상자 $R$에서 $\{S_i \circ T_i \in R\}$이 $U$의 사건이면, $S_1 \circ T_1, \dots, S_r \circ T_r$는 밀도의 뜻으로 독립이고 $g_i$는 $S_i \circ T_i$의 밀도이다. $p$가 연속이고 모든 값이 양수이면 사건이라는 가정은 저절로 성립한다. $U = V_1 \frown \cdots \frown V_r$이고 모든 $x$에서 $T_i(x) = x(i)$일 때도 그렇다.
4. (곱의 기댓값) $T_1, \dots, T_r$가 밀도의 뜻으로 독립이고, $h_i : V_i \to \mathbb{R}$와 $h_i \circ T_i$가 모두 상자마다 적분가능하다고 하자. $Y_i = h_i \circ T_i$로 쓴다.
   - (i) 모든 $h_i$가 $0$ 이상이면 $[0, \infty]$에서 $\mathbb{E}_p(Y_1 \cdots Y_r) = \mathbb{E}_p(Y_1) \cdots \mathbb{E}_p(Y_r)$이다. 모든 $Y_i$의 기댓값이 있으면 $Y_1 \cdots Y_r$의 기댓값이 있고 같은 식이 성립한다.
   - (ii) 모든 $Y_i$의 분산이 있으면 $Y_1, \dots, Y_r$는 쌍마다 상관없고, $Y_1 + \cdots + Y_r$의 분산은 $\operatorname{Var}_p(Y_1) + \cdots + \operatorname{Var}_p(Y_r)$이다.
5. (좌표와 표본)
   - (i) $q_i$가 $V_i$ 위의 밀도이면, $V_1 \frown \cdots \frown V_r$ 위의 밀도 $q_1 \otimes \cdots \otimes q_r$에 관해 $x$를 $x(i)$로 보내는 $r$개의 통계량은 밀도의 뜻으로 독립이고 $i$번째 통계량의 밀도는 $q_i$이다. 특히 $p$에서 뽑은 크기 $n$인 표본에서 $X_1, \dots, X_n$은 밀도의 뜻으로 독립이고 모두 $p$를 밀도로 가진다.
   - (ii) $h : U \to \mathbb{R}$가 상자마다 적분가능하면 모든 $i$에서 $h \circ X_i$는 $U^n$에서 상자마다 적분가능하다. $0 \le h$이거나 $h$의 $p$에 관한 기댓값이 있으면 $\mathbb{E}_n(h \circ X_i) = \mathbb{E}_p(h)$이다. $A$가 $U$의 사건이면 $\{X_i \in A\}$는 $U^n$의 사건이고 $P_n(X_i \in A) = P_p(A)$이다.
   - (iii) ($n = 1$) $U^1 = U$, $p^{(1)} = p$이고 $X_1$은 항등함수이다.
6. (표본평균과 약한 큰 수의 법칙) $h : U \to \mathbb{R}$가 상자마다 적분가능하고 $p$에 관한 분산이 있다고 하고, $\mu = \mathbb{E}_p(h)$, $\sigma^2 = \operatorname{Var}_p(h)$, $\bar{h}_n = \tfrac{1}{n}(h \circ X_1 + \cdots + h \circ X_n) : U^n \to \mathbb{R}$로 두자. $\varepsilon$은 양수이다.
   - (i) $\bar{h}_n$의 분산이 있고 $\mathbb{E}_n(\bar{h}_n) = \mu$, $\operatorname{Var}_n(\bar{h}_n) = \sigma^2/n$이다.
   - (ii) $A$가 $\{|\bar{h}_n - \mu| \ge \varepsilon\}$에 포함되는 $U^n$의 사건이면 $P_n(A) \le \sigma^2/(n\varepsilon^2)$이다.
   - (iii) $U$가 $\mathbb{R}$의 열린집합이고 $h(t) = t$라 하자. 이때 $\bar{h}_n$을 **표본평균**(sample mean)이라 하고 $\overline{X}_n$으로 쓴다. 이산형의 [[weak-law-of-large-numbers|약한 큰 수의 법칙]]에서 $\overline{S}_n$으로 쓴 평균에 해당한다. 모든 $n$과 $\varepsilon$에서 $\{|\overline{X}_n - \mu| \ge \varepsilon\}$은 사건이고
     $$
     P_n\bigl(|\overline{X}_n - \mu| \ge \varepsilon\bigr) \le \frac{\sigma^2}{n\varepsilon^2}
     $$
     이다. 따라서 $n$번째 항이 왼쪽인 수열은 $0$으로 수렴한다. $n$마다 표본공간 $U^n$과 확률 $P_n$이 다르다.
:::

:::english
Throughout, $r$, $n$, $k_1, \dots, k_r$ are natural numbers. Densities, events and probability, expected value, variance and uncorrelatedness with respect to a density, and densities of continuous maps are those of the preceding entries, and $\frown$ is concatenation. Products of elements of $[0, \infty]$ are formed by multiplying successively.

**Blocks.** Let $m = k_1 + \cdots + k_r$. For $x \in \mathbb{R}^m$ and $1 \le i \le r$, the $i$-th **block** $x(i) \in \mathbb{R}^{k_i}$ consists of the $k_i$ entries of $x$ that follow the first $k_1 + \cdots + k_{i-1}$ entries. For nonempty open sets $V_i \subseteq \mathbb{R}^{k_i}$, $V_1 \frown \cdots \frown V_r$ is the set of all $x \in \mathbb{R}^m$ with $x(i) \in V_i$ for all $i$. For functions $f_i : V_i \to \mathbb{R}$, $f_1 \otimes \cdots \otimes f_r$ is the function on $V_1 \frown \cdots \frown V_r$ whose value at $x$ is $f_1(x(1)) \cdots f_r(x(r))$. If each $q_i$ is a density on $V_i$, $q_1 \otimes \cdots \otimes q_r$ is called the **product density**; it is a density by (1)(ii).

**Independence with densities.** Let $U \subseteq \mathbb{R}^n$ be a nonempty open set, $p$ a density on $U$ and $T_i : U \to V_i$ continuous for $1 \le i \le r$. $(T_1, \dots, T_r)$ is the map $U \to V_1 \frown \cdots \frown V_r$ whose value at $x$ has $i$-th block $T_i(x)$. If there are densities $q_i$ on $V_i$ such that $q_1 \otimes \cdots \otimes q_r$ is a density of $(T_1, \dots, T_r)$, then $T_1, \dots, T_r$ are called **independent with densities**. This definition differs from independence in the discrete case, which is given by probabilities of points, and it is not used for statistics without a density. For $r = 1$ it says that $T_1$ has a density.

**Sample.** Let $U \subseteq \mathbb{R}^k$ be a nonempty open set and $p$ a density on $U$. $U^n \subseteq \mathbb{R}^{kn}$ is the concatenation of $n$ copies of $U$, $p^{(n)} = p \otimes \cdots \otimes p$ is the product density of $n$ copies of $p$, and $X_i : U^n \to U$ sends $x$ to $x(i)$. The density $p^{(n)}$ on $U^n$ together with $X_1, \dots, X_n$ is a **sample** of size $n$ from $p$. Probability, expected value and variance with respect to $p^{(n)}$ are written $P_n$, $\mathbb{E}_n$, $\operatorname{Var}_n$.

The following hold. In (2)–(4), $U$, $p$, $V_i$, $T_i$ are as in the definition of independence.

1. (Integral of a product)
   - (i) $V_1 \frown \cdots \frown V_r$ is a nonempty open subset of $\mathbb{R}^m$, equal to $(V_1 \frown \cdots \frown V_{r-1}) \frown V_r$ when $r \ge 2$. The closed boxes contained in it are exactly the concatenations $R_1 \frown \cdots \frown R_r$ of closed boxes $R_i \subseteq V_i$.
   - (ii) If all $f_i : V_i \to \mathbb{R}$ are integrable on every box, so is $f_1 \otimes \cdots \otimes f_r$. If all $f_i$ are nonnegative, then in $[0, \infty]$
     $$
     \begin{aligned}
     &\int_{V_1 \frown \cdots \frown V_r} f_1 \otimes \cdots \otimes f_r \\
     &\quad = \int_{V_1} f_1 \cdots \int_{V_r} f_r.
     \end{aligned}
     $$
     If all $f_i$ are absolutely integrable, so is $f_1 \otimes \cdots \otimes f_r$, and the same formula holds. In particular a product density is a density.
2. (Criteria for independence)
   - (i) If $T_1, \dots, T_r$ are independent with densities and $q_i$ are the densities in the definition, then $q_i$ is a density of $T_i$. Moreover $q'_1 \otimes \cdots \otimes q'_r$ is a density of $(T_1, \dots, T_r)$ for any densities $q'_i$ of $T_i$.
   - (ii) Let $T_1, \dots, T_r$ all have densities. They are independent with densities exactly when, for all closed boxes $R_i \subseteq V_i$, the probability of the set of all $x$ with $T_i(x) \in R_i$ for every $i$ equals the product
     $$
     P_p(T_1 \in R_1) \cdots P_p(T_r \in R_r).
     $$
   - (iii) (Subfamilies and order) If $T_1, \dots, T_r$ are independent with densities and $i_1, \dots, i_s$ are distinct elements of $\{1, \dots, r\}$, then $T_{i_1}, \dots, T_{i_s}$ are independent with densities.
   - (iv) (Density in product form) If $f_i : V_i \to \mathbb{R}$ are nonnegative and integrable on every box and $f_1 \otimes \cdots \otimes f_r$ is a density of $(T_1, \dots, T_r)$, then every $c_i = \int_{V_i} f_i$ is a positive real number, $T_1, \dots, T_r$ are independent with densities, and $f_i/c_i$ is a density of $T_i$.
3. (Grouping and functions) Let $T_1, \dots, T_r$ be independent with densities and $q_i$ a density of $T_i$.
   - (i) For integers $0 = j_0 < j_1 < \cdots < j_s = r$ let $T^{[a]}$ be the map formed from $T_{j_{a-1}+1}, \dots, T_{j_a}$. Then $T^{[1]}, \dots, T^{[s]}$ are independent with densities, and $T^{[a]}$ has the density $q_{j_{a-1}+1} \otimes \cdots \otimes q_{j_a}$.
   - (ii) Let $W_i$ be nonempty open subsets of Euclidean spaces, $S_i : V_i \to W_i$ continuous and $g_i$ a density of $S_i$ with respect to $q_i$. If $\{S_i \circ T_i \in R\}$ is an event of $U$ for every closed box $R \subseteq W_i$, then $S_1 \circ T_1, \dots, S_r \circ T_r$ are independent with densities and $g_i$ is a density of $S_i \circ T_i$. The assumption on events holds automatically if $p$ is continuous with positive values, and also if $U = V_1 \frown \cdots \frown V_r$ and $T_i(x) = x(i)$ for all $x$.
4. (Expected value of a product) Let $T_1, \dots, T_r$ be independent with densities, and let $h_i : V_i \to \mathbb{R}$ and $h_i \circ T_i$ all be integrable on every box. Write $Y_i = h_i \circ T_i$.
   - (i) If all $h_i$ are nonnegative, then $\mathbb{E}_p(Y_1 \cdots Y_r) = \mathbb{E}_p(Y_1) \cdots \mathbb{E}_p(Y_r)$ in $[0, \infty]$. If all $Y_i$ have expected values, so does $Y_1 \cdots Y_r$, and the same formula holds.
   - (ii) If all $Y_i$ have variances, then $Y_1, \dots, Y_r$ are pairwise uncorrelated and the variance of $Y_1 + \cdots + Y_r$ is $\operatorname{Var}_p(Y_1) + \cdots + \operatorname{Var}_p(Y_r)$.
5. (Coordinates and samples)
   - (i) If $q_i$ is a density on $V_i$, then with respect to the density $q_1 \otimes \cdots \otimes q_r$ on $V_1 \frown \cdots \frown V_r$ the $r$ statistics sending $x$ to $x(i)$ are independent with densities, and the $i$-th one has density $q_i$. In particular, in a sample of size $n$ from $p$, $X_1, \dots, X_n$ are independent with densities and all have density $p$.
   - (ii) If $h : U \to \mathbb{R}$ is integrable on every box, then $h \circ X_i$ is integrable on every box of $U^n$ for every $i$. If $0 \le h$ or $h$ has an expected value with respect to $p$, then $\mathbb{E}_n(h \circ X_i) = \mathbb{E}_p(h)$. If $A$ is an event of $U$, then $\{X_i \in A\}$ is an event of $U^n$ and $P_n(X_i \in A) = P_p(A)$.
   - (iii) ($n = 1$) $U^1 = U$, $p^{(1)} = p$ and $X_1$ is the identity function.
6. (Sample mean and the weak law of large numbers) Let $h : U \to \mathbb{R}$ be integrable on every box with a variance with respect to $p$, and put $\mu = \mathbb{E}_p(h)$, $\sigma^2 = \operatorname{Var}_p(h)$ and $\bar{h}_n = \tfrac{1}{n}(h \circ X_1 + \cdots + h \circ X_n) : U^n \to \mathbb{R}$. Let $\varepsilon$ be positive.
   - (i) $\bar{h}_n$ has a variance, $\mathbb{E}_n(\bar{h}_n) = \mu$ and $\operatorname{Var}_n(\bar{h}_n) = \sigma^2/n$.
   - (ii) If $A$ is an event of $U^n$ contained in $\{|\bar{h}_n - \mu| \ge \varepsilon\}$, then $P_n(A) \le \sigma^2/(n\varepsilon^2)$.
   - (iii) Let $U$ be an open set of $\mathbb{R}$ and $h(t) = t$. Then $\bar{h}_n$ is called the **sample mean** and written $\overline{X}_n$. It corresponds to the mean written $\overline{S}_n$ in the discrete weak law of large numbers. For all $n$ and $\varepsilon$, $\{|\overline{X}_n - \mu| \ge \varepsilon\}$ is an event and
     $$
     P_n\bigl(|\overline{X}_n - \mu| \ge \varepsilon\bigr) \le \frac{\sigma^2}{n\varepsilon^2}.
     $$
     Hence the sequence whose $n$-th term is the left side converges to $0$. The sample space $U^n$ and the probability $P_n$ are different for different $n$.
:::

## 직관

이산 확률공간에서는 두 확률변수가 독립이라는 것을 "값의 쌍마다 확률이 곱"이라는 말로 정했습니다. 밀도가 있으면 한 점의 확률은 모두 $0$이어서 이 조건은 늘 $0 = 0$이 되고, 아무것도 가려내지 못합니다. 점 대신 상자를 쓰면 뜻이 살아납니다. (2)의 (ii)는 상자마다 확률이 곱으로 나뉜다는 것이고, 상자를 줄여 가며 부피로 나누면 밀도가 곱으로 나뉜다는 말이 됩니다. 이 항목은 뒤의 것을 정의로 삼았습니다.

(2)의 (iv)는 실제로 가장 자주 쓰는 꼴입니다. 변수를 바꾸어 얻은 밀도를 살펴보니 $s$만의 식과 $t$만의 식의 곱이었다면, 적분을 따로 계산하지 않아도 두 통계량은 독립입니다. 다만 정의역도 $V_1 \frown V_2$의 꼴이어야 합니다. 식은 곱처럼 보여도 $s$의 범위가 $t$에 따라 달라지면 곱꼴이 아닙니다.

표본은 "같은 밀도에서 서로 영향을 주지 않고 $n$번 뽑은 것"을 확률공간 하나로 나타낸 것입니다. $n$번의 결과를 이어 붙인 점 하나가 $U^n$의 결과 하나입니다. $n$이 바뀌면 $U^n$도 바뀌므로, 끝없이 뽑는 실험 하나를 다루는 것이 아니라 $n$마다 다른 실험을 하나씩 다룹니다. (6)의 큰 수의 법칙도 $n$마다의 확률을 늘어놓은 수열에 대한 말입니다.

## 성질의 증명

:::proof
"열린 적분 ($n$)", "밀도 ($n$)", "기댓값 ($n$)", "통계량 ($n$)", "반복 ($n$)"은 차례로 [[integral-on-an-open-set]], [[probability-density-on-an-open-set]], [[expectation-with-respect-to-a-density]], [[density-of-a-statistic]], [[iterated-integrals-on-open-sets]]의 번호이다. $(T_1, \dots, T_r)$는 성분이 모두 연속이므로 연속이다([[continuity-of-maps-into-rn|ℝⁿ 으로 가는 사상의 연속]]의 (1)).

**1의 증명.** (i): 공집합이 아닌 것과 $(V_1 \frown \cdots \frown V_{r-1}) \frown V_r$와 같은 것은 묶음의 정의에서 나온다. 반복 (1)의 (i)에 의해 $r$에 대한 귀납법으로 열린집합이다. $a$와 $b$가 정하는 닫힌 상자는 $a(i)$와 $b(i)$가 정하는 닫힌 상자 $R_i$를 이어 붙인 것이고, $R_i$의 점은 그 상자의 어떤 점의 $i$번째 묶음이므로, 이 상자가 $V_1 \frown \cdots \frown V_r$에 포함되는 것은 정확히 모든 $i$에서 $R_i \subseteq V_i$일 때이다.

(ii): $r = 1$이면 분명하다. $f_1 \otimes \cdots \otimes f_r$의 $x \frown y$에서의 값은($x \in V_1 \frown \cdots \frown V_{r-1}$, $y \in V_r$) $(f_1 \otimes \cdots \otimes f_{r-1})(x)\,f_r(y)$이므로, 반복 (4)와 $r$에 대한 귀납법으로 얻는다. 곱밀도는 $0$ 이상이고 적분은 $1 \cdots 1 = 1$이다.

**2의 증명.** 다음을 먼저 보인다.

(∗) $q_1 \otimes \cdots \otimes q_r$가 $(T_1, \dots, T_r)$의 밀도이고, $1 \le i \le r$이며 $R \subseteq V_i$가 닫힌 상자이면, $\{T_i \in R\}$은 $U$의 사건이다. 또 $I \subseteq \{1, \dots, r\}$이고 $i \in I$마다 닫힌 상자 $R_i \subseteq V_i$가 정해져 있으면, 모든 $i \in I$에서 $T_i(x) \in R_i$인 $x$ 전체의 집합 $A$는 사건이고 $P_p(A)$는 $i \in I$에 걸친 $\int_{R_i} q_i$의 곱이다. $I = \emptyset$이면 곱은 $1$이다.

$Q \subseteq U$를 비퇴화 닫힌 상자라 하자. $T_j(Q)$는 $V_j$에 포함되는 콤팩트 집합이므로 열린 적분 (1)의 (ii)에 의해 $V_j$에 포함되는 유한 개의 닫힌 상자로 덮인다. $j \ne i$인 묶음에서는 이 상자들을 하나씩 고르고 $i$번째 묶음에는 $R$를 놓아 이어 붙인 닫힌 상자는 유한 개이고, 그것들을 $B_1, \dots, B_N$이라 하면 $\{T_i \in R\} \cap Q$는 $\{(T_1, \dots, T_r) \in B_1 \cup \dots \cup B_N\} \cap Q$와 같다. 밀도의 정의에 의해 $\{(T_1, \dots, T_r) \in B_a\}$는 사건이므로 밀도 (3)의 (i)과 밀도 (2)에 의해 이 집합은 조르당 가측이고, 다시 밀도 (2)에 의해 $\{T_i \in R\}$은 사건이다. $A$는 이런 사건 유한 개의 교집합이거나 $U$이므로 사건이다. $i \in I$이면 $f_i = \chi_{R_i}$, $i \notin I$이면 $f_i = 1$로 두면 $f_1 \otimes \cdots \otimes f_r$와 $(T_1, \dots, T_r)$의 합성은 $\chi_A$이다. 통계량 (1)의 (ii)와 이 항목의 (1)의 (ii)에 의해 $P_p(A)$는 $\int_{V_i} f_iq_i$의 곱이다. $i \in I$이면 이 인수는 $\int_{R_i} q_i$이고(열린 적분 (5)의 (ii)), $i \notin I$이면 $1$이다.

(i): (∗)을 $I = \{i\}$에 쓰면 $q_i$는 $T_i$의 밀도이다. $q'_i$도 $T_i$의 밀도이면 모든 닫힌 상자 $R_i \subseteq V_i$에서 $\int_{R_i} q'_i = P_p(T_i \in R_i) = \int_{R_i} q_i$이다. (1)의 (ii)를 $\chi_{R_i}q'_i$들에 쓰면 $R = R_1 \frown \cdots \frown R_r$에서 $\int_R q'_1 \otimes \cdots \otimes q'_r$는 $\int_{R_i} q'_i$의 곱이고, $q_i$에서도 같다. 그래서 두 곱밀도의 $R$ 위의 적분은 같다. (1)의 (i)에 의해 모든 닫힌 상자가 이런 꼴이므로, 밀도의 정의에 의해 $q'_1 \otimes \cdots \otimes q'_r$도 $(T_1, \dots, T_r)$의 밀도이다.

(ii): 독립이면 (∗)을 $I = \{1, \dots, r\}$에 쓴다. 거꾸로 $q_i$를 $T_i$의 밀도라 하고 조건이 성립한다고 하자. $R = R_1 \frown \cdots \frown R_r$이면 $\{(T_1, \dots, T_r) \in R\}$은 사건 $\{T_i \in R_i\}$들의 교집합이고, 그 확률은 $\int_{R_i} q_i$의 곱, 곧 위와 같이 $\int_R q_1 \otimes \cdots \otimes q_r$이다.

(iii): (i)에 의해 $T_{i_a}$는 밀도 $q_{i_a}$를 갖고, (∗)을 $I = \{i_1, \dots, i_s\}$에 쓰면 (ii)의 조건이 성립한다.

(iv): (1)의 (ii)에 의해 $[0, \infty]$에서 $c_1 \cdots c_r = 1$이다. $0 \cdot \infty = 0$이므로 $0$인 인수가 없고, 그러면 $\infty$인 인수도 없다. $f_i/c_i$는 $V_i$ 위의 밀도이고 이들의 곱밀도는 $f_1 \otimes \cdots \otimes f_r$이다. (i)을 쓴다.

**3의 증명.** (i): (i)에서 말하는 묶음의 곱밀도는 (1)의 (ii)에 의해 밀도이고, 이들의 곱밀도는 [[finite-product-of-reals|실수의 유한 곱]]의 (2)에 의해 $q_1 \otimes \cdots \otimes q_r$와 같다. $T^{[1]}, \dots, T^{[s]}$를 묶은 사상은 $(T_1, \dots, T_r)$이다. (2)의 (i)에 의해 $q_1 \otimes \cdots \otimes q_r$는 이 사상의 밀도이다.

(ii): $R_i \subseteq W_i$를 닫힌 상자라 하고 $B_i = \{S_i \in R_i\}$로 두면 $B_i$는 $V_i$의 사건이고 $\{T_i \in B_i\}$는 $U$의 사건이다. 통계량 (6)의 (i)에 의해 $g_i$는 $S_i \circ T_i$의 밀도이다. 모든 $i$에서 $T_i(x) \in B_i$인 $x$의 집합 $A$는 사건이고, 통계량 (1)의 (ii)를 $\chi_{B_1} \otimes \cdots \otimes \chi_{B_r}$에 쓰면 (1)의 (ii)에 의해 $P_p(A)$는 $\int_{V_i} \chi_{B_i}q_i = \int_{R_i} g_i = P_p(S_i \circ T_i \in R_i)$의 곱이다. (2)의 (ii)를 쓴다. $p$가 연속이고 모든 값이 양수이면 통계량 (2)의 (iii)에 의해 $\{T_i \in B_i\}$는 사건이다. $T_i(x) = x(i)$이면 $\{T_i \in B_i\}$의 지시함수는 $i$번째 인수가 $\chi_{B_i}$이고 다른 인수가 $1$인 곱꼴이므로 (1)의 (ii)에 의해 상자마다 적분가능하다.

**4의 증명.** (i): $h = h_1 \otimes \cdots \otimes h_r$로 두면 $Y_1 \cdots Y_r = h \circ (T_1, \dots, T_r)$이고, 이것은 상자마다 적분가능한 함수의 곱이므로 그렇다. 모든 $h_i$가 $0$ 이상이면 통계량 (1)의 (ii), (1)의 (ii), 통계량 (2)의 (ii)에 의해
$$
\begin{aligned}
&\mathbb{E}_p(Y_1 \cdots Y_r) \\
&\quad = \int_{V_1} h_1q_1 \cdots \int_{V_r} h_rq_r \\
&\quad = \mathbb{E}_p(Y_1) \cdots \mathbb{E}_p(Y_r)
\end{aligned}
$$
이다. 모든 $Y_i$의 기댓값이 있으면 이것을 $|h_i|$에 써서 $\mathbb{E}_p(|Y_1 \cdots Y_r|) < \infty$를 얻고, 통계량 (1)의 (iii)에 의해 $h_iq_i$가 모두 절대적분가능하므로 같은 계산을 한다.

(ii): $i \ne j$이면 (2)의 (iii)에 의해 $T_i$, $T_j$는 밀도의 뜻으로 독립이고, (i)에 의해 $\mathbb{E}_p(Y_iY_j) = \mathbb{E}_p(Y_i)\,\mathbb{E}_p(Y_j)$이다. 기댓값 (5)의 (i)에 의해 공분산은 $0$이고, 기댓값 (6)을 쓴다.

**5의 증명.** (i): 이 통계량들을 묶은 사상은 항등함수이고, 닫힌 상자 $R$에서 항등함수의 값이 $R$에 드는 점의 집합은 $R$ 자신이다. 그 확률은 밀도 (3)의 (ii)에 의해 $\int_R q_1 \otimes \cdots \otimes q_r$이므로 곱밀도는 항등함수의 밀도이다. (2)의 (i)을 쓴다.

(ii): $h \circ X_i$는 $i$번째 인수가 $h$이고 다른 인수가 $1$인 곱꼴이므로 (1)의 (ii)에 의해 상자마다 적분가능하다. (i)과 통계량 (2)의 (ii)에 의해 기댓값이 같다. 마지막은 $h = \chi_A$로 둔 것이다.

(iii)은 정의 그대로이다.

**6의 증명.** (i): (5)의 (ii)를 $h$와 $h^2$에 쓰면 $h \circ X_i$의 분산이 있고, 기댓값은 $\mu$, 분산은 기댓값 (3)의 (i)에 의해 $\sigma^2$이다. (5)의 (i)과 (4)의 (ii)에 의해 합의 분산은 $n\sigma^2$이고, 기댓값 (1)의 (iii)에 의해 합의 기댓값은 $n\mu$이다. 기댓값 (3)의 (ii)에 의해 $\bar{h}_n$의 분산은 $n\sigma^2/n^2 = \sigma^2/n$이다.

(ii)는 (i)과 기댓값 (8)의 (ii)이다.

(iii): $\overline{X}_n(x) = \tfrac{1}{n}x_1 + \cdots + \tfrac{1}{n}x_n$이므로 밀도 (4)의 (ii)에 의해 모든 실수 $c$에서 $\{\overline{X}_n = c\}$는 $U^n$에서 뺄 수 있는 집합이고, 따라서 $U^n$의 상자마다 영집합이다. 기댓값 (8)의 (iii)에 의해 $\{|\overline{X}_n - \mu| \ge \varepsilon\}$은 사건이고, (ii)를 쓴다. $\sigma^2/(n\varepsilon^2)$은 $n$이 커지면 $0$으로 수렴한다([[archimedean-property|아르키메데스 성질]]).
:::

## 예시와 반례

:::example[지수함수 꼴 밀도의 합과 비]
$(0, \infty)$ 위의 밀도 $p(t) = e^{-t}$에서 뽑은 크기 $2$인 표본을 생각합시다. $U^2 = (0, \infty) \times (0, \infty)$이고 $p^{(2)}(x, y) = e^{-x-y}$입니다. $T(x, y) = \bigl(x + y,\ \tfrac{x}{x + y}\bigr)$은 $U^2$에서 $V = (0, \infty) \times (0, 1)$로의 연속미분가능한 전단사이고, 역함수는 $(s, u)$를 $(su, s(1 - u))$로 보냅니다. 그 야코비 행렬식의 절댓값은 $s$입니다. 통계량의 밀도 항목의 (4)에 의해 $T$의 밀도는
$$
q(s, u) = s e^{-s} \cdot 1
$$
입니다. $s$만의 식과 $u$만의 식의 곱이고 $V$도 두 구간을 이어 붙인 것이므로, (2)의 (iv)에 의해 합 $x + y$와 비 $\tfrac{x}{x + y}$는 밀도의 뜻으로 독립입니다. $\int_0^\infty se^{-s}\,ds = 1$이므로 합의 밀도는 $se^{-s}$이고, 비의 밀도는 $(0, 1)$ 위의 상수 $1$입니다.
:::

:::counterexample[식은 상수이지만 독립이 아닌 두 좌표]
$V = (0, 1) \frown (0, 1)$에서 $x + y < 1$이면 $p(x, y) = 2$, 아니면 $0$이라 합시다. $p$가 양수인 곳에서 식은 상수 $2$이지만 두 좌표는 밀도의 뜻으로 독립이 아닙니다. 첫 좌표가 $[1/2, 3/4]$에 들 확률과 둘째 좌표가 $[1/2, 3/4]$에 들 확률은 모두 양수인데, 두 일이 함께 일어나는 집합에서는 $x + y \ge 1$이므로 확률이 $0$입니다. (2)의 (ii)에 어긋납니다. $p$가 양수인 집합이 두 집합을 이어 붙인 꼴이 아니라는 데서 생긴 일입니다.
:::

:::counterexample[저마다 밀도가 있지만 함께 묶으면 밀도가 없는 두 통계량]
$U = (0, 1)$, $p = 1$이고 $T_1(x) = x$, $T_2(x) = 1 - x$라 합시다. 둘 다 $(0, 1)$ 위의 상수 $1$을 밀도로 가집니다. $(T_1, T_2)$에 밀도 $q$가 있다고 합시다. $M = \{(s, t) : s + t = 1\}$은 $(0, 1) \times (0, 1)$에서 뺄 수 있는 집합이므로 $\int \chi_M\,q = 0$입니다. 그런데 모든 $x$에서 $(T_1(x), T_2(x)) \in M$이므로 통계량의 밀도 항목의 (1)에 의해 이 적분은 $1$이어야 합니다. 그래서 $(T_1, T_2)$의 밀도는 없고, 두 통계량은 밀도의 뜻으로 독립이 아닙니다.
:::

:::example[단위구간의 균등밀도에서 뽑은 표본의 평균]
$U = (0, 1)$, $p = 1$이면 $\mu = 1/2$, $\sigma^2 = 1/12$이므로 (6)에 의해
$$
P_n\Bigl(\bigl|\overline{X}_n - \tfrac{1}{2}\bigr| \ge \tfrac{1}{10}\Bigr) \le \frac{100}{12n}
$$
입니다. $n = 100$이면 오른쪽은 $1/12$입니다. $n \le 8$이면 오른쪽이 $1$보다 커서 아무것도 알려 주지 않습니다.
:::

## 확인 질문

:::check[이산형의 정의처럼 "모든 $s$, $t$에서 $T_1 = s$이고 $T_2 = t$일 확률이 두 확률의 곱"이라는 것으로 독립을 정하면 무엇이 잘못되나요?]
$T_1$과 $T_2$의 밀도가 있으면 $P_p(T_1 = s) = 0$이고 $P_p(T_2 = t) = 0$입니다. $T_1 = s$이면서 $T_2 = t$인 점의 집합은 $\{T_1 = s\}$에 포함되는 사건이므로 확률이 $0$입니다. 조건은 늘 $0 = 0$이 되어 모든 쌍이 독립이라고 말하게 됩니다. $T_1 = T_2$인 경우도 그렇습니다.
:::

:::check[표본의 크기가 $n = 1$이면 (6)의 (i)은 무엇을 말하나요?]
$U^1 = U$이고 $\bar{h}_1 = h$이므로 $\mathbb{E}_1(\bar{h}_1) = \mu$, $\operatorname{Var}_1(\bar{h}_1) = \sigma^2$이라는 말입니다. 평균을 내어 분산이 줄어드는 것은 $\sigma^2 > 0$이고 $n \ge 2$일 때부터입니다.
:::

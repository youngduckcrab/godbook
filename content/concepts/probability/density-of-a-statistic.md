---
title: 연속인 통계량의 밀도
title_en: The Density of a Continuous Statistic
aliases: [통계량의 밀도, 변환된 밀도, 주변밀도, 밀도의 변수 바꾸기, 연속함수의 분포, density of a statistic, density of a transformed variable, marginal density, change of variables for densities, pushforward density]
kind: definition
field: probability
msc: ["60E05", "62E15"]
level: undergrad
summary: "열린집합 U 위의 밀도 p 와 연속인 사상 T: U → V 에 대하여, V 에 포함되는 닫힌 상자마다 T 의 값이 거기 들 확률을 적분으로 주는 V 위의 밀도 q 를 T 의 밀도라 한다. V 위의 함수 h 에 대하여 h(T)p 의 적분이 hq 의 적분과 같다는 것, 그러나 h(T) 자신은 상자마다 적분가능하지 않을 수 있다는 것을 보인다. 미분동형으로 옮긴 밀도, 한 묶음의 변수를 적분해 얻는 주변밀도, 사상을 이어 붙일 때의 밀도, 누적확률로 하는 확인, 밀도가 어디까지 하나로 정해지는지를 함께 적는다."
requires: [probability-density-on-an-open-set, expectation-with-respect-to-a-density, integral-on-an-open-set, decreasing-limits-of-integrals, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, closed-box-in-rn, partition-of-a-box, riemann-integral-on-a-box, continuous-image-of-compact, indicator-function, continuously-differentiable-map, invertible-linear-maps, distance-to-a-set]
sources:
  - ref: guney-theory-of-statistics
    loc: "2.2절, Theorem 2.16 (p.11); 3.1절 Remark 3.2 (p.17); 4.1절 Definitions, Definition 4.2 (p.25); 4.2절 Main Theorems and Proofs, Remark 4.8 (p.26), Theorem 4.10 과 그 증명, Remark 4.11 (p.27), Theorem 4.15 (p.28); 4.3절, Example 4.20 (p.29)"
    checked: original
    note: "출처 Theorem 4.10 은 열린집합 사이의 일대일이고 위로의 연속미분가능한 사상 g 의 역사상의 야코비 행렬식이 0 이 아닐 때 g(X) 의 밀도가 f_X(h(y))|J(y)| 라는 것이고, 모든 보렐집합의 확률을 중적분의 변수 바꾸기로 계산해 증명한다. 이 항목의 (4)는 같은 식을 닫힌 상자의 확률로 증명한다. Theorem 2.16(p.11)은 한 변수에서 순단조인 g 에 대한 같은 식이고, 예시 '단위구간의 수를 제곱하기'가 그 경우이다. Remark 3.2(p.17)는 g(X) 의 기댓값을 X 의 분포로 계산하는 식이고 (2)의 (ii)에 해당한다. Definition 4.2 는 결합밀도를 한 변수로 적분한 것을 주변밀도로 정의한다. (5)는 그 함수가 이 항목의 뜻으로 좌표 묶음의 밀도라는 것을 단면 조건 아래에서 증명한다. Remark 4.11 은 보조 변수를 더해 일대일로 만든 뒤 적분해 없애는 방법이고, (4)에 이어 (5)를 쓰는 것이 그것이다. (1), (2), (6)은 측도를 쓰지 않는 이 사이트의 정의에서 필요한 것이고 앞의 적분 항목들로 증명한다. 예시 '두 수 가운데 큰 것'은 Theorem 4.15 의 1번(p.28)이 주는 최댓값의 분포함수 F(x)ⁿ 의 특별한 경우이다. Example 4.20(p.29)은 균등분포의 순서통계량이 베타분포를 따른다는 것이고, 이 예시의 밀도도 그 가운데 하나이다. Remark 4.8 (p.26)은 다른 삼각형 x < y 위에서 상수인 밀도를 독립이 아닌 예로 든다. 예시 '삼각형 위의 밀도와 주변밀도'는 x + y < 1 인 삼각형에서 주변밀도를 계산한다."
  - ref: kolesar-eco517-lecture-notes
    loc: "1강 2.3절, Lemma 1 과 그 뒤의 예 (p.6); 3절 (p.7); 4.1절 (p.9)"
    checked: original
    note: "2.3절의 Lemma 1 은 일대일이고 미분계수가 0 이 아닌 g 에 대한 한 변수의 밀도의 식이고, 뒤에 일차함수의 예가 있다. (4)와 (6)의 (iii)이 이것에 해당한다. 3절은 E[g(X)] 를 X 의 밀도로 적는 식을, 4.1절은 결합밀도를 적분해 얻는 주변밀도를 적는다."
  - ref: statproofbook
    loc: "Proof: pdf-invfct, pdf-linfct, mean-lotus"
    checked: original
    note: "pdf-invfct 는 역함수의 야코비 행렬식으로 적은 밀도의 식으로 (4)와 같은 꼴이고, pdf-linfct 는 일차변환한 확률변수의 밀도로 (6)의 (iii)과 같은 발상이다. mean-lotus 는 함수의 기댓값을 원래의 분포로 계산하는 식이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$, $k$, $l$은 자연수이다. 밀도, 사건, 확률 $P_p$는 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 것이고, 기댓값 $\mathbb{E}_p$는 [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 것이다. 상자마다 적분가능, 절대적분가능, 뺄 수 있는 집합, 실수의 열린집합을 $\mathbb{R}^1$의 열린집합으로 읽는 약속은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이고, "상자마다 영집합"은 [[decreasing-limits-of-integrals|0 으로 줄어드는 함수열의 적분]]의 것이다. $x \frown y$, $V_1 \frown V_2$, 단면 조건은 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 것이고, 닫힌 상자는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이다. $U \subseteq \mathbb{R}^n$과 $V \subseteq \mathbb{R}^k$는 공집합이 아닌 열린집합이고, $p$는 $U$ 위의 밀도이며, $T : U \to V$는 연속이다. $B \subseteq V$에 대하여 $\{T \in B\} = \{x \in U : T(x) \in B\}$로 쓴다.

**통계량의 밀도.** $V$ 위의 밀도 $q$가 ($p$에 관한) **$T$의 밀도**(density of $T$)라는 것은, $V$에 포함되는 모든 닫힌 상자 $R$에서 $\{T \in R\}$이 $U$의 사건이고
$$
P_p(T \in R) = \int_R q
$$
라는 뜻이다. $R$는 퇴화여도 되고, 그때 오른쪽은 $0$이다. $T$가 실숫값이고 $V$가 $\mathbb{R}$의 열린집합이면 $te_1$로 읽는다. $T$의 밀도는 없을 수도 있고, 있어도 하나가 아니다((3)).

다음이 성립한다. (1)–(3)에서 $q$는 $T$의 밀도이다.

1. (적분 옮기기) $h : V \to \mathbb{R}$가 $V$에서 상자마다 적분가능하다고 하자.
   - (i) $x$에서의 값이 $h(T(x))\,p(x)$인 함수 $(h \circ T)p$는 $U$에서 상자마다 적분가능하다.
   - (ii) $0 \le h$이면 $[0, \infty]$에서
     $$
     \int_U h(T(x))\,p(x)\,dx = \int_V h\,q
     $$
     이다.
   - (iii) $(h \circ T)p$가 $U$에서 절대적분가능한 것은 정확히 $hq$가 $V$에서 절대적분가능할 때이고, 그때도 같은 식이 성립한다.
2. (합성함수 자신의 적분가능성) $h : V \to \mathbb{R}$가 상자마다 적분가능해도 $h \circ T$는 $U$에서 상자마다 적분가능하지 않을 수 있다.
   - (i) 다음 가운데 하나가 성립하면 $h \circ T$는 $U$에서 상자마다 적분가능하다. (가) $h$가 연속이다. (나) $p$가 연속이고 모든 값이 양수이다. (다) $n = k$이고, $T$는 [[continuously-differentiable-map|연속미분가능]]하고 단사이며 모든 점에서 전미분이 [[invertible-linear-maps|가역]]이다. (라) $U = V_1 \frown V_2$이고, $T$는 $x \frown y$를 $x$로 보내는 사상 $U \to V_1$이거나 $y$로 보내는 사상 $U \to V_2$이다.
   - (ii) $h$와 $h \circ T$가 모두 상자마다 적분가능하면, $0 \le h$일 때 $\mathbb{E}_p(h \circ T) = \mathbb{E}_q(h)$이다. 일반의 $h$에서는 $h \circ T$의 기댓값이 있는 것이 정확히 $h$의 $q$에 관한 기댓값이 있을 때이고, 그때 두 값은 같다.
   - (iii) $B$가 $V$의 사건이고 $\{T \in B\}$가 $U$의 사건이면 $P_p(T \in B) = P_q(B)$이다. (나), (다), (라) 가운데 하나가 성립하면 $V$의 모든 사건 $B$에서 $\{T \in B\}$는 $U$의 사건이다.
3. (어디까지 하나인가) $q'$이 $V$ 위의 밀도라 하자. $q'$이 $T$의 밀도인 것은 정확히 $q'$이 $q$와 같은 확률을 줄 때이다. 따라서 $q'$이 $T$의 밀도이면 $q$와 $q'$이 모두 연속인 모든 점 $t$에서 $q(t) = q'(t)$이고, $\{q \ne q'\}$은 $V$의 상자마다 영집합이다.
4. (변수 바꾸기) $n = k$이고, $T : U \to \mathbb{R}^n$이 연속미분가능하고 단사이며 모든 점에서 전미분이 가역이고 $V = T(U)$라 하자. $T^{-1} : V \to U$를 역함수라 하고 $J(t) = |\det [D(T^{-1})(t)]|$로 두면
   $$
   q(t) = p(T^{-1}(t))\,J(t)
   $$
   로 정한 $q$는 $T$의 밀도이다.
5. (주변밀도) $U = V_1 \frown V_2$이고 $V_1 \subseteq \mathbb{R}^k$, $V_2 \subseteq \mathbb{R}^l$은 열린집합이라 하자.
   - (i) $p$가 단면 조건을 만족하면, $x$에서의 값이 $\int_{V_2} p(x \frown y)\,dy$인 함수 $V_1 \to \mathbb{R}$는 $x \frown y$를 $x$로 보내는 통계량의 밀도이다.
   - (ii) $y \frown x$에서의 값이 $p(x \frown y)$인 함수 $V_2 \frown V_1 \to \mathbb{R}$가 단면 조건을 만족하면, $y$에서의 값이 $\int_{V_1} p(x \frown y)\,dx$인 함수 $V_2 \to \mathbb{R}$는 $x \frown y$를 $y$로 보내는 통계량의 밀도이다.

   이 두 함수를 $p$의 **주변밀도**(marginal density)라 한다. $V_1$에서 뺄 수 있는 집합 $N$이 있어 $p$를 $(V_1 - N) \frown V_2$로 제한한 것이 단면 조건을 만족하기만 하면, (i)을 $V_1 - N$에 쓸 수 있다.
6. (이어 붙이기) $W \subseteq \mathbb{R}^l$이 공집합이 아닌 열린집합이고 $S : V \to W$가 연속이며, $q$가 $T$의 밀도라 하자.
   - (i) $W$ 위의 밀도 $r$가 $q$에 관한 $S$의 밀도이고, $W$에 포함되는 모든 닫힌 상자 $R$에서 $\{S \circ T \in R\}$이 $U$의 사건이면, $r$는 $p$에 관한 $S \circ T$의 밀도이다. (2)의 (나), (다), (라) 가운데 하나가 성립하면 사건이라는 가정은 저절로 성립한다.
   - (ii) 거꾸로 $r$가 $p$에 관한 $S \circ T$의 밀도이고, $W$에 포함되는 모든 닫힌 상자 $R$에서 $\{S \in R\}$이 $V$의 사건이면, $r$는 $q$에 관한 $S$의 밀도이다.
   - (iii) $c \ne 0$이 실수이고 $b \in \mathbb{R}^k$이면, $s$에서의 값이 $|c|^{-k}\,q\bigl((s - b)/c\bigr)$인 함수는 $x$를 $cT(x) + b$로 보내는 통계량 $U \to \{ct + b : t \in V\}$의 밀도이다.
7. (한 변수와 누적확률) $J$가 $\mathbb{R}$의 유계이거나 유계가 아닌 열린구간이고 $T : U \to J$가 연속이며 $q$가 $J$ 위의 밀도라 하자.
   - (i) $q$가 $T$의 밀도이면, 모든 $c \in J$에서 $\{T \le c\}$, $\{T < c\}$, $\{T = c\}$는 사건이고, $P_p(T = c) = 0$이며, $P_p(T \le c)$는 $J$의 점 가운데 $c$ 이하인 것 전체의 $q$에 관한 확률이다. $a < b$인 $a, b \in J$에서 $P_p(a \le T \le b) = \int_a^b q$이다.
   - (ii) 거꾸로 모든 $c \in J$에서 $\{T \le c\}$와 $\{T < c\}$가 사건이고, $P_p(T \le c)$가 $J$의 점 가운데 $c$ 이하인 것 전체의 $q$에 관한 확률과 같으면, $q$는 $T$의 밀도이다.
8. (뺄 수 있는 집합) $N$이 $U$에서 뺄 수 있는 집합이라 하자.
   - (i) $T$가 $U - N$에서만 정해진 연속인 사상 $U - N \to V$이면, **$T$의 밀도**는 $U - N$ 위의 밀도 $p|_{U - N}$에 관한 것으로 읽는다. $T$가 $U$ 전체에서 연속이면, $q$가 $T$의 밀도인 것은 정확히 $q$가 $T|_{U - N}$의 밀도일 때이다.
   - (ii) $q$가 $T : U \to V$의 밀도이고, $M$이 $V$에서 뺄 수 있는 집합이며 $\{T \in M\} \subseteq N$이면, $q|_{V - M}$은 $T$를 제한한 $U - N \to V - M$의 밀도이다.
:::

:::english
Throughout, $n$, $k$, $l$ are natural numbers. Densities, events and $P_p$ are those of the entry on densities, and $\mathbb{E}_p$ is the expected value with respect to $p$. $x \frown y$, $V_1 \frown V_2$ and the section condition are those of the entry on iterated integrals on open sets. $U \subseteq \mathbb{R}^n$ and $V \subseteq \mathbb{R}^k$ are nonempty open sets, $p$ is a density on $U$, and $T : U \to V$ is continuous. For $B \subseteq V$ write $\{T \in B\} = \{x \in U : T(x) \in B\}$.

**Density of a statistic.** A density $q$ on $V$ is a **density of $T$** (with respect to $p$) when, for every closed box $R$ contained in $V$, $\{T \in R\}$ is an event of $U$ and
$$
P_p(T \in R) = \int_R q.
$$
Degenerate boxes $R$ are included, and then the right side is $0$. For a real-valued $T$ and an open set $V$ of $\mathbb{R}$, read $te_1$ for $t$. $T$ may have no density, and a density of $T$ is not unique (see (3)).

The following hold. In (1)–(3), $q$ is a density of $T$.

1. (Transfer of integrals) Let $h : V \to \mathbb{R}$ be integrable on every box of $V$.
   - (i) The function $(h \circ T)p$ whose value at $x$ is $h(T(x))\,p(x)$ is integrable on every box of $U$.
   - (ii) If $0 \le h$, then in $[0, \infty]$
     $$
     \int_U h(T(x))\,p(x)\,dx = \int_V h\,q.
     $$
   - (iii) $(h \circ T)p$ is absolutely integrable on $U$ exactly when $hq$ is absolutely integrable on $V$, and then the same formula holds.
2. (Integrability of the composite itself) Even if $h : V \to \mathbb{R}$ is integrable on every box, $h \circ T$ need not be integrable on every box of $U$.
   - (i) $h \circ T$ is integrable on every box of $U$ if one of the following holds. (a) $h$ is continuous. (b) $p$ is continuous and all its values are positive. (c) $n = k$, and $T$ is continuously differentiable and injective with invertible total derivative at every point. (d) $U = V_1 \frown V_2$, and $T$ is the map $U \to V_1$ sending $x \frown y$ to $x$ or the map $U \to V_2$ sending it to $y$.
   - (ii) If $h$ and $h \circ T$ are both integrable on every box, then $\mathbb{E}_p(h \circ T) = \mathbb{E}_q(h)$ when $0 \le h$. For general $h$, $h \circ T$ has an expected value exactly when $h$ has one with respect to $q$, and then the two values agree.
   - (iii) If $B$ is an event of $V$ and $\{T \in B\}$ is an event of $U$, then $P_p(T \in B) = P_q(B)$. If one of (b), (c), (d) holds, $\{T \in B\}$ is an event of $U$ for every event $B$ of $V$.
3. (Extent of uniqueness) Let $q'$ be a density on $V$. Then $q'$ is a density of $T$ exactly when $q'$ gives the same probability as $q$. Hence, if $q'$ is a density of $T$, then $q(t) = q'(t)$ at every point $t$ where $q$ and $q'$ are both continuous, and $\{q \ne q'\}$ is null on every box of $V$.
4. (Change of variables) Let $n = k$, let $T : U \to \mathbb{R}^n$ be continuously differentiable and injective with invertible total derivative at every point, and let $V = T(U)$. With the inverse $T^{-1} : V \to U$ and $J(t) = |\det [D(T^{-1})(t)]|$,
   $$
   q(t) = p(T^{-1}(t))\,J(t)
   $$
   defines a density of $T$.
5. (Marginal densities) Let $U = V_1 \frown V_2$ with open sets $V_1 \subseteq \mathbb{R}^k$ and $V_2 \subseteq \mathbb{R}^l$.
   - (i) If $p$ satisfies the section condition, the function $V_1 \to \mathbb{R}$ whose value at $x$ is $\int_{V_2} p(x \frown y)\,dy$ is a density of the statistic sending $x \frown y$ to $x$.
   - (ii) If the function $V_2 \frown V_1 \to \mathbb{R}$ whose value at $y \frown x$ is $p(x \frown y)$ satisfies the section condition, the function $V_2 \to \mathbb{R}$ whose value at $y$ is $\int_{V_1} p(x \frown y)\,dx$ is a density of the statistic sending $x \frown y$ to $y$.

   These two functions are the **marginal densities** of $p$. If there is a removable set $N$ of $V_1$ such that merely the restriction of $p$ to $(V_1 - N) \frown V_2$ satisfies the section condition, then (i) can be applied to $V_1 - N$.
6. (Composition) Let $W \subseteq \mathbb{R}^l$ be a nonempty open set, $S : V \to W$ continuous, and $q$ a density of $T$.
   - (i) If a density $r$ on $W$ is a density of $S$ with respect to $q$, and $\{S \circ T \in R\}$ is an event of $U$ for every closed box $R \subseteq W$, then $r$ is a density of $S \circ T$ with respect to $p$. The assumption on events holds automatically if one of (b), (c), (d) of (2) holds.
   - (ii) Conversely, if $r$ is a density of $S \circ T$ with respect to $p$ and $\{S \in R\}$ is an event of $V$ for every closed box $R \subseteq W$, then $r$ is a density of $S$ with respect to $q$.
   - (iii) If $c \ne 0$ is real and $b \in \mathbb{R}^k$, the function whose value at $s$ is $|c|^{-k}\,q\bigl((s - b)/c\bigr)$ is a density of the statistic $U \to \{ct + b : t \in V\}$ sending $x$ to $cT(x) + b$.
7. (One variable and cumulative probability) Let $J$ be a bounded or unbounded open interval of $\mathbb{R}$, $T : U \to J$ continuous and $q$ a density on $J$.
   - (i) If $q$ is a density of $T$, then for every $c \in J$ the sets $\{T \le c\}$, $\{T < c\}$, $\{T = c\}$ are events, $P_p(T = c) = 0$, and $P_p(T \le c)$ is the probability with respect to $q$ of the set of all points of $J$ that are at most $c$. For $a, b \in J$ with $a < b$, $P_p(a \le T \le b) = \int_a^b q$.
   - (ii) Conversely, if for every $c \in J$ the sets $\{T \le c\}$ and $\{T < c\}$ are events and $P_p(T \le c)$ equals the probability with respect to $q$ of the set of all points of $J$ that are at most $c$, then $q$ is a density of $T$.
8. (Removable sets) Let $N$ be a removable set of $U$.
   - (i) If $T$ is a continuous map $U - N \to V$ defined only on $U - N$, a **density of $T$** is understood with respect to the density $p|_{U - N}$ on $U - N$. If $T$ is continuous on all of $U$, then $q$ is a density of $T$ exactly when $q$ is a density of $T|_{U - N}$.
   - (ii) If $q$ is a density of $T : U \to V$, $M$ is a removable set of $V$ and $\{T \in M\} \subseteq N$, then $q|_{V - M}$ is a density of the restriction $U - N \to V - M$ of $T$.
:::

## 직관

$U$ 위에 총량 $1$의 모래가 $p$의 높이로 쌓여 있다고 합시다. $T$는 모래알마다 $V$의 자리를 하나씩 정해 줍니다. 모래를 모두 새 자리로 옮기면 $V$ 위에 모래가 쌓이고, 그 높이가 $q$입니다. $V$의 상자 $R$ 위에 쌓인 양은 원래 $\{T \in R\}$ 위에 있던 양입니다. 모든 모래알을 한 점으로 보내는 $T$에서는 그 점에 양 $1$이 몰리므로 높이를 정할 수 없습니다. 그래서 $T$의 밀도가 없을 수도 있습니다.

(1)은 새 자리에서 재나 옛 자리에서 재나 같다는 것입니다. $h(t)$가 자리 $t$에 있는 모래 한 단위의 값이면, 옮기기 전에 모래알마다 $h(T(x))$로 셈한 총액과 옮긴 뒤에 자리마다 $h(t)$로 셈한 총액이 같습니다.

(2)의 주의는 모래가 없는 곳 때문에 생깁니다. $p = 0$인 곳에서는 $T$가 아무리 넓은 자리를 좁게 접어도 $q$에 흔적이 남지 않습니다. $V$ 쪽에서는 부피가 없는 집합 $B$가 $U$ 쪽에서는 사건이 아닌 집합으로 펼쳐질 수 있습니다. $p$를 곱한 $(h \circ T)p$에서는 그 부분이 $0$이 되어 문제가 없지만, $h \circ T$ 자신이나 $\{T \in B\}$에서는 문제가 됩니다. $p$가 연속이고 모든 곳에서 양수이면 이런 일은 없습니다.

통계량의 밀도를 구하는 길은 대개 셋입니다. $T$가 좌표를 바꾸는 사상이면 (4)를 씁니다. $T$의 값이 $U$의 차원보다 적은 수의 좌표이면, 다른 좌표를 더해 좌표를 바꾸는 사상으로 만든 뒤 (5)로 더한 좌표를 적분해 없앱니다. $T$가 실숫값이고 $\{T \le c\}$의 확률을 바로 구할 수 있으면 (7)의 (ii)를 씁니다.

## 성질의 증명

:::proof
"열린 적분 ($n$)", "밀도 ($n$)", "반복 ($n$)", "바꾸기 ($n$)"은 차례로 [[integral-on-an-open-set]], [[probability-density-on-an-open-set]], [[iterated-integrals-on-open-sets]], [[change-of-variables-on-open-sets]]의 번호이다. $K \in \mathcal{K}(V)$이면 $\chi_K$는 $V$에서 상자마다 적분가능하고 $\int_V \chi_K\,q = \int_K q$이다(열린 적분 (5)의 (ii)). $\chi_B \circ T$는 $\{T \in B\}$의 지시함수이다([[indicator-function|지시함수]]의 (7)).

**1의 증명.** 자연수 $m$에서 $E_m = E_m(V)$, $A = \{T \in E_m\}$으로 둔다. 다음을 먼저 보인다.

(∗) $\varphi = \chi_A\,(h \circ T)\,p$는 $U$에서 상자마다 적분가능하고 절대적분가능하며 $\int_U \varphi = \int_{E_m} hq$이다.

$E_m = \emptyset$이면 양쪽이 $0$이다. 그렇지 않으면 $E_m$은 비퇴화 닫힌 상자 유한 개의 합집합이고, 그 가운데 서로 다른 둘의 교집합은 공집합이거나 퇴화 닫힌 상자이다([[partition-of-a-box|상자의 분할]]의 (5)). $\varepsilon > 0$이라 하자. $h$는 이 상자마다 리만 적분가능하므로, [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (9)에 의해 상자마다 분할을 잡아 $h$의 상합에서 하합을 뺀 것을 모두 더한 값이 $\varepsilon$보다 작게 할 수 있다. 이 분할들의 작은 상자 전체에 번호를 붙여 $R_1, \dots, R_s$라 하고, $R_i$에서 $h$의 하한과 상한을 $m_i$, $M_i$라 하자. 서로 다른 두 $R_i$, $R_j$의 교집합은 공집합이거나 퇴화 닫힌 상자이다(다른 상자에서 온 둘의 교집합은 퇴화 닫힌 상자에 포함되고, 두 닫힌 상자의 교집합은 공집합이거나 닫힌 상자이다). $E_m$은 $R_1, \dots, R_s$의 합집합이다.

$A_i = \{T \in R_i\}$는 사건이고, $i \ne j$이면 $A_i \cap A_j = \{T \in R_i \cap R_j\}$는 공집합이거나 확률이 $0$이다. $A'_i = A_i - (A_1 \cup \dots \cup A_{i-1})$로 두면 $A'_1, \dots, A'_s$는 쌍마다 서로소인 사건이고 합집합은 $A$이며, 밀도 (5)에 의해 $P_p(A'_i) = P_p(A_i) = \int_{R_i} q$이다.
$$
\begin{aligned}
u &= \sum_{i=1}^{s} m_i\,\chi_{A'_i}\,p, \\
w &= \sum_{i=1}^{s} M_i\,\chi_{A'_i}\,p
\end{aligned}
$$
로 두자. $x \in A'_i$이면 $T(x) \in R_i$이므로 $m_i \le h(T(x)) \le M_i$이고, $x \notin A$이면 세 함수의 값은 모두 $0$이다. $0 \le p$이므로 $u \le \varphi \le w$이다. $u$와 $w$는 절대적분가능하다. $q$는 콤팩트 집합 $E_m$에서 유계이므로(열린 적분 (2)의 (i)) $E_m$에서 $q \le \beta$인 양수 $\beta$를 잡으면
$$
\begin{aligned}
&\int_U (w - u) \\
&\quad = \sum_{i=1}^{s} (M_i - m_i) \int_{R_i} q \\
&\quad \le \beta \sum_{i=1}^{s} (M_i - m_i) \operatorname{vol}(R_i) \\
&\quad < \beta\varepsilon
\end{aligned}
$$
이다.

$Q \subseteq U$가 비퇴화 닫힌 상자이면 $\varphi$는 $u$와 $w$ 사이에 있으므로 $Q$에서 유계이고, 상자 위의 리만 적분의 (7)에 의해 $\varphi$의 $Q$ 위의 하적분은 $\int_Q u$ 이상, 상적분은 $\int_Q w$ 이하이다. 두 값의 차는 $\int_Q (w - u) \le \int_U (w - u) < \beta\varepsilon$이다. $\beta$는 $\varepsilon$과 관계없으므로 하적분과 상적분이 같고, $\varphi$는 $Q$에서 리만 적분가능하다. $h$는 $E_m$에서 유계이므로 $|\varphi| \le \gamma p$인 실수 $\gamma$가 있고 $\varphi$는 절대적분가능하다. $\int_U \varphi$는 $\int_U u = \sum_{i=1}^{s} m_i \int_{R_i} q$ 이상 $\int_U w = \sum_{i=1}^{s} M_i \int_{R_i} q$ 이하이고, $\int_{E_m} hq = \sum_{i=1}^{s} \int_{R_i} hq$도 이 두 수 사이에 있다. 따라서 두 적분의 차는 $\beta\varepsilon$보다 작다. $\varepsilon$은 아무 양수이므로 (∗)이 성립한다.

(i): $Q \subseteq U$가 비퇴화 닫힌 상자이면 $T(Q)$는 $V$에 포함되는 콤팩트 집합이므로([[continuous-image-of-compact|콤팩트 집합의 연속 상]]의 (1)) 열린 적분 (1)의 (ii)에 의해 $T(Q) \subseteq E_m$인 $m$이 있다. $Q$에서 $(h \circ T)p$는 (∗)의 $\varphi$와 같으므로 리만 적분가능하다.

(ii): (∗)의 $\varphi$를 $\varphi_m$으로 쓰면 $0 \le \varphi_m \le \varphi_{m+1}$이고, 모든 $x \in U$에서 $T(x) \in E_m$인 $m$이 있으므로 $\varphi_m(x)$는 $h(T(x))p(x)$로 수렴한다. [[decreasing-limits-of-integrals|0 으로 줄어드는 함수열의 적분]]의 (3)의 (i)에 의해 $\int_U \varphi_m$의 극한은 $\int_U (h \circ T)p$이고, 열린 적분 (3)의 (i)에 의해 $\int_{E_m} hq$의 극한은 $\int_V hq$이다.

(iii): $|(h \circ T)p| = (|h| \circ T)p$이므로 (ii)를 $|h|$에 쓰면 앞의 말을 얻는다. $h = h^+ - h^-$이므로 (ii)를 $h^+$와 $h^-$에 쓰고 뺀다.

**2의 증명.** 처음의 문장은 아래 예시와 반례의 마지막 반례가 보인다. (i): (가)이면 $h \circ T$는 연속이다. (나)이면 $1/p$도 연속이고 $h \circ T = \bigl((h \circ T)p\bigr) \cdot (1/p)$이므로 (1)의 (i)과 열린 적분 (2)의 (ii), (iv)를 쓴다. (다)이면 바꾸기의 첫머리에 의해 $T(U)$는 $V$에 포함되는 열린집합이고, $h$는 $T(U)$에서 상자마다 적분가능하므로 바꾸기 (1)에 의해 $h \circ T$도 $U$에서 그렇다. (라)이면 $h \circ T$의 $x \frown y$에서의 값은 $h(x) \cdot 1$이거나 $1 \cdot h(y)$이므로 반복 (4)를 쓴다.

(ii)는 (1)의 (ii)와 (iii)을 기댓값의 정의로 적은 것이다. (iii)은 (ii)와 (i)을 $h = \chi_B$에 쓴 것이다.

**3의 증명.** $q'$이 $T$의 밀도이면 $V$에 포함되는 모든 비퇴화 닫힌 상자 $R$에서 $\int_R q = P_p(T \in R) = \int_R q'$이므로 밀도 (7)의 (i)에 의해 두 밀도는 같은 확률을 준다. 거꾸로 같은 확률을 주면 모든 닫힌 상자 $R \subseteq V$에서 $\int_R q' = \int_R q = P_p(T \in R)$이다. 나머지는 밀도 (7)의 (i)이다.

**4의 증명.** 바꾸기의 첫머리에 의해 $V$는 열린집합이고 $T^{-1}$은 바꾸기의 가정을 만족한다. 바꾸기 (4)에 의해 $q$는 $V$에서 상자마다 적분가능하고 $\int_V q = \int_U p = 1$이다. $0 \le q$이므로 $q$는 밀도이다. $R \subseteq V$가 닫힌 상자이면 $R \in \mathcal{K}(V)$이고, 바꾸기 (2)를 $T^{-1}$에 쓰면 $\{T \in R\} = T^{-1}(R) \in \mathcal{K}(U)$이므로 이것은 사건이며(밀도 (3)의 (ii)) $P_p(T \in R) = \int_{T^{-1}(R)} p = \int_R p(T^{-1}(t))\,J(t)\,dt$이다.

**5의 증명.** (i): $x \frown y$를 $x$로 보내는 사상을 $T$, 진술의 함수를 $q$라 하자. $T$는 연속이다. 반복 (2)의 (i)과 (ii)에 의해 $q$는 $V_1$에서 상자마다 적분가능하고 $\int_{V_1} q = \int_U p = 1$이며 $0 \le q$이다. $V_1$과 $V_2$는 $U$가 공집합이 아니므로 공집합이 아니다. $R \subseteq V_1$이 닫힌 상자이면 (2)의 (i)의 (라)에서와 같이 $\chi_R \circ T$는 상자마다 적분가능하므로 $\{T \in R\}$은 사건이다. $f = (\chi_R \circ T)p$는 $0 \le f \le p$이고 $x$에서의 단면이 $\chi_R(x)p_x$이므로, 반복 (2)의 (iii)에 의해 단면 조건을 만족한다. 반복 (2)의 (ii)에 의해
$$
P_p(T \in R) = \int_{V_1} \chi_R\,q = \int_R q
$$
이다.

(ii): $\sigma$를 $x \frown y$를 $y \frown x$로 보내는 사상, $p'$을 진술의 함수 $V_2 \frown V_1 \to \mathbb{R}$라 하자. 바꾸기 (6)의 (i)에 의해 $p'$은 밀도이고, $A \subseteq V_1 \frown V_2$가 사건인 것은 정확히 $\sigma(A)$가 사건일 때이며, 그때 두 확률은 같다($\chi_A$와 $\chi_A\,p$에 쓴다). $p'$에 (i)을 쓴다.

마지막 문장: 반복 (1)의 (iii)에 의해 $N \frown V_2$는 $U$에서 뺄 수 있는 집합이고, 밀도 (8)의 (i)에 의해 $p$를 $(V_1 - N) \frown V_2$로 제한한 것은 밀도이다.

**6의 증명.** (i): $R \subseteq W$가 닫힌 상자이면 $\{S \in R\}$은 $V$의 사건이고 $\{S \circ T \in R\}$은 $U$의 사건이다. (2)의 (iii)을 $B = \{S \in R\}$에 쓰면 $P_p(S \circ T \in R) = P_q(S \in R) = \int_R r$이다. 둘째 문장은 (2)의 (iii)이다. (ii)도 같은 등식에서 나온다.

(iii): $S(t) = ct + b$는 바꾸기 (5)에 의해 (4)의 가정을 만족하고, 그 역함수의 $J$는 $|c|^{-k}$이다. 그래서 진술의 함수는 $q$에 관한 $S$의 밀도이다. $R$가 닫힌 상자이면 $\{t : ct + b \in R\}$도 닫힌 상자이므로 $\{cT + b \in R\}$은 $T$의 밀도의 정의에 의해 사건이다. (i)을 쓴다.

**7의 증명.** (i): $Q \subseteq U$가 비퇴화 닫힌 상자이면 $T(Q)$는 $J$에 포함되는 콤팩트 집합이다. 열린 적분 (1)의 (ii)에 의해 $T(Q)$는 $J$에 포함되는 유한 개의 닫힌구간의 합집합에 포함되므로, $a \le c \le b$이고 $T(Q) \subseteq [a, b]$인 $a, b \in J$가 있다. 그러면 $\{T \le c\} \cap Q = \{T \in [a, c]\} \cap Q$이고, 이것은 밀도 (2)에 의해 조르당 가측이다. 다시 밀도 (2)에 의해 $\{T \le c\}$는 사건이다. $\{T = c\}$는 퇴화 닫힌 상자에 대한 것이므로 확률이 $0$인 사건이고, $\{T < c\}$는 두 사건의 차이다. $B = \{t \in J : t \le c\}$는 $J$의 사건이므로 (2)의 (iii)을 쓴다. 마지막 식은 밀도의 정의이다.

(ii): $c \in J$에서 $F(c) = P_p(T \le c)$로 두면, 이것은 밀도 (9)에서 $q$로 정한 함수이고 연속이다. $a < c$인 모든 $a \in J$에서 $\{T = c\}$는 $\{T \le c\} - \{T \le a\}$에 포함되는 사건이므로 $P_p(T = c) \le F(c) - F(a)$이고, $F$가 연속이므로 $P_p(T = c) = 0$이다. $a \le b$인 $a, b \in J$에서 $\{a \le T \le b\} = \{T \le b\} - \{T < a\}$는 사건이고, 그 확률은 $F(b) - F(a) + P_p(T = a) = F(b) - F(a)$이다. 밀도 (9)의 (i)에 의해 이것은 $a < b$이면 $\int_a^b q$이고, $a = b$이면 $0$이다.

**8의 증명.** (i)의 둘째 문장: 밀도 (8)의 (i)에 의해 $\{T \in R\}$이 $U$의 사건인 것과 $\{T \in R\} - N$이 $U - N$의 사건인 것은 같고, 두 확률도 같다.

(ii): $U - N$의 점에서 $T$의 값은 $V - M$에 든다. $q|_{V - M}$은 밀도 (8)의 (i)에 의해 밀도이다. $V - M$에 포함되는 닫힌 상자는 $V$에 포함되는 닫힌 상자이므로, (i)과 같이 밀도 (8)의 (i)을 쓴다.
:::

## 예시와 반례

:::example[단위구간의 수를 제곱하기]
$U = V = (0, 1)$, $p = 1$이고 $T(x) = x^2$이라 합시다. $T'(x) = 2x > 0$이고 $T^{-1}(t) = \sqrt{t}$이므로 (4)에 의해 $q(t) = \dfrac{1}{2\sqrt{t}}$입니다. $p$는 유계이지만 $q$는 $0$ 가까이에서 유계가 아닙니다. 작은 수를 제곱하면 $0$ 쪽으로 더 몰리기 때문입니다. $\mathbb{E}_q(t) = \int_0^1 \frac{\sqrt{t}}{2}\,dt = \frac13$이고 $\mathbb{E}_p(T) = \int_0^1 x^2\,dx = \frac13$이어서 (2)의 (ii)와 맞습니다.
:::

:::example[두 수 가운데 큰 것]
$U = (0, 1) \times (0, 1)$, $p = 1$이고 $T(x, y) = \max\{x, y\}$라 합시다. $T$는 $U$에서 $(0, 1)$로 가는 연속함수이지만 좌표를 바꾸는 사상의 성분으로 쓰기는 번거롭습니다. $0 < c < 1$이면 $\{T \le c\}$는 두 좌표가 모두 $c$ 이하인 점 전체이고, 한 변의 길이가 $c$인 정사각형에서 두 변을 뺀 것이므로 조르당 가측입니다. 그래서 사건이고 확률은 $c^2$입니다. $\{T < c\}$도 사건입니다. $q(t) = 2t$는 $(0, 1)$ 위의 밀도이고 $c$ 이하인 점의 확률이 $c^2$이므로, (7)의 (ii)에 의해 $q$는 $T$의 밀도입니다.
:::

:::example[삼각형 위의 밀도와 주변밀도]
$U = (0, 1) \times (0, 1)$에서 $x + y < 1$이면 $p(x, y) = 2$, 아니면 $0$이라 합시다. 불연속점은 직선 $x + y = 1$ 위에만 있고 $p$는 유계이므로 상자마다 적분가능하고, 적분은 $2 \cdot \frac12 = 1$입니다. 모든 $x$에서 단면은 $y$에 대해 상자마다 적분가능하고 $2$ 이하이므로, 반복적분 항목의 (3)에 의해 단면 조건이 성립합니다. (5)에 의해 첫 좌표의 주변밀도는 $\int_0^{1 - x} 2\,dy = 2(1 - x)$이고, 둘째 좌표의 주변밀도는 $\int_0^{1 - y} 2\,dx = 2(1 - y)$입니다. 두 주변밀도의 곱 $4(1 - x)(1 - y)$도 주변밀도가 같은 밀도이지만 $p$와 다릅니다. 주변밀도만으로는 원래의 밀도를 되찾을 수 없습니다.
:::

:::counterexample[밀도가 없는 통계량]
$T : U \to \mathbb{R}$가 값이 $c$인 상수함수이면 $T$의 밀도는 없습니다. 밀도 $q$가 있다면 한 점으로 된 퇴화 상자 $\{c\}$에서 $P_p(T = c) = 0$이어야 하는데, $\{T = c\} = U$의 확률은 $1$입니다. 상수가 아니어도 그럴 수 있습니다. $U = (0, 1)$, $p = 1$에서 $T(x) = \max\{x, 1/2\}$는 확률 $1/2$로 값이 $1/2$이므로 밀도가 없습니다.
:::

:::counterexample[밀도는 있지만 합성함수가 적분가능하지 않은 경우]
$F \subseteq (0, 1)$을 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (10)의 (ii)의 집합이라 하고 $d(x) = \operatorname{dist}(x, F)$로 둡시다. $d$는 연속이고 $0 \le d < 1$이며, $d(x) = 0$인 것은 정확히 $x \in F$일 때입니다. 유리수에서 $d > 0$이므로 $L = \int_0^1 d > 0$이고 $p = d/L$은 $(0, 1)$ 위의 연속인 밀도입니다. $T(x) = \int_0^x p$로 두면 $T' = p$이고, 어느 두 점 사이에도 $p > 0$인 구간이 있으므로 $T$는 $(0, 1)$에서 $(0, 1)$로의 순증가하는 전단사입니다. $0 < a \le b < 1$이면 $\{a \le T \le b\}$는 닫힌구간이고 확률은 $b - a$이므로, 상수함수 $q = 1$이 $T$의 밀도입니다.

이제 $B = T(F)$로 둡니다. $[c, e] \subseteq (0, 1)$을 길이가 $w$인 같은 구간 $N$개로 나누면, $F$와 만나는 구간에서는 $d \le w$이므로([[distance-to-a-set]]의 (3)) $T$에 의한 상의 길이는 $w^2/L$ 이하입니다. 그래서 $T(F \cap [c, e])$는 길이의 합이 $(e - c)w/L$ 이하인 구간들로 덮이고, $N$을 크게 하면 이 값은 얼마든지 작아집니다. 곧 $B$와 닫힌구간의 교집합은 부피가 $0$이고, $B$는 사건이며 $P_q(B) = 0$입니다. 그런데 $\{T \in B\} = F$는 사건이 아닙니다. $h = \chi_B$는 상자마다 적분가능하지만 $h \circ T = \chi_F$는 그렇지 않습니다. $(h \circ T)p$는 $F$에서 $p = 0$이므로 모든 점에서 $0$이고, (1)과 어긋나지 않습니다.
:::

## 확인 질문

:::check[$T$의 밀도 $q$를 알 때 $\mathbb{E}_p(T)$를 구하려면 $p$를 다시 보아야 하나요?]
$T$가 실숫값이면 필요 없습니다. $h(t) = t$는 연속이므로 (2)의 (i)의 (가)에 의해 $\mathbb{E}_p(T) = \int_V t\,q(t)\,dt$입니다(기댓값이 있는 것도 같이 정해집니다). $T$의 분산도 $q$만으로 정해집니다.
:::

:::check[$p$가 연속이면 (4)의 $q$도 연속인가요?]
네. $T^{-1}$과 그 야코비 행렬식의 절댓값이 연속이므로 $q$는 연속함수의 곱과 합성입니다. (5)의 주변밀도는 $p$가 연속이어도 언제나 연속이라고 말할 수는 없고, 반복적분 항목의 (3)처럼 단면을 한 함수로 누를 수 있으면 연속입니다.
:::

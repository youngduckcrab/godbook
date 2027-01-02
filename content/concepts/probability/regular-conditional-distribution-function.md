---
title: 조건부 분포함수
title_en: "Regular Conditional Distribution Functions"
aliases: ["정칙 조건부 분포", "조건부 분포", "분포함수의 가측인 족", "regular conditional distribution", "conditional distribution function", "conditional law"]
kind: theorem
field: probability
msc: ["60A10", "60E05", "28A50"]
level: grad
summary: "유리수마다 정한 조건부 확률의 판을 모아 점마다 분포함수를 만든다. 유계 연속함수의 조건부 기댓값을 그 분포함수에 대한 평균으로 쓰고, 독립인 고른 확률변수를 넣어 조건부 분포함수가 같은 확률변수를 만든다. 조건 (L) 아래에서는 모든 보렐 집합에서 조건부 확률을 주는 측도의 족을 얻는다."
requires: [conditional-expectation-given-a-random-variable, conditional-expectation-given-a-sigma-algebra, properties-of-conditional-expectation, conditional-convergence-theorems, independent-sequences-with-given-laws, independence-and-product-measures, product-measure, measure-extension-theorem, coin-tosses-and-uniform-measure, law-of-a-random-variable, independence-of-sigma-algebras, probability-space, distribution-function-and-stieltjes-mean, pi-lambda-theorem, measurable-function, operations-on-measurable-functions, simple-function-approximation, monotone-convergence-theorem-for-integrals, integrable-function-for-a-measure, linearity-of-the-measure-integral, extended-measurable-function, measure-examples, rationals-are-countable, rationals-are-dense, archimedean-property]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "제3장 6절 Definition 6.1, 6.4 (p.92), Remark 6.5 (p.92–93), Theorem 6.6 (p.93). 제3장 4절 Proposition 4.4 (p.90)"
    checked: original
    note: "출처는 두 가측공간 사이의 추이핵을 정하고, X 가 주어졌을 때 Y 의 조건부 분포를 모든 0 이상이거나 유계인 가측함수 h 에서 E[h(Y) | X] 를 적분으로 주는 핵으로 정한다. 완비이고 가분인 거리공간에서 그것이 있고 거의 확실히 하나라는 정리의 증명 자리에는 'No proof here.' 라고 적혀 있다. 이 항목은 실숫값 확률변수만 다루고 핵 대신 분포함수의 족으로 정리를 적어, 측도가 필요 없는 부분 (1)–(5)와 조건 (L)을 쓰는 부분 (6)을 나눈다. Proposition 4.4 는 결합밀도가 있을 때의 조건부 분포를 식으로 준다."
  - ref: mathlib4-measure-theoretic-probability
    loc: "Probability/Kernel/Disintegration/MeasurableStieltjes.lean:75, :166, :245, :277, :396, :443, Probability/Kernel/Disintegration/CDFToKernel.lean:69, :432, :451"
    checked: original
    note: "출처는 유리수마다 값이 주어진 함수에서 단조성, 양 끝의 극한, 유리수점에서의 오른쪽 연속을 만족하지 않는 점을 정해진 계단함수로 바꾸고, 그 밖에서는 더 큰 유리수에서의 값의 하한을 쓴다. (1)은 같은 길이다. 이 항목의 표의 조건에는 유리수점에서의 오른쪽 연속이 들어 있지 않다. 하한으로 만든 함수는 그 조건이 없어도 오른쪽 연속이기 때문이다. 그래서 유리수에서의 값은 거의 확실히만 표의 값과 같다."
  - ref: potaptchik-roy-schrittesser-de-finetti
    loc: "부록 B Definition B.1, B.2 (p.12)"
    checked: original
    note: "출처의 정칙 조건부 분포는 한 부분 σ-대수에 대하여 가측이고 점마다 확률이며 모든 B 에서 조건부 확률의 판이 되는 마르코프 핵이다. (6)의 (ii)가 실숫값 확률변수에서 그런 족을 준다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathcal{G}$-판, $P(E \mid \mathcal{G})$, $\mathbb{E}_C(Z)$는 [[conditional-expectation-given-a-sigma-algebra|σ-대수에 대한 조건부 기댓값]]의 것이고, 분포함수, $F_X$, 분포 $P_{\vec{X}}$, $\mathscr{B}(\mathbb{R}^d)$는 [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 것이다. 부분 σ-대수와 $\sigma(\vec{X}) = \sigma(X_1, \dots, X_d)$는 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이다. 왼쪽 역함수 $q_F$는 [[independent-sequences-with-given-laws|주어진 분포를 갖는 독립인 확률변수열]], $[0, 1)$에서 고른 확률변수는 [[coin-tosses-and-uniform-measure|무한 번의 동전 던지기와 고른 확률변수]], 조건 (L)과 $\lambda$, $\mathscr{B}([0, 1))$은 [[measure-extension-theorem|집합대수의 확률을 σ-대수로 확장하기]]의 것이다. 곱 σ-대수 $\otimes$는 [[product-measure|곱 σ-대수와 곱측도]], 평균 $I_F(f)$는 [[distribution-function-and-stieltjes-mean|분포함수와 그에 대한 평균]]의 것이다. 아래에서 $(\Omega, \mathcal{F}, P)$는 확률공간, $\mathcal{G}$는 $\mathcal{F}$의 부분 σ-대수, $X$는 확률변수이고, $(S, \mathcal{S})$는 가측공간이다.

**분포함수의 표.** 함수 $t : \mathbb{Q} \to \mathbb{R}$가 $p < r$인 모든 유리수에서 $t(p) \le t(r)$이고, 수열 $(t(-n))$이 $0$으로, $(t(n))$이 $1$로 수렴할 때 $t$를 **분포함수의 표**라 한다. 함수 $t : \mathbb{Q} \to \mathbb{R}$마다 $H_t : \mathbb{R} \to \mathbb{R}$를 다음과 같이 정한다. $t$가 분포함수의 표이면
$$
H_t(x) = \inf\{t(p) : p \in \mathbb{Q},\ x < p\}
$$
이고, 아니면 $x < 0$에서 $H_t(x) = 0$, $x \ge 0$에서 $H_t(x) = 1$이다.

**분포함수의 가측인 족.** 함수 $F : S \times \mathbb{R} \to \mathbb{R}$가 다음 둘을 만족할 때 $F$를 $(S, \mathcal{S})$ 위의 **분포함수의 가측인 족**이라 한다. 모든 $s \in S$에서 $x$에서의 값이 $F(s, x)$인 함수 $F(s, \cdot)$은 분포함수이다. 모든 실수 $x$에서 $s$에서의 값이 $F(s, x)$인 함수 $F(\cdot, x)$는 $\mathcal{S}$-가측이다. 이때 $Q_F(s, u) = q_{F(s, \cdot)}(u)$로 $Q_F : S \times \mathbb{R} \to \mathbb{R}$를 정한다.

**조건부 분포함수.** 함수 $F : \Omega \times \mathbb{R} \to \mathbb{R}$가 다음 둘을 만족할 때 $F$를 $\mathcal{G}$가 주어졌을 때 $X$의 **조건부 분포함수**(regular conditional distribution function)라 한다. 모든 $\omega \in \Omega$에서 $F(\omega, \cdot)$은 분포함수이다. 모든 실수 $x$에서 $F(\cdot, x)$는 $\chi_{\{X \le x\}}$의 $\mathcal{G}$-판이다. 이때 $F$는 $(\Omega, \mathcal{G})$ 위의 분포함수의 가측인 족이다.

다음이 성립한다.

1. (표에서 분포함수로)
   - (i) 모든 함수 $t : \mathbb{Q} \to \mathbb{R}$에서 $H_t$는 분포함수이다.
   - (ii) $G : S \times \mathbb{Q} \to \mathbb{R}$이고 모든 유리수 $p$에서 $G(\cdot, p)$가 $\mathcal{S}$-가측이면, $F(s, x) = H_{G(s, \cdot)}(x)$로 정한 $F$는 $(S, \mathcal{S})$ 위의 분포함수의 가측인 족이다.
   - (iii) $G : \Omega \times \mathbb{Q} \to \mathbb{R}$이고 모든 유리수 $p$에서 $G(\cdot, p)$가 $\chi_{\{X \le p\}}$의 $\mathcal{G}$-판이면, 거의 확실히 $G(\omega, \cdot)$은 분포함수의 표이고, $F(\omega, x) = H_{G(\omega, \cdot)}(x)$는 $\mathcal{G}$가 주어졌을 때 $X$의 조건부 분포함수이다.
2. (표가 식으로 정해지는 경우)
   - (i) $\mathcal{F}$의 원소의 열 $C = (C_k)$가 $\mathcal{G}$를 생성하면 $\mathcal{G}$가 주어졌을 때 $X$의 조건부 분포함수가 있고, 그 하나가 $P$, $C$, $X$로 정해진다.
   - (ii) $X_1, \dots, X_d$, $Z$가 확률변수이고 $\vec{X} = (X_1, \dots, X_d)$라 하자. $P$, $\vec{X}$, $Z$로 정해지는 $(\mathbb{R}^d, \mathscr{B}(\mathbb{R}^d))$ 위의 분포함수의 가측인 족 $F$가 있어, 모든 $B \in \mathscr{B}(\mathbb{R}^d)$와 실수 $x$에서
     $$
     \begin{aligned}
     &P(\vec{X} \in B,\ Z \le x) \\
     &\quad = \int_B F(a, x)\,dP_{\vec{X}}(a)
     \end{aligned}
     $$
     이다. $(\omega, x)$에서의 값이 $F(\vec{X}(\omega), x)$인 함수는 $\sigma(\vec{X})$가 주어졌을 때 $Z$의 조건부 분포함수이다.
3. (하나뿐이라는 것과 양 끝)
   - (i) $F$, $F'$이 $\mathcal{G}$가 주어졌을 때 $X$의 조건부 분포함수이면, 거의 확실히 모든 실수 $x$에서 $F(\omega, x) = F'(\omega, x)$이다.
   - (ii) $X$가 $\mathcal{G}$-가측이면 $X(\omega) \le x$일 때 $1$, 아닐 때 $0$인 함수가 조건부 분포함수이다. $\sigma(X)$와 $\mathcal{G}$가 독립이면 $F(\omega, x) = F_X(x)$인 함수가 조건부 분포함수이다.
4. (유계 연속함수의 조건부 기댓값) $F$가 $\mathcal{G}$가 주어졌을 때 $X$의 조건부 분포함수이고 $f : \mathbb{R} \to \mathbb{R}$가 유계 연속함수이면, $\omega$에서의 값이 $I_{F(\omega, \cdot)}(f)$인 함수는 $f(X)$의 $\mathcal{G}$-판이다.
5. (고른 확률변수를 넣어 만들기) $F$가 $(S, \mathcal{S})$ 위의 분포함수의 가측인 족이라 하자. $Q_F$는 $\mathcal{S} \otimes \mathscr{B}(\mathbb{R})$-가측이다. $T : \Omega \to S$가 $\mathcal{G}$와 $\mathcal{S}$에 대하여 가측이고, $U$가 $\sigma(U)$와 $\mathcal{G}$가 독립인 $[0, 1)$에서 고른 확률변수이면, $Q_F(T, U)$는 확률변수이고 $(\omega, x)$에서의 값이 $F(T(\omega), x)$인 함수는 $\mathcal{G}$가 주어졌을 때 $Q_F(T, U)$의 조건부 분포함수이다.
6. (측도로서의 조건부 분포) (L)이 성립한다고 하자.
   - (i) $F$가 $(S, \mathcal{S})$ 위의 분포함수의 가측인 족이면, 모든 $s \in S$에서 $\mathscr{B}(\mathbb{R})$ 위의 측도 $\mu_s$로서 $\mu_s(\mathbb{R}) = 1$이고 모든 실수 $x$에서 $\mu_s(\{y : y \le x\}) = F(s, x)$인 것이 정확히 하나 있다. 모든 보렐 집합 $B$에서 $s$에서의 값이 $\mu_s(B)$인 함수는 $\mathcal{S}$-가측이다.
   - (ii) $F$가 $\mathcal{G}$가 주어졌을 때 $X$의 조건부 분포함수이고 $\mu_\omega$가 (i)에서 $F(\omega, \cdot)$이 정하는 측도라 하자. 모든 보렐 집합 $B$에서 $\omega$에서의 값이 $\mu_\omega(B)$인 함수는 $\chi_{\{X \in B\}}$의 $\mathcal{G}$-판이다. $h : \mathbb{R} \to \mathbb{R}$가 보렐 가측이고 $h(X)$가 적분가능하면, 거의 확실히 $h$는 $\mu_\omega$-적분가능하고, $h$가 $\mu_\omega$-적분가능하면 $\int h\,d\mu_\omega$, 아니면 $0$을 값으로 하는 함수는 $h(X)$의 $\mathcal{G}$-판이다.
:::

:::english
Versions given $\mathcal{G}$, the notation $P(E \mid \mathcal{G})$ and $\mathbb{E}_C(Z)$ are those of conditional expectation given a σ-algebra. Distribution functions, $F_X$, the law $P_{\vec{X}}$ and $\mathscr{B}(\mathbb{R}^d)$ are those of the law of a random variable. Sub-σ-algebras and $\sigma(\vec{X}) = \sigma(X_1, \dots, X_d)$ are those of independence of σ-algebras. The left inverse $q_F$, uniform random variables on $[0, 1)$, condition (L) with $\lambda$ and $\mathscr{B}([0, 1))$, the product σ-algebra $\otimes$, and the mean $I_F(f)$ are as defined earlier in the course. Below, $(\Omega, \mathcal{F}, P)$ is a probability space, $\mathcal{G}$ is a sub-σ-algebra of $\mathcal{F}$, $X$ is a random variable, and $(S, \mathcal{S})$ is a measurable space.

**Tables.** A function $t : \mathbb{Q} \to \mathbb{R}$ is called a **table of a distribution function** when $t(p) \le t(r)$ for all rationals $p < r$, the sequence $(t(-n))$ converges to $0$, and $(t(n))$ converges to $1$. For each function $t : \mathbb{Q} \to \mathbb{R}$ define $H_t : \mathbb{R} \to \mathbb{R}$ as follows. If $t$ is a table of a distribution function, then
$$
H_t(x) = \inf\{t(p) : p \in \mathbb{Q},\ x < p\};
$$
otherwise $H_t(x) = 0$ for $x < 0$ and $H_t(x) = 1$ for $x \ge 0$.

**Measurable families.** A function $F : S \times \mathbb{R} \to \mathbb{R}$ is called a **measurable family of distribution functions** on $(S, \mathcal{S})$ when it satisfies the following two conditions. For every $s \in S$ the function $F(s, \cdot)$ with value $F(s, x)$ at $x$ is a distribution function. For every real $x$ the function $F(\cdot, x)$ with value $F(s, x)$ at $s$ is $\mathcal{S}$-measurable. In this case $Q_F : S \times \mathbb{R} \to \mathbb{R}$ is defined by $Q_F(s, u) = q_{F(s, \cdot)}(u)$.

**Conditional distribution functions.** A function $F : \Omega \times \mathbb{R} \to \mathbb{R}$ is called a **regular conditional distribution function** of $X$ given $\mathcal{G}$ when it satisfies the following two conditions. For every $\omega \in \Omega$, $F(\omega, \cdot)$ is a distribution function. For every real $x$, $F(\cdot, x)$ is a version of $\chi_{\{X \le x\}}$ given $\mathcal{G}$. Then $F$ is a measurable family of distribution functions on $(\Omega, \mathcal{G})$.

The following hold.

1. (From tables to distribution functions)
   - (i) For every function $t : \mathbb{Q} \to \mathbb{R}$, $H_t$ is a distribution function.
   - (ii) If $G : S \times \mathbb{Q} \to \mathbb{R}$ and $G(\cdot, p)$ is $\mathcal{S}$-measurable for every rational $p$, then $F(s, x) = H_{G(s, \cdot)}(x)$ defines a measurable family of distribution functions on $(S, \mathcal{S})$.
   - (iii) If $G : \Omega \times \mathbb{Q} \to \mathbb{R}$ and $G(\cdot, p)$ is a version of $\chi_{\{X \le p\}}$ given $\mathcal{G}$ for every rational $p$, then almost surely $G(\omega, \cdot)$ is a table of a distribution function, and $F(\omega, x) = H_{G(\omega, \cdot)}(x)$ is a regular conditional distribution function of $X$ given $\mathcal{G}$.
2. (Tables given by a formula)
   - (i) If a sequence $C = (C_k)$ of elements of $\mathcal{F}$ generates $\mathcal{G}$, then a regular conditional distribution function of $X$ given $\mathcal{G}$ exists, and one is determined by $P$, $C$, $X$.
   - (ii) Let $X_1, \dots, X_d$, $Z$ be random variables and $\vec{X} = (X_1, \dots, X_d)$. There is a measurable family $F$ of distribution functions on $(\mathbb{R}^d, \mathscr{B}(\mathbb{R}^d))$, determined by $P$, $\vec{X}$, $Z$, such that for all $B \in \mathscr{B}(\mathbb{R}^d)$ and real $x$
     $$
     \begin{aligned}
     &P(\vec{X} \in B,\ Z \le x) \\
     &\quad = \int_B F(a, x)\,dP_{\vec{X}}(a).
     \end{aligned}
     $$
     The function with value $F(\vec{X}(\omega), x)$ at $(\omega, x)$ is a regular conditional distribution function of $Z$ given $\sigma(\vec{X})$.
3. (Uniqueness and the two extremes)
   - (i) If $F$, $F'$ are regular conditional distribution functions of $X$ given $\mathcal{G}$, then almost surely $F(\omega, x) = F'(\omega, x)$ for all real $x$.
   - (ii) If $X$ is $\mathcal{G}$-measurable, the function equal to $1$ when $X(\omega) \le x$ and $0$ otherwise is a regular conditional distribution function. If $\sigma(X)$ and $\mathcal{G}$ are independent, the function $F(\omega, x) = F_X(x)$ is one.
4. (Conditional expectation of bounded continuous functions) If $F$ is a regular conditional distribution function of $X$ given $\mathcal{G}$ and $f : \mathbb{R} \to \mathbb{R}$ is bounded and continuous, then the function with value $I_{F(\omega, \cdot)}(f)$ at $\omega$ is a version of $f(X)$ given $\mathcal{G}$.
5. (Building with a uniform variable) Let $F$ be a measurable family of distribution functions on $(S, \mathcal{S})$. Then $Q_F$ is $\mathcal{S} \otimes \mathscr{B}(\mathbb{R})$-measurable. If $T : \Omega \to S$ is measurable with respect to $\mathcal{G}$ and $\mathcal{S}$, and $U$ is a uniform random variable on $[0, 1)$ such that $\sigma(U)$ and $\mathcal{G}$ are independent, then $Q_F(T, U)$ is a random variable and the function with value $F(T(\omega), x)$ at $(\omega, x)$ is a regular conditional distribution function of $Q_F(T, U)$ given $\mathcal{G}$.
6. (Conditional laws as measures) Suppose (L) holds.
   - (i) If $F$ is a measurable family of distribution functions on $(S, \mathcal{S})$, then for every $s \in S$ there is exactly one measure $\mu_s$ on $\mathscr{B}(\mathbb{R})$ with $\mu_s(\mathbb{R}) = 1$ and $\mu_s(\{y : y \le x\}) = F(s, x)$ for all real $x$. For every Borel set $B$ the function with value $\mu_s(B)$ at $s$ is $\mathcal{S}$-measurable.
   - (ii) Let $F$ be a regular conditional distribution function of $X$ given $\mathcal{G}$ and let $\mu_\omega$ be the measure determined by $F(\omega, \cdot)$ in (i). For every Borel set $B$ the function with value $\mu_\omega(B)$ at $\omega$ is a version of $\chi_{\{X \in B\}}$ given $\mathcal{G}$. If $h : \mathbb{R} \to \mathbb{R}$ is Borel measurable and $h(X)$ is integrable, then almost surely $h$ is $\mu_\omega$-integrable, and the function with value $\int h\,d\mu_\omega$ when $h$ is $\mu_\omega$-integrable and $0$ otherwise is a version of $h(X)$ given $\mathcal{G}$.
:::

## 직관

조건부 확률 $P(X \le x \mid \mathcal{G})$의 판은 $x$마다 따로 정해집니다. 각각은 확률이 $0$인 집합에서 마음대로 바꿀 수 있습니다. 실수 $x$는 너무 많아서, $x$마다 생기는 예외를 모두 모으면 확률이 $0$이라는 보장이 없습니다. 그래서 $\omega$를 하나 고정하고 $x$를 움직였을 때 분포함수가 나온다고 말할 수 없습니다.

해결책은 유리수에서만 판을 잡는 것입니다. 유리수는 셀 수 있으므로 예외를 모두 모아도 확률이 $0$입니다. 유리수마다의 값을 줄지은 것이 표이고, 표를 오른쪽에서 이어 메우면 분포함수가 됩니다. 눈금이 유리수에만 있는 자에서 눈금 사이의 값을 바로 오른쪽 눈금들로 읽는 것과 같습니다. 표가 엉망인 $\omega$에서는 정해진 분포함수 하나를 대신 씁니다. 그런 $\omega$의 확률은 $0$이므로 판이라는 성질은 그대로입니다.

이렇게 얻은 조건부 분포함수는 측도를 만들지 않아도 쓸모가 있습니다. 유계 연속함수의 조건부 기댓값은 분포함수에 대한 평균으로 적히고, 독립인 고른 확률변수를 하나 더 가져오면 조건부 분포함수가 주어진 것이 되도록 확률변수를 새로 만들 수 있습니다. 분포함수마다 모든 보렐 집합에 확률을 주는 측도가 있다고 말하려면 (L)을 가정합니다. 그래서 (6)에만 그 가정이 붙어 있습니다.

## 증명

:::idea
표가 좋은지는 유리수에 관한 조건들만 보면 알 수 있다. 조건마다 거의 확실히 성립하므로 모두 함께 거의 확실히 성립한다. 실수 $x$에서의 값은 오른쪽에서 $x$로 줄어드는 유리수의 열을 식으로 적어 극한으로 얻는다. (5)는 독립인 쪽을 먼저 적분하면 $q_F(U)$의 분포함수가 $F$라는 사실로 돌아간다.
:::

:::hint
$2^n x$ 이하인 가장 큰 정수에 $1$을 더해 $2^n$으로 나눈 수 $p_n$은 $x$보다 크고 줄어들면서 $x$로 간다. $\chi_{\{X \le p_n\}}$은 모든 점에서 $\chi_{\{X \le x\}}$로 수렴한다.
:::

:::hint
(5)에서는 $Q_F(s, u) \le x$일 때 $1$, 아닐 때 $0$인 함수에 [[independence-and-product-measures|독립과 곱측도]]의 (2)를 쓰라.
:::

:::proof
실수 $t$ 이하인 가장 큰 정수를 $\lfloor t \rfloor$로 쓴다([[archimedean-property|아르키메데스 성질]]의 (4)). 실수 $x$와 자연수 $n$에 대하여 $p_n(x) = (\lfloor 2^n x \rfloor + 1)/2^n$으로 둔다. $\lfloor 2^n x \rfloor \le 2^n x < \lfloor 2^n x \rfloor + 1$이므로 $x < p_n(x) \le x + 2^{-n}$이다. $2^{n+1} x < 2(\lfloor 2^n x \rfloor + 1)$이고 오른쪽이 정수이므로 $\lfloor 2^{n+1} x \rfloor + 1 \le 2(\lfloor 2^n x \rfloor + 1)$, 곧 $p_{n+1}(x) \le p_n(x)$이다. 따라서 $(p_n(x))$는 $x$보다 큰 유리수의 열이고 단조감소하며 $x$로 수렴한다.

**(1)의 (i)** $t$가 분포함수의 표가 아니면 $H_t$는 값이 $0$인 상수 확률변수의 분포함수이다([[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 (3)의 (ii)). $t$가 분포함수의 표라 하자. $p$가 유리수이면 $-n < p < n$인 충분히 큰 모든 $n$에서 $t(-n) \le t(p) \le t(n)$이므로 $0 \le t(p) \le 1$이다. 따라서 $H_t(x)$는 $0$ 이상 $1$ 이하인 실수이고, $x \le y$이면 $y$보다 큰 유리수는 $x$보다 크므로 $H_t(x) \le H_t(y)$이다.

$p$가 $x < p$인 유리수이면 $x < s < p$인 실수 $s$에서 $H_t(s) \le t(p)$이다. 그러므로 $\inf\{H_t(s) : s > x\} \le t(p)$이고, $p$에 걸친 하한을 잡으면 $\inf\{H_t(s) : s > x\} \le H_t(x)$이다. 거꾸로 된 부등식은 단조성이다. 끝으로 $H_t(-n-1) \le t(-n)$이므로 $H_t$의 하한은 $0$이고, $n$보다 큰 모든 유리수 $p$에서 $t(n) \le t(p)$이므로 $t(n) \le H_t(n)$이어서 상한은 $1$이다.

$t$가 분포함수의 표이면 모든 실수 $x$에서 수열 $(t(p_n(x)))$는 $H_t(x)$로 수렴한다. 이 수열은 단조감소하고 모든 항이 $H_t(x)$ 이상이며, $x < p$인 유리수 $p$마다 $p_n(x) < p$인 $n$이 있어 $t(p_n(x)) \le t(p)$이기 때문이다. 이것을 (가)라 하자.

**(1)의 (ii)** $G(s, \cdot)$이 분포함수의 표인 $s$ 전체를 $S_0$이라 하자. $S_0$은 $p < r$인 유리수의 쌍마다의 집합 $\{G(\cdot, p) \le G(\cdot, r)\}$과, $(G(s, -n))$이 $0$으로 수렴하는 $s$의 집합, $(G(s, n))$이 $1$로 수렴하는 $s$의 집합의 교집합이다. 이 집합들은 모두 $\mathcal{S}$의 원소이고([[measurable-function|가측함수]]의 (7), [[operations-on-measurable-functions|가측함수의 연산과 극한]]의 (4)의 (ii)), 유리수의 쌍은 가산이므로([[rationals-are-countable|유리수의 가산성]]의 (6)) $S_0 \in \mathcal{S}$이다. 실수 $x$를 고정하고 $S_0$에서는 $G(s, p_n(x))$, $S - S_0$에서는 $\chi_{[0, \infty)}(x)$를 값으로 하는 함수를 $h_n$이라 하자. $h_n$은 $\mathcal{S}$-가측이고([[measurable-function|가측함수]]의 (8)) (가)에 의해 모든 $s$에서 $(h_n(s))$가 $F(s, x)$로 수렴하므로 $F(\cdot, x)$는 $\mathcal{S}$-가측이다([[operations-on-measurable-functions|가측함수의 연산과 극한]]의 (2)).

**(1)의 (iii)** $p < r$이면 $\chi_{\{X \le p\}} \le \chi_{\{X \le r\}}$이므로 거의 확실히 $G(\cdot, p) \le G(\cdot, r)$이다([[properties-of-conditional-expectation|조건부 기댓값의 성질]]의 (2)의 (i)). $\chi_{\{X \le -n\}}$은 모든 점에서 $0$으로, $\chi_{\{X \le n\}}$은 모든 점에서 $1$로 수렴하고 모두 $1$ 이하이다. 상수함수는 자신의 $\mathcal{G}$-판이므로 [[conditional-convergence-theorems|조건부 수렴 정리]]의 (2)에 의해 거의 확실히 $(G(\cdot, -n))$은 $0$으로, $(G(\cdot, n))$은 $1$로 수렴한다. 확률이 $1$인 사건을 가산 개 겹친 것도 확률이 $1$이므로 $P(\Omega_0) = 1$이다. 여기서 $\Omega_0$은 (ii)의 증명의 $S_0$을 $(S, \mathcal{S}) = (\Omega, \mathcal{G})$에서 잡은 것이다.

(ii)에 의해 $F$는 $(\Omega, \mathcal{G})$ 위의 분포함수의 가측인 족이다. 실수 $x$를 고정하자. $\chi_{\{X \le p_n(x)\}}$은 모든 점에서 $\chi_{\{X \le x\}}$로 수렴하고 $1$ 이하이므로, 조건부 수렴 정리의 (2)에 의해 $\chi_{\{X \le x\}}$의 $\mathcal{G}$-판 $Y$가 있고 $(G(\cdot, p_n(x)))$는 $Y$로 거의 확실히 수렴한다. $\Omega_0$에서는 (가)에 의해 그 극한이 $F(\cdot, x)$이므로 거의 확실히 $F(\cdot, x) = Y$이다. $F(\cdot, x)$가 $\mathcal{G}$-가측이므로 그것도 $\mathcal{G}$-판이다([[conditional-expectation-given-a-sigma-algebra|σ-대수에 대한 조건부 기댓값]]의 (1)의 (ii)).

**(2)** $(r_k)$를 [[rationals-are-countable|유리수의 가산성]]의 (5)의 유리수의 열거라 하자. (i) 확률변수열 $(\chi_{\{X \le r_k\}})$에서 $k$번째 항이 $\mathbb{E}_C(\chi_{\{X \le r_k\}})$인 확률변수열이 정해진다([[conditional-expectation-given-a-sigma-algebra|σ-대수에 대한 조건부 기댓값]]의 (4)의 (ii)). $G(\omega, r_k)$를 그 $k$번째 항의 값으로 두고 (1)의 (iii)을 쓴다.

(ii) 확률변수열 $(\chi_{\{Z \le r_k\}})$에 [[conditional-expectation-given-a-random-variable|확률변수가 주어졌을 때의 조건부 기댓값]]의 (2)의 (iv)를 쓰면 $\mathscr{B}(\mathbb{R}^d)$-가측함수의 열 $(g_k)$가 정해지고, $g_k(\vec{X})$는 $\chi_{\{Z \le r_k\}}$의 $\sigma(\vec{X})$-판이다. $G(a, r_k) = g_k(a)$로 두고 $F(a, x) = H_{G(a, \cdot)}(x)$라 하자. (1)의 (ii)에 의해 $F$는 분포함수의 가측인 족이다. $(\omega, p)$에서의 값이 $G(\vec{X}(\omega), p)$인 함수는 $\sigma(\vec{X})$에 대하여 (1)의 (iii)의 가정을 만족하고, 그것에서 얻는 조건부 분포함수의 $(\omega, x)$에서의 값은 $H_{G(\vec{X}(\omega), \cdot)}(x) = F(\vec{X}(\omega), x)$이다. 따라서 모든 실수 $x$에서 $F(\cdot, x)$에 $\vec{X}$를 합성한 것은 $\chi_{\{Z \le x\}}$의 $\sigma(\vec{X})$-판이고, 적분의 등식은 같은 항목의 (2)의 (ii)에서 (a)로부터 (b)가 나온다는 것이다.

**(3)** (i) 유리수 $p$마다 $F(\cdot, p)$와 $F'(\cdot, p)$는 같은 함수의 $\mathcal{G}$-판이므로 거의 확실히 같다. 유리수는 가산이므로 거의 확실히 모든 유리수 $p$에서 $F(\omega, p) = F'(\omega, p)$이다. 분포함수 $K$에서는 $x < s$이면 $x < p < s$인 유리수 $p$가 있으므로([[rationals-are-dense|유리수의 조밀성]]) $K(x) = \inf\{K(p) : p \in \mathbb{Q},\ x < p\}$이다. 따라서 그런 $\omega$에서는 모든 실수 $x$에서 두 값이 같다.

(ii) $X$가 $\mathcal{G}$-가측이면 $\chi_{\{X \le x\}}$도 그러하므로 자신의 $\mathcal{G}$-판이고, $\omega$를 고정하면 값이 $X(\omega)$인 상수 확률변수의 분포함수이다. $\sigma(X)$와 $\mathcal{G}$가 독립이면 $\sigma(\chi_{\{X \le x\}}) \subseteq \sigma(X)$이므로 값이 $F_X(x)$인 상수함수가 $\chi_{\{X \le x\}}$의 $\mathcal{G}$-판이다([[properties-of-conditional-expectation|조건부 기댓값의 성질]]의 (6)의 (i)).

**(4)** 모든 $x$에서 $|f(x)| \le M$이라 하자. 자연수 $N$에 대하여 $s_j = -N + j\,2^{-N}$($0 \le j \le J_N$, $J_N = 2N \cdot 2^N$)으로 두고
$$
\begin{aligned}
W_N &= \sum_{j=1}^{J_N} f(s_j)\,\bigl(\chi_{\{X \le s_j\}} \\
&\qquad - \chi_{\{X \le s_{j-1}\}}\bigr), \\
V_N(\omega) &= \sum_{j=1}^{J_N} f(s_j)\,\bigl(F(\omega, s_j) \\
&\qquad - F(\omega, s_{j-1})\bigr)
\end{aligned}
$$
이라 하자. [[properties-of-conditional-expectation|조건부 기댓값의 성질]]의 (1)을 되풀이하면 $V_N$은 $W_N$의 $\mathcal{G}$-판이다. $s_{j-1} < X(\omega) \le s_j$인 $j$가 있으면 $W_N(\omega) = f(s_j)$이고, 없으면 $0$이다. 따라서 $|W_N| \le M$이다. $|X(\omega)| < N$이면 그런 $j$가 있고 $|s_j - X(\omega)| \le 2^{-N}$이므로, $f$가 $X(\omega)$에서 연속이어서 $(W_N(\omega))$는 $f(X(\omega))$로 수렴한다.

[[conditional-convergence-theorems|조건부 수렴 정리]]의 (2)에 의해 $f(X)$의 $\mathcal{G}$-판 $Y$가 있고 $(V_N)$은 $Y$로 거의 확실히 수렴한다. 한편 $I_{F(\omega, \cdot)}(f)$의 정의에 의해 $(V_N(\omega))$는 모든 $\omega$에서 $I_{F(\omega, \cdot)}(f)$로 수렴한다. 그러므로 이 극한은 $\mathcal{G}$-가측이고 거의 확실히 $Y$와 같아서 $f(X)$의 $\mathcal{G}$-판이다.

**(5)** 실수 $x$를 고정하자. $0 < u < 1$이면 $Q_F(s, u) \le x$인 것은 정확히 $u \le F(s, x)$일 때이고([[independent-sequences-with-given-laws|주어진 분포를 갖는 독립인 확률변수열]]의 (1)), 그 밖의 $u$에서는 $Q_F(s, u) = 0$이다. $(s, u)$에서의 값이 $u$, $F(s, x)$인 두 함수는 $\mathcal{S} \otimes \mathscr{B}(\mathbb{R})$-가측이다([[product-measure|곱 σ-대수와 곱측도]]의 (3)을 항등함수에 쓰면 두 성분이 가측이다). 따라서 $\{Q_F \le x\}$는 $\{(s, u) : 0 < u < 1,\ u \le F(s, x)\}$에, $x \ge 0$일 때 $u \le 0$이거나 $u \ge 1$인 $(s, u)$ 전체를 더한 $\mathcal{S} \otimes \mathscr{B}(\mathbb{R})$의 원소이고, $Q_F$는 가측이다.

$T$, $U$가 진술과 같다고 하자. [[product-measure|곱 σ-대수와 곱측도]]의 (3)에 의해 $(T, U)$가 가측이므로 $Q_F(T, U)$는 확률변수이다. 보렐 집합 $B$에서 $\{U \in B\} \in \sigma(U)$이므로 $U$는 [[independence-and-product-measures|독립과 곱측도]]의 뜻으로 $\mathcal{G}$와 독립이다. $(s, u)$에서 $Q_F(s, u) \le x$이면 $1$, 아니면 $0$인 함수에 그 항목의 (2)의 (i)을 쓰면, 모든 $A \in \mathcal{G}$에서
$$
\begin{aligned}
&P(A \cap \{Q_F(T, U) \le x\}) \\
&\quad = \int_A g(T)\,dP, \\
&g(s) = P\bigl(q_{F(s, \cdot)}(U) \le x\bigr) \\
&\quad = F(s, x)
\end{aligned}
$$
이다. 마지막 등호는 $q_{F(s, \cdot)}(U)$의 분포함수가 $F(s, \cdot)$이라는 것이다. $F(T, x)$는 $\mathcal{G}$-가측이고 $0$ 이상 $1$ 이하이므로 $\chi_{\{Q_F(T, U) \le x\}}$의 $\mathcal{G}$-판이다.

**(6)** (i) 정확히 하나 있다는 것은 [[independent-sequences-with-given-laws|주어진 분포를 갖는 독립인 확률변수열]]의 (2)이다. 확률공간 $([0, 1), \mathscr{B}([0, 1)), \lambda)$에서 $u$에서의 값이 $u$인 확률변수는 고르므로, 같은 항목의 (1)에 의해
$$
\begin{aligned}
&\mu_s(B) = \lambda(\{u \in [0, 1) : \\
&\qquad Q_F(s, u) \in B\})
\end{aligned}
$$
로 정한 분포의 분포함수가 $F(s, \cdot)$이고, 하나뿐이므로 이것이 그 측도이다. $(s, u)$를 $(s, u)$로 보내는 함수 $S \times [0, 1) \to S \times \mathbb{R}$는 [[product-measure|곱 σ-대수와 곱측도]]의 (3)에 의해 가측이므로, $D = \{(s, u) : 0 \le u < 1,\ Q_F(s, u) \in B\}$는 $\mathcal{S} \otimes \mathscr{B}([0, 1))$의 원소이다. $\mu_s(B) = \lambda(D_s)$이므로 그 항목의 (2)의 (ii)에 의해 $s$에 대하여 $\mathcal{S}$-가측이다($\mathcal{S}$ 위에는 [[measure-examples|영측도]]를 둔다).

(ii) $\omega$에서의 값이 $\mu_\omega(B)$인 함수가 $\chi_{\{X \in B\}}$의 $\mathcal{G}$-판인 보렐 집합 $B$ 전체를 $\mathcal{L}$이라 하자. $F$의 정의에 의해 $\{y : y \le x\} \in \mathcal{L}$이고, $\mu_\omega(\mathbb{R}) = 1$이므로 $\mathbb{R} \in \mathcal{L}$이다. $B \in \mathcal{L}$이면 $\mu_\omega(\mathbb{R} - B) = 1 - \mu_\omega(B)$이므로 선형성에 의해 $\mathbb{R} - B \in \mathcal{L}$이다. $(B_n)$이 $\mathcal{L}$의 원소로 된 서로소인 열이면 $\sum_{n=1}^{\infty} P(X \in B_n) \le 1$이므로, [[conditional-convergence-theorems|조건부 수렴 정리]]의 (5)에 의해 $\sum_{n=1}^{\infty} \mu_\omega(B_n) = \mu_\omega(\bigcup_{n=1}^{\infty} B_n)$은 합집합의 지시함수에 $X$를 합성한 것의 $\mathcal{G}$-판이다. 그러므로 $\mathcal{L}$은 λ-계이고, $\{y : y \le x\}$ 꼴의 집합 전체가 $\mathscr{B}(\mathbb{R})$를 생성하는 π-계이므로 [[pi-lambda-theorem|π-λ 정리와 유한 측도의 유일성]]의 (2)에 의해 $\mathcal{L} = \mathscr{B}(\mathbb{R})$이다.

보렐 가측인 $h : \mathbb{R} \to [0, \infty)$에서 $\Phi_h(\omega) = \int h\,d\mu_\omega$라 하자. $\Phi_h$는 $\mathcal{G}$-가측인 $[0, \infty]$ 값 함수이고 모든 $A \in \mathcal{G}$에서
$$
\int_A \Phi_h\,dP = \int_A h(X)\,dP
$$
이다. 이것을 (나)라 하자. $h$가 단순함수이면 $h = \sum_{j=1}^{m} \alpha_j \chi_{B_j}$로 쓸 때 $\Phi_h(\omega) = \sum_{j=1}^{m} \alpha_j\,\mu_\omega(B_j)$이므로([[linearity-of-the-measure-integral|적분의 선형성]]의 (1), (3)) 방금 보인 것과 판의 선형성에서 (나)가 나온다. 일반의 $h$에서는 표준 근사열 $(s_k^h)$가 모든 점에서 증가하며 $h$로 수렴하므로([[simple-function-approximation|단순함수와 단순함수로 근사하기]]의 (6)), [[monotone-convergence-theorem-for-integrals|단조 수렴 정리]]의 (1)을 $\mu_\omega$에 대하여, 그리고 $A$ 위의 두 적분에 대하여 쓰면 (나)가 나온다. $\Phi_h$의 가측성은 증가하는 가측함수열의 극한이라는 데서 나온다([[extended-measurable-function|∞ 까지의 값을 갖는 가측함수]]의 (5)).

$h(X)$가 적분가능하다고 하자. (나)를 $h^+$, $h^-$에 쓰면 $\Phi_{h^+}$와 $\Phi_{h^-}$의 $P$에 대한 적분이 유한하다. 따라서 거의 확실히 두 값이 유한하고([[integrable-function-for-a-measure|μ-적분가능한 함수와 그 적분]]의 (8)), 그것은 $h$가 $\mu_\omega$-적분가능하다는 말이며(같은 항목의 (1)) 그때 $\int h\,d\mu_\omega = \Phi_{h^+}(\omega) - \Phi_{h^-}(\omega)$이다. 진술의 함수를 $g$라 하자. 두 값이 모두 유한한 $\omega$ 전체는 $\mathcal{G}$의 원소이고, $\infty$를 $0$으로 바꾼 두 함수는 $\mathcal{G}$-가측이므로([[extended-measurable-function|∞ 까지의 값을 갖는 가측함수]]의 (2), (3)의 (ii)) $g$는 $\mathcal{G}$-가측이다. $g$는 바꾼 두 함수의 차와 거의 확실히 같으므로, 다시 그 항목의 (8)과 (4), 그리고 (나)에 의해 적분가능하고 모든 $A \in \mathcal{G}$에서 $\mathbb{E}(g; A) = \mathbb{E}(h(X); A)$이다.
:::

## 예시와 반례

:::example[고른 확률변수 둘의 곱]
$U$, $V$가 $[0, 1)$에서 고른 독립인 확률변수이고 $X = UV$라 합시다. $u > 0$이면 $F(u, x)$를 $x < 0$에서 $0$, $0 \le x < u$에서 $x/u$, $x \ge u$에서 $1$로 정하고, $u \le 0$이면 $x < 0$에서 $0$, $x \ge 0$에서 $1$로 정합니다. [[independence-and-product-measures|독립과 곱측도]]의 (2)에 의해 모든 $A \in \sigma(U)$에서 $P(A \cap \{UV \le x\})$는 $P(uV \le x)$의 $u$ 자리에 $U$를 넣은 함수를 $A$에서 적분한 값이고, $0 \le u < 1$이면 $P(uV \le x) = F(u, x)$입니다. 따라서 $F(U(\omega), x)$는 $\sigma(U)$가 주어졌을 때 $X$의 조건부 분포함수입니다.

$0 < u < 1$, $0 < v < 1$이면 $v \le F(u, x)$인 가장 작은 $x$는 $uv$이므로 $Q_F(u, v) = uv$입니다. 곧 (5)에서 $T = U$로 두고 독립인 $V$를 넣으면 거의 확실히 처음의 $X$가 돌아옵니다.
:::

:::example[서로소인 사건으로 나눈 경우]
$(D_k)$가 서로소인 사건의 열이고 합집합이 $\Omega$이며 $\mathcal{G}$가 이 사건들로 생성된다고 합시다. $P(D_k) > 0$인 $D_k$의 점에서는 $F(\omega, x) = P(\{X \le x\} \cap D_k)/P(D_k)$로 두고, $P(D_k) = 0$인 $D_k$의 점에서는 값이 $0$인 상수의 분포함수를 씁니다. 첫째 꼴은 $D_k$가 일어났을 때의 확률로 계산한 $X$의 분포함수입니다. [[conditional-expectation-given-a-sigma-algebra|σ-대수에 대한 조건부 기댓값]]의 (3)이 주는 $\chi_{\{X \le x\}}$의 $\mathcal{G}$-판과는 $P(D_k) = 0$인 $D_k$에서만 다를 수 있습니다. 그런 $D_k$의 합집합은 확률이 $0$이므로 같은 항목의 (1)의 (ii)에 의해 $F$는 조건부 분포함수입니다. 표나 예외 집합이 필요하지 않은 경우입니다.
:::

:::counterexample[모든 점에서 어긋나는 실수마다의 판]
$U$가 $[0, 1)$에서 고른 확률변수이고 $\mathcal{G} = \sigma(U)$, $X = U$라 합시다. 실수 $x$와 $\omega$에서 $x = U(\omega) + 1$이면 $G(\omega, x) = 0$으로, 그 밖에서는 $U(\omega) \le x$이면 $1$, 아니면 $0$으로 정합니다. $x$를 고정하면 $G(\cdot, x)$는 $\chi_{\{U \le x\}}$와 사건 $\{U = x - 1\}$에서만 다를 수 있고 그 확률은 $0$이므로, $\chi_{\{X \le x\}}$의 $\mathcal{G}$-판입니다. 그런데 $\omega$를 고정하면 $x = U(\omega) + 1/2$에서 값이 $1$이고 $x = U(\omega) + 1$에서 값이 $0$입니다. 곧 어느 $\omega$에서도 단조증가하지 않습니다. 실수마다 판을 잡으면 $x$마다의 예외가 모여 $\Omega$ 전체를 덮을 수 있습니다.
:::

## 확인 질문

:::check[$X$가 $\mathcal{G}$-가측이고 $F$가 (3)의 (ii)의 첫째 조건부 분포함수일 때, $0 < u < 1$에서 $Q_F(\omega, u)$는 무엇인가?]
$F(\omega, x)$는 $X(\omega) \le x$일 때 $1$, 아닐 때 $0$입니다. $0 < u < 1$이면 $u \le F(\omega, x)$인 것은 정확히 $X(\omega) \le x$일 때이므로 $Q_F(\omega, u) = X(\omega)$입니다. 이미 알려진 값에는 새 확률변수 $U$가 아무것도 보태지 않습니다.
:::

:::check[$U$가 이 항목의 뜻으로 고른 확률변수이고 $D$가 $U \ge 1/2$일 때 $1$, 아닐 때 $0$이면, $\sigma(D)$가 주어졌을 때 $U$의 조건부 분포함수는 무엇인가?]
$P(D = 0) = P(D = 1) = 1/2$입니다. $D(\omega) = 0$인 점에서는 $0 \le x \le 1/2$에서 $F(\omega, x) = 2x$이고 그 왼쪽에서 $0$, 오른쪽에서 $1$입니다. $D(\omega) = 1$인 점에서는 $1/2 \le x \le 1$에서 $F(\omega, x) = 2x - 1$이고 그 왼쪽에서 $0$, 오른쪽에서 $1$입니다. $0 < v < 1$이면 $Q_F(\omega, v) = (D(\omega) + v)/2$이므로, $D$와 독립이고 고른 $V$를 넣으면 $(D + V)/2$의 분포는 $U$의 분포와 같습니다.
:::

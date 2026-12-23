---
title: 결합 엔트로피와 조건부 엔트로피
title_en: Joint Entropy and Conditional Entropy
aliases: [결합 엔트로피, 조건부 엔트로피, 사건이 주어졌을 때의 엔트로피, joint entropy, conditional entropy, equivocation]
kind: definition
field: information-theory
msc: ["94A17", "60C05"]
level: undergrad
summary: 여러 함수를 한 함수로 묶은 것의 엔트로피를 결합 엔트로피라 하고, 사건이 주어졌을 때의 엔트로피를 조건부 확률공간의 엔트로피로, Y 가 주어졌을 때의 X 의 조건부 엔트로피를 그 평균으로 정의한다. 확률이 0 인 조건은 처음부터 빼고 정의한다. 조건부 엔트로피의 범위와 0 이 되는 조건, 값의 이름을 바꾸어도 같다는 것, 결합확률이 곱 꼴이면 행의 엔트로피의 평균이라는 것을 증명한다.
requires: [set, subset, set-operations, cartesian-product, function, function-composition, image-and-preimage, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, number-of-functions, adding-or-removing-an-element, real-number-arithmetic, order-properties-of-reals, natural-logarithm, sum-over-a-finite-set, discrete-probability-space, properties-of-probability, uniform-distribution, conditional-probability, law-of-total-probability, random-variable-and-its-distribution, joint-distribution, independent-random-variables, x-log-x-function, entropy-of-a-finite-distribution, bounds-of-entropy, binary-entropy-function]
sources:
  - ref: witten-mini-introduction-to-information-theory
    loc: "2.2절 Conditional Entropy, 식 (2.11)–(2.15) (p.5)"
    checked: original
    note: "출처는 Y = y_j 를 들은 뒤의 조건부 확률분포(2.12)의 엔트로피를 S_{X|Y=y_j}(2.13)로 두고, 그것을 P_Y(y_j)로 평균한 것(2.14)을 조건부 엔트로피라 한다. (3)의 아래 끝 0 은 출처의 (2.15)이고, 근거도 같다(0 이상인 엔트로피를 0 이상인 계수로 더한 것). 출처는 확률이 0 인 y_j 를 따로 말하지 않는다. 출처는 밑이 2 인 로그를 쓴다."
  - ref: galvin-entropy-and-counting
    loc: "2.4절 Subadditivity 의 첫 문단 (p.5); 2.7절 Conditional entropy, Property 2.10 앞의 두 정의식 (p.7); 2.9절 Property 2.12 (p.9)"
    checked: original
    note: "출처도 사건 E 가 주어졌을 때의 엔트로피 H(X|E)를 먼저 정의하고, H(X|Y)를 Y 에 대한 그 평균으로 정의한다. 확률변수의 벡터를 하나의 확률변수로 보아 결합 엔트로피를 말하는 것도 같다. 출처의 p.7 에서 H(X|Y)를 이중 합으로 편 마지막 식에는 음의 부호가 빠져 있다. (1)의 (i)의 부등식은 Property 2.12 와 같은 꼴이다. 밑은 2 이다."
  - ref: infotheo-rocq-formalization
    loc: "information_theory/entropy.v:259 (joint_entropy), 295 (joint_entropy_RVC), 301 (joint_entropy_RVA), 339 (injective_joint_entropy), 358 (centropy1), 362 (centropy), 377 (centropyE), 395 (centropy_ge0), 494 (centropy_RV_comp0), 547 (centropy_RV_fdistA), 808 (cond_entropy_self)"
    checked: original
    note: "출처의 centropy1 이 이 항목의 H(X | Y = y), centropy 가 H(X | Y)에 해당한다. (2)의 식은 centropyE(377행)를, (8)의 (i)은 295행과 301행, 547행을 옮긴 것에 해당한다. X 의 함수의 X 가 주어졌을 때의 조건부 엔트로피가 0 이라는 것(494행)은 (4)의 한 방향이다. 808행은 첫째 확인 질문의 H(X | X) = 0 이다."
  - ref: pfr-lean-entropy
    loc: "PFR/ForMathlib/Entropy/Basic.lean:363 (condEntropy), 376 (condEntropy_eq_zero), 426 (condEntropy_le_log_card), 495 (condEntropy_eq_sum_prod), 507 (condEntropy_of_injective), 588 (IdentDistrib.condEntropy_eq), 601 (condEntropy_of_injective'), 764 (mutualInfo_const), 850 (IndepFun.condEntropy_eq_entropy)"
    checked: original
    note: "출처는 조건의 확률이 0 이면 그 자리의 엔트로피를 0 으로 둔다(376행). 이 항목은 그 자리의 값을 정하지 않고 합에서 뺀다. 조건부 엔트로피의 값은 같다. (3)의 위 끝은 426행, (5)의 (i)은 588행, (5)의 (ii)는 507행과 601행, (6)의 독립인 경우는 850행, 상수인 경우는 764행에 해당한다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "12절의 (12.41)–(12.43), Lemma 12.9 의 2 와 (12.49)의 둘째 식 (p.119)"
    checked: original
    note: "출처는 확률공간의 유한 분할 γ, β 에 대하여 조건부 엔트로피를 정의한다. (12.42)는 이 항목의 (2)와 같은 꼴의 합이고, 출처도 P(B) > 0 이라는 단서를 단다. 함수 X 의 값마다의 사건으로 만든 분할이 γ 에 해당한다. (12.49)의 둘째 식은 (4)의 (iii)에서 (i)을 얻는 방향에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
이산 확률공간은 [[discrete-probability-space|이산 확률공간]]의 것이고, 조건부 확률 $P(\cdot \mid E)$와 조건부 확률 질량 함수 $m(\cdot \mid E)$는 [[conditional-probability|조건부 확률]]의 것이다. 분포 $m_X$, "따른다", "같은 분포를 갖는다"는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이고, $(X, Y)$, $P(X = x, Y = y)$, 결합 함수는 [[joint-distribution|결합분포와 주변분포]]의 것이다. $\operatorname{PM}(A)$, $\operatorname{supp} p$, $\operatorname{H}(p)$, $\operatorname{H}(X)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이고, 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이다.

아래에서 $(\Omega, m)$은 이산 확률공간이고 $P$는 그 확률이다. $S$, $T$, $U$는 집합이고 $X : \Omega \to S$, $Y : \Omega \to T$, $Z : \Omega \to U$는 값 전체의 집합 $X(\Omega)$, $Y(\Omega)$, $Z(\Omega)$가 유한집합인 함수이다. 그러면
$$
\begin{aligned}
&\operatorname{supp} m_Y \\
&\quad = \{y \in Y(\Omega) : 0 < P(Y = y)\}
\end{aligned}
$$
는 공집합이 아닌 유한집합이다.

**결합 엔트로피.** $(X, Y)(\Omega)$는 유한집합이다. $\operatorname{H}((X, Y))$를 $\operatorname{H}(X, Y)$로 쓰고 $X$와 $Y$의 **결합 엔트로피**(joint entropy)라 한다. $\operatorname{H}((X, (Y, Z)))$를 $\operatorname{H}(X, Y, Z)$로 쓴다.

**번호로 묶은 함수.** $n$이 자연수, $W$가 집합이고, $1 \le i \le n$인 정수 $i$마다 $X_i(\Omega)$가 유한집합인 함수 $X_i : \Omega \to W$가 정해져 있다고 하자. $F \subseteq \{1, \dots, n\}$이면, $\omega$에서의 값이 "$i$에서의 값이 $X_i(\omega)$인 함수 $F \to W$"인 함수 $\Omega \to W^F$([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]])를 $X_F$로 쓴다. $X_F(\Omega)$는 유한집합이다. $X_{\{1, \dots, n\}}$은 $X_1, \dots, X_n$의 결합 함수이고, 그 엔트로피를 $\operatorname{H}(X_1, \dots, X_n)$으로 쓴다. $X_{\emptyset}$은 값이 하나뿐인 함수이다.

**사건이 주어졌을 때의 엔트로피.** $E$가 $P(E) > 0$인 사건이면 $(\Omega, m(\cdot \mid E))$는 이산 확률공간이다. $X$를 이 확률공간 위의 함수로 본 엔트로피를 $\operatorname{H}(X \mid E)$로 쓴다. $P(Y = y) > 0$이면 $\operatorname{H}(X \mid \{Y = y\})$를 $\operatorname{H}(X \mid Y = y)$로 쓴다. $P(E) = 0$인 사건 $E$에 대해서는 $\operatorname{H}(X \mid E)$를 정하지 않는다.

**조건부 엔트로피.** 실수
$$
\begin{aligned}
&\operatorname{H}(X \mid Y) \\
&= \sum_{y \in \operatorname{supp} m_Y} P(Y = y) \operatorname{H}(X \mid Y = y)
\end{aligned}
$$
를 $Y$가 주어졌을 때 $X$의 **조건부 엔트로피**(conditional entropy)라 한다. $P(Y = y) = 0$인 $y$는 이 합에 들어가지 않는다. $\operatorname{H}(X \mid (Y, Z))$를 $\operatorname{H}(X \mid Y, Z)$로, $\operatorname{H}((X, Y) \mid Z)$를 $\operatorname{H}(X, Y \mid Z)$로 쓴다.

다음이 성립한다.

1. (사건이 주어졌을 때) $E$가 $P(E) > 0$인 사건이라 하자.
   - (i) $S_0$가 $S$의 공집합이 아닌 유한 부분집합이고 $P(X \in S_0 \mid E) = 1$이면 $0 \le \operatorname{H}(X \mid E) \le \ln |S_0|$이고
     $$
     \begin{aligned}
     &\operatorname{H}(X \mid E) \\
     &= \sum_{x \in S_0} \operatorname{nlog}(P(X = x \mid E))
     \end{aligned}
     $$
     이다. $\operatorname{H}(X \mid E) = \ln |S_0|$인 것은 정확히 모든 $x \in S_0$에서 $P(X = x \mid E) = 1/|S_0|$일 때이다.
   - (ii) $\operatorname{H}(X \mid E) = 0$인 것은 정확히 $P(X = c \mid E) = 1$인 $c \in S$가 있을 때이다.
   - (iii) $P(E) = 1$이면 $\operatorname{H}(X \mid E) = \operatorname{H}(X)$이다.
2. (결합확률로 쓴 식) $S_0$, $T_0$가 유한집합이고 $X(\Omega) \subseteq S_0 \subseteq S$, $Y(\Omega) \subseteq T_0 \subseteq T$라 하자. $r(x, y) = P(X = x, Y = y)$로 쓰고 $D_0 = \{(x, y) \in S_0 \times T_0 : 0 < r(x, y)\}$로 두면, $(x, y) \in D_0$에서 $P(Y = y) > 0$이고
   $$
   \begin{aligned}
   &\operatorname{H}(X \mid Y) \\
   &= -\sum_{(x, y) \in D_0} r(x, y) \ln \frac{r(x, y)}{P(Y = y)}
   \end{aligned}
   $$
   이다.
3. (범위) $S_0$가 유한집합이고 $X(\Omega) \subseteq S_0 \subseteq S$이면 $0 \le \operatorname{H}(X \mid Y) \le \ln |S_0|$이다. 오른쪽에서 등호가 성립하는 것은 정확히 모든 $y \in \operatorname{supp} m_Y$와 $x \in S_0$에서 $P(X = x \mid Y = y) = 1/|S_0|$일 때이다.
4. ($0$이 되는 조건) 다음 셋은 서로 같다.
   - (i) $\operatorname{H}(X \mid Y) = 0$이다.
   - (ii) 모든 $y \in \operatorname{supp} m_Y$에 대하여 $P(X = c \mid Y = y) = 1$인 $c \in S$가 있다.
   - (iii) 확률이 $1$인 사건 위에서 $X = \varphi(Y)$인, 곧 $P(\{\omega \in \Omega : X(\omega) = \varphi(Y(\omega))\}) = 1$인 함수 $\varphi : T \to S$가 있다.
5. (결합분포로만 정해진다)
   - (i) $(\Omega', m')$이 이산 확률공간이고 $X' : \Omega' \to S$, $Y' : \Omega' \to T$가 값 전체의 집합이 유한집합인 함수이며 $(X, Y)$와 $(X', Y')$이 같은 분포를 가지면, $\operatorname{H}(X, Y) = \operatorname{H}(X', Y')$이고 $\operatorname{H}(X \mid Y) = \operatorname{H}(X' \mid Y')$이다.
   - (ii) $S'$, $T'$이 집합이고 $\varphi : S \to S'$, $\psi : T \to T'$이 함수이며 $\varphi$의 $X(\Omega)$로의 제한과 $\psi$의 $Y(\Omega)$로의 제한이 단사이면, $\operatorname{H}(\varphi(X), \psi(Y)) = \operatorname{H}(X, Y)$이고 $\operatorname{H}(\varphi(X) \mid \psi(Y)) = \operatorname{H}(X \mid Y)$이다.
6. (독립인 경우와 상수) $X$와 $Y$가 [[independent-random-variables|독립]]이면, 모든 $y \in \operatorname{supp} m_Y$에서 $\operatorname{H}(X \mid Y = y) = \operatorname{H}(X)$이고 $\operatorname{H}(X \mid Y) = \operatorname{H}(X)$이다. $P(Y = c) = 1$인 $c \in T$가 있어도 $\operatorname{H}(X \mid Y) = \operatorname{H}(X)$이다.
7. (행의 엔트로피) $S_0 \subseteq S$와 $T_0 \subseteq T$가 공집합이 아닌 유한집합이고 $p \in \operatorname{PM}(S_0)$이며, 함수 $V : S_0 \times T_0 \to \mathbb{R}$가 있어 모든 $x \in S_0$에서 $V(x, \cdot) \in \operatorname{PM}(T_0)$라 하자. 여기서 $V(x, \cdot)$는 $y$에서의 값이 $V(x, y)$인 함수 $T_0 \to \mathbb{R}$이다. $r(x, y) = p(x)\,V(x, y)$로 두면 $r \in \operatorname{PM}(S_0 \times T_0)$이다. $(X, Y)$가 $(S_0 \times T_0, r)$를 따르면 다음이 성립한다.
   - (i) $X$는 $(S_0, p)$를 따른다.
   - (ii) $x \in S_0$이고 $p(x) > 0$이면 모든 $y \in T_0$에서 $P(Y = y \mid X = x) = V(x, y)$이고, $\operatorname{H}(Y \mid X = x) = \operatorname{H}(V(x, \cdot))$이다.
   - (iii)
     $$
     \begin{aligned}
     &\operatorname{H}(Y \mid X) \\
     &\quad = \sum_{x \in S_0} p(x) \operatorname{H}(V(x, \cdot))
     \end{aligned}
     $$
     이다. 오른쪽에는 $p(x) = 0$인 $x$도 들어가지만 그 항은 $0$이다.
8. (묶는 차례와 방법)
   - (i) $\operatorname{H}(X, Y) = \operatorname{H}(Y, X)$, $\operatorname{H}((X, Y), Z) = \operatorname{H}(X, (Y, Z))$이고, $\operatorname{H}(X, Y \mid Z) = \operatorname{H}(Y, X \mid Z)$, $\operatorname{H}(X \mid Y, Z) = \operatorname{H}(X \mid Z, Y)$이다.
   - (ii) 번호로 묶은 함수에서 $F = G \cup G'$이면 $\operatorname{H}(X_F) = \operatorname{H}(X_G, X_{G'})$이고 $\operatorname{H}(Z \mid X_F) = \operatorname{H}(Z \mid X_G, X_{G'})$이다. 또 $\operatorname{H}(X_{\{i\}}) = \operatorname{H}(X_i)$, $\operatorname{H}(Z \mid X_{\{i\}}) = \operatorname{H}(Z \mid X_i)$이고, $\operatorname{H}(X_{\emptyset}) = 0$, $\operatorname{H}(Z \mid X_{\emptyset}) = \operatorname{H}(Z)$이다.
   - (iii) $n = 2$일 때와 $n = 3$일 때, 번호로 묶은 함수로 정한 $\operatorname{H}(X_1, \dots, X_n)$은 앞에서 정한 $\operatorname{H}(X_1, X_2)$, $\operatorname{H}(X_1, X_2, X_3)$과 같다.
:::

:::english
Discrete probability spaces, conditional probability $P(\cdot \mid E)$, the conditional probability mass function $m(\cdot \mid E)$, the distribution $m_X$, "follows", "have the same distribution", $(X, Y)$, $P(X = x, Y = y)$, the joint function, $\operatorname{PM}(A)$, $\operatorname{supp} p$, $\operatorname{H}(p)$ and $\operatorname{H}(X)$ are as in the linked entries, and sums are sums over a finite set.

Below, $(\Omega, m)$ is a discrete probability space with probability $P$; $S$, $T$, $U$ are sets, and $X : \Omega \to S$, $Y : \Omega \to T$, $Z : \Omega \to U$ are functions whose sets of values $X(\Omega)$, $Y(\Omega)$, $Z(\Omega)$ are finite. Then $\operatorname{supp} m_Y = \{y \in Y(\Omega) : 0 < P(Y = y)\}$ is a nonempty finite set.

**Joint entropy.** $(X, Y)(\Omega)$ is finite. We write $\operatorname{H}(X, Y)$ for $\operatorname{H}((X, Y))$ and call it the **joint entropy** of $X$ and $Y$. We write $\operatorname{H}(X, Y, Z)$ for $\operatorname{H}((X, (Y, Z)))$.

**Functions bundled by indices.** Let $n$ be a natural number, $W$ a set, and for each integer $i$ with $1 \le i \le n$ let $X_i : \Omega \to W$ be a function with $X_i(\Omega)$ finite. For $F \subseteq \{1, \dots, n\}$ we write $X_F : \Omega \to W^F$ for the function whose value at $\omega$ is the function $F \to W$ with value $X_i(\omega)$ at $i$. $X_F(\Omega)$ is finite. $X_{\{1, \dots, n\}}$ is the joint function of $X_1, \dots, X_n$, and its entropy is written $\operatorname{H}(X_1, \dots, X_n)$. $X_{\emptyset}$ is a function with a single value.

**Entropy given an event.** If $E$ is an event with $P(E) > 0$, then $(\Omega, m(\cdot \mid E))$ is a discrete probability space. The entropy of $X$ regarded as a function on this space is written $\operatorname{H}(X \mid E)$. If $P(Y = y) > 0$, we write $\operatorname{H}(X \mid Y = y)$ for $\operatorname{H}(X \mid \{Y = y\})$. For events $E$ with $P(E) = 0$ we do not define $\operatorname{H}(X \mid E)$.

**Conditional entropy.** The real number $\operatorname{H}(X \mid Y) = \sum_{y \in \operatorname{supp} m_Y} P(Y = y) \operatorname{H}(X \mid Y = y)$ is the **conditional entropy** of $X$ given $Y$. Values $y$ with $P(Y = y) = 0$ do not enter the sum. We write $\operatorname{H}(X \mid Y, Z)$ for $\operatorname{H}(X \mid (Y, Z))$ and $\operatorname{H}(X, Y \mid Z)$ for $\operatorname{H}((X, Y) \mid Z)$.

The following hold.

1. (Given an event) Let $E$ be an event with $P(E) > 0$.
   - (i) If $S_0$ is a nonempty finite subset of $S$ with $P(X \in S_0 \mid E) = 1$, then $0 \le \operatorname{H}(X \mid E) \le \ln |S_0|$ and $\operatorname{H}(X \mid E) = \sum_{x \in S_0} \operatorname{nlog}(P(X = x \mid E))$. We have $\operatorname{H}(X \mid E) = \ln |S_0|$ exactly when $P(X = x \mid E) = 1/|S_0|$ for all $x \in S_0$.
   - (ii) $\operatorname{H}(X \mid E) = 0$ exactly when there is $c \in S$ with $P(X = c \mid E) = 1$.
   - (iii) If $P(E) = 1$, then $\operatorname{H}(X \mid E) = \operatorname{H}(X)$.
2. (Formula in terms of joint probabilities) Let $S_0$, $T_0$ be finite sets with $X(\Omega) \subseteq S_0 \subseteq S$ and $Y(\Omega) \subseteq T_0 \subseteq T$. Write $r(x, y) = P(X = x, Y = y)$ and $D_0 = \{(x, y) \in S_0 \times T_0 : 0 < r(x, y)\}$. Then $P(Y = y) > 0$ for $(x, y) \in D_0$, and $\operatorname{H}(X \mid Y) = -\sum_{(x, y) \in D_0} r(x, y) \ln \frac{r(x, y)}{P(Y = y)}$.
3. (Range) If $S_0$ is a finite set with $X(\Omega) \subseteq S_0 \subseteq S$, then $0 \le \operatorname{H}(X \mid Y) \le \ln |S_0|$. Equality holds on the right exactly when $P(X = x \mid Y = y) = 1/|S_0|$ for all $y \in \operatorname{supp} m_Y$ and $x \in S_0$.
4. (When it is $0$) The following three are equivalent.
   - (i) $\operatorname{H}(X \mid Y) = 0$.
   - (ii) For every $y \in \operatorname{supp} m_Y$ there is $c \in S$ with $P(X = c \mid Y = y) = 1$.
   - (iii) There is a function $\varphi : T \to S$ with $X = \varphi(Y)$ on an event of probability $1$, that is, $P(\{\omega \in \Omega : X(\omega) = \varphi(Y(\omega))\}) = 1$.
5. (Only the joint distribution matters)
   - (i) If $(\Omega', m')$ is a discrete probability space, $X' : \Omega' \to S$ and $Y' : \Omega' \to T$ are functions with finite sets of values, and $(X, Y)$ and $(X', Y')$ have the same distribution, then $\operatorname{H}(X, Y) = \operatorname{H}(X', Y')$ and $\operatorname{H}(X \mid Y) = \operatorname{H}(X' \mid Y')$.
   - (ii) If $S'$, $T'$ are sets and $\varphi : S \to S'$, $\psi : T \to T'$ are functions whose restrictions to $X(\Omega)$ and $Y(\Omega)$ are injective, then $\operatorname{H}(\varphi(X), \psi(Y)) = \operatorname{H}(X, Y)$ and $\operatorname{H}(\varphi(X) \mid \psi(Y)) = \operatorname{H}(X \mid Y)$.
6. (Independence and constants) If $X$ and $Y$ are independent, then $\operatorname{H}(X \mid Y = y) = \operatorname{H}(X)$ for all $y \in \operatorname{supp} m_Y$, and $\operatorname{H}(X \mid Y) = \operatorname{H}(X)$. If there is $c \in T$ with $P(Y = c) = 1$, then also $\operatorname{H}(X \mid Y) = \operatorname{H}(X)$.
7. (Entropy of the rows) Let $S_0 \subseteq S$ and $T_0 \subseteq T$ be nonempty finite sets, $p \in \operatorname{PM}(S_0)$, and $V : S_0 \times T_0 \to \mathbb{R}$ a function with $V(x, \cdot) \in \operatorname{PM}(T_0)$ for all $x \in S_0$, where $V(x, \cdot)$ is the function $T_0 \to \mathbb{R}$ with value $V(x, y)$ at $y$. Put $r(x, y) = p(x)\,V(x, y)$; then $r \in \operatorname{PM}(S_0 \times T_0)$. If $(X, Y)$ follows $(S_0 \times T_0, r)$, then the following hold.
   - (i) $X$ follows $(S_0, p)$.
   - (ii) If $x \in S_0$ and $p(x) > 0$, then $P(Y = y \mid X = x) = V(x, y)$ for all $y \in T_0$, and $\operatorname{H}(Y \mid X = x) = \operatorname{H}(V(x, \cdot))$.
   - (iii) $\operatorname{H}(Y \mid X) = \sum_{x \in S_0} p(x) \operatorname{H}(V(x, \cdot))$. Elements $x$ with $p(x) = 0$ occur on the right, but their terms are $0$.
8. (Order and manner of bundling)
   - (i) $\operatorname{H}(X, Y) = \operatorname{H}(Y, X)$, $\operatorname{H}((X, Y), Z) = \operatorname{H}(X, (Y, Z))$, $\operatorname{H}(X, Y \mid Z) = \operatorname{H}(Y, X \mid Z)$, and $\operatorname{H}(X \mid Y, Z) = \operatorname{H}(X \mid Z, Y)$.
   - (ii) For functions bundled by indices, if $F = G \cup G'$, then $\operatorname{H}(X_F) = \operatorname{H}(X_G, X_{G'})$ and $\operatorname{H}(Z \mid X_F) = \operatorname{H}(Z \mid X_G, X_{G'})$. Also $\operatorname{H}(X_{\{i\}}) = \operatorname{H}(X_i)$, $\operatorname{H}(Z \mid X_{\{i\}}) = \operatorname{H}(Z \mid X_i)$, $\operatorname{H}(X_{\emptyset}) = 0$, and $\operatorname{H}(Z \mid X_{\emptyset}) = \operatorname{H}(Z)$.
   - (iii) For $n = 2$ and $n = 3$, the number $\operatorname{H}(X_1, \dots, X_n)$ defined with functions bundled by indices equals the numbers $\operatorname{H}(X_1, X_2)$ and $\operatorname{H}(X_1, X_2, X_3)$ defined before.
:::

## 직관

$Y$의 값을 들은 뒤에 $X$에 대해 남는 불확실함을 재려고 합니다. $Y = y$라는 소식을 들으면 $X$의 확률분포는 조건부 확률 $P(X = x \mid Y = y)$로 바뀝니다. 이 새 분포의 엔트로피가 $\operatorname{H}(X \mid Y = y)$입니다. 어떤 $y$를 듣게 될지는 미리 알 수 없으므로 $y$의 확률로 평균을 낸 것이 $\operatorname{H}(X \mid Y)$입니다.

$P(Y = y) = 0$이면 조건부 확률이 정해지지 않습니다. 그런 $y$는 들을 일이 없는 소식이므로 평균에서 빼면 됩니다. 정의의 합이 $\operatorname{supp} m_Y$ 위의 합인 것이 이 말입니다.

$\operatorname{H}(X \mid Y)$는 $y$의 함수가 아니라 수 하나입니다. $X$와 $Y$의 역할은 서로 다르고, $\operatorname{H}(X \mid Y)$와 $\operatorname{H}(Y \mid X)$는 다를 수 있습니다. (4)는 이 수가 $0$이라는 것이 "$Y$를 알면 $X$를 안다"는 뜻임을 말합니다. 다만 확률이 $0$인 결과에서는 어긋나도 됩니다.

(7)은 두 단계로 뽑는 상황입니다. 먼저 $p$로 $x$를 뽑고, 그 $x$에 딸린 분포 $V(x, \cdot)$로 $y$를 뽑습니다. $V$의 값을 표로 적으면 $x$마다 한 행이고, $x$를 안 뒤에 $y$에 남은 불확실함은 그 행의 엔트로피입니다.

## 성질의 증명

:::proof
[[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "합의 (3)"처럼, [[random-variable-and-its-distribution|확률변수와 그 분포]]의 번호를 "분포의 (2)"처럼, [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 번호를 "엔트로피의 (3)"처럼, [[bounds-of-entropy|엔트로피의 범위]]의 번호를 "범위의 (5)"처럼 쓴다.

**정의에 쓴 사실.** $m_Y \in \operatorname{PM}(Y(\Omega))$이므로 $\operatorname{supp} m_Y$는 공집합이 아니고, 유한집합의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이다. [[joint-distribution|결합분포와 주변분포]]의 (1)에 의해 $(X, Y)(\Omega) \subseteq X(\Omega) \times Y(\Omega)$이고, 합의 (7)에 의해 오른쪽은 유한집합이므로 왼쪽도 유한집합이다.

$C$를 $X_1(\Omega), \dots, X_n(\Omega)$의 합집합이라 하자. 합의 (5)의 (iv)를 거듭 쓰면 $C$는 유한집합이다. $X_F$의 값은 모두 값이 $C$에 드는 함수이므로 $C^F$의 원소이고, [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $C^F$는 유한집합이다. 따라서 $X_F(\Omega)$는 유한집합이다. 같은 항목의 (1)에 의해 $W^{\emptyset}$은 원소가 하나이므로 $X_{\emptyset}$은 값이 하나뿐이다. [[conditional-probability|조건부 확률]]의 (1)에 의해 $(\Omega, m(\cdot \mid E))$는 이산 확률공간이고, 그 확률은 사건 $G$에서의 값이 $P(G \mid E)$인 함수이다.

**(1)의 증명.** 확률이 $P(\cdot \mid E)$인 이산 확률공간 $(\Omega, m(\cdot \mid E))$에서 생각한다.

(i) $x \in S_0$에서의 값이 $P(X = x \mid E)$인 함수를 $\mu$라 하자. $\mu$의 값은 $0$ 이상이다. 분포의 (1)에 의해 $S_0 - X(\Omega)$에서 $\mu$의 값은 $0$이므로, 분포의 (2)와 합의 (5)의 (iii)에 의해 $\sum_{x \in S_0} \mu(x) = P(X \in S_0 \mid E) = 1$이다. 따라서 $\mu \in \operatorname{PM}(S_0)$이고 $X$는 $(S_0, \mu)$를 따른다. 엔트로피의 (3)의 (i)에 의해 $\operatorname{H}(X \mid E) = \operatorname{H}(\mu)$이고, 이것이 진술의 합이다. 부등식과 등호 조건은 $\mu$에 범위의 (1)과 (2)를 쓴 것이다.

(ii) 범위의 (5)의 (i)이다.

(iii) $G$가 사건이면 [[properties-of-probability|확률의 기본 성질]]의 (1), (2), (4)에 의해 $P(G) = P(G \cap E) + P(G - E)$이고 $0 \le P(G - E) \le P(\Omega - E) = 0$이다. 따라서 $P(G \mid E) = P(G \cap E)/P(E) = P(G)$이다. 두 확률공간에서 $X$는 같은 분포를 가지므로 엔트로피의 (3)의 (ii)에 의해 엔트로피가 같다.

**(2)의 증명.** $r(x, y) \le P(Y = y)$이므로 $(x, y) \in D_0$이면 $P(Y = y) > 0$이다. $S_0 \times T_0$ 위의 함수 $g$를 $D_0$에서 $g(x, y) = -r(x, y) \ln\bigl(r(x, y)/P(Y = y)\bigr)$, 그 밖에서 $g(x, y) = 0$으로 정하자. 합의 (5)의 (iii)과 (7)에 의해 진술의 오른쪽은 $\sum_{y \in T_0} \sum_{x \in S_0} g(x, y)$이다.

$y \in T_0$이고 $P(Y = y) = 0$이면 모든 $x$에서 $r(x, y) = 0$이므로 안쪽 합은 $0$이다. $y \in \operatorname{supp} m_Y$이면 $r(x, y) = P(Y = y)\,P(X = x \mid Y = y)$이다. $r(x, y) > 0$이면
$$
\begin{aligned}
&g(x, y) \\
&= -P(Y = y)\,P(X = x \mid Y = y) \\
&\qquad \cdot \ln P(X = x \mid Y = y) \\
&= P(Y = y) \\
&\qquad \cdot \operatorname{nlog}(P(X = x \mid Y = y))
\end{aligned}
$$
이고, $r(x, y) = 0$이면 $P(X = x \mid Y = y) = 0$이어서 $\operatorname{nlog}$의 값이 $0$이므로 처음과 끝은 이때도 같다. [[conditional-probability|조건부 확률]]의 (2)에 의해 $P(X \in S_0 \mid Y = y) = P(\Omega \mid Y = y) = 1$이므로, (1)의 (i)에 의해 안쪽 합은 $P(Y = y) \operatorname{H}(X \mid Y = y)$이다. $Y(\Omega) \subseteq T_0$이고 $P(Y = y) > 0$인 $y$는 모두 $Y(\Omega)$의 원소이므로, $T_0$ 위에서 더하면 $\operatorname{H}(X \mid Y)$이다.

**(3)의 증명.** $\Omega$가 공집합이 아니므로 $S_0$는 공집합이 아니다. $y \in \operatorname{supp} m_Y$마다 $P(X \in S_0 \mid Y = y) = 1$이므로 (1)의 (i)에 의해 $0 \le \operatorname{H}(X \mid Y = y) \le \ln |S_0|$이다. $P(Y = y)$를 곱해 더하면, $\sum_{y \in \operatorname{supp} m_Y} P(Y = y) = 1$이므로 부등식이 나온다. 또
$$
\begin{aligned}
&\ln |S_0| - \operatorname{H}(X \mid Y) \\
&\quad = \sum_{y \in \operatorname{supp} m_Y} P(Y = y) \\
&\qquad\quad \cdot \bigl(\ln |S_0| - \operatorname{H}(X \mid Y = y)\bigr)
\end{aligned}
$$
이고 모든 항이 $0$ 이상이다. 합의 (5)의 (iii)에 의해 각 항은 합 이하이므로, 합이 $0$인 것은 정확히 모든 항이 $0$일 때이다. $P(Y = y) > 0$이므로 이것은 모든 $y \in \operatorname{supp} m_Y$에서 $\operatorname{H}(X \mid Y = y) = \ln |S_0|$이라는 말이고, (1)의 (i)에 의해 진술의 조건과 같다.

**(4)의 증명.** (i)과 (ii)가 같다는 것. $\operatorname{H}(X \mid Y)$는 $0$ 이상인 항의 합이고 $P(Y = y) > 0$이므로, (3)의 증명과 같은 까닭으로 $\operatorname{H}(X \mid Y) = 0$인 것은 정확히 모든 $y \in \operatorname{supp} m_Y$에서 $\operatorname{H}(X \mid Y = y) = 0$일 때이다. (1)의 (ii)에 의해 이것이 (ii)이다.

(ii)이면 (iii)이라는 것. $y \in \operatorname{supp} m_Y$이면 (ii)의 $c$는 하나뿐이다. 서로 다른 $c$, $c'$이 둘 다 그렇다면 서로소인 두 사건의 확률의 합이 $2$가 되기 때문이다. 이 $c$를 $\varphi(y)$라 하자. $\omega_0 \in \Omega$를 하나 정하고, $\operatorname{supp} m_Y$에 들지 않는 $y \in T$에서는 $\varphi(y) = X(\omega_0)$로 둔다. $G = \{\omega \in \Omega : X(\omega) \ne \varphi(Y(\omega))\}$라 하자. $y \in \operatorname{supp} m_Y$이면 $G \cap \{Y = y\} = \{X \ne \varphi(y)\} \cap \{Y = y\}$이므로 $P(G \mid Y = y) = 1 - P(X = \varphi(y) \mid Y = y) = 0$이다. [[law-of-total-probability|전확률 공식과 곱셈 규칙]]의 (6)을 함수 $Y$에 쓰면 $P(G) = 0$이다.

(iii)이면 (ii)라는 것. $G$를 같은 식으로 정하면 $P(G) = 0$이다. $y \in \operatorname{supp} m_Y$이면 $P(\{X \ne \varphi(y)\} \cap \{Y = y\}) \le P(G) = 0$이므로 $P(X = \varphi(y) \mid Y = y) = 1$이다.

**(5)의 증명.** (i) 첫 등식은 엔트로피의 (3)의 (ii)이다. $S_0 = X(\Omega) \cup X'(\Omega')$, $T_0 = Y(\Omega) \cup Y'(\Omega')$으로 두면 합의 (5)의 (iv)에 의해 유한집합이다. 결합분포의 (1)의 (i)에 의해 두 쌍의 $r(x, y)$가 모든 $(x, y)$에서 같고, 결합분포의 (2)의 (iii)에 의해 $Y$와 $Y'$은 같은 분포를 갖는다. 그러므로 (2)의 식의 오른쪽이 두 쌍에서 같다.

(ii) $(x, y)$를 $(\varphi(x), \psi(y))$로 보내는 함수는 $X(\Omega) \times Y(\Omega)$에서 단사이고 $(X, Y)$와 합성하면 $(\varphi(X), \psi(Y))$이다. 엔트로피의 (4)에 의해 첫 등식이 성립한다. $y \in Y(\Omega)$이면 $\psi$의 제한이 단사이므로 $\{\psi(Y) = \psi(y)\} = \{Y = y\}$이다. 따라서 $\psi$는 $\operatorname{supp} m_Y$에서 $\operatorname{supp} m_{\psi(Y)}$로의 전단사를 주고, $y \in \operatorname{supp} m_Y$이면 엔트로피의 (4)를 $(\Omega, m(\cdot \mid \{Y = y\}))$에서 쓴
$$
\begin{aligned}
&\operatorname{H}(\varphi(X) \mid \psi(Y) = \psi(y)) \\
&\quad = \operatorname{H}(\varphi(X) \mid Y = y) \\
&\quad = \operatorname{H}(X \mid Y = y)
\end{aligned}
$$
가 성립한다. $P(Y = y) = P(\psi(Y) = \psi(y))$를 곱해 더하면 합의 (3)에 의해 둘째 등식이 나온다.

**(6)의 증명.** $X$와 $Y$가 독립이고 $y \in \operatorname{supp} m_Y$이면 모든 $x \in S$에서 $P(X = x \mid Y = y) = P(X = x)$이다. 그러므로 $X$는 $(\Omega, m(\cdot \mid \{Y = y\}))$와 $(\Omega, m)$에서 같은 분포를 갖고, 엔트로피의 (3)의 (ii)에 의해 $\operatorname{H}(X \mid Y = y) = \operatorname{H}(X)$이다. $P(Y = y)$의 합이 $1$이므로 $\operatorname{H}(X \mid Y) = \operatorname{H}(X)$이다. $P(Y = c) = 1$이면 다른 $y$의 확률은 $0$이므로 $\operatorname{supp} m_Y = \{c\}$이고, (1)의 (iii)에 의해 $\operatorname{H}(X \mid Y) = \operatorname{H}(X \mid Y = c) = \operatorname{H}(X)$이다.

**(7)의 증명.** $r$의 값은 $0$ 이상이고 합의 (7)과 (4)에 의해
$$
\begin{aligned}
&\sum_{(x, y) \in S_0 \times T_0} r(x, y) \\
&\quad = \sum_{x \in S_0} p(x) \sum_{y \in T_0} V(x, y) = 1
\end{aligned}
$$
이므로 $r \in \operatorname{PM}(S_0 \times T_0)$이다.

(i) $x \in S$이면 $\{X = x\} = \{(X, Y) \in \{x\} \times T\}$이다. $x \in S_0$이면 분포의 (3)의 (ii)에 의해
$$
P(X = x) = \sum_{y \in T_0} r(x, y) = p(x)
$$
이다. $x \in S - S_0$이면 같은 (ii)에 의해 $P(X = x) = 0$이다.

(ii) $P(X = x) = p(x) > 0$이고 $P(X = x, Y = y) = r(x, y) = p(x)\,V(x, y)$이므로 $P(Y = y \mid X = x) = V(x, y)$이다. 곧 $(\Omega, m(\cdot \mid \{X = x\}))$에서 $Y$는 $(T_0, V(x, \cdot))$를 따르고, 엔트로피의 (3)의 (i)에 의해 $\operatorname{H}(Y \mid X = x) = \operatorname{H}(V(x, \cdot))$이다.

(iii) (i)에 의해 $\operatorname{supp} m_X = \{x \in S_0 : 0 < p(x)\}$이다. 이 집합 위에서 (ii)를 더하고, $p(x) = 0$인 $x$의 항은 $0$이므로 합의 (5)의 (iii)을 쓴다.

**(8)의 증명.** (i) $(x, y)$를 $(y, x)$로, $((x, y), z)$를 $(x, (y, z))$로 보내는 함수는 단사이다. 앞의 두 등식은 엔트로피의 (4)이고, 뒤의 두 등식은 (5)의 (ii)이다(바꾸지 않는 쪽의 함수는 항등함수로 둔다).

(ii) $F = G \cup G'$이면 $h \in W^F$를 $(h|_G, h|_{G'})$으로 보내는 함수 $W^F \to W^G \times W^{G'}$은 단사이다. $F$의 원소는 $G$나 $G'$에 들어 두 제한이 $h$의 모든 값을 정하기 때문이다. $h \in W^{\{i\}}$을 $h(i)$로 보내는 함수도 단사이다. 이 두 함수를 $X_F$, $X_{\{i\}}$과 합성하면 $(X_G, X_{G'})$, $X_i$이므로 엔트로피의 (4)와 (5)의 (ii)에서 앞의 네 등식이 나온다. $X_{\emptyset}$은 상수이므로 범위의 (5)의 (i)에 의해 $\operatorname{H}(X_{\emptyset}) = 0$이고 (6)에 의해 $\operatorname{H}(Z \mid X_{\emptyset}) = \operatorname{H}(Z)$이다.

(iii) $h$를 $(h(1), h(2))$로 보내는 함수 $W^{\{1, 2\}} \to W \times W$와, $h$를 $(h(1), (h(2), h(3)))$으로 보내는 함수 $W^{\{1, 2, 3\}} \to W \times (W \times W)$는 단사이다. 엔트로피의 (4)를 쓴다.
:::

## 예시와 반례

:::example[주사위의 눈과 홀짝]
공정한 주사위의 눈을 $X$, 눈의 홀짝을 $Y$라 합시다. $Y$가 "홀"이면 $X$는 $1$, $3$, $5$를 $1/3$씩의 확률로 갖고, "짝"이어도 마찬가지로 세 값을 고르게 갖습니다. 그래서 두 조건 모두에서 엔트로피가 $\ln 3$이고 $\operatorname{H}(X \mid Y) = \ln 3$입니다. 아무것도 모를 때의 $\operatorname{H}(X) = \ln 6$보다 $\ln 2$만큼 작습니다. 거꾸로 눈을 알면 홀짝을 알기 때문에 (4)에 의해 $\operatorname{H}(Y \mid X) = 0$입니다.
:::

:::example[두 단계로 뽑기]
$S_0 = \{1, 2\}$, $T_0 = \{1, 2, 3\}$이고 $p = (2/3, 1/3)$, $V(1, \cdot) = (1/2, 1/2, 0)$, $V(2, \cdot) = (0, 0, 1)$이라 합시다. 두 행의 엔트로피는 $\ln 2$와 $0$이므로 (7)에 의해 $\operatorname{H}(Y \mid X) = \frac{2}{3}\ln 2 \approx 0.4621$입니다. $Y$의 값은 $1$, $2$, $3$이 $1/3$씩이어서 $\operatorname{H}(Y) = \ln 3$입니다. $Y$를 알면 $X$가 정해지므로 $\operatorname{H}(X \mid Y) = 0$입니다.
:::

:::example[확률이 0 인 조건]
$\Omega = \{1, 2, 3\}$이고 $m = (1/2, 1/2, 0)$이라 합시다. $X(\omega) = \omega$이고 $Y(1) = Y(2) = 0$, $Y(3) = 1$입니다. $1$은 $Y$의 값이지만 $P(Y = 1) = 0$이므로 $\operatorname{H}(X \mid Y = 1)$은 정해지지 않습니다. 합에는 $y = 0$만 들어가고 $\operatorname{H}(X \mid Y) = 1 \cdot \ln 2 = \ln 2$입니다.
:::

:::counterexample[소식을 듣고 엔트로피가 커지는 경우]
$X$와 $Y$의 값이 $0$, $1$이고 $P(X = 0, Y = 0) = 4/5$, $P(X = 0, Y = 1) = P(X = 1, Y = 1) = 1/10$, $P(X = 1, Y = 0) = 0$이라 합시다. $P(X = 1) = 1/10$이므로 [[binary-entropy-function|이진 엔트로피 함수]]로 $\operatorname{H}(X) = \operatorname{h}(1/10) \approx 0.3251$입니다. 그런데 $Y = 1$이라는 소식을 들으면 $X$의 두 값이 반반이 되어 $\operatorname{H}(X \mid Y = 1) = \ln 2 \approx 0.6931$로 커집니다. $Y = 0$이면 $X = 0$이 확실하므로 $\operatorname{H}(X \mid Y = 0) = 0$이고, 평균은
$$
\operatorname{H}(X \mid Y) = \tfrac{1}{5}\ln 2 \approx 0.1386
$$
입니다. 소식 하나하나에서는 불확실함이 늘 수 있고, 이 예에서도 평균은 줄었습니다.
:::

## 확인 질문

:::check[$\operatorname{H}(X \mid X)$는 얼마인가?]
$0$입니다. (4)의 (iii)에서 $\varphi$를 항등함수로 두면 됩니다. $X$의 값을 들으면 $X$에 대해 더 알 것이 없습니다.
:::

:::check[$\operatorname{H}(X \mid Y) = 0$이면 모든 $\omega$에서 $X(\omega)$가 $Y(\omega)$로 정해지는가?]
그렇지 않을 수 있습니다. $\Omega = \{1, 2\}$, $m = (1, 0)$이고 $X(\omega) = \omega$이며 $Y$가 상수라 합시다. $P(X = 1) = 1$이므로 $\operatorname{H}(X \mid Y) = 0$이지만, $Y(1) = Y(2)$이고 $X(1) \ne X(2)$입니다. (4)의 (iii)이 "확률이 $1$인 사건 위에서"라고 말하는 까닭입니다.
:::

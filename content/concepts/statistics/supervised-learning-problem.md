---
title: 학습 문제와 위험
title_en: The Supervised Learning Problem and Risk
aliases: [지도학습, 자료분포, 가설류, 일반화 오차, 영일 손실, 손실함수, 실현가능, supervised learning, data distribution, hypothesis class, generalization error, zero-one loss, risk, realizable]
kind: definition
field: statistics
msc: ["68Q32", "62C05"]
level: undergrad
summary: "입력과 라벨의 짝 위에 확률이 정해져 있을 때 입력에서 라벨을 맞히는 함수를 가설이라 하고, 틀릴 확률을 그 위험이라 한다. 가산집합 위의 자료분포, 손실함수와 위험, 실현가능, 표본의 확률을 정의하고 라벨 바꾸기와 표본 나누기의 성질을 증명한다."
requires: [discrete-probability-space, expectation, product-probability-space, number-of-functions, upper-bound-and-supremum, linearity-of-expectation, operations-on-countable-sets, sum-of-nonnegative-terms-over-a-set, finite-product-of-reals, properties-of-probability, independent-random-variables, expectation-from-distribution, absolutely-summable-function]
sources:
  - ref: liang-statistical-learning-theory
    loc: "3.2절 Formal setup, Definition 4, p. 47–48"
    checked: original
    note: "손실이 있는 학습 문제와 기대 위험을 정의한다. 출처의 분포는 X × Y 위의 분포이고, 이 항목은 가산집합 위의 확률 질량 함수로 좁힌다. 출처의 손실은 자료점을 앞에, 가설을 뒤에 적는다."
  - ref: hazan-online-convex-optimization
    loc: "9.1절 Statistical Learning Theory, p. 147–148; 9.1.4절 Defining generalization and learnability, p. 152"
    checked: original
    note: "라벨이 이산일 때의 일반화 오차를 h(x) 가 y 와 다를 확률로 정하고, 이어서 손실함수가 있는 꼴로 넓힌다. p. 152 의 realizability assumption 은 이 항목의 실현가능이다."
  - ref: ma-machine-learning-theory-notes
    loc: "1.1절 Supervised learning, 식 (1.1), p. 6–7"
    checked: original
    note: "입력과 라벨의 짝의 분포, 0 이상인 손실함수, 손실의 기댓값인 위험, 0–1 손실, 가설류를 차례로 정한다. 출처의 손실함수는 예측한 라벨과 참 라벨의 함수이고, 이 항목의 손실함수는 가설과 자료점의 함수이다."
  - ref: shashua-introduction-to-machine-learning
    loc: "7.1절 The Formal Model, p. 70"
    checked: original
    note: "실현가능한 경우에는 X 위의 분포와 정답 함수로, 그렇지 않은 경우에는 X × Y 위의 분포로 문제를 정하고 오차를 틀릴 확률로 정한다. 이 항목은 두 경우를 모두 X × Y 위의 분포로 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
이산 확률공간 $(T, \mu)$와 그 확률은 [[discrete-probability-space|이산 확률공간]]의 것이고, 기댓값은 [[expectation|기댓값]], 곱 확률공간은 [[product-probability-space|곱 확률공간]]의 것이다. 함수 전체의 집합 $Y^X$는 [[number-of-functions|함수의 개수]]의 것이고, 상한과 하한은 [[upper-bound-and-supremum|상계와 상한]]의 것이다.

$X$와 $Y$는 공집합이 아닌 집합이다. $X$의 원소를 **입력**, $Y$의 원소를 **라벨**(label)이라 하고, $Z = X \times Y$의 원소를 **자료점**이라 한다. $X$와 $Y$는 가산이 아니어도 된다.

**자료분포.** $T \subseteq Z$인 이산 확률공간 $(T, \mu)$를 $Z$ 위의 **자료분포**(data distribution)라 하고 줄여서 $\mu$로 쓴다. 이산 확률공간의 정의에 의해 $T$는 가산집합이다. $z \in Z - T$이면 $\mu(z) = 0$으로 쓴다. $B \subseteq Z$이면 $(T, \mu)$에서의 사건 $B \cap T$의 확률을 $P_\mu(B)$로 쓴다. 함수 $g : Z \to \mathbb{R}$의 $T$로의 제한이 $0$ 이상이거나 유계이면 $(T, \mu)$ 위의 확률변수로서의 그 기댓값을 $\mathbb{E}_\mu(g)$로 쓴다.

**가설.** 함수 $h : X \to Y$를 **가설**(hypothesis)이라 하고, $Y^X$의 부분집합을 **가설류**(hypothesis class)라 한다.

**위험.** $W$를 공집합이 아닌 집합이라 하자. 함수 $\ell : W \times Z \to [0, \infty)$를 $W$의 **손실함수**(loss function)라 하고, $w \in W$에 대하여 $z$에서의 값이 $\ell(w, z)$인 함수 $Z \to [0, \infty)$의 기댓값
$$
\operatorname{risk}_\mu^{\ell}(w) = \mathbb{E}_\mu(\ell(w, \cdot))
$$
를 $w$의 $\ell$에 관한 **위험**(risk)이라 한다. 이것은 $[0, \infty]$의 원소이다. $W = Y^X$이고 $\ell(h, (x, y))$가 $h(x) \ne y$이면 $1$, $h(x) = y$이면 $0$인 손실함수를 **0–1 손실**이라 한다. 가설 $h$에 대하여 손실을 밝히지 않고 **위험**이라 하면 0–1 손실에 관한 것이고
$$
\begin{aligned}
&\operatorname{risk}_\mu(h) \\
&\quad = P_\mu(\{(x, y) \in Z : h(x) \ne y\})
\end{aligned}
$$
로 쓴다.

**실현가능.** $\mathcal{H}$가 가설류일 때, $\operatorname{risk}_\mu(h) = 0$인 $h \in \mathcal{H}$가 있으면, 그리고 그때에만 $\mu$가 $\mathcal{H}$로 **실현가능하다**(realizable)고 한다.

**표본.** $n$을 자연수라 하자. $\{1, \dots, n\}$에서 $Z$로의 함수 전체의 집합을 $Z^n$으로 쓰고, $s \in Z^n$을 길이 $n$인 **표본**(sample)이라 한다. $s(i) = z_i = (x_i, y_i)$일 때 $s = (z_1, \dots, z_n)$으로 쓴다. $T^n$은 모든 값이 $T$에 드는 $s \in Z^n$ 전체의 집합이다. $(T, \mu)$ $n$개의 곱 확률공간을 $(T^n, \mu^n)$으로 쓴다. 곧 $s \in T^n$이면 $\mu^n(s) = \mu(z_1) \cdots \mu(z_n)$이다. $A \subseteq Z^n$이면 사건 $A \cap T^n$의 확률을 $P_{\mu^n}(A)$로, $T^n$ 위에서 $0$ 이상이거나 유계인 $g : Z^n \to \mathbb{R}$의 기댓값을 $\mathbb{E}_{\mu^n}(g)$로 쓴다. 기댓값과 확률은 표본공간 위의 값만으로 정해지므로, $T$나 $T^n$ 위에서만 정해진 함수에도 같은 기호를 쓴다. 표본에 관한 조건을 괄호 안에 적으면 그 조건을 만족하는 $s \in Z^n$ 전체의 집합을 뜻한다. $s \in Z^k$와 $t \in Z^l$을 이어 붙인 $Z^{k+l}$의 원소를 $(s, t)$로 쓴다.

다음이 성립한다. $\mu$는 $Z$ 위의 자료분포, $T$는 그 표본공간, $h$는 가설, $n$은 자연수이다.

1. (값의 범위) $0 \le \operatorname{risk}_\mu(h) \le 1$이고, $\operatorname{risk}_\mu(h)$는 0–1 손실 $\ell$에 대한 $\operatorname{risk}_\mu^{\ell}(h)$와 같다. $W$의 손실함수 $\ell$과 $w \in W$, 실수 $M$이 모든 $z \in T$에서 $\ell(w, z) \le M$을 만족하면 $\operatorname{risk}_\mu^{\ell}(w) \le M$이다.
2. (위험이 $0$인 가설) $\operatorname{risk}_\mu(h) = 0$인 것은 정확히 $\mu(x, y) > 0$인 모든 $(x, y) \in T$에서 $h(x) = y$일 때이다.
3. (라벨 바꾸기) $\beta : Y \to Y'$이 전단사라 하자. $Z' = X \times Y'$이고 $\hat\beta : Z \to Z'$은 $\hat\beta(x, y) = (x, \beta(y))$인 전단사이다. $T' = \hat\beta(T)$와 $\mu'(\hat\beta(z)) = \mu(z)$로 $Z'$ 위의 자료분포 $\mu'$이 정해지고, $Z'$ 위의 모든 자료분포는 꼭 하나의 $\mu$에서 이렇게 나온다. 이때 다음이 성립한다.
   - (i) $\operatorname{risk}_{\mu'}(\beta \circ h) = \operatorname{risk}_\mu(h)$이다.
   - (ii) $A \subseteq Z^n$이고 $A' = \{\hat\beta \circ s : s \in A\}$이면 $P_{\mu'^n}(A') = P_{\mu^n}(A)$이다.
   - (iii) $\mathcal{H}$가 가설류이고 $\mathcal{H}' = \{\beta \circ h : h \in \mathcal{H}\}$이면, $\mu'$이 $\mathcal{H}'$으로 실현가능한 것은 정확히 $\mu$가 $\mathcal{H}$로 실현가능할 때이다.

   특히 $\beta(y) = 2y - 1$은 라벨 $\{0, 1\}$을 $\{-1, 1\}$로 바꾼다.
4. (실현가능한 자료분포)
   - (i) $\mu$가 $\mathcal{H}$로 실현가능하면 $\inf_{h \in \mathcal{H}} \operatorname{risk}_\mu(h) = 0$이다.
   - (ii) $\operatorname{risk}_\mu(h) = 0$이면 $P_{\mu^n}(\text{모든 } i \text{에서 } h(x_i) = y_i) = 1$이다.
   - (iii) $\mu$가 $Y^X$로 실현가능한 것은 정확히 $x \in X$마다 $\mu(x, y) > 0$인 $y \in Y$가 많아야 하나일 때이다.
5. (표본의 확률)
   - (i) $s$에서의 값이 $z_i$인 좌표 함수 $T^n \to Z$($1 \le i \le n$)는 서로 독립이고 모두 $(T, \mu)$를 따른다.
   - (ii) $g : Z \to \mathbb{R}$가 $T$ 위에서 $0$ 이상이거나 유계이면, $1 \le i \le n$인 $i$마다 $s$에서의 값이 $g(z_i)$인 함수의 기댓값은 $\mathbb{E}_\mu(g)$이다.
   - (iii) (나누어 평균하기) $n = k + l$($k$, $l$은 자연수)이고 $g : Z^n \to \mathbb{R}$가 $T^n$ 위에서 유계라 하자. $s \in T^k$에서의 값이 $\mathbb{E}_{\mu^l}(g(s, \cdot))$인 함수를 $g_1$, $t \in T^l$에서의 값이 $\mathbb{E}_{\mu^k}(g(\cdot, t))$인 함수를 $g_2$라 하면
     $$
     \begin{aligned}
     \mathbb{E}_{\mu^n}(g) &= \mathbb{E}_{\mu^k}(g_1) \\
     &= \mathbb{E}_{\mu^l}(g_2)
     \end{aligned}
     $$
     이다.
   - (iv) (순서 바꾸기) $\pi : \{1, \dots, n\} \to \{1, \dots, n\}$이 전단사이고 $g : Z^n \to \mathbb{R}$가 $T^n$ 위에서 유계이면, $s$에서의 값이 $g(s \circ \pi)$인 함수의 기댓값은 $\mathbb{E}_{\mu^n}(g)$이다.
:::

:::english
Discrete probability spaces $(T, \mu)$, expectations, product probability spaces, the set $Y^X$ of all functions, suprema and infima are as defined earlier.

Let $X$ and $Y$ be nonempty sets. Elements of $X$ are **inputs**, elements of $Y$ are **labels**, and elements of $Z = X \times Y$ are **data points**. Neither $X$ nor $Y$ needs to be countable.

**Data distributions.** A discrete probability space $(T, \mu)$ with $T \subseteq Z$ is called a **data distribution** on $Z$, written $\mu$ for short. By the definition of a discrete probability space, $T$ is countable. For $z \in Z - T$ we write $\mu(z) = 0$. For $B \subseteq Z$, $P_\mu(B)$ denotes the probability of the event $B \cap T$ in $(T, \mu)$. If the restriction to $T$ of a function $g : Z \to \mathbb{R}$ is nonnegative or bounded, $\mathbb{E}_\mu(g)$ denotes its expectation as a random variable on $(T, \mu)$.

**Hypotheses.** A function $h : X \to Y$ is a **hypothesis**, and a subset of $Y^X$ is a **hypothesis class**.

**Risk.** Let $W$ be a nonempty set. A function $\ell : W \times Z \to [0, \infty)$ is a **loss function** on $W$. For $w \in W$, the expectation
$$
\operatorname{risk}_\mu^{\ell}(w) = \mathbb{E}_\mu(\ell(w, \cdot))
$$
of the function $Z \to [0, \infty)$ whose value at $z$ is $\ell(w, z)$ is the **risk** of $w$ with respect to $\ell$. It is an element of $[0, \infty]$. The loss function with $W = Y^X$ for which $\ell(h, (x, y))$ is $1$ if $h(x) \ne y$ and $0$ if $h(x) = y$ is the **0–1 loss**. For a hypothesis $h$, **risk** without mention of a loss refers to the 0–1 loss and is written
$$
\begin{aligned}
&\operatorname{risk}_\mu(h) \\
&\quad = P_\mu(\{(x, y) \in Z : h(x) \ne y\}) .
\end{aligned}
$$

**Realizability.** For a hypothesis class $\mathcal{H}$, $\mu$ is **realizable** by $\mathcal{H}$ if and only if there is $h \in \mathcal{H}$ with $\operatorname{risk}_\mu(h) = 0$.

**Samples.** Let $n$ be a natural number. $Z^n$ denotes the set of all functions from $\{1, \dots, n\}$ to $Z$, and $s \in Z^n$ is a **sample** of length $n$. If $s(i) = z_i = (x_i, y_i)$ we write $s = (z_1, \dots, z_n)$. $T^n$ is the set of all $s \in Z^n$ whose values lie in $T$. The product of $n$ copies of $(T, \mu)$ is written $(T^n, \mu^n)$; thus $\mu^n(s) = \mu(z_1) \cdots \mu(z_n)$ for $s \in T^n$. For $A \subseteq Z^n$, $P_{\mu^n}(A)$ is the probability of the event $A \cap T^n$, and $\mathbb{E}_{\mu^n}(g)$ is the expectation of a function $g : Z^n \to \mathbb{R}$ that is nonnegative or bounded on $T^n$. Since expectations and probabilities depend only on values on the sample space, the same symbols are used for functions defined only on $T$ or $T^n$. A condition on samples written in the brackets stands for the set of all $s \in Z^n$ satisfying it. The element of $Z^{k+l}$ obtained by joining $s \in Z^k$ and $t \in Z^l$ is written $(s, t)$.

The following hold. Here $\mu$ is a data distribution on $Z$ with sample space $T$, $h$ is a hypothesis and $n$ is a natural number.

1. (Range) $0 \le \operatorname{risk}_\mu(h) \le 1$, and $\operatorname{risk}_\mu(h)$ equals $\operatorname{risk}_\mu^{\ell}(h)$ for the 0–1 loss $\ell$. If a loss function $\ell$ on $W$, $w \in W$ and a real number $M$ satisfy $\ell(w, z) \le M$ for all $z \in T$, then $\operatorname{risk}_\mu^{\ell}(w) \le M$.
2. (Zero risk) $\operatorname{risk}_\mu(h) = 0$ if and only if $h(x) = y$ for every $(x, y) \in T$ with $\mu(x, y) > 0$.
3. (Relabelling) Let $\beta : Y \to Y'$ be a bijection, $Z' = X \times Y'$, and let $\hat\beta : Z \to Z'$ be the bijection $\hat\beta(x, y) = (x, \beta(y))$. Then $T' = \hat\beta(T)$ and $\mu'(\hat\beta(z)) = \mu(z)$ define a data distribution $\mu'$ on $Z'$, and every data distribution on $Z'$ arises in this way from exactly one $\mu$. Moreover:
   - (i) $\operatorname{risk}_{\mu'}(\beta \circ h) = \operatorname{risk}_\mu(h)$.
   - (ii) If $A \subseteq Z^n$ and $A' = \{\hat\beta \circ s : s \in A\}$, then $P_{\mu'^n}(A') = P_{\mu^n}(A)$.
   - (iii) If $\mathcal{H}$ is a hypothesis class and $\mathcal{H}' = \{\beta \circ h : h \in \mathcal{H}\}$, then $\mu'$ is realizable by $\mathcal{H}'$ if and only if $\mu$ is realizable by $\mathcal{H}$.

   In particular $\beta(y) = 2y - 1$ turns the labels $\{0, 1\}$ into $\{-1, 1\}$.
4. (Realizable data distributions)
   - (i) If $\mu$ is realizable by $\mathcal{H}$, then $\inf_{h \in \mathcal{H}} \operatorname{risk}_\mu(h) = 0$.
   - (ii) If $\operatorname{risk}_\mu(h) = 0$, then $P_{\mu^n}(h(x_i) = y_i \text{ for all } i) = 1$.
   - (iii) $\mu$ is realizable by $Y^X$ if and only if for each $x \in X$ there is at most one $y \in Y$ with $\mu(x, y) > 0$.
5. (Probability of samples)
   - (i) The coordinate functions $T^n \to Z$ whose value at $s$ is $z_i$ ($1 \le i \le n$) are mutually independent and all follow $(T, \mu)$.
   - (ii) If $g : Z \to \mathbb{R}$ is nonnegative or bounded on $T$, then for each $i$ with $1 \le i \le n$ the function whose value at $s$ is $g(z_i)$ has expectation $\mathbb{E}_\mu(g)$.
   - (iii) (Averaging in two steps) Let $n = k + l$ with $k$, $l$ natural numbers, and let $g : Z^n \to \mathbb{R}$ be bounded on $T^n$. If $g_1$ is the function whose value at $s \in T^k$ is $\mathbb{E}_{\mu^l}(g(s, \cdot))$ and $g_2$ the function whose value at $t \in T^l$ is $\mathbb{E}_{\mu^k}(g(\cdot, t))$, then
     $$
     \begin{aligned}
     \mathbb{E}_{\mu^n}(g) &= \mathbb{E}_{\mu^k}(g_1) \\
     &= \mathbb{E}_{\mu^l}(g_2) .
     \end{aligned}
     $$
   - (iv) (Reordering) If $\pi : \{1, \dots, n\} \to \{1, \dots, n\}$ is a bijection and $g : Z^n \to \mathbb{R}$ is bounded on $T^n$, then the function whose value at $s$ is $g(s \circ \pi)$ has expectation $\mathbb{E}_{\mu^n}(g)$.
:::

## 직관

받은 편지가 스팸인지 아닌지를 가리는 규칙을 만들고 싶다고 합시다. 편지가 입력이고 "스팸", "정상"이 라벨입니다. 규칙은 편지마다 라벨 하나를 내놓는 함수, 곧 가설입니다. 어떤 규칙이 좋은지는 앞으로 올 편지에서 얼마나 자주 틀리는지로 정합니다. 앞으로 올 편지의 확률이 자료분포 $\mu$이고, 틀릴 확률이 위험입니다.

자료분포는 입력의 분포만 말하지 않고 입력과 라벨의 짝의 분포를 말합니다. 그래서 같은 입력에 서로 다른 라벨이 저마다 양의 확률로 붙는 경우도 다룰 수 있습니다. 그런 입력이 있으면 어떤 가설도 위험이 $0$일 수 없습니다. 실현가능하다는 것은 그런 일이 없고, 게다가 정답이 미리 정해 둔 가설류 안에 있다는 가정입니다.

배우는 사람은 $\mu$를 모릅니다. 대신 $\mu$에서 서로 독립으로 뽑은 자료점 $n$개, 곧 표본을 봅니다. 뒤의 정리들은 모두 표본을 보고 고른 가설의 위험이 얼마나 작은지를 묻습니다. (5)는 그때 되풀이해 쓰는 계산입니다. 표본을 앞뒤로 나누어 한쪽씩 평균하거나, 표본의 순서를 바꾸어도 기댓값은 그대로입니다.

같은 말이 다른 강의에서는 다른 뜻으로 쓰입니다. [[bayes-and-minimax-estimators|베이즈 추정량과 최소최대 추정량]]의 위험은 모수를 어림하는 추정량의 제곱오차의 평균이고, 여기의 위험은 라벨을 맞히는 함수의 손실의 평균입니다. 통계적 검정의 귀무가설과 대립가설은 모수에 관한 말이지만 여기의 가설은 $X$에서 $Y$로의 함수입니다.

## 성질의 증명

:::proof
**(1)** $B = \{(x, y) \in Z : h(x) \ne y\}$라 하면 0–1 손실의 $\ell(h, \cdot)$은 $B$의 원소에서 $1$, 그 밖에서 $0$이므로 $T$로 제한하면 $B \cap T$의 지시확률변수이다. [[expectation|기댓값]]의 (4)에 의해 $\operatorname{risk}_\mu^{\ell}(h) = P_\mu(B) = \operatorname{risk}_\mu(h)$이고, 확률은 $0$ 이상 $1$ 이하이다. $T$ 위에서 $0 \le \ell(w, \cdot) \le M$이면 [[linearity-of-expectation|기댓값의 선형성]]의 (3)의 (ii)와 상수의 기댓값에 의해 $\operatorname{risk}_\mu^{\ell}(w) \le M$이다.

**(2)** [[discrete-probability-space|이산 확률공간]]의 (2)에 의해 $P_\mu(B) = 0$인 것은 정확히 모든 $z \in B \cap T$에서 $\mu(z) = 0$일 때이다. 이것은 $\mu(z) > 0$인 $z \in T$가 $B$에 들지 않는다는 것과 같다.

**(3)** $\hat\beta$는 전단사이고, 그 역은 $(x, y')$을 $(x, \beta^{-1}(y'))$으로 보낸다. 가산집합의 상 $T' = \hat\beta(T)$는 가산이고([[operations-on-countable-sets|가산집합의 연산]]의 (2)의 (i)), $\hat\beta$의 제한 $T \to T'$은 전단사이다. [[sum-of-nonnegative-terms-over-a-set]]의 (7)에 의해 $\sum_{z' \in T'} \mu'(z') = \sum_{z \in T} \mu(z) = 1$이므로 $(T', \mu')$은 자료분포이다. 같은 일을 $\beta^{-1}$로 하면 $Z'$ 위의 자료분포에서 $Z$ 위의 자료분포로 돌아오고, 두 대응은 서로의 역이다.

$\beta$는 단사이므로 $h(x) \ne y$인 것은 정확히 $\beta(h(x)) \ne \beta(y)$일 때이다. 그래서 $\hat\beta$는 $\{(x, y) : h(x) \ne y\}$를 $\{(x, y') : (\beta \circ h)(x) \ne y'\}$ 위로 옮기고, 다시 (7)에 의해 두 집합의 확률이 같다. 이것이 (i)이다. $s$를 $\hat\beta \circ s$로 보내는 $T^n \to T'^n$은 $\hat\beta^{-1}$을 합성하는 것을 역으로 갖는 전단사이고, $\mu'^n(\hat\beta \circ s) = \mu(z_1) \cdots \mu(z_n) = \mu^n(s)$이므로 같은 방법으로 (ii)를 얻는다. (iii)은 (i)과, $\mathcal{H}'$의 원소가 $h \in \mathcal{H}$에 대한 $\beta \circ h$ 전체라는 것에서 나온다. $\beta(0) = -1$, $\beta(1) = 1$이므로 마지막 문장이 성립한다.

**(4)** (i) 위험은 $0$ 이상이고 $0$인 것이 있으므로 $0$이 최솟값이고, 최솟값은 하한이다. (ii) $\mu^n(s) > 0$인 $s \in T^n$에서는 [[finite-product-of-reals|실수의 유한 곱]]의 (5)에 의해 모든 $\mu(z_i)$가 $0$이 아니므로 양수이고, (2)에 의해 모든 $i$에서 $h(x_i) = y_i$이다. 따라서 이 조건을 어기는 $s \in T^n$에서는 $\mu^n(s) = 0$이고, [[properties-of-probability|확률의 기본 성질]]의 (9)에 의해 확률은 $1$이다. (iii) $h \in Y^X$의 위험이 $0$이면 (2)에 의해 $\mu(x, y) > 0$일 때 $y = h(x)$이므로 그런 $y$는 많아야 하나이다. 거꾸로 많아야 하나라고 하자. $Y$의 원소 $y_0$을 하나 정하고, $\mu(x, y) > 0$인 $y$가 있으면 꼭 하나인 그 $y$를, 없으면 $y_0$을 $h(x)$로 정하면 (2)에 의해 $\operatorname{risk}_\mu(h) = 0$이다.

**(5)** (i)은 [[independent-random-variables|독립인 확률변수]]의 (6)의 (i)이다. (ii) 좌표 함수는 $(T, \mu)$를 따르고 그 값은 모두 $T$에 들므로, [[expectation-from-distribution|분포로 구하는 기댓값]]의 (4)에 의해 $\sum_{z \in T} g(z)\,\mu(z) = \mathbb{E}_\mu(g)$가 구하는 기댓값이다. $g$가 $T$ 위에서 유계이면 [[linearity-of-expectation|기댓값의 선형성]]의 (4)에 의해 기댓값이 있다.

(iii) $(s, t) \in T^k \times T^l$에 이어 붙인 표본을 대응시키는 $T^k \times T^l \to T^n$은 처음 $k$개와 나머지 $l$개로 나누는 것을 역으로 갖는 전단사이다. 실수의 유한 곱의 (2)에 의해 $\mu^n((s, t)) = \mu^k(s)\,\mu^l(t)$이다. $T^n$ 위에서 $|g| \le C$라 하자. $s \in T^k$를 정하면 $|g(s, \cdot)| \le C$이므로 $g_1$이 정해지고 $|g_1| \le C$이며, $g_2$도 그렇다. $(s, t)$에서의 값이 $g(s, t)\,\mu^k(s)\,\mu^l(t)$인 함수는 $C\mu^k(s)\,\mu^l(t)$로 눌리므로 절대합가능하고, [[absolutely-summable-function|절대합가능한 함수와 그 합]]의 (6)과 (8)에 의해
$$
\begin{aligned}
&\mathbb{E}_{\mu^n}(g) \\
&\quad = \sum_{s \in T^k} \sum_{t \in T^l} g(s, t)\,\mu^k(s)\,\mu^l(t) \\
&\quad = \sum_{s \in T^k} g_1(s)\,\mu^k(s) \\
&\quad = \mathbb{E}_{\mu^k}(g_1)
\end{aligned}
$$
이다. 더하는 순서를 바꾸면 $\mathbb{E}_{\mu^l}(g_2)$가 된다.

(iv) 먼저 길이 $n$인 실수의 열 $a_1, \dots, a_n$의 곱이 $a_{\pi(1)}, \dots, a_{\pi(n)}$의 곱과 같음을 $n$에 관한 귀납법으로 보인다. $n = 1$이면 $\pi$는 항등함수이다. $n$에서 성립한다고 하고 길이가 $n + 1$인 열을 생각하자. $\pi(k) = n + 1$인 $k$가 꼭 하나 있다. 열 $a_{\pi(1)}, \dots, a_{\pi(n+1)}$에서 $k$번째 항을 지우면 $a_1, \dots, a_n$을 어떤 전단사 $\{1, \dots, n\} \to \{1, \dots, n\}$으로 늘어놓은 열이 남고, 그 곱은 귀납 가정에 의해 $a_1 \cdots a_n$이다. 실수의 유한 곱의 (6)에 의해 전체의 곱은 $(a_1 \cdots a_n)\,a_{n+1}$이다.

따라서 $\mu^n(s \circ \pi) = \mu^n(s)$이다. $s$를 $s \circ \pi$로 보내는 $T^n \to T^n$은 전단사이므로, 절대합가능한 함수와 그 합의 (6)에 의해 $\sum_{s} g(s \circ \pi)\,\mu^n(s) = \sum_{s} g(s \circ \pi)\,\mu^n(s \circ \pi) = \sum_{s} g(s)\,\mu^n(s)$이다.
:::

## 예시와 반례

:::example[입력이 둘인 학습 문제]
$X = \{1, 2\}$, $Y = \{0, 1\}$이고 $\mu(1, 1) = \tfrac12$, $\mu(2, 0) = \tfrac{3}{10}$, $\mu(2, 1) = \tfrac15$이라 합시다. 가설은 네 개이고, $h$를 $(h(1), h(2))$로 적으면 위험은 다음과 같습니다.

| $(h(1), h(2))$ | 틀리는 자료점 | 위험 |
|---|---|---|
| $(1, 0)$ | $(2, 1)$ | $\tfrac15$ |
| $(1, 1)$ | $(2, 0)$ | $\tfrac{3}{10}$ |
| $(0, 0)$ | $(1, 1)$, $(2, 1)$ | $\tfrac{7}{10}$ |
| $(0, 1)$ | $(1, 1)$, $(2, 0)$ | $\tfrac45$ |

입력 $2$에는 두 라벨이 모두 양의 확률로 붙으므로 (4)의 (iii)에 의해 $\mu$는 어느 가설류로도 실현가능하지 않습니다.
:::

:::counterexample[하한이 0 이지만 실현가능하지 않은 예]
$X = \mathbb{N}$, $Y = \{0, 1\}$이고 $j \in \mathbb{N}$마다 $\mu(j, 0) = 2^{-j}$이라 합시다. $\mathcal{H}$를 한 점 $k$에서만 $1$인 함수 $h_k$ 전체의 집합이라 하면 $\operatorname{risk}_\mu(h_k) = 2^{-k}$입니다. 하한은 $0$이지만 위험이 $0$인 $h_k$는 없습니다. (4)의 (i)의 역은 성립하지 않습니다. 모든 값이 $0$인 함수를 $\mathcal{H}$에 더하면 실현가능해집니다.
:::

:::remark[가산집합 위의 분포로 한정하는 것]
이 강의의 자료분포는 가산집합 $T$ 위의 확률 질량 함수입니다. $[0, 1]$ 위의 균등분포나 정규분포처럼 점마다의 확률이 $0$인 분포는 들어 있지 않습니다. 그래서 뒤에 나오는 "모든 자료분포에서"는 이 뜻의 자료분포 모두를 말할 뿐이고, 연속인 분포에 대해서는 아무것도 주장하지 않습니다. 대신 $Z^n$의 모든 부분집합에 확률이 있으므로, 가산이 아닌 가설류에서 상한을 잡아도 그 확률을 말할 수 있는지 따질 필요가 없습니다.
:::

## 확인 질문

:::check[예시 '입력이 둘인 학습 문제'에서 길이 2 인 표본의 두 자료점을 가설 $(1, 0)$이 모두 맞힐 확률은?]
자료점 하나를 맞힐 확률은 $1 - \tfrac15 = \tfrac45$이고 두 자료점은 독립이므로 $\tfrac{16}{25}$입니다. 위험이 $0$이 아니어도 짧은 표본에서는 한 번도 틀리지 않는 일이 흔합니다.
:::

:::check[$\mu(x_0, 0) = \mu(x_0, 1) = \tfrac12$인 자료분포에서 위험이 $\tfrac12$보다 작은 가설 $X \to \{0, 1\}$이 있는가?]
없습니다. $h(x_0)$이 $0$이면 $(x_0, 1)$에서, $1$이면 $(x_0, 0)$에서 틀리므로 어느 가설이든 위험이 정확히 $\tfrac12$입니다. $x_0$ 밖의 값은 위험을 바꾸지 않습니다.
:::

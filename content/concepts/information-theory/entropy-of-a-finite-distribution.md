---
title: 유한 확률분포의 엔트로피
title_en: Entropy of a Finite Probability Distribution
aliases: [엔트로피, 섀넌 엔트로피, 정보량, entropy, Shannon entropy, self-information]
kind: definition
field: information-theory
msc: ["94A17", "60C05"]
level: undergrad
summary: 유한집합 위의 확률 질량 함수 p 의 엔트로피 H(p)를 nlog(p(a))의 합으로 정의하고, 유한 개의 값을 갖는 함수 X 의 엔트로피 H(X)를 그 분포의 엔트로피로 정의한다. 값이 0 인 점을 더하거나 빼도, 전단사로 옮겨도 같다는 것, H(X)는 분포로만 정해진다는 것, 정보량의 기댓값이라는 것, 확률의 연속함수라는 것을 함께 다룬다.
requires: [set, function, injective-surjective-bijective, inverse-function, finite-set, number-of-elements-is-unique, countably-infinite-set, real-number-arithmetic, real-function-space, standard-inner-product, componentwise-order-on-rn, natural-logarithm, absolute-value, order-properties-of-reals, continuous-function, metric-space-examples, continuity-in-metric-spaces, continuity-of-maps-into-rn, intermediate-value-theorem, sum-over-a-finite-set, x-log-x-function, discrete-probability-space, random-variable-and-its-distribution, expectation, expectation-from-distribution, matrix-game]
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "1절의 (1.31), (1.32) (p.13), 섀넌의 공리의 조건 1, 3 (p.13–14); 3절의 식 (3.25) (p.34)"
    checked: original
    note: "출처의 S₂(p)(1.31)는 밑이 2 인 로그를 쓴다. 이 항목의 값을 ln 2 로 나눈 것이 출처의 값이다. 출처의 I₂(a) = log₂(1/p(a))(1.32)가 이 항목의 정보량에 해당하고, 출처도 S₂(p)를 그 기댓값이라고 적는다. 출처는 이 양을 놀라움(surprise)으로 읽고 S₂(p)를 평균한 놀라움이라 하며(p.13), 직관의 첫 문단과 같은 해석이다. (3.25)는 정보 함수 log(1/p(a))의 평균이 S(p)라는 식으로 (5)에 해당한다. (1)은 출처의 공리 가운데 조건 3, (6)은 조건 1 이 요구하는 성질이다."
  - ref: galvin-entropy-and-counting
    loc: "2.1절 Definition 2.1, Proposition 2.2 (p.3), Exercise 2.3 과 그 뒤의 문장 (p.4)"
    checked: original
    note: "출처는 확률변수 X 의 엔트로피를 X 의 값의 범위 위의 합으로 정의하고 밑이 2 인 로그를 쓴다. Proposition 2.2 는 확률이 p 인 사건의 놀라움 S(p)에 다섯 조건을 두면 S(p) = −log p 뿐이라는 것이고(증명은 Exercise 2.3), 출처는 이것으로 H(X)를 놀라움의 기댓값으로 읽는다. 직관의 첫 문단과 (5)가 같은 내용이다."
  - ref: infotheo-rocq-formalization
    loc: "information_theory/entropy.v:64 (entropy), 68 (entropy_ge0), 90 (entropy_Ex), 97 (xlnx_entropy), 177 (entropy_fdistmap)"
    checked: original
    note: "출처는 유한집합 위의 분포 P 에서 −Σ P(a) log P(a) 로 정의하고(64행), 이것이 −log P 의 기댓값이라는 것(90행)과 자연로그로 쓴 합을 ln 2 로 나눈 것과 같다는 것(97행)을 증명한다. 177행은 단사인 함수로 분포를 옮겨도 엔트로피가 같다는 것으로 (2)와 (4)에 해당한다."
  - ref: witten-mini-introduction-to-information-theory
    loc: "2.1절 Shannon Entropy, 식 (2.3)–(2.7) (p.3)"
    checked: original
    note: "출처는 확률이 p₁, …, p_k 인 k 개의 글자로 된 긴 메시지의 개수를 어림해 글자 하나의 엔트로피 (2.7)을 얻고, 이것을 섀넌 엔트로피의 일반적인 정의라고 적는다. 분포의 엔트로피의 정의와 같은 식이다. 출처는 밑이 2 인 로그를 보통 쓴다고 적는다."
  - ref: pfr-lean-entropy
    loc: "PFR/ForMathlib/Entropy/Basic.lean:50 (entropy), 77 (IdentDistrib.entropy_congr), 104 (entropy_eq_sum), 130 (entropy_eq_sum_finiteRange)"
    checked: original
    note: "출처는 확률변수의 엔트로피를 그 분포의 엔트로피로 정의하고(50행), 확률에 −x log x 를 씌운 것의 합임을 보인다(104행, 130행). 자연로그를 쓴다. 77행은 분포가 같은 두 확률변수의 엔트로피가 같다는 것으로 (3)의 (ii)에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
이산 확률공간과 확률 질량 함수는 [[discrete-probability-space|이산 확률공간]]의 것이고, 분포 $m_X$, "따른다", "같은 분포를 갖는다", $\varphi(X)$는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. 유한집합은 [[finite-set]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이며, 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이다. $\operatorname{nlog}$는 [[x-log-x-function|함수 −x ln x]]의 것이다. $A$는 공집합이 아닌 유한집합이다.

**확률 질량 함수 전체.** 모든 $a \in A$에서 $0 \le p(a)$이고 $\sum_{a \in A} p(a) = 1$인 함수 $p : A \to \mathbb{R}$ 전체의 집합을 $\operatorname{PM}(A)$로 쓴다. 이산 확률공간의 (3)에 의해, $p \in \operatorname{PM}(A)$인 것은 정확히 $(A, p)$가 이산 확률공간일 때이다. 따라서 $0 \le p(a) \le 1$이다. $A = \{1, \dots, n\}$이면 $\operatorname{PM}(A)$는 [[matrix-game|행렬 게임]]의 $\operatorname{Mix}_n$과 같은 집합이다. $p \in \operatorname{PM}(A)$에서
$$
\operatorname{supp} p = \{a \in A : 0 < p(a)\}
$$
로 쓴다. 합이 $1$이므로 이것은 공집합이 아니다.

**분포의 엔트로피.** $p \in \operatorname{PM}(A)$의 **엔트로피**(entropy)를
$$
\operatorname{H}(p) = \sum_{a \in A} \operatorname{nlog}(p(a))
$$
로 정한다.

**함수의 엔트로피.** $(\Omega, m)$이 이산 확률공간이고 $S$가 집합이며 $X : \Omega \to S$가 $X(\Omega)$가 유한집합인 함수라 하자. $X$의 분포 $m_X$는 $\operatorname{PM}(X(\Omega))$의 원소이므로 $X$의 **엔트로피**를
$$
\operatorname{H}(X) = \operatorname{H}(m_X)
$$
로 정한다. $X$의 값은 실수가 아니어도 된다.

**정보량.** $p \in \operatorname{PM}(A)$이고 $a \in A$일 때, $p(a) > 0$이면 $\iota_p(a) = -\ln p(a)$, $p(a) = 0$이면 $\iota_p(a) = 0$으로 정한 함수 $\iota_p : A \to \mathbb{R}$의 값 $\iota_p(a)$를 $p$에 대한 $a$의 **정보량**(self-information)이라 한다.

다음이 성립한다. 아래에서 $B$도 공집합이 아닌 유한집합이고, $X : \Omega \to S$는 위와 같다.

1. (값이 $0$인 점) $A \subseteq B$라 하자.
   - (i) $q \in \operatorname{PM}(B)$이고 모든 $b \in B - A$에서 $q(b) = 0$이면 $q|_A \in \operatorname{PM}(A)$이고 $\operatorname{H}(q|_A) = \operatorname{H}(q)$이다.
   - (ii) $p \in \operatorname{PM}(A)$이면, $A$에서 $p$와 같고 $B - A$에서 $0$인 함수는 $\operatorname{PM}(B)$의 원소이고 그 엔트로피는 $\operatorname{H}(p)$이다.
   - (iii) $p \in \operatorname{PM}(A)$이면
     $$
     \begin{aligned}
     &\operatorname{H}(p) \\
     &\quad = -\sum_{a \in \operatorname{supp} p} p(a) \ln p(a)
     \end{aligned}
     $$
     이고, 이 수는 $p|_{\operatorname{supp} p}$의 엔트로피와 같다.
2. (전단사로 옮기기) $\psi : B \to A$가 전단사이고 $p \in \operatorname{PM}(A)$이면 $p \circ \psi \in \operatorname{PM}(B)$이고 $\operatorname{H}(p \circ \psi) = \operatorname{H}(p)$이다.
3. (분포로만 정해진다)
   - (i) $T$가 $S$의 공집합이 아닌 유한 부분집합이고 $\mu \in \operatorname{PM}(T)$이며 $X$가 $(T, \mu)$를 따르면 $\operatorname{H}(X) = \operatorname{H}(\mu)$이다. 특히 $X(\Omega) \subseteq T$이면 $\operatorname{H}(X) = \sum_{x \in T} \operatorname{nlog}(P(X = x))$이다.
   - (ii) $(\Omega', m')$이 이산 확률공간이고 $Y : \Omega' \to S$가 $Y(\Omega')$이 유한집합인 함수이며 $X$와 $Y$가 같은 분포를 가지면 $\operatorname{H}(X) = \operatorname{H}(Y)$이다.
4. (단사인 함수를 합성한 것) $S'$이 집합이고 $\varphi : S \to S'$이 함수이며 $\varphi$의 $X(\Omega)$로의 제한이 단사이면 $\operatorname{H}(\varphi(X)) = \operatorname{H}(X)$이다.
5. (정보량의 기댓값) $p \in \operatorname{PM}(A)$이면 모든 $a \in A$에서 $0 \le \iota_p(a)$이고 $\operatorname{nlog}(p(a)) = p(a)\,\iota_p(a)$이며, 이산 확률공간 $(A, p)$ 위의 확률변수 $\iota_p$의 [[expectation|기댓값]]은 $\operatorname{H}(p)$이다. $X$가 $(A, p)$를 따르고 $X(\Omega) \subseteq A$이면 $\operatorname{H}(X) = \mathbb{E}(\iota_p(X))$이다.
6. (연속) $n$이 자연수이면, $u$에서의 값이 $\operatorname{H}(u) = \sum_{k=1}^{n} \operatorname{nlog}(u_k)$인 함수 $\operatorname{Mix}_n \to \mathbb{R}$는 연속이다. 여기서 $\operatorname{Mix}_n$에는 $\mathbb{R}^n$의 유클리드 거리의 부분공간 거리를 준다.
:::

:::english
Discrete probability spaces and probability mass functions are as in the entry on discrete probability spaces; the distribution $m_X$, "follows", "have the same distribution", and $\varphi(X)$ are as in the entry on random variables and their distributions. Finite sets and the number of elements $|A|$ are as in the entries on finite sets, and sums are sums over a finite set. $\operatorname{nlog}$ is as in the entry on the function $-x \ln x$. $A$ is a nonempty finite set.

**Probability mass functions.** We write $\operatorname{PM}(A)$ for the set of all functions $p : A \to \mathbb{R}$ with $0 \le p(a)$ for all $a \in A$ and $\sum_{a \in A} p(a) = 1$. Thus $p \in \operatorname{PM}(A)$ exactly when $(A, p)$ is a discrete probability space, and then $0 \le p(a) \le 1$. If $A = \{1, \dots, n\}$, then $\operatorname{PM}(A)$ is the same set as $\operatorname{Mix}_n$ of the entry on matrix games. For $p \in \operatorname{PM}(A)$ we write $\operatorname{supp} p = \{a \in A : 0 < p(a)\}$, which is nonempty because the sum is $1$.

**Entropy of a distribution.** The **entropy** of $p \in \operatorname{PM}(A)$ is
$$
\operatorname{H}(p) = \sum_{a \in A} \operatorname{nlog}(p(a)).
$$

**Entropy of a function.** Let $(\Omega, m)$ be a discrete probability space, $S$ a set, and $X : \Omega \to S$ a function with $X(\Omega)$ finite. The distribution $m_X$ of $X$ is an element of $\operatorname{PM}(X(\Omega))$, and the **entropy** of $X$ is $\operatorname{H}(X) = \operatorname{H}(m_X)$. The values of $X$ need not be real numbers.

**Self-information.** For $p \in \operatorname{PM}(A)$ let $\iota_p : A \to \mathbb{R}$ be given by $\iota_p(a) = -\ln p(a)$ if $p(a) > 0$ and $\iota_p(a) = 0$ if $p(a) = 0$. The value $\iota_p(a)$ is the **self-information** of $a$ with respect to $p$.

Below, $B$ is also a nonempty finite set, and $X : \Omega \to S$ is as above.

1. (Points of value $0$) Let $A \subseteq B$.
   - (i) If $q \in \operatorname{PM}(B)$ and $q(b) = 0$ for all $b \in B - A$, then $q|_A \in \operatorname{PM}(A)$ and $\operatorname{H}(q|_A) = \operatorname{H}(q)$.
   - (ii) If $p \in \operatorname{PM}(A)$, then the function equal to $p$ on $A$ and to $0$ on $B - A$ is in $\operatorname{PM}(B)$ and has entropy $\operatorname{H}(p)$.
   - (iii) If $p \in \operatorname{PM}(A)$, then $\operatorname{H}(p) = -\sum_{a \in \operatorname{supp} p} p(a) \ln p(a)$, and this is the entropy of $p|_{\operatorname{supp} p}$.
2. (Transport along a bijection) If $\psi : B \to A$ is a bijection and $p \in \operatorname{PM}(A)$, then $p \circ \psi \in \operatorname{PM}(B)$ and $\operatorname{H}(p \circ \psi) = \operatorname{H}(p)$.
3. (Only the distribution matters)
   - (i) If $T$ is a nonempty finite subset of $S$, $\mu \in \operatorname{PM}(T)$, and $X$ follows $(T, \mu)$, then $\operatorname{H}(X) = \operatorname{H}(\mu)$. In particular, if $X(\Omega) \subseteq T$ then $\operatorname{H}(X) = \sum_{x \in T} \operatorname{nlog}(P(X = x))$.
   - (ii) If $(\Omega', m')$ is a discrete probability space, $Y : \Omega' \to S$ is a function with $Y(\Omega')$ finite, and $X$ and $Y$ have the same distribution, then $\operatorname{H}(X) = \operatorname{H}(Y)$.
4. (Composing with an injective function) If $S'$ is a set and $\varphi : S \to S'$ is a function whose restriction to $X(\Omega)$ is injective, then $\operatorname{H}(\varphi(X)) = \operatorname{H}(X)$.
5. (Expected self-information) If $p \in \operatorname{PM}(A)$, then $0 \le \iota_p(a)$ and $\operatorname{nlog}(p(a)) = p(a)\,\iota_p(a)$ for all $a \in A$, and the expected value of the random variable $\iota_p$ on the discrete probability space $(A, p)$ is $\operatorname{H}(p)$. If $X$ follows $(A, p)$ and $X(\Omega) \subseteq A$, then $\operatorname{H}(X) = \mathbb{E}(\iota_p(X))$.
6. (Continuity) If $n$ is a natural number, then the function $\operatorname{Mix}_n \to \mathbb{R}$ whose value at $u$ is $\operatorname{H}(u) = \sum_{k=1}^{n} \operatorname{nlog}(u_k)$ is continuous. Here $\operatorname{Mix}_n$ carries the subspace metric of the Euclidean metric on $\mathbb{R}^n$.
:::

## 직관

정보량 $\iota_p(a) = -\ln p(a)$는 "$a$가 나왔다"는 소식을 들었을 때 얼마나 놀랄지를 재는 수로 읽을 수 있습니다. 꼭 일어날 일은 확률이 $1$이어서 놀라움이 $0$이고, 드문 일일수록 큽니다. 두 일이 서로 독립이면 확률은 곱해지므로 놀라움은 더해집니다. 엔트로피는 그 놀라움의 평균입니다. 분포가 한곳에 몰려 있으면 작고, 고르게 퍼져 있으면 큽니다.

확률이 $0$인 $a$에서 $\iota_p(a)$를 $0$으로 둔 것은 "놀라움이 없다"는 뜻이 아닙니다. 일어나지 않는 결과라서 어떤 값을 주어도 평균에 들어가지 않으므로, 식을 쓰기 편한 값을 준 것입니다. 부호 이론 강의의 "정보 자리"는 부호어에서 정한 자리의 이름으로, 정보량과는 다른 말입니다.

(3)은 엔트로피가 표본공간이나 값의 이름을 보지 않는다는 뜻입니다. 동전의 앞뒤를 $0$과 $1$로 적든 글자로 적든, 동전을 던져 정하든 카드를 뽑아 정하든, 확률이 같으면 엔트로피도 같습니다. 이 점은 기댓값이나 분산과 다릅니다. 분산은 값이 얼마나 떨어져 있는지에 따라 달라지지만, 엔트로피는 값이 서로 다른지만 봅니다.

로그의 밑을 바꾸면 엔트로피에 상수가 곱해질 뿐입니다. 자연로그로 구한 값을 $\ln 2$로 나눈 것이 흔히 비트로 적는 값입니다.

## 성질의 증명

:::proof
[[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "합의 (3)"처럼, [[random-variable-and-its-distribution|확률변수와 그 분포]]의 번호를 "분포의 (2)"처럼 쓴다.

**정의에 쓴 사실.** 유한집합은 [[countably-infinite-set|가산]]이므로 [[discrete-probability-space|이산 확률공간]]의 (3)에 의해 $p \in \operatorname{PM}(A)$인 것은 정확히 $(A, p)$가 이산 확률공간일 때이고, 그 (1)에 의해 $0 \le p(a) \le 1$이다. $A = \{1, \dots, n\}$이면 [[real-function-space|실숫값 함수의 공간]]의 약속에 의해 $\mathbb{R}^n$은 $A$에서 $\mathbb{R}$로의 함수 전체이다. $\operatorname{Mix}_n$의 조건은 $x \ge 0$과 $x_1 + \cdots + x_n = 1$이고, 합의 (2)에 의해 이것은 $\operatorname{PM}(A)$의 조건과 같다. $X(\Omega)$가 유한집합이면 분포의 (1), (2)에 의해 $X(\Omega)$는 공집합이 아니고 $(X(\Omega), m_X)$는 이산 확률공간이므로 $m_X \in \operatorname{PM}(X(\Omega))$이다.

**(1)의 증명.** (i) $B - A$에서 $q$의 값이 $0$이므로 합의 (5)의 (iii)에 의해 $\sum_{a \in A} q(a) = \sum_{b \in B} q(b) = 1$이다. $B - A$에서 $\operatorname{nlog}(q(b)) = \operatorname{nlog}(0) = 0$이므로 같은 (iii)에 의해 엔트로피도 같다. (ii) $q$를 진술의 함수라 하면 합의 (5)의 (iii)에 의해 $\sum_{b \in B} q(b) = \sum_{a \in A} p(a) = 1$이므로 $q \in \operatorname{PM}(B)$이고, $q|_A = p$이므로 (i)에 의해 두 엔트로피가 같다. (iii) $A - \operatorname{supp} p$에서 $p$의 값은 $0$이다. $B$와 $A$의 자리에 $A$와 $\operatorname{supp} p$를 넣어 (i)을 쓰면 $\operatorname{H}(p) = \operatorname{H}(p|_{\operatorname{supp} p})$이고, $p(a) > 0$이면 $\operatorname{nlog}(p(a)) = -p(a)\ln p(a)$이다.

**(2)의 증명.** 합의 (3)을 $p$에 쓰면 $\sum_{b \in B} p(\psi(b)) = 1$이고, $a$에서의 값이 $\operatorname{nlog}(p(a))$인 함수에 쓰면 두 엔트로피가 같다.

**(3)의 증명.** (i) $C = X(\Omega) \cup T$로 두자. $C$는 공집합이 아니고 합의 (5)의 (iv)에 의해 유한집합이다. $x \in C$에서의 값이 $P(X = x)$인 함수를 $r$라 하자. $x \in C - X(\Omega)$이면 분포의 (1)에 의해 $r(x) = 0$이고, $x \in C - T$이면 분포의 (3)의 (ii)에 의해 $r(x) = 0$이다. $r|_{X(\Omega)} = m_X$이므로 (1)의 (ii)에 의해 $r \in \operatorname{PM}(C)$이고 $\operatorname{H}(r) = \operatorname{H}(m_X) = \operatorname{H}(X)$이다. $r|_T = \mu$이므로 (1)의 (i)에 의해 $\operatorname{H}(r) = \operatorname{H}(\mu)$이다. 둘째 문장에서는 $X(\Omega) \subseteq T$이므로, $x \in T$에서의 값이 $P(X = x)$인 함수 $\mu$가 (1)의 (ii)에 의해 $\operatorname{PM}(T)$의 원소이고 $X$는 $(T, \mu)$를 따른다. 따라서 $\operatorname{H}(X) = \operatorname{H}(\mu)$이다.

(ii) 분포의 (5)의 (i)에 의해 $Y$는 $(X(\Omega), m_X)$를 따른다. $Y$에 (i)을 쓰면 $\operatorname{H}(Y) = \operatorname{H}(m_X) = \operatorname{H}(X)$이다.

**(4)의 증명.** 분포의 (6)에 의해 $\varphi(X)$의 값 전체는 $\varphi(X(\Omega))$이다. $\varphi$의 제한 $\psi : X(\Omega) \to \varphi(X(\Omega))$는 가정에 의해 전단사이다. $x \in X(\Omega)$이면 $X(\Omega)$의 원소 가운데 $\varphi$의 값이 $\varphi(x)$인 것은 $x$뿐이므로, 같은 (6)에 의해 $P(\varphi(X) = \psi(x)) = m_X(x)$이다. 곧 $m_{\varphi(X)} \circ \psi = m_X$이고, (2)에 의해 두 엔트로피가 같다.

**(5)의 증명.** $0 < p(a) \le 1$이면 [[natural-logarithm|자연로그]]의 (1), (3)에 의해 $\ln p(a) \le 0$이므로 $0 \le \iota_p(a)$이고, $p(a)\,\iota_p(a) = -p(a) \ln p(a) = \operatorname{nlog}(p(a))$이다. $p(a) = 0$이면 $\iota_p(a)$와 $\operatorname{nlog}(p(a))$가 모두 $0$이다. $A$가 유한집합이므로 [[expectation|기댓값]]의 (3)의 (iii)에 의해 $(A, p)$ 위의 $\iota_p$의 기댓값은 $\sum_{a \in A} \iota_p(a)\,p(a) = \operatorname{H}(p)$이다.

$X$가 $(A, p)$를 따르고 $X(\Omega) \subseteq A$이면 $X$를 $A$로의 함수로 볼 수 있다. $\iota_p$의 값은 $0$ 이상이므로 [[expectation-from-distribution|분포로 구하는 기댓값]]의 (4)의 (i)에 의해 $\mathbb{E}(\iota_p(X)) = \sum_{a \in A} \iota_p(a)\,p(a) = \operatorname{H}(p)$이고, (3)의 (i)에 의해 이것은 $\operatorname{H}(X)$이다.

**(6)의 증명.** 거리공간의 연속은 [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (1)로 판정한다. $u$에서의 값이 $\operatorname{H}(u) = \sum_{k=1}^{n} \operatorname{nlog}(u_k)$라는 것은 합의 (2)이다. $p \in \operatorname{Mix}_n$과 $1 \le k \le n$인 정수 $k$를 잡고, $u$에서의 값이 $\operatorname{nlog}(u_k)$인 함수를 $f_k : \operatorname{Mix}_n \to \mathbb{R}$라 하자. $\lambda > 0$이 실수이면 [[x-log-x-function|함수 −x ln x]]의 (1)에 의해 실수 $\delta > 0$이 있어, $|s - p_k| < \delta$인 모든 $s \ge 0$에서 $|\operatorname{nlog}(s) - \operatorname{nlog}(p_k)| < \lambda$이다. $\lVert u - p \rVert < \delta$이면 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 $|u_k - p_k| < \delta$이므로, $f_k$는 $p$에서 연속이다. 같은 항목의 (2)에 의해 $p$에서 연속인 두 함수의 합은 $p$에서 연속이다. 따라서 더하는 항의 개수에 대한 귀납으로 $f_1 + \cdots + f_n$은 $p$에서 연속이다.
:::

## 예시와 반례

:::example[공평한 동전과 원소가 하나인 집합]
$A$가 원소 둘을 갖고 두 값이 모두 $1/2$이면 $\operatorname{H}(p) = 2\operatorname{nlog}(1/2) = \ln 2 \approx 0.6931$입니다. $\ln 2$로 나누면 $1$, 곧 한 비트입니다. $A = \{a\}$이면 $\operatorname{PM}(A)$의 원소는 $p(a) = 1$인 것 하나뿐이고 $\operatorname{H}(p) = \operatorname{nlog}(1) = 0$입니다.
:::

:::example[값이 셋인 분포]
$p = (1/2, 1/4, 1/4)$이면
$$
\begin{aligned}
\operatorname{H}(p) &= \operatorname{nlog}\bigl(\tfrac{1}{2}\bigr) + 2\operatorname{nlog}\bigl(\tfrac{1}{4}\bigr) \\
&= \tfrac{1}{2}\ln 2 + \ln 2 = \tfrac{3}{2}\ln 2
\end{aligned}
$$
입니다. 세 결과의 정보량은 $\ln 2$, $2\ln 2$, $2\ln 2$이고, 확률로 평균을 내면 같은 값입니다. (1)에 의해 $(1/2, 1/4, 1/4, 0)$의 엔트로피도 $\frac{3}{2}\ln 2$이고, (2)에 의해 $(1/4, 1/2, 1/4)$의 엔트로피도 그렇습니다.
:::

:::example[값은 다르고 엔트로피는 같은 두 확률변수]
공평한 동전 하나로 $X$는 $0$이나 $1$을, $Y$는 $0$이나 $100$을 갖게 합시다. $Y = 100X$이고 $x$를 $100x$로 보내는 함수는 단사이므로 (4)에 의해 $\operatorname{H}(X) = \operatorname{H}(Y) = \ln 2$입니다. 분산은 $1/4$과 $2500$으로 크게 다릅니다.
:::

:::counterexample[단사가 아닌 함수를 합성한 경우]
$X$가 $\{-1, 0, 1\}$ 위의 균등 분포를 따르면 $\operatorname{H}(X) = 3\operatorname{nlog}(1/3) = \ln 3 \approx 1.0986$입니다. $X^2$은 $1$을 확률 $2/3$로, $0$을 확률 $1/3$로 가지므로
$$
\begin{aligned}
\operatorname{H}(X^2) &= \tfrac{2}{3}\ln\tfrac{3}{2} + \tfrac{1}{3}\ln 3 \\
&= \ln 3 - \tfrac{2}{3}\ln 2 \approx 0.6365
\end{aligned}
$$
입니다. (4)에서 단사라는 조건을 빼면 등식이 깨질 수 있습니다.
:::

## 확인 질문

:::check[이 정의에서 $X$의 값이 실수일 필요가 있는가?]
없습니다. $\operatorname{H}(X)$는 $P(X = x)$만 쓰므로 $X$의 값은 글자나 순서쌍이어도 됩니다. 필요한 것은 $X(\Omega)$가 유한집합이라는 것입니다. 표본공간 $\Omega$ 자신은 무한집합이어도 됩니다.
:::

:::check[두 분포의 엔트로피가 같으면, 한 분포는 다른 분포를 (1)과 (2)로 옮긴 것인가?]
그렇다고 할 수 없습니다. 엔트로피는 수 하나이므로 다른 분포가 같은 값을 가질 수 있습니다. 예를 들어 $t$가 $0$에서 $1/3$까지 움직일 때 $(1 - 2t, t, t)$의 엔트로피는 (6)에 의해 연속으로 변하고 $0$에서 $\ln 3$까지 갑니다. 따라서 [[intermediate-value-theorem|사잇값 정리]]에 의해 $0 < t < 1/3$인 어떤 $t$에서 값이 $\ln 2$입니다. 이 분포는 $0$이 아닌 값이 셋이므로, 값이 $1/2$ 둘인 분포를 옮긴 것이 아닙니다.
:::

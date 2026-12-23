---
title: 엔트로피의 묶음 성질
title_en: The Grouping Property of Entropy
aliases: [묶음 등식, 함수를 합성한 것의 엔트로피, grouping rule, strong additivity of entropy, recursivity of entropy, entropy of a function of a random variable]
kind: theorem
field: information-theory
msc: ["94A17"]
level: undergrad
summary: 유한집합의 점을 조각으로 묶으면, 원래 분포의 엔트로피는 조각의 분포의 엔트로피와 조각마다의 엔트로피를 조각의 확률로 평균한 것의 합이다. 따라서 어떤 함수를 합성해도 엔트로피는 커지지 않고, 등호는 확률이 양수인 값들 위에서 그 함수가 단사일 때만 성립한다.
requires: [set, function, function-composition, injective-surjective-bijective, image-and-preimage, cartesian-product, finite-set, image-of-finite-set, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, x-log-x-function, discrete-probability-space, random-variable-and-its-distribution, entropy-of-a-finite-distribution, bounds-of-entropy, binary-entropy-function]
proof: full
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "1절의 섀넌의 조건 4, 식 (1.36), Exercise 1.2, 식 (1.38)과 (1.39) (p.14); 12절의 (12.49)의 첫째 식 (p.119)"
    checked: original
    note: "출처는 (2)의 등식을 엔트로피를 정하는 조건 가운데 하나로 적고, 엔트로피가 그 조건을 만족한다는 것을 연습문제로 낸다. 출처에서 조각 위의 분포는 전체 집합 위의 조건부 확률이고, 이 항목에서는 조각만을 정의역으로 하는 함수이다. (5)의 곱집합 꼴은 식 (1.38)에, 모든 r_b 가 같은 경우는 식 (1.39)에 있다. 12절의 (12.49)의 첫째 식은 분할을 더 잘게 하면 엔트로피가 작아지지 않는다는 것으로 (3)의 부등식에 해당한다."
  - ref: baez-fritz-leinster-characterization-of-entropy
    loc: "4절 Theorem 5 의 (iii), 'strong additivity' 식 (p.7), Theorem 6 의 (iv) (p.8)"
    checked: original
    note: "출처는 분포 p 의 점마다 다른 유한집합 위의 분포를 붙인 분포의 엔트로피를 적는다. (5)는 붙이는 집합이 모두 같은 경우이다. 출처는 이 등식을 엔트로피의 정의와 로그의 성질로 쉽게 확인할 수 있다고 하고 계산은 적지 않는다. Theorem 5 의 (iii)은 한 점을 두 점으로 나누는 경우이고 출처는 grouping rule 이라는 이름도 적는다. 예시 '두 점을 묶어 계산하기'가 이 경우이다."
  - ref: pfr-lean-entropy
    loc: "PFR/ForMathlib/Entropy/Basic.lean:644 (entropy_comp_le), 660 (entropy_of_comp_eq_of_comp)"
    checked: original
    note: "entropy_comp_le 는 유한 개의 값을 갖는 함수에 대한 (4)의 부등식이다. 출처는 조건부 엔트로피의 연쇄 법칙과 조건부 엔트로피가 0 이상이라는 것으로 증명한다. entropy_of_comp_eq_of_comp 는 둘째 확인 질문과 같은 내용이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\operatorname{PM}(A)$, $\operatorname{supp} p$, 엔트로피 $\operatorname{H}(p)$와 $\operatorname{H}(X)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이고, 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이며, 역상 $\varphi^{-1}(\{b\})$는 [[image-and-preimage|상과 역상]]의 것이다. $\varphi(X)$는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다.

$A$, $B$는 공집합이 아닌 유한집합이고 $\varphi : A \to B$는 함수이며 $p \in \operatorname{PM}(A)$이다. $b \in B$마다 $A_b = \varphi^{-1}(\{b\})$로 두고, 이것을 $b$의 **조각**이라 하자. 함수 $q : B \to \mathbb{R}$를
$$
q(b) = \sum_{a \in A_b} p(a)
$$
로 정하고, $q(b) > 0$인 $b$마다 함수 $p_b : A_b \to \mathbb{R}$를 $p_b(a) = p(a)/q(b)$로 정한다. $q(b)$는 조각의 확률이고, $p_b$는 조각 안에서의 비율이다.

1. (조각의 분포) $q \in \operatorname{PM}(B)$이다. $b \in \operatorname{supp} q$이면 $A_b$는 공집합이 아니고 $p_b \in \operatorname{PM}(A_b)$이다.
2. (묶음 등식)
   $$
   \begin{aligned}
   &\operatorname{H}(p) \\
   &\quad = \operatorname{H}(q) + \sum_{b \in \operatorname{supp} q} q(b) \operatorname{H}(p_b)
   \end{aligned}
   $$
   이다.
3. (묶으면 커지지 않는다) $\operatorname{H}(q) \le \operatorname{H}(p)$이다. 등호가 성립하는 것은 정확히 $\varphi$의 $\operatorname{supp} p$로의 제한이 단사일 때이다.
4. (함수를 합성한 것의 엔트로피) $(\Omega, m)$이 이산 확률공간이고 $P$가 그 확률이며, $S$, $S'$이 집합이고 $X : \Omega \to S$가 $X(\Omega)$가 유한집합인 함수라 하자. $\psi : S \to S'$이 함수이면 $\psi(X)(\Omega)$는 유한집합이고
   $$
   \operatorname{H}(\psi(X)) \le \operatorname{H}(X)
   $$
   이다. 등호가 성립하는 것은 정확히 $\psi$의 $\{x \in S : 0 < P(X = x)\}$로의 제한이 단사일 때이다.
5. (두 단계로 뽑기) $C$가 공집합이 아닌 유한집합이고 $\mu \in \operatorname{PM}(B)$이며, $b \in B$마다 $r_b \in \operatorname{PM}(C)$가 주어졌다고 하자. $(b, c) \in B \times C$에서의 값이 $\mu(b)\,r_b(c)$인 함수를 $w$라 하면 $w \in \operatorname{PM}(B \times C)$이고
   $$
   \operatorname{H}(w) = \operatorname{H}(\mu) + \sum_{b \in B} \mu(b) \operatorname{H}(r_b)
   $$
   이다. 특히 모든 $r_b$가 한 분포 $r \in \operatorname{PM}(C)$이면 $\operatorname{H}(w) = \operatorname{H}(\mu) + \operatorname{H}(r)$이다.
:::

:::english
$\operatorname{PM}(A)$, $\operatorname{supp} p$, and the entropies $\operatorname{H}(p)$ and $\operatorname{H}(X)$ are as in the entry on the entropy of a finite probability distribution, sums are sums over finite sets, $\varphi^{-1}(\{b\})$ is a preimage, and $\varphi(X)$ is as in the entry on random variables and their distributions.

Let $A$, $B$ be nonempty finite sets, $\varphi : A \to B$ a function, and $p \in \operatorname{PM}(A)$. For $b \in B$ put $A_b = \varphi^{-1}(\{b\})$, the **piece** of $b$. Define $q : B \to \mathbb{R}$ by
$$
q(b) = \sum_{a \in A_b} p(a),
$$
and for each $b$ with $q(b) > 0$ define $p_b : A_b \to \mathbb{R}$ by $p_b(a) = p(a)/q(b)$. Thus $q(b)$ is the probability of the piece and $p_b$ gives the proportions inside it.

1. (Distribution of the pieces) $q \in \operatorname{PM}(B)$. If $b \in \operatorname{supp} q$, then $A_b$ is nonempty and $p_b \in \operatorname{PM}(A_b)$.
2. (Grouping identity)
   $$
   \begin{aligned}
   &\operatorname{H}(p) \\
   &\quad = \operatorname{H}(q) + \sum_{b \in \operatorname{supp} q} q(b) \operatorname{H}(p_b).
   \end{aligned}
   $$
3. (Grouping does not increase entropy) $\operatorname{H}(q) \le \operatorname{H}(p)$, with equality exactly when the restriction of $\varphi$ to $\operatorname{supp} p$ is injective.
4. (Entropy of a composite) Let $(\Omega, m)$ be a discrete probability space with probability $P$, let $S$, $S'$ be sets, and let $X : \Omega \to S$ be a function with $X(\Omega)$ finite. If $\psi : S \to S'$ is a function, then $\psi(X)(\Omega)$ is finite and
   $$
   \operatorname{H}(\psi(X)) \le \operatorname{H}(X),
   $$
   with equality exactly when the restriction of $\psi$ to $\{x \in S : 0 < P(X = x)\}$ is injective.
5. (Drawing in two stages) Let $C$ be a nonempty finite set, let $\mu \in \operatorname{PM}(B)$, and let $r_b \in \operatorname{PM}(C)$ be given for each $b \in B$. If $w$ is the function whose value at $(b, c) \in B \times C$ is $\mu(b)\,r_b(c)$, then $w \in \operatorname{PM}(B \times C)$ and
   $$
   \operatorname{H}(w) = \operatorname{H}(\mu) + \sum_{b \in B} \mu(b) \operatorname{H}(r_b).
   $$
   In particular, if every $r_b$ is the same distribution $r \in \operatorname{PM}(C)$, then $\operatorname{H}(w) = \operatorname{H}(\mu) + \operatorname{H}(r)$.
:::

## 직관

결과를 한 번에 알려 주는 대신 두 번에 나누어 알려 준다고 합시다. 먼저 어느 조각에 들었는지 말하고, 그다음 그 조각 안의 어느 점인지 말합니다. 첫 말의 엔트로피는 $\operatorname{H}(q)$입니다. 둘째 말의 엔트로피는 조각에 따라 다르고, 조각 $b$가 나올 확률이 $q(b)$이므로 평균하면 $\sum q(b)\operatorname{H}(p_b)$입니다. (2)는 나누어 말해도 합이 같다고 말합니다.

(3)은 둘째 말을 듣지 않은 경우입니다. 듣지 않은 몫이 $0$ 이상이므로 첫 말만의 엔트로피는 전체를 넘지 않습니다. 둘째 말에서 새로 알 것이 없을 때, 곧 확률이 양수인 조각마다 확률이 양수인 점이 하나뿐일 때만 두 엔트로피가 같습니다.

(4)는 같은 내용을 함수로 적은 것입니다. $X$의 값에서 $\psi(X)$의 값을 계산할 수 있으므로 $\psi(X)$는 $X$를 묶어서 본 것입니다. 값을 아무리 복잡하게 가공해도 엔트로피는 늘지 않습니다.

## 증명

:::idea
조각 $A_b$의 점에서 $p(a) = q(b)\,p_b(a)$이다. $\operatorname{nlog}(xy) = y\operatorname{nlog}(x) + x\operatorname{nlog}(y)$를 써서 조각마다 더하면, 앞 항의 합은 $\operatorname{nlog}(q(b))$이고 뒤 항의 합은 $q(b)\operatorname{H}(p_b)$이다.
:::

:::hint
$A$ 위의 합을 조각마다의 합으로 나누어 보세요.
:::

:::hint
(3)의 등호 조건을 찾을 때는 엔트로피가 $0$인 분포가 어떤 것인지 떠올려 보세요.
:::

:::hint
(5)에서도 곱 $\mu(b)\,r_b(c)$에 같은 등식을 쓰고 $c$에 대하여 먼저 더해 보세요.
:::

:::proof
[[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "합의 (4)"처럼, [[x-log-x-function|함수 −x ln x]]의 번호를 "nlog의 (4)"처럼, [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 번호를 "엔트로피의 (2)"처럼, [[random-variable-and-its-distribution|확률변수와 그 분포]]의 번호를 "분포의 (6)"처럼 쓴다. $\varphi$는 함수이므로 $A$의 각 원소는 조각 하나에만 든다.

**(1)의 증명.** $p$의 값이 $0$ 이상이므로 합의 (4)의 (ii)에 의해 $0 \le q(b)$이다. 합의 (6)을 $\varphi : A \to B$에 쓰면
$$
\begin{aligned}
\sum_{b \in B} q(b) &= \sum_{b \in B} \sum_{a \in A_b} p(a) \\
&= \sum_{a \in A} p(a) = 1
\end{aligned}
$$
이다. 따라서 $q \in \operatorname{PM}(B)$이다. $b \in \operatorname{supp} q$라 하자. $A_b$가 공집합이면 합의 (1)의 (ii)에 의해 $q(b) = 0$이므로, $A_b$는 공집합이 아니다. $q(b) > 0$이므로 $p_b$의 값은 $0$ 이상이고, 합의 (4)의 (i)에 의해 $\sum_{a \in A_b} p_b(a) = q(b)/q(b) = 1$이다.

**(2)의 증명.** $b \in B$에서 $\operatorname{nlog}(p(a))$의 $A_b$ 위의 합을 $t(b)$라 하자. 합의 (6)에 의해 $\operatorname{H}(p) = \sum_{b \in B} t(b)$이다.

$b \in \operatorname{supp} q$이면 모든 $a \in A_b$에서 $p(a) = q(b)\,p_b(a)$이고, nlog의 (4)에 의해
$$
\begin{aligned}
\operatorname{nlog}(p(a)) = {}&p_b(a) \operatorname{nlog}(q(b)) \\
&+ q(b) \operatorname{nlog}(p_b(a))
\end{aligned}
$$
이다. $A_b$ 위에서 더하면 (1)과 합의 (4)의 (i)에 의해
$$
t(b) = \operatorname{nlog}(q(b)) + q(b) \operatorname{H}(p_b)
$$
이다.

$b \in B - \operatorname{supp} q$이면 $q(b) = 0$이다. $a \in A_b$이면 합의 (1)의 (iii)과 (5)의 (iii)에 의해 $0 \le p(a) \le q(b) = 0$이므로 $p(a) = 0$이다. nlog의 (1)에 의해 $\operatorname{nlog}(0) = 0$이므로 $t(b) = 0 = \operatorname{nlog}(q(b))$이다. ($A_b$가 공집합일 때도 $t(b) = 0$이다.)

$B$에서 정한 함수 $s$를, $\operatorname{supp} q$에서는 $s(b) = q(b)\operatorname{H}(p_b)$, 그 밖에서는 $s(b) = 0$으로 두자. 그러면 모든 $b \in B$에서 $t(b) = \operatorname{nlog}(q(b)) + s(b)$이다. $B$ 위에서 더하면 합의 (4)의 (i)에 의해 $\operatorname{H}(p) = \operatorname{H}(q) + \sum_{b \in B} s(b)$이고, 합의 (5)의 (iii)에 의해 마지막 합은 $\operatorname{supp} q$ 위의 합과 같다.

**(3)의 증명.** [[bounds-of-entropy|엔트로피의 범위]]의 (1)에 의해 $\operatorname{supp} q$의 모든 $b$에서 $0 \le q(b)\operatorname{H}(p_b)$이다. 따라서 (2)와 합의 (4)의 (ii)에 의해 $\operatorname{H}(q) \le \operatorname{H}(p)$이다.

등호가 성립하는 것은 정확히 이 $0$ 이상인 항들의 합이 $0$일 때이다. 합의 (1)의 (iii)과 (5)의 (iii)에 의해 각 항은 합 이하이므로, 그것은 정확히 모든 항이 $0$일 때이고, $q(b) > 0$이므로 정확히 모든 $b \in \operatorname{supp} q$에서 $\operatorname{H}(p_b) = 0$일 때이다. 다시 같은 항목의 (1)에 의해 이것은 다음과 같은 말이다.

(가) 모든 $b \in \operatorname{supp} q$에 대하여 $p_b(a) = 1$인 $a \in A_b$가 있다.

(가)가 $\varphi$의 $\operatorname{supp} p$로의 제한이 단사라는 것과 같음을 보이자.

(가)를 가정하고, $a, a' \in \operatorname{supp} p$이고 $\varphi(a) = \varphi(a') = b$라 하자. $q(b) \ge p(a) > 0$이므로 $b \in \operatorname{supp} q$이고, $p_b(a'') = 1$인 $a'' \in A_b$가 있다. $\sum_{x \in A_b} p_b(x) = 1$이므로 합의 (5)의 (ii)에 의해 $A_b - \{a''\}$ 위의 $p_b$의 합은 $0$이고, 앞에서처럼 그 위에서 $p_b$의 값은 모두 $0$이다. $p_b(a)$와 $p_b(a')$은 양수이므로 $a = a'' = a'$이다.

거꾸로 $\varphi$의 $\operatorname{supp} p$로의 제한이 단사라 하고 $b \in \operatorname{supp} q$라 하자. $q(b) > 0$이므로 $A_b$의 점에서 $p$의 값이 모두 $0$일 수는 없고, $p(a) > 0$인 $a \in A_b$가 있다. $x \in A_b$이고 $x \ne a$이면 $\varphi(x) = \varphi(a)$이므로 단사라는 가정에 의해 $x \notin \operatorname{supp} p$이고 $p(x) = 0$이다. 합의 (5)의 (iii)과 (1)의 (iii)에 의해 $q(b) = p(a)$이고 $p_b(a) = 1$이다.

**(4)의 증명.** $A = X(\Omega)$로 두면 분포의 (1), (2)에 의해 $A$는 공집합이 아니고 $m_X \in \operatorname{PM}(A)$이다. 분포의 (6)에 의해 $\psi(X)(\Omega) = \psi(A)$이고, [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 이것은 유한집합이다. $B = \psi(A)$로 두고, $\psi$를 $A$로 제한하여 얻는 함수를 $\varphi : A \to B$라 하자. $y \in B$이면 분포의 (6)에 의해 $P(\psi(X) = y)$는 $A \cap \psi^{-1}(\{y\}) = \varphi^{-1}(\{y\})$ 위에서 $m_X$를 더한 것이다. $A$가 유한집합이므로 [[discrete-probability-space|이산 확률공간]]의 (3)을 $(A, m_X)$에 써서 이것을 유한집합 위의 합으로 보아도 된다. 따라서 $p = m_X$로 두면 $q = m_{\psi(X)}$이다. (3)에 의해
$$
\begin{aligned}
\operatorname{H}(\psi(X)) &= \operatorname{H}(q) \\
&\le \operatorname{H}(p) = \operatorname{H}(X)
\end{aligned}
$$
이고, 등호는 정확히 $\varphi$의 $\operatorname{supp} m_X$로의 제한이 단사일 때 성립한다. 분포의 (1)에 의해 $S - X(\Omega)$의 점 $x$에서는 $P(X = x) = 0$이므로 $\operatorname{supp} m_X = \{x \in S : 0 < P(X = x)\}$이고, 이 집합 위에서 $\varphi$와 $\psi$의 값은 같다.

**(5)의 증명.** 합의 (7)에 의해 $B \times C$는 유한집합이고
$$
\begin{aligned}
&\sum_{(b, c) \in B \times C} \mu(b)\,r_b(c) \\
&\quad = \sum_{b \in B} \mu(b) \sum_{c \in C} r_b(c) \\
&\quad = \sum_{b \in B} \mu(b) = 1
\end{aligned}
$$
이다. $w$의 값은 $0$ 이상이고 $B \times C$는 공집합이 아니므로 $w \in \operatorname{PM}(B \times C)$이다. 모든 $b \in B$, $c \in C$에서 nlog의 (4)에 의해
$$
\begin{aligned}
&\operatorname{nlog}(\mu(b)\,r_b(c)) \\
&\quad = r_b(c) \operatorname{nlog}(\mu(b)) \\
&\qquad + \mu(b) \operatorname{nlog}(r_b(c))
\end{aligned}
$$
이다. $c$에 대하여 더하면 $\operatorname{nlog}(\mu(b)) + \mu(b)\operatorname{H}(r_b)$이고, 이것을 $b$에 대하여 더하면 합의 (7)과 (4)의 (i)에 의해 진술의 등식을 얻는다. 모든 $r_b$가 $r$이면 마지막 합은 $\operatorname{H}(r)\sum_{b \in B}\mu(b) = \operatorname{H}(r)$이다.
:::

## 예시와 반례

:::example[두 점을 묶어 계산하기]
$A = \{1, 2, 3\}$, $p = (3/8, 3/8, 1/4)$이고 $1$과 $2$를 한 조각으로, $3$을 다른 조각으로 묶읍시다. 조각의 확률은 $3/4$과 $1/4$이고, 첫 조각 안에서의 비율은 $(1/2, 1/2)$, 둘째 조각 안에서의 비율은 한 점에 $1$입니다. (2)에 의해
$$
\begin{aligned}
\operatorname{H}(p) &= \operatorname{h}(1/4) + \tfrac{3}{4}\ln 2 + \tfrac{1}{4} \cdot 0 \\
&= \tfrac{11}{4}\ln 2 - \tfrac{3}{4}\ln 3 \\
&\approx 1.0822
\end{aligned}
$$
입니다. $\operatorname{h}$는 [[binary-entropy-function|이진 엔트로피 함수]]이고 $\operatorname{h}(1/4) = 2\ln 2 - \frac{3}{4}\ln 3$입니다.
:::

:::example[두 번째 뽑기가 첫 결과에 달린 경우]
주머니 $b = 1$에는 $1$, $2$가 하나씩, 주머니 $b = 2$에는 $1$만 들어 있습니다. 주머니를 $1/3$, $2/3$의 확률로 고르고 그 안에서 수를 고르게 뽑습니다. (5)에서 $\mu = (1/3, 2/3)$, $\operatorname{H}(r_1) = \ln 2$, $\operatorname{H}(r_2) = 0$이므로 고른 주머니와 수의 쌍의 엔트로피는
$$
\operatorname{h}(1/3) + \tfrac{1}{3}\ln 2 = \ln 3 - \tfrac{1}{3}\ln 2
$$
이고 약 $0.8676$입니다. 쌍의 확률은 $(1, 1)$과 $(1, 2)$에서 $1/6$, $(2, 1)$에서 $2/3$이어서, 정의로 직접 계산해도 $\frac{1}{3}\ln 6 + \frac{2}{3}\ln\frac{3}{2}$으로 같은 값입니다.
:::

:::counterexample[조각의 확률을 곱하지 않고 더한 경우]
첫 예시에서 조각의 확률을 곱하지 않고 $\operatorname{H}(q) + \operatorname{H}(p_b)$들을 그대로 더하면 $\operatorname{h}(1/4) + \ln 2 \approx 1.2555$입니다. 이것은 점이 셋인 집합 위의 가장 큰 엔트로피 $\ln 3 \approx 1.0986$보다도 큽니다. (2)에서 $q(b)$를 뺄 수는 없습니다.
:::

:::counterexample[단사가 아닌데도 등호가 성립하는 경우]
$A = \{1, 2, 3\}$, $p = (1/3, 2/3, 0)$이고 $\varphi(1) = 1$, $\varphi(2) = \varphi(3) = 2$라 합시다. $\varphi$는 단사가 아니지만 $q = (1/3, 2/3)$이고 $\operatorname{H}(q) = \operatorname{H}(p)$입니다. $2$와 묶인 점 $3$의 확률이 $0$이어서 잃은 것이 없습니다. (3)의 등호 조건이 $A$가 아니라 $\operatorname{supp} p$ 위에서의 단사인 까닭입니다.
:::

## 확인 질문

:::check[조각 하나의 엔트로피 $\operatorname{H}(p_b)$는 $\operatorname{H}(p)$ 이하인가?]
그렇지 않을 수 있습니다. 한 점의 확률이 $0.9$이고 나머지 열 점의 확률이 $0.01$씩인 분포를 생각하고 그 열 점을 한 조각으로 묶읍시다. 조각의 확률은 $0.1$이고 $\operatorname{H}(p_b) = \ln 10 \approx 2.3026$입니다. 그러나 $\operatorname{H}(p) = \operatorname{h}(0.1) + 0.1\ln 10 \approx 0.5553$입니다. (2)가 말하는 것은 조각의 확률로 평균한 값이 $\operatorname{H}(p)$ 이하라는 것뿐입니다.
:::

:::check[$X$에서 $Y$를, $Y$에서 $X$를 계산할 수 있으면 두 엔트로피는 같은가?]
같습니다. $X(\Omega)$가 유한집합이고 $Y = \psi(X)$, $X = \theta(Y)$인 함수 $\psi$, $\theta$가 있으면, (4)를 두 번 써서 $\operatorname{H}(Y) \le \operatorname{H}(X)$와 $\operatorname{H}(X) \le \operatorname{H}(Y)$를 얻습니다.
:::

---
title: 유한 분할의 엔트로피
title_en: Entropy of a Finite Partition
aliases: [분할의 엔트로피, 분할의 조건부 엔트로피, 유한 분할, 유한 가법 확률, entropy of a partition, conditional entropy of partitions, finite measurable partition, finitely additive probability]
kind: definition
field: dynamical-systems
msc: ["28D20", "37A35", "94A17"]
level: undergrad
summary: "집합대수의 원소들로 전체를 유한 개의 조각으로 나누는 것을 유한 분할이라 하고, 조각들의 확률분포의 엔트로피를 분할의 엔트로피로 정한다. 조건부 엔트로피와 연쇄 법칙, 준가법성을 정보이론의 것에서 옮겨 오고, 거의 같은 두 분할의 엔트로피가 가깝다는 것을 증명한다."
requires: [set-algebra-probability, measure-preserving-map, algebra-of-intervals-in-unit-interval, set-algebra-probability-from-a-measure-space, finite-set, number-of-functions, image-and-preimage, function-composition, injective-surjective-bijective, sum-over-a-finite-set, mathematical-induction, order-properties-of-reals, natural-logarithm, laws-of-logarithm, x-log-x-function, continuous-function, continuity-of-sum-and-product, discrete-probability-space, conditional-probability, random-variable-and-its-distribution, independent-random-variables, entropy-of-a-finite-distribution, bounds-of-entropy, binary-entropy-function, joint-and-conditional-entropy, chain-rule-for-entropy, conditioning-reduces-entropy, conditional-mutual-information, fano-inequality]
sources:
  - ref: shi-ergodic-theory-notes
    loc: "Week 9: Theorem 9.1, Proposition 9.3, Corollary 9.4 (p.16), Lemma 9.5, Lemma 9.6 (p.17)"
    checked: original
    note: "출처는 확률공간의 유한 분할이나 가산 분할을 집합족으로 다루고 이 진술들을 증명 없이 적는다. 이 항목은 유한 분할만 다루고, 조각에 이름을 붙인 함수로 적어 빈 조각을 허락한다. Theorem 9.1 이 (3)의 (i)의 위 끝, Proposition 9.3 의 (2)가 (4)의 (i), (3)이 (4)의 (ii), (4)가 (3)의 (iii), Corollary 9.4 의 (1)이 (5)의 (ii)의 부등식, Lemma 9.5 가 (7)의 (iii), Lemma 9.6 이 (6)에 해당한다. (7)의 (i)의 구체적인 한계는 파노 부등식에서 얻는다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "12절의 (12.36), (12.37) (p.118), (12.41)–(12.44)와 Lemma 12.9 (p.119)"
    checked: original
    note: "(12.37)이 분할의 엔트로피, (12.42)가 조건부 엔트로피이고 밑은 자연로그이다. Lemma 12.9 의 (12.46)–(12.48)이 (4)의 (i)과 (5)의 부등식, (12.49)의 첫째와 셋째 부등식이 (4)의 (ii), 가운데 등식이 (3)의 (iii)의 한 방향에 해당한다. 출처는 증명을 Exercise 12.10 으로 남긴다. 이 항목은 정보이론의 유한 확률분포의 정리를 (2)로 옮겨 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
집합대수와 그 위의 확률, 집합대수 확률공간은 [[set-algebra-probability|집합대수와 그 위의 확률]]의 것이고, 역상은 [[image-and-preimage|상과 역상]], 합성은 [[function-composition|함수의 합성]]의 것이다. $\operatorname{PM}(J)$, $\operatorname{supp} p$와 $p \in \operatorname{PM}(J)$의 엔트로피 $\operatorname{H}(p)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이다. 곧 $\operatorname{H}(p) = \sum_{j \in J} \operatorname{nlog}(p(j))$이고, $\operatorname{nlog}(t)$는 $t > 0$일 때 $-t \ln t$, $t = 0$일 때 $0$이다([[x-log-x-function|함수 −x ln x]]). 로그는 [[natural-logarithm|자연로그]]이고 $\operatorname{h}$는 [[binary-entropy-function|이진 엔트로피 함수]]이다. 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이고, 집합 $J$의 원소의 길이 $n$인 열($n \ge 0$) 전체의 집합을 $J^n$으로 쓴다([[number-of-functions|함수의 개수]]의 진술의 열). $J^0$의 원소는 빈 열 하나이다. 원소의 개수 $|J|$는 실수로 본다.

**유한 가법 확률.** $\mathcal{A}$가 $X$ 위의 집합대수라 하자. 함수 $\mu : \mathcal{A} \to \mathbb{R}$가 $\mathcal{A}$ 위의 **유한 가법 확률**(finitely additive probability)인 것은 정확히 모든 $A \in \mathcal{A}$에서 $\mu(A) \ge 0$이고, $\mu(X) = 1$이며, $A \cap B = \emptyset$인 $\mathcal{A}$의 모든 원소 $A$, $B$에서 $\mu(A \cup B) = \mu(A) + \mu(B)$일 때이다. [[set-algebra-probability|집합대수와 그 위의 확률]]의 (2)의 (ii)에 의해 $\mathcal{A}$ 위의 확률은 유한 가법 확률이다. 아래에서 $\mu$는 $X$ 위의 집합대수 $\mathcal{A}$ 위의 유한 가법 확률이다. 가산 가법성은 쓰지 않는다.

**유한 분할.** $J$가 유한집합일 때 함수 $\xi : X \to J$가 $X$의 ($\mathcal{A}$에 대한) **유한 분할**(finite partition)인 것은 정확히 모든 $j \in J$에서
$$
\{\xi = j\} = \xi^{-1}(\{j\})
$$
가 $\mathcal{A}$의 원소일 때이다. $\{\xi = j\}$를 $\xi$의 **조각**이라 한다. 조각은 공집합이어도 되고 확률이 $0$이어도 된다. $j$에서의 값이 $\mu(\{\xi = j\})$인 함수 $p_\xi : J \to \mathbb{R}$를 $\xi$의 **분포**라 한다.

$\xi : X \to J$, $\eta : X \to K$가 유한 분할이면 $x$에서의 값이 $(\xi(x), \eta(x))$인 함수 $X \to J \times K$를 $(\xi, \eta)$로 쓰고, $(\xi, (\eta, \zeta))$를 $(\xi, \eta, \zeta)$로 쓴다. $n$이 $0$ 이상인 정수이고 $\xi_1, \dots, \xi_n : X \to J$가 유한 분할이면 $x$에서의 값이 $i$번째 항이 $\xi_i(x)$인 열인 함수 $X \to J^n$을 $(\xi_1, \dots, \xi_n)$으로 쓴다. $n = 2$일 때의 이 함수와 앞의 $(\xi_1, \xi_2) : X \to J \times J$는 쌍과 길이 $2$인 열을 바꾸는 전단사로 이어지므로 아래의 엔트로피가 모두 같다((4)의 (ii)).

**엔트로피.** 유한 분할 $\xi$의 **엔트로피**(entropy)를
$$
\begin{aligned}
\operatorname{H}(\xi) &= \operatorname{H}(p_\xi) \\
&= \sum_{j \in J} \operatorname{nlog}\bigl(\mu(\{\xi = j\})\bigr)
\end{aligned}
$$
로 정한다. $\mu$를 밝혀야 하면 $\operatorname{H}_\mu(\xi)$로 쓴다.

**조건부 엔트로피.** $\xi : X \to J$, $\eta : X \to K$가 유한 분할이라 하자. $p_\eta(k) > 0$인 $k \in K$마다 $j \in J$에서의 값이
$$
p_{\xi \mid k}(j) = \frac{\mu(\{\xi = j\} \cap \{\eta = k\})}{p_\eta(k)}
$$
인 함수를 $p_{\xi \mid k}$라 하고,
$$
\operatorname{H}(\xi \mid \eta) = \sum_{k \in \operatorname{supp} p_\eta} p_\eta(k) \operatorname{H}(p_{\xi \mid k})
$$
를 $\eta$가 주어졌을 때 $\xi$의 **조건부 엔트로피**(conditional entropy)라 한다. 확률이 $0$인 조각은 이 합에 들어가지 않는다. $\operatorname{H}((\xi, \eta))$를 $\operatorname{H}(\xi, \eta)$로, $\operatorname{H}(\xi \mid (\eta, \zeta))$를 $\operatorname{H}(\xi \mid \eta, \zeta)$로, $\operatorname{H}((\xi, \eta) \mid \zeta)$를 $\operatorname{H}(\xi, \eta \mid \zeta)$로 쓴다.

다음이 성립한다. 아래에서 $J$, $J'$, $K$, $K'$, $L$은 유한집합이고 $\xi : X \to J$, $\eta : X \to K$, $\zeta : X \to L$은 유한 분할이다.

1. (유한 가법 확률과 분할)
   - (i) $\mu(\emptyset) = 0$이고 $X$와 $J$는 공집합이 아니다. $I$가 유한집합이고 $I$의 원소 $i$마다 $\mathcal{A}$의 원소 $A_i$가 정해져 있으면 $\mu\bigl(\bigcup \{A_i : i \in I\}\bigr) \le \sum_{i \in I} \mu(A_i)$이고, $A_i$들이 서로소이면 등호가 성립한다. $A \subseteq B$인 $\mathcal{A}$의 원소 $A$, $B$에서 $\mu(A) \le \mu(B) \le 1$이다.
   - (ii) $W \subseteq J$이면 $\xi^{-1}(W) \in \mathcal{A}$이고 $\mu(\xi^{-1}(W)) = \sum_{j \in W} p_\xi(j)$이다. $p_\xi \in \operatorname{PM}(J)$이고, $p_\eta(k) > 0$이면 $p_{\xi \mid k} \in \operatorname{PM}(J)$이다.
   - (iii) $(\xi, \eta)$는 유한 분할이고, $J$에 값을 갖는 유한 분할 $\xi_1, \dots, \xi_n$에 대한 $(\xi_1, \dots, \xi_n)$도 유한 분할이다. $\alpha : J \to J'$이 함수이면 $\alpha \circ \xi$는 유한 분할이다. $J \subseteq J'$이면 $\xi$는 $J'$에 값을 갖는 유한 분할이기도 하고, 그렇게 보아도 $\operatorname{H}(\xi)$, $\operatorname{H}(\xi \mid \eta)$, $\operatorname{H}(\eta \mid \xi)$는 바뀌지 않는다.
   - (iv) $\xi, \xi' : X \to J$가 유한 분할이면 $\{\xi \ne \xi'\} = \{x \in X : \xi(x) \ne \xi'(x)\}$는 $\mathcal{A}$의 원소이다.
2. (정보이론의 엔트로피와의 관계)
   - (i) $\alpha : L \to J$, $\beta : L \to K$가 함수라 하자. $(L, p_\zeta)$는 [[discrete-probability-space|이산 확률공간]]이고, 그 위의 함수 $\alpha$, $\beta$의 엔트로피와 [[joint-and-conditional-entropy|조건부 엔트로피]]에 대하여
     $$
     \begin{gathered}
     \operatorname{H}(\alpha \circ \zeta) = \operatorname{H}(\alpha), \\
     \operatorname{H}(\alpha \circ \zeta \mid \beta \circ \zeta) = \operatorname{H}(\alpha \mid \beta)
     \end{gathered}
     $$
     이다.
   - (ii) $(\Omega, m)$이 이산 확률공간이고 $P$가 그 확률이며 $(X, \mathcal{A}, \mu) = (\Omega, \mathscr{P}(\Omega), P)$이면, 이 항목의 $\operatorname{H}(\xi)$, $\operatorname{H}(\xi \mid \eta)$는 $\xi$, $\eta$를 $\Omega$ 위의 함수로 본 정보이론의 것과 같다.
3. (범위와 $0$이 되는 경우)
   - (i) $0 \le \operatorname{H}(\xi) \le \ln |J|$이다. $\operatorname{H}(\xi) = 0$인 것은 정확히 $\mu(\{\xi = j\}) = 1$인 $j \in J$가 있을 때이고, $\operatorname{H}(\xi) = \ln |J|$인 것은 정확히 모든 조각의 확률이 $1/|J|$일 때이다.
   - (ii) $0 \le \operatorname{H}(\xi \mid \eta) \le \ln |J|$이다.
   - (iii) $\operatorname{H}(\xi \mid \eta) = 0$인 것은 정확히 $\mu(\{\xi \ne \alpha \circ \eta\}) = 0$인 함수 $\alpha : K \to J$가 있을 때이다.
4. (연쇄 법칙과 함수를 합성한 분할)
   - (i)
     $$
     \begin{aligned}
     &\operatorname{H}(\xi, \eta) = \operatorname{H}(\eta) + \operatorname{H}(\xi \mid \eta), \\
     &\operatorname{H}(\xi, \eta \mid \zeta) \\
     &\quad = \operatorname{H}(\eta \mid \zeta) + \operatorname{H}(\xi \mid \eta, \zeta)
     \end{aligned}
     $$
     이다.
   - (ii) $\alpha : J \to J'$, $\beta : K \to K'$이 함수이면 $\operatorname{H}(\alpha \circ \xi) \le \operatorname{H}(\xi)$, $\operatorname{H}(\alpha \circ \xi \mid \eta) \le \operatorname{H}(\xi \mid \eta)$, $\operatorname{H}(\xi \mid \eta) \le \operatorname{H}(\xi \mid \beta \circ \eta)$이다. $\alpha$가 단사이면 앞의 두 부등식에서, $\beta$가 단사이면 마지막 부등식에서 등호가 성립한다.
5. (조건을 걸기와 준가법성)
   - (i) $\operatorname{H}(\xi \mid \eta, \zeta) \le \operatorname{H}(\xi \mid \zeta)$이고 $\operatorname{H}(\xi \mid \eta) \le \operatorname{H}(\xi)$이다.
   - (ii) $\operatorname{H}(\xi, \eta) \le \operatorname{H}(\xi) + \operatorname{H}(\eta)$이다. $\operatorname{H}(\xi, \eta) = \operatorname{H}(\xi) + \operatorname{H}(\eta)$인 것, $\operatorname{H}(\xi \mid \eta) = \operatorname{H}(\xi)$인 것, 모든 $j \in J$, $k \in K$에서 $\mu(\{\xi = j\} \cap \{\eta = k\}) = p_\xi(j)\,p_\eta(k)$인 것은 서로 같은 말이다.
   - (iii) $n$이 $0$ 이상인 정수이고 $\xi_1, \dots, \xi_n : X \to J$와 $\eta_1, \dots, \eta_n : X \to K$가 유한 분할이면
     $$
     \begin{aligned}
     &\operatorname{H}\bigl((\xi_1, \dots, \xi_n) \\
     &\qquad \mid (\eta_1, \dots, \eta_n)\bigr) \\
     &\quad \le \sum_{i=1}^{n} \operatorname{H}(\xi_i \mid \eta_i)
     \end{aligned}
     $$
     이다.
6. (확률을 보존하는 함수) $\nu$가 집합 $Y$ 위의 집합대수 $\mathcal{B}$ 위의 유한 가법 확률이고, 함수 $\varphi : X \to Y$가 모든 $B \in \mathcal{B}$에서 $\varphi^{-1}(B) \in \mathcal{A}$, $\mu(\varphi^{-1}(B)) = \nu(B)$를 만족한다고 하자. $\theta$, $\theta'$이 $Y$의 유한 분할이면 $\theta \circ \varphi$, $\theta' \circ \varphi$는 $X$의 유한 분할이고
   $$
   \begin{gathered}
   \operatorname{H}_\mu(\theta \circ \varphi) = \operatorname{H}_\nu(\theta), \\
   \operatorname{H}_\mu(\theta \circ \varphi \mid \theta' \circ \varphi) = \operatorname{H}_\nu(\theta \mid \theta')
   \end{gathered}
   $$
   이다. 특히 $T$가 집합대수 확률공간 $(X, \mathcal{A}, \mu)$의 [[measure-preserving-map|보측변환]]이면 $\operatorname{H}(\xi \circ T) = \operatorname{H}(\xi)$이고 $\operatorname{H}(\xi \circ T \mid \eta \circ T) = \operatorname{H}(\xi \mid \eta)$이다.
7. (거의 같은 분할) $\xi, \xi' : X \to J$가 유한 분할이고 $\delta = \mu(\{\xi \ne \xi'\})$라 하자.
   - (i) $\operatorname{H}(\xi \mid \xi') \le \operatorname{h}(\delta) + \delta \ln |J|$이다.
   - (ii) $|\operatorname{H}(\xi) - \operatorname{H}(\xi')| \le \operatorname{h}(\delta) + \delta \ln |J|$이다.
   - (iii) 모든 양의 실수 $\varepsilon$과 자연수 $r$에 대하여, $0 \le t \le \delta_0$이면 $\operatorname{h}(t) + t \ln r < \varepsilon$인 실수 $0 < \delta_0 \le 1$이 있다. 따라서 $|J| \le r$이고 $\delta \le \delta_0$이면 $\operatorname{H}(\xi \mid \xi') < \varepsilon$이다. $\delta_0$은 $\varepsilon$과 $r$만 보고 잡을 수 있다.
:::

:::english
Algebras of sets, probabilities on them, and set-algebra probability spaces are as in the entry on algebras of sets and probabilities on them; preimages and compositions are as in the corresponding entries. $\operatorname{PM}(J)$, $\operatorname{supp} p$ and the entropy $\operatorname{H}(p)$ of $p \in \operatorname{PM}(J)$ are as in the entry on the entropy of a finite distribution. That is, $\operatorname{H}(p) = \sum_{j \in J} \operatorname{nlog}(p(j))$, where $\operatorname{nlog}(t)$ is $-t \ln t$ for $t > 0$ and $0$ for $t = 0$. The logarithm is the natural logarithm and $\operatorname{h}$ is the binary entropy function. Sums are sums over finite sets, and $J^n$ denotes the set of all sequences of length $n$ ($n \ge 0$) of elements of a set $J$. The only element of $J^0$ is the empty sequence. The number of elements $|J|$ is regarded as a real number.

**Finitely additive probabilities.** Let $\mathcal{A}$ be an algebra of sets on $X$. A function $\mu : \mathcal{A} \to \mathbb{R}$ is a **finitely additive probability** on $\mathcal{A}$ if and only if $\mu(A) \ge 0$ for every $A \in \mathcal{A}$, $\mu(X) = 1$, and $\mu(A \cup B) = \mu(A) + \mu(B)$ for all $A, B \in \mathcal{A}$ with $A \cap B = \emptyset$. By (2)(ii) of the entry on algebras of sets and probabilities on them, a probability on $\mathcal{A}$ is a finitely additive probability. Below, $\mu$ is a finitely additive probability on an algebra of sets $\mathcal{A}$ on $X$. Countable additivity is not used.

**Finite partitions.** For a finite set $J$, a function $\xi : X \to J$ is a **finite partition** of $X$ (with respect to $\mathcal{A}$) if and only if for every $j \in J$ the set
$$
\{\xi = j\} = \xi^{-1}(\{j\})
$$
is an element of $\mathcal{A}$. The sets $\{\xi = j\}$ are called the **pieces** of $\xi$. A piece may be empty and may have probability $0$. The function $p_\xi : J \to \mathbb{R}$ whose value at $j$ is $\mu(\{\xi = j\})$ is called the **distribution** of $\xi$.

If $\xi : X \to J$ and $\eta : X \to K$ are finite partitions, $(\xi, \eta)$ denotes the function $X \to J \times K$ whose value at $x$ is $(\xi(x), \eta(x))$, and $(\xi, (\eta, \zeta))$ is written $(\xi, \eta, \zeta)$. If $n$ is a nonnegative integer and $\xi_1, \dots, \xi_n : X \to J$ are finite partitions, $(\xi_1, \dots, \xi_n)$ denotes the function $X \to J^n$ whose value at $x$ is the sequence with $i$-th term $\xi_i(x)$. For $n = 2$ this function and the function $(\xi_1, \xi_2) : X \to J \times J$ above are related by the bijection between pairs and sequences of length $2$, so all entropies below agree (by (4)(ii)).

**Entropy.** The **entropy** of a finite partition $\xi$ is defined by
$$
\begin{aligned}
\operatorname{H}(\xi) &= \operatorname{H}(p_\xi) \\
&= \sum_{j \in J} \operatorname{nlog}\bigl(\mu(\{\xi = j\})\bigr) .
\end{aligned}
$$
If $\mu$ has to be specified, we write $\operatorname{H}_\mu(\xi)$.

**Conditional entropy.** Let $\xi : X \to J$ and $\eta : X \to K$ be finite partitions. For each $k \in K$ with $p_\eta(k) > 0$ let $p_{\xi \mid k}$ be the function whose value at $j \in J$ is
$$
p_{\xi \mid k}(j) = \frac{\mu(\{\xi = j\} \cap \{\eta = k\})}{p_\eta(k)} ,
$$
and call
$$
\operatorname{H}(\xi \mid \eta) = \sum_{k \in \operatorname{supp} p_\eta} p_\eta(k) \operatorname{H}(p_{\xi \mid k})
$$
the **conditional entropy** of $\xi$ given $\eta$. Pieces of probability $0$ do not enter this sum. We write $\operatorname{H}(\xi, \eta)$ for $\operatorname{H}((\xi, \eta))$, $\operatorname{H}(\xi \mid \eta, \zeta)$ for $\operatorname{H}(\xi \mid (\eta, \zeta))$, and $\operatorname{H}(\xi, \eta \mid \zeta)$ for $\operatorname{H}((\xi, \eta) \mid \zeta)$.

The following hold. Below, $J$, $J'$, $K$, $K'$, $L$ are finite sets and $\xi : X \to J$, $\eta : X \to K$, $\zeta : X \to L$ are finite partitions.

1. (Finitely additive probabilities and partitions)
   - (i) $\mu(\emptyset) = 0$, and $X$ and $J$ are nonempty. If $I$ is a finite set and an element $A_i$ of $\mathcal{A}$ is given for each $i \in I$, then $\mu\bigl(\bigcup \{A_i : i \in I\}\bigr) \le \sum_{i \in I} \mu(A_i)$, with equality if the $A_i$ are pairwise disjoint. If $A \subseteq B$ are elements of $\mathcal{A}$, then $\mu(A) \le \mu(B) \le 1$.
   - (ii) If $W \subseteq J$, then $\xi^{-1}(W) \in \mathcal{A}$ and $\mu(\xi^{-1}(W)) = \sum_{j \in W} p_\xi(j)$. We have $p_\xi \in \operatorname{PM}(J)$, and $p_{\xi \mid k} \in \operatorname{PM}(J)$ if $p_\eta(k) > 0$.
   - (iii) $(\xi, \eta)$ is a finite partition, and so is $(\xi_1, \dots, \xi_n)$ for finite partitions $\xi_1, \dots, \xi_n$ with values in $J$. If $\alpha : J \to J'$ is a function, $\alpha \circ \xi$ is a finite partition. If $J \subseteq J'$, then $\xi$ is also a finite partition with values in $J'$, and regarding it so does not change $\operatorname{H}(\xi)$, $\operatorname{H}(\xi \mid \eta)$ and $\operatorname{H}(\eta \mid \xi)$.
   - (iv) If $\xi, \xi' : X \to J$ are finite partitions, then $\{\xi \ne \xi'\} = \{x \in X : \xi(x) \ne \xi'(x)\}$ is an element of $\mathcal{A}$.
2. (Relation to entropy in information theory)
   - (i) Let $\alpha : L \to J$ and $\beta : L \to K$ be functions. Then $(L, p_\zeta)$ is a discrete probability space, and for the entropy and conditional entropy of the functions $\alpha$, $\beta$ on it
     $$
     \begin{gathered}
     \operatorname{H}(\alpha \circ \zeta) = \operatorname{H}(\alpha), \\
     \operatorname{H}(\alpha \circ \zeta \mid \beta \circ \zeta) = \operatorname{H}(\alpha \mid \beta) .
     \end{gathered}
     $$
   - (ii) If $(\Omega, m)$ is a discrete probability space with probability $P$ and $(X, \mathcal{A}, \mu) = (\Omega, \mathscr{P}(\Omega), P)$, then $\operatorname{H}(\xi)$ and $\operatorname{H}(\xi \mid \eta)$ of this entry equal those of information theory for $\xi$, $\eta$ regarded as functions on $\Omega$.
3. (Bounds and vanishing)
   - (i) $0 \le \operatorname{H}(\xi) \le \ln |J|$. We have $\operatorname{H}(\xi) = 0$ if and only if $\mu(\{\xi = j\}) = 1$ for some $j \in J$, and $\operatorname{H}(\xi) = \ln |J|$ if and only if every piece has probability $1/|J|$.
   - (ii) $0 \le \operatorname{H}(\xi \mid \eta) \le \ln |J|$.
   - (iii) $\operatorname{H}(\xi \mid \eta) = 0$ if and only if there is a function $\alpha : K \to J$ with $\mu(\{\xi \ne \alpha \circ \eta\}) = 0$.
4. (Chain rule and partitions composed with functions)
   - (i)
     $$
     \begin{aligned}
     &\operatorname{H}(\xi, \eta) = \operatorname{H}(\eta) + \operatorname{H}(\xi \mid \eta), \\
     &\operatorname{H}(\xi, \eta \mid \zeta) \\
     &\quad = \operatorname{H}(\eta \mid \zeta) + \operatorname{H}(\xi \mid \eta, \zeta) .
     \end{aligned}
     $$
   - (ii) If $\alpha : J \to J'$ and $\beta : K \to K'$ are functions, then $\operatorname{H}(\alpha \circ \xi) \le \operatorname{H}(\xi)$, $\operatorname{H}(\alpha \circ \xi \mid \eta) \le \operatorname{H}(\xi \mid \eta)$ and $\operatorname{H}(\xi \mid \eta) \le \operatorname{H}(\xi \mid \beta \circ \eta)$. Equality holds in the first two if $\alpha$ is injective, and in the last if $\beta$ is injective.
5. (Conditioning and subadditivity)
   - (i) $\operatorname{H}(\xi \mid \eta, \zeta) \le \operatorname{H}(\xi \mid \zeta)$ and $\operatorname{H}(\xi \mid \eta) \le \operatorname{H}(\xi)$.
   - (ii) $\operatorname{H}(\xi, \eta) \le \operatorname{H}(\xi) + \operatorname{H}(\eta)$. The following are equivalent: $\operatorname{H}(\xi, \eta) = \operatorname{H}(\xi) + \operatorname{H}(\eta)$; $\operatorname{H}(\xi \mid \eta) = \operatorname{H}(\xi)$; $\mu(\{\xi = j\} \cap \{\eta = k\}) = p_\xi(j)\,p_\eta(k)$ for all $j \in J$, $k \in K$.
   - (iii) If $n$ is a nonnegative integer and $\xi_1, \dots, \xi_n : X \to J$ and $\eta_1, \dots, \eta_n : X \to K$ are finite partitions, then
     $$
     \begin{aligned}
     &\operatorname{H}\bigl((\xi_1, \dots, \xi_n) \\
     &\qquad \mid (\eta_1, \dots, \eta_n)\bigr) \\
     &\quad \le \sum_{i=1}^{n} \operatorname{H}(\xi_i \mid \eta_i) .
     \end{aligned}
     $$
6. (Functions preserving probability) Let $\nu$ be a finitely additive probability on an algebra of sets $\mathcal{B}$ on a set $Y$, and let $\varphi : X \to Y$ be a function with $\varphi^{-1}(B) \in \mathcal{A}$ and $\mu(\varphi^{-1}(B)) = \nu(B)$ for every $B \in \mathcal{B}$. If $\theta$, $\theta'$ are finite partitions of $Y$, then $\theta \circ \varphi$, $\theta' \circ \varphi$ are finite partitions of $X$ and
   $$
   \begin{gathered}
   \operatorname{H}_\mu(\theta \circ \varphi) = \operatorname{H}_\nu(\theta), \\
   \operatorname{H}_\mu(\theta \circ \varphi \mid \theta' \circ \varphi) = \operatorname{H}_\nu(\theta \mid \theta') .
   \end{gathered}
   $$
   In particular, if $T$ is a measure-preserving map of a set-algebra probability space $(X, \mathcal{A}, \mu)$, then $\operatorname{H}(\xi \circ T) = \operatorname{H}(\xi)$ and $\operatorname{H}(\xi \circ T \mid \eta \circ T) = \operatorname{H}(\xi \mid \eta)$.
7. (Nearly equal partitions) Let $\xi, \xi' : X \to J$ be finite partitions and let $\delta = \mu(\{\xi \ne \xi'\})$.
   - (i) $\operatorname{H}(\xi \mid \xi') \le \operatorname{h}(\delta) + \delta \ln |J|$.
   - (ii) $|\operatorname{H}(\xi) - \operatorname{H}(\xi')| \le \operatorname{h}(\delta) + \delta \ln |J|$.
   - (iii) For every positive real number $\varepsilon$ and every natural number $r$ there is a real number $0 < \delta_0 \le 1$ such that $\operatorname{h}(t) + t \ln r < \varepsilon$ whenever $0 \le t \le \delta_0$. Hence, if $|J| \le r$ and $\delta \le \delta_0$, then $\operatorname{H}(\xi \mid \xi') < \varepsilon$. The number $\delta_0$ can be chosen depending only on $\varepsilon$ and $r$.
:::

## 직관

유한 분할은 답이 유한 개인 질문입니다. 점 $x$를 $\mu$에 따라 고르고 "$x$는 어느 조각에 있는가?"를 물으면 답이 $\xi(x)$입니다. $\operatorname{H}(\xi)$는 답을 듣기 전의 불확실함을 하나의 수로 잰 것이고, $\operatorname{H}(\xi \mid \eta)$는 질문 $\eta$의 답을 먼저 들은 뒤에 $\xi$의 답에 남는 불확실함의 평균입니다.

이 수를 정하는 데에는 점들의 공간 $X$ 전체가 필요하지 않습니다. 유한 개의 조각과 그 확률만 있으면 됩니다. 그래서 $X$가 $[0, 1)$처럼 무한집합이어도 유한 분할 몇 개를 다루는 동안에는 답들의 유한집합 위의 확률분포를 다루는 것과 같습니다. (2)가 이것을 적은 것이고, 나머지 부등식은 대부분 정보이론의 정리를 (2)로 옮겨 얻습니다.

(7)은 질문을 조금 바꾸면 엔트로피도 조금 바뀐다는 말입니다. 두 질문의 답이 다를 확률 $\delta$가 작으면, $\xi'$의 답을 들은 사람은 "두 답이 다른가?"만 더 알면 거의 언제나 $\xi$의 답을 압니다. 이 추가 질문의 불확실함이 $\operatorname{h}(\delta)$이고, 답이 다를 때 남는 불확실함은 많아야 $\ln |J|$입니다.

## 성질의 증명

:::proof
[[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 번호를 "엔트로피의 (3)"처럼, [[joint-and-conditional-entropy|결합 엔트로피와 조건부 엔트로피]]의 번호를 "조건부의 (1)"처럼, [[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "합의 (6)"처럼 쓴다.

**(1)** (i) $\emptyset = \emptyset \cup \emptyset$이고 $\emptyset \cap \emptyset = \emptyset$이므로 $\mu(\emptyset) = 2\mu(\emptyset)$, 곧 $\mu(\emptyset) = 0$이다. $\mu(X) = 1$이므로 $X \ne \emptyset$이고, $\xi(x) \in J$인 $x \in X$가 있으므로 $J \ne \emptyset$이다. $A \subseteq B$이면 $B$는 서로소인 $A$와 $B - A$의 합집합이고 $\mu(B - A) \ge 0$이므로 $\mu(A) \le \mu(B)$이다. $B \subseteq X$이므로 $\mu(B) \le 1$이다.

$A$, $B$가 $\mathcal{A}$의 원소이면 $\mu(A \cup B) = \mu(A) + \mu(B - A) \le \mu(A) + \mu(B)$이다. $I$의 원소의 개수에 대한 [[mathematical-induction|귀납법]]을 쓴다. $I = \emptyset$이면 양변이 $0$이다. $I = I' \cup \{i_0\}$, $i_0 \notin I'$이면 $I'$에 대한 합집합과 $A_{i_0}$에 방금의 부등식을 쓰고, 서로소인 경우에는 유한 가법성을 쓴다.

(ii) $\xi^{-1}(W)$는 서로소인 조각 $\{\xi = j\}$($j \in W$)들의 합집합이다. 따라서 [[set-algebra-probability|집합대수와 그 위의 확률]]의 (1)의 (ii)에 의해 $\mathcal{A}$의 원소이고, (i)에 의해 확률이 합과 같다. $W = J$로 두면 $\sum_{j \in J} p_\xi(j) = \mu(X) = 1$이다. $p_\eta(k) > 0$이면 $\{\eta = k\}$는 서로소인 $\{\xi = j\} \cap \{\eta = k\}$($j \in J$)들의 합집합이므로 $\sum_{j \in J} p_{\xi \mid k}(j) = 1$이다.

(iii) $\{(\xi, \eta) = (j, k)\} = \{\xi = j\} \cap \{\eta = k\}$이고, $u \in J^n$이면 $\{(\xi_1, \dots, \xi_n) = u\}$는 $\{\xi_i = u_i\}$($1 \le i \le n$)들의 교집합이다($n = 0$이면 $X$이다). $J \times K$와 $J^n$은 유한집합이다(합의 (7), [[number-of-functions|함수의 개수]]의 (3)). $\{\alpha \circ \xi = j'\} = \xi^{-1}(\alpha^{-1}(\{j'\}))$은 (ii)에 의해 $\mathcal{A}$의 원소이다. $J \subseteq J'$이면 $J' - J$의 원소의 조각은 공집합이다. 그러므로 $p_\xi$와 $p_{\xi \mid k}$는 $J' - J$에서 값이 $0$인 함수로 넓혀질 뿐이어서 엔트로피가 같고(엔트로피의 (1)의 (ii)), $\operatorname{H}(\eta \mid \xi)$의 합은 확률이 양수인 조각에만 걸치므로 그대로이다.

(iv) $\{\xi \ne \xi'\}$은 $(\xi, \xi')$에 의한 $\{(j, j') \in J \times J : j \ne j'\}$의 역상이므로 (iii)과 (ii)에서 나온다.

**(2)** (i) $L$은 공집합이 아닌 유한집합이고 $p_\zeta \in \operatorname{PM}(L)$이므로 $(L, p_\zeta)$는 이산 확률공간이다. 그 확률을 $P$라 하면 $P(E) = \sum_{l \in E} p_\zeta(l)$이다. $j \in J$, $k \in K$에 대하여 (1)의 (ii)를 $\zeta$에 쓰면
$$
\begin{aligned}
&\mu(\{\alpha \circ \zeta = j\}) \\
&\quad = \mu(\zeta^{-1}(\alpha^{-1}(\{j\}))) = P(\alpha = j), \\
&\mu(\{\alpha \circ \zeta = j\} \cap \{\beta \circ \zeta = k\}) \\
&\quad = P(\alpha = j, \beta = k), \\
&\mu(\{\beta \circ \zeta = k\}) = P(\beta = k)
\end{aligned}
$$
이다. 첫 식과 엔트로피의 (3)의 (i)에 의해 $\operatorname{H}(\alpha) = \sum_{j \in J} \operatorname{nlog}(P(\alpha = j)) = \operatorname{H}(\alpha \circ \zeta)$이다. $P(\beta = k) > 0$이면 조건부의 (1)의 (i)에서 $S_0 = J$로 두어
$$
\begin{aligned}
&\operatorname{H}(\alpha \mid \beta = k) \\
&\quad = \sum_{j \in J} \operatorname{nlog}\bigl(P(\alpha = j \mid \beta = k)\bigr)
\end{aligned}
$$
를 얻고, 이것은 $\xi = \alpha \circ \zeta$, $\eta = \beta \circ \zeta$로 둔 $\operatorname{H}(p_{\xi \mid k})$이다. $P(\beta = k) > 0$인 $k$는 모두 $\beta(L)$의 원소이므로 두 조건부 엔트로피는 같은 $k$들에 걸친 같은 합이다.

(ii) $p_\xi(j) = P(\xi = j)$이고 $p_{\xi \mid k}(j) = P(\xi = j \mid \eta = k)$이므로, (i)의 증명에서처럼 엔트로피의 (3)의 (i)과 조건부의 (1)의 (i)을 $\Omega$ 위의 함수 $\xi$, $\eta$에 쓰면 된다.

**옮기는 방법.** 아래에서 유한 분할 몇 개에 관한 식을 보일 때에는 그것들을 묶은 분할을 (2)의 (i)의 $\zeta$로 둔다. 예를 들어 $\xi$, $\eta$, $\zeta$에 관한 식이면 $(\xi, \eta, \zeta) : X \to J \times (K \times L)$을 쓴다. $\xi$, $\eta$, $\zeta$는 이 분할에 좌표 함수를 합성한 것이고, $(\xi, \eta)$나 $\alpha \circ \xi$ 같은 것도 $J \times (K \times L)$ 위의 함수를 합성한 것이다. 그러므로 유한한 이산 확률공간 $J \times (K \times L)$ 위의 함수들에 대한 정리가 그대로 $\xi$, $\eta$, $\zeta$의 정리가 된다.

**(3)** (i) $p_\xi \in \operatorname{PM}(J)$에 [[bounds-of-entropy|엔트로피의 범위]]의 (1), (2)를 쓴 것이다. (ii)는 조건부의 (3)을 옮긴 것이다. (iii) 조건부의 (4)에서 (i)과 (iii)이 같다는 것을 옮기면, $\operatorname{H}(\xi \mid \eta) = 0$인 것은 정확히 $\mu(\{x : \xi(x) = \alpha(\eta(x))\}) = 1$인 함수 $\alpha : K \to J$가 있을 때이다. 이 집합의 여집합이 $\{\xi \ne \alpha \circ \eta\}$이다.

**(4)** (i) [[chain-rule-for-entropy|엔트로피의 연쇄 법칙]]의 (1)과 (2)를 옮긴 것이다. (ii) 첫째 부등식은 같은 항목의 (4)의 (ii), 둘째는 (4)의 (iii), 셋째는 [[conditional-mutual-information|조건부 상호정보량]]의 (4)의 (ii)를 옮긴 것이다. 단사일 때의 등호는 엔트로피의 (4)와 조건부의 (5)의 (ii)에서 나온다. 뒤의 것은 합성하지 않는 쪽의 함수를 항등함수로 두고 쓴다.

**(5)** (i) 조건부 상호정보량의 (4)의 (i)과 [[conditioning-reduces-entropy|조건을 걸면 엔트로피가 커지지 않는다]]의 (1)을 옮긴 것이다.

(ii) 부등식은 (4)의 (i)과 이 항목의 (i)에서 나오고, 첫째 등식과 둘째 등식이 같은 말인 것도 (4)의 (i)에서 나온다. 좌표 함수가 [[independent-random-variables|독립]]이라는 것은 셋째 조건이므로, 둘째와 셋째가 같은 말인 것은 방금 쓴 (1)의 등호 조건이다.

(iii) $n = 0$이면 왼쪽은 (3)의 (ii)에 의해 $\ln |J^0| = 0$ 이하이고 오른쪽은 $0$이다. $n \ge 1$이라 하고 $\eta_* = (\eta_1, \dots, \eta_n)$으로 두자. 조건부 상호정보량의 (4)의 (iii)의 둘째 부등식($F = \{1, \dots, n\}$)을 $((\xi_1, \dots, \xi_n), \eta_*)$로 옮기면 왼쪽은 $\sum_{i=1}^{n} \operatorname{H}(\xi_i \mid \eta_*)$ 이하이다. $\eta_i$는 $\eta_*$에 $i$번째 항을 읽는 함수를 합성한 것이므로 (4)의 (ii)에 의해 $\operatorname{H}(\xi_i \mid \eta_*) \le \operatorname{H}(\xi_i \mid \eta_i)$이다.

**(6)** $\{\theta \circ \varphi = j\} = \varphi^{-1}(\{\theta = j\})$이므로 $\theta \circ \varphi$는 유한 분할이고 분포가 $\theta$의 것과 같다. $\{\theta \circ \varphi = j\} \cap \{\theta' \circ \varphi = k\} = \varphi^{-1}(\{\theta = j\} \cap \{\theta' = k\})$이므로 조건부 엔트로피의 정의에 나오는 수도 모두 같다. 보측변환은 $Y = X$, $\mathcal{B} = \mathcal{A}$, $\nu = \mu$인 경우이다.

**(7)** (i) $(\xi, \xi') : X \to J \times J$로 옮겨 [[fano-inequality|파노 부등식]]을 쓴다. 첫째 좌표를 $X$, 둘째 좌표를 추측한 값 $\hat{X}$로 두면 틀릴 확률은 $\delta$이다. $|J| \ge 2$이면 그 항목의 (1)에 의해 $\operatorname{H}(\xi \mid \xi') \le \operatorname{h}(\delta) + \delta \ln(|J| - 1)$이고, $\ln(|J| - 1) \le \ln |J|$이다. $|J| = 1$이면 그 항목의 (2)에 의해 왼쪽은 $0$이고 $\delta = 0$이므로 오른쪽도 $0$이다.

(ii) $\xi$는 $(\xi, \xi')$에 첫째 좌표를 읽는 함수를 합성한 것이므로 (4)에 의해
$$
\begin{aligned}
\operatorname{H}(\xi) &\le \operatorname{H}(\xi, \xi') \\
&= \operatorname{H}(\xi') + \operatorname{H}(\xi \mid \xi')
\end{aligned}
$$
이다. $\xi$와 $\xi'$을 바꾸어도 $\delta$는 같으므로 (i)을 두 번 쓰면 된다.

(iii) $t$에서의 값이 $g(t) = \operatorname{h}(t) + t \ln r$인 함수는 $[0, 1]$에서 [[continuous-function|연속]]이고([[binary-entropy-function|이진 엔트로피 함수]]의 (3), [[continuity-of-sum-and-product|연속함수의 합과 곱]]) $g(0) = 0$이다. 그러므로 $0 \le t \le \delta_0$에서 $g(t) < \varepsilon$인 $0 < \delta_0 \le 1$이 있다. $|J| \le r$이면 $\ln |J| \le \ln r$이므로 (i)에서 결론이 나온다.
:::

## 예시와 반례

:::example[반으로 나누기와 셋으로 나누기]
[[algebra-of-intervals-in-unit-interval|구간들의 집합대수]] 위의 확률공간 $([0, 1), \mathcal{I}, \lambda)$에서 $\xi$를 $[0, \tfrac12)$에서 $1$, $[\tfrac12, 1)$에서 $2$로, $\eta$를 $[0, \tfrac13)$, $[\tfrac13, \tfrac23)$, $[\tfrac23, 1)$에서 차례로 $1$, $2$, $3$으로 정합시다. $\operatorname{H}(\xi) = \ln 2$이고 $\operatorname{H}(\eta) = \ln 3$입니다.

$(\xi, \eta)$의 확률이 양수인 조각은 $[0, \tfrac13)$, $[\tfrac13, \tfrac12)$, $[\tfrac12, \tfrac23)$, $[\tfrac23, 1)$이고 길이는 $\tfrac13, \tfrac16, \tfrac16, \tfrac13$입니다. 따라서
$$
\begin{aligned}
\operatorname{H}(\xi, \eta) &= \tfrac23 \ln 3 + \tfrac13 \ln 6 \\
&= \ln 3 + \tfrac13 \ln 2
\end{aligned}
$$
이고 $\operatorname{H}(\xi \mid \eta) = \tfrac13 \ln 2$입니다. $\eta$의 답이 $1$이나 $3$이면 $\xi$의 답이 정해지고, $2$일 때만 반반의 불확실함 $\ln 2$가 남기 때문입니다. $\operatorname{H}(\xi, \eta)$는 $\operatorname{H}(\xi) + \operatorname{H}(\eta) = \ln 3 + \ln 2$보다 작습니다.
:::

:::example[경계를 조금 옮긴 분할]
같은 공간에서 $\xi$는 위와 같고, $\xi'$은 $[0, \tfrac35)$에서 $1$, $[\tfrac35, 1)$에서 $2$라 합시다. 두 답이 다른 곳은 $[\tfrac12, \tfrac35)$이고 $\delta = \tfrac1{10}$입니다. $\xi' = 2$이면 $\xi = 2$이고, $\xi' = 1$이면 $\xi = 1$일 비율이 $\tfrac{1/2}{3/5} = \tfrac56$이므로 $\operatorname{H}(\xi \mid \xi') = \tfrac35 \operatorname{h}(\tfrac56)$, 약 $0.270$입니다. (7)의 (i)의 오른쪽은 $\operatorname{h}(\tfrac1{10}) + \tfrac1{10} \ln 2$, 약 $0.394$입니다.
:::

:::counterexample[엔트로피가 같고 서로 독립인 두 분할]
같은 공간에서 $\xi$는 위와 같고, $\eta$는 $[\tfrac14, \tfrac34)$에서 $1$, 그 밖에서 $2$라 합시다. 둘 다 엔트로피가 $\ln 2$입니다. 그런데 네 교집합의 길이가 모두 $\tfrac14$이므로 (5)의 (ii)에 의해 $\operatorname{H}(\xi \mid \eta) = \operatorname{H}(\xi) = \ln 2$입니다. $\eta$의 답은 $\xi$의 답에 대해 아무것도 알려 주지 않습니다. 엔트로피는 조각의 크기만 재고 조각이 어디에 있는지는 재지 않습니다.
:::

:::counterexample[조건부 엔트로피가 0 이지만 확률 0 인 곳에서 다른 예]
$X = \{1, 2\}$, $\mathcal{A} = \mathscr{P}(X)$에서 $1 \in A$이면 $\mu(A) = 1$, 아니면 $\mu(A) = 0$이라 하고, $\xi(1) = 1$, $\xi(2) = 2$라 합시다. $\eta$를 상수함수라 하면 $\operatorname{H}(\xi) = 0$이므로 $\operatorname{H}(\xi \mid \eta) = 0$입니다. 그러나 $\alpha \circ \eta$는 언제나 상수함수이므로 $\xi$와 같을 수 없습니다. (3)의 (iii)에서 $\mu(\{\xi \ne \alpha \circ \eta\}) = 0$을 "모든 점에서 $\xi = \alpha \circ \eta$"로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[조각이 $A$와 $X - A$ 둘인 분할과 조각이 $B$와 $X - B$ 둘인 분할의 엔트로피가 같으면 $\mu(A)$와 $\mu(B)$는 어떤 관계인가?]
$\mu(B) = \mu(A)$이거나 $\mu(B) = 1 - \mu(A)$입니다. 두 엔트로피는 $\operatorname{h}(\mu(A))$와 $\operatorname{h}(\mu(B))$입니다([[binary-entropy-function|이진 엔트로피 함수]]의 (2)의 (i)). $\operatorname{h}(1 - t) = \operatorname{h}(t)$이므로 두 확률을 $\tfrac12$ 이하인 것으로 바꾸어도 되고, $\operatorname{h}$는 $[0, \tfrac12]$에서 순증가이므로 그 둘이 같습니다.
:::

:::check[$\operatorname{H}(\xi \mid \eta) = 0$이면서 $\operatorname{H}(\xi \mid \eta) = \operatorname{H}(\xi)$일 수 있는가?]
있습니다. 그때 $\operatorname{H}(\xi) = 0$이므로 $\xi$에는 확률이 $1$인 조각이 있습니다. 답이 처음부터 거의 정해진 질문이어서, 다른 질문의 답은 $\xi$의 답을 알려 준다고도 할 수 있고 새로 알려 주는 것이 없다고도 할 수 있습니다. 거꾸로 $\operatorname{H}(\xi) = 0$이면 (5)의 (i)에 의해 모든 $\eta$에서 두 조건이 함께 성립합니다.
:::

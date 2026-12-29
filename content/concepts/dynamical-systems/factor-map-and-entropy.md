---
title: 인자 사상과 엔트로피
title_en: Factor Maps and Entropy
aliases: [인자 사상, 보측변환의 인자, 숫자 사상, 집합대수의 외측도, factor map, factor of a measure-preserving map, entropy as an invariant]
kind: theorem
field: dynamical-systems
msc: ["37A35", "28D20", "37A05"]
level: undergrad
summary: "확률을 보존하면서 한 변환의 움직임을 다른 변환의 움직임으로 옮기는 함수를 인자 사상이라 한다. 인자의 엔트로피는 원래 변환의 엔트로피를 넘지 않는다는 것을 증명하고, b배 사상과 글자가 b개인 고른 베르누이 시프트가 서로의 인자라는 것과 엔트로피로 구별되는 변환들의 예를 보인다."
requires: [entropy-of-rotations-and-multiplication, entropy-of-shifts, kolmogorov-sinai-entropy, entropy-of-a-map-and-a-partition, entropy-of-a-partition, binary-entropy-function, entropy-of-a-finite-distribution, stationary-measure-on-sequences, probability-on-infinite-sequences, measure-preserving-map, measure-preserving-map-examples, algebra-of-intervals-in-unit-interval, set-algebra-probability, null-sets-for-a-set-algebra, extended-nonnegative-reals, series-in-extended-nonnegative-reals, upper-bound-and-supremum, infimum-exists, set-operations, image-and-preimage, finite-set, iterates-of-a-map, mathematical-induction, limits-preserve-inequalities, geometric-sequence-limit, geometric-series, sum-of-a-series, comparison-test, floor-function, natural-logarithm, topological-conjugacy]
proof: full
sources:
  - ref: shi-ergodic-theory-notes
    loc: "Week 2: Example 2.3, 2.4 (p.4–5), Week 10: Proposition 10.7 (p.19)"
    checked: original
    note: "Proposition 10.7 이 (3)의 (i)에 해당하는 명제이다. Example 2.4 는 알맞은 측도를 준 ℝ/ℤ 가 한쪽으로 무한한 베르누이 시프트의 인자라고 적으며, (4)의 (ii)가 글자가 고르게 나오는 경우에 해당한다. 출처는 σ-대수 위의 확률공간에서 다룬다. 집합대수 위의 확률공간에서 (1)과 (2)로 집합대수를 넓혀 증명하는 길은 이 사이트에서 세운 것이다."
  - ref: bowen-examples-in-the-entropy-theory-of-group-actions
    loc: "1.1절의 끝 (p.7), 1.2절의 첫 문단 (p.7), 1.3절 (p.9)"
    checked: original
    note: "p.7 이 영집합을 빼고 움직임을 옮기는 인자 사상의 정의와, 엔트로피가 다른 베르누이 시프트를 구별하는 데 쓰인다는 것의 근거이다. 1.3절은 엔트로피가 인자 사상에서 커지지 않으므로 글자가 둘인 고른 시프트가 글자가 넷인 고른 시프트를 인자로 갖지 않는다고 적는다. 출처의 정수의 작용은 양쪽으로 무한한 열의 시프트이고, 이 항목은 한쪽으로 무한한 열에서 (5)로 같은 종류의 결론을 얻는다. 일반적인 b 에서 (4)의 두 함수가 인자 사상이라는 증명은 이 사이트에서 썼다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "12절의 (12.5)–(12.8) (p.114), (12.10)–(12.13)과 각주 228 (p.115), p.116"
    checked: original
    note: "점을 이름의 무한 열로 보내는 함수가 변환을 시프트로 옮긴다는 것(12.7)과, 2배 사상에서는 이 함수가 이진 숫자 열을 주고 이진 유리수를 빼면 전단사라는 것을 적는다. (4)에서 b = 2 인 경우에 해당한다. (12.7)과 숫자가 한 칸 밀린다는 확인의 일부는 출처에서 연습문제이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
집합대수 확률공간은 [[set-algebra-probability|집합대수와 그 위의 확률]]의 것이고, 보측변환은 [[measure-preserving-map|보측변환]]의 것이다. 유한 가법 확률과 유한 분할은 [[entropy-of-a-partition|유한 분할의 엔트로피]], "$\mu$를 보존한다"는 말은 [[entropy-of-a-map-and-a-partition|분할에 관한 변환의 엔트로피]], $\operatorname{ent}(T)$는 [[kolmogorov-sinai-entropy|콜모고로프–시나이 엔트로피]]의 것이다. 두 집합의 대칭차는 $E \mathbin{\triangle} F = (E - F) \cup (F - E)$이다.

아래에서 $(X, \mathcal{A}, \mu)$와 $(Y, \mathcal{B}, \nu)$는 집합대수 확률공간이고, $T : X \to X$와 $S : Y \to Y$는 각각의 보측변환이다.

**외측도.** $E \subseteq X$에 대하여, $\mathcal{A}$의 원소로 된 집합열 $(A_n)$이 $E \subseteq \bigcup_{n=1}^{\infty} A_n$을 만족하고 $\sum_{n=1}^{\infty} \mu(A_n)$이 실수일 때 이 합 전체의 집합을 생각하자. 첫 항이 $X$이고 나머지가 $\emptyset$인 집합열이 있으므로 이 집합은 $1$을 원소로 갖고, 원소는 모두 $0$ 이상이다. 그 [[infimum-exists|하한]]을 $\mu^*(E)$로 쓰고 $E$의 **외측도**이라 한다. $0 \le \mu^*(E) \le 1$이다.

**넓힌 집합대수.** $E \subseteq X$ 가운데, 모든 양의 실수 $\varepsilon$에 대하여 $\mu^*(E \mathbin{\triangle} A) < \varepsilon$인 $A \in \mathcal{A}$가 있는 것 전체의 집합을 $\overline{\mathcal{A}}$라 하고, $E \in \overline{\mathcal{A}}$에서 $\overline{\mu}(E) = \mu^*(E)$로 둔다.

**인자 사상.** 함수 $\varphi : X \to Y$가 다음 두 조건을 만족하면 $\varphi$를 $T$에서 $S$로 가는 **인자 사상**(factor map)이라 하고, 이런 $\varphi$가 있으면 $S$를 $T$의 **인자**(factor)라 한다. [[topological-conjugacy|위상 켤레]]와 달리 연속이나 전단사라고 가정하지 않는다.

- (가) 모든 $B \in \mathcal{B}$에서 $\varphi^{-1}(B) \in \overline{\mathcal{A}}$이고 $\overline{\mu}(\varphi^{-1}(B)) = \nu(B)$이다.
- (나) $\mu^*\bigl(\{x \in X : \varphi(T(x)) \ne S(\varphi(x))\}\bigr) = 0$이다.

다음이 성립한다.

1. (외측도와 넓힌 집합대수) $E$, $F$는 $X$의 부분집합이다.
   - (i) $A \in \mathcal{A}$이면 $\mu^*(A) = \mu(A)$이다. $E \subseteq F$이면 $\mu^*(E) \le \mu^*(F)$이고, $\mu^*(E \cup F) \le \mu^*(E) + \mu^*(F)$이다. $E$가 [[null-sets-for-a-set-algebra|μ-영집합]]이면 $\mu^*(E) = 0$이다.
   - (ii) $|\mu^*(E) - \mu^*(F)| \le \mu^*(E \mathbin{\triangle} F)$이다.
   - (iii) $\overline{\mathcal{A}}$는 $\mathcal{A}$를 포함하는 $X$ 위의 집합대수이고, $\overline{\mu}$는 $\overline{\mathcal{A}}$ 위의 유한 가법 확률이며 $\mathcal{A}$에서 $\mu$와 같다. $\mu^*(E) = 0$이면 $E \in \overline{\mathcal{A}}$이다.
   - (iv) $\mu^*(T^{-1}(E)) \le \mu^*(E)$이고, $T$는 $\overline{\mu}$를 보존한다.
2. (넓혀도 엔트로피는 같다) $\operatorname{ent}_{\overline{\mu}}(T) = \operatorname{ent}_\mu(T)$이다.
3. (인자의 엔트로피)
   - (i) $S$가 $T$의 인자이면 $\operatorname{ent}_\nu(S) \le \operatorname{ent}_\mu(T)$이다.
   - (ii) $S$가 $T$의 인자이고 $T$가 $S$의 인자이면 $\operatorname{ent}_\nu(S) = \operatorname{ent}_\mu(T)$이다.
4. ($b$배 사상과 시프트) $b \ge 2$인 자연수 $b$에 대하여 $L = \{1, \dots, b\}$라 하고, $\kappa$를 $L$의 모든 글자에서 값이 $1/b$인 함수라 하자. $T_b$는 [[measure-preserving-map-examples|b배 사상]]이고, $\delta_b$는 [[entropy-of-rotations-and-multiplication|회전과 b배 사상의 엔트로피]]의 첫 숫자 분할이며, $\operatorname{shift}$는 $\kappa$의 [[stationary-measure-on-sequences|베르누이 시프트]]이다.
   - (i) $x$에서의 값이, $i$번째 글자가 $\delta_b(T_b^{i-1}(x))$인 열인 함수 $D_b : [0, 1) \to L^{\mathbb{N}}$은 $T_b$에서 $\operatorname{shift}$로 가는 인자 사상이다. 이것을 **숫자 사상**이라 한다.
   - (ii) $x \in L^{\mathbb{N}}$에 대하여 $t(x) = \sum_{i=1}^{\infty} (x_i - 1)\, b^{-i}$은 수렴하고 $0 \le t(x) \le 1$이다. $t(x) < 1$이면 $V_b(x) = t(x)$, $t(x) = 1$이면 $V_b(x) = 0$으로 정한 함수 $V_b : L^{\mathbb{N}} \to [0, 1)$은 $\operatorname{shift}$에서 $T_b$로 가는 인자 사상이다.
5. (엔트로피로 구별하기) $N$, $M$, $a$, $b$는 자연수이고 $\alpha$는 실수이다. $\rho \in \operatorname{PM}(\{1, \dots, N\})$, $\sigma \in \operatorname{PM}(\{1, \dots, M\})$이고, $\operatorname{PM}$과 $\operatorname{H}(\rho)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이다.
   - (i) $\sigma$의 베르누이 시프트가 $\rho$의 베르누이 시프트의 인자이면 $\operatorname{H}(\sigma) \le \operatorname{H}(\rho)$이다.
   - (ii) $a < b$이면 $T_b$는 $T_a$의 인자가 아니다.
   - (iii) $\sigma$의 베르누이 시프트가 회전 $R_\alpha$의 인자이면 $\sigma(c) = 1$인 글자 $c$가 있다.
:::

:::english
Set-algebra probability spaces are as in the entry on algebras of sets and probabilities on them, and measure-preserving maps are as in the entry on measure-preserving maps. Finitely additive probabilities and finite partitions, the phrase "preserves $\mu$", and $\operatorname{ent}(T)$ are as in the entries on the entropy of a finite partition, on the entropy of a map with respect to a partition, and on Kolmogorov–Sinai entropy. The symmetric difference of two sets is $E \mathbin{\triangle} F = (E - F) \cup (F - E)$.

Below, $(X, \mathcal{A}, \mu)$ and $(Y, \mathcal{B}, \nu)$ are set-algebra probability spaces, and $T : X \to X$ and $S : Y \to Y$ are measure-preserving maps of each.

**Outer measure.** For $E \subseteq X$, consider the set of all sums $\sum_{n=1}^{\infty} \mu(A_n)$ that are real numbers, where $(A_n)$ is a sequence of elements of $\mathcal{A}$ with $E \subseteq \bigcup_{n=1}^{\infty} A_n$. The sequence with first term $X$ and all other terms $\emptyset$ is available, so this set contains $1$, and all of its elements are at least $0$. Its infimum is written $\mu^*(E)$ and called the **outer measure** of $E$. We have $0 \le \mu^*(E) \le 1$.

**The enlarged algebra.** Let $\overline{\mathcal{A}}$ be the set of all $E \subseteq X$ such that for every positive real $\varepsilon$ there is $A \in \mathcal{A}$ with $\mu^*(E \mathbin{\triangle} A) < \varepsilon$, and put $\overline{\mu}(E) = \mu^*(E)$ for $E \in \overline{\mathcal{A}}$.

**Factor maps.** If a function $\varphi : X \to Y$ satisfies the following two conditions, $\varphi$ is called a **factor map** from $T$ to $S$, and if such $\varphi$ exists, $S$ is called a **factor** of $T$. Unlike for a topological conjugacy, we do not assume that $\varphi$ is continuous or bijective.

- (a) For every $B \in \mathcal{B}$, $\varphi^{-1}(B) \in \overline{\mathcal{A}}$ and $\overline{\mu}(\varphi^{-1}(B)) = \nu(B)$.
- (b) $\mu^*\bigl(\{x \in X : \varphi(T(x)) \ne S(\varphi(x))\}\bigr) = 0$.

The following hold.

1. (Outer measure and the enlarged algebra) $E$, $F$ are subsets of $X$.
   - (i) If $A \in \mathcal{A}$, then $\mu^*(A) = \mu(A)$. If $E \subseteq F$, then $\mu^*(E) \le \mu^*(F)$, and $\mu^*(E \cup F) \le \mu^*(E) + \mu^*(F)$. If $E$ is a $\mu$-null set, then $\mu^*(E) = 0$.
   - (ii) $|\mu^*(E) - \mu^*(F)| \le \mu^*(E \mathbin{\triangle} F)$.
   - (iii) $\overline{\mathcal{A}}$ is an algebra of sets on $X$ containing $\mathcal{A}$, and $\overline{\mu}$ is a finitely additive probability on $\overline{\mathcal{A}}$ that agrees with $\mu$ on $\mathcal{A}$. If $\mu^*(E) = 0$, then $E \in \overline{\mathcal{A}}$.
   - (iv) $\mu^*(T^{-1}(E)) \le \mu^*(E)$, and $T$ preserves $\overline{\mu}$.
2. (Enlarging does not change entropy) $\operatorname{ent}_{\overline{\mu}}(T) = \operatorname{ent}_\mu(T)$.
3. (Entropy of a factor)
   - (i) If $S$ is a factor of $T$, then $\operatorname{ent}_\nu(S) \le \operatorname{ent}_\mu(T)$.
   - (ii) If $S$ is a factor of $T$ and $T$ is a factor of $S$, then $\operatorname{ent}_\nu(S) = \operatorname{ent}_\mu(T)$.
4. (The times $b$ map and the shift) For a natural number $b \ge 2$ let $L = \{1, \dots, b\}$, and let $\kappa$ be the function with value $1/b$ at every letter of $L$. $T_b$ is the times $b$ map, $\delta_b$ is the first-digit partition from the entry on the entropy of rotations and of the times $b$ map, and $\operatorname{shift}$ is the Bernoulli shift of $\kappa$.
   - (i) The function $D_b : [0, 1) \to L^{\mathbb{N}}$ whose value at $x$ is the sequence with $i$-th letter $\delta_b(T_b^{i-1}(x))$ is a factor map from $T_b$ to $\operatorname{shift}$. It is called the **digit map**.
   - (ii) For $x \in L^{\mathbb{N}}$ the series $t(x) = \sum_{i=1}^{\infty} (x_i - 1)\, b^{-i}$ converges and $0 \le t(x) \le 1$. The function $V_b : L^{\mathbb{N}} \to [0, 1)$ defined by $V_b(x) = t(x)$ if $t(x) < 1$ and $V_b(x) = 0$ if $t(x) = 1$ is a factor map from $\operatorname{shift}$ to $T_b$.
5. (Telling maps apart by entropy) $N$, $M$, $a$, $b$ are natural numbers and $\alpha$ is a real number. Let $\rho \in \operatorname{PM}(\{1, \dots, N\})$ and $\sigma \in \operatorname{PM}(\{1, \dots, M\})$, with $\operatorname{PM}$ and $\operatorname{H}(\rho)$ as in the entry on the entropy of a finite distribution.
   - (i) If the Bernoulli shift of $\sigma$ is a factor of the Bernoulli shift of $\rho$, then $\operatorname{H}(\sigma) \le \operatorname{H}(\rho)$.
   - (ii) If $a < b$, then $T_b$ is not a factor of $T_a$.
   - (iii) If the Bernoulli shift of $\sigma$ is a factor of a rotation $R_\alpha$, then there is a letter $c$ with $\sigma(c) = 1$.
:::

## 직관

인자 사상 $\varphi$는 $X$의 점을 $Y$의 점으로 보여 주는 화면과 같습니다. $X$에서 $T$로 한 걸음 움직이면 화면에서는 $S$로 한 걸음 움직인 것처럼 보입니다. 화면은 자세한 것을 지울 수는 있어도 새로 만들지는 못합니다. $Y$의 분할로 관찰하는 것은 $X$를 그 화면을 거쳐 관찰하는 것이므로, $Y$에서 얻는 정보는 $X$에서도 얻습니다. 그래서 인자의 엔트로피는 더 크지 않습니다.

집합대수를 넓히는 것은 기술적인 까닭 때문입니다. 숫자의 열을 실수로 읽는 함수 $V_b$에서 구간의 역상은 앞의 유한 개 글자로 정확히 정해지지 않을 때가 있습니다. $b = 2$에서 $[0, \tfrac13)$이 그렇습니다. 그래도 앞의 $n$글자로 정해지는 집합과의 차이는 $n$이 커지면 얼마든지 작아집니다. $\overline{\mathcal{A}}$는 이렇게 $\mathcal{A}$의 원소로 원하는 만큼 가깝게 잡을 수 있는 집합을 모은 것이고, 거의 같은 분할은 엔트로피도 거의 같으므로 변환의 엔트로피는 달라지지 않습니다.

## 증명

:::idea
$\overline{\mathcal{A}}$의 분할은 $\mathcal{A}$의 분할로 원하는 만큼 가깝게 잡을 수 있으므로 집합대수를 넓혀도 엔트로피가 같다. 그다음 $Y$의 분할 $\theta$를 $\theta \circ \varphi$로 끌어 오면, 이름이 외측도 $0$인 집합 밖에서 같다.
:::

:::hint[1]
서로소인 $E$, $F$를 $\mathcal{A}$의 원소 $A$, $B$로 가깝게 잡았을 때, $A \cap B$의 점은 $E \mathbin{\triangle} A$나 $F \mathbin{\triangle} B$에 든다.
:::

:::hint[2]
$\varphi(T(x)) \ne S(\varphi(x))$인 $x$의 집합을 $Z$라 하면, $\varphi(T^i(x)) \ne S^i(\varphi(x))$인 $x$는 어디에 드는가?
:::

:::hint[3]
열 $x$의 앞 $n$글자를 알면 $t(x)$는 길이 $b^{-n}$인 닫힌구간 안에 있다. $t(x) < c$인지가 정해지지 않는 구간은 몇 개인가?
:::

:::proof
[[entropy-of-a-partition|유한 분할의 엔트로피]]의 번호를 "분할의 (7)"처럼 쓴다.

**(1)** (i) $A \in \mathcal{A}$이면 $A, \emptyset, \emptyset, \dots$가 $A$를 덮으므로 $\mu^*(A) \le \mu(A)$이고, [[set-algebra-probability|집합대수와 그 위의 확률]]의 (3)의 (i)에 의해 $\mu(A) \le \mu^*(A)$이다. $E \subseteq F$이면 $F$를 덮는 열은 $E$를 덮는다. $(A_n)$이 $E$를, $(B_n)$이 $F$를 덮고 합이 실수이면, $2n - 1$번째 항이 $A_n$, $2n$번째 항이 $B_n$인 열은 $E \cup F$를 덮고 그 합은 두 합을 더한 것이다. 두 합을 저마다 $\mu^*(E) + \varepsilon$, $\mu^*(F) + \varepsilon$보다 작게 잡을 수 있으므로 셋째 주장이 나온다. $E$가 $\mu$-영집합이면 [[null-sets-for-a-set-algebra|집합대수의 영집합]]의 (1)의 (i)에 의해 모든 $\varepsilon > 0$에 대하여 합이 $\varepsilon$보다 작은 덮는 열이 있다.

(ii) $E \subseteq F \cup (E \mathbin{\triangle} F)$이고 $F \subseteq E \cup (E \mathbin{\triangle} F)$이므로 (i)에서 나온다.

(iii) $A \in \mathcal{A}$이면 $\mu^*(A \mathbin{\triangle} A) = 0$이므로 $A \in \overline{\mathcal{A}}$이고, (i)에 의해 $\overline{\mu}(A) = \mu(A)$이다. $\mu^*(E) = 0$이면 $\mu^*(E \mathbin{\triangle} \emptyset) = 0$이므로 $E \in \overline{\mathcal{A}}$이다. $E, F \in \overline{\mathcal{A}}$이고 $\varepsilon > 0$이라 하자. $\mu^*(E \mathbin{\triangle} A) < \varepsilon$, $\mu^*(F \mathbin{\triangle} B) < \varepsilon$인 $A, B \in \mathcal{A}$를 잡는다. $(X - E) \mathbin{\triangle} (X - A) = E \mathbin{\triangle} A$이고
$$
\begin{aligned}
&(E \cup F) \mathbin{\triangle} (A \cup B) \\
&\quad \subseteq (E \mathbin{\triangle} A) \cup (F \mathbin{\triangle} B)
\end{aligned}
$$
이므로 $X - E$와 $E \cup F$는 $\overline{\mathcal{A}}$의 원소이다. 따라서 $\overline{\mathcal{A}}$는 집합대수이다.

$E \cap F = \emptyset$이라 하자. $A \cap B$의 점은 $E$와 $F$ 가운데 적어도 하나에 들지 않으므로 $(E \mathbin{\triangle} A) \cup (F \mathbin{\triangle} B)$에 들고, $\mu(A \cap B) \le 2\varepsilon$이다. $\mu(A \cup B) = \mu(A) + \mu(B) - \mu(A \cap B)$이고, (ii)에 의해 $\overline{\mu}(E \cup F)$와 $\mu(A \cup B)$의 차는 $2\varepsilon$ 이하, $\overline{\mu}(E)$와 $\mu(A)$의 차, $\overline{\mu}(F)$와 $\mu(B)$의 차는 $\varepsilon$ 이하이다. 따라서
$$
\begin{aligned}
&\bigl|\overline{\mu}(E \cup F) - \overline{\mu}(E) - \overline{\mu}(F)\bigr| \\
&\quad \le 6\varepsilon
\end{aligned}
$$
이다. $\varepsilon$은 임의이므로 $\overline{\mu}(E \cup F) = \overline{\mu}(E) + \overline{\mu}(F)$이다. $\overline{\mu}$의 값은 $0$ 이상이고 $\overline{\mu}(X) = 1$이다.

(iv) $(A_n)$이 $E$를 덮으면 $n$번째 항이 $T^{-1}(A_n)$인 열은 $T^{-1}(E)$를 덮고 확률의 합이 같다. 그러므로 $\mu^*(T^{-1}(E)) \le \mu^*(E)$이다. $E \in \overline{\mathcal{A}}$이고 $A \in \mathcal{A}$가 $\mu^*(E \mathbin{\triangle} A) < \varepsilon$을 만족하면
$$
\begin{aligned}
&\mu^*\bigl(T^{-1}(E) \mathbin{\triangle} T^{-1}(A)\bigr) \\
&\quad = \mu^*\bigl(T^{-1}(E \mathbin{\triangle} A)\bigr) < \varepsilon
\end{aligned}
$$
이므로 $T^{-1}(E) \in \overline{\mathcal{A}}$이다. 또 $\mu(T^{-1}(A)) = \mu(A)$이므로 (ii)에 의해 $\overline{\mu}(T^{-1}(E))$와 $\overline{\mu}(E)$의 차는 $2\varepsilon$ 이하이다. $\varepsilon$은 임의이므로 둘은 같다.

**(2)** $\mathcal{A}$에 대한 유한 분할 $\xi$는 $\overline{\mathcal{A}}$에 대한 유한 분할이고 이름의 조각의 확률이 두 경우에 같으므로 $\operatorname{ent}_{\overline{\mu}}(T, \xi) = \operatorname{ent}_\mu(T, \xi)$이다. 그러므로 $\operatorname{ent}_\mu(T) \le \operatorname{ent}_{\overline{\mu}}(T)$이다.

거꾸로 $\zeta : X \to \{1, \dots, r\}$가 $\overline{\mathcal{A}}$에 대한 유한 분할이고 $\varepsilon > 0$이라 하자. 분할의 (7)의 (iii)의 $\delta_0$을 $\varepsilon$과 $r$에 대하여 잡는다. $1 \le i \le r$인 $i$마다 $\mu^*(\{\zeta = i\} \mathbin{\triangle} A_i) < \delta_0 / r$인 $A_i \in \mathcal{A}$를 잡고, $x \in A_i$인 $i$가 있으면 그 가운데 가장 작은 것을, 없으면 $1$을 $\zeta'(x)$라 하자. $\{\zeta' = i\}$는 $A_1, \dots, A_r$에서 유한 번의 집합 연산으로 얻으므로 $\zeta'$은 $\mathcal{A}$에 대한 유한 분할이다. $x$가 어느 $\{\zeta = i\} \mathbin{\triangle} A_i$에도 들지 않으면, $x \in A_i$인 것은 정확히 $\zeta(x) = i$일 때이므로 $\zeta'(x) = \zeta(x)$이다. 따라서 $\overline{\mu}(\{\zeta \ne \zeta'\}) \le \delta_0$이고, [[entropy-of-a-map-and-a-partition|분할에 관한 변환의 엔트로피]]의 (4)의 (iv)에 의해
$$
\begin{aligned}
\operatorname{ent}_{\overline{\mu}}(T, \zeta) &\le \operatorname{ent}_\mu(T, \zeta') + \varepsilon \\
&\le \operatorname{ent}_\mu(T) + \varepsilon
\end{aligned}
$$
이다. $\varepsilon$과 $\zeta$는 임의이므로 $\operatorname{ent}_{\overline{\mu}}(T) \le \operatorname{ent}_\mu(T)$이다.

**(3)** (i) $\varphi$가 인자 사상이고 $\theta : Y \to \{1, \dots, r\}$가 $\mathcal{B}$에 대한 유한 분할이라 하자. $\xi = \theta \circ \varphi$는 (가)에 의해 $\overline{\mathcal{A}}$에 대한 유한 분할이다. $Z = \{x : \varphi(T(x)) \ne S(\varphi(x))\}$라 하고 자연수 $n$을 잡아 $Z_n = \bigcup_{k=0}^{n-1} T^{-k}(Z)$라 하자. (나)와 (1)에 의해 $\mu^*(Z_n) = 0$이다. $x \notin Z_n$이면 $0 \le k < n$에서 $T^k(x) \notin Z$이므로
$$
\varphi(T^{k+1}(x)) = S(\varphi(T^k(x)))
$$
이고, 귀납법에 의해 $0 \le i \le n$에서 $\varphi(T^i(x)) = S^i(\varphi(x))$이다. 그러므로 $Z_n$ 밖에서 $\xi_{T,n} = \theta_{S,n} \circ \varphi$이다. 두 함수는 $\overline{\mathcal{A}}$에 대한 유한 분할이고 다른 곳의 $\overline{\mu}$-확률이 $0$이다. $\operatorname{h}(0) = 0$이므로 분할의 (7)의 (ii)와 (6)에 의해
$$
\begin{aligned}
\operatorname{H}_{\overline{\mu}}(\xi_{T,n}) &= \operatorname{H}_{\overline{\mu}}(\theta_{S,n} \circ \varphi) \\
&= \operatorname{H}_\nu(\theta_{S,n})
\end{aligned}
$$
이다. $n$으로 나누고 극한을 잡으면 $\operatorname{ent}_\nu(S, \theta) = \operatorname{ent}_{\overline{\mu}}(T, \xi)$이고, (2)에 의해 이것은 $\operatorname{ent}_\mu(T)$ 이하이다. $\theta$는 임의이므로 $\operatorname{ent}_\nu(S) \le \operatorname{ent}_\mu(T)$이다.

(ii) (i)을 두 번 쓴다.

**(4)** 길이 $n$인 낱말 $u$에 대한 $m(u) = \sum_{i=1}^{n} (u_i - 1) b^{n-i}$과, $m$이 $L^n$에서 $\{0, 1, \dots, b^n - 1\}$로의 전단사라는 것은 [[entropy-of-rotations-and-multiplication|회전과 b배 사상의 엔트로피]]의 (3)의 (i)의 것이다. 모든 $u \in L^n$에서 $\mu_\kappa([u]) = b^{-n}$이다.

(i) $D_b(T_b(x))$의 $i$번째 글자는 $\delta_b(T_b^i(x))$이고 이것은 $D_b(x)$의 $i + 1$번째 글자이므로, 모든 점에서 $D_b(T_b(x)) = \operatorname{shift}(D_b(x))$이다. $u \in L^n$이면 $D_b^{-1}([u]) = \{(\delta_b)_{T_b,n} = u\}$는 길이 $b^{-n}$인 구간이다. $W \subseteq L^n$이면 $D_b^{-1}([W]_n)$은 이런 구간 $|W|$개의 서로소인 합집합이므로 $\mathcal{I}$의 원소이고 길이가 $|W| b^{-n} = \mu_\kappa([W]_n)$이다. 따라서 (가)와 (나)가 성립한다.

(ii) $0 \le x_i - 1 \le b - 1$이고 [[geometric-series|기하급수]] $\sum_{i=1}^{\infty} (b - 1) b^{-i}$의 합은 $1$이므로, [[comparison-test|비교판정법]]에 의해 $t(x)$는 수렴하고 $0 \le t(x) \le 1$이다. $x_i < b$인 $i$가 있으면 $t(x) \le 1 - b^{-i} < 1$이다. 그러므로 $t(x) = 1$인 $x$는 모든 글자가 $b$인 열 하나뿐이다.

먼저 (나)를 본다. $x \in L^{\mathbb{N}}$이라 하면 $b\,t(x) = (x_1 - 1) + t(\operatorname{shift}(x))$이다. $t(\operatorname{shift}(x)) < 1$이면 $t(x) < 1$이고 $b\,t(x)$의 바닥은 $x_1 - 1$이므로 $T_b(V_b(x)) = t(\operatorname{shift}(x)) = V_b(\operatorname{shift}(x))$이다. $t(\operatorname{shift}(x)) = 1$이면 $V_b(\operatorname{shift}(x)) = 0$이다. 이때 $V_b(x)$는 $0$이거나 $x_1 / b$이고 어느 쪽이든 $T_b(V_b(x)) = 0$이다. 그러므로 모든 점에서 $T_b(V_b(x)) = V_b(\operatorname{shift}(x))$이다.

다음으로 (가)를 본다. $0 < c \le 1$이라 하고 $E = V_b^{-1}([0, c))$라 하자. 자연수 $n$에 대하여 $W_n = \{u \in L^n : m(u) + 1 \le c\,b^n\}$으로 두면, $m$이 전단사이므로 $|W_n| = \lfloor c\,b^n \rfloor$이다. $x \in [u]$, $u \in L^n$이면
$$
\frac{m(u)}{b^n} \le t(x) \le \frac{m(u) + 1}{b^n}
$$
이다. $x$가 $E \mathbin{\triangle} [W_n]_n$의 원소이고 $u$가 $x$의 앞 $n$글자라 하자.

- $u \in W_n$이고 $x \notin E$이면 $t(x) \le c \le V_b(x)$이다. $c > 0$이므로 $V_b(x) = t(x) = c$이고 $m(u) + 1 = c\,b^n$이다.
- $u \notin W_n$이고 $x \in E$이면, $t(x) < c$이거나 $t(x) = 1$이다. 앞의 경우에는 $m(u) < c\,b^n < m(u) + 1$이고, 뒤의 경우에는 $u$의 모든 글자가 $b$이다.

세 경우에 $u$는 저마다 많아야 하나이므로 $E \mathbin{\triangle} [W_n]_n$은 $[u]$ 세 개 이하의 합집합에 포함되고, 외측도가 $3b^{-n}$ 이하이다. $b^{-n}$은 $0$으로 수렴하므로 $E \in \overline{\mathcal{C}_L}$이다. 또 (1)의 (ii)에 의해 $\overline{\mu_\kappa}(E)$와 $\lfloor c\,b^n \rfloor b^{-n}$의 차는 $3b^{-n}$ 이하이고, $\lfloor c\,b^n \rfloor b^{-n}$과 $c$의 차는 $b^{-n}$보다 작으므로 $\overline{\mu_\kappa}(E) = c$이다. $c = 0$이면 $E = \emptyset$이고 같은 식이 성립한다.

$0 \le c \le d \le 1$이면 $V_b^{-1}([c, d)) = V_b^{-1}([0, d)) - V_b^{-1}([0, c))$이므로 $\overline{\mathcal{C}_L}$의 원소이고 $\overline{\mu_\kappa}$의 값이 $d - c$이다. $\mathcal{I}$의 원소는 서로소인 유한 개의 $[c, d)$의 합집합이므로([[algebra-of-intervals-in-unit-interval|단위구간의 구간들의 집합대수]]의 (1)의 (iii)) (가)가 성립한다.

**(5)** (3)의 (i)과 엔트로피의 값에서 나온다. (i) [[entropy-of-shifts|시프트의 엔트로피]]의 (2)의 (i)에 의해 두 시프트의 엔트로피는 $\operatorname{H}(\sigma)$와 $\operatorname{H}(\rho)$이다. (ii) $\operatorname{ent}(T_a) = \ln a < \ln b = \operatorname{ent}(T_b)$이다. (iii) $\operatorname{ent}(R_\alpha) = 0$이므로 $\operatorname{H}(\sigma) = 0$이고, 시프트의 엔트로피의 (2)의 (ii)에 의해 그런 글자가 있다.
:::

## 예시와 반례

:::example[동전 던지기와 세 글자가 고른 시프트]
$\rho = (\tfrac12, \tfrac12)$이고 $\sigma = (\tfrac13, \tfrac13, \tfrac13)$이면 $\operatorname{H}(\rho) = \ln 2 < \ln 3 = \operatorname{H}(\sigma)$입니다. 그러므로 (5)의 (i)에 의해 $\sigma$의 베르누이 시프트는 $\rho$의 베르누이 시프트의 인자가 아닙니다. 인자 사상을 하나하나 시험해 볼 필요 없이 두 수를 견주는 것으로 끝납니다.
:::

:::example[글자를 합쳐 얻는 인자]
글자를 바꾸는 함수 $\pi : \{1, 2, 3\} \to \{1, 2\}$를 $\pi(1) = 1$, $\pi(2) = \pi(3) = 2$로 정하고, 열의 글자마다 $\pi$를 쓰는 함수를 $\varphi$라 합시다. $\varphi$는 $\sigma = (\tfrac13, \tfrac13, \tfrac13)$의 시프트에서 $\tau = (\tfrac13, \tfrac23)$의 시프트로 가는 인자 사상입니다. $[u]$의 역상은 $\pi$로 $u$가 되는 낱말들의 기둥집합의 합집합이고, 확률은 글자마다의 확률을 곱한 것입니다. 엔트로피는 $\ln 3$, 약 $1.099$에서 $\operatorname{h}(\tfrac13)$, 약 $0.637$로 줄어듭니다. 두 글자를 구별하지 않게 된 만큼 정보를 잃습니다.
:::

:::counterexample[엔트로피가 같지만 인자가 아닌 회전]
$[0, 1)$ 위의 항등함수 $R_0$과 $R_{1/2}$은 엔트로피가 둘 다 $0$입니다. 그러나 $R_{1/2}$은 $R_0$의 인자가 아닙니다. $\varphi$가 $R_0$에서 $R_{1/2}$로 가는 인자 사상이면 (나)에 의해 외측도가 $0$인 집합 밖의 $x$에서 $\varphi(x) = R_{1/2}(\varphi(x))$입니다. $R_{1/2}$은 어느 점도 제자리에 두지 않으므로 그런 $x$는 없고, $[0, 1)$ 전체의 외측도가 $0$이 되어 모순입니다. 엔트로피의 부등식은 인자가 아니라는 것을 보이는 데만 쓸 수 있고, 인자라는 것을 알려 주지는 않습니다.
:::

## 확인 질문

:::check[$Y$가 한 점으로 된 공간이면 어떤 $T$든 $Y$의 항등함수를 인자로 갖는가?]
그렇습니다. $\mathcal{B} = \{\emptyset, Y\}$이고 $\nu(Y) = 1$입니다. $\varphi$가 모든 점을 그 한 점으로 보내면 $\varphi^{-1}(\emptyset) = \emptyset$, $\varphi^{-1}(Y) = X$이고 $\varphi \circ T = \operatorname{id}_Y \circ \varphi$입니다. 엔트로피는 $0$이므로 부등식 $0 \le \operatorname{ent}(T)$는 늘 성립합니다. 모든 것을 지워 버린 화면입니다.
:::

:::check[$b = 1$일 때는 왜 (4)에서 뺐는가?]
글자가 하나뿐인 공간 $L^{\mathbb{N}}$은 한 점이고 $T_1$은 $[0, 1)$의 항등함수입니다. $V_1$을 같은 식으로 정하면 그 한 점을 $0$으로 보냅니다. $V_1^{-1}([\tfrac12, 1)) = \emptyset$의 확률은 $0$인데 $[\tfrac12, 1)$의 길이는 $\tfrac12$이므로 (가)가 성립하지 않습니다. 엔트로피는 둘 다 $0$으로 같습니다.
:::

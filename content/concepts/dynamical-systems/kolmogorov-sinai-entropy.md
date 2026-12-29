---
title: 콜모고로프–시나이 엔트로피와 생성 분할
title_en: Kolmogorov–Sinai Entropy and Generating Partitions
aliases: [변환의 엔트로피, 보측변환의 엔트로피, 측도론적 엔트로피, 콜모고로프–시나이 정리, 생성 분할, Kolmogorov–Sinai entropy, metric entropy, measure-theoretic entropy, Kolmogorov–Sinai theorem, generating partition, one-sided generator]
kind: theorem
field: dynamical-systems
msc: ["37A35", "28D20"]
level: undergrad
summary: "모든 유한 분할에 관한 엔트로피의 상한을 변환의 엔트로피로 정한다. 이름을 길게 적으면 어떤 분할이든 원하는 만큼 정확히 알려 주는 분할을 생성 분할이라 하고, 생성 분할 하나만 계산하면 상한을 얻는다는 콜모고로프–시나이 정리를 증명한다. 생성 분할인지를 집합의 근사로 판정하는 방법도 증명한다."
requires: [entropy-of-a-map-and-a-partition, entropy-of-a-partition, measure-preserving-map, measure-preserving-map-examples, algebra-of-intervals-in-unit-interval, set-algebra-probability, set-algebra-probability-from-a-measure-space, sigma-algebra, generated-sigma-algebra, extended-nonnegative-reals, iterates-of-a-map, inverse-function, number-of-functions, set-operations, sequence-of-sets, image-and-preimage, function-composition, injective-surjective-bijective, finite-set, mathematical-induction, sum-over-a-finite-set, maximum-of-finite-set, natural-logarithm, convex-function, binary-entropy-function]
proof: full
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "12절의 Definition 12.14, Theorem 12.15 (p.121)"
    checked: original
    note: "정의와 정리의 진술이 여기에 있다. 출처는 확률공간의 유한 분할 π 가운데 이름의 분할들이 σ-대수 Σ 를 생성하는 것을 가정하고, 정리의 증명을 적지 않고(\"We omit the proof\") 생각의 요점만 적는다. 그 가정이 (3)의 (ii)의 가정이다. 이 항목은 생성 분할을 조건부 엔트로피로 정의하고, 출처의 조건에서 이 정의가 나온다는 것을 (3)에서 증명한다."
  - ref: shi-ergodic-theory-notes
    loc: "Week 10: h_μ(f) 의 정의, Proposition 10.4 의 (3), (4), Proposition 10.5 (p.18), Theorem 10.8 과 그 뒤의 one-sided generator 의 정의, Theorem 10.9 의 (1), Lemma 10.10 (p.19)"
    checked: original
    note: "Theorem 10.9 의 (1)이 (2)의 (ii)에 해당한다. Theorem 10.8 은 점점 잘아지는 분할열에 대한 진술로, (2)의 (i)의 𝒬 를 그 분할들의 집합으로 둔 경우와 같은 종류이다. Lemma 10.10 은 분할열이 σ-대수를 생성하면 조건부 엔트로피가 0 으로 간다는 것으로, (3)의 (ii)가 이것에 해당한다. 출처는 엔트로피가 유한한 분할 전체에 대한 상한으로 정의하고, Proposition 10.5 가 유한 분할만으로도 같다고 적는다. 이 항목은 유한 분할만 쓴다. Proposition 10.4 의 (3), (4)가 (4)의 (i), (iii)에 해당한다. 출처의 생성 조건은 확률 0 인 차이를 허락한다(\"mod µ\")."
  - ref: unakafov-keller-conditional-entropy-of-ordinal-patterns
    loc: "3.2절 Definition 3 (p.9)과 p.10, 3.4절 Theorem 6 (p.13)"
    checked: original
    note: "Definition 3 은 이름의 집합들이 생성하는 σ-대수의 원소로 모든 가측집합을 측도 0 인 차이까지 나타낼 수 있을 때 생성 분할이라 하고, p.10 이 (2)의 (ii)의 등식을 콜모고로프–시나이 정리로 인용한다. Theorem 6 에는 주기가 k 이하인 점들이 측도 1 을 이루면 엔트로피가 0 이라는 것이 들어 있고, (4)의 (ii)가 이것의 한 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
유한 가법 확률, 유한 분할과 $\operatorname{H}(\xi)$, $\operatorname{H}(\xi \mid \eta)$는 [[entropy-of-a-partition|유한 분할의 엔트로피]]의 것이고, "$\mu$를 보존한다", 이름 $\xi_{T,n}$, $\operatorname{ent}(T, \xi)$는 [[entropy-of-a-map-and-a-partition|분할에 관한 변환의 엔트로피]]의 것이다. $[0, \infty]$와 그 순서, 곱셈, 상한은 [[extended-nonnegative-reals|0 이상인 확장된 실수]]의 것이다. 로그는 [[natural-logarithm|자연로그]]이다. 집합 $A$, $C$에 대하여 $A \mathbin{\triangle} C = (A - C) \cup (C - A)$로 쓴다.

아래에서 $\mu$는 $X$ 위의 집합대수 $\mathcal{A}$ 위의 유한 가법 확률이고 $T : X \to X$는 $\mu$를 보존한다. 집합대수 확률공간의 [[measure-preserving-map|보측변환]]은 이 경우이다.

**변환의 엔트로피.** $\mathcal{E}$를, 어떤 자연수 $r$과 유한 분할 $\xi : X \to \{1, \dots, r\}$에 대한 $\operatorname{ent}(T, \xi)$인 실수 전체의 집합이라 하자. 상수함수가 유한 분할이므로 $\mathcal{E}$는 $0$을 원소로 갖는다. $[0, \infty]$의 원소
$$
\operatorname{ent}(T) = \sup \mathcal{E}
$$
를 $T$의 **엔트로피** 또는 **콜모고로프–시나이 엔트로피**(Kolmogorov–Sinai entropy)라 한다. $\mu$를 밝혀야 하면 $\operatorname{ent}_\mu(T)$로 쓴다.

**생성 분할.** 유한 분할 $\xi : X \to J$가 $T$의 **생성 분할**(generating partition)인 것은 정확히, 모든 유한 분할 $\zeta$와 모든 양의 실수 $\varepsilon$에 대하여
$$
\operatorname{H}(\zeta \mid \xi_{T,n}) < \varepsilon
$$
인 자연수 $n$이 있을 때이다.

다음이 성립한다. 아래에서 $J$는 유한집합이고 $\xi : X \to J$는 유한 분할이다.

1. (상한의 뜻)
   - (i) $J$가 어떤 유한집합이든 $\operatorname{ent}(T, \xi) \le \operatorname{ent}(T)$이다.
   - (ii) $\mathcal{A}$가 유한집합이면 $\operatorname{ent}(T) = 0$이다. 특히 $X$가 유한집합이면 그렇다.
2. (콜모고로프–시나이 정리)
   - (i) $\mathcal{Q}$가 공집합이 아닌, 유한 분할들의 집합이라 하자. 모든 유한 분할 $\zeta$와 모든 양의 실수 $\varepsilon$에 대하여 $\operatorname{H}(\zeta \mid \xi_{T,n}) < \varepsilon$인 $\xi \in \mathcal{Q}$와 자연수 $n$이 있으면
     $$
     \begin{aligned}
     &\operatorname{ent}(T) \\
     &\ = \sup\{\operatorname{ent}(T, \xi) : \xi \in \mathcal{Q}\}
     \end{aligned}
     $$
     이다.
   - (ii) $\xi$가 $T$의 생성 분할이면
     $$
     \begin{aligned}
     \operatorname{ent}(T) &= \operatorname{ent}(T, \xi) \\
     &\le \operatorname{H}(\xi) \le \ln |J|
     \end{aligned}
     $$
     이다.
3. (생성 분할의 판정)
   - (i) $\xi$가 $T$의 생성 분할인 것은 정확히, 모든 $A \in \mathcal{A}$와 모든 양의 실수 $\varepsilon$에 대하여
     $$
     \mu\bigl(A \mathbin{\triangle} \xi_{T,n}^{-1}(W)\bigr) < \varepsilon
     $$
     인 자연수 $n$과 $W \subseteq J^n$이 있을 때이다.
   - (ii) $(X, \mathcal{A}, \mu)$가 집합대수 확률공간이고 $\mathcal{A}$가 [[sigma-algebra|σ-대수]]라 하자. 자연수 $n$과 $W \subseteq J^n$에 대한 집합 $\xi_{T,n}^{-1}(W)$ 전체의 집합 $\mathcal{C}$가 $\mathcal{A}$를 [[generated-sigma-algebra|생성하면]], 곧 $\sigma(\mathcal{C}) = \mathcal{A}$이면 $\xi$는 $T$의 생성 분할이다.
4. (반복과 역함수) $m$은 $0$ 이상인 정수이다.
   - (i) $\operatorname{ent}(T^m) = m \operatorname{ent}(T)$이다. 오른쪽은 $[0, \infty]$의 곱이고, $0 \cdot \infty = 0$이다.
   - (ii) $X$ 위의 항등함수의 엔트로피는 $0$이다. $m \ge 1$이고 $T^m$이 항등함수이면 $\operatorname{ent}(T) = 0$이다.
   - (iii) $T$가 전단사이고 모든 $A \in \mathcal{A}$에서 $T(A) \in \mathcal{A}$이면, $T$의 역함수 $S$에 대하여 $\operatorname{ent}(S) = \operatorname{ent}(T)$이다.
:::

:::english
Finitely additive probabilities, finite partitions, $\operatorname{H}(\xi)$ and $\operatorname{H}(\xi \mid \eta)$ are as in the entry on the entropy of a finite partition; "preserves $\mu$", the names $\xi_{T,n}$ and $\operatorname{ent}(T, \xi)$ are as in the entry on the entropy of a map with respect to a partition. $[0, \infty]$ with its order, multiplication and suprema is as in the entry on extended nonnegative reals. The logarithm is the natural logarithm. For sets $A$, $C$ we write $A \mathbin{\triangle} C = (A - C) \cup (C - A)$.

Below, $\mu$ is a finitely additive probability on an algebra of sets $\mathcal{A}$ on $X$, and $T : X \to X$ preserves $\mu$. This includes the case of a measure-preserving map of a set-algebra probability space.

**Entropy of a map.** Let $\mathcal{E}$ be the set of all real numbers of the form $\operatorname{ent}(T, \xi)$ for some natural number $r$ and some finite partition $\xi : X \to \{1, \dots, r\}$. Since constant functions are finite partitions, $0$ is an element of $\mathcal{E}$. The element
$$
\operatorname{ent}(T) = \sup \mathcal{E}
$$
of $[0, \infty]$ is called the **entropy** or the **Kolmogorov–Sinai entropy** of $T$. If $\mu$ has to be specified, we write $\operatorname{ent}_\mu(T)$.

**Generating partitions.** A finite partition $\xi : X \to J$ is a **generating partition** for $T$ if and only if for every finite partition $\zeta$ and every positive real number $\varepsilon$ there is a natural number $n$ with
$$
\operatorname{H}(\zeta \mid \xi_{T,n}) < \varepsilon .
$$

The following hold. Below, $J$ is a finite set and $\xi : X \to J$ is a finite partition.

1. (Meaning of the supremum)
   - (i) $\operatorname{ent}(T, \xi) \le \operatorname{ent}(T)$, whatever the finite set $J$ is.
   - (ii) If $\mathcal{A}$ is a finite set, then $\operatorname{ent}(T) = 0$. In particular this holds if $X$ is a finite set.
2. (Kolmogorov–Sinai theorem)
   - (i) Let $\mathcal{Q}$ be a nonempty set of finite partitions. If for every finite partition $\zeta$ and every positive real number $\varepsilon$ there are $\xi \in \mathcal{Q}$ and a natural number $n$ with $\operatorname{H}(\zeta \mid \xi_{T,n}) < \varepsilon$, then
     $$
     \begin{aligned}
     &\operatorname{ent}(T) \\
     &\ = \sup\{\operatorname{ent}(T, \xi) : \xi \in \mathcal{Q}\} .
     \end{aligned}
     $$
   - (ii) If $\xi$ is a generating partition for $T$, then
     $$
     \begin{aligned}
     \operatorname{ent}(T) &= \operatorname{ent}(T, \xi) \\
     &\le \operatorname{H}(\xi) \le \ln |J| .
     \end{aligned}
     $$
3. (Criteria for generating partitions)
   - (i) $\xi$ is a generating partition for $T$ if and only if for every $A \in \mathcal{A}$ and every positive real number $\varepsilon$ there are a natural number $n$ and $W \subseteq J^n$ with
     $$
     \mu\bigl(A \mathbin{\triangle} \xi_{T,n}^{-1}(W)\bigr) < \varepsilon .
     $$
   - (ii) Let $(X, \mathcal{A}, \mu)$ be a set-algebra probability space such that $\mathcal{A}$ is a σ-algebra. If the set $\mathcal{C}$ of all sets $\xi_{T,n}^{-1}(W)$, for natural numbers $n$ and $W \subseteq J^n$, generates $\mathcal{A}$, that is, if $\sigma(\mathcal{C}) = \mathcal{A}$, then $\xi$ is a generating partition for $T$.
4. (Iterates and inverses) Let $m$ be a nonnegative integer.
   - (i) $\operatorname{ent}(T^m) = m \operatorname{ent}(T)$. The right-hand side is a product in $[0, \infty]$, where $0 \cdot \infty = 0$.
   - (ii) The entropy of the identity function on $X$ is $0$. If $m \ge 1$ and $T^m$ is the identity, then $\operatorname{ent}(T) = 0$.
   - (iii) If $T$ is bijective and $T(A) \in \mathcal{A}$ for every $A \in \mathcal{A}$, then $\operatorname{ent}(S) = \operatorname{ent}(T)$ for the inverse $S$ of $T$.
:::

## 직관

$\operatorname{ent}(T, \xi)$는 분할 $\xi$로 관찰할 때 한 번에 새로 알게 되는 양이고, 무엇을 관찰하느냐에 따라 다릅니다. $\operatorname{ent}(T)$는 관찰하는 방법을 모두 견준 상한이므로 $T$와 $\mu$만으로 정해집니다. 그런데 분할은 너무 많아서 정의대로 상한을 계산하기는 대개 어렵습니다.

생성 분할은 이 어려움을 없앱니다. $\xi$의 이름을 길게 적으면 다른 어떤 질문 $\zeta$의 답도 거의 알게 된다고 합시다. 그러면 $\zeta$로 관찰해서 얻는 것은 $\xi$의 긴 이름으로 관찰해서 얻는 것보다 거의 많지 않습니다. 그리고 긴 이름을 한 글자로 보아도 한 번에 새로 알게 되는 양은 $\xi$일 때와 같습니다. 이름을 한 칸 옮기면 새로 보이는 글자가 하나뿐이기 때문입니다. 그래서 $\xi$ 하나의 값이 상한입니다.

(3)은 생성 분할인지를 집합으로 확인하는 방법입니다. 이름의 처음 $n$글자만 보고 판정하는 집합들로 $\mathcal{A}$의 모든 집합을 근사할 수 있으면 됩니다.

## 증명

:::idea
(2)는 $\operatorname{ent}(T, \zeta) \le \operatorname{ent}(T, \xi_{T,n}) + \operatorname{H}(\zeta \mid \xi_{T,n})$과 $\operatorname{ent}(T, \xi_{T,n}) = \operatorname{ent}(T, \xi)$를 이은 것이다. (3)의 (i)에서는 $\zeta$의 조각마다 근사하는 집합을 잡아 이름의 함수로 된 분할을 만들고, 거의 같은 두 분할의 조건부 엔트로피가 작다는 것을 쓴다. (3)의 (ii)에서는 근사할 수 있는 집합 전체가 σ-대수임을 보인다.
:::

:::hint[1]
$\operatorname{ent}(T, \zeta)$를 $\operatorname{ent}(T, \xi_{T,n})$과 비교해 보자. $\operatorname{ent}(T, \xi_{T,n})$은 $n$에 따라 달라지는가?
:::

:::hint[2]
$\zeta$의 조각이 $A_1, \dots, A_r$이고 이름으로 정해지는 집합 $B_1, \dots, B_r$이 각각을 근사한다고 하자. $B_i$들이 서로소가 아니거나 $X$를 덮지 않을 때 이름만 보고 $\zeta$의 값을 추측하는 규칙을 하나 정해 보자.
:::

:::hint[3]
거꾸로 $\operatorname{H}(\zeta \mid \xi_{T,n})$이 작으면 이름마다 $\zeta$의 답을 더 그럴듯한 쪽으로 추측하자. $0 \le t \le \tfrac12$에서 $\operatorname{h}(t) \ge 2t \ln 2$이다.
:::

:::proof
[[entropy-of-a-partition|유한 분할의 엔트로피]]의 번호를 "분할의 (4)"처럼, [[entropy-of-a-map-and-a-partition|분할에 관한 변환의 엔트로피]]의 번호를 "이름의 (5)"처럼, [[extended-nonnegative-reals|0 이상인 확장된 실수]]의 번호를 "확장의 (5)"처럼 쓴다.

**(1)** (i) $J$는 공집합이 아닌 유한집합이므로 $r = |J|$에 대하여 전단사 $\alpha : J \to \{1, \dots, r\}$이 있다. 이름의 (4)의 (ii)에 의해 $\operatorname{ent}(T, \xi) = \operatorname{ent}(T, \alpha \circ \xi) \in \mathcal{E}$이다.

(ii) $V = \xi_{T,n}(X)$라 하자. $u \in V$마다 조각 $\{\xi_{T,n} = u\}$는 공집합이 아니고 서로소이므로, $u$에 이 조각을 대응시키는 함수 $V \to \mathcal{A}$는 단사이다. 따라서 $|V| \le |\mathcal{A}|$이다. 분할의 (1)의 (iii)에 의해 $\xi_{T,n}$을 $V$에 값을 갖는 분할로 보아도 엔트로피가 같으므로 $\operatorname{H}(\xi_{T,n}) \le \ln |V| \le \ln |\mathcal{A}|$이다. $n$으로 나누어 극한을 잡으면 $\operatorname{ent}(T, \xi) = 0$이다. $X$가 유한집합이면 $\mathcal{A} \subseteq \mathscr{P}(X)$도 유한집합이다.

**(2)** (i) 오른쪽을 $s$라 하자. (1)의 (i)에 의해 $s \le \operatorname{ent}(T)$이다. $s = \infty$이면 끝이다. $s$가 실수라 하고, $\zeta$를 유한 분할, $\varepsilon$을 양의 실수라 하자. 가정의 $\xi \in \mathcal{Q}$와 $n$을 잡으면 이름의 (4)의 (i)과 (5)의 (i)에 의해
$$
\begin{aligned}
&\operatorname{ent}(T, \zeta) \\
&\quad \le \operatorname{ent}(T, \xi_{T,n}) + \operatorname{H}(\zeta \mid \xi_{T,n}) \\
&\quad < \operatorname{ent}(T, \xi) + \varepsilon \le s + \varepsilon
\end{aligned}
$$
이다. $\varepsilon$은 임의의 양수이므로 $\operatorname{ent}(T, \zeta) \le s$이다. 따라서 $s$는 $\mathcal{E}$의 상계이고 $\operatorname{ent}(T) \le s$이다.

(ii) $\mathcal{Q} = \{\xi\}$로 두고 (i)을 쓴다. 부등식은 이름의 (2)의 (ii)이다.

**(3)** 먼저 길이를 맞춘다. $n \le N$이고 $W \subseteq J^n$이면, 처음 $n$항이 이루는 열이 $W$에 드는 $J^N$의 열 전체의 집합 $W'$에 대하여 $\xi_{T,n}^{-1}(W) = \xi_{T,N}^{-1}(W')$이다. 또 이런 집합은 모두 $\mathcal{A}$의 원소이다(분할의 (1)의 (ii)).

(i) **근사하면 생성 분할이다.** 유한 분할 $\zeta : X \to L$과 양의 실수 $\varepsilon$이 주어졌다고 하자. 전단사를 합성해도 조건부 엔트로피가 같으므로(분할의 (4)의 (ii)) $L = \{1, \dots, r\}$이라 해도 된다. 분할의 (7)의 (iii)의 $\delta_0$을 $\varepsilon$과 $r$에 대하여 잡는다. $A_i = \{\zeta = i\}$라 하자. 가정에 의해 $1 \le i \le r$마다 $\mu(A_i \mathbin{\triangle} \xi_{T,n_i}^{-1}(W_i)) < \delta_0/r$인 $n_i$와 $W_i$가 있다. 유한 개이므로 $n$을 $n_i$들의 최댓값으로 두고 길이를 맞추어 $W_i \subseteq J^n$이라 해도 된다. $B_i = \xi_{T,n}^{-1}(W_i)$로 두자.

함수 $\alpha : J^n \to \{1, \dots, r\}$을, $u \in W_i$인 $i$가 있으면 그 가운데 가장 작은 것, 없으면 $1$을 $u$에서의 값으로 하여 정한다. $x$가 어느 $A_i \mathbin{\triangle} B_i$에도 들지 않으면, $x \in B_i$인 것은 정확히 $x \in A_i$일 때이므로 $\xi_{T,n}(x) \in W_i$인 $i$는 $\zeta(x)$ 하나뿐이다. 이때 $\alpha(\xi_{T,n}(x)) = \zeta(x)$이다. 따라서
$$
\begin{aligned}
&\mu(\{\zeta \ne \alpha \circ \xi_{T,n}\}) \\
&\quad \le \sum_{i=1}^{r} \mu(A_i \mathbin{\triangle} B_i) \le \delta_0
\end{aligned}
$$
이고, 분할의 (4)의 (ii)와 (7)의 (iii)에 의해 $\operatorname{H}(\zeta \mid \xi_{T,n}) \le \operatorname{H}(\zeta \mid \alpha \circ \xi_{T,n}) < \varepsilon$이다.

**생성 분할이면 근사한다.** $A \in \mathcal{A}$와 양의 실수 $\varepsilon$이 주어졌다고 하자. $A$에서 $1$, $X - A$에서 $2$인 분할을 $\zeta$라 하고, $\operatorname{H}(\zeta \mid \xi_{T,n}) < 2\varepsilon \ln 2$인 자연수 $n$을 잡는다. $u \in J^n$에 대하여 $q(u) = \mu(\{\xi_{T,n} = u\})$로 쓰고, $q(u) > 0$이면 $t(u) = \mu(A \cap \{\xi_{T,n} = u\})/q(u)$로 두자. $q(u) > 0$이고 $t(u) \ge \tfrac12$인 $u$ 전체의 집합을 $W$라 하자. $A \mathbin{\triangle} \xi_{T,n}^{-1}(W)$가 조각 $\{\xi_{T,n} = u\}$와 만나는 부분의 확률은 $u \in W$이면 $q(u)(1 - t(u))$, $u \notin W$이고 $q(u) > 0$이면 $q(u)t(u)$, $q(u) = 0$이면 $0$이다. 그러므로
$$
\begin{aligned}
&\mu\bigl(A \mathbin{\triangle} \xi_{T,n}^{-1}(W)\bigr) \\
&\quad = \sum_{q(u) > 0} q(u) \min\{t(u), 1 - t(u)\}
\end{aligned}
$$
이다.

[[binary-entropy-function|이진 엔트로피 함수]] $\operatorname{h}$는 [[convex-function|오목]]하고 $\operatorname{h}(0) = 0$, $\operatorname{h}(\tfrac12) = \ln 2$이다. $0 \le t \le \tfrac12$이면 $t = (1 - 2t) \cdot 0 + 2t \cdot \tfrac12$이므로 $\operatorname{h}(t) \ge 2t \ln 2$이다. $\operatorname{h}(1 - t) = \operatorname{h}(t)$이므로 모든 $t \in [0, 1]$에서 $\operatorname{h}(t) \ge 2 \min\{t, 1 - t\} \ln 2$이다. 조각 $\{\xi_{T,n} = u\}$에서의 $\zeta$의 조건부 분포는 두 값이 $t(u)$와 $1 - t(u)$이므로 엔트로피가 $\operatorname{h}(t(u))$이다. 따라서
$$
\begin{aligned}
&2\varepsilon \ln 2 > \operatorname{H}(\zeta \mid \xi_{T,n}) \\
&\quad = \sum_{q(u) > 0} q(u) \operatorname{h}(t(u)) \\
&\quad \ge 2 \ln 2 \cdot \mu\bigl(A \mathbin{\triangle} \xi_{T,n}^{-1}(W)\bigr)
\end{aligned}
$$
이고, $2 \ln 2 > 0$으로 나누면 된다.

(ii) $\mathcal{D}$를, 모든 양의 실수 $\varepsilon$에 대하여 $\mu(A \mathbin{\triangle} C) < \varepsilon$인 $C \in \mathcal{C}$가 있는 $A \in \mathcal{A}$ 전체의 집합이라 하자. $\mathcal{C} \subseteq \mathcal{D}$이다. $\mathcal{D}$가 σ-대수임을 보이면 $\mathcal{A} = \sigma(\mathcal{C}) \subseteq \mathcal{D}$이고([[generated-sigma-algebra|집합족이 생성한 σ-대수]]의 (2)의 (ii)), (i)에 의해 $\xi$는 생성 분할이다.

$X = \xi_{T,1}^{-1}(J^1) \in \mathcal{C}$이다. $X - \xi_{T,n}^{-1}(W) = \xi_{T,n}^{-1}(J^n - W)$이고, 길이를 맞추면 $\mathcal{C}$의 두 원소의 합집합도 $\mathcal{C}$의 원소이다. $(X - A) \mathbin{\triangle} (X - C) = A \mathbin{\triangle} C$이므로 $A \in \mathcal{D}$이면 $X - A \in \mathcal{D}$이다. 또
$$
\begin{aligned}
&(A \cup A') \mathbin{\triangle} (C \cup C') \\
&\quad \subseteq (A \mathbin{\triangle} C) \cup (A' \mathbin{\triangle} C')
\end{aligned}
$$
이므로, $A, A' \in \mathcal{D}$이면 각각 $\varepsilon/2$로 근사하여 $A \cup A' \in \mathcal{D}$를 얻는다.

$(A_i)$가 $\mathcal{D}$의 원소로 된 집합열이고 $A = \bigcup_{i=1}^{\infty} A_i$, $E_N = \bigcup_{i=1}^{N} A_i$라 하자. $\mathcal{A}$가 σ-대수이므로 $A \in \mathcal{A}$이고, [[mathematical-induction|귀납법]]에 의해 모든 자연수 $N$에서 $E_N \in \mathcal{D}$이다. $N$번째 항이 $A - E_N$인 집합열은 감소하고 교집합이 공집합이므로 [[set-algebra-probability|집합대수와 그 위의 확률]]의 (3)의 (iii)에 의해 $\mu(A - E_N)$은 $0$으로 수렴한다. 양의 실수 $\varepsilon$이 주어지면 $\mu(A - E_N) < \varepsilon/2$인 $N$과 $\mu(E_N \mathbin{\triangle} C) < \varepsilon/2$인 $C \in \mathcal{C}$를 차례로 잡는다. $A \mathbin{\triangle} C \subseteq (A - E_N) \cup (E_N \mathbin{\triangle} C)$이므로 $\mu(A \mathbin{\triangle} C) < \varepsilon$이다. 따라서 $A \in \mathcal{D}$이다.

**(4)** (ii) $m \ge 1$이고 $T^m$이 항등함수이면 이름의 (6)에 의해 $\mathcal{E} = \{0\}$이다. 항등함수는 $m = 1$인 경우이다.

(i) $m = 0$이면 $T^0$은 항등함수이므로 왼쪽은 $0$이고, 오른쪽도 $0$이다. $m \ge 1$이라 하자. $\xi$가 유한 분할이면 이름의 (6)과 (1)의 (i)을 $T^m$에 쓴 것에 의해
$$
\begin{aligned}
m \operatorname{ent}(T, \xi) &= \operatorname{ent}(T^m, \xi_{T,m}) \\
&\le \operatorname{ent}(T^m)
\end{aligned}
$$
이다. 상한을 잡으면 확장의 (6)의 (ii)에 의해 $m \operatorname{ent}(T) \le \operatorname{ent}(T^m)$이다. 거꾸로 $\xi$는 $\xi_{T,m}$에 첫 항을 읽는 함수를 합성한 것이므로 이름의 (4)의 (ii)에 의해
$$
\begin{aligned}
\operatorname{ent}(T^m, \xi) &\le \operatorname{ent}(T^m, \xi_{T,m}) \\
&= m \operatorname{ent}(T, \xi) \\
&\le m \operatorname{ent}(T)
\end{aligned}
$$
이고, 상한을 잡으면 $\operatorname{ent}(T^m) \le m \operatorname{ent}(T)$이다.

(iii) 이름의 (5)의 (iii)에 의해 $S$와 $T$에 대한 $\mathcal{E}$가 같은 집합이다.
:::

## 예시와 반례

:::example[세 점을 도는 변환의 생성 분할]
$X = \{1, 2, 3\}$에 고른 확률을 주고 $T(1) = 2$, $T(2) = 3$, $T(3) = 1$, $\xi(1) = 1$, $\xi(2) = \xi(3) = 2$라 합시다. 길이 $2$인 이름이 $(1, 2)$, $(2, 2)$, $(2, 1)$로 모두 다르므로 어떤 분할 $\zeta$도 $\xi_{T,2}$에 함수를 합성한 것이고 $\operatorname{H}(\zeta \mid \xi_{T,2}) = 0$입니다. 따라서 $\xi$는 생성 분할입니다. $\xi$ 자신은 $2$와 $3$을 구별하지 못하지만, 한 번 옮겨 다시 보면 구별합니다. 엔트로피는 (1)의 (ii)에 의해 $0$입니다.
:::

:::counterexample[생성 분할이 아니지만 값이 같은 분할]
$([0, 1), \mathcal{I}, \lambda)$에서 $T = R_{1/2}$, 곧 $\tfrac12$만큼의 [[measure-preserving-map-examples|회전]]을 봅시다. $T^2$은 항등함수이므로 (4)의 (ii)에 의해 $\operatorname{ent}(T) = 0$입니다. $\xi$를 상수함수라 하면 $\operatorname{ent}(T, \xi) = 0 = \operatorname{ent}(T)$입니다. 그러나 $\zeta$를 $[0, \tfrac12)$에서 $1$, 그 밖에서 $2$라 하면 $\xi$의 이름은 언제나 같으므로 모든 $n$에서 $\operatorname{H}(\zeta \mid \xi_{T,n}) = \ln 2$입니다. $\xi$는 생성 분할이 아닙니다. (2)의 (ii)의 역은 성립하지 않습니다.
:::

:::counterexample[두 점의 이름이 같은 생성 분할]
$X = \{1, 2\}$, $\mathcal{A} = \mathscr{P}(X)$에서 $\mu(\{1\}) = 1$, $\mu(\{2\}) = 0$이라 하고 $T$를 항등함수라 합시다. 상수함수 $\xi$의 이름은 두 점에서 같습니다. 그래도 모든 유한 분할 $\zeta$에서 $\operatorname{H}(\zeta) = 0$이므로 $\operatorname{H}(\zeta \mid \xi_{T,1}) = 0$이고, $\xi$는 생성 분할입니다. 생성 분할의 정의는 확률이 $0$인 차이를 무시합니다.
:::

## 확인 질문

:::check[3배 사상 $T_3$에서 $x < \tfrac13$이면 $1$, 아니면 $2$인 분할 $\xi$는 생성 분할인가?]
아닙니다. [[entropy-of-a-map-and-a-partition|분할에 관한 변환의 엔트로피]]의 예에서 $\operatorname{ent}(T_3, \xi) = \operatorname{h}(\tfrac13)$이고, 길이 $\tfrac13$인 세 구간으로 나눈 분할 $\eta$에서는 $\operatorname{ent}(T_3, \eta) = \ln 3$입니다. $\xi$가 생성 분할이면 (2)의 (ii)에 의해 $\operatorname{ent}(T_3) = \operatorname{h}(\tfrac13) < \ln 3$인데, (1)의 (i)에 의해 $\ln 3 \le \operatorname{ent}(T_3)$이므로 모순입니다. $\xi$의 이름은 삼진 전개의 숫자가 $0$인지만 적고 $1$과 $2$를 구별하지 않습니다.
:::

:::check[조각이 두 개인 생성 분할을 갖는 변환의 엔트로피는 얼마까지 클 수 있는가? $T$가 조각이 두 개인 생성 분할을 가지면 $T^2$은 어떤가?]
(2)의 (ii)에 의해 $\operatorname{ent}(T) \le \ln 2$입니다. $T^2$의 엔트로피는 (4)의 (i)에 의해 $2 \operatorname{ent}(T) \le 2 \ln 2$입니다. 그러므로 $\operatorname{ent}(T) > \tfrac12 \ln 2$이면 $T^2$은 조각이 두 개인 생성 분할을 갖지 않습니다. 조각이 네 개 이하인 $\xi_{T,2}$는 $T^2$의 생성 분할입니다. $T^2$에 관한 그 길이 $n$인 이름은 $\xi$의 길이 $2n$인 이름과 같은 것을 알려 주기 때문입니다.
:::

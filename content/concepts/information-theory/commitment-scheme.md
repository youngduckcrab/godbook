---
title: 확약 체계
title_en: Commitment Schemes
aliases: [확약, 비트 확약, 감춤, 묶음, 페더슨 확약, commitment scheme, bit commitment, hiding and binding, Pedersen commitment]
kind: definition
field: information-theory
msc: ["94A60", "94A62"]
level: undergrad
summary: 값을 봉투에 넣어 먼저 건네고 나중에 여는 일을 정의한다. 봉투만 보고 값을 알 수 없는 것을 감춤, 연 뒤에 다른 값이라고 우길 수 없는 것을 묶음이라 한다. 둘 다 계산과 관계없이 성립할 수는 없음을 증명하고, 하드코어 비트로 묶음이 완전한 확약을, 순환군의 이산로그로 감춤이 완전한 확약을 만든다.
requires: [adversary-with-queries, one-way-function, computational-indistinguishability, hard-core-predicate, cyclic-subgroup, diffie-hellman-problems, boolean-circuit, laws-of-exponents, order-of-an-element, order-of-a-power, inverse-modulo-n]
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "20.3절, Definition 83, p. 135; Theorem 84, p. 136–137; Theorem 85, p. 137"
    checked: original
    note: "Definition 83 은 묶음이 완전하고 감춤이 계산에 기대는 확약을 정의한다. 이 항목은 열쇠가 있는 경우와 묶음이 계산에 기대는 경우도 한 정의로 다룬다. (2)는 Theorem 84 의 구성이고 (3)은 Theorem 85 의 구성이다. 계산에 제한이 없는 상대에게 두 성질을 모두 지킬 수는 없다는 말이 p. 135 에 있고, (1)이 그것을 증명한다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "lec_17_SFE.md:313–331 (#commitmentdef)"
    checked: original
    note: "길이가 정해진 단어의 확약을 감춤과 묶음으로 정의하고, 감춤이 통계적이고 묶음이 계산에 기대는 확약도 있으며 둘 가운데 적어도 한쪽의 계산을 제한해야 한다고 말한다. (1)이 그 까닭이다. 확약을 봉한 봉투에 견주는 말도 여기 있다. 의사난수 생성기로 만든 한 글자의 확약(나오르)을 나란히 되풀이해 여러 글자를 확약한다는 말은 (3)과 같은 방법이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
유한 확률공간, 조언, 판별자와 크기는 [[adversary-with-queries|공격자와 응답자]], 질문 없는 공격자는 [[one-way-function|일방향 함수]], $\approx_{s,\varepsilon}$은 [[computational-indistinguishability|계산으로 구별되지 않음]], 하드코어 비트는 [[hard-core-predicate|하드코어 비트]]의 것이다. $\kappa, \ell, t, c \ge 1$과 $s \ge 0$은 정수, $\varepsilon \ge 0$은 실수이다.

**확약 체계.** 공집합이 아닌 $\mathcal{K} \subseteq \{0, 1\}^\kappa$, $\mathcal{M} \subseteq \{0, 1\}^\ell$, $\mathcal{W} \subseteq \{0, 1\}^t$과, $\mathcal{K}$에 값을 갖고 모든 값이 $0$보다 큰 확률로 나오는 확률변수 $K$, 그리고 함수
$$
\operatorname{Com} : \mathcal{K} \times \mathcal{M} \times \mathcal{W} \to \{0, 1\}^c
$$
을 묶어 **확약 체계**(commitment scheme)라 한다. $k \in \mathcal{K}$를 **열쇠**, $\mathcal{M}$의 원소를 **값**이라 하고 $\operatorname{Com}_k(a, w) = \operatorname{Com}(k, a, w)$로 쓴다. 열쇠는 공개한다. $W$는 $K$와 독립이고 $\mathcal{W}$ 위의 균등 분포를 따른다. $\operatorname{Com}_k(a, W)$를 $a$의 **확약**, $z = \operatorname{Com}_k(a, w)$인 $(a, w)$를 $z$의 **열기**라 한다. $\mathcal{K}$의 원소가 하나이면 열쇠가 없다고 하고 $\operatorname{Com}(a, w)$로 쓴다.

**감춤**(hiding). 모든 $a, a' \in \mathcal{M}$에서
$$
\begin{aligned}
&K\operatorname{Com}_K(a, W) \\
&\quad \approx_{s,\varepsilon} K\operatorname{Com}_K(a', W)
\end{aligned}
$$
이면 $(s, \varepsilon)$-감춤이라 한다. 모든 $k \in \mathcal{K}$와 $a, a' \in \mathcal{M}$에서 $\operatorname{Com}_k(a, W)$와 $\operatorname{Com}_k(a', W)$의 분포가 같으면 **완전 감춤**이라 한다.

**묶음**(binding). $a \ne a'$이고 $\operatorname{Com}_k(a, w) = \operatorname{Com}_k(a', w')$인 $(a, w), (a', w') \in \mathcal{M} \times \mathcal{W}$를 $k$에서의 **두 가지 열기**라 한다. $K$를 받는 크기 $s$ 이하의 모든 질문 없는 공격자가 $K$에서의 두 가지 열기를 낼 확률이 $\varepsilon$ 이하이면 $(s, \varepsilon)$-묶음이라 한다. 어느 $k \in \mathcal{K}$에서도 두 가지 열기가 없으면 **완전 묶음**이라 한다.

다음이 성립한다.

1. (둘 다 완전할 수는 없다) $\mathcal{M}$의 원소가 둘 이상이라 하자.
   - (i) 완전 묶음이면, 서로 다른 모든 $a, a' \in \mathcal{M}$에서 크기 $5 \cdot 2^{\kappa + c} - 4$인 판별자가 $K\operatorname{Com}_K(a, W)$와 $K\operatorname{Com}_K(a', W)$를 이점 $1$로 구별한다.
   - (ii) 완전 감춤이면 모든 $k \in \mathcal{K}$에서 두 가지 열기가 있고, 크기가 $0$인 공격자가 $1/|\mathcal{K}|$ 이상의 확률로 두 가지 열기를 낸다. 열쇠가 없으면 이 확률은 $1$이다.
2. (하드코어 비트로 만든 확약) $f : \{0, 1\}^n \to \{0, 1\}^m$이 단사이고 $B : \{0, 1\}^n \to \{0, 1\}$이 $f$의 $(s + 1, \varepsilon)$-하드코어 비트이면, $b \in \{0, 1\}$과 $x \in \{0, 1\}^n$에서
   $$
   \operatorname{Com}(b, x) = f(x)\,(B(x) \oplus b)
   $$
   로 정한 열쇠 없는 확약 체계는 완전 묶음이고 $(s, 2\varepsilon)$-감춤이다.
3. (여러 글자) 값이 한 글자이고 열쇠가 없는 확약 체계 $\operatorname{Com}$이 $(s, \varepsilon)$-감춤이라 하자. $l \ge 1$일 때 $a \in \{0, 1\}^l$에
   $$
   \operatorname{Com}(a(1), w_1) \cdots \operatorname{Com}(a(l), w_l)
   $$
   을 대응시키는 확약 체계는 $(s, l\varepsilon)$-감춤이다. $\operatorname{Com}$이 완전 묶음이면 이것도 그렇다.
4. (페더슨 확약) $G$가 위수가 소수 $N$인 [[cyclic-subgroup|순환군]], $g$가 그 생성원이고 원소와 지수를 [[diffie-hellman-problems|이산로그와 디피–헬먼 문제의 난이도]]와 같이 단어로 나타낸다고 하자. $D$가 $\{1, \dots, N - 1\}$ 위의 균등 분포를 따를 때 열쇠를 $K = g^D$으로 하고, $\mathcal{M} = \mathcal{W} = \{0, 1, \dots, N - 1\}$과
   $$
   \operatorname{Com}_k(a, w) = g^a k^w
   $$
   으로 정한 확약 체계에서 다음이 성립한다.
   - (i) 완전 감춤이다.
   - (ii) $k = g^\delta$이고 $(a, w)$, $(a', w')$이 $k$에서의 두 가지 열기이면 $w \ne w'$이고
     $$
     \begin{aligned}
     &\delta\,(w' - w) \equiv a - a' \\
     &\qquad \pmod N
     \end{aligned}
     $$
     이다. 이 합동식의 $0$ 이상 $N - 1$ 이하인 해 $\delta$는 하나이다.
   - (iii) $w \ne w'$일 때 $(a, w, a', w')$에서 (ii)의 해를 구하는 크기 $r_N$인 회로가 있고 $g$를 밑으로 하는 이산로그 문제가 $(s + r_N, \varepsilon)$-어려우면, 이 확약은 $\bigl(s, \frac{N}{N - 1}\varepsilon\bigr)$-묶음이다.
   - (iv) $a_1 + a_2$, $w_1 + w_2$를 $N$으로 나눈 나머지를 $a$, $w$라 하면 $\operatorname{Com}_k(a_1, w_1)\operatorname{Com}_k(a_2, w_2) = \operatorname{Com}_k(a, w)$이다.
   - (v) $k = g^\delta$이고 $\delta$를 알면, 모든 $a, a', w$에서 $\operatorname{Com}_k(a, w) = \operatorname{Com}_k(a', w')$인 $w'$을 구할 수 있다. $\delta\,\delta' \equiv 1 \pmod N$일 때 $w + (a - a')\delta'$을 $N$으로 나눈 나머지이다.
:::

:::english
Finite probability spaces, advice, distinguishers and size are as in "adversaries and responders", adversaries without queries as in "one-way functions", $\approx_{s,\varepsilon}$ as in "computational indistinguishability", hard-core predicates as in "hard-core predicates". Here $\kappa, \ell, t, c \ge 1$ and $s \ge 0$ are integers and $\varepsilon \ge 0$ is a real number.

**Commitment schemes.** A **commitment scheme** consists of nonempty sets $\mathcal{K} \subseteq \{0, 1\}^\kappa$, $\mathcal{M} \subseteq \{0, 1\}^\ell$, $\mathcal{W} \subseteq \{0, 1\}^t$, a random variable $K$ with values in $\mathcal{K}$ taking every value with positive probability, and a function
$$
\operatorname{Com} : \mathcal{K} \times \mathcal{M} \times \mathcal{W} \to \{0, 1\}^c.
$$
We call $k \in \mathcal{K}$ the **key** and the elements of $\mathcal{M}$ **values**, and write $\operatorname{Com}_k(a, w) = \operatorname{Com}(k, a, w)$. The key is public. Let $W$ be independent of $K$ and uniformly distributed on $\mathcal{W}$. We call $\operatorname{Com}_k(a, W)$ a **commitment** to $a$, and $(a, w)$ with $z = \operatorname{Com}_k(a, w)$ an **opening** of $z$. If $\mathcal{K}$ has one element, we say that there is no key and write $\operatorname{Com}(a, w)$.

**Hiding.** If
$$
\begin{aligned}
&K\operatorname{Com}_K(a, W) \\
&\quad \approx_{s,\varepsilon} K\operatorname{Com}_K(a', W)
\end{aligned}
$$
for all $a, a' \in \mathcal{M}$, the scheme is $(s, \varepsilon)$-hiding. If $\operatorname{Com}_k(a, W)$ and $\operatorname{Com}_k(a', W)$ have the same distribution for all $k \in \mathcal{K}$ and $a, a' \in \mathcal{M}$, it is **perfectly hiding**.

**Binding.** Pairs $(a, w), (a', w') \in \mathcal{M} \times \mathcal{W}$ with $a \ne a'$ and $\operatorname{Com}_k(a, w) = \operatorname{Com}_k(a', w')$ are called a **double opening** at $k$. If every adversary without queries of size at most $s$ that receives $K$ outputs a double opening at $K$ with probability at most $\varepsilon$, the scheme is $(s, \varepsilon)$-binding. If there is no double opening at any $k \in \mathcal{K}$, it is **perfectly binding**.

The following hold.

1. (Not both can be perfect) Let $\mathcal{M}$ have at least two elements.
   - (i) If the scheme is perfectly binding, then for all different $a, a' \in \mathcal{M}$ a distinguisher of size $5 \cdot 2^{\kappa + c} - 4$ distinguishes $K\operatorname{Com}_K(a, W)$ from $K\operatorname{Com}_K(a', W)$ with advantage $1$.
   - (ii) If the scheme is perfectly hiding, then there is a double opening at every $k \in \mathcal{K}$, and an adversary of size $0$ outputs a double opening with probability at least $1/|\mathcal{K}|$. If there is no key, this probability is $1$.
2. (A commitment from a hard-core predicate) If $f : \{0, 1\}^n \to \{0, 1\}^m$ is injective and $B : \{0, 1\}^n \to \{0, 1\}$ is an $(s + 1, \varepsilon)$-hard-core predicate of $f$, then the commitment scheme without key defined for $b \in \{0, 1\}$ and $x \in \{0, 1\}^n$ by
   $$
   \operatorname{Com}(b, x) = f(x)\,(B(x) \oplus b)
   $$
   is perfectly binding and $(s, 2\varepsilon)$-hiding.
3. (Several letters) Let $\operatorname{Com}$ be a commitment scheme without key for one-letter values that is $(s, \varepsilon)$-hiding. For $l \ge 1$ the commitment scheme assigning to $a \in \{0, 1\}^l$
   $$
   \operatorname{Com}(a(1), w_1) \cdots \operatorname{Com}(a(l), w_l)
   $$
   is $(s, l\varepsilon)$-hiding. If $\operatorname{Com}$ is perfectly binding, so is this scheme.
4. (Pedersen commitments) Let $G$ be a cyclic group of prime order $N$ with generator $g$, and represent elements and exponents by words as in "the hardness of discrete logarithms and Diffie–Hellman problems". Let $D$ be uniformly distributed on $\{1, \dots, N - 1\}$, take the key $K = g^D$, put $\mathcal{M} = \mathcal{W} = \{0, 1, \dots, N - 1\}$ and
   $$
   \operatorname{Com}_k(a, w) = g^a k^w.
   $$
   For this commitment scheme the following hold.
   - (i) It is perfectly hiding.
   - (ii) If $k = g^\delta$ and $(a, w)$, $(a', w')$ is a double opening at $k$, then $w \ne w'$ and
     $$
     \begin{aligned}
     &\delta\,(w' - w) \equiv a - a' \\
     &\qquad \pmod N.
     \end{aligned}
     $$
     This congruence has exactly one solution $\delta$ with $0 \le \delta \le N - 1$.
   - (iii) If there is a circuit of size $r_N$ computing the solution in (ii) from $(a, w, a', w')$ when $w \ne w'$, and the discrete logarithm problem to base $g$ is $(s + r_N, \varepsilon)$-hard, then the scheme is $\bigl(s, \frac{N}{N - 1}\varepsilon\bigr)$-binding.
   - (iv) If $a$, $w$ are the remainders of $a_1 + a_2$, $w_1 + w_2$ on division by $N$, then $\operatorname{Com}_k(a_1, w_1)\operatorname{Com}_k(a_2, w_2) = \operatorname{Com}_k(a, w)$.
   - (v) If $k = g^\delta$ and $\delta$ is known, then for all $a, a', w$ one can compute $w'$ with $\operatorname{Com}_k(a, w) = \operatorname{Com}_k(a', w')$. It is the remainder of $w + (a - a')\delta'$ on division by $N$, where $\delta\,\delta' \equiv 1 \pmod N$.
:::

## 직관

두 사람이 전화로 가위바위보를 한다고 합시다. 먼저 말하는 사람이 집니다. 그래서 한 사람이 자기 것을 종이에 적어 봉투에 넣고 봉한 뒤 봉투를 먼저 보냅니다. 상대가 자기 것을 말하면 봉투를 엽니다. 이 봉투가 확약입니다.

봉투에는 두 가지를 바랍니다. 열기 전에는 안을 볼 수 없어야 하고, 봉한 뒤에는 안의 것을 바꿀 수 없어야 합니다. 앞의 것이 감춤이고 봉투를 받은 사람에게서 보낸 사람을 지킵니다. 뒤의 것이 묶음이고 보낸 사람에게서 받은 사람을 지킵니다.

(1)은 둘을 모두 계산과 관계없이 이룰 수는 없다고 말합니다. 봉투 $z$ 하나를 두고 물어봅시다. $z$를 $0$으로 열 수도 있고 $1$로 열 수도 있다면 묶음이 완전하지 않습니다. 한 가지로만 열 수 있다면, 여는 방법을 끝까지 찾아보는 사람은 안을 압니다. 그래서 확약은 두 갈래로 나뉩니다.

- 묶음이 완전하고 감춤이 계산에 기대는 것. (2)가 그 예입니다. $f$가 단사이므로 $x$가 하나로 정해지고, 하드코어 비트가 값을 가립니다.
- 감춤이 완전하고 묶음이 계산에 기대는 것. (4)가 그 예입니다. 어떤 값으로도 열 수 있지만, 두 가지로 여는 방법을 실제로 찾은 사람은 이산로그를 구한 것입니다.

열쇠가 있어야 하는 까닭은 [[collision-resistant-hash-function|충돌 저항 해시족]]에서와 같습니다. 완전 감춤이고 열쇠가 없으면 두 가지 열기가 이미 있으므로, 그것을 적어 온 사람을 막을 수 없습니다. 페더슨 확약의 열쇠를 정하는 사람이 $\delta$를 알면 (v)처럼 마음대로 열 수 있습니다. 그래서 열쇠는 봉투를 받는 사람이 정하거나 아무도 $\delta$를 모르게 정해야 합니다.

## 성질의 증명

:::idea
(1)은 확약마다 그것을 $a$로 여는 방법이 있는지를 적은 표이다. (2)는 하드코어 비트를 뒤집은 글자와 구별할 수 없다는 것이고, (4)는 $k$가 생성원이라 $k^W$이 $G$에서 고르다는 것이다.
:::

:::proof
공격자와 응답자의 번호는 "AD"를 붙여 인용한다.

**(1)의 (i)** $a \ne a'$이고 완전 묶음이라 하자. $k \in \mathcal{K}$이고 $z = \operatorname{Com}_k(a, w)$인 $w \in \mathcal{W}$가 있으면 $kz$에 $1$을, 아니면 $0$을 대응시키는 함수 $\{0, 1\}^{\kappa + c} \to \{0, 1\}$은 [[boolean-circuit|불 회로]]의 (4)에 의해 크기 $5 \cdot 2^{\kappa + c} - 4$인 회로로 계산된다. $K\operatorname{Com}_K(a, W)$에서는 늘 $1$이다. $K\operatorname{Com}_K(a', W)$에서 $1$이면 두 가지 열기가 있는 것이므로 늘 $0$이다.

**(1)의 (ii)** $k \in \mathcal{K}$와 서로 다른 $a, a' \in \mathcal{M}$, $w \in \mathcal{W}$를 잡고 $z = \operatorname{Com}_k(a, w)$라 하자. $P(\operatorname{Com}_k(a, W) = z) > 0$이므로 완전 감춤에 의해 $P(\operatorname{Com}_k(a', W) = z) > 0$이고, $\operatorname{Com}_k(a', w') = z$인 $w'$이 있다. $P(K = k_0)$이 가장 큰 $k_0$을 잡으면 이 확률은 $1/|\mathcal{K}|$ 이상이고, $k_0$에서의 두 가지 열기를 조언으로 그대로 내는 공격자가 구하는 것이다.

**(2)** $\operatorname{Com}(b, x) = \operatorname{Com}(b', x')$이면 $f(x) = f(x')$이므로 $x = x'$이고, 마지막 글자에서 $b = b'$이다. 곧 완전 묶음이다. $X$가 $\{0, 1\}^n$ 위의 균등 분포를 따를 때 $\operatorname{Com}(0, X) = f(X)B(X)$이고 $\operatorname{Com}(1, X) = f(X)\,\neg B(X)$이다. [[hard-core-predicate|하드코어 비트]]의 (1)의 (i)에 의해 둘은 $(s, 2\varepsilon)$-구별되지 않는다. 열쇠는 하나이므로 판별자의 조언에 넣는다. 이 뒤에서도 그렇다.

**(3)** $a, a' \in \{0, 1\}^l$이라 하자. $w_1, \dots, w_l$을 서로 독립으로 뽑으므로 토막들은 서로 독립이고, $i$번째 토막끼리는 $a(i) = a'(i)$이면 분포가 같고 아니면 가정에 의해 $(s, \varepsilon)$-구별되지 않는다. [[computational-indistinguishability|계산으로 구별되지 않음]]의 (4)에 의해 이은 단어는 $(s, l\varepsilon)$-구별되지 않는다. 두 가지 열기가 있으면 $a(i) \ne a'(i)$인 $i$번째 토막에 $\operatorname{Com}$의 두 가지 열기가 있다.

**(4)** $\mathcal{K}$는 $G$의 항등원이 아닌 원소 전체이고 $K$는 거기에서 고르다. $k = g^\delta$, $1 \le \delta \le N - 1$이라 하자. 거듭제곱의 계산은 [[laws-of-exponents|지수법칙]]을 쓰고, $g$의 위수가 $N$이므로 [[order-of-an-element|원소의 위수]]의 (3)에 의해 $g^i = g^j$인 것은 정확히 $i \equiv j \pmod N$일 때이다.

(i) $N$이 소수이므로 $\gcd(\delta, N) = 1$이고, [[order-of-a-power|거듭제곱의 위수]]의 (6)에 의해 $k$는 $G$의 생성원이다. 그러므로 $w$에 $k^w$을 대응시키는 함수는 $\mathcal{W}$에서 $G$로 가는 전단사이고, $g^a$을 곱하는 것도 $G$의 전단사이므로 $g^ak^W$은 $a$가 무엇이든 $G$에서 고르다.

(ii) $g^ak^w = g^{a'}k^{w'}$이면 $g^{a + \delta w} = g^{a' + \delta w'}$이므로 $\delta(w' - w) \equiv a - a' \pmod N$이다. $a \ne a'$이고 둘 다 $0$ 이상 $N - 1$ 이하이므로 $a - a'$은 $N$의 배수가 아니고, 따라서 $w' - w$도 $N$의 배수가 아니다. $N$이 소수이므로 $\gcd(w' - w, N) = 1$이고, [[inverse-modulo-n|법 n에 대한 역원]]의 (1)에 의해 $w' - w$의 역원을 양변에 곱하면 $\delta$는 법 $N$에 대하여 하나로 정해진다.

(iii) $\mathcal{A}$가 $K$를 받는 크기 $s$ 이하의 공격자이고 두 가지 열기를 낼 확률이 $\eta$라 하자. $\mathcal{A}$의 출력에서 (ii)의 해를 구해 내는 공격자의 크기는 $s + r_N$ 이하이고, 두 가지 열기일 때마다 $K$의 이산로그를 낸다. 이산로그 문제에서 공격자가 받는 것은 $X$가 $\{0, \dots, N - 1\}$ 위의 균등 분포를 따를 때의 $g^X$이다. $X \ne 0$일 확률은 $\frac{N - 1}{N}$이고, $X \ne 0$일 때 $g^X$의 조건부 분포는 $K$의 분포와 같다. 그러므로 이 공격자가 이산로그를 구할 확률은 $\frac{N - 1}{N}\eta$ 이상이고, 가정에 의해 $\frac{N - 1}{N}\eta \le \varepsilon$이다.

(iv) $G$는 아벨군이므로 왼쪽은 $g^{a_1 + a_2}k^{w_1 + w_2}$이고, $g$와 $k$의 위수가 $N$이므로 지수를 $N$으로 나눈 나머지로 바꾸어도 된다.

(v) $a' + \delta(w + (a - a')\delta') \equiv a' + \delta w + (a - a') = a + \delta w \pmod N$이므로 두 확약은 같다. $\gcd(\delta, N) = 1$이므로 $\delta'$이 있다.
:::

## 예시와 반례

:::example[원소가 다섯 개인 군의 페더슨 확약]
법 $11$에서 $g = 4$의 거듭제곱은 $4, 5, 9, 3, 1$이므로 $g$의 위수는 $5$입니다. 열쇠가 $k = 4^3 \equiv 9$이면 $\operatorname{Com}_9(2, 1) = 4^2 \cdot 9 \equiv 5 \cdot 9 \equiv 1$입니다. $\delta = 3$이고 $3 \cdot 2 \equiv 1 \pmod 5$이므로 $\delta' = 2$입니다. 같은 확약을 $a' = 4$로 열려면 $w' = 1 + (2 - 4) \cdot 2 = -3$, 곧 $2$입니다. $4^4 \cdot 9^2 \equiv 3 \cdot 4 \equiv 1$로 맞습니다. 거꾸로 두 열기에서 $\delta(2 - 1) \equiv 2 - 4 \equiv 3 \pmod 5$이므로 $\delta = 3$을 되찾습니다.
:::

:::example[봉투 두 개를 더하기]
(4)의 (iv)에 의해 두 사람의 확약을 곱하면 두 값의 합의 확약입니다. 값을 하나씩 열지 않고 합만 열 수 있습니다. 예를 들어 표를 $0$이나 $1$로 확약하고 모두 곱하면, 투표한 사람이 $N$명보다 적을 때 합에서 찬성의 수를 압니다. 다만 $0$이나 $1$이 아닌 값을 넣지 않았는지는 따로 확인해야 합니다.
:::

:::counterexample[값을 그대로 해시한 봉투]
$h_k(a)$를 $a$의 확약으로 쓰면 $h$가 $(s, \varepsilon)$-충돌 저항일 때 $(s, \varepsilon)$-묶음입니다. 그러나 확약에 동전이 없으므로 감추지 못합니다. $\mathcal{M}$에 값이 둘 이상 있고 $h_k(a) \ne h_k(a')$인 $k$가 있으면 두 확약의 분포가 다르고, 값이 몇 가지 안 되면 하나씩 해시해 견주면 됩니다. 가위바위보의 세 값의 해시값이 서로 다르면 세 번이면 알아냅니다.
:::

:::counterexample[열쇠가 항등원이면]
페더슨 확약에서 $k = g^0$이면 $\operatorname{Com}_k(a, w) = g^a$이어서 $w$가 아무것도 가리지 않습니다. 이때는 완전 묶음이고 감춤이 완전하지 않습니다. 열쇠에서 항등원을 뺀 것은 이 때문이고, 확약하는 사람은 받은 열쇠가 항등원이 아닌지 확인해야 합니다.
:::

## 확인 질문

:::check[$\mathcal{M}$의 원소가 하나이면 어떤가요?]
$a \ne a'$인 두 값이 없으므로 완전 묶음이고, 견줄 두 값이 없으므로 완전 감춤입니다. 그래서 (1)은 원소가 둘 이상이라고 가정합니다. 이런 확약은 전할 것이 없으니 쓸모도 없습니다.
:::

:::check[(2)에서 $f$가 단사가 아니면 무엇이 잘못될 수 있나요?]
$f(x) = f(x')$이고 $B(x) \ne B(x')$인 $x$, $x'$이 있으면 $f(x)B(x)$를 $(0, x)$로도 $(1, x')$으로도 열 수 있습니다. 완전 묶음이 아닙니다. [[hard-core-predicate|하드코어 비트]]의 (3)의 $f(x) = x(2) \cdots x(n)$이 그런 예입니다.
:::

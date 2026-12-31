---
title: 짧은 열쇠와 구별되는 원문
title_en: Short Keys and Distinguishable Messages
aliases: [짧은 열쇠, 열쇠가 모자란 암호, 모든 열쇠를 해 보는 공격, short keys, brute-force distinguishing attack]
kind: theorem
field: information-theory
msc: ["94A60"]
level: undergrad
summary: 열쇠의 수가 원문의 수보다 적으면, 어느 원문을 고르든 그것과 암호문의 분포가 크게 다른 다른 원문이 있다. 통계적 거리의 하한은 1 − (열쇠의 수 − 1)/(원문의 수 − 1)이다. 열쇠가 원문보다 한 글자만 짧아도 거리가 절반을 넘는다. 모든 열쇠로 복호해 보는 방법이 두 원문을 구별한다.
requires: [symmetric-encryption-scheme, perfect-secrecy, shannon-theorem-on-perfect-secrecy, statistical-distance, one-time-pad, sum-over-a-finite-set, number-of-elements-is-unique, expectation, linearity-of-expectation, integers-modulo-n]
proof: full
sources:
  - ref: barak-intensive-introduction-to-cryptography
    loc: "Amplifying success probability, lec_01_introduction.md:592–622, #longkeyhighprob"
    checked: original
    note: "출처는 난수를 쓰지 않는 체계에서 열쇠가 원문보다 t 글자 짧으면 두 원문을 확률 1 − 2^(−t−1) 이상으로 맞힐 수 있다고 증명한다. 이 항목은 원문 하나의 암호문 집합 대신 암호문 하나를 모든 열쇠로 복호한 원문의 집합을 쓴다. 그래서 난수를 쓰는 체계에도 성립하고 하한도 조금 크다. 출처의 경우로 옮기면 (3)이다."
  - ref: trevisan-cryptography-lecture-notes
    loc: "2.1절, p. 8"
    checked: original
    note: "출처는 모든 열쇠를 해 보아 원문의 후보를 만드는 공격이 언제나 있다고 말로 적는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
[[symmetric-encryption-scheme|대칭 암호 체계]]와 그 기호는 그 항목의 것이고, 통계적 거리 $\operatorname{sd}$는 [[statistical-distance|통계적 거리]]의 것이다. $|\mathcal{M}| \ge 2$라 하고, $c \in \mathcal{C}$에 대하여
$$
T(c) = \{\operatorname{Dec}(k, c) : k \in \mathcal{K}\}
$$
로 쓴다. 모든 열쇠로 복호해 얻는 원문의 후보의 집합이다.

1. (구별되는 원문) 모든 $m_0 \in \mathcal{M}$에 대하여, $m_1 \ne m_0$이고
   $$
   \begin{aligned}
   &P\bigl(m_1 \in T(\operatorname{Enc}(K, m_0))\bigr) \\
   &\le \frac{|\mathcal{K}| - 1}{|\mathcal{M}| - 1}
   \end{aligned}
   $$
   인 $m_1 \in \mathcal{M}$이 있다. 이런 $m_1$에 대하여
   $$
   \begin{aligned}
   &\operatorname{sd}\bigl(\operatorname{Enc}(K, m_0), \operatorname{Enc}(K, m_1)\bigr) \\
   &\ge 1 - \frac{|\mathcal{K}| - 1}{|\mathcal{M}| - 1}
   \end{aligned}
   $$
   이다.
2. (구별하는 방법) $m_0$, $m_1$이 (1)과 같고, $D : \mathcal{C} \to \{0, 1\}$의 값이 $m_1 \in T(c)$이면 $D(c) = 1$, 아니면 $D(c) = 0$이라 하자. 그러면 $P(D(\operatorname{Enc}(K, m_1)) = 1) = 1$이고 $P(D(\operatorname{Enc}(K, m_0)) = 1) \le \dfrac{|\mathcal{K}| - 1}{|\mathcal{M}| - 1}$이다.
3. (단어) $\mathcal{K} = \{0, 1\}^k$, $\mathcal{M} = \{0, 1\}^n$이고 $0 \le k < n$이면, 모든 $m_0 \in \mathcal{M}$에 대하여
   $$
   \begin{aligned}
   &\operatorname{sd}\bigl(\operatorname{Enc}(K, m_0), \operatorname{Enc}(K, m_1)\bigr) \\
   &\ge 1 - 2^{-(n - k)}
   \end{aligned}
   $$
   인 $m_1 \ne m_0$이 있다.
:::

:::english
Consider a symmetric encryption scheme with $|\mathcal{M}| \ge 2$, and for $c \in \mathcal{C}$ write $T(c) = \{\operatorname{Dec}(k, c) : k \in \mathcal{K}\}$ for the set of candidate plaintexts obtained by decrypting with all keys.

1. (Distinguishable plaintexts) For every $m_0 \in \mathcal{M}$ there is $m_1 \in \mathcal{M}$ with $m_1 \ne m_0$ and $P(m_1 \in T(\operatorname{Enc}(K, m_0))) \le \frac{|\mathcal{K}| - 1}{|\mathcal{M}| - 1}$. For such an $m_1$, $\operatorname{sd}(\operatorname{Enc}(K, m_0), \operatorname{Enc}(K, m_1)) \ge 1 - \frac{|\mathcal{K}| - 1}{|\mathcal{M}| - 1}$.
2. (How to distinguish them) Let $m_0$, $m_1$ be as in (1), and let $D : \mathcal{C} \to \{0, 1\}$ have the value $D(c) = 1$ if $m_1 \in T(c)$ and $D(c) = 0$ otherwise. Then $P(D(\operatorname{Enc}(K, m_1)) = 1) = 1$ and $P(D(\operatorname{Enc}(K, m_0)) = 1) \le \frac{|\mathcal{K}| - 1}{|\mathcal{M}| - 1}$.
3. (Words) If $\mathcal{K} = \{0, 1\}^k$, $\mathcal{M} = \{0, 1\}^n$ and $0 \le k < n$, then for every $m_0 \in \mathcal{M}$ there is $m_1 \ne m_0$ with $\operatorname{sd}(\operatorname{Enc}(K, m_0), \operatorname{Enc}(K, m_1)) \ge 1 - 2^{-(n - k)}$.
:::

## 직관

자물쇠 하나에 열쇠가 백 개 있다고 합시다. 잠긴 상자를 주운 사람은 열쇠 백 개를 모두 넣어 볼 수 있고, 상자마다 많아야 백 가지 편지가 나옵니다. 쓸 수 있는 편지가 만 가지라면 거의 모든 편지는 후보에 들지 못합니다. 그래서 "편지는 $m_1$이었다"는 주장이 거짓이면 십중팔구 후보의 목록에 $m_1$이 없어서 들통이 납니다. 참이면 $m_1$은 반드시 목록에 있습니다.

[[shannon-theorem-on-perfect-secrecy|섀넌의 정리]]는 열쇠가 모자라면 완전 비밀이 아니라고만 말했습니다. 이 정리는 그 실패가 작지 않다는 것을 말합니다. (3)에서 열쇠가 원문보다 열 글자만 짧아도 어떤 두 원문은 거리가 $1 - 2^{-10}$ 이상이어서 거의 틀림없이 구별됩니다. 완전 비밀성을 "거리가 작다"로 조금 늦추어도 긴 열쇠는 피할 수 없습니다.

(2)의 $D$는 열쇠를 모두 해 봅니다. 열쇠가 $128$글자이면 $2^{128}$번 복호해야 합니다. 정리는 그런 $D$가 있다고만 말하지, 그 값을 빨리 구할 수 있다고 말하지 않습니다. 짧은 열쇠를 쓰는 암호가 뜻을 가지려면 공격자가 할 수 있는 계산에 한계를 두어야 하는 까닭이 이것입니다.

## 증명

:::idea
$m_0$의 암호문 $c$에서 후보 $T(c)$는 $m_0$을 포함하고 원소가 $|\mathcal{K}|$개 이하이다. $m_0$ 아닌 후보의 수를 원문마다 나누어 세면, 평균보다 드물게 후보가 되는 $m_1$이 있다.
:::

:::hint
$m \ne m_0$인 원문마다 $P(m \in T(\operatorname{Enc}(K, m_0)))$을 더한 것은 무엇의 기댓값인가?
:::

:::proof
**(1)** $m_0 \in \mathcal{M}$이라 하고 $C_0 = \operatorname{Enc}(K, m_0)$으로 쓴다. 복호의 정확성에 의해 $\operatorname{Dec}(K, C_0) = m_0$이므로 언제나 $m_0 \in T(C_0)$이고, $|T(C_0)| \le |\mathcal{K}|$이므로 $|T(C_0) - \{m_0\}| \le |\mathcal{K}| - 1$이다. $m \ne m_0$인 원문마다 사건 $\{m \in T(C_0)\}$의 지시확률변수를 더한 것이 $|T(C_0) - \{m_0\}|$이므로 [[expectation|기댓값]]의 (4)와 [[linearity-of-expectation|기댓값의 선형성]]의 (5)와 (3)에 의해
$$
\begin{aligned}
&\sum_{m \in \mathcal{M} - \{m_0\}} P\bigl(m \in T(C_0)\bigr) \\
&= \mathbb{E}\bigl(|T(C_0) - \{m_0\}|\bigr) \le |\mathcal{K}| - 1
\end{aligned}
$$
이다. 왼쪽은 항이 $|\mathcal{M}| - 1 \ge 1$개이므로 모든 항이 $(|\mathcal{K}| - 1)/(|\mathcal{M}| - 1)$보다 클 수는 없다. 그 이하인 항의 $m$을 $m_1$로 잡는다.

$B = \{c \in \mathcal{C} : m_1 \in T(c)\}$라 하자. $\operatorname{Dec}(K, \operatorname{Enc}(K, m_1)) = m_1$이므로 $P(\operatorname{Enc}(K, m_1) \in B) = 1$이고, $m_1$을 고른 방법에 의해 $P(C_0 \in B) \le (|\mathcal{K}| - 1)/(|\mathcal{M}| - 1)$이다. 통계적 거리의 (1)에 의해 두 확률의 차는 거리 이하이다.

**(2)** $D(c) = 1$인 것은 정확히 $c \in B$일 때이므로 (1)의 증명의 두 확률이다.

**(3)** $2^k \le 2^n$이므로 $(2^k - 1)2^n = 2^{k+n} - 2^n \le 2^{k+n} - 2^k = 2^k(2^n - 1)$이다. $n \ge 1$이므로 $2^n - 1 > 0$이고
$$
\frac{2^k - 1}{2^n - 1} \le \frac{2^k}{2^n} = 2^{-(n-k)}
$$
이다. (1)에 넣으면 결론이다.
:::

## 예시와 반례

:::example[한 글자 짧은 열쇠]
$\mathcal{K} = \{0, 1\}^2$, $\mathcal{M} = \{0, 1\}^3$이고 $\operatorname{Enc}(k, m)$이 $k = k_1k_2$일 때 $m \oplus k_1k_2k_1$이라 합시다. $m_0 = 000$의 암호문은 $000, 010, 101, 111$이고 $m_1 = 001$의 암호문은 $001, 011, 100, 110$입니다. 겹치는 것이 없으므로 거리는 $1$입니다. (1)이 보장하는 하한은 $1 - \tfrac{3}{7} = \tfrac{4}{7}$입니다.
:::

:::example[하한이 맞는 체계]
열쇠가 하나이면 (1)의 하한은 $1 - 0 = 1$입니다. 열쇠가 하나뿐인 체계에서는 서로 다른 두 원문의 암호문이 결코 겹치지 않으므로 거리는 실제로 $1$입니다. $|\mathcal{K}| = |\mathcal{M}|$이면 하한은 $0$이고, [[one-time-pad|일회용 암호표]]에서 거리는 실제로 $0$입니다.
:::

:::counterexample[모든 두 원문이 구별되지는 않는 예]
열쇠가 짧아도 거리가 $0$인 두 원문이 있을 수 있습니다. $\mathcal{M} = \mathcal{C} = \mathbb{Z}_2 \times \mathbb{Z}_2$, $\mathcal{K} = \mathbb{Z}_2$, $K$가 균등하고 $\operatorname{Enc}(k, (a, b)) = (a + k, b)$라 합시다. 원문 $([0], [0])$과 $([1], [0])$의 암호문은 둘 다 $([0], [0])$과 $([1], [0])$에 확률 $\tfrac{1}{2}$씩 놓이므로 거리가 $0$입니다. 정리는 $m_0$마다 구별되는 $m_1$이 하나는 있다고 말합니다. 여기에서는 $m_1 = ([0], [1])$이 그렇습니다.
:::

## 확인 질문

:::check[열쇠가 $100$개, 원문이 $10000$개인 체계가 있습니다. 어떤 두 원문의 암호문을 $D$로 구별할 때 맞힐 확률이 얼마 이상인가요?]
(2)의 $D$로 동전으로 고른 두 원문 $m_0$, $m_1$ 가운데 어느 것인지 답하면 맞힐 확률은 $\tfrac{1}{2} \cdot 1 + \tfrac{1}{2}\bigl(1 - \tfrac{99}{9999}\bigr) = 1 - \tfrac{1}{202}$ 이상입니다. $\tfrac{99}{9999} = \tfrac{1}{101}$이기 때문입니다.
:::

:::check[$|\mathcal{K}| \ge |\mathcal{M}|$이면 이 정리는 무엇을 말해 주나요?]
하한이 $0$ 이하이므로 거리에 관해 새로 말해 주는 것이 없습니다. 열쇠가 많다고 안전한 것도 아닙니다. 열쇠를 쓰지 않고 원문을 그대로 내놓는 체계는 열쇠가 아무리 많아도 서로 다른 두 원문의 거리가 $1$입니다.
:::

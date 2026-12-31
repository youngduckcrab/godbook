---
title: 완전 비밀성
title_en: Perfect Secrecy
aliases: [완전 비밀, 섀넌의 비밀성, 완전 안전성, perfect secrecy, perfect security, Shannon secrecy]
kind: definition
field: information-theory
msc: ["94A60", "94A15"]
level: undergrad
summary: 어느 원문을 암호화하든 암호문의 분포가 같을 때 대칭 암호 체계가 완전 비밀이라 한다. 이것이 원문과 암호문이 독립이라는 것, 암호문을 보아도 원문의 확률이 바뀌지 않는다는 것, 두 원문을 구별하는 데 어떤 방법도 절반보다 잘 맞힐 수 없다는 것과 같음을 증명한다.
requires: [symmetric-encryption-scheme, random-variable-and-its-distribution, joint-distribution, independent-random-variables, conditional-probability, law-of-total-probability, properties-of-probability, sum-over-a-finite-set, uniform-distribution, integers-modulo-n]
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "Definition 3, p. 8; 1.3절, p. 5"
    checked: original
    note: "정의는 출처와 같고, 출처의 열쇠는 단어의 집합에서 균등하다. 출처는 p. 5 에서 이 성질을 암호문이 원문과 독립이라는 말로 설명한다. 같은 쪽에 무작위 글자 하나를 더하는 암호와, 열쇠를 한 번만 쓸 수 있다는 말이 있다. 예 '한 글자를 미는 암호'와 반례 '같은 열쇠로 두 글자를 미는 암호'가 이것과 겹친다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "Perfect Secrecy, lec_01_introduction.md:341–346, #perfectsecrecydef; lec_01_introduction.md:352–400, #twotomanythm; lec_01_introduction.md:412–445, #perfectsecrecyequiv, #perfectsecrecythm"
    checked: original
    note: "출처는 원문의 집합에서 고르게 뽑은 원문을 맞힐 확률로 정의하고, 두 원문만 보는 조건, 분포가 같다는 조건, 아무 분포의 원문을 맞힐 확률의 조건이 모두 서로 같다고 적으며 일부는 증명을 줄인다. 이 항목의 (iv)와 (3)이 그 조건들에 해당한다. 증명은 분포가 같다는 조건에서 시작해 다시 적었다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
[[symmetric-encryption-scheme|대칭 암호 체계]]와 그 기호 $\mathcal{M}$, $\mathcal{K}$, $\mathcal{C}$, $\kappa$, $\mu$, $\operatorname{Enc}(K, m)$, 무작위 원소와 "균등하다"는 그 항목의 것이다. 조건부 확률은 [[conditional-probability|조건부 확률]]의 것이다.

**완전 비밀성.** 대칭 암호 체계가 **완전 비밀**(perfectly secret)인 것은 정확히 모든 $m_0, m_1 \in \mathcal{M}$에서 $\operatorname{Enc}(K, m_0)$과 $\operatorname{Enc}(K, m_1)$이 같은 분포를 가질 때이다. 곧 모든 $m_0, m_1 \in \mathcal{M}$과 $c \in \mathcal{C}$에서
$$
\begin{aligned}
&P(\operatorname{Enc}(K, m_0) = c) \\
&= P(\operatorname{Enc}(K, m_1) = c)
\end{aligned}
$$
일 때이다.

**무작위 원문.** $M$이 $\mathcal{M}$의 무작위 원소이고 $(K, W)$와 독립이며, $K$와 $W$는 독립이고 차례로 $\kappa$, $\mu$를 따른다고 하자. 이때 $C = \operatorname{Enc}(K, W, M)$을 $M$의 암호문이라 한다.

다음이 성립한다.

1. (같은 말) 대칭 암호 체계에 대하여 다음 네 조건은 서로 같다.
   - (i) 체계가 완전 비밀이다.
   - (ii) 위와 같은 모든 $M$에서 $M$과 $C$는 독립이다.
   - (iii) 위와 같은 모든 $M$과, $P(C = c) > 0$인 모든 $c \in \mathcal{C}$와, 모든 $m \in \mathcal{M}$에서 $P(M = m \mid C = c) = P(M = m)$이다.
   - (iv) 모든 $m_0, m_1 \in \mathcal{M}$과 모든 함수 $D : \mathcal{C} \to \{0, 1\}$에 대하여, $b$가 $\{0, 1\}$에서 균등하고 $(K, W)$와 독립이면
     $$
     \begin{aligned}
     &P\bigl(D(\operatorname{Enc}(K, W, m_b)) = b\bigr) \\
     &= \frac{1}{2}
     \end{aligned}
     $$
     이다.
2. (분포 하나로 확인하기) 모든 $m \in \mathcal{M}$에서 $P(M = m) > 0$인 위와 같은 $M$ 하나에 대하여 $M$과 $C$가 독립이면 체계는 완전 비밀이다.
3. (원문 맞히기) 체계가 완전 비밀이고 $M$, $C$가 위와 같으면, 모든 함수 $g : \mathcal{C} \to \mathcal{M}$에서
   $$
   \begin{aligned}
   &P(g(C) = M) \\
   &\le \max_{m \in \mathcal{M}} P(M = m)
   \end{aligned}
   $$
   이다.
4. (원문이 하나) $|\mathcal{M}| = 1$이면 체계는 완전 비밀이다.
:::

:::english
**Perfect secrecy.** A symmetric encryption scheme is **perfectly secret** if and only if for all $m_0, m_1 \in \mathcal{M}$ the random elements $\operatorname{Enc}(K, m_0)$ and $\operatorname{Enc}(K, m_1)$ have the same distribution, that is, $P(\operatorname{Enc}(K, m_0) = c) = P(\operatorname{Enc}(K, m_1) = c)$ for all $m_0, m_1 \in \mathcal{M}$ and $c \in \mathcal{C}$.

**Random plaintexts.** Let $M$ be a random element of $\mathcal{M}$ independent of $(K, W)$, where $K$ and $W$ are independent and follow $\kappa$ and $\mu$. Then $C = \operatorname{Enc}(K, W, M)$ is called the ciphertext of $M$.

The following hold.

1. (Equivalent conditions) For a symmetric encryption scheme the following four conditions are equivalent.
   - (i) The scheme is perfectly secret.
   - (ii) For every $M$ as above, $M$ and $C$ are independent.
   - (iii) For every $M$ as above, every $c \in \mathcal{C}$ with $P(C = c) > 0$ and every $m \in \mathcal{M}$, $P(M = m \mid C = c) = P(M = m)$.
   - (iv) For all $m_0, m_1 \in \mathcal{M}$ and every function $D : \mathcal{C} \to \{0, 1\}$, if $b$ is uniform on $\{0, 1\}$ and independent of $(K, W)$, then $P(D(\operatorname{Enc}(K, W, m_b)) = b) = \frac{1}{2}$.
2. (One distribution suffices) If $M$ and $C$ are independent for one $M$ as above with $P(M = m) > 0$ for all $m \in \mathcal{M}$, then the scheme is perfectly secret.
3. (Guessing the plaintext) If the scheme is perfectly secret and $M$, $C$ are as above, then $P(g(C) = M) \le \max_{m \in \mathcal{M}} P(M = m)$ for every function $g : \mathcal{C} \to \mathcal{M}$.
4. (A single plaintext) If $|\mathcal{M}| = 1$, the scheme is perfectly secret.
:::

## 직관

엿듣는 사람이 암호문을 손에 넣었습니다. 그런데 어느 원문을 보냈더라도 그 암호문이 나올 확률이 똑같았다면, 암호문은 어느 원문이었는지에 관해 아무 실마리도 주지 않습니다. 봉투의 겉모습이 속에 든 편지와 아무 관계가 없는 것과 같습니다. 완전 비밀성은 이것을 분포가 같다는 말로 적은 것입니다.

같은 생각을 다른 말로도 적을 수 있습니다. (iii)은 엿듣는 사람의 믿음에 관한 말입니다. 암호문을 보기 전에 "공격하라"일 확률이 $0.7$이라고 생각했다면 보고 난 뒤에도 $0.7$입니다. (iv)는 내기에 관한 말입니다. 두 원문을 미리 알려 주고 동전으로 하나를 골라 암호화해 보여 주어도, 맞힐 확률이 정확히 절반입니다. 여기서 $D$는 아무 함수이므로 엿듣는 사람이 아무리 오래 계산해도 소용이 없습니다.

(3)은 원문을 통째로 맞히는 경우입니다. 암호문을 보지 않고 할 수 있는 가장 좋은 일은 확률이 가장 큰 원문을 대는 것이고, 암호문을 보아도 그보다 나을 수 없습니다. 원문이 본래 뻔하면 맞힐 수 있습니다. 완전 비밀성은 엿듣는 사람이 원문을 모른다는 뜻이 아니라, 암호문에서 새로 배우는 것이 없다는 뜻입니다.

## 성질의 증명

:::proof
"고정하기"는 [[symmetric-encryption-scheme|대칭 암호 체계]]의 (1)이다. $m \in \mathcal{M}$과 $c \in \mathcal{C}$에 대하여 $q_m(c) = P(\operatorname{Enc}(K, m) = c)$로 쓴다. $M$과 $(K, W)$가 독립이므로 고정하기의 (i)에 의해, 위와 같은 $M$과 $P(M = m) > 0$인 $m$에서
$$
P(C = c \mid M = m) = q_m(c)
$$
이다. 이 식을 $(\ast)$라 부르자.

**(1)** (i)이면 (ii)이다. $q_m$이 $m$에 관계없이 같으므로 고정하기의 (ii)에 의해 $M$과 $C$는 독립이다.

(ii)이면 (iii)이다. $P(M = m, C = c) = P(M = m)P(C = c)$를 $P(C = c)$로 나눈다.

(iii)이면 (i)이다. $m_0, m_1 \in \mathcal{M}$이라 하자. $m_0 = m_1$이면 보일 것이 없으므로 서로 다르다고 하고, $M$이 $\{m_0, m_1\}$ 위의 균등 분포를 따르게 하자. $c \in \mathcal{C}$라 하자. $P(C = c) > 0$이면 (iii)에 의해 $j \in \{0, 1\}$에서 $P(M = m_j, C = c) = P(M = m_j)P(C = c)$이고, 이것을 $P(M = m_j) = \tfrac{1}{2}$로 나누면 $(\ast)$에 의해 $q_{m_j}(c) = P(C = c)$이다. $P(C = c) = 0$이면 $\tfrac{1}{2}q_{m_j}(c) = P(M = m_j, C = c) \le P(C = c) = 0$이므로 $q_{m_j}(c) = 0$이다. 어느 경우에나 $q_{m_0}(c) = q_{m_1}(c)$이다.

(i)과 (iv)가 같다는 것을 보인다. $b$와 $(K, W)$가 독립이므로 고정하기의 (i)을 $b$를 고정해 쓰면
$$
\begin{aligned}
&P\bigl(D(\operatorname{Enc}(K, W, m_b)) = b\bigr) \\
&= \tfrac{1}{2}P\bigl(D(\operatorname{Enc}(K, m_0)) = 0\bigr) \\
&\quad + \tfrac{1}{2}P\bigl(D(\operatorname{Enc}(K, m_1)) = 1\bigr) \\
&= \tfrac{1}{2} + \tfrac{1}{2}\Bigl(P\bigl(D(\operatorname{Enc}(K, m_1)) = 1\bigr) \\
&\qquad\quad - P\bigl(D(\operatorname{Enc}(K, m_0)) = 1\bigr)\Bigr)
\end{aligned}
$$
이다. (i)이면 큰 괄호 안이 $0$이므로 (iv)이다. 거꾸로 (iv)라 하고 $c \in \mathcal{C}$라 하자. $D$를 $c$에서 $1$, 다른 곳에서 $0$인 함수로 두면 큰 괄호 안은 $q_{m_1}(c) - q_{m_0}(c)$이고 이것이 $0$이다.

**(2)** 모든 $m$에서 $P(M = m) > 0$이므로 $(\ast)$와 독립에 의해 $q_m(c) = P(C = c \mid M = m) = P(C = c)$이다. 오른쪽은 $m$에 관계없다.

**(3)** (1)에 의해 $M$과 $C$는 독립이다. 가장 큰 $P(M = m)$을 $\theta$라 하면 고정하기의 (i)을 $C$를 고정해 써서
$$
\begin{aligned}
&P(g(C) = M) \\
&= \sum_{c} P(C = c)\,P(M = g(c)) \\
&\le \theta \sum_{c} P(C = c) = \theta
\end{aligned}
$$
이다. 합은 $C$의 값 $c$ 전체에 대한 것이다.

**(4)** $m_0 = m_1$인 경우만 있으므로 정의의 조건이 성립한다.
:::

## 예시와 반례

:::example[한 글자를 미는 암호]
$\mathcal{M} = \mathcal{K} = \mathcal{C} = \mathbb{Z}_{26}$([[integers-modulo-n|법 n의 정수]])이고 $K$가 균등하며 $\operatorname{Enc}(k, m) = m + k$라 합시다. $m$과 $c$를 정하면 $m + k = c$인 $k$는 $c - m$ 하나이므로 $P(\operatorname{Enc}(K, m) = c) = 1/26$입니다. $m$에 관계없으므로 완전 비밀입니다.
:::

:::counterexample[같은 열쇠로 두 글자를 미는 암호]
$\mathcal{M} = \mathcal{C} = \mathbb{Z}_{26} \times \mathbb{Z}_{26}$, $\mathcal{K} = \mathbb{Z}_{26}$이고 $\operatorname{Enc}(k, (a, b)) = (a + k, b + k)$라 합시다. 원문 $([0], [0])$의 암호문은 언제나 두 성분이 같고, 원문 $([0], [1])$의 암호문은 언제나 다릅니다. 두 성분이 같으면 $0$, 다르면 $1$이라 답하는 $D$는 이 두 원문을 확률 $1$로 맞히므로 (iv)가 깨집니다.
:::

:::counterexample[암호문 하나가 나올 수 있는지만 보는 조건]
"어느 원문에서든 모든 암호문이 나올 수 있다"는 것만으로는 모자랍니다. $\mathcal{M} = \mathcal{K} = \mathcal{C} = \{0, 1\}$, $\operatorname{Enc}(k, m)$이 $k = 0$이면 $m$, $k = 1$이면 $1 - m$이고 $\kappa(0) = \tfrac{3}{4}$, $\kappa(1) = \tfrac{1}{4}$라 합시다. 두 원문 모두 암호문 $0$과 $1$을 낼 수 있지만 $P(\operatorname{Enc}(K, 0) = 0) = \tfrac{3}{4}$이고 $P(\operatorname{Enc}(K, 1) = 0) = \tfrac{1}{4}$입니다. 암호문을 그대로 답하면 확률 $\tfrac{3}{4}$으로 맞힙니다.
:::

## 확인 질문

:::check[위의 마지막 반례에서 $P(M = 0) = \tfrac{1}{2}$이면 암호문 $0$을 본 뒤 원문이 $0$일 확률은 얼마인가요?]
$P(C = 0) = \tfrac{1}{2} \cdot \tfrac{3}{4} + \tfrac{1}{2} \cdot \tfrac{1}{4} = \tfrac{1}{2}$이고 $P(M = 0, C = 0) = \tfrac{3}{8}$이므로 $P(M = 0 \mid C = 0) = \tfrac{3}{4}$입니다. $\tfrac{1}{2}$에서 바뀌었으므로 (iii)이 깨집니다.
:::

:::check[$P(M = m_0) = 1$인 $M$에서 $M$과 $C$가 독립이면 체계가 완전 비밀이라고 할 수 있나요?]
할 수 없습니다. 값이 하나뿐인 $M$은 어떤 체계에서도 $C$와 독립입니다. 실제로 $P(M = m, C = c)$는 $m = m_0$이면 $P(C = c)$이고 아니면 $0$이어서 $P(M = m)P(C = c)$와 같습니다. (2)는 모든 원문의 확률이 양수라는 조건을 둡니다.
:::

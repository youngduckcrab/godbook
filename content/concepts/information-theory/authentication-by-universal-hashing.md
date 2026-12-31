---
title: 해시족으로 하는 한 번의 인증
title_en: One-Time Authentication by Universal Hashing
aliases: [한 번 쓰는 인증, 일회용 인증, 꼬리표, 웨그먼과 카터의 인증, one-time MAC, one-time authentication, Wegman-Carter authentication]
kind: theorem
field: information-theory
msc: ["94A62", "94A60"]
level: undergrad
summary: 비밀 열쇠로 해시 함수를 골라 글에 꼬리표를 붙이면, 꼬리표 하나를 본 공격자가 아무리 계산해도 다른 글의 꼬리표를 맞힐 확률이 작다. 강한 보편 해시족에서는 정확히 꼬리표의 수의 역수이고, 이것이 가능한 가장 작은 값이다. 글마다 새 난수를 더하면 해시 함수 하나를 여러 번 써도 된다.
requires: [symmetric-encryption-scheme, universal-hash-family, one-time-pad, uniform-distribution, independent-random-variables, random-variable-and-its-distribution, law-of-total-probability, properties-of-probability, field, group, integers-modulo-n, sum-over-a-finite-set]
proof: full
sources:
  - ref: barak-intensive-introduction-to-cryptography
    loc: "(Simplified) GCM encryption, lec_06_CCA.md:231–262; Example: The Wired Equivalence Privacy (WEP), lec_06_CCA.md:66–74"
    checked: original
    note: "출처는 글에 보편 해시를 하고 거기에 의사난수를 더해 꼬리표로 쓰는 암호를 설명한다. (4)는 그 가운데 인증의 부분을 더하는 값이 정말로 고르고 독립인 경우로 옮긴 것이다. (1)–(3)과 (5)는 확률을 직접 세어 증명한다. 반례 '감추는 열쇠로 인증이 되지는 않는다'는 WEP 의 예와 겹친다. 그 예는 암호문에 단어를 더해 받는 주소를 바꾸는 공격이다."
  - ref: trevisan-cryptography-lecture-notes
    loc: "5.1.1절, p. 27"
    checked: original
    note: "반례 '감추는 열쇠로 인증이 되지는 않는다'와 겹친다. 출처는 원문의 첫 블록을 아는 공격자가 암호문에 단어를 더해 보낸 사람의 주소를 바꾸는 예를 든다. 이 항목의 반례는 원문을 모르고 정한 자리의 글자를 뒤집는 경우이다."
  - ref: thorup-high-speed-hashing
    loc: "3절, p. 8; 5.3절, p. 19"
    checked: original
    note: "(1), (2)에 쓰는 강한 보편성과 다항식의 값의 해시가 있다. 이 항목이 쓰는 꼴은 보편 해시족 항목의 진술이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
무작위 원소와 "균등하다"는 [[symmetric-encryption-scheme|대칭 암호 체계]]의 것이고, 해시족, 강한 보편, $\delta$-차이 보편은 [[universal-hash-family|보편 해시족]]의 것이다. $\mathcal{M}$과 $\mathcal{T}$는 유한집합이고 $|\mathcal{M}| \ge 2$, $|\mathcal{T}| \ge 1$이다. $\mathcal{M}$의 원소를 글, $\mathcal{T}$의 원소를 **꼬리표**(tag)라 한다.

**한 번의 인증.** 공집합이 아닌 유한집합 $\mathcal{K}$, 그 무작위 원소 $K$, 함수 $h_k : \mathcal{M} \to \mathcal{T}$($k \in \mathcal{K}$)가 있을 때 글 $m$의 꼬리표를 $h_K(m)$으로 정하는 것을 **한 번 쓰는 인증**이라 한다. **위조 전략**은 글 $m \in \mathcal{M}$과, $t \in \mathcal{T}$마다 정해진 글 $m'_t \in \mathcal{M}$과 꼬리표 $t'_t \in \mathcal{T}$로 이루어지며, 모든 $t$에서 $m'_t \ne m$이다. $t = h_K(m)$이라 할 때 $h_K(m'_t) = t'_t$이면 위조에 성공했다고 한다. 곧 공격자는 자기가 고른 글 하나의 꼬리표를 보고, 다른 글과 그 꼬리표를 내놓는다.

1. (강한 보편 해시족) $K$가 균등하고 해시족 $(h_k)$가 강한 보편이면, 모든 위조 전략의 성공 확률은 정확히 $1/|\mathcal{T}|$이다.
2. (다항식의 값) $F$가 유한체, $\ell$이 자연수, $\mathcal{M} = F^\ell$, $\mathcal{T} = F$이고 열쇠 $(a, b)$가 $F \times F$에서 균등하며 꼬리표가 $x_1 a + \cdots + x_\ell a^\ell + b$이면, 모든 위조 전략의 성공 확률은 $\ell/|F|$ 이하이다.
3. (하한) $K$의 분포와 $(h_k)$가 무엇이든, 꼬리표를 보지 않고도 $1/|\mathcal{T}|$ 이상의 확률로 성공하는 위조 전략이 있다. 곧 $m'_t$, $t'_t$가 $t$에 관계없는 것이 있다.
4. (글마다 새로 더하기) $\mathcal{T}$가 아벨군이고 $(h_s)_{s \in \mathcal{S}}$가 $\mathcal{M}$에서 $\mathcal{T}$로의 $\delta$-차이 보편 해시족이라 하자. $q$가 자연수이고 $S$는 $\mathcal{S}$에서, $U_1, \dots, U_q$는 $\mathcal{T}$에서 균등하며 모두 서로 독립이라 하자. $i$번째 글 $m_i$의 꼬리표를
   $$
   t_i = h_S(m_i) + U_i
   $$
   로 정한다. 공격자가 $m_1$을 고르고, $1 < i \le q$에서 $m_i$를 $t_1, \dots, t_{i-1}$의 함수로 고른 뒤, $t_1, \dots, t_q$의 함수로 $i \in \{1, \dots, q\}$와 $m' \ne m_i$와 $t' \in \mathcal{T}$를 고르면
   $$
   P\bigl(h_S(m') + U_i = t'\bigr) \le \delta
   $$
   이다.
5. (열쇠를 두 번 쓰기) $F$가 유한체이고 $\mathcal{M} = \mathcal{T} = F$라 하자. $x \ne x'$이고 $t = ax + b$, $t' = ax' + b$이면
   $$
   \begin{aligned}
   a &= (t - t')(x - x')^{-1}, \\
   b &= t - ax
   \end{aligned}
   $$
   이다. 곧 꼬리표 $ax + b$를 같은 열쇠로 두 글에 붙이면 두 꼬리표가 열쇠를 정한다.
:::

:::english
Let $\mathcal{M}$ and $\mathcal{T}$ be finite sets with $|\mathcal{M}| \ge 2$ and $|\mathcal{T}| \ge 1$. Elements of $\mathcal{M}$ are messages and elements of $\mathcal{T}$ are called **tags**.

**One-time authentication.** Given a nonempty finite set $\mathcal{K}$, a random element $K$ of it and functions $h_k : \mathcal{M} \to \mathcal{T}$ ($k \in \mathcal{K}$), assigning the tag $h_K(m)$ to a message $m$ is called a **one-time authentication scheme**. A **forging strategy** consists of a message $m \in \mathcal{M}$ and functions assigning to $t \in \mathcal{T}$ a message $m'_t \ne m$ and a tag $t'_t \in \mathcal{T}$. With $t = h_K(m)$, the forgery succeeds if $h_K(m'_t) = t'_t$: the attacker sees the tag of one message of its choice and outputs another message with a tag.

1. (Strongly universal families) If $K$ is uniform and the hash family $(h_k)$ is strongly universal, every forging strategy succeeds with probability exactly $1/|\mathcal{T}|$.
2. (Values of polynomials) Let $F$ be a finite field, $\ell$ a natural number, $\mathcal{M} = F^\ell$, $\mathcal{T} = F$, let the key $(a, b)$ be uniform on $F \times F$ and let the tag be $x_1 a + \cdots + x_\ell a^\ell + b$. Then every forging strategy succeeds with probability at most $\ell/|F|$.
3. (Lower bound) Whatever the distribution of $K$ and the functions $h_k$, some forging strategy succeeds with probability at least $1/|\mathcal{T}|$ without looking at the tag, that is, with $m'_t$, $t'_t$ not depending on $t$.
4. (A fresh summand for each message) Let $\mathcal{T}$ be an abelian group and $(h_s)_{s \in \mathcal{S}}$ a $\delta$-difference universal hash family from $\mathcal{M}$ to $\mathcal{T}$. Let $q$ be a natural number, $S$ uniform on $\mathcal{S}$ and $U_1, \dots, U_q$ uniform on $\mathcal{T}$, all mutually independent, and let the tag of the $i$th message $m_i$ be $t_i = h_S(m_i) + U_i$. If the attacker chooses $m_1$, chooses $m_i$ for $1 < i \le q$ as a function of $t_1, \dots, t_{i-1}$, and then chooses $i \in \{1, \dots, q\}$, $m' \ne m_i$ and $t' \in \mathcal{T}$ as functions of $t_1, \dots, t_q$, then $P(h_S(m') + U_i = t') \le \delta$.
5. (Using a key twice) Let $F$ be a finite field and $\mathcal{M} = \mathcal{T} = F$. If $x \ne x'$, $t = ax + b$ and $t' = ax' + b$, then $a = (t - t')(x - x')^{-1}$ and $b = t - ax$. That is, if the tags $ax + b$ are attached to two messages with the same key, the two tags determine the key.
:::

## 직관

은행에 "$100$만 원을 보내라"는 쪽지가 왔습니다. 내용을 감출 필요는 없지만, 중간에 누가 고치지 않았는지는 알아야 합니다. 두 사람만 아는 직선 $y = ax + b$가 있다고 합시다. 보내는 사람은 금액 $x$ 옆에 높이 $ax + b$를 적습니다. 받는 사람은 자기 직선으로 높이를 확인합니다.

중간의 공격자는 직선 위의 점 하나를 봅니다. 한 점을 지나는 직선은 기울기마다 하나씩 있고, 공격자에게는 모두 똑같이 그럴듯합니다. 다른 $x'$에서의 높이는 그 직선들에서 모두 다르므로, 무엇을 써 내든 맞을 확률이 높이의 수의 역수입니다. 계산을 아무리 많이 해도 나아지지 않습니다. 점을 둘 보면 직선이 정해져 버립니다. (5)가 그 말입니다.

(4)는 글마다 새 직선을 준비하지 않아도 되는 방법입니다. 기울기 쪽의 비밀 $S$는 그대로 두고, 높이를 가리는 $U_i$만 글마다 새로 씁니다. $U_i$가 [[one-time-pad|일회용 암호표]]처럼 해시의 값을 완전히 가리므로 꼬리표를 몇 개 보아도 $S$에 관해 아무것도 새지 않습니다. 비밀 난수는 글의 길이가 아니라 꼬리표의 길이만큼만 새로 듭니다.

## 증명

:::idea
본 꼬리표 $t$마다 나누어 확률을 더한다. $t$를 정하면 공격자가 내놓을 글과 꼬리표도 정해지므로, 두 글의 꼬리표가 정해진 두 값일 확률만 알면 된다.
:::

:::hint
(4)에서는 씨앗 $S$와 본 꼬리표 전체가 독립임을 먼저 보여라.
:::

:::proof
**(1)** $m'_t \ne m$이므로 강한 보편성에 의해
$$
\begin{aligned}
&P(\text{성공}) \\
&= \sum_{t \in \mathcal{T}} P\bigl(h_K(m) = t,\ h_K(m'_t) = t'_t\bigr) \\
&= |\mathcal{T}| \cdot \frac{1}{|\mathcal{T}|^2} = \frac{1}{|\mathcal{T}|}
\end{aligned}
$$
이다.

**(2)** 보편 해시족의 (4)에 의해 위의 합의 각 항은 $\ell/|F|^2$ 이하이고 항은 $|F|$개이다.

**(3)** 서로 다른 글 $m$, $m'$을 정한다. $\sum_{t'} P(h_K(m') = t') = 1$이므로 $P(h_K(m') = t') \ge 1/|\mathcal{T}|$인 $t'$이 있다. 모든 $t$에서 $m'_t = m'$, $t'_t = t'$으로 둔다.

**(4)** 본 꼬리표의 열을 $T = (t_1, \dots, t_q)$라 하자. $s \in \mathcal{S}$와 $\tau = (\tau_1, \dots, \tau_q) \in \mathcal{T}^q$를 정하면 $T = \tau$일 때 공격자가 고르는 글 $m_1, \dots, m_q$는 $\tau$로 정해진다. 그 글을 $\mu_1, \dots, \mu_q$라 하자. $S = s$일 때 $T = \tau$인 것은 정확히 모든 $i$에서 $U_i = \tau_i - h_s(\mu_i)$일 때이다. 한쪽은 분명하고, 다른 쪽은 $i$가 작은 것부터 차례로 $m_i = \mu_i$, $t_i = \tau_i$가 되기 때문이다. $S$와 $U_i$들이 서로 독립이므로
$$
P(S = s,\ T = \tau) = \frac{1}{|\mathcal{S}|} \cdot \frac{1}{|\mathcal{T}|^q}
$$
이다. 따라서 $S$와 $T$는 독립이고 $S$는 균등하다.

$T = \tau$이면 공격자가 마지막에 고르는 $i$, $m'$, $t'$도 $\tau$로 정해지고 $U_i = \tau_i - h_S(\mu_i)$이다. 그러므로 $h_S(m') + U_i = t'$인 것은 $h_S(m') - h_S(\mu_i) = t' - \tau_i$라는 것과 같다. $m' \ne \mu_i$이므로 $\delta$-차이 보편성에 의해, 정해진 $\tau$에서 이 식이 성립할 확률은 $\delta$ 이하이다. $S$와 $T$가 독립이므로 [[symmetric-encryption-scheme|대칭 암호 체계]]의 (1)의 (i)에 의해 성공 확률은 이 확률들을 $P(T = \tau)$로 평균한 것이고 $\delta$ 이하이다.

**(5)** 두 식을 빼면 $t - t' = a(x - x')$이고 $x - x' \ne 0$이다. $b$는 첫 식에서 나온다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_7$의 직선으로 하는 인증]
열쇠가 $(a, b) = ([3], [2])$이면 글 $[4]$의 꼬리표는 $[12] + [2] = [0]$입니다. 공격자가 본 것은 글 $[4]$와 꼬리표 $[0]$입니다. $[4]a + b = [0]$인 열쇠는 $a$마다 하나씩 일곱 개이고, 글 $[5]$의 꼬리표는 $[5]a + b = a$이므로 일곱 열쇠에서 모두 다릅니다. 어느 것을 써 내도 맞을 확률은 $\tfrac{1}{7}$입니다.
:::

:::example[열쇠가 글보다 짧은 인증]
(2)에서 $|F| = 2^{128}$, $\ell = 2^{20}$이면 글은 $2^{27}$비트이고 열쇠는 $256$비트입니다. 위조의 성공 확률은 $2^{-108}$ 이하입니다. 감추는 일에는 글만큼 긴 열쇠가 필요했지만, 한 번 인증하는 일에는 그렇지 않습니다.
:::

:::counterexample[더하는 값을 되풀이해 쓰기]
(4)에서 $U_1 = U_2$로 두면 안 됩니다. $F = \mathbb{Z}_7$, $h_a(x) = ax$이고 두 글 $[1]$, $[2]$에 같은 $u$를 더해 꼬리표가 $[5]$, $[1]$이 되었다면 $a = [1] - [5] = [3]$이고 $u = [5] - [3] = [2]$입니다. 공격자는 이제 $u$를 다시 쓰는 모든 글의 꼬리표를 만들 수 있고, $a$를 알므로 새 $U_i$를 쓰는 글의 꼬리표도 고칠 수 있습니다. 본 꼬리표 $t_i$에 $a(m' - m_i)$를 더하면 됩니다.
:::

:::counterexample[감추는 열쇠로 인증이 되지는 않는다]
[[one-time-pad|일회용 암호표]]의 암호문 $c = m \oplus k$를 받는 사람이 복호해 읽는 것만으로는 고쳐진 것을 알 수 없습니다. 공격자가 $c$ 대신 $c \oplus d$를 보내면 원문은 $m \oplus d$로 읽힙니다. 공격자는 $m$을 몰라도 원하는 자리의 글자를 뒤집을 수 있습니다.
:::

## 확인 질문

:::check[(1)에서 공격자가 동전을 던져 전략을 고르면 성공 확률을 높일 수 있나요?]
높일 수 없습니다. 동전이 열쇠와 독립이면, 동전의 결과를 고정할 때마다 하나의 위조 전략이고 성공 확률이 $1/|\mathcal{T}|$입니다. 평균도 $1/|\mathcal{T}|$입니다.
:::

:::check[(2)에서 $b$를 빼고 꼬리표를 $x_1 a + \cdots + x_\ell a^\ell$로 정하면 어떻게 되나요?]
글 $0$의 꼬리표가 언제나 $0$이므로 확률 $1$로 위조됩니다. 또 $\ell = 1$이면 글 $x \ne 0$과 꼬리표 $xa$를 본 공격자가 $a$를 바로 구합니다.
:::

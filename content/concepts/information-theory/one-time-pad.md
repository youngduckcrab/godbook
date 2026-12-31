---
title: 일회용 암호표
title_en: One-Time Pad
aliases: [버넘 암호, 일회용 패드, 원타임 패드, 열쇠를 두 번 쓰기, one-time pad, Vernam cipher, key reuse]
kind: theorem
field: information-theory
msc: ["94A60"]
level: undergrad
summary: 유한군에서 고르게 뽑은 열쇠를 원문에 곱하면 암호문은 원문에 관계없이 고르게 퍼지고 체계는 완전 비밀이 된다. 0 과 1 의 단어에서는 열쇠와 글자마다 더하는 것이다. 같은 열쇠를 두 번 쓰거나 열쇠가 고르지 않으면 완전 비밀이 아니라는 것도 증명한다.
requires: [symmetric-encryption-scheme, perfect-secrecy, group, group-basic-properties, sum-over-a-finite-set, finite-set, integers-modulo-n, uniform-distribution, random-variable-and-its-distribution, independent-random-variables]
proof: full
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "1.3절 Perfect Security and One-Time Pad, p. 5"
    checked: original
    note: "출처는 유한한 글자 집합의 길이가 k 인 단어에 무작위 단어를 글자마다 더하는 암호가 완전 비밀이라고 적고, 한 열쇠를 한 번만 쓸 수 있다고 말한다. 이 항목은 아무 유한군에서 적고, 고른 원소를 곱하는 사실을 (1)로 따로 둔다. (3)은 그 말을 진술로 적은 것이고, (4)는 열쇠의 분포가 균등하지 않은 경우를 따로 다룬 것이다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "Achieving perfect secrecy, lec_01_introduction.md:473–496, #onetimepad; Necessity of long keys, lec_01_introduction.md:528–536"
    checked: original
    note: "출처는 0 과 1 의 단어에서 글자마다의 덧셈으로 증명한다. (2)의 증명은 같은 길이다. 열쇠를 되풀이해 쓴 일에 관한 이야기도 출처에 있다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
[[symmetric-encryption-scheme|대칭 암호 체계]], 무작위 원소, "균등하다"는 그 항목의 것이고, 완전 비밀은 [[perfect-secrecy|완전 비밀성]]의 것이다. $\Gamma$는 유한 [[group|군]]이고 곱셈으로 쓴다.

**단어의 덧셈.** $n$이 $0$ 이상인 정수일 때 $\{0, 1\}$의 원소의 길이 $n$인 열을 길이 $n$인 단어라 하고, 그 전체의 집합을 $\{0, 1\}^n$으로 쓴다. $x, y \in \{0, 1\}^n$에 대하여 $i$번째 글자가 $x$와 $y$의 $i$번째 글자가 다르면 $1$, 같으면 $0$인 단어를 $x \oplus y$로 쓴다. $\{0, 1\}^n$은 $\oplus$에 대하여 원소가 $2^n$개인 아벨군이고, 항등원은 글자가 모두 $0$인 단어이며, 모든 $x$에서 $x \oplus x$는 항등원이다.

**일회용 암호표.** $\mathcal{M} = \mathcal{K} = \mathcal{C} = \Gamma$이고 열쇠 $K$가 $\Gamma$에서 균등하며
$$
\begin{aligned}
\operatorname{Enc}(k, m) &= km, \\
\operatorname{Dec}(k, c) &= k^{-1}c
\end{aligned}
$$
인 결정적인 체계를 $\Gamma$ 위의 **일회용 암호표**(one-time pad)라 한다. $\Gamma = \{0, 1\}^n$이면 암호문은 $k \oplus m$이고 복호는 $k \oplus c$이다.

다음이 성립한다.

1. (고른 원소를 곱하기) $U$가 $\Gamma$에서 균등하고 $Z$가 $U$와 독립인 $\Gamma$의 무작위 원소이면, $UZ$와 $ZU$는 각각 $\Gamma$에서 균등하고 $Z$와 독립이다. 특히 $g \in \Gamma$이면 $Ug$, $gU$, $U^{-1}$은 $\Gamma$에서 균등하다.
2. (완전 비밀성) $\Gamma$ 위의 일회용 암호표는 대칭 암호 체계이고 완전 비밀이며, 모든 $m \in \Gamma$에서 $\operatorname{Enc}(K, m)$은 $\Gamma$에서 균등하다.
3. (열쇠를 두 번 쓰기) $c = km$, $c' = km'$이면 $c^{-1}c' = m^{-1}m'$이다. 원문의 집합이 $\Gamma \times \Gamma$, 열쇠의 집합이 $\Gamma$이고 $\operatorname{Enc}(k, (m, m')) = (km, km')$인 결정적인 체계는, $|\Gamma| \ge 2$이면 열쇠의 분포가 무엇이든 완전 비밀이 아니다.
4. (고르지 않은 열쇠) $\operatorname{Enc}(k, m) = km$, $\operatorname{Dec}(k, c) = k^{-1}c$이고 열쇠의 분포가 $\kappa$인 $\Gamma$ 위의 체계가 완전 비밀인 것은 정확히 $\kappa$가 $\Gamma$ 위의 균등 분포일 때이다.
:::

:::english
Let $\Gamma$ be a finite group, written multiplicatively.

**Addition of words.** For an integer $n \ge 0$, sequences of length $n$ with terms in $\{0, 1\}$ are called words of length $n$, and the set of all of them is written $\{0, 1\}^n$. For $x, y \in \{0, 1\}^n$ let $x \oplus y$ be the word whose $i$th letter is $1$ if the $i$th letters of $x$ and $y$ differ and $0$ if they agree. Under $\oplus$ the set $\{0, 1\}^n$ is an abelian group with $2^n$ elements; its identity is the word all of whose letters are $0$, and $x \oplus x$ is the identity for every $x$.

**One-time pad.** The deterministic scheme with $\mathcal{M} = \mathcal{K} = \mathcal{C} = \Gamma$, key $K$ uniform on $\Gamma$, $\operatorname{Enc}(k, m) = km$ and $\operatorname{Dec}(k, c) = k^{-1}c$ is called the **one-time pad** over $\Gamma$. For $\Gamma = \{0, 1\}^n$ the ciphertext is $k \oplus m$ and decryption gives $k \oplus c$.

The following hold.

1. (Multiplying by a uniform element) If $U$ is uniform on $\Gamma$ and $Z$ is a random element of $\Gamma$ independent of $U$, then each of $UZ$ and $ZU$ is uniform on $\Gamma$ and independent of $Z$. In particular $Ug$, $gU$ and $U^{-1}$ are uniform on $\Gamma$ for $g \in \Gamma$.
2. (Perfect secrecy) The one-time pad over $\Gamma$ is a symmetric encryption scheme and is perfectly secret, and $\operatorname{Enc}(K, m)$ is uniform on $\Gamma$ for every $m \in \Gamma$.
3. (Using a key twice) If $c = km$ and $c' = km'$, then $c^{-1}c' = m^{-1}m'$. The deterministic scheme with plaintexts $\Gamma \times \Gamma$, keys $\Gamma$ and $\operatorname{Enc}(k, (m, m')) = (km, km')$ is not perfectly secret if $|\Gamma| \ge 2$, whatever the distribution of the key.
4. (Nonuniform keys) The scheme over $\Gamma$ with $\operatorname{Enc}(k, m) = km$, $\operatorname{Dec}(k, c) = k^{-1}c$ and key distribution $\kappa$ is perfectly secret if and only if $\kappa$ is the uniform distribution on $\Gamma$.
:::

## 직관

시계의 바늘이 어디를 가리키든, 바늘을 $0$칸부터 $11$칸까지 고르게 뽑은 만큼 돌리면 바늘은 열두 자리에 고르게 놓입니다. 돌린 뒤의 자리만 보아서는 처음 자리를 알 수 없습니다. 처음 자리가 원문, 돌린 칸 수가 열쇠, 돌린 뒤의 자리가 암호문입니다. (1)은 이 이야기를 모든 유한군에서 말한 것입니다. 군의 원소를 곱하는 일은 집합을 한 번 섞는 전단사이고, 고른 분포는 전단사로 옮겨도 고릅니다.

그런데 바늘이 둘 있고 둘을 같은 칸만큼 돌린다면, 돌린 뒤에도 두 바늘 사이의 간격은 그대로입니다. (3)이 그 말입니다. 열쇠 $k$는 $c^{-1}c'$에서 사라지고 두 원문의 관계 $m^{-1}m'$이 드러납니다. 이름에 "일회용"이 붙은 까닭이 여기에 있습니다.

(4)는 열쇠가 고르다는 조건이 빠질 수 없음을 말합니다. 이 체계에서는 열쇠의 분포가 조금만 기울어도 암호문의 분포가 원문에 따라 달라집니다.

## 증명

:::idea
원문 $m$과 암호문 $c$를 정하면 $km = c$인 열쇠는 $cm^{-1}$ 하나뿐이다. 그래서 암호문 $c$가 나올 확률은 열쇠 $cm^{-1}$의 확률이다.
:::

:::hint
(4)에서는 $c = m$일 때와 다른 $m$일 때 $P(Km = c)$를 열쇠의 분포로 적어 보라.
:::

:::proof
"고정하기"는 [[symmetric-encryption-scheme|대칭 암호 체계]]의 (1)이다. 먼저 $\{0, 1\}$을 $\mathbb{Z}_2$([[integers-modulo-n|법 n의 정수]])와 $0$을 $[0]$, $1$을 $[1]$로 짝지으면 두 글자가 다를 때 $1$, 같을 때 $0$인 연산은 $\mathbb{Z}_2$의 덧셈이다. 따라서 $\oplus$는 글자마다의 $\mathbb{Z}_2$의 덧셈이고, 결합법칙과 교환법칙과 항등원과 역원은 글자마다 확인된다. $[1] + [1] = [0]$이므로 $x \oplus x$는 항등원이다.

**(1)** $z \in \Gamma$를 정하면 $g$를 $gz$로 보내는 함수와 $zg$로 보내는 함수는 $\Gamma$에서 $\Gamma$로의 전단사이다([[group-basic-properties|군의 기본 성질]]의 (10)). 따라서 $c \in \Gamma$에서 $P(Uz = c) = P(U = cz^{-1}) = 1/|\Gamma|$, $P(zU = c) = P(U = z^{-1}c) = 1/|\Gamma|$이다. 곧 $Uz$와 $zU$는 $z$에 관계없이 균등하다. 고정하기의 (ii)를 $Z$를 고정해 쓰면 $UZ$와 $ZU$는 균등하고 각각 $Z$와 독립이다. $P(U^{-1} = c) = P(U = c^{-1}) = 1/|\Gamma|$이다.

**(2)** $k^{-1}(km) = m$이므로 복호의 정확성이 성립한다. (1)에 의해 $Km$은 모든 $m$에서 균등하므로 분포가 $m$에 관계없다.

**(3)** $c^{-1}c' = m^{-1}k^{-1}km' = m^{-1}m'$이다. $|\Gamma| \ge 2$이면 항등원 $e$와 다른 $g \in \Gamma$가 있다. 원문 $(e, e)$의 암호문은 언제나 두 성분이 같고, 원문 $(e, g)$의 암호문 $(k, kg)$는 언제나 두 성분이 다르다. 두 성분이 같은 암호문이 나올 확률이 $1$과 $0$이므로 두 분포는 다르다.

**(4)** $P(Km = c) = \kappa(cm^{-1})$이다. $\kappa$가 균등 분포이면 (2)이다. 거꾸로 완전 비밀이면 모든 $m \in \Gamma$에서 $\kappa(em^{-1}) = P(Km = e) = P(Ke = e) = \kappa(e)$이다. $m^{-1}$은 $\Gamma$의 모든 원소가 되므로 $\kappa$는 상수이고, 합이 $1$이므로 균등 분포이다.
:::

## 예시와 반례

:::example[길이가 다섯인 단어]
$n = 5$, $m = 01101$, $k = 11010$이면 $c = k \oplus m = 10111$입니다. 되돌리면 $k \oplus c = 01101 = m$입니다. 이 암호문을 본 사람에게 원문은 무엇이든 될 수 있습니다. 이를테면 열쇠가 $10111$이었다면 원문은 $00000$입니다.
:::

:::example[색이 셋인 돌림판]
$\Gamma = \mathbb{Z}_3$을 덧셈으로 쓰고 $U$가 균등하며 $Z$가 확률 $\tfrac{1}{2}$로 $[0]$, 확률 $\tfrac{1}{2}$로 $[1]$이라 합시다. $U + Z = [0]$일 확률은 $\tfrac{1}{2}P(U = [0]) + \tfrac{1}{2}P(U = [2]) = \tfrac{1}{3}$입니다. $Z$가 고르지 않아도 합은 고릅니다.
:::

:::counterexample[열쇠에서 한 단어를 빼는 일]
$\Gamma = \{0, 1\}^2$에서 원문이 그대로 나가는 것을 막으려고 열쇠 $00$을 빼고 나머지 셋을 확률 $\tfrac{1}{3}$씩 쓴다고 합시다. 그러면 암호문은 결코 원문과 같지 않습니다. 암호문 $11$을 본 사람은 원문이 $11$이 아니라는 것을 압니다. (4)에 의해 완전 비밀이 아닙니다.
:::

## 확인 질문

:::check[한 열쇠로 $m = 0110$과 $m'$을 암호화해 $c = 1010$, $c' = 0011$을 얻었습니다. $m$을 아는 사람은 $m'$을 구할 수 있나요?]
구할 수 있습니다. (3)에 의해 $m \oplus m' = c \oplus c' = 1001$이므로 $m' = 0110 \oplus 1001 = 1111$입니다. 열쇠 $k = m \oplus c = 1100$도 드러납니다.
:::

:::check[열쇠 $k$와 원문 $m$이 독립이 아니어도 (1)의 결론이 성립하나요?]
성립하지 않을 수 있습니다. $\{0, 1\}^n$($n \ge 1$)에서 원문이 열쇠 자신이면 암호문은 $k \oplus k$로 언제나 항등원이고 균등하지 않습니다.
:::

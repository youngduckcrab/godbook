---
title: 엘가말 암호의 안전성
title_en: Chosen-Plaintext Security of ElGamal Encryption
aliases: [엘가말 암호의 고른 원문 안전성, DDH 가정과 엘가말 암호, security of ElGamal encryption, ElGamal CPA security]
kind: theorem
field: information-theory
msc: ["94A60", "68Q17"]
level: undergrad
summary: 결정 디피–헬먼 문제가 어려운 순환군에서 엘가말 암호는 고른 원문 공격에 안전하다. 한 번 물을 때와 여러 번 물을 때의 이점을 정확한 크기와 함께 어림하고, 암호문을 고쳐 원문을 고칠 수 있다는 것과, 군의 원소의 개수가 짝수이면 질문 한 번으로 두 원문을 언제나 가려낼 수 있다는 것을 증명한다.
requires: [group, power-in-a-group, laws-of-exponents, order-of-an-element, cyclic-subgroup, double-and-add, group-of-units-modulo-n, uniform-distribution, independent-random-variables, random-variable-and-its-distribution, properties-of-probability, law-of-total-probability, triangle-inequality, boolean-circuit, adversary-with-queries, computational-indistinguishability, public-key-encryption, diffie-hellman-problems]
proof: full
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "13.6절 El Gamal Encryption, pp. 91–92, Theorem 59; 13.5절 Decision Diffie Hellman and Quadratic Residues, pp. 89–91"
    checked: original
    note: "출처의 Theorem 59 는 미리 정한 두 원문에 대해 2ε 을 얻는다. 이 항목은 원문을 공개 열쇠를 본 다음에 고르는 공격자를 다루고, 여러 번 묻는 경우 (2)를 더한다. 크기의 손실은 출처에서 원문을 곱하는 시간 하나이고 이 항목도 곱셈 회로 하나이다. (4)는 13.5절의 이차잉여를 쓰는 생각을 암호문에 적용한 것이다. '$11$을 법으로 하는 곱셈군 전체'의 군은 p. 90 의 예와 같고, '$23$을 법으로 하는 부분군에서 암호문 고치기'의 군은 p. 91 이 권하는, p = 2q + 1 일 때의 이차잉여의 군이다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "Diffie-Hellman Encryption (aka El-Gamal), lec_10_public_key_intro.md:241–247, 320–322, #ddhrem, 328–334, #DHKErem"
    checked: original
    note: "결정 디피–헬먼 가정을 쓰면 무작위 함수를 가정하지 않고도 안전성을 얻을 수 있다고 적는다. (1)이 그런 결과이다. 원소가 짝수 개인 군에서는 이 가정이 성립하지 않으므로 p = 2q + 1 일 때 이차잉여의 부분군을 쓰라는 말이 있고, (4)와 이어진다. 출처가 엘가말이라 부르는 암호는 공통값을 해시한 것을 가리개로 쓴다(241–247줄)."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$G$, $g$, $N = |G| \ge 2$, $n$, $L$, $r_G$는 [[diffie-hellman-problems|이산로그와 디피–헬먼 문제의 난이도]]의 것이다. $G$의 원소를 $\{0, 1\}^n$의 단어로 나타낸다. **$G$ 위의 엘가말 암호**는 다음 [[public-key-encryption|공개 열쇠 암호 체계]]이다. 비밀 열쇠 $X$는 $\{0, \dots, N - 1\}$에서 고르게 고르고, 공개 열쇠는 $h = g^X$이며, 원문의 집합은 $G$이다. 난수 $y$는 $\{0, \dots, N - 1\}$에서 고르게 고르고
$$
\begin{aligned}
\operatorname{Enc}(h, y, m) &= (g^y,\ m h^y), \\
\operatorname{Dec}(X, (a, c)) &= c\, a^{-X}
\end{aligned}
$$
이다. 순서쌍은 두 단어를 이은 단어로 나타낸다. $s \ge 0$, $q \ge 1$은 정수, $\varepsilon \ge 0$은 실수이다.

1. (한 번의 질문) 결정 디피–헬먼 문제가 $(s + r_G, \varepsilon)$-어려우면 $G$ 위의 엘가말 암호는 $(s, 1, 2\varepsilon)$-안전하다.
2. (여러 번의 질문) 암호화의 크기는 $r = (2L - 1)r_G + 2$ 이하이다. 결정 디피–헬먼 문제가 $(s + r_G + (q - 1)r, \varepsilon)$-어려우면 $G$ 위의 엘가말 암호는 $(s, q, 2q\varepsilon)$-안전하다.
3. (암호문 고치기) 모든 $a, c, v \in G$에서 $\operatorname{Dec}(X, (a, cv)) = \operatorname{Dec}(X, (a, c)) \cdot v$이다. 특히 $(a, c)$가 원문 $m$의 암호문이면 $(a, cv)$는 원문 $mv$의 암호문이다.
4. (원소가 짝수 개인 군) $N$이 짝수이면, 원문만 묻고 크기가 $6(L - 1)r_G + 6n + 5$ 이하이며 질문을 한 번 하는 공격자로서 이점이 $1$인 것이 있다.
:::

:::english
$G$, $g$, $N = |G| \ge 2$, $n$, $L$ and $r_G$ are those of the hardness of the discrete logarithm and Diffie–Hellman problems. Elements of $G$ are represented by words of $\{0, 1\}^n$. **ElGamal encryption over $G$** is the following public-key encryption scheme. The secret key $X$ is chosen uniformly from $\{0, \dots, N - 1\}$, the public key is $h = g^X$, and the set of plaintexts is $G$. The coin $y$ is chosen uniformly from $\{0, \dots, N - 1\}$ and
$$
\begin{aligned}
\operatorname{Enc}(h, y, m) &= (g^y,\ m h^y), \\
\operatorname{Dec}(X, (a, c)) &= c\, a^{-X}.
\end{aligned}
$$
A pair is represented by the concatenation of its two words. Let $s \ge 0$ and $q \ge 1$ be integers and $\varepsilon \ge 0$ a real number.

1. (One query) If the decisional Diffie–Hellman problem is $(s + r_G, \varepsilon)$-hard, then ElGamal encryption over $G$ is $(s, 1, 2\varepsilon)$-secure.
2. (Several queries) Encryption has size at most $r = (2L - 1)r_G + 2$. If the decisional Diffie–Hellman problem is $(s + r_G + (q - 1)r, \varepsilon)$-hard, then ElGamal encryption over $G$ is $(s, q, 2q\varepsilon)$-secure.
3. (Modifying a ciphertext) $\operatorname{Dec}(X, (a, cv)) = \operatorname{Dec}(X, (a, c)) \cdot v$ for all $a, c, v \in G$. In particular, if $(a, c)$ is a ciphertext of the plaintext $m$, then $(a, cv)$ is a ciphertext of the plaintext $mv$.
4. (Groups with an even number of elements) If $N$ is even, there is an adversary asking only plaintexts, of size at most $6(L - 1)r_G + 6n + 5$ and making one query, whose advantage is $1$.
:::

## 직관

엘가말 암호의 둘째 성분 $m h^y$은 원문에 가리개 $h^y = g^{Xy}$을 곱한 것입니다. 가리개가 군에서 고르게 고른 새 원소라면 둘째 성분도 고른 원소가 되어 원문을 전혀 알려 주지 않습니다. 실제 가리개는 고른 원소가 아니라 $g^X$과 $g^y$에서 정해지는 공통값입니다. 그런데 공통값과 고른 원소를 가려내지 못한다는 것이 바로 결정 디피–헬먼 문제가 어렵다는 말입니다. 가리개를 고른 원소로 바꾸어도 공격자는 $\varepsilon$만큼밖에 알아채지 못합니다. 두 원문 각각에서 한 번씩 바꾸므로 $2\varepsilon$이 됩니다.

(3)과 (4)는 이 정리가 말하지 않는 것을 보여 줍니다.

- 암호문을 가로챈 사람은 원문을 몰라도 둘째 성분에 $v$를 곱해 원문을 $v$배로 바꿀 수 있습니다. 엘가말 암호는 엿듣기만 하는 공격자에 대해서만 안전하고, 암호문을 바꾸어 보내는 공격자에 대해서는 아닙니다. 나누어 가진 열쇠의 암호에서 이런 공격자를 다루는 정의가 [[chosen-ciphertext-security|고른 암호문 공격에 대한 안전성]]입니다.
- 원소가 짝수 개인 군에서는 공통값의 지수가 짝수인지 홀수인지를 공개된 두 원소에서 압니다. 그러면 둘째 성분에서 원문의 짝홀이 드러납니다. 소수 $p$를 법으로 하는 곱셈군 전체를 원문의 집합으로 쓰면 안 되는 까닭입니다.

군을 덧셈으로 쓴 같은 절차와 그 복호는 [[elgamal-encryption|엘가말 암호]]에 있습니다. 원문이 군의 원소라는 것도 눈여겨보아야 합니다. 보낼 글자를 군의 원소로 나타내는 방법은 따로 정해야 합니다. $G$를 [[group-law-on-elliptic-curve|타원곡선의 점의 군]]의 순환 부분군으로 잡을 때도 이 정리는 그대로 쓸 수 있습니다.

## 증명

:::idea
공격자를 돌릴 때 가리개 자리에 결정 디피–헬먼 문제의 셋째 원소를 넣는다. 그것이 공통값이면 진짜 암호문이고, 고른 원소이면 원문과 상관없는 암호문이다.
:::

:::hint
$(a, b, c)$를 받았을 때 $a$를 공개 열쇠로, $(b, m_0 c)$를 암호문으로 주면 공격자는 무엇을 보는가?
:::

:::hint
$c$가 $a$, $b$와 독립이고 $G$에서 고르면, $m_0 c$와 $m_1 c$의 분포는 어떤가?
:::

:::proof
$m h^y (g^y)^{-X} = m g^{Xy} g^{-Xy} = m$이므로 복호 조건을 만족한다.

**(1)** $\mathcal{A}$가 원문만 묻고 크기가 $s$ 이하이며 질문을 한 번 하는 공격자라 하고 $b \in \{0, 1\}$을 정한다. 판별자 $D_b(a, a', c)$를 다음과 같이 정한다. $\mathcal{A}$에게 여는 단어 $a$를 주어 질문 $m_0 m_1$을 얻고, 답으로 $(a', m_b c)$를 주어 얻은 출력을 낸다. 곱셈 하나가 더 들 뿐이므로 [[adversary-with-queries|공격자와 응답자]]의 (2)에 의해 크기는 $s + r_G$ 이하이다.

$(a, a', c) = (g^X, g^Y, g^{XY})$이면 답은 $(g^Y, m_b (g^X)^Y)$이고 이것은 난수가 $Y$인 암호문이다. 따라서 $D_b$의 출력은 $\mathcal{L}_b$에서 $\mathcal{A}$의 출력과 같은 분포를 갖는다. $(a, a', c) = (g^X, g^Y, g^Z)$라 하자. $X$, $Y$의 값을 고정하면 $m_0$, $m_1$도 정해지고, $Z$는 이것들과 독립이며 $g^Z$은 $G$에서 고르다. $G$의 원소에 $m_b$를 곱하는 것은 $G$의 전단사이므로 $m_b g^Z$도 $G$에서 고르다. 곧 답의 분포가 $b$에 상관없고, $D_0$과 $D_1$이 $1$을 낼 확률이 같다. 그 값을 $\pi$라 하면 가정에 의해 $b = 0, 1$에서
$$
|P(\mathcal{A}^{\mathcal{L}_b} = 1) - \pi| \le \varepsilon
$$
이고, 삼각부등식에 의해 $\mathcal{A}$의 이점은 $2\varepsilon$ 이하이다.

**(2)** 난수 $y$를 고정하자. $g^y$은 정해진 단어이므로 게이트 $2$개로 낸다. $y = 0$이면 $m h^y = m$이므로 게이트가 더 들지 않는다. $1 \le y \le N - 1 < 2^L$이면 [[double-and-add|두 배와 더하기]]의 (다), (마)에 의해 $h^y$은 곱셈 $2(L - 1)$번 이하로 구하고, $m$을 곱하는 데 한 번이 더 든다. 따라서 암호화의 크기는 $(2L - 1)r_G + 2$ 이하이다. (1)을 $s$ 대신 $s + (q - 1)r$에 쓰면 체계는 $(s + (q - 1)r, 1, 2\varepsilon)$-안전하고, 공개 열쇠 암호 체계의 (1)에 의해 $(s, q, 2q\varepsilon)$-안전하다.

**(3)** $G$는 아벨군이므로 $(cv) a^{-X} = (c\, a^{-X}) v$이다. $(a, c) = (g^y, m h^y)$이면 $(a, cv) = (g^y, (mv) h^y)$이다.

**(4)** $N = 2M$이고 $u \in G$에 대하여 $\chi(u)$를 $u^M = e_G$이면 $1$, 아니면 $0$이라 하자. 원소의 위수의 (2)에 의해 $\chi(g^x) = 1$인 것은 정확히 $x$가 짝수일 때이다. 공격자는 $m_0 = e_G$, $m_1 = g$를 묻는다. 이 질문은 조언에 적어 두므로 게이트가 들지 않는다. 공개 열쇠 $h = g^X$과 답 $(a, c) = (g^y, m_b g^{Xy})$에서, $\chi(h)$와 $\chi(a)$의 논리합이 $\chi(c)$와 다르면 $1$, 같으면 $0$을 낸다. 논리합이 $1$인 것은 정확히 $Xy$가 짝수일 때이다. $c$의 지수는 $b = 0$이면 $Xy$, $b = 1$이면 $Xy + 1$이다. 그러므로 $\mathcal{L}_0$에서는 언제나 $0$을, $\mathcal{L}_1$에서는 언제나 $1$을 낸다. 크기는 $M$제곱 셋에 $3 \cdot 2(L - 1)r_G$, 세 번의 $e_G$와의 비교에 $6n$, 논리합에 $1$, 두 글자가 다른지 보는 데 $4$ 이하이다. $M \le 2^{L-1}$이므로 $M$제곱 하나에 곱셈이 많아야 $2(L - 1)$번 든다는 것을 썼다.
:::

## 예시와 반례

:::example[$23$을 법으로 하는 부분군에서 암호문 고치기]
$G = \langle 2 \rangle$을 $23$을 법으로 하는 곱셈의 군이라 하면 $2^{11} = 2048 = 89 \cdot 23 + 1$이고 $11$은 소수이므로 $N = 11$입니다. 비밀 열쇠 $X = 7$의 공개 열쇠는 $2^7 = 128 \equiv 13$입니다. 원문 $m = 9$를 난수 $y = 4$로 암호화하면 $g^y = 16$, $h^y = 13^4 \equiv 18$이고 $9 \cdot 18 = 162 \equiv 1$이므로 암호문은 $(16, 1)$입니다.

둘째 성분에 $v = 3$을 곱한 $(16, 3)$을 복호하면 $3 \cdot 18^{-1} \equiv 3 \cdot 9 = 27 \equiv 4$이고, 이것은 $9 \cdot 3 = 27 \equiv 4$입니다. $v$를 곱한 사람은 $9$도 $4$도 모릅니다.
:::

:::counterexample[$11$을 법으로 하는 곱셈군 전체]
$G = U(11)$([[group-of-units-modulo-n|법 n의 단원군]]), $g = 2$, $N = 10$이면 (4)를 쓸 수 있습니다. 공개 열쇠가 $2^3 = 8$이고 암호문이 $(2^6, m \cdot 8^6) = (9, 3m)$이라 합시다. $9 = 2^6$은 지수가 짝수이므로 가리개의 지수도 짝수입니다. $m = 1$이면 둘째 성분은 $3$이고 $3^5 \equiv 1$, $m = 2$이면 둘째 성분은 $6$이고 $6^5 \equiv 10$입니다. 다섯제곱 하나로 두 원문이 갈립니다.
:::

:::counterexample[같은 난수를 두 번 쓰기]
정의에서 난수는 암호화할 때마다 새로 고릅니다. 같은 $y$로 $m$, $m'$을 암호화하면 둘째 성분의 비가 $m m'^{-1}$이므로 두 원문의 비가 그대로 드러납니다. (2)는 난수가 서로 독립이라는 것을 쓰므로 이런 사용에는 아무 말도 하지 않습니다.
:::

## 확인 질문

:::check[(1)의 증명에서 원문이 군 $G$의 원소라는 것은 어디에 쓰입니까?]
$m_b g^Z$이 $G$에서 고르다는 곳입니다. $m_0$이 더 큰 군에 있고 $G$에 있지 않으면 $m_0 g^Z$은 $G$가 아닌 다른 잉여류를 지나므로, 어느 잉여류에 있는지만 보아도 원문에 대한 정보가 새어 나갈 수 있습니다.
:::

:::check[$N$이 짝수일 때 (1)과 (4)는 서로 어긋납니까?]
아닙니다. (4)와 (1)을 함께 쓰면, $s \ge 6(L - 1)r_G + 6n + 5$에서 결정 디피–헬먼 문제가 $(s + r_G, \varepsilon)$-어려우려면 $2\varepsilon \ge 1$이어야 합니다. 곧 그런 군에서는 (1)의 가정이 $\varepsilon < 1/2$로 성립하지 않습니다.
:::

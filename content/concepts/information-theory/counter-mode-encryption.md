---
title: 번호를 하나씩 늘리는 암호
title_en: Counter-Mode Encryption
aliases: [카운터 모드, 카운터 운용 방식, CTR 모드, CTR mode, counter mode, randomized counter mode]
kind: theorem
field: information-theory
msc: ["94A60", "68Q17"]
level: undergrad
summary: 무작위 번호 하나를 고르고 번호를 하나씩 늘려 가며 의사난수 함수의 값을 원문의 조각마다 더하는 암호이다. 덧붙는 길이는 원문의 길이에 상관없이 번호 하나뿐이다. 두 원문에 쓴 번호의 구간이 만날 확률을 정확히 세어 고른 원문 공격에 대한 안전성을 증명한다.
requires: [congruence-modulo-n, residues-modulo-n, symmetric-encryption-scheme, uniform-distribution, independent-random-variables, random-variable-and-its-distribution, properties-of-probability, law-of-total-probability, triangle-inequality, boolean-circuit, adversary-with-queries, computational-indistinguishability, pseudorandom-function, chosen-plaintext-security, encryption-from-a-pseudorandom-function]
proof: full
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "4.3절 The Randomized Counter Mode, pp. 24–26, Theorem 20 (p. 25)"
    checked: original
    note: "출처는 원문의 조각의 길이와 함수의 입력의 길이를 같게 두고, 구별할 두 원문을 미리 정한 정의에서 O(ε + ct/2^m) 의 어림을 얻는다(c 는 조각의 수, t 는 공격자의 복잡도). 증명에서는 2(ε + ct/2^m) 까지 적는다. 이 항목은 두 길이를 따로 두고, 질문마다 두 원문을 받는 정의에서 상수까지 적는다. 번호의 구간 둘이 만날 확률 (2c − 1)/2^m 은 출처의 증명에도 있고(p. 26), (1)은 이것을 2c − 1 이 2^m 보다 큰 경우까지 적은 것이다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "counter (CTR) mode, lec_05_prf-from-prg.md:275–279; lec_06_CCA.md:272"
    checked: original
    note: "의사난수 순열로 같은 방식의 암호를 적고, 조각을 나란히 계산할 수 있다는 장점을 든다. 안전성의 증명은 적지 않는다. 번호는 IV + 1 부터 쓴다. lec_06_CCA.md:272 는 CBC 와 OFB 에서 암호문의 마지막 조각을 떼어 내기 쉽다고 말하며, 마지막 조각을 버리는 확인 질문이 이 암호에서의 같은 이야기이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
$a, b, k, q, \ell \ge 1$과 $s \ge 0$은 정수이고 $\ell \le 2^a$이며, $\varepsilon \ge 0$은 실수이다. $F : \{0, 1\}^k \times \{0, 1\}^a \to \{0, 1\}^b$는 함수이고, $F_K$와 의사난수 함수는 [[pseudorandom-function|의사난수 함수]]의 것이다. 단어 $\omega \in \{0, 1\}^a$를 이진 표기로 보아 $0$ 이상 $2^a - 1$ 이하의 정수로 읽고, 정수 $i$에 대하여 $\omega + i$를 $2^a$으로 나눈 나머지를 나타내는 단어를 $\omega \boxplus i$로 쓴다.

**암호.** 열쇠 $K$를 $\{0, 1\}^k$에서, 난수 $\omega$를 $\{0, 1\}^a$에서 균등하게 고른다. 길이가 $b$인 조각 $\ell$개로 된 원문 $m = m^{(0)} m^{(1)} \cdots m^{(\ell - 1)}$의 암호문은 단어 $\omega$와 다음 단어들을 차례로 이은 것이다.
$$
\begin{aligned}
z^{(i)} &= F_K(\omega \boxplus i) \oplus m^{(i)} \\
&\qquad (0 \le i \le \ell - 1)
\end{aligned}
$$
복호는 $m^{(i)} = F_K(\omega \boxplus i) \oplus z^{(i)}$이다. 이것은 원문의 길이가 $b\ell$이고 암호문의 길이가 $a + b\ell$인 [[symmetric-encryption-scheme|대칭 암호 체계]]이다.

1. (구간이 만날 확률) $\omega$, $\omega'$을 $\{0, 1\}^a$에서 균등하게 서로 독립으로 고르면, $\omega \boxplus i = \omega' \boxplus j$인 $0 \le i, j \le \ell - 1$이 있을 확률은 정확히
   $$
   \frac{\min(2\ell - 1, 2^a)}{2^a}
   $$
   이다.
2. (안전성) $F$가 $(s + 4bq\ell, q\ell, \varepsilon)$-의사난수 함수이면 이 체계는 [[chosen-plaintext-security|고른 원문 공격]]에
   $$
   \Bigl(s,\ q,\ 2\varepsilon + \frac{q(q - 1)(2\ell - 1)}{2^{a+1}}\Bigr)
   $$
   -안전하다.
:::

:::english
Let $a, b, k, q, \ell \ge 1$ and $s \ge 0$ be integers with $\ell \le 2^a$ and let $\varepsilon \ge 0$ be a real number. Let $F : \{0, 1\}^k \times \{0, 1\}^a \to \{0, 1\}^b$ be a function; $F_K$ and pseudorandom functions are those of pseudorandom functions. A word $\omega \in \{0, 1\}^a$ is read as an integer from $0$ to $2^a - 1$ in binary notation, and for an integer $i$ the word representing the remainder of $\omega + i$ on division by $2^a$ is written $\omega \boxplus i$.

**The encryption.** Choose the key $K$ uniformly from $\{0, 1\}^k$ and the coin $\omega$ uniformly from $\{0, 1\}^a$. The ciphertext of a plaintext $m = m^{(0)} m^{(1)} \cdots m^{(\ell - 1)}$ consisting of $\ell$ blocks of length $b$ is the concatenation of $\omega$ and the following words in order.
$$
\begin{aligned}
z^{(i)} &= F_K(\omega \boxplus i) \oplus m^{(i)} \\
&\qquad (0 \le i \le \ell - 1)
\end{aligned}
$$
Decryption is $m^{(i)} = F_K(\omega \boxplus i) \oplus z^{(i)}$. This is a symmetric encryption scheme with plaintexts of length $b\ell$ and ciphertexts of length $a + b\ell$.

1. (Probability that the intervals meet) If $\omega$, $\omega'$ are chosen uniformly and independently from $\{0, 1\}^a$, the probability that there are $0 \le i, j \le \ell - 1$ with $\omega \boxplus i = \omega' \boxplus j$ is exactly
   $$
   \frac{\min(2\ell - 1, 2^a)}{2^a}.
   $$
2. (Security) If $F$ is an $(s + 4bq\ell, q\ell, \varepsilon)$-pseudorandom function, this scheme is
   $$
   \Bigl(s,\ q,\ 2\varepsilon + \frac{q(q - 1)(2\ell - 1)}{2^{a+1}}\Bigr)
   $$
   -secure against chosen-plaintext attack.
:::

## 직관

가리개가 적힌 두꺼운 책에서 쪽 하나를 아무렇게나 펴고, 긴 편지를 쓰는 동안은 책장을 한 장씩 넘기며 다음 쪽의 가리개를 씁니다. 받는 사람에게는 처음 편 쪽 번호만 알려 주면 됩니다. [[encryption-from-a-pseudorandom-function|의사난수 함수로 만든 암호]]를 조각마다 따로 쓰면 조각마다 번호를 하나씩 붙여야 하므로 암호문의 길이가 $\ell(a + b)$인데, 여기서는 $a + b\ell$입니다.

한 편지 안에서는 $\ell \le 2^a$이면 같은 쪽을 두 번 쓰지 않습니다. 위험은 두 편지가 쓴 쪽의 구간이 만나는 것뿐입니다. 길이 $\ell$인 구간 하나를 놓고 다른 구간의 첫 쪽이 어디이면 둘이 만나는지 세어 보면, 앞으로 $\ell - 1$칸부터 뒤로 $\ell - 1$칸까지 $2\ell - 1$자리입니다. (1)이 이 셈이고, 두 편지마다 이 확률을 더한 것이 (2)의 둘째 항입니다.

조각마다 따로 암호화하면 질문이 $q\ell$번인 셈이어서 겹칠 확률의 항이 $q\ell(q\ell - 1)/2^{a+1}$이 됩니다. 번호를 늘리는 쪽은 대략 $2q^2\ell/2^{a+1}$이므로, $\ell$이 클 때 길이뿐 아니라 이 항도 작습니다.

## 증명

:::idea
난수들의 구간이 서로 만나지 않으면 균등한 무작위 함수의 서로 다른 입력만 쓰이므로 모든 가리개가 독립이고 균등하다. 나머지는 구간이 만날 확률을 세는 일이다.
:::

:::hint
$\omega$를 고정할 때 $\omega \boxplus i = \omega' \boxplus j$인 $i$, $j$가 있는 $\omega'$은 몇 개인가?
:::

:::hint
$2\ell - 1 > 2^a$이면 $-(\ell - 1)$부터 $\ell - 1$까지의 정수는 법 $2^a$에서 어떤 값들을 지나는가?
:::

:::proof
$0 \le i \le \ell - 1$이면 $F_K(\omega \boxplus i)$를 두 번 더한 것은 $0^b$이므로 복호의 정확성이 성립한다.

**(1)** $\omega$를 고정하자. $\omega \boxplus i = \omega' \boxplus j$인 것은 정확히 $\omega' \equiv \omega + (i - j) \pmod{2^a}$일 때이다. $i - j$는 $-(\ell - 1)$부터 $\ell - 1$까지의 잇따른 정수 $2\ell - 1$개를 지난다. 잇따른 정수 $2\ell - 1$개를 $2^a$으로 나눈 나머지는, $2\ell - 1 \le 2^a$이면 서로 다르고 $2\ell - 1 > 2^a$이면 모든 나머지를 지난다. 따라서 조건을 만족하는 $\omega'$은 정확히 $\min(2\ell - 1, 2^a)$개이다. 이 개수는 $\omega$에 상관없으므로 확률은 진술과 같다.

**(2)** $\beta \in \{0, 1\}$에 대하여 $\mathcal{L}_\beta$를 이 체계에서의 고른 원문 공격의 응답자, $\mathcal{I}_\beta$를 $F_K$ 대신 균등한 무작위 함수 $\rho$를 쓰는 응답자라 하고, 질문마다 고르는 난수를 $\omega_1, \dots, \omega_q$라 하자. 난수를 정해 두고 $i$번째 질문 $m_0 m_1$마다 응답자에게 $\omega_i, \omega_i \boxplus 1, \dots, \omega_i \boxplus (\ell - 1)$을 물어 답을 $m_\beta$의 조각에 더하는 중계자를 생각한다. 이 질문들은 정해진 단어이므로 게이트는 더하기에만 들고, 크기는 $4b\ell q$ 이하이며 질문은 $q\ell$번이다. [[computational-indistinguishability|계산으로 구별되지 않음]]의 (2)의 (ii), (iii)에 의해 $\mathcal{L}_\beta \approx_{s,q,\varepsilon} \mathcal{I}_\beta$이다.

서로 다른 $h$, $i$에서 $\omega_h$의 구간과 $\omega_i$의 구간이 만나지 않는다는 사건을 $E$라 하자. $E$에 속하는 난수의 값을 고정하자. $\ell \le 2^a$이므로 한 구간 안의 단어 $\ell$개도 서로 다르고, 따라서 $\omega_i \boxplus j$($1 \le i \le q$, $0 \le j \le \ell - 1$)는 모두 다르다. 의사난수 함수의 (1)에 의해 이 단어들에서의 $\rho$의 값은 서로 독립이고 균등하다. 정해진 질문의 열에 대한 답의 열이 난수가 맞는 정해진 단어의 열일 확률은 $\beta$와 질문에 상관없이 $2^{-bq\ell}$이다. [[adversary-with-queries|공격자와 응답자]]의 (8)에 의해, 질문을 $q$번 이하로 하는 공격자 $\mathcal{A}$가 $1$을 낼 확률은 $\beta = 0$과 $\beta = 1$에서 같다. $E$에 속하는 모든 값에서 더하면 $P(\{\mathcal{A}^{\mathcal{I}_\beta} = 1\} \cap E)$도 $\beta$에 상관없으므로, $\mathcal{I}_0$과 $\mathcal{I}_1$을 구별하는 $\mathcal{A}$의 이점은 $1 - P(E)$ 이하이다. (1)과 [[properties-of-probability|확률의 기본 성질]]의 (7)의 (i)에 의해
$$
1 - P(E) \le \frac{q(q - 1)}{2} \cdot \frac{2\ell - 1}{2^a}
$$
이다. $\mathcal{L}_0$, $\mathcal{I}_0$, $\mathcal{I}_1$, $\mathcal{L}_1$을 차례로 이으면 결론을 얻는다.
:::

## 예시와 반례

:::example[$a = 3$, $\ell = 3$에서 구간 세기]
번호는 $0$부터 $7$까지입니다. $\omega = 6$이면 쓰는 번호는 $6$, $7$, $0$입니다. 이것과 만나는 구간의 첫 번호 $\omega'$은 $4$, $5$, $6$, $7$, $0$의 다섯 개이고 $2\ell - 1 = 5$와 맞습니다. $\omega' = 1$이면 $1$, $2$, $3$을 쓰므로 만나지 않습니다. 확률은 $5/8$입니다. $\ell = 5$이면 $2\ell - 1 = 9 > 8$이므로 두 구간은 언제나 만납니다.
:::

:::counterexample[$\ell > 2^a$이면 한 원문 안에서 가리개가 되풀이되는 예]
$a = 1$, $\ell = 3$이면 번호가 $0$과 $1$뿐이어서 첫째 조각과 셋째 조각이 같은 가리개를 씁니다. 암호문에서 $z^{(0)} \oplus z^{(2)} = m^{(0)} \oplus m^{(2)}$이 되어 암호문 하나만 보아도 원문에 관한 정보가 새어 나갑니다. $\ell \le 2^a$이라는 가정은 이것을 막습니다.
:::

:::counterexample[번호를 늘 $0$에서 시작하기]
난수 $\omega$ 대신 언제나 $0$에서 시작하면 암호화가 결정적이므로, 열쇠를 두 번 쓰는 순간 [[chosen-plaintext-security|고른 원문 공격]]의 (4)에 걸립니다. 어디까지 썼는지 기억해 두고 이어서 세는 방법은 이 항목의 체계가 아닙니다. 이 항목의 암호화는 앞의 암호화를 기억하지 않습니다.
:::

## 확인 질문

:::check[$\ell = 1$이면 (2)는 어떤 정리가 됩니까?]
$2\ell - 1 = 1$이므로 의사난수 함수로 만든 암호의 (1)과 같은 어림 $2\varepsilon + q(q - 1)/2^{a+1}$이고, 가정도 $(s + 4bq, q, \varepsilon)$으로 같습니다.
:::

:::check[원문의 조각을 바꾸지 않고 암호문의 마지막 조각을 버리면 복호는 어떻게 됩니까?]
남은 조각은 그대로 바르게 복호됩니다. 조각마다 가리개가 따로 정해지기 때문입니다. 그래서 이 암호만으로는 암호문의 뒤가 잘려 나간 것을 알아챌 수 없습니다. 다만 이 항목의 체계는 암호문의 길이를 하나로 정해 두었으므로, 길이가 다른 단어는 체계의 암호문이 아닙니다.
:::

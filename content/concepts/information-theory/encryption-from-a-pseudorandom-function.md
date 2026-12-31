---
title: 의사난수 함수로 만든 암호
title_en: Encryption from a Pseudorandom Function
aliases: [의사난수 함수로 만든 대칭 암호, 난수를 붙인 암호, CPA-secure encryption from a PRF, randomized encryption from a pseudorandom function]
kind: theorem
field: information-theory
msc: ["94A60", "68Q17"]
level: undergrad
summary: 무작위 단어 하나를 고르고 그 단어에서 의사난수 함수의 값을 구해 원문에 더하는 암호는 고른 원문 공격에 안전하다. 이점의 어림은 의사난수 함수의 이점 두 배에 무작위 단어가 겹칠 확률을 더한 것이고, 겹칠 확률의 항은 질문이 두 번일 때 없앨 수 없음을 증명한다.
requires: [symmetric-encryption-scheme, uniform-distribution, independent-random-variables, random-variable-and-its-distribution, properties-of-probability, law-of-total-probability, triangle-inequality, boolean-circuit, adversary-with-queries, computational-indistinguishability, pseudorandom-function, chosen-plaintext-security]
proof: full
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "4.2절 Encryption Using Pseudorandom Functions, pp. 22–24, Theorem 18, Lemma 19 (p. 22); 4.3절의 Theorem 20 의 증명, pp. 25–26"
    checked: original
    note: "출처는 구별할 두 원문을 미리 정한 정의에서 2ε + t·2^{-m} 의 어림을 얻는다(t 는 공격자의 복잡도, m 은 단어의 길이). 그 정의에서는 구별할 암호문의 단어가 다른 단어와 겹치는 것만 보면 된다. 이 항목은 질문마다 두 원문을 받으므로 모든 두 질문의 겹침을 본다. 증명의 큰 줄기는 출처와 같이 함수를 균등한 무작위 함수로 바꾸는 것이다. 단어가 겹치면 공격자가 구별할 수 있다는 말은 Theorem 20 의 증명에 있고, (2)는 그 공격의 이점과 크기를 질문 두 번에서 센 것이다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "Securely encrypting many messages - chosen plaintext security, lec_05_prf-from-prg.md:156–172, #cpafromprfthm; WEP, lec_06_CCA.md:57–81, 145, 281"
    checked: original
    note: "같은 암호이고, 무작위 함수로 바꾼 뒤 난수가 겹치지 않으면 일회용 가리개와 같다는 증명의 줄기도 같다. 겹칠 확률은 T/2^n 이하라고 적고, 의사난수 함수로 돌아올 때의 손실은 수로 적지 않는다. '암호문의 글자를 뒤집기'와 같은 일이 lec_06_CCA.md 의 WEP 공격이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
$a, b, k, q \ge 1$과 $s \ge 0$은 정수, $\varepsilon \ge 0$은 실수이고 $F : \{0, 1\}^k \times \{0, 1\}^a \to \{0, 1\}^b$는 함수이다. $F_K$, 의사난수 함수, 균등한 무작위 함수 $\rho$는 [[pseudorandom-function|의사난수 함수]]의 것이고, $x \oplus y$는 [[adversary-with-queries|공격자와 응답자]], 고른 원문 공격은 [[chosen-plaintext-security|고른 원문 공격에 대한 안전성]]의 것이다.

**암호.** 열쇠 $K$를 $\{0, 1\}^k$에서, 난수 $\omega$를 $\{0, 1\}^a$에서 균등하게 고르고, 원문 $m \in \{0, 1\}^b$에 대하여
$$
\begin{aligned}
\operatorname{Enc}(K, \omega, m) &= \omega\,(F_K(\omega) \oplus m), \\
\operatorname{Dec}(K, \omega z) &= F_K(\omega) \oplus z
\end{aligned}
$$
로 둔다. 암호문은 길이 $a$인 단어와 길이 $b$인 단어를 이은 것이다. 이것은 [[symmetric-encryption-scheme|대칭 암호 체계]]이다.

1. (안전성) $F$가 $(s + 4bq, q, \varepsilon)$-의사난수 함수이면 이 체계는 고른 원문 공격에
   $$
   \Bigl(s,\ q,\ 2\varepsilon + \frac{q(q - 1)}{2^{a+1}}\Bigr)
   $$
   -안전하다.
2. (난수가 겹치는 것을 노리는 공격) $F$가 어떤 함수이든, 질문을 $2$번 하고 크기가 $5a + 5$ 이하이며 이 체계에 대한 고른 원문 공격의 이점이 정확히 $2^{-a}$인 공격자가 있다.
:::

:::english
Let $a, b, k, q \ge 1$ and $s \ge 0$ be integers, $\varepsilon \ge 0$ a real number and $F : \{0, 1\}^k \times \{0, 1\}^a \to \{0, 1\}^b$ a function. $F_K$, pseudorandom functions and the uniformly random function $\rho$ are those of pseudorandom functions, $x \oplus y$ is that of adversaries and responders, and chosen-plaintext attack is that of security against chosen-plaintext attack.

**The encryption.** Choose the key $K$ uniformly from $\{0, 1\}^k$ and the coin $\omega$ uniformly from $\{0, 1\}^a$, and for a plaintext $m \in \{0, 1\}^b$ put
$$
\begin{aligned}
\operatorname{Enc}(K, \omega, m) &= \omega\,(F_K(\omega) \oplus m), \\
\operatorname{Dec}(K, \omega z) &= F_K(\omega) \oplus z.
\end{aligned}
$$
A ciphertext is the concatenation of a word of length $a$ and a word of length $b$. This is a symmetric encryption scheme.

1. (Security) If $F$ is an $(s + 4bq, q, \varepsilon)$-pseudorandom function, this scheme is
   $$
   \Bigl(s,\ q,\ 2\varepsilon + \frac{q(q - 1)}{2^{a+1}}\Bigr)
   $$
   -secure against chosen-plaintext attack.
2. (An attack waiting for equal coins) Whatever function $F$ is, there is an adversary making $2$ queries, of size at most $5a + 5$, whose advantage in the chosen-plaintext attack on this scheme is exactly $2^{-a}$.
:::

## 직관

일회용 가리개는 한 번만 쓸 수 있습니다. 의사난수 함수는 가리개가 가득 적힌 아주 두꺼운 책과 같습니다. 두 사람은 책 대신 짧은 열쇠만 나누어 가집니다. 보내는 사람은 쪽 번호 $\omega$를 아무렇게나 펴서 거기 적힌 가리개 $F_K(\omega)$를 쓰고, 쪽 번호는 숨기지 않고 함께 보냅니다. 번호를 보아도 열쇠가 없으면 그 쪽에 무엇이 적혔는지 모르기 때문입니다.

위험은 같은 쪽을 두 번 펴는 것입니다. 그러면 가리개를 다시 쓴 셈이 되어 두 원문의 합이 드러납니다. 쪽이 $2^a$개 있고 $q$번 펴면 같은 쪽을 두 번 펼 확률은 두 번씩 짝지은 $q(q - 1)/2$쌍에 $2^{-a}$을 곱한 것보다 크지 않습니다. (1)의 둘째 항이 이것입니다. (2)는 $q = 2$일 때 이 항을 조금도 줄일 수 없다는 말입니다.

첫째 항의 $2\varepsilon$은 책이 진짜 무작위가 아니라는 데서 옵니다. 왼쪽 원문을 암호화하는 세계와 오른쪽 원문을 암호화하는 세계에서 한 번씩, 의사난수 함수를 진짜 무작위 함수로 바꿉니다.

이 암호는 길이가 $b$인 원문마다 길이 $a$인 단어를 덧붙입니다. 긴 원문에서 이 손해를 줄이는 방법이 [[counter-mode-encryption|번호를 하나씩 늘리는 암호]]입니다.

## 증명

:::idea
$F_K$를 균등한 무작위 함수 $\rho$로 바꾼다. $\rho$를 쓰면, 난수가 서로 다른 한 모든 답이 원문과 상관없이 균등하다.
:::

:::hint
난수 $\omega_1, \dots, \omega_q$를 서로 다른 값으로 고정하면 $\rho(\omega_1), \dots, \rho(\omega_q)$의 분포는 무엇인가?
:::

:::hint
공격자가 $1$을 낼 확률을 난수가 모두 다른 경우와 그렇지 않은 경우로 나누면, 두 세계의 차는 어느 쪽에서만 생기는가?
:::

:::proof
$F_K(\omega) \oplus F_K(\omega) \oplus m = m$이므로 복호의 정확성이 성립한다. $\beta \in \{0, 1\}$에 대하여 $\mathcal{L}_\beta$를 이 체계에서의 고른 원문 공격의 응답자, $\mathcal{I}_\beta$를 $\mathcal{L}_\beta$에서 $F_K$ 대신 균등한 무작위 함수 $\rho$를 쓰는 응답자라 하자. $\omega_1, \dots, \omega_q$는 질문마다 고르는 난수이다.

**(1)** 먼저 $\mathcal{L}_\beta \approx_{s,q,\varepsilon} \mathcal{I}_\beta$를 보인다. $\omega_1, \dots, \omega_q$를 정하고, $i$번째 질문 $m_0 m_1$을 받으면 응답자에게 $\omega_i$를 물어 답 $y$를 받고 $\omega_i (y \oplus m_\beta)$로 답하는 중계자를 생각한다. $\omega_i$는 정해진 글자이고 $\beta$도 정해져 있으므로 게이트는 $y \oplus m_\beta$에만 들고 크기는 모두 $4bq$ 이하이다. $[F_K]$에 물으면 $\mathcal{L}_\beta$, $[\rho]$에 물으면 $\mathcal{I}_\beta$가 되므로([[computational-indistinguishability|계산으로 구별되지 않음]]의 (2)의 (ii), (iii)) $F$에 대한 가정에서 나온다.

다음으로 $\mathcal{A}$를 질문을 $q$번 이하로 하는 공격자라 하고 $\mathcal{I}_0$과 $\mathcal{I}_1$에서의 출력을 견준다. $\omega_1, \dots, \omega_q$가 모두 다르다는 사건을 $E$라 하자. $E$에 속하는 난수의 값을 고정하자. 의사난수 함수의 (1)에 의해 $\rho(\omega_1), \dots, \rho(\omega_q)$는 서로 독립이고 균등하다. $m$을 고정할 때 $y$에 $y \oplus m$을 대응시키는 것은 $\{0, 1\}^b$의 전단사이므로, 정해진 질문의 열에 대한 답의 열이 $\omega_1 z_1, \dots, \omega_q z_q$일 확률은 $\beta$와 질문에 상관없이 $2^{-bq}$이다. 따라서 공격자와 응답자의 (8)에 의해 $\mathcal{A}$가 $1$을 낼 확률은 $\beta = 0$과 $\beta = 1$에서 같다. $E$에 속하는 모든 값에서 더하면 $P(\{\mathcal{A}^{\mathcal{I}_\beta} = 1\} \cap E)$도 $\beta$에 상관없다. $E$가 일어나지 않을 때의 두 확률은 $0$ 이상이고 $1 - P(E)$ 이하이므로
$$
\begin{aligned}
&\bigl|P(\mathcal{A}^{\mathcal{I}_0} = 1) - P(\mathcal{A}^{\mathcal{I}_1} = 1)\bigr| \\
&\quad \le 1 - P(E)
\end{aligned}
$$
이다. $i < j$인 $q(q - 1)/2$쌍마다 $\omega_i = \omega_j$일 확률은 $2^{-a}$이므로 [[properties-of-probability|확률의 기본 성질]]의 (7)의 (i)에 의해 $1 - P(E) \le q(q - 1)/2^{a+1}$이다.

두 결과를 $\mathcal{L}_0$, $\mathcal{I}_0$, $\mathcal{I}_1$, $\mathcal{L}_1$의 차례로 이으면(계산으로 구별되지 않음의 (1)) 이점은 $2\varepsilon + q(q - 1)/2^{a+1}$ 이하이다.

**(2)** 공격자는 먼저 $0^b 0^b$를, 다음에 $0^b 1^b$를 묻는다. 두 답을 $\omega_1 z_1$, $\omega_2 z_2$라 하고, $\omega_1 = \omega_2$이고 $z_1$과 $z_2$의 첫 글자가 다르면 $1$, 아니면 $0$을 낸다. 크기는 $\omega$를 견주는 데 $5a$, 첫 글자가 다른지 보는 데 $4$, 논리곱에 $1$로 $5a + 5$ 이하이다. $\omega_1 = \omega_2$이면 $z_1 \oplus z_2$는 $\mathcal{L}_0$에서 $0^b$, $\mathcal{L}_1$에서 $1^b$이다. 따라서 $1$을 낼 확률은 $\mathcal{L}_0$에서 $0$, $\mathcal{L}_1$에서 $P(\omega_1 = \omega_2) = 2^{-a}$이다.
:::

## 예시와 반례

:::example[$q = 2$에서 두 어림 견주기]
$q = 2$이면 (1)의 둘째 항은 $2 \cdot 1/2^{a+1} = 2^{-a}$이고 (2)의 이점과 정확히 같습니다. $a = 10$이면 $1/1024$입니다. $q = 33$이면 $33 \cdot 32/2048 = 33/64$이므로, 난수의 길이가 $10$인 암호를 $33$번 쓰면 (1)이 주는 보장은 이미 거의 쓸모가 없습니다.
:::

:::counterexample[난수를 고르지 않고 늘 같은 $\omega$를 쓰기]
$\omega = 0^a$로 정해 두면 암호화가 결정적입니다. 고른 원문 공격에 대한 안전성의 (4)에 의해 질문 두 번에 이점 $1$로 깨집니다. $F$가 아무리 좋아도 마찬가지입니다.
:::

:::counterexample[암호문의 글자를 뒤집기]
$\omega z$를 가로채 $z$의 첫 글자를 뒤집으면, 복호한 원문의 첫 글자가 뒤집힙니다. (1)은 암호문을 보기만 하는 공격자에 대한 것이므로 이 일을 막아 주지 않습니다.
:::

## 확인 질문

:::check[$q = 1$이면 (1)의 어림은 무엇입니까? 난수의 길이 $a$가 결과에 들어옵니까?]
$2\varepsilon$입니다. $q(q - 1) = 0$이므로 겹칠 확률의 항이 없고 $a$도 들어오지 않습니다. 난수 하나는 자기 자신과만 견줄 수 있기 때문입니다.
:::

:::check[(1)의 증명에서 난수 $\omega_i$를 정해 두고 중계자를 만들어도 되는 까닭은 무엇입니까?]
난수의 값마다 중계자를 하나씩 만들고 그것들을 한데 섞은 무작위 중계자를 쓰기 때문입니다. 계산으로 구별되지 않음의 (2)의 (iii)이 이것을 허락합니다. 정해 둔 단어는 조언이므로 크기에 들어가지 않습니다.
:::

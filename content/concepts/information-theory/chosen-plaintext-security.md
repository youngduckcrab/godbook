---
title: 고른 원문 공격에 대한 안전성
title_en: Security against Chosen-Plaintext Attack
aliases: [고른 원문 공격, 선택 평문 공격, CPA 안전성, CPA security, chosen-plaintext attack, left-or-right indistinguishability]
kind: definition
field: information-theory
msc: ["94A60", "68Q17"]
level: undergrad
summary: 같은 열쇠로 여러 번 암호화할 때의 안전성을 정의한다. 공격자는 원문 두 개씩을 여러 번 내고 언제나 왼쪽을 암호화한 것인지 언제나 오른쪽을 암호화한 것인지 구별하려 한다. 질문이 한 번이면 한 번 쓰는 열쇠의 비밀성과 같고, 난수를 쓰지 않는 암호화는 질문 두 번에 깨진다는 것을 증명한다.
requires: [symmetric-encryption-scheme, indistinguishable-encryption, uniform-distribution, independent-random-variables, random-variable-and-its-distribution, properties-of-probability, triangle-inequality, boolean-circuit, adversary-with-queries, computational-indistinguishability]
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "2.2절 Security for Multiple Encryptions: Plain Version, p. 12, Definition 11, Exercise 3; 2.3절 Security against Chosen Plaintext Attack, pp. 13–14, Definition 12, Lemma 13 (p. 13); 5.3.1절 ECB Mode, Exercise 5 (p. 29)"
    checked: original
    note: "출처의 Definition 12 는 구별할 두 원문을 미리 정해 두고, 공격자가 그 밖의 원문의 암호문을 물을 수 있게 한다. 이 항목은 두 원문을 답을 보며 고르게 하고, 질문마다 두 원문을 받는 꼴을 정의로 삼는다. 출처의 Lemma 13 은 미리 정한 원문의 열 두 개를 비교하고, 그 논법을 이 항목은 (3)에서 질문을 고르는 공격자에게 쓴다. Exercise 3 이 (4)이다. 5.3.1절의 ECB 는 조각 하나의 암호이고, 한 번은 구별되지 않지만 두 번은 안 된다는 것이 Exercise 5 이다. '한 번은 완전하지만 두 번은 안 되는 체계'도 같은 모양의 예이다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "Securely encrypting many messages - chosen plaintext security, lec_05_prf-from-prg.md:90–150, #cpasecuredef, #CPAsecrandomthm; ECB, lec_05_prf-from-prg.md:254–261; 연습문제, lec_06_CCA.md:317–328"
    checked: original
    note: "출처의 정의는 구별할 질문이 한 번이고 앞뒤로 암호문을 물을 수 있는 꼴이며, 두 원문을 공격자가 고른다. (3)의 도전이 한 번인 꼴이 이것이다. 결정적인 암호화가 안전하지 않다는 것을 (4)와 같은 공격으로 보인다. 앞뒤로 묻는 단계를 빼면 한 번 쓰는 열쇠의 비밀이 된다는 설명(lec_05_prf-from-prg.md:135–136)이 (1)과 이어진다. '조각마다 같은 순열을 쓰는 암호'는 여기서 ECB 라 부르는 방식이고, 결정적이라는 약점과 그림의 윤곽이 암호문에 남는 예가 함께 있다. 일회용 가리개가 고른 원문 공격에 안전한지는 lec_06_CCA.md 의 연습문제가 묻는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
[[symmetric-encryption-scheme|대칭 암호 체계]]와 열쇠 $K$, 난수, 원문, 결정적이라는 말은 그 항목의 것이고, 응답자, 여는 단어, 공격자와 그 크기, 질문은 [[adversary-with-queries|공격자와 응답자]], $\approx_{s,q,\varepsilon}$은 [[computational-indistinguishability|계산으로 구별되지 않음]]의 것이다. $n, c, q \ge 1$과 $s \ge 0$은 정수, $\varepsilon \ge 0$은 실수이다. 원문의 집합이 $\{0, 1\}^n$이고 암호문의 집합이 $\{0, 1\}^c$인 체계만 생각한다.

**두 원문을 내는 공격.** $b \in \{0, 1\}$에 대하여 응답자 $\mathcal{L}_b$를 다음과 같이 정한다. 열쇠 $K$와 난수 $W_1, \dots, W_q$를 체계에서 정한 분포대로 서로 독립으로 고른다. 여는 단어는 $0$이다. $i$번째 질문은 두 원문을 이은 단어 $m_0 m_1$이고 답은 $\operatorname{Enc}(K, W_i, m_b)$이다.
$$
\mathcal{L}_0 \approx_{s,q,\varepsilon} \mathcal{L}_1
$$
이면 체계가 **고른 원문 공격**(chosen-plaintext attack)에 **$(s, q, \varepsilon)$-안전하다**고 한다. 열쇠는 처음에 한 번 고르고 난수는 질문마다 새로 고른다.

다음이 성립한다.

1. (질문이 한 번일 때) 체계가 고른 원문 공격에 $(s, 1, \varepsilon)$-안전한 것은 정확히 [[indistinguishable-encryption|한 번 쓰는 열쇠]]에서 $(s, \varepsilon)$-비밀일 때이다.
2. (암호문을 묻기) 질문 $mm$에 대한 $\mathcal{L}_b$의 답은 $b$에 상관없이 $\operatorname{Enc}(K, W_i, m)$이다. 곧 $\mathcal{L}_b$의 공격자는 고른 원문의 암호문을 물을 수 있다.
3. (도전이 한 번인 꼴) 응답자 $\mathcal{D}_b$는 $\mathcal{L}_b$와 같이 고르고 길이 $1 + 2n$인 질문 $t m_0 m_1$($t \in \{0, 1\}$)을 받는다. $t = 0$이면 $\operatorname{Enc}(K, W_i, m_0)$으로 답한다. $t = 1$인 첫 질문에는 $\operatorname{Enc}(K, W_i, m_b)$로, 그 뒤의 $t = 1$인 질문에는 $0$만으로 된 단어로 답한다. $\mathcal{D}_0 \approx_{s,q,\varepsilon} \mathcal{D}_1$이면 체계는 고른 원문 공격에 $(s, q, q\varepsilon)$-안전하다.
4. (결정적인 암호화) 체계가 결정적이면 $\mathcal{L}_0$과 $\mathcal{L}_1$을 구별하는 이점이 $1$이고 질문을 $2$번 하며 크기가 $5c$ 이하인 공격자가 있다. 따라서 이때 $q \ge 2$, $s \ge 5c$이고 체계가 $(s, q, \varepsilon)$-안전하면 $\varepsilon \ge 1$이다.
:::

:::english
Symmetric encryption schemes, the key $K$, coins, plaintexts and being deterministic are those of symmetric encryption schemes; responders, opening words, adversaries and their sizes and queries are those of adversaries and responders, and $\approx_{s,q,\varepsilon}$ is that of computational indistinguishability. Let $n, c, q \ge 1$ and $s \ge 0$ be integers and $\varepsilon \ge 0$ a real number. Only schemes with set of plaintexts $\{0, 1\}^n$ and set of ciphertexts $\{0, 1\}^c$ are considered.

**The attack with two plaintexts.** For $b \in \{0, 1\}$ the responder $\mathcal{L}_b$ is defined as follows. The key $K$ and coins $W_1, \dots, W_q$ are chosen independently with the distributions given by the scheme. The opening word is $0$. The $i$-th query is the concatenation $m_0 m_1$ of two plaintexts and the answer is $\operatorname{Enc}(K, W_i, m_b)$. If
$$
\mathcal{L}_0 \approx_{s,q,\varepsilon} \mathcal{L}_1,
$$
the scheme is called **$(s, q, \varepsilon)$-secure** against **chosen-plaintext attack**. The key is chosen once at the beginning, and the coins are chosen anew for every query.

The following hold.

1. (One query) A scheme is $(s, 1, \varepsilon)$-secure against chosen-plaintext attack exactly when it is $(s, \varepsilon)$-secret for keys used once.
2. (Asking for ciphertexts) The answer of $\mathcal{L}_b$ to the query $mm$ is $\operatorname{Enc}(K, W_i, m)$ irrespective of $b$. That is, an adversary of $\mathcal{L}_b$ can ask for ciphertexts of chosen plaintexts.
3. (The form with one challenge) The responder $\mathcal{D}_b$ makes the same choices as $\mathcal{L}_b$ and receives queries $t m_0 m_1$ ($t \in \{0, 1\}$) of length $1 + 2n$. If $t = 0$ it answers $\operatorname{Enc}(K, W_i, m_0)$. It answers the first query with $t = 1$ by $\operatorname{Enc}(K, W_i, m_b)$ and later queries with $t = 1$ by the word consisting of $0$s only. If $\mathcal{D}_0 \approx_{s,q,\varepsilon} \mathcal{D}_1$, then the scheme is $(s, q, q\varepsilon)$-secure against chosen-plaintext attack.
4. (Deterministic encryption) If the scheme is deterministic, there is an adversary of size at most $5c$ making $2$ queries that distinguishes $\mathcal{L}_0$ from $\mathcal{L}_1$ with advantage $1$. Hence if in this case $q \ge 2$, $s \ge 5c$ and the scheme is $(s, q, \varepsilon)$-secure, then $\varepsilon \ge 1$.
:::

## 직관

한 봉투에 편지 한 통만 넣을 때와, 같은 자물쇠로 날마다 편지를 보낼 때는 걱정할 것이 다릅니다. 날마다 보내면 엿듣는 사람은 어제의 봉투와 오늘의 봉투를 견줄 수 있습니다. 어떤 날의 편지는 내용을 이미 알거나, 자기가 바라는 내용을 보내게 만들 수도 있습니다.

정의는 공격자에게 이 모든 것을 허락합니다. 공격자는 질문할 때마다 원문을 두 개씩 내고, 상대는 처음에 정한 $b$에 따라 언제나 왼쪽이나 언제나 오른쪽을 암호화합니다. 공격자는 답을 보고 다음 원문을 고릅니다. 그래도 어느 쪽인지 가려내지 못하면 암호문의 열이 원문의 열에 대해 이 공격자에게 알려 주는 것이 거의 없다고 말할 수 있습니다. 내용을 아는 편지의 암호문이 필요하면 두 원문을 같게 내면 됩니다((2)).

(4)는 암호화에 난수가 필요하다는 말입니다. 같은 원문이 늘 같은 암호문이 되면, 두 암호문이 같은지만 보아도 원문이 되풀이되는지 압니다. [[pseudorandom-permutation|의사난수 순열]]을 원문에 그대로 적용하는 암호도 결정적이므로 여기에 걸립니다.

(3)은 정의의 모양이 결과를 크게 바꾸지 않는다는 말입니다. 구별할 질문을 한 번만 허락해도, 질문의 횟수 $q$를 곱하는 만큼의 손해로 이 항목의 안전성이 나옵니다. [[public-key-encryption|공개 열쇠 암호 체계]]에서는 공격자가 혼자 암호화할 수 있어서 암호문을 묻는 질문도 필요 없습니다.

## 성질의 증명

:::proof
**(1)** $(s, 1, \varepsilon)$-안전하다고 하자. 원문 $m_0$, $m_1$과 크기가 $s$ 이하인 판별자 $D$를 정한다. 조언에 적어 둔 $m_0 m_1$을 묻고 답을 $D$에 넣는 공격자는 크기가 $s$ 이하이고, $\mathcal{L}_b$에서의 출력은 $D(\operatorname{Enc}(K, W_1, m_b))$이다. 따라서 $\operatorname{Enc}(K, m_0) \approx_{s,\varepsilon} \operatorname{Enc}(K, m_1)$이다.

거꾸로 한 번 쓰는 열쇠에서 $(s, \varepsilon)$-비밀이라 하자. 질문을 하지 않는 공격자의 이점은 $\mathcal{L}_0$과 $\mathcal{L}_1$의 여는 단어가 같으므로 $0$이다. 질문을 한 번 하는 공격자 $\mathcal{A}$는 늘 같은 여는 단어 $0$을 받으므로 질문 $m_0 m_1$과 그때의 상태가 정해져 있다. 그 상태를 조언으로 하고 $\mathcal{A}$의 마지막 회로를 쓰면, 암호문을 여는 단어로 받는 크기가 $s$ 이하인 판별자가 된다. 그 이점은 $\mathcal{A}$의 이점과 같으므로 $\varepsilon$ 이하이다.

**(2)** $m_0 = m_1 = m$이면 $m_b = m$이다.

**(3)** $0 \le j \le q$에 대하여 $\mathcal{H}_j$를, $\mathcal{L}_b$와 같이 고르고 처음 $j$개의 질문 $m_0 m_1$에는 $m_1$의 암호문을, 나머지에는 $m_0$의 암호문을 답하는 응답자라 하자. $\mathcal{H}_0 = \mathcal{L}_0$, $\mathcal{H}_q = \mathcal{L}_1$이다. $1 \le j \le q$를 정하고, $i$번째 질문 $m_0 m_1$을 받으면 $i < j$일 때 $0 m_1 m_1$을, $i = j$일 때 $1 m_0 m_1$을, $i > j$일 때 $0 m_0 m_0$을 묻고 답을 그대로 전하는 중계자를 생각한다. 무엇을 물을지는 $i$로 정해지고 글자를 옮기는 데는 게이트가 들지 않으므로 이 중계자의 크기는 $0$이다. $\mathcal{D}_0$에 물으면 $\mathcal{H}_{j-1}$과, $\mathcal{D}_1$에 물으면 $\mathcal{H}_j$와 같은 응답자가 된다. 계산으로 구별되지 않음의 (2)의 (ii)에 의해 $\mathcal{H}_{j-1} \approx_{s,q,\varepsilon} \mathcal{H}_j$이고, 같은 항목의 (1)을 거듭 쓰면 $\mathcal{L}_0 \approx_{s,q,q\varepsilon} \mathcal{L}_1$이다.

**(4)** $n \ge 1$이므로 서로 다른 원문 $m$, $m'$이 있다. 공격자는 $mm$을 묻고 이어서 $mm'$을 물어 두 답이 같으면 $1$, 다르면 $0$을 낸다. 질문은 조언에 적어 두고 첫 답은 상태로 나르므로 크기는 길이 $c$인 두 단어를 견주는 $5c$ 이하이다(공격자와 응답자의 (4)). $\mathcal{L}_0$에서는 두 답이 모두 $\operatorname{Enc}(K, m)$이므로 $1$을 낸다. $\mathcal{L}_1$에서는 두 답이 $\operatorname{Enc}(K, m)$과 $\operatorname{Enc}(K, m')$이고, 복호의 정확성에 의해 이 둘은 다르므로 $0$을 낸다. 이점은 $1$이다.
:::

## 예시와 반례

:::example[조각마다 같은 순열을 쓰는 암호]
원문을 길이 $a$인 조각으로 나누고 열쇠로 정해지는 순열 $\pi_K$를 조각마다 적용하는 암호를 생각합시다. 원문이 두 조각이면 $xy$의 암호문은 $\pi_K(x)\pi_K(y)$입니다. 이 암호는 결정적이어서 (4)에 걸리지만 더 나쁜 점이 있습니다. $x = y$이면 암호문의 두 조각도 같습니다. 그래서 $m_0 = 0^a 0^a$, $m_1 = 0^a 1^a$를 한 번만 물어도, 답의 두 조각이 같은지 보아 $b$를 알아냅니다. (1)에 의해 이 암호는 $s \ge 5a$이고 $\varepsilon < 1$이면 한 번 쓰는 열쇠에서도 $(s, \varepsilon)$-비밀이 아닙니다.
:::

:::counterexample[한 번은 완전하지만 두 번은 안 되는 체계]
$K$가 $\{0, 1\}^n$에서 균등하고 $\operatorname{Enc}(K, m) = m \oplus K$인 체계는 완전 비밀이어서 모든 $s$에서 $(s, 1, 0)$-안전합니다. 그러나 결정적이므로 $s \ge 5n$이면 $\varepsilon < 1$로 $(s, 2, \varepsilon)$-안전할 수 없습니다. 열쇠를 다시 쓰면 두 암호문의 합이 두 원문의 합이 됩니다.
:::

## 확인 질문

:::check[(4)의 공격은 첫 질문에서 두 원문을 같게 냅니다. 이 질문은 $b$에 대해 아무것도 알려 주지 않는데 왜 필요합니까?]
견줄 기준을 얻기 위해서입니다. $m$의 암호문을 알고 있으면, 둘째 답이 그것과 같은지로 둘째 질문에서 $m$이 암호화되었는지 압니다. 결정적인 체계에서는 이 견주기가 언제나 옳습니다.
:::

:::check[$q = 1$일 때 (3)은 무엇을 말합니까?]
$\mathcal{D}_0 \approx_{s,1,\varepsilon} \mathcal{D}_1$이면 $(s, 1, \varepsilon)$-안전하다는 말입니다. 손해가 없습니다. 질문이 한 번이면 그 한 번을 도전에 쓰는 것이 이 증명의 $j = 1$인 경우입니다.
:::

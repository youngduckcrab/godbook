---
title: 고른 암호문 공격에 대한 안전성
title_en: Security against Chosen-Ciphertext Attack
aliases: [고른 암호문 공격, 선택 암호문 공격, CCA 안전성, CCA security, chosen-ciphertext attack]
kind: definition
field: information-theory
msc: ["94A60", "68Q17"]
level: undergrad
summary: 공격자가 원문의 암호문을 물을 뿐 아니라 스스로 만든 암호문의 복호 결과까지 물을 수 있을 때의 안전성을 정의한다. 앞에서 받은 암호문의 복호만 막아 둔다. 의사난수 함수로 만든 암호는 고른 원문 공격에 안전해도 암호문의 글자 하나를 뒤집는 공격에 깨진다는 것을 증명한다.
requires: [symmetric-encryption-scheme, uniform-distribution, independent-random-variables, random-variable-and-its-distribution, boolean-circuit, adversary-with-queries, computational-indistinguishability, pseudorandom-function, chosen-plaintext-security, encryption-from-a-pseudorandom-function, counter-mode-encryption]
sources:
  - ref: barak-intensive-introduction-to-cryptography
    loc: "Example: The Wired Equivalence Privacy (WEP), lec_06_CCA.md:41–81; Chosen ciphertext security, lec_06_CCA.md:83–145, #CCAdef, #ccaweplem; 연습문제, lec_06_CCA.md:303–315"
    checked: original
    note: "출처는 구별할 질문이 한 번이고, 그 뒤로 그 암호문의 복호만 묻지 못하게 한다. 이 항목은 질문마다 두 원문을 받고, 앞에서 받은 모든 암호문의 복호에 ⊥ 로 답한다. (2)의 암호가 이 공격에 안전하지 않다는 것은 145줄에 말로 있고 연습문제로도 묻는다. (3)의 까닭, 곧 받은 암호문의 복호를 허락하면 정의를 만족할 수 없다는 것은 120줄에 있다. 암호문을 고쳐 받는 곳의 주소를 바꾸는 WEP 의 공격은 '조각마다 가리개를 더하는 암호에서 바라는 자리 바꾸기'와 같은 방법이다."
  - ref: trevisan-cryptography-lecture-notes
    loc: "Foreword 의 첫 문단; Lecture 1 의 첫머리, p. 1; 7.2절 Combining MAC and Encryption 의 Theorem 30 앞뒤, pp. 38–39"
    checked: original
    note: "출처는 머리말에서 자기가 쓰는 고른 암호문 공격의 정의가 표준의 정의보다 약하다고 밝힌다. 이 항목은 표준의 정의처럼 공격자가 답을 보며 원문을 고르게 한다. p. 1 은 해독하려는 암호문 하나만 빼고 모든 암호문의 복호를 받을 수 있다고 말하고, p. 39 는 앞에서 받은 암호문의 원문은 공격자가 이미 안다고 말한다. 복호 질문에 답하지 않는 경우를 정한 이 항목의 규칙과 이어진다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
응답자, 여는 단어, 공격자와 그 크기, 질문의 종류는 [[adversary-with-queries|공격자와 응답자]]의 것이고, $\approx_{s,q,\varepsilon}$은 [[computational-indistinguishability|계산으로 구별되지 않음]]의 것이다. $n, c \ge 1$과 $s, q_e, q_d \ge 0$은 정수이고 $\varepsilon \ge 0$은 실수이다.

**복호의 거절.** 원문의 집합이 $\{0, 1\}^n$이고 암호문의 집합이 $\{0, 1\}^c$인 [[symmetric-encryption-scheme|대칭 암호 체계]]에서, 이제부터 복호의 값으로 원문이 아닌 기호 $\bot$도 허락한다. 곧 $\operatorname{Dec}$은 $\mathcal{K} \times \{0, 1\}^c$에서 $\{0, 1\}^n \cup \{\bot\}$로 가는 함수이고, 복호의 정확성은 그대로 요구한다. $\operatorname{Dec}(k, y) = \bot$이면 받는 사람이 $y$를 거절했다고 한다.

**복호까지 묻는 공격.** $\beta \in \{0, 1\}$에 대하여 응답자 $\mathcal{C}_\beta$는 열쇠 $K$를 한 번, 난수를 암호화 질문마다 새로 고른다. 모두 서로 독립이고 여는 단어는 $0$이다. 질문은 두 종류이다.

- **암호화 질문** $m_0 m_1$에는 $\operatorname{Enc}(K, W, m_\beta)$로 답한다. $W$는 새 난수이다.
- **복호 질문** $y \in \{0, 1\}^c$에는, $y$가 앞의 암호화 질문에 대한 답 가운데 하나이면 $\bot$로, 아니면 $\operatorname{Dec}(K, y)$로 답한다.

복호 질문의 답은 길이 $n + 1$인 단어로 적는다. 원문 $m$은 $1m$으로, $\bot$는 $0^{n+1}$으로 적는다. 몇 번째 질문이 어느 종류인지가 미리 정해져 있고, 암호화 질문을 $q_e$번 이하, 복호 질문을 $q_d$번 이하로 하며, 크기가 $s$ 이하인 모든 공격자에 대하여 $\mathcal{C}_0$과 $\mathcal{C}_1$을 구별하는 이점이 $\varepsilon$ 이하이면, 체계가 **고른 암호문 공격**(chosen-ciphertext attack)에 **$(s, q_e, q_d, \varepsilon)$-안전하다**고 한다.

다음이 성립한다.

1. (복호 질문이 없을 때) $q_e \ge 1$이라 하자. 체계가 고른 암호문 공격에 $(s, q_e, 0, \varepsilon)$-안전한 것은 정확히 [[chosen-plaintext-security|고른 원문 공격]]에 $(s, q_e, \varepsilon)$-안전할 때이다. 따라서 $(s, q_e, q_d, \varepsilon)$-안전하면 고른 원문 공격에 $(s, q_e, \varepsilon)$-안전하다.
2. (글자 하나 뒤집기) [[encryption-from-a-pseudorandom-function|의사난수 함수로 만든 암호]]에서는 함수 $F$가 무엇이든, 암호화 질문을 한 번, 복호 질문을 한 번 하고 크기가 $1$ 이하인 공격자로서 $\mathcal{C}_0$과 $\mathcal{C}_1$을 구별하는 이점이 $1$인 것이 있다.
3. (막아 두는 까닭) $\mathcal{C}_\beta$를 고쳐 모든 복호 질문 $y$에 $\operatorname{Dec}(K, y)$로 답하게 하면, 모든 체계에서 암호화 질문을 한 번, 복호 질문을 한 번 하고 크기가 $0$인 공격자로서 $\beta = 0$과 $\beta = 1$을 구별하는 이점이 $1$인 것이 있다.
:::

:::english
Responders, opening words, adversaries and their sizes and kinds of queries are those of adversaries and responders, and $\approx_{s,q,\varepsilon}$ is that of computational indistinguishability. Let $n, c \ge 1$ and $s, q_e, q_d \ge 0$ be integers and $\varepsilon \ge 0$ a real number.

**Rejection in decryption.** In symmetric encryption schemes with set of plaintexts $\{0, 1\}^n$ and set of ciphertexts $\{0, 1\}^c$ we now also allow the symbol $\bot$, which is not a plaintext, as a value of decryption. That is, $\operatorname{Dec}$ is a function from $\mathcal{K} \times \{0, 1\}^c$ to $\{0, 1\}^n \cup \{\bot\}$, and correctness of decryption is required as before. If $\operatorname{Dec}(k, y) = \bot$, the receiver is said to reject $y$.

**The attack that also asks for decryptions.** For $\beta \in \{0, 1\}$ the responder $\mathcal{C}_\beta$ chooses the key $K$ once and coins anew for every encryption query. All these are independent and the opening word is $0$. There are two kinds of queries.

- An **encryption query** $m_0 m_1$ is answered by $\operatorname{Enc}(K, W, m_\beta)$, where $W$ is a new coin.
- A **decryption query** $y \in \{0, 1\}^c$ is answered by $\bot$ if $y$ is one of the answers to earlier encryption queries, and by $\operatorname{Dec}(K, y)$ otherwise.

The answer to a decryption query is written as a word of length $n + 1$: a plaintext $m$ is written $1m$, and $\bot$ is written $0^{n+1}$. If for every adversary of size at most $s$ for which it is fixed in advance which query is of which kind, and which makes at most $q_e$ encryption queries and at most $q_d$ decryption queries, the advantage in distinguishing $\mathcal{C}_0$ from $\mathcal{C}_1$ is at most $\varepsilon$, the scheme is called **$(s, q_e, q_d, \varepsilon)$-secure** against **chosen-ciphertext attack**.

The following hold.

1. (No decryption queries) Let $q_e \ge 1$. A scheme is $(s, q_e, 0, \varepsilon)$-secure against chosen-ciphertext attack exactly when it is $(s, q_e, \varepsilon)$-secure against chosen-plaintext attack. Hence if it is $(s, q_e, q_d, \varepsilon)$-secure, it is $(s, q_e, \varepsilon)$-secure against chosen-plaintext attack.
2. (Flipping one letter) For the encryption from a pseudorandom function, whatever the function $F$ is, there is an adversary making one encryption query and one decryption query, of size at most $1$, which distinguishes $\mathcal{C}_0$ from $\mathcal{C}_1$ with advantage $1$.
3. (Why something is forbidden) If $\mathcal{C}_\beta$ is changed so that it answers every decryption query $y$ by $\operatorname{Dec}(K, y)$, then for every scheme there is an adversary making one encryption query and one decryption query, of size $0$, which distinguishes $\beta = 0$ from $\beta = 1$ with advantage $1$.
:::

## 직관

지금까지의 공격자는 엿듣기만 했습니다. 실제의 통신에서는 가로챈 암호문을 고쳐서 보낼 수도 있습니다. 받는 사람은 그것을 복호하고 어떤 반응을 보입니다. 엉뚱한 내용에 답장을 하거나, "형식이 잘못되었다"고 알려 주거나, 다른 곳으로 넘깁니다. 이 반응에서 복호 결과의 일부가 새어 나갑니다. 무엇이 얼마나 새어 나갈지 미리 알 수 없으므로, 정의는 복호 결과를 통째로 준다고 가정합니다.

그래도 막아 두어야 할 것이 하나 있습니다. 받은 암호문을 그대로 복호해 달라고 하면 답이 바로 나옵니다((3)). 그래서 앞에서 받은 암호문의 복호에는 답하지 않습니다. 그것과 한 글자라도 다르면 답합니다.

(2)는 의사난수 함수로 만든 암호가 이 공격을 견디지 못한다는 말입니다. 이 암호는 원문에 가리개를 더하는 것이므로, 암호문의 글자를 뒤집으면 원문의 같은 자리의 글자가 뒤집힙니다. 고친 암호문은 새 암호문이니 복호해 줄 것이고, 받은 원문의 글자를 되뒤집으면 원래의 원문입니다. 내용을 숨기는 것만으로는 내용을 바꾸지 못하게 할 수 없습니다. 이 틈을 꼬리표로 메우는 것이 [[encrypt-then-mac|암호화한 뒤 꼬리표 붙이기]]입니다. 고친 암호문이 모두 거절되면 복호 질문은 쓸모가 없어집니다.

질문의 종류를 미리 정해 두는 것은 뒤의 증명에서 중계자가 구간마다 정해진 횟수만 묻도록 하기 위한 약속입니다. 종류의 순서는 아무렇게나 정해도 되고, 무엇을 물을지는 앞의 답을 보고 고릅니다. 모든 순서에 대해 같은 $\varepsilon$을 요구합니다.

## 성질의 증명

:::proof
**(1)** 복호 질문이 없으면 $\mathcal{C}_\beta$와 고른 원문 공격의 응답자 $\mathcal{L}_\beta$는 질문과 답을 적는 자리에 종류를 나타내는 글자나 무시되는 자리가 더 있는지만 다르다. 그 자리에 정해진 글자를 채우는 데는 조언의 글자를 쓰면 되므로 게이트가 들지 않는다. 따라서 한쪽의 공격자를 크기와 질문의 횟수와 이점이 같은 다른 쪽의 공격자로 바꿀 수 있다. 복호 질문을 하지 않는 공격자는 복호 질문을 $q_d$번 이하로 하므로 둘째 문장이 나온다.

**(2)** 암호문은 $\omega z$이고 $|z| = b$이며 원문의 길이도 $b$이다. 공격자는 $m_0 = 0^b$, $m_1 = 1^b$을 묻고 답 $\omega z$를 받는다. $z$의 첫 글자를 뒤집은 단어를 $z'$이라 하고 $\omega z'$을 복호 질문으로 낸다. 이것은 $\omega z$와 다르므로 답은
$$
\begin{aligned}
\operatorname{Dec}(K, \omega z') &= F_K(\omega) \oplus z' \\
&= m_\beta \oplus 10^{b-1}
\end{aligned}
$$
를 적은 단어이다. 공격자는 이 원문의 첫 글자를 낸다. $\beta = 0$이면 $1$, $\beta = 1$이면 $0$이므로 이점은 $1$이다. 게이트는 글자를 뒤집는 부정 하나뿐이다.

**(3)** 공격자는 $m_0 = 0^n$, $m_1 = 1^n$을 묻고, 답 $y$를 그대로 복호 질문으로 낸 뒤 받은 원문의 첫 글자를 낸다. 복호의 정확성에 의해 받은 원문은 $m_\beta$이고 $n \ge 1$이므로 출력은 $\beta$이다. 글자를 옮기기만 하므로 크기는 $0$이다.
:::

## 예시와 반례

:::example[조각마다 가리개를 더하는 암호에서 바라는 자리 바꾸기]
원문이 여덟 글자 $00000101$(금액 $5$)이고 암호문의 둘째 부분이 $z = 01101100$이라 합시다. 공격자는 열쇠도 가리개도 모르지만 $z$의 첫 글자를 뒤집어 $11101100$으로 보냅니다. 받는 사람은 원문 $10000101$, 곧 금액 $133$을 얻습니다. 이 공격에는 복호 질문조차 필요 없습니다. [[counter-mode-encryption|번호를 하나씩 늘리는 암호]]에서도 똑같습니다.
:::

:::counterexample[암호문을 거절하는 일이 없는 체계가 모두 깨지는 것은 아닌 예]
(2)를 보고 "거절하지 않는 체계는 안전할 수 없다"고 생각하기 쉽습니다. 원문의 길이가 $1$이고 암호문의 집합도 $\{0, 1\}$이며, 균등한 $K \in \{0, 1\}$로 $\operatorname{Enc}(K, m) = m \oplus K$, $\operatorname{Dec}(K, y) = y \oplus K$인 체계를 봅시다. $q_e = 0$이면 $\mathcal{C}_0$과 $\mathcal{C}_1$은 같은 응답자이므로, 거절하는 일이 없어도 모든 $s$와 $q_d$에서 $(s, 0, q_d, 0)$-안전합니다. $q_e = q_d = 1$이면 받은 암호문 $y$ 대신 $y \oplus 1$의 복호를 물어 이점 $1$로 깨집니다. 안전성은 허락한 질문의 횟수와 함께 말해야 뜻이 있습니다.
:::

## 확인 질문

:::check[(2)의 공격에서 $b = 1$이면 $z'$은 무엇이고 공격이 통합니까?]
$z$가 한 글자이므로 $z'$은 그 글자를 뒤집은 것입니다. 답은 $m_\beta \oplus 1$이고 공격은 그대로 통합니다.
:::

:::check[복호 질문을 먼저 하고, 거기서 낸 단어가 나중에 암호화 질문의 답으로 나왔습니다. $\mathcal{C}_\beta$는 규칙을 어긴 것입니까?]
아닙니다. 막는 것은 앞의 암호화 질문의 답을 복호하는 일뿐입니다. 단어를 먼저 복호해 둔 경우는 허락되고, 그런 우연도 이점에 들어갑니다. 무작위 난수를 쓰는 체계에서는 이런 우연의 확률이 작기를 바랍니다.
:::

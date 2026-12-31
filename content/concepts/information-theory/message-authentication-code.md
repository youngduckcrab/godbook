---
title: 메시지 인증 부호
title_en: Message Authentication Code
aliases: [메시지 인증 코드, MAC, message authentication code, 꼬리표 체계, chosen-message attack, strong unforgeability]
kind: definition
field: information-theory
msc: ["94A62", "68Q17"]
level: undergrad
summary: 열쇠를 나누어 가진 두 사람이 메시지에 꼬리표를 붙여 바뀌지 않았음을 확인하는 체계와 그 안전성을 정의한다. 공격자는 고른 메시지의 꼬리표를 여러 번 본 뒤 새 꼬리표를 위조하려 한다. 의사난수 함수의 값이 안전한 꼬리표라는 것과, 조각마다 따로 붙인 꼬리표가 깨지는 것을 증명한다.
requires: [symmetric-encryption-scheme, uniform-distribution, independent-random-variables, random-variable-and-its-distribution, properties-of-probability, boolean-circuit, adversary-with-queries, pseudorandom-function]
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "6.1절 Message Authentication, pp. 31–32, Definition 23 (p. 31), Definition 24 (p. 32); 6.2절 Construction for Short Messages, pp. 32–33, Theorem 25 (p. 32); 6.3절의 Example 26, Example 27, Example 28 (p. 33); 8.1.3절, p. 45"
    checked: original
    note: "출처의 Definition 24 는 새 메시지의 위조만 위조로 본다. 이 항목의 '안전하다'가 이것이고, '강하게 안전하다'는 아래 문헌의 것이다. (3)은 출처의 Theorem 25 를 강한 꼴로, 상수를 적어 증명한 것이다. (4)의 첫 체계는 출처의 Example 26 이고, 조각의 자리를 바꾸는 (i)의 공격도 거기에 말로 있다. '같은 메시지를 다시 보내기'는 p. 32 의 replay attack 이고, 시각을 넣어 막는다는 말도 같다. '안전하지만 강하게 안전하지는 않은 부호'처럼 꼬리표의 첫 글자를 확인하지 않는 부호가 8.1.3절에 나온다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "Message authentication codes, lec_04_pseudorandom-functions.md:216–268, #MACdef, #strongunforgability, #MACfromPRFthm"
    checked: original
    note: "새 메시지의 위조만 막는 정의와, 이미 물은 메시지의 새 꼬리표까지 막는 더 강한 정의가 있다. (1)은 #strongunforgability 에 까닭만 묻고 적어 둔 사실이다. (2)는 #MACdef 뒤의 각주(233줄)가 연습으로 남긴, 확인하는 응답자를 더 주어도 정의의 힘이 달라지지 않는다는 사실을 강한 정의에서 수로 적은 것이다. (3)은 #MACfromPRFthm 의 증명과 같은 방법이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
응답자, 여는 단어, 공격자와 그 크기, 질문은 [[adversary-with-queries|공격자와 응답자]]의 것이고, 난수와 분포를 다루는 약속은 [[symmetric-encryption-scheme|대칭 암호 체계]]의 것이다. $L, \lambda \ge 1$과 $s, q \ge 0$은 정수이고 $\varepsilon \ge 0$은 실수이다.

**메시지 인증 부호.** 메시지의 길이가 $L$이고 꼬리표의 길이가 $\lambda$인 **메시지 인증 부호**(message authentication code)는 유한집합 $\mathcal{K}$ 위의 열쇠의 분포, 유한집합 $\Omega$ 위의 난수의 분포와 두 함수
$$
\begin{aligned}
\operatorname{Tag} &: \mathcal{K} \times \Omega \times \{0, 1\}^L \to \{0, 1\}^\lambda, \\
\operatorname{Ver} &: \mathcal{K} \times \{0, 1\}^L \times \{0, 1\}^\lambda \\
&\qquad \to \{0, 1\}
\end{aligned}
$$
로 이루어지고, 모든 $k$, $\omega$, $m$에서 $\operatorname{Ver}(k, m, \operatorname{Tag}(k, \omega, m)) = 1$이다. $\operatorname{Tag}$의 값을 **꼬리표**라 한다. $|\Omega| = 1$이면 **결정적**이라 하고 $\operatorname{Tag}(k, m)$으로 쓴다.

**위조.** 응답자 $\mathcal{T}$는 열쇠 $K$와 난수 $W_1, W_2, \dots$를 서로 독립으로 고르고, 여는 단어 $0$을 낸 뒤 $i$번째 질문 $m_i \in \{0, 1\}^L$에 $t_i = \operatorname{Tag}(K, W_i, m_i)$로 답한다. 공격자가 메시지와 꼬리표를 이은 단어 $m^* t^*$를 낸다고 하자.

- $\operatorname{Ver}(K, m^*, t^*) = 1$이고 $m^*$가 $m_1, m_2, \dots$ 가운데 어느 것과도 다르면 **위조에 성공했다**고 한다.
- $\operatorname{Ver}(K, m^*, t^*) = 1$이고 $(m^*, t^*)$가 $(m_1, t_1), (m_2, t_2), \dots$ 가운데 어느 것과도 다르면 **약한 뜻의 위조에 성공했다**고 한다.

크기가 $s$ 이하이고 질문을 $q$번 이하로 하는 모든 공격자의 위조 성공 확률이 $\varepsilon$ 이하이면 **$(s, q, \varepsilon)$-안전하다**고 하고, 약한 뜻의 위조 성공 확률이 $\varepsilon$ 이하이면 **강하게 $(s, q, \varepsilon)$-안전하다**고 한다. 위조에 성공하면 약한 뜻의 위조에도 성공하므로, 강하게 안전하면 안전하다.

다음이 성립한다.

1. (다시 계산해 확인하기) 부호가 결정적이고, $\operatorname{Ver}(k, m, t) = 1$인 것이 정확히 $t = \operatorname{Tag}(k, m)$일 때라고 하자. 그러면 강하게 $(s, q, \varepsilon)$-안전한 것은 정확히 $(s, q, \varepsilon)$-안전할 때이다.
2. (여러 번 시도하기) $r \ge 1$이라 하고, 공격자가 꼬리표를 묻는 질문을 $q$번 이하, 단어 $mt$를 내어 $\operatorname{Ver}(K, m, t)$를 묻는 확인 질문을 $r$번 이하로 한다고 하자. 몇 번째 질문이 어느 종류인지는 미리 정해져 있다. 부호가 강하게
   $$
   \begin{aligned}
   \bigl(&s + (r - 1)q(5L + 5\lambda + 1), \\
   &q,\ \varepsilon\bigr)
   \end{aligned}
   $$
   -안전하면, 크기가 $s$ 이하인 이런 공격자가 답이 $1$이면서 앞서 받은 메시지와 꼬리표의 쌍이 아닌 확인 질문을 한 번이라도 할 확률은 $r\varepsilon$ 이하이다.
3. (의사난수 함수) $F : \{0, 1\}^k \times \{0, 1\}^L \to \{0, 1\}^\lambda$가 $(s + q(5L + 1) + 5\lambda + 1,\ q + 1,\ \varepsilon)$-[[pseudorandom-function|의사난수 함수]]이고 $K$가 $\{0, 1\}^k$에서 균등하면, $\operatorname{Tag}(K, m) = F_K(m)$이고 다시 계산해 확인하는 부호는 강하게 $(s, q, \varepsilon + 2^{-\lambda})$-안전하다.
4. (조각마다 붙이기) $a, b \ge 1$, $L = 2a$이고 $F_K : \{0, 1\}^a \to \{0, 1\}^b$가 열쇠마다 정해진 함수라 하자. 메시지를 길이 $a$인 두 조각 $xx'$으로 나누어 꼬리표를 정하고 다시 계산해 확인한다.
   - (i) 꼬리표가 $F_K(x)F_K(x')$이면, 질문을 한 번 하고 확률 $1$로 위조에 성공하는 크기 $0$인 공격자가 있다($\lambda = 2b$).
   - (ii) 꼬리표가 $F_K(x) \oplus F_K(x')$이면, 질문을 하지 않고 확률 $1$로 위조에 성공하는 크기 $0$인 공격자가 있다($\lambda = b$).
5. (찍기) 부호가 $(s, q, \varepsilon)$-안전하면 $\varepsilon \ge 2^{-\lambda}$이다.
:::

:::english
Responders, opening words, adversaries and their sizes and queries are those of adversaries and responders, and the conventions on coins and distributions are those of symmetric encryption schemes. Let $L, \lambda \ge 1$ and $s, q \ge 0$ be integers and $\varepsilon \ge 0$ a real number.

**Message authentication codes.** A **message authentication code** with messages of length $L$ and tags of length $\lambda$ consists of a distribution of keys on a finite set $\mathcal{K}$, a distribution of coins on a finite set $\Omega$ and two functions
$$
\begin{aligned}
\operatorname{Tag} &: \mathcal{K} \times \Omega \times \{0, 1\}^L \to \{0, 1\}^\lambda, \\
\operatorname{Ver} &: \mathcal{K} \times \{0, 1\}^L \times \{0, 1\}^\lambda \\
&\qquad \to \{0, 1\}
\end{aligned}
$$
such that $\operatorname{Ver}(k, m, \operatorname{Tag}(k, \omega, m)) = 1$ for all $k$, $\omega$, $m$. The values of $\operatorname{Tag}$ are called **tags**. If $|\Omega| = 1$ the code is called **deterministic** and we write $\operatorname{Tag}(k, m)$.

**Forgery.** The responder $\mathcal{T}$ chooses the key $K$ and coins $W_1, W_2, \dots$ independently, gives the opening word $0$, and answers the $i$-th query $m_i \in \{0, 1\}^L$ by $t_i = \operatorname{Tag}(K, W_i, m_i)$. Suppose that the adversary outputs the concatenation $m^* t^*$ of a message and a tag.

- If $\operatorname{Ver}(K, m^*, t^*) = 1$ and $m^*$ differs from all of $m_1, m_2, \dots$, the adversary is said to have **succeeded in forging**.
- If $\operatorname{Ver}(K, m^*, t^*) = 1$ and $(m^*, t^*)$ differs from all of $(m_1, t_1), (m_2, t_2), \dots$, it is said to have **succeeded in forging in the weak sense**.

If every adversary of size at most $s$ making at most $q$ queries succeeds in forging with probability at most $\varepsilon$, the code is called **$(s, q, \varepsilon)$-secure**; if it succeeds in forging in the weak sense with probability at most $\varepsilon$, the code is called **strongly $(s, q, \varepsilon)$-secure**. Success in forging implies success in forging in the weak sense, so strong security implies security.

The following hold.

1. (Verification by recomputation) Suppose that the code is deterministic and that $\operatorname{Ver}(k, m, t) = 1$ exactly when $t = \operatorname{Tag}(k, m)$. Then it is strongly $(s, q, \varepsilon)$-secure exactly when it is $(s, q, \varepsilon)$-secure.
2. (Several attempts) Let $r \ge 1$, and let an adversary make at most $q$ queries asking for tags and at most $r$ verification queries, which give a word $mt$ and ask for $\operatorname{Ver}(K, m, t)$. Which query is of which kind is fixed in advance. If the code is strongly
   $$
   \begin{aligned}
   \bigl(&s + (r - 1)q(5L + 5\lambda + 1), \\
   &q,\ \varepsilon\bigr)
   \end{aligned}
   $$
   -secure, then the probability that such an adversary of size at most $s$ ever makes a verification query whose answer is $1$ and which is not a pair of a message and a tag received before is at most $r\varepsilon$.
3. (Pseudorandom functions) If $F : \{0, 1\}^k \times \{0, 1\}^L \to \{0, 1\}^\lambda$ is an $(s + q(5L + 1) + 5\lambda + 1,\ q + 1,\ \varepsilon)$-pseudorandom function and $K$ is uniform on $\{0, 1\}^k$, then the code with $\operatorname{Tag}(K, m) = F_K(m)$ and verification by recomputation is strongly $(s, q, \varepsilon + 2^{-\lambda})$-secure.
4. (Tagging blocks separately) Let $a, b \ge 1$, $L = 2a$, and let $F_K : \{0, 1\}^a \to \{0, 1\}^b$ be a function determined by the key. Divide the message into two blocks $xx'$ of length $a$ to define the tag, and verify by recomputation.
   - (i) If the tag is $F_K(x)F_K(x')$, there is an adversary of size $0$ making one query that succeeds in forging with probability $1$ ($\lambda = 2b$).
   - (ii) If the tag is $F_K(x) \oplus F_K(x')$, there is an adversary of size $0$ making no query that succeeds in forging with probability $1$ ($\lambda = b$).
5. (Guessing) If the code is $(s, q, \varepsilon)$-secure, then $\varepsilon \ge 2^{-\lambda}$.
:::

## 직관

암호화가 내용을 숨기는 일이라면, 인증은 내용이 바뀌지 않았음을 확인하는 일입니다. 내용이 다 보여도 됩니다. 보내는 사람은 메시지에 짧은 꼬리표를 붙이고, 받는 사람은 같은 열쇠로 꼬리표가 맞는지 봅니다. 열쇠가 없는 사람은 맞는 꼬리표를 만들 수 없어야 합니다.

[[authentication-by-universal-hashing|해시족으로 하는 한 번의 인증]]은 열쇠를 한 번만 쓸 때의 이야기였고 공격자의 크기에 제한이 없었습니다. 여기서는 같은 열쇠로 여러 번 꼬리표를 붙입니다. 공격자는 바라는 메시지의 꼬리표를 받아 볼 수 있고, 그 대신 크기에 한도가 있습니다. 누구나 확인할 수 있게 한 것이 [[digital-signature-scheme|서명 체계]]입니다.

"강하게"라는 말은 이미 꼬리표를 받은 메시지에 다른 꼬리표를 붙이는 것까지 막는다는 뜻입니다. 메시지는 새롭지 않으니 해가 없어 보이지만, [[encrypt-then-mac|암호화한 뒤 꼬리표 붙이기]]에서는 이 차이가 안전과 붕괴를 가릅니다.

(3)의 까닭은 간단합니다. 균등한 무작위 함수의 값은, 다른 곳의 값을 아무리 많이 보아도 새로운 곳에서는 여전히 균등합니다. 그러니 찍는 것보다 나을 수 없고, 찍어서 맞을 확률은 $2^{-\lambda}$입니다.

(4)는 짧은 메시지에 쓰는 꼬리표를 조각마다 따로 붙이면 안 된다는 경고입니다. 조각 하나하나는 바뀌지 않았어도 순서가 바뀔 수 있습니다. 긴 메시지를 다루는 한 방법이 [[hash-then-prf-authentication|해시한 뒤 의사난수 함수로 인증하기]]입니다.

## 성질의 증명

:::proof
**(1)** 두 성공이 같은 사건임을 보이면 된다. 위조에 성공하면 약한 뜻의 위조에 성공한다. 거꾸로 약한 뜻의 위조에 성공했는데 $m^* = m_i$라 하면 $t^* = \operatorname{Tag}(K, m^*) = \operatorname{Tag}(K, m_i) = t_i$가 되어 쌍이 새롭다는 것에 어긋난다.

**(2)** 공격자를 $\mathcal{A}$라 하고 확인 질문을 꼭 $r'$번 한다고 하자($r' \le r$). $r' = 0$이면 확률은 $0$이다. $1 \le j \le r'$에 대하여 위조하는 공격자 $\mathcal{B}_j$를 만든다. $\mathcal{B}_j$는 $\mathcal{A}$를 실행하며 꼬리표를 묻는 질문은 $\mathcal{T}$에게 그대로 묻는다. $j$번째보다 앞선 확인 질문에는, 그 단어가 그때까지 받은 쌍 $m_i t_i$ 가운데 하나와 같으면 $1$, 아니면 $0$으로 답한다. $j$번째 확인 질문이 나오면 그 단어를 내고 멈춘다. 확인 질문 하나에 답하는 데는 길이 $L + \lambda$인 단어를 $q$개 이하와 견주고 논리합을 구하면 되므로, $q \ge 1$이면 크기 $5(L + \lambda)q + q - 1$ 이하로 넉넉하고, $q = 0$이면 언제나 $0$으로 답하므로 조언에 적어 둔 글자를 쓰면 된다. $\mathcal{B}_j$의 크기는 가정의 크기 이하이고 질문은 $q$번 이하이다.

답이 $1$이면서 앞서 받은 쌍이 아닌 확인 질문이 있는 경우에, 그런 첫 질문이 $j$번째 확인 질문이라 하자. 그 앞의 확인 질문은 앞서 받은 쌍이거나(이때 참값은 $1$이다) 참값이 $0$이므로 $\mathcal{B}_j$가 한 답은 모두 옳다. 따라서 $\mathcal{B}_j$는 $\mathcal{A}$와 똑같이 $j$번째 확인 질문에 이르고 약한 뜻의 위조에 성공한다. 이 사건들은 $\mathcal{B}_1, \dots, \mathcal{B}_{r'}$이 성공하는 사건의 합집합에 들어 있으므로, [[properties-of-probability|확률의 기본 성질]]의 (7)의 (i)에 의해 확률은 $r'\varepsilon \le r\varepsilon$ 이하이다.

**(3)** (1)에 의해 위조만 보면 된다. 크기가 $s$ 이하이고 질문을 $q'$번($q' \le q$) 하는 공격자 $\mathcal{A}$가 $m^* t^*$를 낸다고 하자. 공격자 $\mathcal{B}$는 $\mathcal{A}$의 질문을 그대로 묻고, 이어서 $m^*$를 물어 답이 $t^*$와 같고 $m^*$가 $m_1, \dots, m_{q'}$ 가운데 없으면 $1$, 아니면 $0$을 낸다. 답을 견주는 데 $5\lambda$, 메시지를 견주는 데 $5Lq'$이 든다. $q' \ge 1$이면 논리합에 $q' - 1$, 부정과 논리곱에 $2$가 더 들고, $q' = 0$이면 더 들지 않으므로 $\mathcal{B}$의 크기는 $s + q(5L + 1) + 5\lambda + 1$ 이하이다. 질문은 $q + 1$번 이하이다. $[F_K]$에서 $\mathcal{B}$가 $1$을 낼 확률은 $\mathcal{A}$의 위조 성공 확률이다.

$[\rho]$에서 $\mathcal{B}$가 $1$을 낼 확률을 어림한다. $\mathcal{A}$가 받을 답의 열 $(y_1, \dots, y_{q'})$을 정하면 $m_1, \dots, m_{q'}$과 $m^*$, $t^*$가 정해진다. $m^*$가 $m_1, \dots, m_{q'}$ 가운데 없으면, 의사난수 함수의 (1)에 의해 $\rho(m^*)$는 $\rho(m_1), \dots, \rho(m_{q'})$의 묶음과 독립이고 균등하다. 따라서 답이 정한 열과 같고 $\rho(m^*) = t^*$일 확률은 답이 정한 열과 같을 확률의 $2^{-\lambda}$배이다. 모든 답의 열에서 더하면 $\mathcal{B}$가 $1$을 낼 확률은 $2^{-\lambda}$ 이하이다. 가정에서 $\mathcal{A}$의 위조 성공 확률은 $\varepsilon + 2^{-\lambda}$ 이하이다.

**(4)** (i) $0^a 1^a$를 물어 답 $yy'$($|y| = |y'| = b$)을 받고, 메시지 $1^a 0^a$와 꼬리표 $y'y$를 낸다. $y = F_K(0^a)$, $y' = F_K(1^a)$이므로 꼬리표가 맞고, $a \ge 1$이므로 메시지는 묻지 않은 것이다. 정해 둔 단어는 조언에 있고 답은 자리만 바꾸므로 크기는 $0$이다. (ii) 메시지 $0^a 0^a$의 꼬리표는 $F_K(0^a) \oplus F_K(0^a) = 0^b$이므로 메시지 $0^a 0^a$와 꼬리표 $0^b$을 조언에 적어 두고 낸다.

**(5)** 메시지 $m$을 하나 정하자. 꼬리표 $\operatorname{Tag}(K, W_1, m)$의 값은 $2^\lambda$개 이하이고 확률을 모두 더하면 $1$이므로, 확률이 $2^{-\lambda}$ 이상인 값 $t$가 있다. $mt$를 조언에 적어 두고 질문 없이 내는 크기 $0$인 공격자는 $\operatorname{Tag}(K, W_1, m) = t$이면 위조에 성공한다.
:::

## 예시와 반례

:::example[(3)의 수]
$L = 128$, $\lambda = 128$, $q = 1000$이면 (3)에서 더 드는 크기는 $1000 \cdot 641 + 641 = 641641$입니다. 꼬리표의 길이가 $\lambda = 10$이면 의사난수 함수가 아무리 좋아도 (3)과 (5)에 의해 위조 확률의 한계는 $1/1024$보다 작아질 수 없습니다.
:::

:::counterexample[안전하지만 강하게 안전하지는 않은 부호]
(3)의 부호를 고쳐, 꼬리표 앞에 글자 $0$을 하나 붙이고 확인할 때는 첫 글자를 보지 않기로 합시다. 새 메시지의 위조는 여전히 어렵습니다. 그런데 메시지 하나의 꼬리표 $0t$를 받아 $1t$로 고치면 같은 메시지의 다른 맞는 꼬리표가 됩니다. 그래서 $q \ge 1$이고 $\varepsilon < 1$이면 강하게 안전하지 않습니다. 확인하는 방법이 "다시 계산해 견주기"가 아니어서 (1)을 쓸 수 없습니다.
:::

:::counterexample[같은 메시지를 다시 보내기]
공격자가 "만 원을 보내라"는 메시지와 꼬리표를 엿듣고 그대로 한 번 더 보내면 확인을 통과합니다. 두 정의 모두 이것을 위조로 보지 않습니다. 이런 일은 메시지에 번호나 시각을 넣어 막아야 합니다.
:::

## 확인 질문

:::check[(4)의 (ii)의 부호에서 $L = 2a$ 대신 조각이 하나뿐이면($L = a$) 공격이 통합니까?]
통하지 않습니다. 조각이 하나이면 꼬리표가 $F_K(x)$이므로 (3)의 부호입니다. 공격은 같은 조각 두 개의 값이 서로 지워지는 것을 썼습니다.
:::

:::check[(2)에서 $r = 1$이면 더 드는 크기는 얼마입니까? 왜 그렇습니까?]
$0$입니다. 첫 확인 질문을 그대로 위조로 내면 되므로 흉내 낼 확인 질문이 없습니다.
:::

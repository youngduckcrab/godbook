---
title: 암호화한 뒤 꼬리표 붙이기
title_en: Encrypt-then-MAC
aliases: [암호화 후 인증, 인증 암호, 인증된 암호화, encrypt-then-MAC, encrypt-then-authenticate, authenticated encryption, Encrypt-then-MAC]
kind: theorem
field: information-theory
msc: ["94A60", "94A62", "68Q17"]
level: undergrad
summary: 고른 원문 공격에 안전한 암호의 암호문에 강하게 안전한 꼬리표를 붙이고 꼬리표가 틀리면 거절하면, 고른 암호문 공격에 안전한 암호가 된다. 꼬리표를 원문에 먼저 붙이고 암호화하거나 약한 부호를 쓰면 이 결론이 성립하지 않을 수 있음을 공격으로 보인다.
requires: [symmetric-encryption-scheme, uniform-distribution, independent-random-variables, random-variable-and-its-distribution, properties-of-probability, triangle-inequality, boolean-circuit, adversary-with-queries, computational-indistinguishability, chosen-plaintext-security, message-authentication-code, chosen-ciphertext-security]
proof: full
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "7.2절 Combining MAC and Encryption, pp. 38–41, Theorem 30 (p. 39); 8.1절 Combining Encryption and Authentication, pp. 43–45"
    checked: original
    note: "Theorem 30 은 암호가 (t, ε)-안전하고 부호가 (t, ε/t)-안전할 때 3ε 의 어림을 얻는다. 꼬리표의 부호는 새 메시지의 위조만 막는 것(Definition 24)을 가정한다. 이 항목은 앞에서 받은 암호문과 한 글자만 달라도 복호해 주는 공격을 쓰므로 강하게 안전한 부호를 가정하고, 두 가정의 ε 을 따로 둔다. 까닭은 (3)이다. 원문에 꼬리표를 붙여 암호화하는 차례가 깨지는 것은 출처의 8.1.3절에도 있다. 출처는 꼬리표의 한 글자를 확인하지 않는 부호를 쓰고, (2)는 암호문의 한 글자를 보지 않는 암호를 써서 부호가 무엇이든 깨지게 했다. (3)의 부호가 8.1.3절의 부호와 같은 모양이다. '원문의 꼬리표를 암호문 옆에 그대로 붙이기'는 8.1.2절의 Encrypt-And-Authenticate 이고, 꼬리표가 결정적이면 두 번의 암호화에서 이미 안전하지 않다는 말이 거기 있다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "Constructing CCA secure encryption, lec_06_CCA.md:142–228, #CCAfromCPAMACthm"
    checked: original
    note: "출처는 다시 계산해 확인하는 부호를 가정한다. 이때는 안전한 것과 강하게 안전한 것이 같다(메시지 인증 부호의 (1)). 증명의 생각, 곧 복호 질문이 쓸모없다는 것을 보이는 것은 같다. 출처의 증명도 몇 번째 복호 질문이 위조인지 추측하는 경우와 복호 질문에 모두 거절로 답하는 경우로 나뉜다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
$n, c, \lambda \ge 1$, $q_e \ge 1$과 $s, q_d, r_E, r_T \ge 0$은 정수이고 $\varepsilon_1, \varepsilon_2 \ge 0$은 실수이다. $(\operatorname{Enc}, \operatorname{Dec})$은 원문의 집합이 $\{0, 1\}^n$, 암호문의 집합이 $\{0, 1\}^c$인 [[symmetric-encryption-scheme|대칭 암호 체계]]이고, $(\operatorname{Tag}, \operatorname{Ver})$는 메시지의 길이가 $c$, 꼬리표의 길이가 $\lambda$인 [[message-authentication-code|메시지 인증 부호]]이다. 열쇠와 난수의 값을 정하면, 원문을 암호문으로 보내는 함수는 크기 $r_E$ 이하인 회로로, 메시지를 꼬리표로 보내는 함수는 크기 $r_T$ 이하인 회로로 계산된다고 하자.

**암호화한 뒤 꼬리표 붙이기.** 두 체계의 열쇠 $K$, $K'$을 서로 독립으로 고르고 난수 $W$, $W'$도 따로 고른다. 원문 $m$의 암호문은
$$
\begin{aligned}
y &= \operatorname{Enc}(K, W, m), \\
t &= \operatorname{Tag}(K', W', y)
\end{aligned}
$$
를 이은 단어 $yt$이다. 단어 $yt$($|y| = c$, $|t| = \lambda$)의 복호는 $\operatorname{Ver}(K', y, t) = 1$이면 $\operatorname{Dec}(K, y)$이고 아니면 $\bot$이다.

1. (안전성) $(\operatorname{Enc}, \operatorname{Dec})$이 [[chosen-plaintext-security|고른 원문 공격]]에 $(s + q_e r_T, q_e, \varepsilon_1)$-안전하고, $(\operatorname{Tag}, \operatorname{Ver})$가 강하게 $(s + q_e r_E, q_e, \varepsilon_2)$-안전하면, 위의 체계는 [[chosen-ciphertext-security|고른 암호문 공격]]에
   $$
   (s,\ q_e,\ q_d,\ \varepsilon_1 + 2q_d\varepsilon_2)
   $$
   -안전하다.
2. (차례를 바꾸면) $(\operatorname{Enc}_1, \operatorname{Dec}_1)$이 원문의 길이가 $n + \lambda$이고 고른 원문 공격에 $(s, q_e, \varepsilon_1)$-안전한 체계이면, $\operatorname{Enc}_1$의 암호문 앞에 글자 $0$을 붙이고 복호할 때는 첫 글자를 보지 않는 체계 $(\operatorname{Enc}_2, \operatorname{Dec}_2)$도 고른 원문 공격에 $(s, q_e, \varepsilon_1)$-안전하다. 그런데 메시지의 길이가 $n$이고 꼬리표의 길이가 $\lambda$인 어떤 부호를 쓰더라도, 원문 $m$에 꼬리표 $t$를 붙인 $mt$를 $\operatorname{Enc}_2$로 암호화하고 복호한 뒤 꼬리표가 틀리면 $\bot$를 내는 체계에는, 암호화 질문 한 번과 복호 질문 한 번으로 고른 암호문 공격에서 이점 $1$을 얻는 크기 $0$인 공격자가 있다.
3. (강하게 안전하지 않은 부호) $(\operatorname{Tag}, \operatorname{Ver})$의 꼬리표 앞에 글자 $0$을 붙이고 확인할 때는 첫 글자를 보지 않는 부호를 $(\operatorname{Tag}_2, \operatorname{Ver}_2)$라 하자. $(\operatorname{Tag}, \operatorname{Ver})$가 $(s, q_e, \varepsilon_2)$-안전하면 이것도 $(s, q_e, \varepsilon_2)$-안전하다. 그런데 암호화한 뒤 이 부호의 꼬리표를 붙인 체계에는, 암호화 질문 한 번과 복호 질문 한 번으로 고른 암호문 공격에서 이점 $1$을 얻는 크기 $0$인 공격자가 있다.
:::

:::english
Let $n, c, \lambda \ge 1$, $q_e \ge 1$ and $s, q_d, r_E, r_T \ge 0$ be integers and $\varepsilon_1, \varepsilon_2 \ge 0$ real numbers. Let $(\operatorname{Enc}, \operatorname{Dec})$ be a symmetric encryption scheme with set of plaintexts $\{0, 1\}^n$ and set of ciphertexts $\{0, 1\}^c$, and let $(\operatorname{Tag}, \operatorname{Ver})$ be a message authentication code with messages of length $c$ and tags of length $\lambda$. Suppose that, once the values of the key and the coins are fixed, the function sending plaintexts to ciphertexts is computed by a circuit of size at most $r_E$ and the function sending messages to tags by a circuit of size at most $r_T$.

**Encrypt-then-MAC.** Choose the keys $K$, $K'$ of the two schemes independently and choose their coins $W$, $W'$ separately. The ciphertext of a plaintext $m$ is the concatenation $yt$ of
$$
\begin{aligned}
y &= \operatorname{Enc}(K, W, m), \\
t &= \operatorname{Tag}(K', W', y).
\end{aligned}
$$
The decryption of a word $yt$ ($|y| = c$, $|t| = \lambda$) is $\operatorname{Dec}(K, y)$ if $\operatorname{Ver}(K', y, t) = 1$ and $\bot$ otherwise.

1. (Security) If $(\operatorname{Enc}, \operatorname{Dec})$ is $(s + q_e r_T, q_e, \varepsilon_1)$-secure against chosen-plaintext attack and $(\operatorname{Tag}, \operatorname{Ver})$ is strongly $(s + q_e r_E, q_e, \varepsilon_2)$-secure, then the above scheme is
   $$
   (s,\ q_e,\ q_d,\ \varepsilon_1 + 2q_d\varepsilon_2)
   $$
   -secure against chosen-ciphertext attack.
2. (The other order) If $(\operatorname{Enc}_1, \operatorname{Dec}_1)$ is a scheme with plaintexts of length $n + \lambda$ that is $(s, q_e, \varepsilon_1)$-secure against chosen-plaintext attack, then the scheme $(\operatorname{Enc}_2, \operatorname{Dec}_2)$ that puts the letter $0$ before the ciphertexts of $\operatorname{Enc}_1$ and ignores the first letter in decryption is also $(s, q_e, \varepsilon_1)$-secure against chosen-plaintext attack. But whatever code with messages of length $n$ and tags of length $\lambda$ is used, for the scheme that encrypts by $\operatorname{Enc}_2$ the word $mt$ obtained by attaching the tag $t$ to the plaintext $m$, and that after decrypting gives $\bot$ if the tag is wrong, there is an adversary of size $0$ which obtains advantage $1$ in the chosen-ciphertext attack with one encryption query and one decryption query.
3. (Codes that are not strongly secure) Let $(\operatorname{Tag}_2, \operatorname{Ver}_2)$ be the code that puts the letter $0$ before the tags of $(\operatorname{Tag}, \operatorname{Ver})$ and ignores the first letter in verification. If $(\operatorname{Tag}, \operatorname{Ver})$ is $(s, q_e, \varepsilon_2)$-secure, so is this code. But for the scheme that encrypts and then attaches the tag of this code there is an adversary of size $0$ which obtains advantage $1$ in the chosen-ciphertext attack with one encryption query and one decryption query.
:::

## 직관

고른 암호문 공격이 무서운 까닭은 공격자가 암호문을 조금 고쳐 복호 결과를 얻기 때문입니다. 그렇다면 고친 암호문이 모두 거절되게 하면 됩니다. 암호문 전체에 꼬리표를 붙이고, 꼬리표가 틀리면 복호를 시작하지도 않습니다. 공격자가 할 수 있는 복호 질문은 두 가지뿐입니다. 앞에서 받은 암호문을 그대로 내면 규칙에 따라 $\bot$이고, 새 단어를 내면 꼬리표를 위조하지 못하는 한 역시 $\bot$입니다. 답이 언제나 $\bot$이면 질문은 쓸모가 없고, 공격은 고른 원문 공격과 같아집니다.

(1)의 $\varepsilon_1$은 원래 암호의 몫이고, $2q_d\varepsilon_2$는 복호 질문 하나하나가 위조에 성공할 확률입니다. $2$가 곱해진 것은 왼쪽 원문을 암호화하는 세계와 오른쪽 원문을 암호화하는 세계에서 한 번씩 답을 $\bot$로 바꾸기 때문입니다.

(2)와 (3)은 이 논법의 두 곳이 모두 필요하다는 것을 보여 줍니다. 원문에만 꼬리표를 붙이면, 암호문을 고쳤는데 원문과 꼬리표는 그대로인 경우를 잡아내지 못합니다. 꼬리표를 암호문에 붙이더라도 꼬리표 자체를 다른 맞는 꼬리표로 고칠 수 있으면, 그것도 "새 암호문"입니다. 두 공격은 모두 아무 뜻이 없는 글자 하나를 뒤집습니다.

열쇠 $K$와 $K'$을 따로 고르는 것도 증명에 쓰입니다. 위조하는 공격자는 $K$를 스스로 골라 암호화를 흉내 내고, 암호를 공격하는 쪽은 $K'$을 스스로 골라 꼬리표를 흉내 냅니다.

## 증명

:::idea
복호 질문의 답을 모두 $\bot$로 바꾼다. 바꾼 것이 드러나려면 공격자가 새 꼬리표를 위조해야 한다. 바꾼 뒤에는 복호 질문이 없는 것과 같다.
:::

:::hint
모든 복호 질문에 $\bot$로 답하는 세계에서 공격자를 실행하자. 원래의 세계와 처음으로 달라지는 복호 질문은 어떤 단어인가?
:::

:::hint
그 단어를 위조로 내려면 암호화 질문에 스스로 답해야 한다. 꼬리표만 물을 수 있는 공격자가 무엇을 미리 정해 두면 되는가?
:::

:::proof
꼬리표는 언제나 확인을 통과하고 쓰인 암호에서 복호의 정확성이 성립하므로, (1), (2), (3)에서 만든 체계는 모두 복호의 정확성을 만족한다.

**(1)** $\mathcal{C}_\beta$를 이 체계에 대한 고른 암호문 공격의 응답자라 하고, 암호화 질문에는 $\mathcal{C}_\beta$와 똑같이 답하고 모든 복호 질문에는 $\bot$로 답하는 응답자를 $\mathcal{C}'_\beta$라 하자. 둘의 확률공간은 같다. $\mathcal{A}$를 크기가 $s$ 이하이고 암호화 질문을 $q_e$번 이하, 복호 질문을 $q_d$번 이하로 하며 질문의 종류가 미리 정해진 공격자라 하자.

*복호의 답을 바꾸기.* $\mathcal{A}$를 $\mathcal{C}'_\beta$에서 실행하자. 복호 질문 $yt$에 대한 두 응답자의 답이 다르면, $yt$는 앞의 암호화 질문의 답이 아니고 $\operatorname{Ver}(K', y, t) = 1$이다. 이런 복호 질문이 있다는 사건을 $B$라 하면 [[adversary-with-queries|공격자와 응답자]]의 (7)에 의해
$$
\begin{aligned}
&\bigl|P(\mathcal{A}^{\mathcal{C}_\beta} = 1) - P(\mathcal{A}^{\mathcal{C}'_\beta} = 1)\bigr| \\
&\quad \le P(B)
\end{aligned}
$$
이다.

$j$번째 복호 질문이 이런 질문일 확률을 어림한다. $(\operatorname{Tag}, \operatorname{Ver})$를 위조하는 공격자 $\mathcal{B}_j$는 $K$와 암호화의 난수를 스스로 고르고 $\mathcal{A}$를 실행한다. 암호화 질문 $m_0 m_1$에는 $y = \operatorname{Enc}(K, W, m_\beta)$를 구하고 $y$의 꼬리표 $t$를 물어 $yt$로 답한다. $j$번째보다 앞선 복호 질문에는 조언에 적어 둔 $\bot$로 답하고, $j$번째 복호 질문이 나오면 그 단어를 내고 멈춘다. $K$와 난수의 값을 정할 때마다 크기는 $s + q_e r_E$ 이하이고 질문은 $q_e$번 이하이다. $\mathcal{A}$가 보는 답은 $\mathcal{C}'_\beta$에서와 같은 분포를 가지므로, $j$번째 복호 질문 $yt$가 확인을 통과하면서 앞의 답이 아닐 확률은 무작위 공격자 $\mathcal{B}_j$의 약한 뜻의 위조 성공 확률이다. 이것은 공격자와 응답자의 (1)의 (i)에 의해, 난수를 어떤 값으로 고정한 공격자의 성공 확률 이하이고 따라서 $\varepsilon_2$ 이하이다. [[properties-of-probability|확률의 기본 성질]]의 (7)의 (i)에 의해 $P(B) \le q_d\varepsilon_2$이다.

*복호 질문이 없는 것과 같다.* $\mathcal{A}$와 $\mathcal{C}'_\beta$ 사이의 답을 고른 원문 공격의 응답자 $\mathcal{L}_\beta$에게 물어 만드는 중계자를 생각한다. 중계자는 $K'$과 꼬리표의 난수를 스스로 고르고, 암호화 질문은 그대로 전해 $y$를 받은 뒤 $t = \operatorname{Tag}(K', W', y)$를 구해 $yt$로 답하며, 복호 질문에는 묻지 않고 $\bot$로 답한다. 질문의 종류가 미리 정해져 있으므로 구간마다 묻는 횟수도 정해져 있다. 크기는 $q_e r_T$ 이하이고 질문은 $q_e$번 이하이다. 공격자와 응답자의 (2)로 $\mathcal{A}$와 이으면, 가정에 의해 $\mathcal{C}'_0$과 $\mathcal{C}'_1$을 구별하는 $\mathcal{A}$의 이점은 $\varepsilon_1$ 이하이다. (난수를 고정한 값마다 이 어림이 성립하고, 이점은 그 평균의 절댓값 이하이다.)

$\mathcal{C}_0$, $\mathcal{C}'_0$, $\mathcal{C}'_1$, $\mathcal{C}_1$을 차례로 견주면 [[triangle-inequality|삼각 부등식]]에 의해 $\mathcal{A}$의 이점은 $q_d\varepsilon_2 + \varepsilon_1 + q_d\varepsilon_2$ 이하이다.

**(2)** $(\operatorname{Enc}_2, \operatorname{Dec}_2)$의 고른 원문 공격의 답은 $\operatorname{Enc}_1$의 답 앞에 정해진 글자 $0$을 붙인 것이므로, 조언의 글자를 쓰는 크기 $0$인 중계자로 만들 수 있다. [[computational-indistinguishability|계산으로 구별되지 않음]]의 (2)의 (ii)에 의해 첫 주장이 성립한다.

공격자는 $m_0 = 0^n$, $m_1 = 1^n$으로 암호화 질문을 하고 답 $0y$를 받아 $1y$를 복호 질문으로 낸다. $\operatorname{Dec}_2$는 첫 글자를 보지 않으므로 복호하면 원래의 $m_\beta t$가 나오고, 꼬리표가 맞으므로 거절되지 않는다. $1y$는 앞의 답 $0y$와 다르므로 답은 $m_\beta$를 적은 단어이다. 그 첫 글자 $\beta$를 낸다. 첫 글자를 $1$로 바꾸는 데는 조언의 글자를 쓰므로 크기는 $0$이다.

**(3)** 새 부호를 위조하는 공격자가 있으면, 받은 꼬리표 앞에 $0$을 붙여 전하고 마지막에 낸 꼬리표의 첫 글자를 버려 원래 부호를 같은 확률로 위조할 수 있다. 크기는 늘지 않는다. 새 메시지라는 조건은 그대로이다. 따라서 첫 주장이 성립한다.

공격자는 $m_0 = 0^n$, $m_1 = 1^n$으로 암호화 질문을 하고 답 $y0t$를 받아 $y1t$를 복호 질문으로 낸다. 확인할 때 첫 글자를 보지 않으므로 통과하고, 앞의 답과 다른 단어이므로 답은 $\operatorname{Dec}(K, y) = m_\beta$를 적은 단어이다. 그 첫 글자를 낸다.
:::

## 예시와 반례

:::example[의사난수 함수 두 개로 만든 체계]
[[encryption-from-a-pseudorandom-function|의사난수 함수로 만든 암호]]의 암호문은 길이가 $a + b$입니다. 여기에 입력의 길이가 $a + b$이고 출력의 길이가 $\lambda$인 다른 의사난수 함수의 값을 꼬리표로 붙입시다. 두 함수의 이점이 알맞은 크기에서 각각 $\varepsilon$, $\varepsilon'$ 이하이면 $\varepsilon_1 = 2\varepsilon + q_e(q_e - 1)/2^{a+1}$, $\varepsilon_2 = \varepsilon' + 2^{-\lambda}$이므로 (1)의 이점은
$$
\begin{aligned}
&2\varepsilon + \frac{q_e(q_e - 1)}{2^{a+1}} \\
&\quad + 2q_d(\varepsilon' + 2^{-\lambda})
\end{aligned}
$$
이하입니다. 그런 함수가 있다는 것은 여전히 가정입니다.
:::

:::counterexample[원문의 꼬리표를 암호문 옆에 그대로 붙이기]
$\operatorname{Enc}(K, W, m)$ 옆에 원문의 꼬리표 $\operatorname{Tag}(K', m)$을 붙이는 방법은 더 나쁩니다. 꼬리표가 결정적이면 같은 원문의 꼬리표가 같으므로, 서로 다른 $m$, $m'$으로 $mm$과 $mm'$을 차례로 물어 두 꼬리표를 견주기만 하면 됩니다. $\beta = 0$이면 언제나 같고, $\beta = 1$이면 부호가 $(0, 1, \varepsilon_2)$-안전할 때 같을 확률이 $\varepsilon_2$ 이하입니다(같다면 $m$의 꼬리표를 $m'$에 붙이는 위조가 성공합니다). 그래서 크기가 $5\lambda$ 이하인 공격자가 복호 질문 없이도 얻는 이점이 $1 - \varepsilon_2$ 이상입니다. 원래 암호가 아무리 좋아도 고른 원문 공격에 대한 안전성마저 잃습니다.
:::

## 확인 질문

:::check[$q_d = 0$이면 (1)은 무엇을 말합니까?]
꼬리표를 붙인 체계가 고른 원문 공격에 $(s, q_e, \varepsilon_1)$-안전하다는 말입니다. 꼬리표의 안전성은 어림에 들어오지 않습니다. 꼬리표는 암호문만 보고 만들었으므로, 원문에 대해 암호문보다 더 알려 주는 것이 없기 때문입니다.
:::

:::check[(2)의 체계에서 암호화한 결과에 다시 강하게 안전한 꼬리표를 붙이면 (2)의 공격은 어떻게 됩니까?]
막힙니다. 첫 글자까지 포함한 암호문 전체에 꼬리표가 붙으므로, 첫 글자를 뒤집으면 꼬리표를 새로 위조해야 합니다. 뜻이 없는 글자라도 꼬리표가 덮어야 합니다.
:::

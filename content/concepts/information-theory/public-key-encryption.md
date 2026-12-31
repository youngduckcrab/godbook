---
title: 공개 열쇠 암호 체계
title_en: Public-Key Encryption Scheme
aliases: [공개키 암호, 공개 열쇠 암호, 비대칭 암호, public-key encryption, public-key cryptosystem, asymmetric encryption]
kind: definition
field: information-theory
msc: ["94A60", "68Q17"]
level: undergrad
summary: 누구에게나 알리는 열쇠로 암호화하고 혼자 간직하는 열쇠로 복호하는 체계와, 공개 열쇠를 본 공격자가 고른 두 원문 가운데 어느 것의 암호문인지 구별하지 못한다는 안전성을 정의한다. 한 번 물을 때의 안전성에서 여러 번 물을 때의 안전성이 나오고, 무작위가 없는 암호화와 크기의 제한이 없는 공격자에 대해서는 안전할 수 없음을 증명한다.
requires: [function, discrete-probability-space, uniform-distribution, product-probability-space, random-variable-and-its-distribution, properties-of-probability, law-of-total-probability, triangle-inequality, boolean-circuit, adversary-with-queries]
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "13.2절 Public Key Encryption, pp. 86–87, Definition 57 (p. 86), Exercise 15 (p. 87); 13.3절 Definitions of Security, pp. 87–88; 13.6절, p. 91; 14.2절, p. 96; 14.3절, p. 98"
    checked: original
    note: "출처의 Definition 57 은 원문 두 개를 미리 정해 두고, 공개 열쇠를 받은 알고리즘이 두 암호문을 구별하는 확률의 차를 어림한다. 이 항목은 공개 열쇠를 본 다음에 원문을 고르게 한다. 출처는 13.3절에서 이 차이를 말로 다룬다. 출처는 여러 번 물을 때의 정의와 한 번에서 여러 번으로 가는 어림을 Exercise 15 로 남기고, 이 항목은 (1)로 증명한다. '곱셈 표기로 쓴 엘가말 암호'는 13.6절의 암호이다. 암호화가 결정적이면 안전하지 않다는 말은 RSA 를 두고 p. 96 에 있고, 긴 원문을 글자마다 따로 암호화한다는 말은 p. 98 에 있다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "Public Key Encryptions: Definition, lec_10_public_key_intro.md:100–142, #pubkeydef, #cpasecpubkeydef"
    checked: original
    note: "출처도 공개 열쇠를 공격자에게 주고, 공격자가 두 원문을 고르게 한다. 출처는 맞힐 확률이 1/2 에 가깝다는 꼴로 적고, 이 항목은 두 경우의 확률의 차로 적는다. 공개 열쇠가 있으므로 암호문을 묻는 응답자를 따로 주지 않아도 된다는 말(138–140줄)이 (1)의 까닭과 같다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
회로와 그 크기는 [[boolean-circuit|불 회로]]의 것이고, 공격자, 응답자, 여는 단어, 질문, 유한 확률공간, 크기는 [[adversary-with-queries|공격자와 응답자]]의 것이다. $\kappa, n, c \ge 1$은 정수이다.

**체계.** **공개 열쇠 암호 체계**(public-key encryption scheme)는 다음으로 이루어진다.

- 공집합이 아닌 집합 $\mathcal{M} \subseteq \{0, 1\}^n$. 그 원소를 **원문**이라 한다.
- 유한 확률공간과 그 위의 함수 $(K, S)$. $K$는 $\{0, 1\}^\kappa$에, $S$는 어떤 유한집합에 값을 갖는다. $K$를 **공개 열쇠**, $S$를 **비밀 열쇠**라 하고, $P(K = k, S = t) > 0$인 $(k, t)$를 **열쇠 쌍**이라 한다.
- 유한 확률공간 $\mathcal{E}$. 그 원소를 암호화의 **난수**이라 한다.
- 암호화 함수 $\operatorname{Enc}$와 복호 함수 $\operatorname{Dec}$. 열쇠 쌍 $(k, t)$, 난수 $\rho \in \mathcal{E}$, 원문 $m$마다 **암호문** $\operatorname{Enc}(k, \rho, m) \in \{0, 1\}^c$이 정해지고
  $$
  \operatorname{Dec}(t, \operatorname{Enc}(k, \rho, m)) = m
  $$
  이다.

**고른 원문 공격.** $b \in \{0, 1\}$이고 $q \ge 1$이라 하자. 응답자 $\mathcal{L}_b$는 먼저 $(K, S)$와, 이것과 독립이고 서로 독립인 난수 $\rho_1, \dots, \rho_q$를 고른다. 여는 단어는 $K$이고, $i$번째 질문이 두 원문 $m_0$, $m_1$을 이은 단어 $m_0 m_1$이면 답은 $\operatorname{Enc}(K, \rho_i, m_b)$이다. 질문이 두 원문을 이은 단어가 아니면 답은 $0$만으로 된 단어로 정한다. 받는 단어가 무엇이든 모든 질문이 두 원문을 이은 단어인 공격자를 **원문만 묻는 공격자**라 한다. $\mathcal{M} = \{0, 1\}^n$이면 모든 공격자가 그렇다. 출력의 길이가 $1$인 공격자 $\mathcal{A}$에 대하여
$$
\bigl| P(\mathcal{A}^{\mathcal{L}_1} = 1) - P(\mathcal{A}^{\mathcal{L}_0} = 1) \bigr|
$$
을 $\mathcal{A}$의 **이점**(advantage)이라 한다. 원문만 묻고 크기가 $s$ 이하이며 질문을 $q$번 하는 모든 공격자의 이점이 $\varepsilon$ 이하이면 체계가 고른 원문 공격에 **$(s, q, \varepsilon)$-안전하다**고 한다. $s \ge 0$은 정수, $\varepsilon \ge 0$은 실수이다.

$r \ge 0$이 정수이고, 난수 $\rho \in \mathcal{E}$마다 크기가 $r$ 이하인 회로로서 모든 공개 열쇠 $k$($P(K = k) > 0$)와 원문 $m$에서 $km$을 받아 $\operatorname{Enc}(k, \rho, m)$을 내는 것이 있으면, **암호화의 크기가 $r$ 이하**라고 한다. 다음이 성립한다.

1. (한 번에서 여러 번으로) 암호화의 크기가 $r$ 이하이고 체계가 $(s + (q - 1)r, 1, \varepsilon)$-안전하면 $(s, q, q\varepsilon)$-안전하다.
2. (난수가 없는 암호화) 원문이 두 개 이상이고 $\operatorname{Enc}(k, \rho, m)$이 $\rho$에 상관없이 $k$와 $m$으로 정해지며 암호화의 크기가 $r$ 이하라 하자. 원문만 묻고 크기가 $r + 5c$ 이하이며 질문을 한 번 하는 공격자로서 이점이 $1$인 것이 있다.
3. (크기를 제한하지 않으면) 원문이 두 개 이상이면, 원문만 묻고 크기가 $5 \cdot 2^{\kappa + c} - 4$ 이하이며 질문을 한 번 하는 공격자로서 이점이 $1$인 것이 있다.
4. (나누어 보내기) $\mathcal{M} = \{0, 1\}^n$이고 $\ell \ge 1$이라 하자. 원문 $m_1 m_2 \cdots m_\ell$($m_j \in \{0, 1\}^n$)의 암호문을 서로 독립인 난수 $\ell$개로 만든 $\operatorname{Enc}(k, \rho_1, m_1) \cdots \operatorname{Enc}(k, \rho_\ell, m_\ell)$로 하고 조각마다 복호하는 것은 원문의 집합이 $\{0, 1\}^{\ell n}$인 공개 열쇠 암호 체계이다. 처음 체계가 $(s, q\ell, \varepsilon)$-안전하면 이 체계는 $(s, q, \varepsilon)$-안전하다.
:::

:::english
Circuits and their sizes are those of Boolean circuits; adversaries, responders, opening words, queries, finite probability spaces and sizes are those of adversaries and responders. Let $\kappa, n, c \ge 1$ be integers.

**The scheme.** A **public-key encryption scheme** consists of the following.

- A nonempty set $\mathcal{M} \subseteq \{0, 1\}^n$, whose elements are called **plaintexts**.
- A finite probability space and functions $(K, S)$ on it, where $K$ takes values in $\{0, 1\}^\kappa$ and $S$ in some finite set. $K$ is called the **public key** and $S$ the **secret key**, and a pair $(k, t)$ with $P(K = k, S = t) > 0$ is called a **key pair**.
- A finite probability space $\mathcal{E}$, whose elements are called the **coins** of the encryption.
- An encryption function $\operatorname{Enc}$ and a decryption function $\operatorname{Dec}$. For every key pair $(k, t)$, coins $\rho \in \mathcal{E}$ and plaintext $m$ a **ciphertext** $\operatorname{Enc}(k, \rho, m) \in \{0, 1\}^c$ is determined, and
  $$
  \operatorname{Dec}(t, \operatorname{Enc}(k, \rho, m)) = m.
  $$

**Chosen-plaintext attack.** Let $b \in \{0, 1\}$ and $q \ge 1$. The responder $\mathcal{L}_b$ first chooses $(K, S)$ and coins $\rho_1, \dots, \rho_q$ that are independent of it and of each other. Its opening word is $K$, and if the $i$-th query is the concatenation $m_0 m_1$ of two plaintexts $m_0$, $m_1$, the answer is $\operatorname{Enc}(K, \rho_i, m_b)$. If a query is not a concatenation of two plaintexts, the answer is defined to be the word consisting of $0$s only. An adversary all of whose queries are concatenations of two plaintexts, whatever words it receives, is called an **adversary asking only plaintexts**. If $\mathcal{M} = \{0, 1\}^n$, every adversary is one. For an adversary $\mathcal{A}$ with output of length $1$,
$$
\bigl| P(\mathcal{A}^{\mathcal{L}_1} = 1) - P(\mathcal{A}^{\mathcal{L}_0} = 1) \bigr|
$$
is called the **advantage** of $\mathcal{A}$. If every adversary asking only plaintexts, of size at most $s$ and making $q$ queries, has advantage at most $\varepsilon$, the scheme is called **$(s, q, \varepsilon)$-secure** against chosen-plaintext attack. Here $s \ge 0$ is an integer and $\varepsilon \ge 0$ a real number.

If $r \ge 0$ is an integer and for every $\rho \in \mathcal{E}$ there is a circuit of size at most $r$ that outputs $\operatorname{Enc}(k, \rho, m)$ on input $km$ for all public keys $k$ (with $P(K = k) > 0$) and plaintexts $m$, we say that **encryption has size at most $r$**. The following hold.

1. (From one query to many) If encryption has size at most $r$ and the scheme is $(s + (q - 1)r, 1, \varepsilon)$-secure, then it is $(s, q, q\varepsilon)$-secure.
2. (Encryption without coins) Suppose that there are at least two plaintexts, that $\operatorname{Enc}(k, \rho, m)$ is determined by $k$ and $m$ irrespective of $\rho$, and that encryption has size at most $r$. There is an adversary asking only plaintexts, of size at most $r + 5c$ and making one query, whose advantage is $1$.
3. (Without a bound on the size) If there are at least two plaintexts, there is an adversary asking only plaintexts, of size at most $5 \cdot 2^{\kappa + c} - 4$ and making one query, whose advantage is $1$.
4. (Sending in pieces) Let $\mathcal{M} = \{0, 1\}^n$ and $\ell \ge 1$. Taking as ciphertext of the plaintext $m_1 m_2 \cdots m_\ell$ ($m_j \in \{0, 1\}^n$) the word $\operatorname{Enc}(k, \rho_1, m_1) \cdots \operatorname{Enc}(k, \rho_\ell, m_\ell)$ made with $\ell$ independent coins, and decrypting piece by piece, gives a public-key encryption scheme whose set of plaintexts is $\{0, 1\}^{\ell n}$. If the original scheme is $(s, q\ell, \varepsilon)$-secure, this scheme is $(s, q, \varepsilon)$-secure.
:::

## 직관

열려 있는 자물쇠를 여러 개 만들어 누구에게나 나누어 주고 열쇠는 혼자 간직한다고 합시다. 나에게 편지를 보내려는 사람은 상자에 편지를 넣고 내 자물쇠를 잠그면 됩니다. 미리 만나 열쇠를 나눌 필요가 없습니다. 자물쇠가 공개 열쇠, 열쇠가 비밀 열쇠입니다.

공격자도 자물쇠를 가지고 있다는 것이 열쇠를 나누어 가진 암호와 다른 점입니다. 공격자는 아무 원문이나 스스로 암호화해 볼 수 있습니다. 이 한 가지에서 (1)과 (2)가 모두 나옵니다.

- 공격자가 스스로 암호화할 수 있으므로, 여러 번 물어서 얻는 암호문 가운데 하나를 뺀 나머지는 공격자가 혼자 만들어 낼 수 있습니다. 그래서 한 번의 안전성이 여러 번의 안전성을 줍니다. 질문의 횟수 $q$만큼 이점의 어림이 커집니다.
- 암호화에 난수가 없으면 공격자는 후보를 직접 암호화해 견주기만 하면 됩니다. 그래서 공개 열쇠 암호에는 무작위가 꼭 있어야 합니다. [[rsa-function|RSA 함수]]를 그대로 암호화로 쓰면 이 약점이 생깁니다.

(3)은 이 안전성이 언제나 크기의 제한에 기댄다는 말입니다. 공개 열쇠가 정해지면 한 암호문이 두 원문의 암호문일 수는 없으므로, 힘이 아주 센 공격자는 모든 것을 표로 만들어 원문을 알아냅니다. 열쇠를 나누어 가진 암호에서는 크기에 상관없는 안전성이 가능하지만 공개 열쇠 암호에서는 원문이 하나뿐일 때를 빼면 가능하지 않습니다. 어떤 체계가 실제로 $(s, q, \varepsilon)$-안전하다는 것은 이 항목에서 주장하지 않습니다. [[elgamal-chosen-plaintext-security|엘가말 암호의 안전성]]을 비롯한 뒤의 항목들은 이산로그나 인수분해와 관계된 문제가 어렵다는 가정에서 안전성을 이끌어 냅니다.

이 안전성은 엿듣기만 하는 공격자에 대한 것입니다. 받는 사람에게 다른 암호문을 보내 복호하게 만드는 공격은 다루지 않습니다.

## 성질의 증명

:::proof
**(1)** $\mathcal{A}$가 원문만 묻고 크기가 $s$ 이하이며 질문을 $q$번 하는 공격자라 하자. $0 \le j \le q$에 대하여 $\mathcal{H}_j$를, $(K, S)$와 난수는 $\mathcal{L}_b$처럼 고르고 처음 $j$개의 질문 $m_0 m_1$에는 $m_1$의 암호문을, 나머지 질문에는 $m_0$의 암호문을 답하는 응답자라 하자. $\mathcal{H}_0 = \mathcal{L}_0$, $\mathcal{H}_q = \mathcal{L}_1$이다. $p_j = P(\mathcal{A}^{\mathcal{H}_j} = 1)$로 둔다.

$1 \le j \le q$를 고정하고 $j$가 아닌 $i$마다 난수 $\rho_i$를 정하자. 다음 중계자를 생각한다. 응답자의 여는 단어 $K$를 받아 $\mathcal{A}$에게 그대로 주고 상태에 적어 둔다. $i < j$인 질문에는 $\operatorname{Enc}(K, \rho_i, m_1)$을, $i > j$인 질문에는 $\operatorname{Enc}(K, \rho_i, m_0)$을 스스로 구해 답하고, $j$번째 질문만 응답자에게 그대로 묻는다. 게이트는 암호화를 $q - 1$번 하는 데만 들므로 크기는 $(q - 1)r$ 이하이다. [[adversary-with-queries|공격자와 응답자]]의 (2)에 의해 $\mathcal{A}$와 이 중계자를 이어 붙인, 크기가 $s + (q - 1)r$ 이하이고 질문을 한 번 하는 공격자가 있고, 그 질문은 $\mathcal{A}$의 질문이므로 원문만 묻는다. $\rho_i$($i \ne j$)를 $\mathcal{E}$에서 서로 독립으로 고른 무작위 공격자를 $\mathcal{B}_j$라 하자. $\mathcal{L}_0$에서 $\mathcal{B}_j$의 출력은 $\mathcal{H}_{j-1}$에서 $\mathcal{A}$의 출력과, $\mathcal{L}_1$에서는 $\mathcal{H}_j$에서 $\mathcal{A}$의 출력과 같은 분포를 갖는다. 공격자와 응답자의 (1)의 (iii)에 의해 난수를 알맞게 고정한 공격자가 있어
$$
|p_j - p_{j-1}| \le \varepsilon
$$
이다. $j = 1, \dots, q$에서 더하면 $|p_q - p_0| \le q\varepsilon$이다.

**(2)** 서로 다른 두 원문 $m_0$, $m_1$을 정하고, $m_0 m_1$을 물은 뒤 답 $y$가 $\operatorname{Enc}(K, \rho, m_1)$과 같으면 $1$, 아니면 $0$을 내는 공격자를 생각한다($\rho$는 정해 둔 난수 하나). $m_0$, $m_1$은 조언에 적어 두고 $K$는 상태로 나른다. 크기는 암호화 한 번과 길이 $c$인 두 단어를 견주는 회로의 크기를 더한 $r + 5c$ 이하이다(공격자와 응답자의 (4)). $\mathcal{L}_1$에서는 언제나 $1$을 낸다. $\operatorname{Enc}(K, \rho, m_0)$과 $\operatorname{Enc}(K, \rho, m_1)$은 비밀 열쇠로 복호한 값이 $m_0$과 $m_1$로 다르므로 서로 다르고, $\mathcal{L}_0$에서는 언제나 $0$을 낸다. 이점은 $1$이다.

**(3)** 서로 다른 두 원문 $m_0$, $m_1$을 정한다. $D : \{0, 1\}^{\kappa + c} \to \{0, 1\}$을, $y = \operatorname{Enc}(k, \rho, m_1)$인 $\rho \in \mathcal{E}$가 있으면 $D(ky) = 1$, 아니면 $D(ky) = 0$으로 정한다($k$가 공개 열쇠의 값이 아니면 $0$). $m_0 m_1$을 묻고 $D(Ky)$를 내는 공격자의 크기는 불 회로의 (4)에 의해 $5 \cdot 2^{\kappa + c} - 4$ 이하이다. $\mathcal{L}_1$에서 확률이 $0$인 경우를 빼고 $1$을 낸다. $\mathcal{L}_0$에서 $y = \operatorname{Enc}(K, \rho_1, m_0)$이고, 이것이 어떤 $\rho$의 $\operatorname{Enc}(K, \rho, m_1)$과 같다면 비밀 열쇠로 복호한 값이 $m_0$이면서 $m_1$이 되어 모순이다. 그러므로 확률이 $0$인 경우를 빼고 $0$을 낸다. 이점은 $1$이다.

**(4)** 조각마다 복호하면 원문이 나오므로 공개 열쇠 암호 체계이다. 이 체계의 질문 $m_0 m_1$, 곧 $\ell$조각씩으로 된 두 원문을 받으면, 중계자는 $j = 1, \dots, \ell$에서 두 원문의 $j$번째 조각을 이은 단어를 처음 체계의 $\mathcal{L}_b$에게 차례로 묻고 답을 이어 붙여 답한다. 글자를 나누고 잇는 데는 게이트가 들지 않으므로 이 중계자의 크기는 $0$이고 질문은 모두 $q\ell$번이다. 이어 붙인 공격자는 크기가 $s$ 이하이고 두 체계에서의 출력의 분포가 $b$마다 같으므로 이점도 같다.
:::

## 예시와 반례

:::example[곱셈 표기로 쓴 엘가말 암호]
위수가 $5$인 순환군 $\langle g \rangle = \{1, 3, 4, 5, 9\}$($11$을 법으로 하는 곱셈, $g = 4$)에서 비밀 열쇠를 $x \in \{0, \dots, 4\}$, 공개 열쇠를 $g^x$으로 둡니다. 난수는 $y \in \{0, \dots, 4\}$이고 원문 $m$의 암호문은 $(g^y, m \cdot (g^x)^y)$입니다. 네 글자의 이진 표기로 나타내면 $n = \kappa = 4$, $c = 8$이고, 원문의 집합은 단어 $16$개 가운데 다섯 개입니다. $x = 2$이면 공개 열쇠는 $5$이고, $m = 3$, $y = 3$에서 암호문은 $(4^3, 3 \cdot 5^3) = (9, 1)$입니다. 비밀 열쇠로 $1 \cdot 9^{-2} = 1 \cdot 4^{-1} = 3$을 되찾습니다. 이 체계가 엘가말 암호입니다.
:::

:::example[공개 열쇠를 그대로 원문에 더하는 체계]
$S = K$를 $\{0, 1\}^n$에서 고르게 고르고 $\operatorname{Enc}(k, \rho, m) = k \oplus m$으로 두면 복호 조건을 만족하는 공개 열쇠 암호 체계입니다. 난수가 없으므로 (2)에 의해 이점이 $1$인 공격자가 있습니다. 비밀 열쇠를 공개했으니 당연한 일입니다. 정의의 앞부분은 안전하다는 것을 요구하지 않습니다.
:::

:::counterexample[원문이 하나뿐인 체계]
$\mathcal{M} = \{0\}$, $n = 1$이면 원문만 묻는 공격자의 질문은 $00$뿐이고 $\mathcal{L}_0$과 $\mathcal{L}_1$이 같은 답을 합니다. 그래서 모든 $s$와 $q$에서 $(s, q, 0)$-안전합니다. (2)와 (3)에서 원문이 두 개 이상이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[(1)의 증명에서 공개 열쇠가 필요한 곳은 어디입니까?]
중계자가 $\operatorname{Enc}(K, \rho_i, m_1)$과 $\operatorname{Enc}(K, \rho_i, m_0)$을 스스로 구하는 곳입니다. 여는 단어로 $K$를 받기 때문에 할 수 있습니다. 열쇠를 공개하지 않는 암호에서는 중계자가 이 값을 만들 수 없으므로 같은 증명이 통하지 않습니다.
:::

:::check[$q = 1$이면 (1)은 무엇을 말합니까?]
$(s, 1, \varepsilon)$-안전하면 $(s, 1, \varepsilon)$-안전하다는 말이므로 아무것도 새로 주지 않습니다. 암호화의 크기도 들어오지 않습니다.
:::

---
title: 뒷문이 있는 순열로 만든 암호
title_en: Encryption from Trapdoor Permutations
aliases: [뒷문 순열, 트랩도어 순열, 뒷문이 있는 순열족, trapdoor permutation, encryption from trapdoor permutations, trapdoor predicate]
kind: theorem
field: information-theory
msc: ["94A60", "68Q17"]
level: undergrad
summary: 되돌리는 방법을 열쇠의 주인만 아는 순열과 그 하드코어 비트가 있으면, 무작위 입력의 하드코어 비트로 한 글자를 가려 공개 열쇠 암호를 만들 수 있다. 하드코어 비트를 맞히기 어려운 만큼 이 암호가 안전하다는 것을 증명하고, 여러 글자와 여러 번의 질문에 대한 어림을 준다.
requires: [function, injective-surjective-bijective, uniform-distribution, product-probability-space, independent-random-variables, random-variable-and-its-distribution, properties-of-probability, law-of-total-probability, boolean-circuit, adversary-with-queries, one-way-function, hard-core-predicate, public-key-encryption, rsa-function]
proof: full
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "14.3절 Trapdoor Permutations and Encryption, pp. 96–98, Definition 61 (p. 96), Definition 62, Remark 63, Theorem 64 (p. 97)"
    checked: original
    note: "출처는 뒷문이 있는 순열족과 하드코어 비트에 해당하는 것(trapdoor predicate)을 정의하고 같은 암호가 2ε 의 어림으로 안전하다는 것을 상수만큼의 손실로 증명한다. 이 항목은 손실을 게이트 5 개로 적고, 두 원문을 공개 열쇠를 본 다음에 고르게 하며, (2)의 여러 번 묻는 경우와 (3)의 거꾸로 방향을 더한다. 출처는 긴 원문을 글자마다 따로 암호화하면 된다고 말로 적는다. 뒷문이 있는 순열에서 골드라이히–레빈 정리로 그런 비트를 얻는다는 말은 p. 97 에, 암호문을 짧게 하는 다른 구성을 가리키는 말은 p. 98 에 있다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "Abstraction: trapdoor permutations, lec_11_concrete_pkc.md:180–224, #TDPdef, #TDPpkcthm; 280–281, #noromtdpthm; Hardcore bits and security without random oracles, 333–360, #HCPdef"
    checked: original
    note: "뒷문이 있는 순열족의 정의가 있고, 두 가지 암호를 적는다. 하나는 가리개로 무작위 함수로 본 해시값 H(x) 를 쓰고 그 안전성을 증명한다(#TDPpkcthm). 다른 하나는 하드코어 함수의 값을 가리개로 쓰는 것으로 이 항목의 암호와 같은 꼴이며, 안전성의 증명은 독자에게 남긴다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
질문 없는 공격자, 함수족 $(f_k)_{k \in \mathcal{K}}$, $D_k$, 열쇠는 [[one-way-function|일방향 함수]]의 것이고, 함수족의 하드코어 비트는 [[hard-core-predicate|하드코어 비트]]의 것이다. 공개 열쇠 암호 체계, 난수, 원문만 묻는 공격자, 암호화의 크기는 [[public-key-encryption|공개 열쇠 암호 체계]]의 것이다. $a, b \in \{0, 1\}$에 대하여 $a \oplus b$는 $a = b$이면 $0$, 아니면 $1$이다.

**뒷문이 있는 순열족.** $\kappa, n \ge 1$이고 $\mathcal{K} \subseteq \{0, 1\}^\kappa$는 공집합이 아니라 하자. $k \in \mathcal{K}$마다 공집합이 아닌 $D_k \subseteq \{0, 1\}^n$과 전단사 $f_k : D_k \to D_k$가 정해져 있고, $(K, T)$는 유한 확률공간 위의 함수로서 $K$의 값은 $\mathcal{K}$에, $T$의 값은 어떤 유한집합에 있다고 하자. $P(K = k, T = t) > 0$인 모든 $(k, t)$와 $x \in D_k$에서 $I(t, f_k(x)) = x$인 함수 $I$가 있으면, $(f_k)$와 $(K, T)$를 **뒷문이 있는 순열족**(family of trapdoor permutations)이라 하고 $T$를 **뒷문**(trapdoor)이라 한다. 이 이름은 뒷문 없이 되돌리기가 어렵다는 것을 포함하지 않는다. 어렵다는 가정은 아래에서 하드코어 비트로 따로 적는다.

**암호.** 뒷문이 있는 순열족과 함수 $B_k : D_k \to \{0, 1\}$($k \in \mathcal{K}$), 유한 확률공간 $\mathcal{E}$와 함수 $\sigma$가 있어, $k \in \mathcal{K}$마다 $\rho$를 $\mathcal{E}$에서 고를 때 $\sigma(k, \rho)$가 $D_k$ 위의 균등 분포를 따른다고 하자. 공개 열쇠를 $K$, 비밀 열쇠를 $(K, T)$, 원문의 집합을 $\{0, 1\}$, 난수의 공간을 $\mathcal{E}$로 하고
$$
\begin{aligned}
\operatorname{Enc}(k, \rho, m) &= (f_k(x),\ B_k(x) \oplus m) \\
&\qquad (x = \sigma(k, \rho))
\end{aligned}
$$
로 두면 공개 열쇠 암호 체계이다. 순서쌍은 길이 $n + 1$인 단어로 나타낸다. 그런 $\mathcal{E}$와 $\sigma$는 언제나 있다.

$s \ge 0$, $q, \ell \ge 1$은 정수, $\varepsilon \ge 0$은 실수이고, (2)에서 암호화의 크기는 $r$ 이하라 하자.

1. (한 번의 질문) $(B_k)$가 $(f_k)$의 $K$에 대한 $(s + 5, \varepsilon)$-하드코어 비트이면 이 체계는 $(s, 1, 2\varepsilon)$-안전하다.
2. (여러 번, 여러 글자) $(B_k)$가 $(s + (q - 1)r + 5, \varepsilon)$-하드코어 비트이면 이 체계는 $(s, q, 2q\varepsilon)$-안전하다. $(B_k)$가 $(s + (q\ell - 1)r + 5, \varepsilon)$-하드코어 비트이면, 길이 $\ell$인 원문을 글자마다 새 난수로 암호화하는 체계는 $(s, q, 2q\ell\varepsilon)$-안전하다.
3. (거꾸로) 이 체계가 $(s + 4, 1, 2\varepsilon)$-안전하면 $(B_k)$는 $(f_k)$의 $K$에 대한 $(s, \varepsilon)$-하드코어 비트이다.
:::

:::english
Adversaries without queries, families of functions $(f_k)_{k \in \mathcal{K}}$, $D_k$ and keys are those of one-way functions, and hard-core predicates of families are those of hard-core predicates. Public-key encryption schemes, coins, adversaries asking only plaintexts and the size of encryption are those of public-key encryption schemes. For $a, b \in \{0, 1\}$, $a \oplus b$ is $0$ if $a = b$ and $1$ otherwise.

**Families of trapdoor permutations.** Let $\kappa, n \ge 1$ and let $\mathcal{K} \subseteq \{0, 1\}^\kappa$ be nonempty. For every $k \in \mathcal{K}$ let a nonempty $D_k \subseteq \{0, 1\}^n$ and a bijection $f_k : D_k \to D_k$ be given, and let $(K, T)$ be functions on a finite probability space, $K$ with values in $\mathcal{K}$ and $T$ with values in some finite set. If there is a function $I$ with $I(t, f_k(x)) = x$ for all $(k, t)$ with $P(K = k, T = t) > 0$ and all $x \in D_k$, then $(f_k)$ and $(K, T)$ are called a **family of trapdoor permutations** and $T$ the **trapdoor**. This name does not include that inverting without the trapdoor is hard. The assumption of hardness is stated separately below through the hard-core predicate.

**The encryption.** Let a family of trapdoor permutations, functions $B_k : D_k \to \{0, 1\}$ ($k \in \mathcal{K}$), a finite probability space $\mathcal{E}$ and a function $\sigma$ be given such that for every $k \in \mathcal{K}$, when $\rho$ is chosen from $\mathcal{E}$, $\sigma(k, \rho)$ is uniformly distributed on $D_k$. Taking $K$ as public key, $(K, T)$ as secret key, $\{0, 1\}$ as set of plaintexts, $\mathcal{E}$ as space of coins and
$$
\begin{aligned}
\operatorname{Enc}(k, \rho, m) &= (f_k(x),\ B_k(x) \oplus m) \\
&\qquad (x = \sigma(k, \rho))
\end{aligned}
$$
gives a public-key encryption scheme. A pair is represented by a word of length $n + 1$. Such $\mathcal{E}$ and $\sigma$ always exist.

Let $s \ge 0$ and $q, \ell \ge 1$ be integers and $\varepsilon \ge 0$ a real number, and in (2) let encryption have size at most $r$.

1. (One query) If $(B_k)$ is an $(s + 5, \varepsilon)$-hard-core predicate of $(f_k)$ for $K$, this scheme is $(s, 1, 2\varepsilon)$-secure.
2. (Several queries, several letters) If $(B_k)$ is an $(s + (q - 1)r + 5, \varepsilon)$-hard-core predicate, this scheme is $(s, q, 2q\varepsilon)$-secure. If $(B_k)$ is an $(s + (q\ell - 1)r + 5, \varepsilon)$-hard-core predicate, the scheme encrypting plaintexts of length $\ell$ letter by letter with fresh coins is $(s, q, 2q\ell\varepsilon)$-secure.
3. (Conversely) If this scheme is $(s + 4, 1, 2\varepsilon)$-secure, then $(B_k)$ is an $(s, \varepsilon)$-hard-core predicate of $(f_k)$ for $K$.
:::

## 직관

되돌리기 어려운 순열이 있다고 해서 원문 $m$을 그대로 $f_k(m)$으로 보내면 안 됩니다. 같은 원문에 늘 같은 암호문이 나오고, $f_k(x)$에서 $x$ 전체는 못 구해도 $x$의 어떤 글자는 훤히 보일 수도 있기 때문입니다.

그래서 순열에는 원문이 아니라 무작위 $x$를 넣습니다. 받는 사람은 뒷문으로 $x$를 되찾습니다. 다른 사람에게 $x$의 글자 가운데 정말로 가려진 하나가 하드코어 비트 $B_k(x)$입니다. $f_k(x)$를 본 사람에게 이 글자는 동전 던지기와 다름없어 보이므로, 이것을 원문 한 글자를 가리는 일회용 가리개로 씁니다. (1)은 이 말을 수로 적은 것이고, (3)은 하드코어 비트라는 조건이 지나치지 않다는 말입니다. 가리개를 맞힐 수 있으면 암호도 깨집니다.

[[rsa-function|RSA 함수]]는 비밀 지수를 뒷문으로 하는 순열족입니다. 거꾸로 풀기가 어렵다고 가정하면, 어떤 일방향 순열에서도 하드코어 비트를 만들어 내는 [[goldreich-levin-theorem|골드라이히–레빈 정리]]의 방법으로 $B_k$를 얻을 수 있습니다. 한 글자를 보내는 데 $n + 1$글자를 쓰므로 이 암호는 길이에서 손해가 큽니다. 실제로는 짧은 열쇠 하나만 이런 방법으로 보내고 긴 글은 그 열쇠로 하는 대칭 암호에 맡기는 것이 보통입니다.

## 증명

:::idea
공격자에게 둘째 글자로 스스로 고른 무작위 글자 $\beta$를 준다. 이것은 고르게 고른 두 원문 가운데 하나의 진짜 암호문처럼 보인다. 공격자가 어느 원문인지 맞히면 $\beta$와 그 원문에서 $B_k(x)$가 나온다.
:::

:::hint
$\beta$를 $x$와 상관없이 고르게 고른다. $m_0 \ne m_1$일 때 $\beta = B_k(x) \oplus m_b$인 $b$는 어떤 분포를 갖는가?
:::

:::hint
공격자의 출력이 $z$일 때 $\beta \oplus m_z$는 언제 $B_k(x)$와 같은가? $m_0 = m_1$이면 어떤가?
:::

:::proof
복호는 비밀 열쇠 $(k, t)$와 $(y, \beta)$에서 $x = I(t, y)$를 구해 $B_k(x) \oplus \beta$를 내는 것이다. $B_k(x) \oplus (B_k(x) \oplus m) = m$이므로 복호 조건을 만족한다. $\mathcal{E}$로는 $k \in \mathcal{K}$마다 원소 $\rho_k \in D_k$를 하나씩 고른 묶음 $\rho = (\rho_k)_{k \in \mathcal{K}}$ 전체의 유한집합 위의 균등 확률공간을, $\sigma$로는 $\sigma(k, \rho) = \rho_k$를 쓸 수 있다.

**(1)** $\mathcal{A}$가 크기가 $s$ 이하이고 질문을 한 번 하는 공격자라 하고 $p_b = P(\mathcal{A}^{\mathcal{L}_b} = 1)$로 둔다. $j \in \{0, 1\}$을 정해 둔다. $k$와 $y$를 받아 한 글자를 내는 다음 공격자 $\mathcal{P}_j$를 만든다. $\beta \in \{0, 1\}$을 고르게 고른다. $\mathcal{A}$에게 여는 단어 $k$를 주어 질문 $m_0 m_1$을 얻고, 답 $(y, \beta)$를 주어 출력 $z$를 얻는다. $j = 0$이면 $\beta \oplus m_z$를, $j = 1$이면 $\beta \oplus m_{1 - z}$를 낸다. $m_z$나 $m_{1-z}$를 고르는 데 게이트 $4$개, 정해 둔 글자 $\beta$를 더하는 데 $1$개가 들므로([[adversary-with-queries|공격자와 응답자]]의 (4)) 크기는 $s + 5$ 이하이다.

$K = k$이고 $X$가 $D_k$에서 고를 때 $\mathcal{P}_j(K f_K(X)) = B_K(X)$일 확률을 구한다. $\beta$는 $(K, X)$와 독립이고, $m_0$, $m_1$은 $K$로 정해진다.

$K = k$에서 $m_0 = m_1$이면 $\mathcal{P}_j$의 출력은 $z$에 상관없이 $\beta \oplus m_0$이고, 이것은 $1/2$의 확률로 $B_k(X)$와 같다. 또 이때 $\mathcal{L}_0$과 $\mathcal{L}_1$의 답은 같다.

$K = k$에서 $m_0 \ne m_1$이라 하자. $\beta = B_k(X) \oplus m_b$인 $b$가 정확히 하나 있고, $\beta$가 $X$와 독립이고 고르므로 $b$도 $X$와 독립이고 고르다. $b$의 값을 고정하면 $\mathcal{A}$가 받는 것은 $k$와 $(f_k(X), B_k(X) \oplus m_b)$로, $\mathcal{L}_b$에서 받는 것과 같은 분포를 갖는다. $\beta \oplus m_z = B_k(X)$인 것은 정확히 $m_z = m_b$, 곧 $z = b$일 때이고, $\beta \oplus m_{1-z} = B_k(X)$인 것은 정확히 $z \ne b$일 때이다. $\mathcal{L}_b$에서 $K = k$일 때 $\mathcal{A}$가 $1$을 낼 조건부확률을 $p_b(k)$라 하면 $z = b$일 확률은
$$
\begin{aligned}
&\tfrac{1}{2} p_1(k) + \tfrac{1}{2}(1 - p_0(k)) \\
&\quad = \tfrac{1}{2} + \tfrac{1}{2}(p_1(k) - p_0(k))
\end{aligned}
$$
이다. $m_0 = m_1$인 $k$에서는 $p_1(k) = p_0(k)$이므로 이 식이 $1/2$이 되어 그대로 맞는다. $P(K = k)$를 곱해 모든 $k$에서 더하면 $\mathcal{P}_0$이 맞힐 확률은 $\frac{1}{2} + \frac{1}{2}(p_1 - p_0)$이고, 마찬가지로 $\mathcal{P}_1$이 맞힐 확률은 $\frac{1}{2} + \frac{1}{2}(p_0 - p_1)$이다. 공격자와 응답자의 (1)의 (i)에 의해 $\beta$를 알맞게 고정한 공격자도 이 확률 이상으로 맞히므로, 가정에 의해 두 확률은 모두 $\frac{1}{2} + \varepsilon$ 이하이다. 따라서 $|p_1 - p_0| \le 2\varepsilon$이다.

**(2)** (1)을 $s$ 대신 $s + (q - 1)r$에 쓰고 공개 열쇠 암호 체계의 (1)을 쓰면 첫 주장이 나온다. 첫 주장을 $q$ 대신 $q\ell$에 쓰면 체계는 $(s, q\ell, 2q\ell\varepsilon)$-안전하고, 공개 열쇠 암호 체계의 (4)에 의해 둘째 주장이 나온다.

**(3)** $\mathcal{P}$가 $K f_K(X)$를 받아 한 글자를 내는 크기 $s$ 이하인 질문 없는 공격자이고 $B_K(X)$를 맞힐 확률이 $\frac{1}{2} + \delta$라 하자. $\delta \le 0$이면 보일 것이 없다. $\delta > 0$이라 하자. 두 원문 $0$, $1$을 묻고, 답 $(y, \beta)$에서 $\beta \oplus \mathcal{P}(K y)$를 내는 공격자는 크기가 $s + 4$ 이하이다. $\mathcal{L}_b$에서 $\beta = B_K(X) \oplus b$이므로, 출력이 $b$와 같은 것은 정확히 $\mathcal{P}$가 맞힐 때이다. 따라서 $1$을 낼 확률은 $\mathcal{L}_1$에서 $\frac{1}{2} + \delta$, $\mathcal{L}_0$에서 $\frac{1}{2} - \delta$이고 이점은 $2\delta$이다. 가정에 의해 $\delta \le \varepsilon$이다.
:::

## 예시와 반례

:::example[$N = 33$, $e = 3$인 RSA 함수로 한 글자 보내기]
$33 = 3 \cdot 11$이고 $\varphi(33) = 20$, $\gcd(3, 20) = 1$입니다. $3 \cdot 7 = 21$이므로 $7$은 비밀 지수이고 이것이 뒷문입니다. $D_k$를 $0$ 이상 $32$ 이하인 수로 보고 $B_k(x)$를 $x$가 홀수이면 $1$, 짝수이면 $0$으로 정합시다.

$x = 5$를 골랐다면 $5^3 = 125 \equiv 26 \pmod{33}$이고 $B_k(5) = 1$입니다. 원문 $0$의 암호문은 $(26, 1)$, 원문 $1$의 암호문은 $(26, 0)$입니다. 받는 사람은 $26^7 \equiv 5 \pmod{33}$을 구해 가리개 $1$을 되찾습니다. 이렇게 작은 수에서는 누구나 $33$개의 $x$를 모두 해 볼 수 있으므로 안전성은 없습니다. 절차만 보여 주는 예입니다.
:::

:::counterexample[하드코어 비트가 아닌 글자로 가리기]
$(f_k)$가 뒷문이 있는 순열족일 때, $x \in D_k$와 글자 $u$에 대하여 $f_k'(xu) = f_k(x)u$로 두면 $(f_k')$도 뒷문이 있는 순열족입니다. $f_k$가 아무리 되돌리기 어려워도 $B_k'(xu) = u$로 가리면 가리개 $u$가 암호문 안에 그대로 적혀 있습니다. 이때는 게이트 몇 개로 원문을 읽습니다. 되돌리기 어렵다는 것만으로는 어느 글자나 가리개로 쓸 수 있는 것이 아닙니다.
:::

:::counterexample[$x$를 다시 쓰기]
같은 $x$로 두 글자 $m$, $m'$을 암호화하면 $(f_k(x), B_k(x) \oplus m)$과 $(f_k(x), B_k(x) \oplus m')$이 나오고, 첫 성분이 같으므로 같은 $x$를 썼다는 것이 보이며 둘째 성분을 더하면 $m \oplus m'$입니다. (2)는 글자마다 새 난수를 쓴다는 것에 기댑니다.
:::

## 확인 질문

:::check[(1)의 증명에서 $m_0 = m_1$을 묻는 공격자를 따로 다룬 까닭은 무엇입니까?]
$m_0 \ne m_1$일 때만 $\beta = B_k(X) \oplus m_b$인 $b$가 하나로 정해지기 때문입니다. $m_0 = m_1$이면 그런 $b$는 둘 다이거나 하나도 없습니다. 이때는 이점에 보태는 것이 없고 $\mathcal{P}_j$도 반의 확률로 맞히므로 식이 그대로 맞습니다.
:::

:::check[$D_k$의 원소가 하나뿐이면 (1)의 가정이 $\varepsilon < 1/2$로 성립할 수 있습니까?]
모든 $k$에서 $D_k$의 원소가 하나이면 $B_K(X)$는 $K$로 정해집니다. $K$에서 이 글자를 구하는 회로의 크기를 $w$라 하면 크기 $w$인 공격자가 언제나 맞히므로, $s + 5 \ge w$이면 $\varepsilon \ge 1/2$이어야 합니다. 이런 경우에 (1)은 안전성에 대해 새로 알려 주는 것이 없습니다.
:::

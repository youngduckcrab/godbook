---
title: 골드와서–미칼리 암호
title_en: Goldwasser–Micali Encryption
aliases: [골드바서–미칼리 암호, 이차잉여 문제, 이차잉여 암호, Goldwasser–Micali cryptosystem, quadratic residuosity problem]
kind: theorem
field: information-theory
msc: ["94A60", "11A15", "68Q17"]
level: undergrad
summary: 두 소수의 곱을 법으로, 야코비 기호가 1 인 수가 제곱인지 아닌지로 한 글자를 나타내는 공개 열쇠 암호이다. 이 암호가 한 글자에 대해 안전한 것은 제곱과 제곱이 아닌 수를 구별하는 문제가 어려운 것과 게이트 몇 개의 차이를 빼고 같다는 것을 증명하고, 암호문의 곱이 글자의 합을 암호화한다는 것을 보인다.
requires: [prime-number, greatest-common-divisor, congruence-modulo-n, chinese-remainder-theorem, integers-modulo-n, group-of-units-modulo-n, group, euler-phi-function, quadratic-residue, legendre-symbol, legendre-symbol-of-minus-one, jacobi-symbol, euler-criterion, rabin-function-and-factoring, injective-surjective-bijective, uniform-distribution, independent-random-variables, random-variable-and-its-distribution, properties-of-probability, law-of-total-probability, boolean-circuit, adversary-with-queries, computational-indistinguishability, public-key-encryption]
proof: full
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "13.2절, Definition 57, p. 86; 19.1절 The Quadratic Residuosity Problem, pp. 129–130; 14.3절 Trapdoor Permutations and Encryption, pp. 96–98"
    checked: original
    note: "출처의 19.1절은 법 N 의 이차잉여와 네 제곱근, 이차잉여의 개수를 다루고 이것을 영지식 증명에 쓴다. (1)의 개수 (p − 1)(q − 1)/4 가 p. 130 에 있다. 법 N 에서 이차잉여인지 가리는 일이 인수분해를 모르면 어렵다고 믿는다는 말도 p. 130 에 있고, (3)의 가정이 그것이다. 한 글자를 가려 보내는 14.3절의 암호는 순열의 하드코어 비트를 쓰고, 이 항목의 암호는 이차잉여인지 아닌지로 글자를 나타낸다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "lec_10_public_key_intro.md:332; lec_14_zero_knowledge.md:139–161"
    checked: original
    note: "암호화가 확률적이어야 한다는 것을 골드와서와 미칼리가 보였다고 한 문장으로 적는다. lec_14_zero_knowledge.md 의, 이차잉여가 아님을 보이는 대화형 증명에서 검증자는 동전에 따라 s² 이나 x s² 을 보낸다. 이 항목의 암호화와 같은 셈이고, x 가 이차잉여이면 x s² 이 고른 이차잉여라는 말은 (2), (6)과 같은 까닭이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$p$, $q$가 서로 다른 홀수인 [[prime-number|소수]]이고 $N = pq$라 하자. $U(N)$과 $\varphi$는 [[group-of-units-modulo-n|법 n의 단원군]]과 [[euler-phi-function|오일러 피 함수]]의 것이다. [[jacobi-symbol|야코비 기호]] $\left(\frac{a}{N}\right)$는 $a$를 $N$을 법으로 합동인 정수로 바꾸어도 같으므로 $u = [a] \in U(N)$에 대하여 $\left(\frac{u}{N}\right) = \left(\frac{a}{N}\right)$로 쓴다. 다음과 같이 둔다.
$$
\begin{aligned}
J_N &= \Bigl\{u \in U(N) : \Bigl(\frac{u}{N}\Bigr) = 1\Bigr\}, \\
Q_N &= \{u^2 : u \in U(N)\}
\end{aligned}
$$
$Q_N$은 [[rabin-function-and-factoring|라빈 함수와 소인수분해]]의 $Q$이고, 아래 (1)에 의해 $Q_N \subseteq J_N$이다. $J_N - Q_N$은 $J_N$의 원소로서 $Q_N$에 속하지 않는 것 전체이다.

**열쇠.** $n \ge 1$이고 $\mathcal{N}$이 $N \le 2^n$인 위와 같은 $N$으로 된 공집합이 아닌 유한집합이라 하자. $\mathcal{N}$에 값을 갖는 무작위 원소 $N$을 고르고, $z$를 $J_N - Q_N$에서 고르게 고른다. $N$과, $U(N)$의 원소의 $0$ 이상 $N - 1$ 이하인 대표를 길이 $n$인 이진 표기로 나타낸다.

**이차잉여 문제.** 위의 $(N, z)$를 고른 뒤 $V_0$을 $Q_N$에서, $V_1$을 $J_N - Q_N$에서 고르게 고른다. 단어 $(N, z, V_0)$과 $(N, z, V_1)$이 [[computational-indistinguishability|계산으로 구별되지 않음]]의 뜻으로 $(s, \varepsilon)$-구별되지 않을 때, 이 열쇠에 대한 **이차잉여 문제**(quadratic residuosity problem)가 $(s, \varepsilon)$-어렵다고 한다.

**암호.** **골드와서–미칼리 암호**(Goldwasser–Micali encryption)는 공개 열쇠가 $(N, z)$, 비밀 열쇠가 $N$의 두 소인수 $(p, q)$, 원문의 집합이 $\{0, 1\}$인 다음 [[public-key-encryption|공개 열쇠 암호 체계]]이다. 암호화할 때마다 $x$를 $U(N)$에서 고르게 고르고
$$
\operatorname{Enc}((N, z), x, m) = z^m x^2
$$
를 보낸다($z^0 = 1$). 받는 사람은 $u = [a]$를 받아 $\left(\frac{a}{p}\right) = 1$이면 $0$, 아니면 $1$로 복호한다.

$s \ge 0$은 정수, $\varepsilon \ge 0$은 실수이다.

1. (세 집합) $u = [a] \in U(N)$이라 하자. $u \in Q_N$인 것은 정확히 $\left(\frac{a}{p}\right) = \left(\frac{a}{q}\right) = 1$일 때이고, $u \in J_N - Q_N$인 것은 정확히 $\left(\frac{a}{p}\right) = \left(\frac{a}{q}\right) = -1$일 때이다. $4\,|Q_N| = 4\,|J_N - Q_N| = \varphi(N)$이다.
2. (암호문의 분포) $z \in J_N - Q_N$을 고정하고 $x$를 $U(N)$에서 고르게 고르면, $x^2$은 $Q_N$에서 고르고 $z x^2$은 $J_N - Q_N$에서 고르다. 따라서 위의 복호는 언제나 원문을 준다.
3. (안전성) 이차잉여 문제가 $(s + 8, \varepsilon)$-어려우면 골드와서–미칼리 암호는 $(s, 1, \varepsilon)$-안전하다. 거꾸로 골드와서–미칼리 암호가 $(s, 1, \varepsilon)$-안전하면 이차잉여 문제는 $(s, \varepsilon)$-어렵다.
4. (암호문의 곱) $u$, $u'$이 같은 공개 열쇠로 만든 $m$, $m'$의 암호문이면 $uu'$은 $m \oplus m'$의 암호문이다. $m \oplus m'$은 $m = m'$이면 $0$, 아니면 $1$이다.
5. ($z$로 $-1$을 쓸 수 있는 경우) $p \equiv q \equiv 3 \pmod 4$이면 $[-1] \in J_N - Q_N$이다.
6. (한 원소에서 고른 원소로) $v \in J_N$이고 $x$를 $U(N)$에서 고르게 고르면, $v x^2$은 $v \in Q_N$일 때 $Q_N$에서, $v \notin Q_N$일 때 $J_N - Q_N$에서 고르다.
:::

:::english
Let $p$, $q$ be distinct odd primes and $N = pq$. $U(N)$ is the group of units modulo $N$ and $\varphi$ Euler's function. Since the Jacobi symbol $\left(\frac{a}{N}\right)$ does not change when $a$ is replaced by an integer congruent to it modulo $N$, we write $\left(\frac{u}{N}\right) = \left(\frac{a}{N}\right)$ for $u = [a] \in U(N)$. Put
$$
\begin{aligned}
J_N &= \Bigl\{u \in U(N) : \Bigl(\frac{u}{N}\Bigr) = 1\Bigr\}, \\
Q_N &= \{u^2 : u \in U(N)\}.
\end{aligned}
$$
$Q_N$ is the $Q$ of the Rabin function and factoring, and $Q_N \subseteq J_N$ by (1) below. $J_N - Q_N$ is the set of elements of $J_N$ not belonging to $Q_N$.

**Keys.** Let $n \ge 1$ and let $\mathcal{N}$ be a nonempty finite set of numbers $N$ as above with $N \le 2^n$. Choose a random element $N$ with values in $\mathcal{N}$ and choose $z$ uniformly from $J_N - Q_N$. $N$ and the representatives from $0$ to $N - 1$ of elements of $U(N)$ are represented in binary notation of length $n$.

**The quadratic residuosity problem.** After choosing $(N, z)$ as above, choose $V_0$ uniformly from $Q_N$ and $V_1$ uniformly from $J_N - Q_N$. If the words $(N, z, V_0)$ and $(N, z, V_1)$ are $(s, \varepsilon)$-indistinguishable, the **quadratic residuosity problem** for these keys is called $(s, \varepsilon)$-hard.

**The encryption.** **Goldwasser–Micali encryption** is the following public-key encryption scheme with public key $(N, z)$, secret key the two prime factors $(p, q)$ of $N$, and set of plaintexts $\{0, 1\}$. For every encryption, choose $x$ uniformly from $U(N)$ and send
$$
\operatorname{Enc}((N, z), x, m) = z^m x^2
$$
(with $z^0 = 1$). The recipient decrypts $u = [a]$ to $0$ if $\left(\frac{a}{p}\right) = 1$ and to $1$ otherwise.

Let $s \ge 0$ be an integer and $\varepsilon \ge 0$ a real number.

1. (The three sets) Let $u = [a] \in U(N)$. Then $u \in Q_N$ exactly when $\left(\frac{a}{p}\right) = \left(\frac{a}{q}\right) = 1$, and $u \in J_N - Q_N$ exactly when $\left(\frac{a}{p}\right) = \left(\frac{a}{q}\right) = -1$. Moreover $4\,|Q_N| = 4\,|J_N - Q_N| = \varphi(N)$.
2. (Distribution of ciphertexts) If $z \in J_N - Q_N$ is fixed and $x$ is chosen uniformly from $U(N)$, then $x^2$ is uniform on $Q_N$ and $z x^2$ is uniform on $J_N - Q_N$. Hence the decryption above always gives the plaintext.
3. (Security) If the quadratic residuosity problem is $(s + 8, \varepsilon)$-hard, then Goldwasser–Micali encryption is $(s, 1, \varepsilon)$-secure. Conversely, if Goldwasser–Micali encryption is $(s, 1, \varepsilon)$-secure, then the quadratic residuosity problem is $(s, \varepsilon)$-hard.
4. (Products of ciphertexts) If $u$, $u'$ are ciphertexts of $m$, $m'$ made with the same public key, then $uu'$ is a ciphertext of $m \oplus m'$. Here $m \oplus m'$ is $0$ if $m = m'$ and $1$ otherwise.
5. (When $-1$ can serve as $z$) If $p \equiv q \equiv 3 \pmod 4$, then $[-1] \in J_N - Q_N$.
6. (From one element to a uniform one) If $v \in J_N$ and $x$ is chosen uniformly from $U(N)$, then $v x^2$ is uniform on $Q_N$ if $v \in Q_N$, and uniform on $J_N - Q_N$ if $v \notin Q_N$.
:::

## 직관

$N = pq$를 법으로 하는 단원은 $p$에서 제곱인지, $q$에서 제곱인지에 따라 네 무리로 나뉩니다. 야코비 기호는 두 답의 곱만 알려 줍니다. 곱이 $-1$이면 한쪽만 제곱이므로 $N$의 제곱이 아니라는 것이 바로 드러납니다. 곱이 $1$이면 둘 다 제곱이거나 둘 다 제곱이 아닌데, 야코비 기호는 그 둘을 가리지 못합니다. 야코비 기호는 소인수를 몰라도 구할 수 있습니다. 이 암호는 야코비 기호로 갈리지 않는 두 무리에 글자 $0$과 $1$을 하나씩 붙입니다.

보내는 사람은 $N$의 소인수를 몰라도 두 무리의 원소를 고르게 만들 수 있어야 합니다. 제곱은 아무 단원이나 제곱하면 나옵니다. 제곱이 아닌 것은 만들 방법이 뚜렷하지 않으므로 받는 사람이 본보기 $z$를 하나 알려 줍니다. 거기에 무작위 제곱을 곱하면 그 무리 안에서 고르게 섞입니다.

그러면 한 글자의 암호문은 말 그대로 두 무리 가운데 하나에서 고르게 고른 원소입니다. 그래서 (3)에서 암호의 안전성과 이차잉여 문제의 어려움이 거의 같은 말이 됩니다. $2\varepsilon$이 아니라 $\varepsilon$이 나오는 것은 가운데에 다른 분포를 거치지 않기 때문입니다. 이차잉여 문제가 정말 어려운지는 이 항목이 말하지 않습니다. $N$을 인수분해할 수 있으면 이 문제는 풀리므로, 인수분해보다 어려운 문제는 아닙니다.

(4)는 양날의 칼입니다. 암호를 풀지 않고도 두 글자의 합을 암호화한 것을 만들 수 있어서 쓸모가 있지만, 암호문을 고쳐 원문을 뒤집을 수도 있다는 뜻입니다. $z$를 곱하면 글자가 뒤집힙니다.

여러 글자는 글자마다 새 $x$로 암호화합니다. 공개 열쇠 암호 체계의 (1)과 (4)를 쓰면 그 어림이 나옵니다.

## 증명

:::idea
$U(N)$의 원소는 두 소수에서의 르장드르 기호의 쌍으로 네 무리로 나뉘고, 한 무리의 원소에 고른 제곱을 곱하면 그 무리에서 고른 원소가 된다. 공격자의 질문은 $01$이나 $10$일 때만 정보를 주므로, 이차잉여 문제의 셋째 원소를 답으로 주고 출력을 알맞게 뒤집으면 된다.
:::

:::hint
법 $p$에서도 법 $q$에서도 이차비잉여인 정수 $w$를 곱하는 것은 $Q_N$을 어디로 보내는가?
:::

:::hint
질문이 $10$이면 $\mathcal{L}_1$의 답은 $Q_N$에서 고르다. 이때 공격자의 출력을 어떻게 바꾸어야 이차잉여 문제의 이점이 되는가?
:::

:::proof
**(1)** 라빈 함수와 소인수분해의 (1)에 의해 $u \in Q_N$인 것은 정확히 $a$가 법 $p$와 법 $q$의 [[quadratic-residue|이차잉여]]일 때, 곧 두 [[legendre-symbol|르장드르 기호]]가 모두 $1$일 때이다. 야코비 기호의 (4)와 (2)에 의해 $\left(\frac{a}{N}\right) = \left(\frac{a}{p}\right)\left(\frac{a}{q}\right)$이고, $a$는 $p$, $q$로 나누어떨어지지 않으므로 두 인수는 $1$이나 $-1$이다. 따라서 $u \in J_N$인 것은 정확히 두 기호가 같을 때이고, $Q_N \subseteq J_N$이며, $J_N - Q_N$의 원소는 두 기호가 모두 $-1$인 것이다.

$4\,|Q_N| = \varphi(N)$은 같은 항목의 (1)이다. 법 $p$와 법 $q$의 이차비잉여를 하나씩 잡아([[quadratic-residue|이차잉여]]의 (6)의 (iii)에 의해 있다) [[chinese-remainder-theorem|중국인의 나머지 정리]]로 합치면 두 기호가 모두 $-1$인 정수 $w$가 있다. 르장드르 기호의 (4)에 의해, $u$에 $[w]u$를 대응시키는 $U(N)$의 전단사는 $Q_N$의 원소를 $J_N - Q_N$으로, $J_N - Q_N$의 원소를 $Q_N$으로 보낸다. 따라서 두 집합의 원소의 개수가 같다.

**(2), (6)** $Q_N$의 원소마다 제곱근이 정확히 $4$개이므로 $x^2$은 $Q_N$에서 고르다. $v \in J_N$이면 $v$를 곱하는 함수는 단사이고, (1)과 르장드르 기호의 (4)에 의해 $Q_N$을, $v \in Q_N$이면 $Q_N$으로, $v \notin Q_N$이면 $J_N - Q_N$으로 보낸다. 원소의 개수가 같으므로 전단사이고, $v x^2$은 그 집합에서 고르다. $v = z$이면 (2)의 둘째 주장이다. $m = 0$의 암호문은 $Q_N$에, $m = 1$의 암호문은 $J_N - Q_N$에 있으므로 (1)에 의해 법 $p$의 르장드르 기호가 원문을 가린다.

**(3)** (2)에 의해 $(N, z)$가 주어졌을 때 원문 $m$의 암호문은 $V_m$과 같은 분포를 갖는다.

$\mathcal{A}$가 크기가 $s$ 이하이고 질문을 한 번 하는 공격자라 하자. $(N, z, v)$를 받아 한 글자를 내는 판별자 $D$를 다음과 같이 만든다. $\mathcal{A}$에게 여는 단어 $(N, z)$를 주어 질문 $m_0 m_1$을 얻고, 답 $v$를 주어 출력 $e$를 얻는다. $m_0 m_1 = 01$이면 $e$를, $m_0 m_1 = 10$이면 $1 - e$를, $m_0 = m_1$이면 $0$을 낸다. 마지막 일은 "$m_0 = 0$이고 $m_1 = 1$"과 "$m_0 = 1$이고 $m_1 = 0$"의 두 글자를 게이트 $2$개씩으로 만들고 $e$에 따라 하나를 고르는 데 $4$개를 써서 게이트 $8$개로 한다. 따라서 $D$의 크기는 $s + 8$ 이하이다.

질문은 $(N, z)$만으로 정해진다. $(N, z)$를 고정하고 $\alpha_i$를 $D$가 $V_i$를 받아 $1$을 낼 확률, $\pi_b$를 $\mathcal{L}_b$에서 $\mathcal{A}$가 $1$을 낼 확률이라 하자. 질문이 $01$이면 $\mathcal{L}_b$의 답은 $V_b$와 같은 분포를 가지므로 $\alpha_1 - \alpha_0 = \pi_1 - \pi_0$이다. 질문이 $10$이면 $\mathcal{L}_b$의 답은 $V_{1-b}$와 같은 분포를 가지므로 $\alpha_i = 1 - \pi_{1-i}$이고
$$
\begin{aligned}
\alpha_1 - \alpha_0 &= (1 - \pi_0) - (1 - \pi_1) \\
&= \pi_1 - \pi_0
\end{aligned}
$$
이다. $m_0 = m_1$이면 양쪽이 모두 $0$이다. $(N, z)$의 확률을 곱해 더하면 $D$의 이점과 $\mathcal{A}$의 이점이 같다. 따라서 첫 주장이 성립한다.

거꾸로 $D$가 크기 $s$ 이하인 판별자이면, 정해 둔 질문 $01$을 묻고 답 $v$에서 $D(N, z, v)$를 내는 공격자는 크기가 $s$ 이하이다. $N$과 $z$는 상태로 나르고 질문은 조언에 적어 두므로 게이트가 더 들지 않는다. $\mathcal{L}_b$의 답이 $V_b$와 같은 분포를 가지므로 두 이점은 같다.

**(4)** $u = z^m x^2$, $u' = z^{m'} x'^2$이라 하자. $m$, $m'$ 가운데 많아야 하나가 $1$이면 $uu' = z^{m \oplus m'} (xx')^2$이다. $m = m' = 1$이면 $uu' = (z x x')^2$이고 이것은 $0$의 암호문이다.

**(5)** [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (3)에 의해 $\left(\frac{-1}{p}\right) = \left(\frac{-1}{q}\right) = -1$이므로 (1)에 의해 $[-1] \in J_N - Q_N$이다.
:::

## 예시와 반례

:::example[$N = 77$에서 두 글자의 암호문과 그 곱]
$77 = 7 \cdot 11$이고 $7$과 $11$은 $4$로 나누어 $3$이 남으므로 (5)에 의해 $z = [76] = [-1]$을 쓸 수 있습니다.

원문 $1$을 $x = 5$로 암호화하면 $-25 \equiv 52$, 원문 $1$을 $x = 2$로 암호화하면 $-4 \equiv 73$입니다. 받는 사람은 $7$로 나눈 나머지를 봅니다. 법 $7$의 이차잉여는 $1$, $2$, $4$이고 $52 \equiv 3$, $73 \equiv 3$이므로 두 글자 모두 $1$입니다.

두 암호문의 곱은 $(-25)(-4) = 100 \equiv 23 \pmod{77}$이고 $23 \equiv 2 \pmod 7$은 이차잉여이므로 $0$으로 복호됩니다. $1 \oplus 1 = 0$과 맞습니다.
:::

:::example[$N = 21$의 세 집합]
$\varphi(21) = 12$이므로 $|Q_{21}| = |J_{21} - Q_{21}| = 3$입니다. $Q_{21} = \{1, 4, 16\}$이고 $J_{21} - Q_{21} = \{5, 17, 20\}$입니다(원소를 대표로 적었습니다). 예를 들어 $5$는 법 $3$에서 $2$, 법 $7$에서 $5$이고 둘 다 이차비잉여입니다. 나머지 여섯 단원 $2$, $8$, $10$, $11$, $13$, $19$는 야코비 기호가 $-1$입니다.
:::

:::counterexample[야코비 기호가 $-1$인 $z$를 쓰면]
$N = 15$에서 $z = [-1] = [14]$를 쓴다고 합시다. 법 $3$에서는 이차비잉여이지만 법 $5$에서는 $14 \equiv 4 = 2^2$이므로 이차잉여이고, $\left(\frac{14}{15}\right) = -1$입니다. 그러면 원문 $0$의 암호문은 야코비 기호가 $1$, 원문 $1$의 암호문은 $-1$이어서, 소인수를 모르는 사람도 [[jacobi-symbol|야코비 기호]]를 구해 원문을 읽습니다. $z$를 $J_N$에서 골라야 하는 까닭입니다.
:::

:::counterexample[암호문을 고치는 공격]
원문을 모르는 사람이 가로챈 암호문 $u$에 $z$를 곱해 보내면 받는 사람은 뒤집힌 글자를 읽습니다. (3)은 엿듣기만 하는 공격자에 대한 것이므로 이것과 어긋나지 않습니다.
:::

## 확인 질문

:::check[(3)의 거꾸로 방향에서 크기가 전혀 늘지 않는 까닭은 무엇입니까?]
공격자가 하는 일이 정해 둔 질문을 내고, 받은 공개 열쇠와 답을 $D$에 그대로 넣는 것뿐이기 때문입니다. 정해 둔 질문은 조언이고, 단어를 나르는 것에는 게이트가 들지 않습니다.
:::

:::check[같은 공개 열쇠로 만든 암호문 $u$가 있을 때, 원문을 바꾸지 않고 암호문만 새것으로 바꿀 수 있습니까?]
있습니다. $x$를 $U(N)$에서 고르게 골라 $u x^2$으로 바꿉니다. (6)에 의해 이것은 같은 원문의 암호문 전체에서 고르고, 처음 암호문이 무엇이었는지와 상관없습니다. (4)에서 $0$의 암호문을 곱한 것이기도 합니다.
:::

---
title: 대칭 암호 체계
title_en: Symmetric Encryption Scheme
aliases: [대칭 암호, 비밀 열쇠 암호, 무작위 원소, 암호화와 복호, 복호의 정확성, symmetric-key encryption, private-key encryption, encryption scheme, shift cipher]
kind: definition
field: information-theory
msc: ["94A60"]
level: undergrad
summary: 두 사람이 같은 열쇠로 원문을 암호문으로 바꾸고 되돌리는 방법을, 유한집합 위의 두 함수와 열쇠와 난수의 분포로 정의한다. 열쇠와 난수가 무엇이든 복호가 원문을 준다는 것이 조건이다. 이 강의에서 쓰는 확률의 약속과, 독립인 값 하나를 고정하고 계산하는 식도 여기에 둔다.
requires: [finite-set, number-of-elements-is-unique, injective-surjective-bijective, sum-over-a-finite-set, discrete-probability-space, uniform-distribution, random-variable-and-its-distribution, joint-distribution, independent-random-variables, conditional-probability, law-of-total-probability, properties-of-probability, integers-modulo-n]
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "Definition 1, p. 8; 1.2절, p. 3"
    checked: original
    note: "출처는 길이가 정해진 0 과 1 의 단어를 다루고, 확률적 알고리즘 Enc, Dec 에 대하여 복호가 원문을 줄 확률이 1 이라는 것을 조건으로 둔다. 이 항목은 아무 유한집합에서 적고, 암호화의 난수를 함수의 변수로 드러내고, 복호에는 난수를 두지 않으며, 확률이 0 인 난수에서도 복호가 옳다고 요구한다. 열쇠의 분포가 균등하지 않아도 된다. 예 '글자를 미는 암호'의 식은 1.2절에 카이사르의 암호와 함께 나온다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "Defining encryptions, lec_01_introduction.md:119–126, #encryptiondef; Achieving perfect secrecy, lec_01_introduction.md:487–492, #onetimepad 의 증명; Adding probability into the picture, lec_01_introduction.md:576–586, #addingprobrem"
    checked: original
    note: "출처의 첫 정의 #encryptiondef 는 암호화와 복호가 난수를 쓰지 않는 다항 시간 함수이고 암호문의 길이가 정해진 경우이며, 뒤의 참고 #addingprobrem 에서 난수를 쓰는 경우를 말한다. 이 항목의 (3)이 앞의 경우이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
유한집합과 원소의 개수 $|A|$는 [[finite-set]], [[number-of-elements-is-unique|원소의 개수]]의 것이고, 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이다.

**확률의 약속.** 이 강의에서 확률은 표본공간이 유한집합인 [[discrete-probability-space|이산 확률공간]] 위에서만 생각한다. $S$가 집합일 때 그런 확률공간의 표본공간에서 $S$로의 함수 $X$를 $S$의 **무작위 원소**(random element)라 한다. 사건 $\{X \in B\}$, 분포, "따른다", "같은 분포를 갖는다", 함수를 합성한 $f(X)$는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이고, $(X, Y)$는 [[joint-distribution|결합분포와 주변분포]]의 것이며, 독립과 서로 독립은 [[independent-random-variables|독립인 확률변수]]의 것이다. 공집합이 아닌 유한집합 $S$ 위의 [[uniform-distribution|균등 분포]]를 따르는 무작위 원소를 $S$에서 **균등하다**고 한다.

**대칭 암호 체계.** 다음으로 이루어진 것을 **대칭 암호 체계**(symmetric encryption scheme)라 한다.

- 공집합이 아닌 유한집합 $\mathcal{M}$, $\mathcal{K}$, $\mathcal{C}$, $\Omega$. 그 원소를 차례로 **원문**(plaintext), **열쇠**(key), **암호문**(ciphertext), **난수**(coins)라 한다.
- 값이 $0$ 이상이고 합이 $1$인 함수 $\kappa : \mathcal{K} \to \mathbb{R}$와 $\mu : \Omega \to \mathbb{R}$. 차례로 열쇠의 분포와 난수의 분포이다.
- 함수 $\operatorname{Enc} : \mathcal{K} \times \Omega \times \mathcal{M} \to \mathcal{C}$(**암호화**)와 $\operatorname{Dec} : \mathcal{K} \times \mathcal{C} \to \mathcal{M}$(**복호**)으로서, 모든 $k \in \mathcal{K}$, $\omega \in \Omega$, $m \in \mathcal{M}$에서
  $$
  \operatorname{Dec}\bigl(k, \operatorname{Enc}(k, \omega, m)\bigr) = m
  $$
  인 것. 이 조건을 **복호의 정확성**이라 한다.

$(k, \omega)$에서의 값이 $\kappa(k)\mu(\omega)$인 함수는 $\mathcal{K} \times \Omega$ 위의 확률 질량 함수이다. 이 확률공간에서 $(k, \omega)$를 $k$로, $\omega$로 보내는 두 함수를 $K$와 $W$로 쓰면 둘은 독립이고 차례로 $\kappa$, $\mu$를 따른다. $m \in \mathcal{M}$에 대하여 $\mathcal{C}$의 무작위 원소 $\operatorname{Enc}(K, W, m)$을 줄여 $\operatorname{Enc}(K, m)$으로 쓴다. $|\Omega| = 1$이면 체계가 **결정적**(deterministic)이라 하고, $\operatorname{Enc}(k, \omega, m)$을 $\operatorname{Enc}(k, m)$으로 쓴다.

다음이 성립한다.

1. (하나를 고정하기) $S$, $T$, $V$가 집합, $X$와 $Y$가 한 확률공간 위의 독립인 $S$, $T$의 무작위 원소이고 $\varphi : S \times T \to V$가 함수라 하자.
   - (i) $P(X = x) > 0$인 $x \in S$와 $B \subseteq V$에서 $P(\varphi(X, Y) \in B \mid X = x) = P(\varphi(x, Y) \in B)$이고
     $$
     \begin{aligned}
     &P\bigl(\varphi(X, Y) \in B\bigr) \\
     &= \sum_{x \in X(\Omega')} \Bigl( P(X = x) \\
     &\qquad \cdot P\bigl(\varphi(x, Y) \in B\bigr) \Bigr)
     \end{aligned}
     $$
     이다. $\Omega'$은 그 확률공간의 표본공간이다.
   - (ii) $P(X = x) > 0$인 모든 $x$에서 $\varphi(x, Y)$가 같은 분포를 가지면, $\varphi(X, Y)$도 그 분포를 갖고 $X$와 $\varphi(X, Y)$는 독립이다.
2. (암호문이 정하는 원문) 대칭 암호 체계에서 $k \in \mathcal{K}$, $c \in \mathcal{C}$이면 $\operatorname{Enc}(k, \omega, m) = c$인 $\omega \in \Omega$가 있는 원문 $m$은 많아야 하나이고, 있으면 $\operatorname{Dec}(k, c)$이다. 따라서 $|\mathcal{M}| \le |\mathcal{C}|$이다.
3. (결정적인 체계) 체계가 결정적이면 모든 $k \in \mathcal{K}$에서 $m$을 $\operatorname{Enc}(k, m)$으로 보내는 함수 $\mathcal{M} \to \mathcal{C}$는 단사이다. 거꾸로 $\mathcal{M}$, $\mathcal{K}$, $\mathcal{C}$가 공집합이 아닌 유한집합이고 $k \in \mathcal{K}$마다 단사 $E_k : \mathcal{M} \to \mathcal{C}$가 정해져 있으면, $\operatorname{Enc}(k, m) = E_k(m)$이고 복호의 정확성을 만족하는 $\operatorname{Dec}$이 있다.
:::

:::english
**Conventions on probability.** In this course probability is considered only on discrete probability spaces whose sample space is finite. For a set $S$, a function $X$ from such a sample space to $S$ is called a **random element** of $S$. Events $\{X \in B\}$, distributions, having the same distribution, $f(X)$, $(X, Y)$ and independence are as in the earlier items. A random element following the uniform distribution on a nonempty finite set $S$ is called **uniform** on $S$.

**Symmetric encryption schemes.** A **symmetric encryption scheme** consists of the following.

- Nonempty finite sets $\mathcal{M}$, $\mathcal{K}$, $\mathcal{C}$, $\Omega$, whose elements are called **plaintexts**, **keys**, **ciphertexts** and **coins** respectively.
- Functions $\kappa : \mathcal{K} \to \mathbb{R}$ and $\mu : \Omega \to \mathbb{R}$ with nonnegative values and sum $1$: the distribution of the key and that of the coins.
- Functions $\operatorname{Enc} : \mathcal{K} \times \Omega \times \mathcal{M} \to \mathcal{C}$ (**encryption**) and $\operatorname{Dec} : \mathcal{K} \times \mathcal{C} \to \mathcal{M}$ (**decryption**) such that $\operatorname{Dec}(k, \operatorname{Enc}(k, \omega, m)) = m$ for all $k$, $\omega$, $m$ (**correctness**).

The function with value $\kappa(k)\mu(\omega)$ at $(k, \omega)$ is a probability mass function on $\mathcal{K} \times \Omega$. On this space let $K$ and $W$ be the two coordinate functions; they are independent and follow $\kappa$ and $\mu$. For $m \in \mathcal{M}$ the random element $\operatorname{Enc}(K, W, m)$ of $\mathcal{C}$ is written $\operatorname{Enc}(K, m)$. If $|\Omega| = 1$ the scheme is called **deterministic** and $\operatorname{Enc}(k, \omega, m)$ is written $\operatorname{Enc}(k, m)$.

The following hold.

1. (Fixing one value) Let $S$, $T$, $V$ be sets, $X$ and $Y$ independent random elements of $S$ and $T$ on one probability space with sample space $\Omega'$, and $\varphi : S \times T \to V$ a function.
   - (i) For $x \in S$ with $P(X = x) > 0$ and $B \subseteq V$, $P(\varphi(X, Y) \in B \mid X = x) = P(\varphi(x, Y) \in B)$, and $P(\varphi(X, Y) \in B) = \sum_{x \in X(\Omega')} P(X = x)\,P(\varphi(x, Y) \in B)$.
   - (ii) If $\varphi(x, Y)$ has the same distribution for all $x$ with $P(X = x) > 0$, then $\varphi(X, Y)$ has that distribution too, and $X$ and $\varphi(X, Y)$ are independent.
2. (The plaintext determined by a ciphertext) In a symmetric encryption scheme, for $k \in \mathcal{K}$ and $c \in \mathcal{C}$ there is at most one plaintext $m$ for which some $\omega \in \Omega$ satisfies $\operatorname{Enc}(k, \omega, m) = c$, and if there is one it is $\operatorname{Dec}(k, c)$. Hence $|\mathcal{M}| \le |\mathcal{C}|$.
3. (Deterministic schemes) If the scheme is deterministic, then for every $k \in \mathcal{K}$ the function $\mathcal{M} \to \mathcal{C}$ sending $m$ to $\operatorname{Enc}(k, m)$ is injective. Conversely, if $\mathcal{M}$, $\mathcal{K}$, $\mathcal{C}$ are nonempty finite sets and an injection $E_k : \mathcal{M} \to \mathcal{C}$ is given for each $k \in \mathcal{K}$, then there is a $\operatorname{Dec}$ satisfying correctness with $\operatorname{Enc}(k, m) = E_k(m)$.
:::

## 직관

자물쇠가 달린 상자를 떠올려 봅시다. 두 사람이 똑같은 열쇠를 하나씩 나누어 가졌습니다. 한 사람이 편지를 넣고 잠가 보내면 다른 사람이 같은 열쇠로 엽니다. 편지가 원문, 잠긴 상자가 암호문, 잠그는 일이 $\operatorname{Enc}$, 여는 일이 $\operatorname{Dec}$입니다. 잠그는 열쇠와 여는 열쇠가 같아서 "대칭"이라고 합니다.

난수 $\omega$는 잠그는 사람이 그때그때 던지는 동전입니다. 난수가 있으면 같은 원문을 같은 열쇠로 두 번 암호화해도 암호문이 다를 수 있습니다. 여는 사람은 난수를 몰라도 됩니다. 복호의 정확성에서 $\operatorname{Dec}$의 변수에 $\omega$가 없기 때문입니다.

정의가 요구하는 것은 되돌릴 수 있다는 것뿐입니다. 원문을 그대로 암호문으로 내놓는 $\operatorname{Enc}(k, \omega, m) = m$도 대칭 암호 체계입니다. 비밀이 지켜지는지는 따로 정의해야 할 다른 성질입니다.

(1)은 앞으로 거의 모든 증명에서 쓰는 계산입니다. 독립인 두 무작위 원소로 만든 값의 확률을 구할 때, 하나를 정해진 값으로 놓고 다른 하나에 대해서만 확률을 구한 뒤 평균을 내면 됩니다. 정해진 값마다 답이 같으면 평균을 낼 것도 없고, 게다가 결과가 고정한 쪽에 관해 아무것도 말해 주지 않습니다.

## 성질의 증명

:::proof
"독립 (n)"은 [[independent-random-variables|독립인 확률변수]]의 번호이고, "합 (n)"은 [[sum-over-a-finite-set|유한집합 위의 합]]의 번호이다.

먼저 진술 가운데의 확률공간을 확인한다. $\kappa(k)\mu(\omega)$는 $0$ 이상이고 그 합은 합 (8)에 의해 $1 \cdot 1 = 1$이므로 이산 확률공간의 (3)에 의해 확률 질량 함수이다. 합 (7)에 의해 $P(K = k) = \sum_{\omega \in \Omega} \kappa(k)\mu(\omega) = \kappa(k)$이고, 마찬가지 계산 $P(W = \omega) = \sum_{k \in \mathcal{K}} \kappa(k)\mu(\omega) = \mu(\omega)$가 성립한다. $P(K = k, W = \omega) = \kappa(k)\mu(\omega)$이므로 $K$와 $W$는 독립이다.

**(1)** (i) $\{X = x\} \cap \{\varphi(X, Y) \in B\} = \{X = x\} \cap \{\varphi(x, Y) \in B\}$이다. $\varphi(x, Y) \in B$는 $Y$가 $C_x = \{y \in T : \varphi(x, y) \in B\}$에 속한다는 것이므로 독립 (2)의 (i)에 의해
$$
\begin{aligned}
&P\bigl(\{X = x\} \cap \{\varphi(X, Y) \in B\}\bigr) \\
&= P(X = x)\,P\bigl(\varphi(x, Y) \in B\bigr)
\end{aligned}
$$
이다. $P(X = x) > 0$일 때 이것을 $P(X = x)$로 나누면 [[conditional-probability|조건부 확률]]에 관한 식이고, $x \in X(\Omega')$에 대해 더하면 [[law-of-total-probability|전확률 공식]]의 (6)에 의해 둘째 식이다.

(ii) 공통의 분포에서 $B$의 확률을 $\nu(B)$로 쓰자. (i)의 둘째 식에서 $P(X = x) = 0$인 항은 $0$이므로 $P(\varphi(X, Y) \in B) = \sum_{x} P(X = x)\,\nu(B) = \nu(B)$이다. 또 위의 식에서 모든 $x \in S$와 $B \subseteq V$에 대하여 $P(X = x, \varphi(X, Y) \in B) = P(X = x)\,\nu(B)$이다($P(X = x) = 0$이면 양변이 $0$이다). $B$로 원소가 하나인 집합을 넣으면 독립의 정의이다.

**(2)** $\operatorname{Enc}(k, \omega, m) = c$이면 복호의 정확성에 의해 $m = \operatorname{Dec}(k, c)$이므로 그런 $m$은 하나뿐이다. 열쇠 $k$와 난수 $\omega$를 하나씩 정하면 $m$을 $\operatorname{Enc}(k, \omega, m)$으로 보내는 함수는 단사이므로 $|\mathcal{M}| \le |\mathcal{C}|$이다.

**(3)** 앞부분은 (2)에서 나온다. 거꾸로 단사 $E_k$들이 있으면 원문 $m_0$을 하나 정하고, $c = E_k(m)$인 $m$이 있으면 $\operatorname{Dec}(k, c)$를 그 하나뿐인 $m$으로, 없으면 $m_0$으로 정한다. 그러면 $\operatorname{Dec}(k, E_k(m)) = m$이다.
:::

## 예시와 반례

:::example[글자를 미는 암호]
$n \ge 2$가 자연수이고 $\mathcal{M} = \mathcal{K} = \mathcal{C} = \mathbb{Z}_n$([[integers-modulo-n|법 n의 정수]])이라 합시다. $\operatorname{Enc}(k, m) = m + k$, $\operatorname{Dec}(k, c) = c - k$이면 $(m + k) - k = m$이므로 결정적인 대칭 암호 체계입니다. $n = 26$이면 알파벳의 글자를 $k$칸 미는 암호입니다. 글자가 여럿인 글을 같은 $k$로 한 글자씩 밀어도 원문의 집합이 $\mathbb{Z}_{26}$의 원소의 열로 바뀔 뿐 여전히 대칭 암호 체계입니다.
:::

:::example[난수를 쓰는 체계]
$\mathcal{M} = \mathcal{K} = \{0, 1\}$, $\Omega = \{0, 1, 2\}$, $\mathcal{C} = \mathbb{Z}_6$이고, $\operatorname{Enc}(k, \omega, m)$이 $m + k$가 짝수이면 $[2\omega]$, 홀수이면 $[2\omega + 1]$이라 합시다. $c \in \mathbb{Z}_6$이 짝수의 잉여류인지 홀수의 잉여류인지는 정해지므로, $\operatorname{Dec}(k, c)$를 그 홀짝과 $k$의 홀짝이 같으면 $0$, 다르면 $1$로 정하면 복호의 정확성이 성립합니다. 원문 하나와 열쇠 하나에 암호문이 셋씩 있고, 열쇠를 정하면 두 원문의 암호문은 겹치지 않습니다.
:::

:::counterexample[곱해서 숨기려는 시도]
$\mathcal{M} = \mathcal{K} = \mathcal{C} = \mathbb{Z}_{26}$에서 $\operatorname{Enc}(k, m) = km$으로 정하면 대칭 암호 체계가 되지 않습니다. $k = [2]$일 때 $[2][0] = [0] = [2][13]$이므로 $m$을 $km$으로 보내는 함수가 단사가 아니고, (3)에 의해 어떤 $\operatorname{Dec}$도 복호의 정확성을 만족할 수 없습니다.
:::

:::counterexample[독립이 아니면 하나를 고정할 수 없는 예]
$X$가 $\{0, 1\}$에서 균등하고 $Y = X$라 합시다. $x \in \{0, 1\}$을 정하면 $P(x = Y) = 1/2$인데, $P(X = Y) = 1$입니다. (1)에서 $\varphi(x, y)$를 $x = y$이면 $1$, 아니면 $0$으로 두고 $B = \{1\}$로 두면 오른쪽은 $1/2$, 왼쪽은 $1$입니다. $X$와 $Y$가 독립이라는 가정이 필요합니다.
:::

## 확인 질문

:::check[원문이 둘, 암호문이 셋인 체계에서 $\operatorname{Enc}(k, \cdot, \cdot)$의 값으로 암호문 셋이 모두 나올 수 있나요?]
나올 수 있습니다. $\mathcal{M} = \{0, 1\}$, $\mathcal{C} = \{a, b, c\}$, $\Omega = \{0, 1\}$, $|\mathcal{K}| = 1$이고 $\operatorname{Enc}(k, \omega, 0)$이 $\omega = 0$이면 $a$, $\omega = 1$이면 $b$, $\operatorname{Enc}(k, \omega, 1)$은 언제나 $c$라 하면 됩니다. $a$와 $b$는 $0$으로, $c$는 $1$로 복호합니다. 결정적인 체계라면 열쇠 하나에서 나오는 암호문은 원문의 수인 둘뿐입니다.
:::

:::check[독립이고 $\{0, 1\}$에서 균등한 $X$, $Y$에서 $X$와 $XY$는 독립인가요?]
아닙니다. $x = 0$을 고정하면 $xY$는 늘 $0$이고 $x = 1$을 고정하면 $xY = Y$는 균등하므로 (1)의 (ii)의 조건이 성립하지 않습니다. 실제로 $P(X = 0, XY = 1) = 0$이지만 $P(X = 0)P(XY = 1) = \tfrac{1}{2} \cdot \tfrac{1}{4}$입니다.
:::

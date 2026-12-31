---
title: 이산로그와 디피–헬먼 문제의 난이도
title_en: Hardness of the Discrete Logarithm and Diffie–Hellman Problems
aliases: [디피–헬먼 문제, 계산 디피–헬먼 문제, 결정 디피–헬먼 문제, CDH, DDH, Diffie–Hellman problems, computational Diffie–Hellman problem, decisional Diffie–Hellman problem]
kind: definition
field: information-theory
msc: ["94A60", "68Q17", "11Y16"]
level: undergrad
summary: 정해 둔 유한 순환군에서 이산로그 문제, 두 거듭제곱에서 공통값을 구하는 문제, 공통값과 무작위 원소를 구별하는 문제가 크기 s 인 공격자에게 어렵다는 것을 확률로 정의한다. 구별하기가 어려우면 구하기가 어렵고 구하기가 어려우면 이산로그가 어렵다는 것, 이산로그는 무작위 입력에서만큼 모든 입력에서 쉽다는 것, 군의 원소의 개수가 짝수이면 구별하기가 쉽다는 것을 증명한다.
requires: [group, power-in-a-group, laws-of-exponents, order-of-an-element, order-of-a-power, cyclic-subgroup, order-of-cyclic-subgroup, congruence-modulo-n, residues-modulo-n, discrete-logarithm-problem, double-and-add, group-of-units-modulo-n, discrete-probability-space, uniform-distribution, product-probability-space, random-variable-and-its-distribution, independent-random-variables, properties-of-probability, boolean-circuit, adversary-with-queries, computational-indistinguishability]
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "13.4절 The Decision Diffie-Hellman Assumption, pp. 88–89, Definition 58 (p. 89); 13.5절 Decision Diffie Hellman and Quadratic Residues, pp. 89–91"
    checked: original
    note: "출처의 Definition 58 은 순환군과 생성원과 원소의 개수를 분포로 고르고, 군과 생성원 하나를 정해 두어도 된다고 덧붙인다. 이 항목은 정해 두는 쪽을 쓴다. 출처는 셋째 원소가 이차잉여일 확률이 3/4 와 1/2 로 다르다는 것으로 구별하고, 이 항목의 (4)는 세 원소를 함께 보아 이점 1/2 을 얻는다. '$11$을 법으로 하는 곱셈군에서 공통값의 짝홀'의 p = 11 과 확률 3/4, 1/2 이 13.5절에 있고, '원소가 $5$개인 부분군'은 p. 90–91 의, p = 2q + 1 일 때의 이차잉여의 군이다. 결정 디피–헬먼 가정이 이산로그가 어렵다는 가정보다 조금 세다는 말은 p. 89 에 있다. (1)과 (2)를 이으면 그 말의 한쪽이 된다."
  - ref: smith-pre-and-post-quantum-diffie-hellman
    loc: "2절 Abstract groups and discrete logarithms, p. 4, Definition 1; 3절 Pre-quantum Diffie–Hellman, pp. 5–6, Definition 2 (p. 6)"
    checked: original
    note: "출처는 이산로그 문제와 계산 디피–헬먼 문제를 문제의 이름으로만 정의하고, 이산로그의 무작위 자기 환원을 (3)과 같은 방법으로 문장으로 설명하며(p. 4), 이산로그를 풀면 계산 디피–헬먼 문제가 풀린다고 적는다(p. 6). 이 항목은 (2)와 (3)에서 여기에 확률과 크기를 단다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "Diffie-Hellman Encryption (aka El-Gamal), lec_10_public_key_intro.md:249–263, #dhinseclem; 320–322, #ddhrem; 연습문제, 729–752, #quadresidueex2"
    checked: original
    note: "결정 디피–헬먼 가정이 계산 디피–헬먼 가정을 준다는 것과, 원소가 짝수 개인 군에서는 결정 디피–헬먼 가정이 성립하지 않는다는 것을 증명 없이 적는다. 앞의 것이 (1), 뒤의 것이 (4)이다. (4)의 판별자가 쓰는, 위수의 절반을 지수로 올려 제곱인지 가리는 방법은 #quadresidueex2 에 증명이 있다. 이산로그를 풀면 이 암호가 깨진다는 #dhinseclem 은 (2)와 이어진다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
연산을 곱셈으로 쓰는 유한 [[cyclic-subgroup|순환군]] $G$와 그 생성원 $g$를 정해 두고 $N = |G| \ge 2$라 하자. $g$의 [[order-of-an-element|위수]]는 $N$이다. 항등원은 $e_G$로 쓰고 거듭제곱은 [[power-in-a-group|군의 거듭제곱]]의 것이다. $n \ge 1$이고 $G$의 원소를 $\{0, 1\}^n$의 서로 다른 단어로 나타내기로 정해 두며, 원소와 그 단어를 같은 글자로 쓴다. $L$을 $N \le 2^L$인 가장 작은 자연수라 하고, 길이 $L$인 단어를 이진 표기로 보아 $0$ 이상 $2^L - 1$ 이하의 정수로 읽는다. $u, v \in G$를 나타내는 두 단어를 받아 $uv$를 나타내는 단어를 내는 회로 하나를 정하고 그 크기를 $r_G$라 하자. 다른 단어를 받았을 때의 출력은 무엇이어도 된다. 회로의 크기, 공격자, 질문이 $0$번인 공격자, 판별자는 [[adversary-with-queries|공격자와 응답자]]의 것이고, $\mathcal{A}(y)$는 질문이 $0$번인 공격자 $\mathcal{A}$가 여는 단어 $y$를 받았을 때의 출력이다. $X$, $Y$, $Z$는 $\{0, 1, \dots, N - 1\}$ 위의 [[uniform-distribution|균등 분포]]를 따르는 [[independent-random-variables|서로 독립인 확률변수]]이다. $s \ge 0$은 정수, $\varepsilon \ge 0$은 실수이다. 다음 세 말은 모두 $g$와 위의 표기에 대한 것이고, 공격자는 모두 질문이 $0$번이고 크기가 $s$ 이하이다.

- **이산로그 문제가 $(s, \varepsilon)$-어렵다**는 것은 출력의 길이가 $L$인 모든 $\mathcal{A}$에서 $P(g^{\mathcal{A}(g^X)} = g^X) \le \varepsilon$이라는 것이다.
- **계산 디피–헬먼 문제**(computational Diffie–Hellman problem, CDH)가 $(s, \varepsilon)$-어렵다는 것은 출력의 길이가 $n$인 모든 $\mathcal{A}$에서 $P(\mathcal{A}(g^X, g^Y) = g^{XY}) \le \varepsilon$이라는 것이다. 여기서 $\mathcal{A}$가 받는 것은 $g^X$과 $g^Y$의 두 단어를 이은 단어이다.
- **결정 디피–헬먼 문제**(decisional Diffie–Hellman problem, DDH)가 $(s, \varepsilon)$-어렵다는 것은 세 원소의 단어를 이은 단어 $(g^X, g^Y, g^{XY})$와 $(g^X, g^Y, g^Z)$가 [[computational-indistinguishability|(s, ε)-구별되지 않는다]]는 것이다. 곧 모든 판별자 $D$에서
  $$
  \begin{aligned}
  \bigl| &P(D(g^X, g^Y, g^{XY}) = 1) \\
  &- P(D(g^X, g^Y, g^Z) = 1) \bigr| \le \varepsilon
  \end{aligned}
  $$
  이라는 것이다.

다음이 성립한다.

1. (DDH에서 CDH로) DDH가 $(s + 5n, \varepsilon)$-어려우면 CDH는 $(s, \varepsilon + 1/N)$-어렵다.
2. (CDH에서 이산로그로) CDH가 $(s + 2(L - 1)r_G + L(3n + 1), \varepsilon)$-어려우면 이산로그 문제는 $(s, \varepsilon)$-어렵다.
3. (이산로그의 무작위 자기 환원) $(\Omega, m)$이 유한한 [[discrete-probability-space|이산 확률공간]]이고 $A : G \times \Omega \to \mathbb{Z}$가 함수라 하자. $X$와 독립으로 $\omega$를 $(\Omega, m)$에서 골랐을 때 $g^{A(g^X, \omega)} = g^X$일 확률을 $\delta$라 하면, $h \in G$가 무엇이든 $g^{A(h g^X, \omega) - X} = h$일 확률은 $\delta$이다. 이것을 서로 독립으로 $k$번 하여 한 번도 성립하지 않을 확률은 $(1 - \delta)^k$이다($k$는 자연수).
4. (원소가 짝수 개인 군) $N$이 짝수이면, 크기가 $6(L - 1)r_G + 6n + 6$ 이하인 판별자 $D$로서
   $$
   \begin{aligned}
   P(D(g^X, g^Y, g^{XY}) = 1) &= 1, \\
   P(D(g^X, g^Y, g^Z) = 1) &= \frac{1}{2}
   \end{aligned}
   $$
   인 것이 있다. 따라서 이때 $s \ge 6(L - 1)r_G + 6n + 6$이고 DDH가 $(s, \varepsilon)$-어려우면 $\varepsilon \ge 1/2$이다.

연산을 덧셈으로 쓰는 군에서는 $g^x$을 정수배 $x \cdot g$로, $uv$를 $u + v$로 바꾸어 같은 정의와 진술을 쓴다.
:::

:::english
Fix a finite cyclic group $G$ written multiplicatively and a generator $g$ of it, and let $N = |G| \ge 2$; the order of $g$ is $N$. The identity is written $e_G$. Let $n \ge 1$ and fix a representation of the elements of $G$ by distinct words of $\{0, 1\}^n$; an element and its word are denoted by the same letter. Let $L$ be the least natural number with $N \le 2^L$, and read words of length $L$ as integers from $0$ to $2^L - 1$ in binary notation. Fix a circuit that receives the words of $u, v \in G$ and outputs the word of $uv$, and let $r_G$ be its size; its output on other words may be anything. The size of circuits, adversaries, adversaries making $0$ queries and distinguishers are those of adversaries and responders, and $\mathcal{A}(y)$ is the output of an adversary $\mathcal{A}$ making $0$ queries on the opening word $y$. $X$, $Y$, $Z$ are independent random variables uniformly distributed on $\{0, 1, \dots, N - 1\}$. Let $s \ge 0$ be an integer and $\varepsilon \ge 0$ a real number. The following three notions all refer to $g$ and the notation above, and all adversaries make $0$ queries and have size at most $s$.

- **The discrete logarithm problem is $(s, \varepsilon)$-hard** if $P(g^{\mathcal{A}(g^X)} = g^X) \le \varepsilon$ for every $\mathcal{A}$ with output of length $L$.
- The **computational Diffie–Hellman problem** (CDH) is $(s, \varepsilon)$-hard if $P(\mathcal{A}(g^X, g^Y) = g^{XY}) \le \varepsilon$ for every $\mathcal{A}$ with output of length $n$. Here $\mathcal{A}$ receives the concatenation of the two words of $g^X$ and $g^Y$.
- The **decisional Diffie–Hellman problem** (DDH) is $(s, \varepsilon)$-hard if the concatenations $(g^X, g^Y, g^{XY})$ and $(g^X, g^Y, g^Z)$ of the words of three elements are $(s, \varepsilon)$-indistinguishable, that is, if for every distinguisher $D$
  $$
  \begin{aligned}
  \bigl| &P(D(g^X, g^Y, g^{XY}) = 1) \\
  &- P(D(g^X, g^Y, g^Z) = 1) \bigr| \le \varepsilon.
  \end{aligned}
  $$

The following hold.

1. (From DDH to CDH) If DDH is $(s + 5n, \varepsilon)$-hard, then CDH is $(s, \varepsilon + 1/N)$-hard.
2. (From CDH to the discrete logarithm) If CDH is $(s + 2(L - 1)r_G + L(3n + 1), \varepsilon)$-hard, then the discrete logarithm problem is $(s, \varepsilon)$-hard.
3. (Random self-reduction of the discrete logarithm) Let $(\Omega, m)$ be a finite discrete probability space and $A : G \times \Omega \to \mathbb{Z}$ a function. Let $\delta$ be the probability that $g^{A(g^X, \omega)} = g^X$ when $\omega$ is chosen from $(\Omega, m)$ independently of $X$. Then for every $h \in G$ the probability that $g^{A(h g^X, \omega) - X} = h$ is $\delta$. If this is done $k$ times independently, the probability that it never holds is $(1 - \delta)^k$ ($k$ a natural number).
4. (Groups with an even number of elements) If $N$ is even, there is a distinguisher $D$ of size at most $6(L - 1)r_G + 6n + 6$ with
   $$
   \begin{aligned}
   P(D(g^X, g^Y, g^{XY}) = 1) &= 1, \\
   P(D(g^X, g^Y, g^Z) = 1) &= \frac{1}{2}.
   \end{aligned}
   $$
   Hence if in this case $s \ge 6(L - 1)r_G + 6n + 6$ and DDH is $(s, \varepsilon)$-hard, then $\varepsilon \ge 1/2$.

For groups written additively the same definitions and statements are used with $g^x$ replaced by the multiple $x \cdot g$ and $uv$ by $u + v$.
:::

## 직관

두 사람이 전화로 $g^X$과 $g^Y$을 주고받고 저마다 $g^{XY}$을 얻는 것이 [[diffie-hellman-key-exchange|디피–헬먼 키 교환]]입니다. 엿듣는 사람에게 세 가지 물음을 던질 수 있습니다.

- 이산로그: $g^X$을 만든 지수를 찾을 수 있는가?
- CDH: 지수는 몰라도 좋으니 공통값 $g^{XY}$을 구할 수 있는가?
- DDH: 구하지 못해도 좋으니, 누가 보여 준 원소가 공통값인지 아무렇게나 고른 원소인지 가려낼 수 있는가?

아래로 갈수록 엿듣는 사람에게 바라는 것이 적습니다. 그래서 아래의 물음이 어렵다는 가정이 더 강한 가정입니다. (1)과 (2)가 이 순서를 정확한 수로 적은 것입니다. 거꾸로 이산로그가 어려우면 CDH도 어려운지는 이 항목이 다루지 않습니다.

(3)은 이산로그가 "가끔만 어려운" 문제가 아니라는 말입니다. 풀고 싶은 $h$에 무작위 원소를 곱해 섞으면 고른 입력이 되므로, 고른 입력의 $\delta$ 만큼을 푸는 방법이 있으면 모든 입력을 $\delta$의 확률로 풉니다.

(4)는 DDH가 군을 가리는 물음임을 보여 줍니다. 원소가 짝수 개이면 $g^x$에서 $x$가 짝수인지 홀수인지가 새어 나갑니다. $XY$가 짝수인 것은 $X$나 $Y$가 짝수일 때이므로, 공통값의 짝홀은 나머지 둘에서 미리 압니다. 무작위 원소는 반의 확률로 이 규칙을 어깁니다. 그래서 $p$가 홀수인 소수일 때 [[group-of-units-modulo-n|법 p의 단원군]] 전체는 DDH에 쓸 수 없고, 원소의 개수가 큰 소수인 부분군을 쓰는 것을 생각합니다. 그런 군에서 DDH가 정말 어렵다는 것은 증명된 사실로 쓰지 않습니다. 뒤의 정리는 "어렵다면"이라는 꼴로만 말합니다.

여기서는 군과 $g$를 하나로 정해 두었습니다. 공격자의 조언에는 이 군에 대해 미리 계산한 것을 얼마든지 적어 둘 수 있으므로, 이 정의에서 어렵다는 것은 미리 준비한 공격자에게도 어렵다는 뜻입니다.

## 성질의 증명

:::proof
**(1)** $\mathcal{A}$가 출력의 길이가 $n$이고 크기가 $s$ 이하인 공격자라 하고 $p = P(\mathcal{A}(g^X, g^Y) = g^{XY})$이라 하자. 판별자 $D(a, b, c)$를 $\mathcal{A}(a, b) = c$이면 $1$, 아니면 $0$으로 정하면 크기가 $s + 5n$ 이하이다(공격자와 응답자의 (4)). $P(D(g^X, g^Y, g^{XY}) = 1) = p$이다. $Z$는 $(X, Y)$와 독립이고 $g^Z$은 $G$ 위의 균등 분포를 따르므로, $X$, $Y$의 값을 고정할 때마다 $g^Z$이 정해진 단어 $\mathcal{A}(g^X, g^Y)$와 같을 확률은 $1/N$ 이하이다. 따라서 $P(D(g^X, g^Y, g^Z) = 1) \le 1/N$이고, 가정에 의해 $p \le \varepsilon + 1/N$이다.

**(2)** $\mathcal{A}$가 출력의 길이가 $L$이고 크기가 $s$ 이하인 공격자라 하자. $a, b \in G$를 받아 $k = \mathcal{A}(a)$를 구하고 $b^k$을 내는 공격자 $\mathcal{B}$를 만든다. $k$의 이진 표기의 글자를 위 자리부터 $k_1, \dots, k_L$이라 하고, $w_1$을 $k_1 = 1$이면 $b$, $k_1 = 0$이면 $e_G$로 둔다. $2 \le i \le L$에서 $w_i$를 $k_i = 1$이면 $w_{i-1}^2 b$, $k_i = 0$이면 $w_{i-1}^2$으로 둔다. $w_i$는 처음 $i$개의 글자가 나타내는 수를 지수로 한 $b$의 거듭제곱이므로 $w_L = b^k$이다. 곱셈은 $2(L - 1)$번, 두 단어 가운데 하나를 고르는 일은 $L$번이므로 $\mathcal{B}$의 크기는 $s + 2(L - 1)r_G + L(3n + 1)$ 이하이다. $g^{\mathcal{A}(g^X)} = g^X$이면 $k = \mathcal{A}(g^X)$에서
$$
(g^Y)^k = (g^k)^Y = (g^X)^Y = g^{XY}
$$
이므로 $\mathcal{B}(g^X, g^Y) = g^{XY}$이다. 따라서 $P(g^{\mathcal{A}(g^X)} = g^X) \le \varepsilon$이다.

**(3)** $h = g^c$인 정수 $c$를 잡는다. $X$에 $X + c$를 $N$으로 나눈 나머지를 대응시키는 것은 $\{0, \dots, N - 1\}$의 전단사이므로, 이 나머지를 $X'$이라 하면 $X'$은 $X$와 같은 분포를 갖고 $\omega$와 독립이며 $h g^X = g^{X'}$이다. $a = A(h g^X, \omega) = A(g^{X'}, \omega)$라 하면, $g^{a - X} = h$인 것은 정확히 $g^a = h g^X = g^{X'}$일 때이다. 그 확률은 $\delta$이다. $k$번을 서로 독립으로 하면 모두 성립하지 않을 확률은 [[product-probability-space|곱 확률공간]]의 (3)에 의해 $(1 - \delta)^k$이다.

**(4)** $N = 2M$이라 하자. 원소의 위수의 (2)에 의해 정수 $x$에 대하여 $(g^x)^M = e_G$인 것은 정확히 $2M \mid xM$일 때, 곧 $x$가 짝수일 때이다. $u \in G$에 대하여 $\chi(u)$를 $u^M = e_G$이면 $1$, 아니면 $0$이라 하자. $D(a, b, c)$를, $\chi(a)$와 $\chi(b)$의 논리합이 $\chi(c)$와 같으면 $1$, 다르면 $0$으로 정한다. $XY$가 짝수인 것은 정확히 $X$나 $Y$가 짝수일 때이므로 $D(g^X, g^Y, g^{XY}) = 1$이다. $0, 1, \dots, N - 1$ 가운데 짝수는 $M$개, 홀수는 $M$개이므로 $\chi(g^Z)$은 $1/2$의 확률로 $1$, $1/2$의 확률로 $0$이고 $(X, Y)$와 독립이다. 따라서 $D(g^X, g^Y, g^Z) = 1$일 확률은 $1/2$이다.

크기를 센다. $M \le 2^{L-1}$이므로 [[double-and-add|두 배와 더하기]]의 (다)와 (마)에 의해 $M$제곱은 곱셈 $2(L - 1)$번 이하이다. $u^M$을 $e_G$의 단어와 견주는 데 $2n$, 논리합에 $1$, 두 글자가 같은지 보는 데 $5$ 이하가 든다. 모두 $3 \cdot 2(L - 1)r_G + 3 \cdot 2n + 1 + 5$ 이하이다. DDH가 $(s, \varepsilon)$-어렵고 $s$가 이 값 이상이면 $1 - 1/2 \le \varepsilon$이다.
:::

## 예시와 반례

:::example[$11$을 법으로 하는 곱셈군에서 공통값의 짝홀]
$G = U(11)$, $g = 2$, $N = 10$입니다. $M = 5$이고 $u^5$은 $u$가 $1$, $3$, $4$, $5$, $9$이면 $1$, 아니면 $10$입니다. $X = 3$, $Y = 6$이면 $g^X = 8$, $g^Y = 9$, $g^{XY} = 2^{18} \equiv 3$입니다. $9$와 $3$은 지수가 짝수인 쪽이고, 규칙대로입니다. 누가 $(8, 9, 7)$을 보여 주면 $7 = 2^7$은 지수가 홀수인 쪽이므로 공통값이 아니라고 말할 수 있습니다.

셋째 원소 하나만 보아도 차이가 있습니다. $XY$가 짝수일 확률은 $3/4$이고 $Z$가 짝수일 확률은 $1/2$입니다. 세 원소를 함께 보면 (4)처럼 차이가 $1/2$로 커집니다.
:::

:::example[원소가 $5$개인 부분군]
$G = \langle 4 \rangle = \{1, 3, 4, 5, 9\}$($11$을 법으로 하는 곱셈)은 원소가 $5$개이므로 (4)를 쓸 수 없습니다. 그렇다고 DDH가 어려운 것은 아닙니다. $X$, $Y$의 값이 $25$쌍뿐이어서, 두 분포를 표로 만들어 견주는 작은 회로가 있습니다. $(s, \varepsilon)$의 값은 군의 크기와 함께 보아야 합니다.
:::

:::counterexample[이산로그가 쉬우면 셋 다 쉬운 예]
$(\mathbb{Z}_N, +)$에서 $g = [1]$이면 $x \cdot g = [x]$이므로, 원소 $[x]$를 $0$ 이상 $N - 1$ 이하인 대표 $x$의 길이 $L$인 이진 표기로 나타낼 때 받은 단어를 그대로 내는 크기 $0$인 공격자가 이산로그 문제를 언제나 풉니다. $(0, \varepsilon)$-어려우려면 $\varepsilon \ge 1$이어야 합니다. 같은 원소의 개수를 가진 순환군이라도 원소를 나타내는 방법에 따라 어려움이 달라집니다.
:::

## 확인 질문

:::check[(1)에서 $1/N$을 뺄 수 없는 까닭은 무엇입니까?]
$g^Z$이 우연히 $g^{XY}$과 같을 수 있기 때문입니다. $\mathcal{A}$가 언제나 공통값을 맞게 구해도 무작위 원소가 바로 그 값이면 판별자 $D$는 $1$을 냅니다. 그 확률이 $1/N$이므로 두 확률의 차는 $1 - 1/N$입니다.
:::

:::check[$\varepsilon < 1/N$이면 이산로그 문제가 $(0, \varepsilon)$-어려울 수 있습니까?]
없습니다. 언제나 $0$을 내는 공격자는 $X = 0$일 때 맞히므로 확률이 $1/N$입니다. 정해진 글자를 내는 것은 조언을 그대로 내는 것이어서 게이트가 들지 않습니다. 따라서 $\varepsilon \ge 1/N$이어야 합니다.
:::

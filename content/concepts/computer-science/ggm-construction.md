---
title: 골드라이히–골드와서–미칼리 구성
title_en: The Goldreich–Goldwasser–Micali Construction
aliases: [GGM 구성, 생성기로 만든 의사난수 함수, 나무 구성, GGM construction, tree construction, pseudorandom functions from pseudorandom generators]
kind: theorem
field: computer-science
msc: ["94A60", "68Q06"]
level: undergrad
summary: 씨앗을 두 배로 늘이는 의사난수 생성기를 이진 나무의 마디마다 하나씩 놓아 의사난수 함수를 만든다. 입력의 글자를 따라 나무를 내려가며 나온 단어가 함수의 값이다. 입력의 길이와 질문의 횟수를 곱한 만큼 이점이 커질 뿐이라는 것을 층마다 바꾸어 가는 혼성 논법으로 증명한다.
requires: [pseudorandom-function, pseudorandom-generator, length-extension-of-pseudorandom-generators, computational-indistinguishability, adversary-with-queries, boolean-circuit, independent-random-variables, uniform-distribution]
proof: full
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "11.2절 Construction of Pseudorandom Functions, p. 70–73, Theorem 51 과 그 증명; Exercise 13, p. 67"
    checked: original
    note: "구성과 층마다 바꾸는 증명의 틀이 같다. 출처의 정리는 질문의 횟수를 공격자의 복잡도로 어림하고 입력의 길이가 씨앗의 길이와 같은 경우이며, 크기의 손실을 차수로만 적는다. 이 항목은 질문의 횟수를 따로 적고 상수를 계산했다. 나무 전체를 채우는 Theorem 50 은 다루지 않는다. Exercise 13 은 두 층짜리 나무의 잎 넷을 이어 적은 것이 생성기라는 것이다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "#prfthm 과 그 증명, lec_05_prf-from-prg.md:17–88"
    checked: original
    note: "같은 구성을 마디를 하나씩 바꾸는 혼성 논법으로 증명한다. 이 항목은 한 층을 한꺼번에 바꾼다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$[\varphi]$, 의사난수 함수와 균등한 무작위 함수는 [[pseudorandom-function|의사난수 함수]]의 것이고, 의사난수 생성기는 [[pseudorandom-generator|의사난수 생성기]]의 것이다. $k, a, q \ge 1$과 $r, s \ge 0$은 정수, $\varepsilon \ge 0$은 실수이다. 단어 $x$의 $i$번째 글자를 $x(i)$로 쓴다.

**구성.** 함수 $G : \{0, 1\}^k \to \{0, 1\}^{2k}$에 대하여 $G(z)$의 처음 $k$글자를 $G_0(z)$, 나머지 $k$글자를 $G_1(z)$라 하자. $K \in \{0, 1\}^k$, $x \in \{0, 1\}^a$에 대하여
$$
\begin{aligned}
&F_K(x) = \\
&\ G_{x(a)}\bigl(\cdots G_{x(2)}(G_{x(1)}(K)) \cdots\bigr)
\end{aligned}
$$
로 정한 $F : \{0, 1\}^k \times \{0, 1\}^a \to \{0, 1\}^k$을 $G$의 **골드라이히–골드와서–미칼리 구성**(GGM construction)이라 한다.

$G$가 크기 $r$인 회로로 계산된다고 하자.

1. (계산) $(K, x)$를 $F_K(x)$로 보내는 함수는 크기가 $a(r + 3k + 1)$ 이하인 회로로 계산된다.
2. (안전성)
   $$
   \begin{aligned}
   T = {}&\frac{q(q - 1)}{2}(5a + 6k + 1) \\
   &+ q(3k + 1) \\
   &+ q(a - 1)(r + 3k + 1)
   \end{aligned}
   $$
   이라 하자. $G$가 $(s + T, \varepsilon)$-의사난수 생성기이면 $F$는 $(s, q, aq\varepsilon)$-의사난수 함수이다.
3. (한 글자만 늘이는 생성기에서) $G' : \{0, 1\}^k \to \{0, 1\}^{k+1}$이 크기 $r'$인 회로로 계산되고, $G$가 $G'$을 $k$번 되풀이한 [[length-extension-of-pseudorandom-generators|출력 늘리기]]의 $G'^{(k)}$라 하자. $r = kr'$이다. $G'$이 $(s + T + (k - 1)r', \varepsilon)$-의사난수 생성기이면 $F$는 $(s, q, akq\varepsilon)$-의사난수 함수이다.
:::

:::english
The responders $[\varphi]$, pseudorandom functions, uniformly random functions and pseudorandom generators are as in the corresponding entries. Here $k, a, q \ge 1$ and $r, s \ge 0$ are integers and $\varepsilon \ge 0$ is real. The $i$th letter of a word $x$ is written $x(i)$.

**Construction.** For a function $G : \{0, 1\}^k \to \{0, 1\}^{2k}$ let $G_0(z)$ be the first $k$ letters of $G(z)$ and $G_1(z)$ the remaining $k$ letters. The function $F : \{0, 1\}^k \times \{0, 1\}^a \to \{0, 1\}^k$ defined for $K \in \{0, 1\}^k$, $x \in \{0, 1\}^a$ by
$$
\begin{aligned}
&F_K(x) = \\
&\ G_{x(a)}\bigl(\cdots G_{x(2)}(G_{x(1)}(K)) \cdots\bigr)
\end{aligned}
$$
is called the **Goldreich–Goldwasser–Micali construction** (GGM construction) from $G$.

Suppose $G$ is computed by a circuit of size $r$.

1. (Computation) The function sending $(K, x)$ to $F_K(x)$ is computed by a circuit of size at most $a(r + 3k + 1)$.
2. (Security) Let
   $$
   \begin{aligned}
   T = {}&\frac{q(q - 1)}{2}(5a + 6k + 1) \\
   &+ q(3k + 1) \\
   &+ q(a - 1)(r + 3k + 1).
   \end{aligned}
   $$
   If $G$ is an $(s + T, \varepsilon)$-pseudorandom generator, then $F$ is an $(s, q, aq\varepsilon)$-pseudorandom function.
3. (From a generator with one extra letter) Let $G' : \{0, 1\}^k \to \{0, 1\}^{k+1}$ be computed by a circuit of size $r'$, and let $G$ be the $k$-fold iteration $G'^{(k)}$ of the length extension entry, so that $r = kr'$. If $G'$ is an $(s + T + (k - 1)r', \varepsilon)$-pseudorandom generator, then $F$ is an $(s, q, akq\varepsilon)$-pseudorandom function.
:::

## 직관

족보를 거꾸로 그린 나무를 떠올려 봅시다. 맨 위에 조상 $K$가 있고, 누구나 자식이 둘이며, 부모가 정해지면 두 자식이 $G$로 정해집니다. 왼쪽 자식이 $G_0$, 오른쪽 자식이 $G_1$입니다. 입력 $x$는 "왼쪽, 오른쪽, 오른쪽, …" 하는 길 안내이고, $F_K(x)$는 그 길 끝에 있는 후손입니다. $a$대 후손은 $2^a$명이지만 한 명을 찾는 데는 $a$번만 내려가면 됩니다. [[pseudorandom-generator|생성기]]의 출력을 $k2^a$글자로 늘여 놓고 필요한 자리만 꺼내 보는 셈입니다.

안전한 까닭은 위에서부터 한 대씩 "정말 무작위"로 바꿀 수 있기 때문입니다. 조상 $K$가 균등하면 두 자식 $G(K)$는 균등한 단어 두 개와 구별되지 않으니 균등한 것으로 바꿉니다. 그러면 1대가 모두 균등하고 서로 독립이므로, 같은 까닭으로 2대도 바꿀 수 있습니다. $a$번 바꾸면 맨 아래의 후손이 모두 독립이고 균등한 단어가 되고, 이것이 균등한 무작위 함수입니다.

아래로 갈수록 한 대의 사람이 많아지는 것이 문제처럼 보입니다. 그러나 질문을 $q$번 하는 공격자는 어느 대에서든 $q$명보다 많이 건드리지 못합니다. 그래서 한 대를 바꾸는 값이 $q\varepsilon$이고, 모두 $aq\varepsilon$입니다.

## 증명

:::idea
나무의 $i$번째 층의 단어를 균등한 무작위 함수의 값으로 바꾼 응답자를 $\mathcal{H}_i$라 한다. $\mathcal{H}_{i-1}$과 $\mathcal{H}_i$는 서로 독립인 $q$개의 $G(U_k)$를 쓰는지 $U_{2k}$를 쓰는지만 다르다.
:::

:::hint
$\mathcal{H}_0$은 $[F_K]$이고 $\mathcal{H}_a$는 $[\rho]$임을 확인한다. 이웃한 둘을 견주려면 길이 $2k$인 단어 $q$개를 받아 공격자의 질문에 답하는 중계자를 만든다.
:::

:::hint
질문의 처음 $i - 1$글자가 전에 나온 적이 있으면 그때 쓴 단어를 다시 쓰고, 처음이면 새 단어를 쓴다. $i$번째 글자로 단어의 앞쪽 절반이나 뒤쪽 절반을 고른다.
:::

:::proof
[[adversary-with-queries|공격자와 응답자]]의 번호를 "AQ", [[computational-indistinguishability|계산으로 구별되지 않음]]의 번호를 "CI", [[pseudorandom-function|의사난수 함수]]의 번호를 "RF"를 붙여 인용한다.

**(1)** $K$에서 시작해 $i = 1, \dots, a$에서 차례로 지금의 단어 $z$에서 $G(z)$를 구하고($r$개) $x(i)$로 두 절반 가운데 하나를 고른다. 고르는 데는 AQ (4)에 의해 $3k + 1$개 이하의 게이트가 든다.

**(2)** $0 \le i \le a$에 대하여 $\rho_i$를 $\{0, 1\}^i$ 위의 균등한 무작위 함수로서 값이 $\{0, 1\}^k$에 있는 것이라 하고, 질문 $x$에
$$
\begin{aligned}
&\Phi_i(x) = \\
&\ G_{x(a)}\bigl(\cdots G_{x(i+1)}(\rho_i(x(1) \cdots x(i)))\bigr)
\end{aligned}
$$
로 답하는 응답자를 $\mathcal{H}_i = [\Phi_i]$라 하자. $\{0, 1\}^0$의 원소는 빈 단어 하나이므로 $\rho_0$은 균등한 단어 하나이고 $\mathcal{H}_0 = [F_K]$이다. $\mathcal{H}_a = [\rho_a]$이다.

$1 \le i \le a$라 하자. 여는 단어로 길이 $2k$인 단어 $q$개를 이은 $z_1 z_2 \cdots z_q$를 내고 질문을 받지 않는 응답자를 생각하고, 그 앞에 앉을 중계자 $\mathcal{S}$를 다음과 같이 만든다. 여는 단어는 상태에 적어 두고 $0$을 여는 단어로 낸다($0$은 조언에 적어 둔다). $j$번째 질문 $x_j$를 받으면
- 처음 $i - 1$글자가 $x_j$와 같은 $x_h$가 있는 가장 작은 $h \le j$를 찾아 $z_h$를 고른다. RF (2)의 (ii)의 방법에 의해, $q$번의 질문에 모두
  $$
  \begin{aligned}
  &\frac{q(q-1)}{2} \\
  &\quad \cdot \bigl(5(i - 1) + 3 \cdot 2k + 1\bigr)
  \end{aligned}
  $$
  개 이하의 게이트가 든다($i = 1$이면 늘 $h = 1$이므로 게이트가 들지 않는다).
- $x_j(i) = 0$이면 $z_h$의 처음 $k$글자를, $1$이면 나머지 $k$글자를 고른다. 게이트가 $3k + 1$개 이하이다.
- 고른 단어에서 시작해 $x_j(i + 1), \dots, x_j(a)$를 따라 (1)처럼 내려간 단어로 답한다. 게이트가 $(a - i)(r + 3k + 1)$개 이하이다.

$\mathcal{S}$는 아무것도 묻지 않고 크기가 $T$ 이하이다. 이제 질문 $x_1, \dots, x_q$를 정하고 답의 분포를 보자. $x_j$의 처음 $i - 1$글자를 $x_j'$이라 한다.

*$z_1, \dots, z_q$가 서로 독립이고 $G(U_k)$를 따를 때.* $z_h = G(w_h)$이고 $w_1, \dots, w_q$가 서로 독립이며 균등하다고 하자. $j$번째 답은 $x_j'$이 처음 나온 번호 $h$의 $w_h$에서 시작해 $x_j(i), \dots, x_j(a)$를 따라 내려간 것이다. RF (2)의 (i)과 같은 까닭으로, $w_h$들의 열은 $\rho_{i-1}(x_1'), \dots, \rho_{i-1}(x_q')$과 분포가 같다. 처음 나온 것들은 서로 독립이고 균등하며(RF (1)) 나머지는 같은 규칙으로 되풀이되기 때문이다. 따라서 답의 열의 분포는 $\mathcal{H}_{i-1}$에서와 같다.

*$z_1, \dots, z_q$가 서로 독립이고 균등할 때.* 절반들 $2q$개는 서로 독립이고 $\{0, 1\}^k$에서 균등하다. $j$번째 질문이 고르는 절반은 $x_j'$이 처음 나온 번호 $h$와 글자 $x_j(i)$로 정해지고, 두 질문이 같은 절반을 고르는 것은 정확히 처음 $i$글자가 같을 때이다. 따라서 고른 절반들의 열은 $\rho_i(x_j(1)\cdots x_j(i))$들의 열과 분포가 같고, 답의 열의 분포는 $\mathcal{H}_i$에서와 같다.

$G(U_k) \approx_{s+T,\varepsilon} U_{2k}$이므로 CI (4)에 의해 독립인 $G(U_k)$ $q$개를 이은 단어와 $U_{2kq}$는 $\approx_{s+T,q\varepsilon}$이다. CI (2)의 (ii)를 질문이 $0$번인 두 응답자와 $\mathcal{S}$에 쓰고, 답의 분포가 같은 응답자를 CI (3)의 (iii)으로 바꾸면 $\mathcal{H}_{i-1} \approx_{s,q,q\varepsilon} \mathcal{H}_i$이다. CI (1)로 $i = 1, \dots, a$를 이으면 $[F_K] \approx_{s,q,aq\varepsilon} [\rho_a]$이다.

**(3)** [[length-extension-of-pseudorandom-generators|출력 늘리기]]의 (1)에 의해 $G$는 크기 $kr'$인 회로로 계산되고, 같은 항목의 (2)에 의해 $(s + T, k\varepsilon)$-의사난수 생성기이다. (2)를 쓴다.
:::

## 예시와 반례

:::example[길이 3인 입력 따라가기]
$a = 3$이고 $x = 011$이면 $F_K(011) = G_1(G_1(G_0(K)))$입니다. $x' = 010$이면 $F_K(010) = G_0(G_1(G_0(K)))$입니다. 두 길은 둘째 마디 $z = G_1(G_0(K))$까지 같고, 두 값은 $G(z)$의 뒤쪽 절반과 앞쪽 절반입니다. $z$를 모르는 공격자에게 두 절반이 서로 관계없어 보이는 것이 $G$가 의사난수 생성기라는 말입니다.
:::

:::example[수를 넣어 보기]
$k = a = 128$, $r = 2^{14}$이고 공격자가 $q = 2^{20}$번 묻는다고 합시다. 이점의 손실은 $aq = 2^{27}$배입니다. $T$의 첫 항은 $2^{39} \cdot 1409 < 2^{50}$이고 나머지 항의 합은 $2^{20} \cdot 128 \cdot (2^{14} + 385) < 2^{42}$이므로 $T < 2^{51}$입니다. $G$가 $(2^{80}, 2^{-60})$-의사난수 생성기라면 $F$는 $(2^{79}, 2^{20}, 2^{-33})$-의사난수 함수입니다.
:::

:::counterexample[입력의 길이가 제각각이면]
구성에서 입력의 길이 $a$는 하나로 정해져 있습니다. 길이가 다른 입력을 모두 허락해 $F_K(x)$를 $x$의 길이만큼 내려간 단어로 정하면, $F_K(x0) = G_0(F_K(x))$입니다. $x$와 $x0$을 물은 공격자는 첫 답에서 $G_0$을 직접 계산해 둘째 답과 견줍니다. 크기는 $r + 5k$이고, 길이마다 따로 뽑은 균등한 무작위 함수에서는 두 답이 맞을 확률이 $2^{-k}$이므로 이점이 $1 - 2^{-k}$입니다. $G$가 아무리 좋아도 막을 수 없습니다.
:::

## 확인 질문

:::check[$a = 1$이면 구성과 (2)는 무엇을 말하는가?]
$F_K(0)$과 $F_K(1)$은 $G(K)$의 두 절반입니다. 입력이 둘뿐이므로 이점은 $q\varepsilon$까지 커지지 않습니다. 공격자가 $q$번 물어도 단어 $z_1$ 하나만 쓰이기 때문입니다. (2)의 $aq\varepsilon$은 $q \ge 2$이면 이때 넉넉한 어림입니다.
:::

:::check[증명에서 한 층을 바꿀 때 마디 $2^{i-1}$개를 모두 바꾸지 않아도 되는 까닭은?]
공격자는 답만 보고, 질문 $q$번의 길이 지나는 $i - 1$층의 마디는 많아야 $q$개입니다. 지나지 않은 마디의 단어는 어떤 답에도 쓰이지 않으므로 정하지 않아도 답의 분포가 같습니다.
:::

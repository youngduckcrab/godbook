---
title: 해시한 뒤 의사난수 함수로 인증하기
title_en: Authentication by Hashing and a Pseudorandom Function
aliases: [해시한 뒤 의사난수 함수, hash-then-PRF, Carter-Wegman MAC, 카터–웨그먼 인증, 긴 메시지의 인증]
kind: theorem
field: information-theory
msc: ["94A62", "68Q17"]
level: undergrad
summary: 긴 메시지를 비밀 씨앗으로 고른 보편 해시족의 함수로 줄이고 그 값에 의사난수 함수를 적용한 것이 안전한 꼬리표임을 증명한다. 의사난수 함수는 메시지마다 한 번만 부르고, 손해는 해시값이 겹칠 확률을 메시지의 쌍마다 더한 것이다.
requires: [existence-and-uniqueness-of-finite-fields, symmetric-encryption-scheme, uniform-distribution, independent-random-variables, random-variable-and-its-distribution, properties-of-probability, boolean-circuit, universal-hash-family, adversary-with-queries, computational-indistinguishability, pseudorandom-function, message-authentication-code]
proof: full
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "6.3절 Construction for Messages of Arbitrary Length, pp. 33–35, Theorem 29 (p. 34); 7.1절 CBC-MAC, pp. 37–38; 8.3절 Hash Functions and Authentication, p. 49"
    checked: original
    note: "긴 메시지의 인증을 다루는 부분이다. 6.3절의 구성은 메시지를 m/4 글자 조각으로 나누어 조각마다 의사난수 함수를 부르는 다른 구성이고, 이 항목은 메시지마다 한 번만 부른다. 의사난수 함수를 무작위 함수로 바꾸고 나쁜 겹침의 확률을 더하는 줄기는 Theorem 29 의 증명과 같고, 겹치는 것이 거기서는 난수 r 이고 여기서는 해시값이다. 꼬리표가 짧은 CBC-MAC 은 7.1절에 증명 없이 있다. 8.3절의 NMAC 은 메시지를 열쇠가 있는 해시로 줄인 뒤 다른 열쇠로 인증하므로 모양이 이 항목과 가깝고, 가정은 충돌 저항과, 길이가 정해진 메시지에서 해시 자체가 안전한 부호라는 것이다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "(Simplified) GCM encryption, lec_06_CCA.md:231–263"
    checked: original
    note: "보편 해시로 암호문을 줄여 인증에 쓴다. 출처는 해시값에 의사난수 순열의 값을 더하고, 이 항목은 해시값을 의사난수 함수에 넣는다. 출처는 그 암호가 고른 암호문 공격에 안전하다는 증명을 연습으로 남긴다. 출처의 보편 해시는 두 값이 함께 고르다는 더 센 조건이고, 겹칠 확률만 어림하는 약한 조건은 각주(243줄)에 있다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
$a, b, k, L \ge 1$과 $s, q, r \ge 0$은 정수이고 $\varepsilon, \delta \ge 0$은 실수이다. $(h_\sigma)_{\sigma \in \mathcal{S}}$는 $\{0, 1\}^L$에서 $\{0, 1\}^a$로의 $\delta$-보편 [[universal-hash-family|해시족]]이고, 모든 $\sigma \in \mathcal{S}$에서 $h_\sigma$가 크기 $r$ 이하인 회로로 계산된다고 하자. $F : \{0, 1\}^k \times \{0, 1\}^a \to \{0, 1\}^b$는 함수이다. 꼬리표, 다시 계산해 확인하기, 강하게 안전하다는 말은 [[message-authentication-code|메시지 인증 부호]]의 것이고, $F_K$와 의사난수 함수는 [[pseudorandom-function|의사난수 함수]]의 것이다.

씨앗 $S$를 $\mathcal{S}$에서, 열쇠 $K$를 $\{0, 1\}^k$에서 균등하게 서로 독립으로 고른다. $(S, K)$가 두 사람이 나누어 가지는 열쇠이고, 메시지 $m \in \{0, 1\}^L$의 꼬리표를
$$
\operatorname{Tag}\bigl((S, K), m\bigr) = F_K\bigl(h_S(m)\bigr)
$$
로 정하며 다시 계산해 확인한다.

1. (안전성)
   $$
   \begin{aligned}
   s' = s &+ (q + 1)r + q(5L + 1) \\
   &+ 5b + 1
   \end{aligned}
   $$
   이고 $F$가 $(s', q + 1, \varepsilon)$-의사난수 함수이면, 이 부호는 강하게
   $$
   \Bigl(s,\ q,\ \varepsilon + 2^{-b} + \frac{q(q + 1)}{2}\delta\Bigr)
   $$
   -안전하다.
2. (다항식 해시) $\ell \ge 1$, $L = \ell a$라 하자. 원소가 $2^a$개인 [[existence-and-uniqueness-of-finite-fields|유한체]] $\mathbb{F}$의 원소를 정해 둔 전단사로 $\{0, 1\}^a$의 단어와 같게 보고, 메시지를 $\mathbb{F}$의 원소 $x_1, \dots, x_\ell$의 열로 읽는다. 씨앗 $\sigma \in \mathbb{F}$에 대하여 $h_\sigma(x) = x_1\sigma + x_2\sigma^2 + \cdots + x_\ell\sigma^\ell$로 두면 $\delta = \ell/2^a$이고, (1)의 위조 확률의 한계는
   $$
   \varepsilon + 2^{-b} + \frac{q(q + 1)\ell}{2^{a+1}}
   $$
   이다.
:::

:::english
Let $a, b, k, L \ge 1$ and $s, q, r \ge 0$ be integers and $\varepsilon, \delta \ge 0$ real numbers. Let $(h_\sigma)_{\sigma \in \mathcal{S}}$ be a $\delta$-universal hash family from $\{0, 1\}^L$ to $\{0, 1\}^a$, and suppose that for every $\sigma \in \mathcal{S}$ the function $h_\sigma$ is computed by a circuit of size at most $r$. Let $F : \{0, 1\}^k \times \{0, 1\}^a \to \{0, 1\}^b$ be a function. Tags, verification by recomputation and strong security are those of message authentication codes, and $F_K$ and pseudorandom functions are those of pseudorandom functions.

Choose a seed $S$ from $\mathcal{S}$ and a key $K$ from $\{0, 1\}^k$ uniformly and independently. The pair $(S, K)$ is the key shared by the two parties, the tag of a message $m \in \{0, 1\}^L$ is
$$
\operatorname{Tag}\bigl((S, K), m\bigr) = F_K\bigl(h_S(m)\bigr),
$$
and verification is by recomputation.

1. (Security) If
   $$
   \begin{aligned}
   s' = s &+ (q + 1)r + q(5L + 1) \\
   &+ 5b + 1
   \end{aligned}
   $$
   and $F$ is an $(s', q + 1, \varepsilon)$-pseudorandom function, then this code is strongly
   $$
   \Bigl(s,\ q,\ \varepsilon + 2^{-b} + \frac{q(q + 1)}{2}\delta\Bigr)
   $$
   -secure.
2. (Polynomial hashing) Let $\ell \ge 1$ and $L = \ell a$. Identify the elements of a field $\mathbb{F}$ with $2^a$ elements with the words of $\{0, 1\}^a$ by a fixed bijection, and read a message as a sequence of elements $x_1, \dots, x_\ell$ of $\mathbb{F}$. If $h_\sigma(x) = x_1\sigma + x_2\sigma^2 + \cdots + x_\ell\sigma^\ell$ for a seed $\sigma \in \mathbb{F}$, then $\delta = \ell/2^a$, and the bound on the probability of forgery in (1) is
   $$
   \varepsilon + 2^{-b} + \frac{q(q + 1)\ell}{2^{a+1}}.
   $$
:::

## 직관

[[message-authentication-code|메시지 인증 부호]]의 (3)은 의사난수 함수의 값이 곧 꼬리표가 된다고 했지만, 메시지의 길이가 함수의 입력의 길이와 같아야 했습니다. 긴 메시지는 먼저 짧게 줄인 다음 함수에 넣으면 됩니다. 문제는 줄인 값이 겹치는 두 메시지입니다. 그 둘은 꼬리표가 같으므로, 하나의 꼬리표를 받아 다른 하나에 붙이면 위조가 됩니다.

줄이는 함수의 씨앗을 비밀로 하면 공격자는 어떤 두 메시지가 겹치는지 모릅니다. 보편 해시족은 미리 정한 두 메시지가 겹칠 확률이 $\delta$ 이하임을 보장합니다. 그런데 공격자는 메시지를 미리 정하지 않고 꼬리표를 보며 고릅니다. 꼬리표가 씨앗에 관해 무엇인가 알려 주지 않을까요? 의사난수 함수가 이것을 막습니다. 해시값이 겹치기 전까지 꼬리표는 씨앗과 상관없는 균등한 단어로 보입니다. 그래서 공격자는 메시지를 미리 정한 것이나 다름없습니다. 증명은 이 말을 정확하게 만드는 일입니다.

[[collision-resistant-hash-function|충돌 저항 해시 함수]]를 써도 긴 메시지를 줄일 수 있지만, 그때는 함수가 공개되어 있고 겹치는 쌍을 찾기 어렵다는 가정이 필요합니다. 여기서는 겹칠 확률을 증명할 수 있고, 그 대신 씨앗을 비밀로 해야 합니다.

## 증명

:::idea
의사난수 함수를 균등한 무작위 함수로 바꾸고 그 값을 미루어 정한다. 해시값이 같은지로 답을 정하는 응답자와 메시지가 같은지로 답을 정하는 응답자를 같은 확률공간에서 견주면, 뒤의 것에서는 질문이 씨앗과 상관없다.
:::

:::hint
위조로 낸 메시지 $m^*$의 꼬리표를 묻는 질문을 하나 더 한다고 생각하자. 위조의 성공은 그 답이 $t^*$라는 말이다.
:::

:::hint
답을 "앞에 같은 메시지가 있으면 그때의 답, 없으면 새 균등한 단어"로 정하면, 공격자가 고르는 메시지는 어떤 난수로만 정해지는가?
:::

:::proof
**(1)** 부호는 결정적이고 다시 계산해 확인하므로, 메시지 인증 부호의 (1)에 의해 새 메시지의 위조만 보면 된다. $\mathcal{A}$를 크기가 $s$ 이하이고 질문을 $q'$번($q' \le q$) 하는 공격자라 하고, 질문을 $m_1, \dots, m_{q'}$, 출력을 $m^* t^*$라 하자.

*의사난수 함수를 바꾼다.* 씨앗의 값 $\sigma \in \mathcal{S}$를 정하고 다음 공격자 $\mathcal{B}_\sigma$를 생각한다. $\mathcal{A}$의 질문 $m_i$마다 $h_\sigma(m_i)$를 물어 답을 전하고, 끝에 $h_\sigma(m^*)$를 물어 답이 $t^*$와 같고 $m^*$가 $m_1, \dots, m_{q'}$ 가운데 없으면 $1$, 아니면 $0$을 낸다. 해시값을 구하는 데 $(q' + 1)r$, 마지막 판단에 $q(5L + 1) + 5b + 1$ 이하가 든다(메시지 인증 부호의 (3)의 증명과 같은 셈). $\sigma$를 균등하게 뽑은 무작위 공격자 $\mathcal{B}_S$는 크기가 $s'$ 이하이고 질문을 $q + 1$번 이하로 하며, $[F_K]$에서 $1$을 낼 확률이 $\mathcal{A}$의 위조 성공 확률이다. $[\rho]$에서 $1$을 낼 확률을 $p$라 하면 [[adversary-with-queries|공격자와 응답자]]의 (1)의 (iii)에 의해 위조 성공 확률은 $\varepsilon + p$ 이하이다. 이제 $p \le 2^{-b} + q(q + 1)\delta/2$를 보인다.

*값을 미루어 정한다.* $N = q' + 1$, $m_N = m^*$로 쓴다. $S$와, $\{0, 1\}^b$에서 균등한 $u_1, \dots, u_N$을 모두 서로 독립으로 뽑는다. 같은 확률공간에서 $i$번째 메시지 $m_i$에 답하는 두 응답자를 정한다.

- $\mathcal{R}$는 $h_S(m_h) = h_S(m_i)$인 가장 작은 $h \le i$를 찾아 $u_h$로 답한다.
- $\mathcal{R}'$은 $m_h = m_i$인 가장 작은 $h \le i$를 찾아 $u_h$로 답한다.

$\mathcal{A}$를 실행한 뒤 $m^*$를 한 번 더 묻고 $t^*$를 내는 공격자를 $\mathcal{A}^+$라 하자. $m_N$이 $m_1, \dots, m_{q'}$ 가운데 없고 $N$번째 답이 출력 $t^*$와 같다는 판정을 $W$라 하자. 씨앗의 값 $\sigma$마다, 의사난수 함수의 (2)의 (i)에 의해 $\rho$로 답하는 것과 미루어 정해 답하는 것은 대화 기록의 확률이 같으므로, $p$는 $\mathcal{A}^+$가 $\mathcal{R}$에서 $W$를 이룰 확률이다.

*$\mathcal{R}'$에서의 확률.* $W$가 일어나면 $m_N$은 앞의 메시지와 다르므로 $N$번째 답은 $u_N$이다. $\mathcal{R}'$에서 $m_1, \dots, m_N$과 $t^*$는 $u_1, \dots, u_{q'}$만으로 정해지고 $u_N$은 이것들과 독립이고 균등하다. 따라서 $u_N = t^*$일 확률은 $2^{-b}$이고, $\mathcal{R}'$에서 $W$를 이룰 확률은 $2^{-b}$ 이하이다.

*두 응답자의 차.* $\mathcal{R}'$에서 실행할 때의 메시지에 대하여 $\mathcal{R}$와 $\mathcal{R}'$의 답이 다른 $i$가 있으면, $h_S(m_h) = h_S(m_i)$이고 $m_h \ne m_i$인 $h < i$가 있다. 그런 $h$가 없으면 두 응답자가 찾는 가장 작은 $h$가 같기 때문이다. $u_1, \dots, u_N$의 값을 고정하면 $m_1, \dots, m_N$도 정해지고, $S$는 이 값들과 독립이므로 여전히 균등하다. $h < i$이고 $m_h \ne m_i$인 쌍마다 $h_S(m_h) = h_S(m_i)$일 확률은 $\delta$ 이하이고 쌍은 $N(N - 1)/2 \le q(q + 1)/2$개 이하이므로, [[properties-of-probability|확률의 기본 성질]]의 (7)의 (i)에 의해 그런 쌍이 있을 확률은 $q(q + 1)\delta/2$ 이하이다. 이 어림은 $u_1, \dots, u_N$의 값에 상관없으므로 전체 확률에서도 성립한다. 공격자와 응답자의 (7)에 의해 $\mathcal{R}$와 $\mathcal{R}'$에서 $W$를 이룰 확률의 차는 이 값 이하이고, $p \le 2^{-b} + q(q + 1)\delta/2$이다.

**(2)** 보편 해시족의 (4)에 의해 이 해시족은 $\ell/2^a$-차이 보편이고, 같은 항목의 (1)에 의해 $\ell/2^a$-보편이다. (1)에 넣는다.
:::

## 예시와 반례

:::example[$a = b = 128$에서의 수]
메시지가 $\ell = 2^{20}$조각이고 꼬리표를 $q = 2^{30}$번 붙인다고 합시다. $q(q + 1)$은 $2^{61}$보다 작으므로 (2)의 셋째 항은 $2^{61} \cdot 2^{20}/2^{129} = 2^{-48}$보다 작습니다. 의사난수 함수는 메시지마다 한 번만 부릅니다. 이 셈은 $\varepsilon$에 대해서는 아무 말도 하지 않습니다.
:::

:::counterexample[해시값을 함께 보내면 깨지는 예]
$\ell = 2$인 다항식 해시에서 꼬리표와 함께 $h_S(m)$도 보낸다고 합시다. 공격자가 메시지 $(1, 0)$을 물으면 해시값으로 씨앗 $S$ 자체를 받습니다. $S \ne 0$이면 메시지 $(0, S^{-1})$의 해시값도 $S^{-1}S^2 = S$이므로 받은 해시값과 꼬리표를 그대로 붙이면 됩니다. $S = 0$이면 모든 메시지의 해시값이 $0$이어서 아무 메시지에나 붙입니다. 의사난수 함수가 아무리 좋아도 위조 확률이 $1$입니다. 해시값은 꼬리표 안에 숨어 있어야 합니다.
:::

:::counterexample[씨앗을 공개하면]
씨앗 $S$를 공개해도 마찬가지입니다. 앞의 예에서 $S$를 아는 공격자는 해시값이 같은 두 메시지 $(1, 0)$과 $(0, S^{-1})$을 스스로 구합니다($S \ne 0$일 때).
:::

## 확인 질문

:::check[$q = 0$이면 (1)의 한계는 무엇입니까?]
$\varepsilon + 2^{-b}$입니다. 꼬리표를 하나도 보지 못했으니 겹칠 짝이 없습니다. 쌍의 개수 $q(q + 1)/2$가 $0$입니다.
:::

:::check[$q = 1$이면 셋째 항이 $\delta$입니다. 어떤 공격에 대응하는 항입니까?]
$m_1$의 꼬리표를 받아 다른 메시지 $m^*$에 그대로 붙이는 공격입니다. 두 해시값이 같으면 성공하고, 그 확률이 $\delta$ 이하입니다.
:::

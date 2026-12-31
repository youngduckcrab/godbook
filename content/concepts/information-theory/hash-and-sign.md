---
title: 해시한 뒤 서명하기
title_en: Hash-and-Sign
aliases: [해시하고 서명하기, 긴 메시지의 서명, hash-and-sign paradigm, hash then sign]
kind: theorem
field: information-theory
msc: ["94A62", "94A60"]
level: undergrad
summary: 짧은 메시지의 서명 체계와 충돌 저항 해시족을 합쳐, 긴 메시지의 해시값에 서명하는 체계를 만든다. 위조할 확률이 두 도구의 오차의 합 이하임을 크기와 함께 증명하고, 램포트 서명에 적용하면 서명의 길이가 메시지의 길이와 관계없게 된다. 이 체계가 안전하려면 해시족이 충돌 저항이어야 한다는 것도 증명한다.
requires: [digital-signature-scheme, collision-resistant-hash-function, adversary-with-queries, lamport-signature]
proof: full
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "15.2절, p. 102–103; Theorem 68 과 그 증명의 뼈대, p. 103; 16.1절 The Hash-and-Sign Scheme, p. 109–110"
    checked: original
    note: "일회용 서명에 대한 정리이고 증명은 뼈대만 적혀 있다. 이 항목은 질문이 q 번인 경우를 크기까지 세어 증명한다. 두 경우로 나누는 방법이 같다. (3)은 거꾸로 가는 방향이다. 일방향 함수와 충돌 저항 해시족으로 긴 메시지의 일회용 서명을 얻는다는 p. 103 의 끝 문장이 (2)의 내용이다. 16.1절은 무작위 함수로 본 해시값에 RSA 로 서명하는 체계를 같은 이름으로 부르고, 거기서는 충돌 저항이 아니라 무작위 함수의 가정으로 안전성을 증명한다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "lec_11_concrete_pkc.md:329–331 (#hashandsignrem)"
    checked: original
    note: "충돌 저항 해시 함수와 길이가 정해진 메시지의 서명으로 아무 길이의 메시지에 서명하는 같은 구성을 적는다. 증명은 없다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
서명 체계와 그 기호, $(s, q, \varepsilon)$-위조 불가능은 [[digital-signature-scheme|서명 체계와 위조 불가능성]], $h_k$, 충돌, 충돌 저항은 [[collision-resistant-hash-function|충돌 저항 해시족]], 크기는 [[adversary-with-queries|공격자와 응답자]]의 것이다. $\kappa, \ell \ge 1$과 $L > \ell$은 정수이고 $s \ge 0$은 정수, $\varepsilon_1, \varepsilon_2 \ge 0$은 실수이다. $h : \{0, 1\}^\kappa \times \{0, 1\}^L \to \{0, 1\}^\ell$은 함수이고, $\Sigma$는 메시지의 길이가 $\ell$인 서명 체계로서 서명 열쇠의 유한 확률공간이 $(\Gamma, \mu)$이고 서명을 $Q$번까지 한다.

**구성.** 메시지의 길이가 $L$인 서명 체계 $\Sigma^h$를 다음과 같이 정한다. 서명 열쇠는 $\{0, 1\}^\kappa$에서 고르게 뽑은 $k$와, 이와 독립으로 $(\Gamma, \mu)$에서 뽑은 $\gamma$의 쌍이다. 확인 열쇠는 $k\operatorname{vk}(\gamma)$이다. $M \in \{0, 1\}^L$의 $i$번째 서명은 $\operatorname{Sign}_i(\gamma, h_k(M))$이다. $\sigma$가 확인 열쇠 $ky$에 대한 $M$의 바른 서명인 것은 정확히 $\operatorname{Ver}(y, h_k(M), \sigma) = 1$일 때이다.

다음이 성립한다.

1. (안전성) $h$를 계산하는 크기 $r$인 회로가 있고, $\gamma \in \Gamma$와 $1 \le i \le Q$마다 $M' \in \{0, 1\}^\ell$에 $\operatorname{Sign}_i(\gamma, M')$을 대응시키는 함수가 조언을 받는 크기 $r_S$ 이하의 회로로 계산된다고 하자. $0 \le q \le Q$이고
   $$
   T = q(r + r_S + 5\ell + 3L + 1) + r
   $$
   일 때, $h$가 $(s + T, \varepsilon_1)$-충돌 저항이고 $\Sigma$가 $(s + (q + 1)r, q, \varepsilon_2)$-위조 불가능이면 $\Sigma^h$는 $(s, q, \varepsilon_1 + \varepsilon_2)$-위조 불가능이다.
2. (램포트 서명) $f : \{0, 1\}^n \to \{0, 1\}^m$이 $(s + 2r + \ell, \varepsilon)$-일방향이고 $h$가 $(s + 2r + 6\ell + 3L + 1, \varepsilon_1)$-충돌 저항이면, 길이 $\ell$인 메시지의 [[lamport-signature|램포트 서명]]으로 만든 $\Sigma^h$는 $(s, \varepsilon_1 + 2\ell\varepsilon)$-일회용 서명이다. 확인 열쇠의 길이는 $\kappa + 2\ell m$, 서명의 길이는 $\ell n$이고 둘 다 $L$과 관계가 없다.
3. (충돌 저항이 필요하다) $\Sigma^h$가 $(s, 1, \varepsilon)$-위조 불가능이면 $h$는 $(s, \varepsilon)$-충돌 저항이다. 여기서 $\varepsilon \ge 0$은 실수이다.
:::

:::english
Signature schemes with their notation and $(s, q, \varepsilon)$-unforgeability are as in "signature schemes and unforgeability", $h_k$, collisions and collision resistance as in "collision-resistant hash families", size as in "adversaries and responders". Here $\kappa, \ell \ge 1$, $L > \ell$ and $s \ge 0$ are integers and $\varepsilon_1, \varepsilon_2 \ge 0$ are real numbers. Let $h : \{0, 1\}^\kappa \times \{0, 1\}^L \to \{0, 1\}^\ell$ be a function and $\Sigma$ a signature scheme for messages of length $\ell$ whose signing keys come from the finite probability space $(\Gamma, \mu)$ and which signs up to $Q$ times.

**The construction.** Define a signature scheme $\Sigma^h$ for messages of length $L$ as follows. The signing key is a pair of $k$, drawn uniformly from $\{0, 1\}^\kappa$, and $\gamma$, drawn independently from $(\Gamma, \mu)$. The verification key is $k\operatorname{vk}(\gamma)$. The $i$-th signature of $M \in \{0, 1\}^L$ is $\operatorname{Sign}_i(\gamma, h_k(M))$. A word $\sigma$ is a valid signature of $M$ for the verification key $ky$ exactly when $\operatorname{Ver}(y, h_k(M), \sigma) = 1$.

The following hold.

1. (Security) Suppose there is a circuit of size $r$ computing $h$ and that, for all $\gamma \in \Gamma$ and $1 \le i \le Q$, the function sending $M' \in \{0, 1\}^\ell$ to $\operatorname{Sign}_i(\gamma, M')$ is computed by a circuit of size at most $r_S$ that receives advice. Let $0 \le q \le Q$ and
   $$
   T = q(r + r_S + 5\ell + 3L + 1) + r.
   $$
   If $h$ is $(s + T, \varepsilon_1)$-collision-resistant and $\Sigma$ is $(s + (q + 1)r, q, \varepsilon_2)$-unforgeable, then $\Sigma^h$ is $(s, q, \varepsilon_1 + \varepsilon_2)$-unforgeable.
2. (Lamport signatures) If $f : \{0, 1\}^n \to \{0, 1\}^m$ is $(s + 2r + \ell, \varepsilon)$-one-way and $h$ is $(s + 2r + 6\ell + 3L + 1, \varepsilon_1)$-collision-resistant, then $\Sigma^h$ built from the Lamport signature for messages of length $\ell$ is an $(s, \varepsilon_1 + 2\ell\varepsilon)$-one-time signature. The verification key has length $\kappa + 2\ell m$ and the signature length $\ell n$, both independent of $L$.
3. (Collision resistance is needed) If $\Sigma^h$ is $(s, 1, \varepsilon)$-unforgeable, then $h$ is $(s, \varepsilon)$-collision-resistant. Here $\varepsilon \ge 0$ is a real number.
:::

## 직관

두꺼운 계약서의 모든 쪽에 도장을 찍는 대신, 계약서를 짧은 요약 번호 하나로 줄이고 그 번호에만 도장을 찍습니다. 요약 번호를 만드는 방법은 공개되어 있어 누구나 계약서에서 번호를 다시 구해 견줄 수 있습니다.

새 계약서에 서명을 붙이려는 사람에게는 두 길뿐입니다. 이미 서명된 번호와 같은 번호가 나오는 다른 계약서를 찾거나, 서명된 적이 없는 번호의 서명을 만들거나. 앞의 길은 해시족의 충돌이고 뒤의 길은 짧은 서명의 위조입니다. 그래서 위조할 확률은 두 확률의 합을 넘지 않습니다.

(3)은 첫째 길을 막는 것이 꼭 필요하다는 말입니다. 번호가 같은 두 계약서를 찾은 사람은 착한 계약서에 서명을 받아 나쁜 계약서에 옮겨 붙입니다. 이때 짧은 서명 체계가 얼마나 좋은지는 도움이 되지 않습니다.

## 증명

:::idea
위조한 메시지의 해시값이 물은 메시지의 해시값 가운데 하나와 같은지에 따라 나눈다. 같으면 충돌, 다르면 짧은 메시지의 위조이다.
:::

:::proof
공격자와 응답자의 번호는 "AD"를 붙여 인용한다. $\operatorname{Ver}(\operatorname{vk}(\gamma), h_k(M), \operatorname{Sign}_i(\gamma, h_k(M))) = 1$이므로 $\Sigma^h$는 서명 체계이다.

**(1)** $\mathcal{A}$가 크기 $s$ 이하이고 질문을 $q$번 이하로 하는 공격자라 하자. 질문이 더 적은 때에도 아래의 크기는 더 커지지 않으므로 질문의 횟수가 $q$라 하고, 질문을 $M_1, \dots, M_q$, 출력을 $(M^*, \sigma^*)$이라 하자. $\mathcal{A}$가 위조하는 사건은 다음 둘로 나뉜다.

- $E_1$: 위조하고, $h_k(M^*) = h_k(M_i)$인 $i$가 있다.
- $E_2$: 위조하고, 모든 $i$에서 $h_k(M^*) \ne h_k(M_i)$이다.

$P(E_1) \le \varepsilon_1$이다. $K$를 받는 무작위 공격자를 생각한다. $\gamma$를 $(\Gamma, \mu)$에서 뽑아 $K\operatorname{vk}(\gamma)$를 $\mathcal{A}$에게 주고, 질문 $M_i$마다 $h_K(M_i)$를 구해 $\operatorname{Sign}_i(\gamma, h_K(M_i))$로 답한다. $\mathcal{A}$가 $M^*$을 내면 $h_K(M^*)$을 구하고, $i = 1, \dots, q$에서 차례로 $h_K(M^*) = h_K(M_i)$이면 들고 있던 단어를 $M_i$로 바꾼 뒤, $M^*$과 들고 있던 단어를 낸다. $\gamma$를 정하면 $\operatorname{vk}(\gamma)$는 조언이다. 질문마다 $r + r_S$개, 견주기와 고르기에 AD (4)에 의해 $5\ell + (3L + 1)$개, 끝에 $r$개가 들므로 AD (2)에 의해 크기는 $s + T$ 이하이다. $\mathcal{A}$가 보는 것은 $\mathcal{R}_{\Sigma^h}$에서와 같고, $E_1$이 일어나면 $M^* \ne M_i$이므로 출력은 $h_K$의 충돌이다. AD (1)에 의해 $\gamma$를 고정할 수 있으므로 $P(E_1) \le \varepsilon_1$이다.

$P(E_2) \le \varepsilon_2$이다. $\mathcal{R}_\Sigma$에게 묻는 무작위 공격자를 생각한다. $k$를 $\{0, 1\}^\kappa$에서 고르게 뽑고, 받은 $y$로 $ky$를 $\mathcal{A}$에게 준다. $i$번째 질문 $M_i$마다 $h_k(M_i)$를 물어 그 답을 전하고, 끝에 $h_k(M^*)$과 $\sigma^*$을 낸다. $h$를 $q + 1$번 계산하므로 크기는 $s + (q + 1)r$ 이하이고 질문은 $q$번이다. $E_2$가 일어나면 $h_k(M^*)$은 물은 단어와 모두 다르고 $\sigma^*$은 그 바른 서명이므로 위조이다. $k$를 고정하면 $P(E_2) \le \varepsilon_2$이다.

그러므로 $\mathcal{A}$가 위조할 확률은 $\varepsilon_1 + \varepsilon_2$ 이하이다.

**(2)** [[lamport-signature|램포트 서명]]의 (3)에 의해 $r_S = \ell$로 둘 수 있다. $q = 1$이면 $T = 2r + 6\ell + 3L + 1$이고 $(q + 1)r = 2r$이다. 램포트 서명의 (1)에 의해 $\Sigma$는 $(s + 2r, 2\ell\varepsilon)$-일회용 서명이다. 길이는 구성에서 센다.

**(3)** $\mathcal{B}$가 $K$를 받는 크기 $s$ 이하의 질문 없는 공격자이고 $\delta$의 확률로 $h_K$의 충돌을 낸다고 하자. 확인 열쇠 $ky$를 받아 $\mathcal{B}(k) = (x, x')$을 구하고, $x$의 서명 $\sigma$를 물어 $(x', \sigma)$를 내는 공격자를 생각한다. $x'$은 상태로 넘기므로 크기는 $s$ 이하이다. $(x, x')$이 $h_k$의 충돌이면 $x' \ne x$이고 $h_k(x') = h_k(x)$이므로 $\sigma$는 $x'$의 바른 서명이다. 그러므로 $\delta \le \varepsilon$이다.
:::

## 예시와 반례

:::example[램포트 서명의 길이]
$n = m = \ell = \kappa = 256$이라 합시다. 해시하지 않고 $L = 2^{20}$글자에 램포트 서명을 하면 서명이 $2^{28}$글자이고 확인 열쇠가 $2^{29}$글자입니다. 해시한 뒤 서명하면 서명은 $2^{16} = 65536$글자, 확인 열쇠는 $256 + 2^{17} = 131328$글자입니다. $L$이 더 커져도 그대로입니다.
:::

:::counterexample[보편 해시족으로는 부족하다]
[[collision-resistant-hash-function|충돌 저항 해시족]]의 (3)의 (ii)의 해시족을 씁시다. 열쇠 $(a_1, a_2)$가 확인 열쇠에 들어 있으므로 공격자는 $(a_2, a_1)$과 $(0, 0)$의 해시값이 모두 $0$임을 압니다. $(0, 0)$의 서명을 물어 $(a_2, a_1)$에 붙이면 $1 - 4^{-\ell}$ 이상의 확률로 위조합니다. 크기는 $0$, 질문은 한 번입니다. 이 결과는 짧은 서명 체계 $\Sigma$가 무엇이든 같습니다.
:::

:::counterexample[해시 열쇠를 숨기면 확인할 수 없다]
확인하는 사람은 $h_k(M)$을 다시 계산해야 합니다. $k$를 숨기면 공격자가 충돌을 찾기는 더 어려워질 수 있지만 확인도 할 수 없습니다. 공개된 열쇠에서도 충돌을 찾기 어렵다는 정의가 필요한 자리가 여기입니다.
:::

## 확인 질문

:::check[$q = 0$이면 (1)은 무엇을 말하나요?]
$T = r$이지만 $q = 0$이면 $E_1$이 일어날 수 없습니다. 물은 메시지가 없기 때문입니다. 그래서 실제로는 $\Sigma$가 $(s + r, 0, \varepsilon_2)$-위조 불가능이기만 하면 $\Sigma^h$가 $(s, 0, \varepsilon_2)$-위조 불가능입니다. (1)의 결론도 참이지만 $\varepsilon_1$이 필요 없습니다.
:::

:::check[(3)에서 $1$번 이상 서명하는 안전성만 쓴 까닭은 무엇인가요?]
충돌을 쓰려면 한쪽의 서명을 받아야 하므로 질문이 한 번 필요합니다. 질문을 허락하지 않으면 충돌을 찾은 사람도 두 메시지 모두의 서명을 모릅니다.
:::

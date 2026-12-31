---
title: 서명 체계와 위조 불가능성
title_en: Digital Signature Schemes and Unforgeability
aliases: [전자 서명, 디지털 서명, 서명 체계, 위조, 일회용 서명, digital signature, signature scheme, existential unforgeability, one-time signature]
kind: definition
field: information-theory
msc: ["94A62", "94A60"]
level: undergrad
summary: 서명 열쇠를 가진 사람만 서명을 만들고 확인 열쇠를 가진 누구나 확인하는 체계를 정의한다. 공격자가 고른 메시지 q 개의 서명을 보고도 새 메시지의 서명을 ε 이하의 확률로만 만들 수 있으면 (s, q, ε)-위조 불가능이라 한다. 막을 수 없는 공격의 확률과 크기를 적고, 서명을 하나도 보여 주지 않을 때의 안전성만으로도 열쇠를 만드는 함수가 일방향임을 증명한다.
requires: [adversary-with-queries, boolean-circuit, one-way-function]
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "15.1절, pp. 99–101, Definition 65, p. 101; 15.2절, Definition 66, p. 101; 상태를 기억하는 서명, p. 104"
    checked: original
    note: "공격자가 메시지를 골라 서명을 받는 시험으로 정의하고, 일회용 서명은 질문을 한 번으로 제한한 것이다. 이 항목은 질문의 횟수 q 를 매개변수로 적고, 몇 번째 서명인지에 따라 서명이 달라지는 것을 허용한다. 뒤의 머클 서명이 그런 체계이고, 출처의 p. 104 에도 상태를 기억하는(stateful) 서명이 나온다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "lec_10_public_key_intro.md:418–439 (#sigsdef, #strongunforgabilitysigrem)"
    checked: original
    note: "같은 시험을 다항 시간 공격자로 정의한다. 이미 물은 메시지의 다른 서명은 위조로 치지 않는다는 설명과, 그것까지 막는 더 강한 정의가 있다는 말이 뒤따른다. '같은 메시지의 다른 서명'이 같은 이야기이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
수, 유한 확률공간, 응답자, 여는 단어, 공격자와 그 크기는 [[adversary-with-queries|공격자와 응답자]], 회로는 [[boolean-circuit|불 회로]], 일방향 함수는 [[one-way-function|일방향 함수]]의 것이다. $v, L, \lambda, Q \ge 1$은 정수이다.

**서명 체계.** 메시지의 길이가 $L$, 확인 열쇠의 길이가 $v$, 서명의 길이가 $\lambda$이고 서명을 $Q$번까지 하는 **서명 체계**(signature scheme) $\Sigma$는 유한 확률공간 $(\Gamma, \mu)$와 함수
$$
\begin{aligned}
\operatorname{vk} &: \Gamma \to \{0, 1\}^v, \\
\operatorname{Sign}_i &: \Gamma \times \{0, 1\}^L \to \{0, 1\}^\lambda \\
&\qquad (1 \le i \le Q), \\
\operatorname{Ver} &: \{0, 1\}^v \times \{0, 1\}^L \times \{0, 1\}^\lambda \\
&\qquad \to \{0, 1\}
\end{aligned}
$$
로 이루어지고, 모든 $\gamma \in \Gamma$, $1 \le i \le Q$, $M \in \{0, 1\}^L$에서
$$
\operatorname{Ver}\bigl(\operatorname{vk}(\gamma), M, \operatorname{Sign}_i(\gamma, M)\bigr) = 1
$$
을 만족하는 것이다. $\gamma$를 **서명 열쇠**, $\operatorname{vk}(\gamma)$를 **확인 열쇠**라 한다. $\operatorname{Sign}_i(\gamma, M)$은 $i$번째로 하는 서명이고, 서명에 쓸 동전도 미리 뽑아 $\gamma$에 넣어 둔다. $\operatorname{Ver}(y, M, \sigma) = 1$이면 $\sigma$를 $y$에 대한 $M$의 **바른 서명**이라 한다.

**위조.** $\gamma$를 $(\Gamma, \mu)$에서 뽑아 $\operatorname{vk}(\gamma)$를 여는 단어로 내고, $i$번째 질문 $M_i \in \{0, 1\}^L$에 $\operatorname{Sign}_i(\gamma, M_i)$로 답하는 응답자를 $\mathcal{R}_\Sigma$라 하자. 질문을 $q \le Q$번 하고 $M^* \in \{0, 1\}^L$과 $\sigma^* \in \{0, 1\}^\lambda$을 내는 공격자가 $\mathcal{R}_\Sigma$에서 **위조한다**(forges)는 것은
$$
\begin{aligned}
&\operatorname{Ver}(\operatorname{vk}(\gamma), M^*, \sigma^*) = 1, \\
&M^* \ne M_i \quad (1 \le i \le q)
\end{aligned}
$$
라는 것이다.

**위조 불가능.** $s$와 $q \le Q$가 수이고 $\varepsilon \ge 0$이 실수라 하자. 크기가 $s$ 이하이고 질문을 $q$번 이하로 하는 모든 공격자가 $\mathcal{R}_\Sigma$에서 위조할 확률이 $\varepsilon$ 이하이면 $\Sigma$가 **$(s, q, \varepsilon)$-위조 불가능**(unforgeable)이라 한다. $(s, 1, \varepsilon)$-위조 불가능인 체계를 **$(s, \varepsilon)$-일회용 서명**(one-time signature)이라 한다.

다음이 성립한다.

1. (찍어 맞히기) 크기가 $0$이고 질문을 하지 않으며 $2^{-\lambda}$ 이상의 확률로 위조하는 공격자가 있다. 따라서 $\Sigma$가 $(s, q, \varepsilon)$-위조 불가능이면 $\varepsilon \ge 2^{-\lambda}$이다.
2. (큰 공격자는 막을 수 없다) 크기가 $\lambda(5 \cdot 2^v - 4)$이고 질문을 하지 않으며 확률 $1$로 위조하는 공격자가 있다.
3. (질문이 없어도 일방향) $g \ge 1$이고 $\Gamma = \{0, 1\}^g$이며 $\mu$가 균등하다고 하자. 입력 $\gamma M$에 $\operatorname{Sign}_1(\gamma, M)$을 내는 크기 $r_S$인 회로가 있고 $\Sigma$가 $(s + r_S, 0, \varepsilon)$-위조 불가능이면, $\operatorname{vk} : \{0, 1\}^g \to \{0, 1\}^v$는 $(s, \varepsilon)$-일방향 함수이다.
:::

:::english
Numbers, finite probability spaces, responders, opening words, adversaries and their size are as in "adversaries and responders", circuits as in "Boolean circuits", one-way functions as in "one-way functions". Here $v, L, \lambda, Q \ge 1$ are integers.

**Signature schemes.** A **signature scheme** $\Sigma$ with messages of length $L$, verification keys of length $v$ and signatures of length $\lambda$, signing up to $Q$ times, consists of a finite probability space $(\Gamma, \mu)$ and functions
$$
\begin{aligned}
\operatorname{vk} &: \Gamma \to \{0, 1\}^v, \\
\operatorname{Sign}_i &: \Gamma \times \{0, 1\}^L \to \{0, 1\}^\lambda \\
&\qquad (1 \le i \le Q), \\
\operatorname{Ver} &: \{0, 1\}^v \times \{0, 1\}^L \times \{0, 1\}^\lambda \\
&\qquad \to \{0, 1\}
\end{aligned}
$$
such that
$$
\operatorname{Ver}\bigl(\operatorname{vk}(\gamma), M, \operatorname{Sign}_i(\gamma, M)\bigr) = 1
$$
for all $\gamma \in \Gamma$, $1 \le i \le Q$ and $M \in \{0, 1\}^L$. We call $\gamma$ the **signing key** and $\operatorname{vk}(\gamma)$ the **verification key**. The $i$-th signature made is $\operatorname{Sign}_i(\gamma, M)$; coins used for signing are drawn in advance and put into $\gamma$. If $\operatorname{Ver}(y, M, \sigma) = 1$, then $\sigma$ is called a **valid signature** of $M$ for $y$.

**Forgery.** Let $\mathcal{R}_\Sigma$ be the responder that draws $\gamma$ from $(\Gamma, \mu)$, gives $\operatorname{vk}(\gamma)$ as opening word and answers the $i$-th query $M_i \in \{0, 1\}^L$ by $\operatorname{Sign}_i(\gamma, M_i)$. An adversary that makes $q \le Q$ queries and outputs $M^* \in \{0, 1\}^L$ and $\sigma^* \in \{0, 1\}^\lambda$ **forges** against $\mathcal{R}_\Sigma$ if
$$
\begin{aligned}
&\operatorname{Ver}(\operatorname{vk}(\gamma), M^*, \sigma^*) = 1, \\
&M^* \ne M_i \quad (1 \le i \le q).
\end{aligned}
$$

**Unforgeability.** Let $s$ and $q \le Q$ be numbers and $\varepsilon \ge 0$ a real number. If every adversary of size at most $s$ making at most $q$ queries forges against $\mathcal{R}_\Sigma$ with probability at most $\varepsilon$, then $\Sigma$ is called **$(s, q, \varepsilon)$-unforgeable**. An $(s, 1, \varepsilon)$-unforgeable scheme is called an **$(s, \varepsilon)$-one-time signature**.

The following hold.

1. (Guessing) There is an adversary of size $0$ without queries that forges with probability at least $2^{-\lambda}$. Hence if $\Sigma$ is $(s, q, \varepsilon)$-unforgeable, then $\varepsilon \ge 2^{-\lambda}$.
2. (Large adversaries cannot be stopped) There is an adversary of size $\lambda(5 \cdot 2^v - 4)$ without queries that forges with probability $1$.
3. (One-way even without queries) Let $g \ge 1$, $\Gamma = \{0, 1\}^g$ and let $\mu$ be uniform. If there is a circuit of size $r_S$ that outputs $\operatorname{Sign}_1(\gamma, M)$ on input $\gamma M$, and $\Sigma$ is $(s + r_S, 0, \varepsilon)$-unforgeable, then $\operatorname{vk} : \{0, 1\}^g \to \{0, 1\}^v$ is an $(s, \varepsilon)$-one-way function.
:::

## 직관

도장과 그 도장의 견본을 생각해 봅시다. 도장은 한 사람만 가지고 있고, 견본은 누구나 볼 수 있게 걸어 둡니다. 서류에 찍힌 자국이 견본과 맞는지는 누구나 확인하지만, 도장이 없으면 자국을 만들 수 없어야 합니다. 도장이 서명 열쇠이고 견본이 확인 열쇠입니다. 종이의 도장과 다른 점은, 서명이 서류의 내용에 따라 달라진다는 것입니다. 그래서 자국을 오려 다른 서류에 붙일 수 없습니다.

[[authentication-by-universal-hashing|보편 해시로 하는 인증]]도 메시지가 바뀌지 않았음을 확인하는 방법이었습니다. 거기서는 두 사람이 같은 비밀 열쇠를 가졌으므로, 확인하는 사람도 꼬리표를 만들 수 있었습니다. 서명에서는 확인하는 사람이 서명을 만들지 못합니다. 그래서 제삼자에게 "이 사람이 서명했다"고 보여 줄 수 있습니다.

공격자는 메시지를 마음대로 골라 서명을 받아 볼 수 있습니다. 지나친 것 같지만, 실제로도 남이 내민 서류에 서명하는 일이 있습니다. 그렇게 받은 서명을 아무리 모아도 새 메시지의 서명을 만들지 못해야 합니다. 새 메시지가 뜻이 통하는 말일 필요도 없습니다. 어떤 메시지가 쓸모 있는지는 쓰는 곳마다 다르므로, 정의는 아무 메시지나 위조로 칩니다.

확인 열쇠가 공개되어 있으므로 서명의 안전성은 언제나 계산의 한계에 기댑니다. (2)가 그 말입니다. 계산에 한계가 없는 사람은 확인을 통과하는 단어를 찾을 때까지 찾으면 됩니다. (3)은 서명 체계에 일방향 함수가 이미 들어 있다고 말합니다. 확인 열쇠에서 서명 열쇠를 되찾을 수 있다면 도장을 복제한 것과 같기 때문입니다.

## 성질의 증명

:::idea
세 공격은 모두 메시지 하나를 정해 두고 그 바른 서명을 얻는 방법이다. (1)은 찍고, (2)는 확인 열쇠마다 답을 적은 표를 쓰고, (3)은 서명 열쇠를 되찾아 직접 서명한다.
:::

:::proof
$M_0 = 0^L$로 두자. 모든 $\gamma$에서 $\operatorname{Sign}_1(\gamma, M_0)$은 $\operatorname{vk}(\gamma)$에 대한 $M_0$의 바른 서명이다. 질문을 하지 않는 공격자에게는 $M^* \ne M_i$라는 조건이 없다.

**(1)** $\sigma$를 $\{0, 1\}^\lambda$에서 고르게 뽑아 $(M_0, \sigma)$를 내는 무작위 공격자를 생각한다. $\gamma$마다 바른 서명이 하나 이상 있으므로 위조할 확률은 $2^{-\lambda}$ 이상이다. [[adversary-with-queries|공격자와 응답자]]의 (1)에 의해 $\sigma$를 이만한 확률이 나오는 단어로 고정할 수 있고, 그때 출력은 조언을 그대로 내는 것이므로 크기는 $0$이다.

**(2)** $y \in \{0, 1\}^v$에 대한 $M_0$의 바른 서명이 있으면 사전순으로 가장 앞의 것을, 없으면 $0^\lambda$을 $y$에 대응시키는 함수를 생각한다. [[boolean-circuit|불 회로]]의 (4)에 의해 크기 $\lambda(5 \cdot 2^v - 4)$인 회로로 계산된다. 이 답과 $M_0$을 내면 $y = \operatorname{vk}(\gamma)$일 때 언제나 위조이다.

**(3)** $\mathcal{A}$가 $\operatorname{vk}$를 거꾸로 푸는 크기 $s$ 이하의 질문 없는 공격자라 하자. $y$를 받아 $\gamma' = \mathcal{A}(y)$를 구하고 $M_0$과 $\operatorname{Sign}_1(\gamma', M_0)$을 내는 공격자는 크기가 $s + r_S$ 이하이다. $y = \operatorname{vk}(\gamma)$이고 $\operatorname{vk}(\gamma') = y$이면 $\operatorname{Sign}_1(\gamma', M_0)$은 $\operatorname{vk}(\gamma') = y$에 대한 바른 서명이므로 위조이다. 그러므로 $\mathcal{A}$가 거꾸로 푸는 확률은 $\varepsilon$ 이하이다.
:::

## 예시와 반례

:::example[같은 메시지의 다른 서명]
$M$의 서명 $\sigma$를 받은 공격자가 $\sigma$의 글자 하나를 바꾸어 $M$의 다른 바른 서명 $\sigma'$을 만들었다고 합시다. 이 정의에서는 $M$을 이미 물었으므로 위조가 아닙니다. 예를 들어 어떤 체계의 서명 끝에 확인할 때 보지 않는 글자 하나를 덧붙이면 이런 일이 생기지만, 위조할 확률은 달라지지 않습니다. 서명까지 바꿀 수 없게 하려면 더 강한 정의가 필요합니다.
:::

:::counterexample[확인 열쇠에 비밀이 드러난 체계]
$\Gamma = \{0, 1\}^v$이고 $\operatorname{vk}(\gamma) = \gamma$라 합시다. $\operatorname{Sign}_1$을 계산하는 크기 $r_S$인 회로가 있으면, 공격자는 받은 $\gamma$로 직접 서명합니다. 질문 없이 확률 $1$로 위조하므로 $s \ge r_S$이고 $\varepsilon < 1$이면 $(s, 0, \varepsilon)$-위조 불가능이 아닙니다. (3)에서 $\operatorname{vk}$가 항등함수인 경우입니다.
:::

:::counterexample[메시지를 섞지 않은 서명]
모든 메시지에 같은 비밀 단어 $\sigma_0$을 내고 $f(\sigma) = \operatorname{vk}(\gamma)$인지만 확인하는 체계를 생각합시다. $\sigma_0$은 고르게 뽑고 $\operatorname{vk}(\gamma) = f(\sigma_0)$이라 합시다. $f$가 $(s, \varepsilon)$-일방향이면 크기가 $s$ 이하인 공격자가 질문 없이 위조할 확률은 $\varepsilon$ 이하입니다. 그러나 질문을 한 번 하면 $\sigma_0$을 얻고, 그것이 모든 메시지의 바른 서명입니다. 크기 $0$, 질문 한 번으로 확률 $1$입니다.
:::

## 확인 질문

:::check[$L = 1$이고 $q = 2$이면 공격자가 위조할 수 없는 때가 있나요?]
메시지가 $0$과 $1$ 둘뿐이므로 둘을 모두 물으면 새 메시지가 남지 않습니다. 이런 공격자는 위조하지 못합니다. 그러나 정의는 질문을 $2$번 **이하**로 하는 공격자를 모두 보므로, 한 번만 묻거나 묻지 않고 위조하는 공격자도 막아야 합니다.
:::

:::check[$(s, q, \varepsilon)$-위조 불가능이면 $q' \le q$에서 $(s, q', \varepsilon)$-위조 불가능인가요?]
그렇습니다. 질문을 $q'$번 이하로 하는 공격자는 질문을 $q$번 이하로 하는 공격자입니다. 특히 $q \ge 1$이면 일회용 서명입니다.
:::

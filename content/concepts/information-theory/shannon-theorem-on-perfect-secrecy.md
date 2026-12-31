---
title: 완전 비밀성에 관한 섀넌의 정리
title_en: Shannon's Theorem on Perfect Secrecy
aliases: [섀넌의 정리, 열쇠의 수의 하한, 완전 비밀과 열쇠의 길이, Shannon's theorem, perfect secrecy requires long keys]
kind: theorem
field: information-theory
msc: ["94A60"]
level: undergrad
summary: 완전 비밀인 대칭 암호 체계에서는 확률이 양수인 열쇠의 수가 원문의 수 이상이다. 암호화에 난수를 써도 그렇다. 원문과 열쇠와 암호문의 수가 모두 같은 결정적인 체계가 완전 비밀인 것은, 열쇠가 고르고 원문과 암호문의 쌍마다 그것을 잇는 열쇠가 꼭 하나일 때이다.
requires: [symmetric-encryption-scheme, perfect-secrecy, one-time-pad, number-of-elements-is-unique, injective-surjective-bijective, uniform-distribution, random-variable-and-its-distribution, sum-over-a-finite-set, integers-modulo-n]
proof: full
sources:
  - ref: barak-intensive-introduction-to-cryptography
    loc: "Necessity of long keys, lec_01_introduction.md:549–573, #longkeysthm; Adding probability into the picture, lec_01_introduction.md:576–586, #addingprobrem"
    checked: original
    note: "출처는 난수를 쓰지 않는 체계에서 원문 하나의 암호문 집합과 열쇠 하나의 암호문 집합의 크기를 견주어 증명하고, 난수를 쓰는 경우는 연습으로 둔다. 이 항목의 (1)은 암호문 하나를 정하고 열쇠마다 복호한 원문을 세므로 난수를 쓰는 체계에도 그대로 쓰인다."
  - ref: trevisan-cryptography-lecture-notes
    loc: "1.3절, p. 5; Exercise 1, p. 8"
    checked: original
    note: "출처는 암호문을 본 사람에게 남는 원문이 열쇠의 수만큼뿐이라는 생각을 말로 설명하고, 완전 비밀이면 열쇠의 길이가 원문의 길이 이상이라는 것을 연습문제로 둔다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
[[symmetric-encryption-scheme|대칭 암호 체계]]와 그 기호 $\mathcal{M}$, $\mathcal{K}$, $\mathcal{C}$, $\kappa$, "결정적"은 그 항목의 것이고, 완전 비밀은 [[perfect-secrecy|완전 비밀성]]의 것이다. $\mathcal{K}^+ = \{k \in \mathcal{K} : \kappa(k) > 0\}$으로 쓴다.

1. (열쇠의 수) 체계가 완전 비밀이면
   $$
   |\mathcal{M}| \le |\mathcal{K}^+| \le |\mathcal{K}|
   $$
   이다. 특히 $\mathcal{M} = \{0, 1\}^n$, $\mathcal{K} = \{0, 1\}^k$이면 $n \le k$이다.
2. (수가 모두 같은 체계) 체계가 결정적이고 $|\mathcal{M}| = |\mathcal{K}| = |\mathcal{C}|$라 하자. 체계가 완전 비밀인 것은 정확히 다음 두 조건이 모두 성립할 때이다.
   - (i) $\kappa$는 $\mathcal{K}$ 위의 균등 분포이다.
   - (ii) 모든 $m \in \mathcal{M}$과 $c \in \mathcal{C}$에서 $\operatorname{Enc}(k, m) = c$인 $k \in \mathcal{K}$가 정확히 하나 있다.

   이때 모든 $m \in \mathcal{M}$에서 $\operatorname{Enc}(K, m)$은 $\mathcal{C}$에서 균등하다.
:::

:::english
For a symmetric encryption scheme with sets $\mathcal{M}$, $\mathcal{K}$, $\mathcal{C}$ and key distribution $\kappa$, write $\mathcal{K}^+ = \{k \in \mathcal{K} : \kappa(k) > 0\}$.

1. (Number of keys) If the scheme is perfectly secret, then $|\mathcal{M}| \le |\mathcal{K}^+| \le |\mathcal{K}|$. In particular, if $\mathcal{M} = \{0, 1\}^n$ and $\mathcal{K} = \{0, 1\}^k$, then $n \le k$.
2. (Schemes in which all three numbers agree) Let the scheme be deterministic with $|\mathcal{M}| = |\mathcal{K}| = |\mathcal{C}|$. The scheme is perfectly secret if and only if both of the following hold.
   - (i) $\kappa$ is the uniform distribution on $\mathcal{K}$.
   - (ii) For all $m \in \mathcal{M}$ and $c \in \mathcal{C}$ there is exactly one $k \in \mathcal{K}$ with $\operatorname{Enc}(k, m) = c$.

   In that case $\operatorname{Enc}(K, m)$ is uniform on $\mathcal{C}$ for every $m \in \mathcal{M}$.
:::

## 직관

암호문 하나를 주웠다고 합시다. 열쇠를 하나씩 넣어 복호해 보면 원문의 후보가 나오는데, 후보의 수는 열쇠의 수를 넘지 못합니다. 원문이 열쇠보다 많으면 후보에 들지 못한 원문이 남고, 그 원문은 보낸 것이 아니라고 단정할 수 있습니다. 암호문이 무언가를 말해 준 것입니다. 완전 비밀이려면 모든 원문이 후보로 남아야 하므로 열쇠가 원문만큼 있어야 합니다.

[[one-time-pad|일회용 암호표]]는 열쇠의 수와 원문의 수가 꼭 같으므로 이 한계를 정확히 채웁니다. (2)는 이 한계를 채우고 암호문도 그만큼뿐인 체계가 어떤 모습인지 말합니다. 가로줄에 열쇠, 세로줄에 원문을 놓고 암호문을 적은 표를 만들면, 한 세로줄 안에서 암호문이 한 번씩만 나옵니다. 복호가 되어야 하므로 한 가로줄 안에서도 한 번씩만 나옵니다. 곧 표는 라틴 방진이고, 열쇠는 고르게 뽑아야 합니다.

정리는 열쇠가 모자랄 때 완전 비밀일 수 없다고만 말합니다. 얼마나 새는지, 새는 것을 찾아내는 데 계산이 얼마나 드는지는 말하지 않습니다.

## 증명

:::idea
나올 수 있는 암호문 $c$를 하나 정한다. 완전 비밀이면 모든 원문이 $c$로 암호화될 수 있으므로, 열쇠 $k$를 $\operatorname{Dec}(k, c)$로 보내는 함수가 원문 전체를 덮는다.
:::

:::hint
(2)에서는 먼저 모든 암호문이 나올 수 있음을 보이고, $c$를 정한 채 원문마다 그것을 $c$로 보내는 열쇠를 짝지어 보라.
:::

:::proof
**(1)** 원문 $m_0$을 하나 정한다. $\operatorname{Enc}(K, m_0)$의 확률의 합이 $1$이므로 $P(\operatorname{Enc}(K, m_0) = c) > 0$인 $c \in \mathcal{C}$가 있다. $m \in \mathcal{M}$이라 하자. 완전 비밀이므로 $P(\operatorname{Enc}(K, m) = c) > 0$이고, 따라서 $\kappa(k) > 0$인 $k$와 난수 $\omega$가 있어 $\operatorname{Enc}(k, \omega, m) = c$이다. 복호의 정확성에 의해 $\operatorname{Dec}(k, c) = m$이다. 그러므로 $k$를 $\operatorname{Dec}(k, c)$로 보내는 함수 $\mathcal{K}^+ \to \mathcal{M}$은 전사이고 $|\mathcal{M}| \le |\mathcal{K}^+|$이다. $\mathcal{K}^+ \subseteq \mathcal{K}$이므로 둘째 부등식이 성립한다. 단어의 집합이면 $2^n \le 2^k$이므로 $n \le k$이다.

**(2)** 두 조건이 성립한다고 하자. $m$, $c$에 대하여 $\operatorname{Enc}(k, m) = c$인 하나뿐인 $k$를 $k_{m,c}$라 하면 $P(\operatorname{Enc}(K, m) = c) = \kappa(k_{m,c}) = 1/|\mathcal{K}|$이다. $m$에 관계없으므로 완전 비밀이고, $|\mathcal{K}| = |\mathcal{C}|$이므로 $\operatorname{Enc}(K, m)$은 $\mathcal{C}$에서 균등하다.

거꾸로 완전 비밀이라 하자. (1)과 $|\mathcal{M}| = |\mathcal{K}|$에 의해 $\mathcal{K}^+ = \mathcal{K}$, 곧 모든 열쇠의 확률이 양수이다.

$m \in \mathcal{M}$, $c \in \mathcal{C}$라 하자. 열쇠 $k_0$을 하나 정하면 대칭 암호 체계의 (3)에 의해 $m'$을 $\operatorname{Enc}(k_0, m')$으로 보내는 함수는 단사이고, $|\mathcal{M}| = |\mathcal{C}|$이므로 전단사이다. 따라서 $\operatorname{Enc}(k_0, m') = c$인 $m'$이 있고 $P(\operatorname{Enc}(K, m') = c) \ge \kappa(k_0) > 0$이다. 완전 비밀이므로 $P(\operatorname{Enc}(K, m) = c) > 0$이고, $\operatorname{Enc}(k, m) = c$인 $k$가 있다. 곧 $m$을 정하면 $k$를 $\operatorname{Enc}(k, m)$으로 보내는 함수 $\mathcal{K} \to \mathcal{C}$는 전사이고, $|\mathcal{K}| = |\mathcal{C}|$이므로 전단사이다. 이것이 (ii)이다.

$c \in \mathcal{C}$를 하나 정하고 $m$을 $k_{m,c}$로 보내는 함수 $\mathcal{M} \to \mathcal{K}$를 보자. $m = \operatorname{Dec}(k_{m,c}, c)$이므로 이 함수는 단사이고, $|\mathcal{M}| = |\mathcal{K}|$이므로 전단사이다. $\kappa(k_{m,c}) = P(\operatorname{Enc}(K, m) = c)$는 완전 비밀성에 의해 $m$에 관계없으므로 $\kappa$는 $\mathcal{K}$ 위에서 상수이다. 합이 $1$이므로 (i)이다.
:::

## 예시와 반례

:::example[군에서 나오지 않는 표]
$\mathcal{M} = \mathcal{K} = \mathcal{C} = \mathbb{Z}_5$이고 $\operatorname{Enc}(k, m) = k + 2m$이라 합시다. $m$과 $c$를 정하면 $k = c - 2m$ 하나이므로 (ii)가 성립하고, $k$를 정하면 $[2]$가 $\mathbb{Z}_5$의 가역원이므로 $m$이 하나 정해집니다. $K$가 균등하면 (2)에 의해 완전 비밀입니다. 이 표에서는 $\operatorname{Enc}([0], [1]) = [2]$이고 $\operatorname{Enc}([1], [0]) = [1]$이어서 열쇠와 원문을 맞바꾸면 암호문이 달라집니다.
:::

:::counterexample[열쇠가 하나 모자란 일회용 암호표]
$\{0, 1\}^2$ 위에서 $\operatorname{Enc}(k, m) = k \oplus m$이고 열쇠의 집합이 $\{00, 01, 10\}$이라 합시다. 원문은 넷, 열쇠는 셋이므로 (1)에 의해 열쇠의 분포를 어떻게 잡아도 완전 비밀이 아닙니다. 암호문 $00$을 보면 원문의 후보는 $00, 01, 10$이고 $11$은 아닙니다.
:::

:::counterexample[암호문이 더 많을 때 고르지 않은 열쇠]
(2)에서 $|\mathcal{C}| = |\mathcal{K}| = |\mathcal{M}|$이라는 가정을 빼면 (i)이 필요하지 않습니다. $\mathcal{M} = \{0, 1\}$, $\mathcal{K} = \mathcal{C} = \{0, 1\} \times \{0, 1\}$이고 $\operatorname{Enc}((a, b), m) = (a, b \oplus m)$이라 합시다. $b$가 $a$와 독립이고 균등하기만 하면 $a$의 분포가 무엇이든 암호문의 분포는 원문에 관계없습니다. $a$가 고르지 않으면 열쇠도 고르지 않습니다.
:::

## 확인 질문

:::check[열쇠가 $128$글자인 체계로 길이가 $129$인 $0$과 $1$의 단어를 모두 암호화하면서 완전 비밀일 수 있나요? 암호화에 난수를 아무리 많이 써도 그런가요?]
일 수 없고, 난수를 써도 그렇습니다. (1)은 난수의 집합에 아무 조건도 두지 않으며 $2^{129} > 2^{128}$입니다. 받는 사람이 열쇠와 암호문만으로 복호해야 한다는 것이 난수가 도움이 되지 않는 까닭입니다. 증명에서 $k$만으로 $m = \operatorname{Dec}(k, c)$가 정해진다는 것을 썼습니다.
:::

:::check[원문이 셋, 열쇠가 여섯, 암호문이 셋인 완전 비밀 체계가 있나요?]
있습니다. $\mathcal{M} = \mathcal{C} = \mathbb{Z}_3$이고 열쇠 $(a, j) \in \mathbb{Z}_3 \times \{0, 1\}$가 균등하며 $\operatorname{Enc}((a, j), m) = m + a$라 하면 됩니다. $j$는 쓰이지 않고 $a$가 균등하므로 암호문은 균등합니다. (1)의 부등식은 등호가 아니어도 됩니다.
:::

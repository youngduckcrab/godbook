---
title: 램포트 일회용 서명
title_en: Lamport One-Time Signatures
aliases: [램포트 서명, Lamport signature, Lamport-Diffie one-time signature]
kind: theorem
field: information-theory
msc: ["94A62", "94A60"]
level: undergrad
summary: 일방향 함수 하나로 서명을 한 번 할 수 있는 체계를 만든다. 메시지의 글자마다 비밀 단어 두 개를 준비하고 함숫값을 공개해 두었다가, 글자에 해당하는 비밀을 드러내는 것이 서명이다. 길이가 ℓ 인 메시지에서 위조할 확률이 일방향 함수의 오차의 2ℓ 배 이하임을 증명하고, 두 번 쓰면 깨지는 것을 보인다.
requires: [digital-signature-scheme, one-way-function, adversary-with-queries]
proof: full
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "15.2절, p. 101–103; Theorem 67, p. 102 와 그 증명"
    checked: original
    note: "구성과, 받은 값을 공개된 표의 아무 자리에 놓는 증명의 뼈대가 같다. Theorem 67 은 표의 나머지 값을 계산하는 비용 때문에 크기를 O(rℓ) 만큼 줄인다. 이 항목의 공격자는 그 값들을 조언으로 가지므로 답을 고르는 게이트 ℓ 개만 든다. 서명이 ℓn 글자, 확인 열쇠가 2ℓn 글자라는 셈은 p. 102–103 에 있고, '열쇠가 메시지보다 길다'가 이 이야기이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
서명 체계, 위조, $(s, \varepsilon)$-일회용 서명은 [[digital-signature-scheme|서명 체계와 위조 불가능성]], 일방향 함수는 [[one-way-function|일방향 함수]], 크기는 [[adversary-with-queries|공격자와 응답자]]의 것이다. $n, m, \ell, Q \ge 1$과 $s \ge 0$은 정수, $\varepsilon \ge 0$은 실수이고 $f : \{0, 1\}^n \to \{0, 1\}^m$은 함수이다.

**램포트 서명.** 서명 열쇠는 $\{0, 1\}^n$에서 서로 독립으로 고르게 뽑은 단어 $2\ell$개
$$
x_{i,\beta} \quad (1 \le i \le \ell,\ \beta \in \{0, 1\})
$$
이다. 확인 열쇠는 $y_{i,\beta} = f(x_{i,\beta})$ $2\ell$개를 정해 둔 차례로 이은 단어이다. $M \in \{0, 1\}^\ell$의 서명은 몇 번째 서명이든
$$
x_{1,M(1)}\,x_{2,M(2)} \cdots x_{\ell,M(\ell)}
$$
이다. $z_1, \dots, z_\ell \in \{0, 1\}^n$을 이은 단어는 모든 $i$에서 $f(z_i) = y_{i,M(i)}$일 때 $M$의 바른 서명이다. 이것은 서명을 $Q$번까지 하는 서명 체계이다.

다음이 성립한다.

1. (한 번은 안전하다) $f$가 $(s + \ell, \varepsilon)$-일방향이면 램포트 서명은 $(s, 2\ell\varepsilon)$-일회용 서명이다.
2. (두 번은 안전하지 않다) $\ell \ge 2$이고 $Q \ge 2$이면, 크기가 $0$이고 질문을 $2$번 하며 확률 $1$로 위조하는 공격자가 있다.
3. (길이) 서명 열쇠의 길이는 $2\ell n$, 확인 열쇠의 길이는 $2\ell m$, 서명의 길이는 $\ell n$이다. 서명 열쇠를 정하면 $M$에 서명을 대응시키는 함수는 조언을 받는 크기 $\ell$ 이하의 회로로 계산된다.
:::

:::english
Signature schemes, forgery and $(s, \varepsilon)$-one-time signatures are as in "signature schemes and unforgeability", one-way functions as in "one-way functions", size as in "adversaries and responders". Here $n, m, \ell, Q \ge 1$ and $s \ge 0$ are integers, $\varepsilon \ge 0$ is a real number, and $f : \{0, 1\}^n \to \{0, 1\}^m$ is a function.

**Lamport signatures.** The signing key consists of $2\ell$ words
$$
x_{i,\beta} \quad (1 \le i \le \ell,\ \beta \in \{0, 1\})
$$
drawn independently and uniformly from $\{0, 1\}^n$. The verification key is the concatenation, in a fixed order, of the $2\ell$ words $y_{i,\beta} = f(x_{i,\beta})$. The signature of $M \in \{0, 1\}^\ell$, whichever number it has, is
$$
x_{1,M(1)}\,x_{2,M(2)} \cdots x_{\ell,M(\ell)}.
$$
The concatenation of $z_1, \dots, z_\ell \in \{0, 1\}^n$ is a valid signature of $M$ if $f(z_i) = y_{i,M(i)}$ for all $i$. This is a signature scheme that signs up to $Q$ times.

The following hold.

1. (Once is safe) If $f$ is $(s + \ell, \varepsilon)$-one-way, then the Lamport signature is an $(s, 2\ell\varepsilon)$-one-time signature.
2. (Twice is not safe) If $\ell \ge 2$ and $Q \ge 2$, there is an adversary of size $0$ making $2$ queries that forges with probability $1$.
3. (Lengths) The signing key has length $2\ell n$, the verification key length $2\ell m$ and the signature length $\ell n$. For a fixed signing key, the function sending $M$ to its signature is computed by a circuit of size at most $\ell$ that receives constants as advice.
:::

## 직관

자물쇠가 달린 상자를 두 줄로 늘어놓습니다. 메시지의 $i$번째 글자마다 "$0$"이라고 적힌 상자와 "$1$"이라고 적힌 상자가 하나씩 있습니다. 상자마다 맞는 열쇠 $x_{i,\beta}$는 서명할 사람만 가지고 있고, 상자 자체 $y_{i,\beta}$는 모두가 봅니다. $0110$에 서명하는 일은 첫 줄의 "$0$" 상자, 둘째 줄의 "$1$" 상자, 셋째 줄의 "$1$" 상자, 넷째 줄의 "$0$" 상자의 열쇠를 내놓는 것입니다. 누구나 열쇠를 상자에 넣어 맞는지 확인합니다.

다른 메시지에 서명하려면 적어도 한 줄에서 아직 내놓지 않은 열쇠가 필요합니다. 열쇠를 상자에서 만들어 내는 일이 바로 $f$를 거꾸로 푸는 일입니다.

증명에서 $2\ell$배의 손실이 생기는 까닭은 이렇습니다. 거꾸로 풀고 싶은 값 $y$를 받으면 그것을 상자 $2\ell$개 가운데 하나로 몰래 끼워 넣습니다. 위조하는 사람이 우리가 바라던 바로 그 상자의 열쇠를 만들어 줄 확률이 $\frac{1}{2\ell}$ 이상이라는 것만 압니다.

두 번 서명하면 두 메시지가 다른 줄에서는 두 상자의 열쇠가 모두 나옵니다. 그 줄에서는 글자를 마음대로 바꿀 수 있습니다. 그래서 이름이 일회용입니다. 긴 메시지를 줄여서 서명하는 [[hash-and-sign|해시한 뒤 서명하기]]와 확인 열쇠 하나로 여러 번 서명하는 [[merkle-signature-scheme|머클 서명]]은 이 서명을 재료로 씁니다.

## 증명

:::idea
받은 $y$를 고르게 뽑은 자리 $(i, \beta)$에 놓고 나머지는 스스로 만든다. 공격자가 보는 것은 자리와 관계가 없으므로, 물은 메시지와 위조한 메시지가 다른 자리 하나를 우리가 맞힐 확률은 $\frac{1}{2\ell}$이다.
:::

:::hint
물은 메시지 $M$의 $i$번째 글자가 $\beta$이면 우리는 답할 수 없다. 그러나 그 경우는 어차피 버릴 경우이다. 버리지 않는 경우에 공격자가 보는 것이 진짜와 똑같은지 확인하라.
:::

:::proof
공격자와 응답자의 번호는 "AD"를 붙여 인용한다.

정해진 $x_{j,0}$, $x_{j,1}$ 가운데 글자 $c$에 따라 $x_{j,c}$를 내는 회로를 보자. 두 단어의 같은 자리의 글자가 $a_0$, $a_1$이면 낼 글자는 $a_0 = a_1$일 때 상수, $a_0 = 0$, $a_1 = 1$일 때 $c$, $a_0 = 1$, $a_1 = 0$일 때 $\neg c$이다. 상수를 조언으로 두면 $\neg c$를 만드는 NOT 게이트 하나로 충분하다. $j = 1, \dots, \ell$에서 모두 $\ell$개 이하이다. 이것이 (3)의 마지막 문장이고, 길이는 정의에서 센다. 정의의 서명이 바른 서명인 것은 $f(x_{i,M(i)}) = y_{i,M(i)}$이기 때문이다.

**(1)** $\mathcal{A}$가 크기 $s$ 이하이고 질문을 $1$번 이하로 하는 공격자이며 위조할 확률이 $\delta$라 하자. $X$가 $\{0, 1\}^n$ 위의 균등 분포를 따를 때 $y = f(X)$를 받는 무작위 공격자 $\mathcal{B}$를 다음과 같이 정한다.

- $1 \le i \le \ell$과 $\beta \in \{0, 1\}$을 $2\ell$개의 쌍에서 고르게 뽑고, $(j, c) \ne (i, \beta)$인 $x_{j,c}$를 $\{0, 1\}^n$에서 고르게 뽑는다. 모두 서로 독립이고 $X$와도 독립이다.
- $y_{i,\beta} = y$, 나머지는 $y_{j,c} = f(x_{j,c})$로 한 확인 열쇠를 $\mathcal{A}$에게 준다.
- $\mathcal{A}$가 $M$을 물으면 $x_{j,M(j)}$들을 이어 답한다. 다만 $M(i) = \beta$이면 $i$번째 토막을 $0^n$으로 한다.
- $\mathcal{A}$가 $M^*$과 $z_1^*, \dots, z_\ell^*$을 내면 $z_i^*$을 낸다.

뽑은 것을 정하면 $y_{j,c}$와 $x_{j,c}$는 조언이다. $i$번째 토막에서는 $x_{i,\beta}$ 자리에 $0^n$을 넣은 것이므로 위의 세기에 의해 답을 만드는 게이트는 $\ell$개 이하이다. AD (2)에 의해 $\mathcal{B}$의 크기는 $s + \ell$ 이하이다.

$x_{i,\beta} = X$로 두면 $2\ell$개의 $x_{j,c}$는 $(i, \beta)$의 값이 무엇이든 서로 독립이고 고르다. 곧 $(x_{j,c})$ 전체는 $(i, \beta)$와 독립이고 램포트 서명의 서명 열쇠와 분포가 같다. 이 서명 열쇠로 답하는 $\mathcal{R}_\Sigma$에서 $\mathcal{A}$를 실행해 위조하는 사건을 $E$라 하면 $P(E) = \delta$이고 $E$는 $(i, \beta)$와 독립이다.

$E$가 일어나고 $\mathcal{A}$가 $M$을 물었다고 하자. $M^* \ne M$이므로 $M^*(j) \ne M(j)$인 $j$가 있다. $(i, \beta) = (j, M^*(j))$이면 $M(i) \ne \beta$이므로 $\mathcal{B}$의 답은 $\mathcal{R}_\Sigma$의 답과 같고, $\mathcal{A}$의 출력도 같다. 바른 서명이므로 $f(z_i^*) = y_{i,\beta} = y$이다. 서명 열쇠를 정했을 때 $(i, \beta)$가 이 쌍일 확률은 $\frac{1}{2\ell}$이다. $\mathcal{A}$가 묻지 않았으면 아무 $j$나 잡아 같은 말을 할 수 있다. 그러므로 $\mathcal{B}$가 거꾸로 푸는 확률은 $\frac{\delta}{2\ell}$ 이상이다. AD (1)에 의해 뽑은 것을 고정한 질문 없는 공격자로 확률이 이 이상인 것이 있으므로 $\frac{\delta}{2\ell} \le \varepsilon$이다.

**(2)** $0^\ell$과 $1^\ell$을 물으면 답에서 $x_{1,0}, \dots, x_{\ell,0}$과 $x_{1,1}, \dots, x_{\ell,1}$을 모두 얻는다. $M^* = 01^{\ell-1}$과 $x_{1,0}x_{2,1} \cdots x_{\ell,1}$을 낸다. $\ell \ge 2$이므로 $M^*$은 물은 두 메시지와 다르다. 질문은 조언이고, 출력은 받은 글자를 옮겨 적는 것이므로 게이트가 들지 않는다.
:::

## 예시와 반례

:::example[세 글자의 메시지]
$\ell = 3$이고 $M = 101$이면 서명은 $x_{1,1}x_{2,0}x_{3,1}$입니다. 이것을 본 사람이 $100$에 서명하려면 $f(z) = y_{3,0}$인 $z$가 필요합니다. $x_{3,0}$은 아직 드러나지 않았습니다. $011$에 서명하려면 $y_{1,0}$과 $y_{2,1}$의 두 자리를 모두 풀어야 합니다.
:::

:::example[열쇠가 메시지보다 길다]
$n = m = 256$이고 $\ell = 256$이면 서명은 $65536$글자, 확인 열쇠는 $131072$글자입니다. 메시지 $256$글자에 한 번 서명하는 값으로는 큽니다.
:::

:::counterexample[한 글자만 다른 두 메시지에 서명하면]
$000$과 $001$의 서명을 보면 $x_{1,0}$, $x_{2,0}$, $x_{3,0}$, $x_{3,1}$을 압니다. 이것만으로 서명할 수 있는 메시지는 $000$과 $001$뿐이고 둘은 이미 물었습니다. 그러니 두 번 쓴다고 해서 언제나 곧바로 위조되는 것은 아닙니다. (2)는 공격자가 메시지를 고를 수 있을 때의 이야기입니다. 두 자리 이상이 다른 두 메시지를 고르면 두 메시지를 섞은 새 메시지에 서명할 수 있습니다.
:::

## 확인 질문

:::check[(1)의 증명에서 $M(i) = \beta$일 때 엉터리 답을 주어도 되는 까닭은 무엇인가요?]
확률의 아래 한계에 이 경우를 넣지 않았기 때문입니다. 세는 것은 $(i, \beta) = (j, M^*(j))$인 경우뿐이고, 여기서 $M$과 $M^*$은 진짜 서명 열쇠로 답했을 때의 메시지입니다. 이때 $M(i) \ne \beta$이므로 $\mathcal{B}$의 답은 처음부터 진짜 답과 같습니다.
:::

:::check[$\ell = 1$이면 두 번 물은 공격자가 위조할 수 있나요?]
메시지가 $0$과 $1$ 둘뿐입니다. 서로 다른 두 메시지를 물으면 새 메시지가 없고, 같은 메시지를 두 번 물으면 한 번 물은 것과 같은 답을 얻습니다. 그래서 (2)는 $\ell \ge 2$를 가정합니다.
:::

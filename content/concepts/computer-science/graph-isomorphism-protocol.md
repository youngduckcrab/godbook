---
title: 그래프 동형의 대화형 증명
title_en: The Graph Isomorphism Protocol
aliases: [세 걸음 규약, 특별 건전성, 도전, 다시 감기, 그래프 동형 규약, three-move protocol, sigma protocol, special soundness, challenge, rewinding, graph isomorphism protocol]
kind: theorem
field: computer-science
msc: ["68Q10", "94A60"]
level: undergrad
summary: 증명자가 말을 먼저 하고, 검증자가 고르게 뽑은 도전을 보내고, 증명자가 답하는 세 걸음 규약을 정의한다. 한 첫말에 대한 서로 다른 두 도전의 답에서 증거가 나오면, 증거가 없는 입력이 받아들여질 확률은 도전의 수의 역수 이하이다. 두 그래프의 동형사상을 안다는 것을 보이는 규약이 그 예이다.
requires: [symmetric-encryption-scheme, interactive-proof, uniform-distribution, independent-random-variables, random-variable-and-its-distribution, expectation, linearity-of-expectation, sum-over-a-finite-set, graph, graph-isomorphism, symmetric-group, inverse-function, function-composition]
proof: full
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "18.3절 The Graph Isomorphism Protocol, p. 122–124, Theorem 73, p. 123; 20.1절, Definition 81, Theorem 82, p. 133–134"
    checked: original
    note: "규약과 두 확률이 출처에 있다. 출처의 그림은 첫말이 첫째 그래프를 옮긴 것이고 설명의 셋째 항목은 둘째 그래프를 옮긴 것이어서 서로 맞지 않는다. 이 항목은 둘째 그래프(출처의 G₂, 이 항목의 G₁)를 옮긴 것으로 통일하고 답을 그에 맞추었다. 특별 건전성을 따로 정의해 (1)–(3)을 일반 규약에서 적은 것은 이 항목의 정리 방식이다. 한 첫말에 대한 두 도전의 답에서 증거를 얻는 (3)의 생각은 이차잉여의 규약에 대한 Theorem 82 의 증명에 있다. 거기서는 증거를 얻을 때까지 되풀이하는 평균 시간을 적는다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "lec_14_zero_knowledge.md:204–221, 442–446, 456"
    checked: original
    note: "제곱근을 안다는 것을 보이는 세 걸음 규약(ZK-QR)이 같은 모양이다. 이차잉여가 아니면 두 도전 가운데 하나에는 답할 수 없다는 논법이 (1)과 같다. 나란히 되풀이해도 오류가 2^{-n} 으로 준다는 말은 (2)와, 증명자에게서 증거를 뽑아낼 수 있다는 말은 (3)과 이어지며 둘 다 증명은 없다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
무작위 원소와 "균등하다"는 [[symmetric-encryption-scheme|대칭 암호 체계]]의 것이고, 전략, 무작위 전략, 받아들인다는 것, 완전성, 건전성은 [[interactive-proof|대화형 증명]]의 것이다. 그래프 $\pi(G)$는 대화형 증명의 (4)의 것이다.

**세 걸음 규약.** $I$, $\mathcal{W}$가 집합이고 $R \subseteq I \times \mathcal{W}$라 하자. $(x, w) \in R$이면 $w$를 입력 $x$의 **증거**(witness)라 한다. $A$, $E$, $Z$가 공집합이 아닌 유한집합이고 $|E| \ge 2$이며 $\operatorname{acc} : I \times A \times E \times Z \to \{0, 1\}$이 함수라 하자. 입력 $x$에서 증명자가 **첫말** $a \in A$를 보내고, 검증자가 $E$에서 균등한 **도전**(challenge) $e$를 뽑아 보내고, 증명자가 **답** $z \in Z$를 보내면, 검증자가 $\operatorname{acc}(x, a, e, z) = 1$일 때만 받아들이는 것을 **세 걸음 규약**(three-move protocol)이라 한다. 무작위 전략은 $e$와 독립인 증명자의 동전 $\rho$와 함수 $a(\rho)$, $z(\rho, e)$로 주어진다.

**특별 건전성.** $e \ne e'$이고 $\operatorname{acc}(x, a, e, z) = \operatorname{acc}(x, a, e', z') = 1$이면 언제나
$$
\bigl(x, \operatorname{Ext}(x, a, e, z, e', z')\bigr) \in R
$$
인 함수 $\operatorname{Ext} : I \times A \times E \times Z \times E \times Z \to \mathcal{W}$가 있으면 규약이 $R$에 대하여 **특별 건전성**(special soundness)을 갖는다고 한다.

다음이 성립한다. (1)–(3)에서 규약은 $R$에 대하여 특별 건전성을 갖는 세 걸음 규약이다.

1. (증거가 없는 입력) $x$의 증거가 없으면 모든 무작위 전략에서 받아들일 확률은 $1/|E|$ 이하이다.
2. (나란히 하기) $t$가 자연수라 하자. 첫말 $(a_1, \dots, a_t)$, $E^t$에서 균등한 도전 $(e_1, \dots, e_t)$, 답 $(z_1, \dots, z_t)$를 주고받고, 모든 $i$에서 $\operatorname{acc}(x, a_i, e_i, z_i) = 1$일 때만 받아들이는 세 걸음 규약도 $R$에 대하여 특별 건전성을 갖는다. 따라서 증거가 없는 $x$에서 받아들일 확률은 $|E|^{-t}$ 이하이다.
3. (다시 감기) 입력 $x$에서 어떤 무작위 전략이 받아들여질 확률이 $\delta$라 하자. 동전 $\rho$를 뽑고, $E$에서 균등한 $e$와 $e'$을 뽑되 셋이 서로 독립이라 하자. $e \ne e'$이고, 첫말 $a(\rho)$에 대한 두 답 $z(\rho, e)$, $z(\rho, e')$이 모두 받아들여질 확률은
   $$
   \delta\Bigl(\delta - \frac{1}{|E|}\Bigr)
   $$
   이상이다. 이때 $\operatorname{Ext}$는 $x$의 증거를 준다.
4. (그래프의 동형) $X$가 공집합이 아닌 유한집합이라 하자. 입력은 꼭짓점 집합이 $X$인 그래프의 쌍 $(G_0, G_1)$이고, 증거는 $G_0$에서 $G_1$로의 동형사상 $\varphi$이다. 증거를 가진 증명자는 $S_X$에서 균등한 $\pi$를 뽑아 $H = \pi(G_1)$을 보내고, 도전 $e \in \{0, 1\}$에 대하여
   $$
   \psi = \begin{cases} \pi \circ \varphi & (e = 0) \\ \pi & (e = 1) \end{cases}
   $$
   를 답한다. 검증자는 $\psi \in S_X$이고 $\psi(G_e) = H$일 때만 받아들인다.
   - (i) 증거를 가진 증명자는 확률 $1$로 받아들여진다.
   - (ii) 이 규약은 특별 건전성을 갖는다. 첫말 $H$에 대한 도전 $0$과 $1$의 답 $\psi_0$, $\psi_1$이 모두 받아들여지면 $\psi_1^{-1} \circ \psi_0$은 $G_0$에서 $G_1$로의 동형사상이다.
   - (iii) $G_0$과 $G_1$이 동형이 아니면 받아들일 확률은 $\frac{1}{2}$ 이하이고, $t$개를 나란히 하면 $2^{-t}$ 이하이다.
:::

:::english
**Three-move protocols.** Let $I$, $\mathcal{W}$ be sets and $R \subseteq I \times \mathcal{W}$. If $(x, w) \in R$, then $w$ is called a **witness** for the input $x$. Let $A$, $E$, $Z$ be nonempty finite sets with $|E| \ge 2$ and $\operatorname{acc} : I \times A \times E \times Z \to \{0, 1\}$ a function. In a **three-move protocol** on input $x$ the prover sends a **first message** $a \in A$, the verifier draws a **challenge** $e$ uniform on $E$ and sends it, the prover sends an **answer** $z \in Z$, and the verifier accepts only if $\operatorname{acc}(x, a, e, z) = 1$. A randomized strategy is given by coins $\rho$ of the prover, independent of $e$, and functions $a(\rho)$, $z(\rho, e)$.

**Special soundness.** The protocol has **special soundness** for $R$ if there is a function $\operatorname{Ext} : I \times A \times E \times Z \times E \times Z \to \mathcal{W}$ such that $(x, \operatorname{Ext}(x, a, e, z, e', z')) \in R$ whenever $e \ne e'$ and $\operatorname{acc}(x, a, e, z) = \operatorname{acc}(x, a, e', z') = 1$.

The following hold. In (1)–(3) the protocol is a three-move protocol with special soundness for $R$.

1. (Inputs without a witness) If $x$ has no witness, every randomized strategy is accepted with probability at most $1/|E|$.
2. (In parallel) Let $t$ be a natural number. The three-move protocol with first message $(a_1, \dots, a_t)$, challenge $(e_1, \dots, e_t)$ uniform on $E^t$ and answer $(z_1, \dots, z_t)$, accepting only if $\operatorname{acc}(x, a_i, e_i, z_i) = 1$ for all $i$, also has special soundness for $R$. Hence for $x$ without a witness the probability of acceptance is at most $|E|^{-t}$.
3. (Rewinding) Suppose a randomized strategy is accepted on input $x$ with probability $\delta$. Draw coins $\rho$ and $e$, $e'$ uniform on $E$, all three mutually independent. The probability that $e \ne e'$ and both answers $z(\rho, e)$, $z(\rho, e')$ to the first message $a(\rho)$ are accepted is at least $\delta(\delta - \frac{1}{|E|})$. In that case $\operatorname{Ext}$ gives a witness for $x$.
4. (Graph isomorphism) Let $X$ be a nonempty finite set. Inputs are pairs $(G_0, G_1)$ of graphs with vertex set $X$, and a witness is an isomorphism $\varphi$ from $G_0$ to $G_1$. A prover with a witness draws $\pi$ uniform on $S_X$, sends $H = \pi(G_1)$, and answers the challenge $e \in \{0, 1\}$ with $\psi = \pi \circ \varphi$ if $e = 0$ and $\psi = \pi$ if $e = 1$. The verifier accepts only if $\psi \in S_X$ and $\psi(G_e) = H$.
   - (i) A prover with a witness is accepted with probability $1$.
   - (ii) The protocol has special soundness: if the answers $\psi_0$, $\psi_1$ to the challenges $0$ and $1$ for a first message $H$ are both accepted, then $\psi_1^{-1} \circ \psi_0$ is an isomorphism from $G_0$ to $G_1$.
   - (iii) If $G_0$ and $G_1$ are not isomorphic, the probability of acceptance is at most $\frac{1}{2}$, and at most $2^{-t}$ for $t$ copies in parallel.
:::

## 직관

두 도시의 지도가 사실은 같은 도시를 다르게 그린 것이라고 주장하는 사람이 있습니다. 그는 두 지도를 잇는 대응표를 알지만 보여 주고 싶지 않습니다. 그래서 지명을 모두 새로 지은 셋째 지도를 만들어 내놓습니다. 우리는 동전을 던져 "첫째 지도와 맞추어 보라" 또는 "둘째 지도와 맞추어 보라"고 합니다. 대응표를 아는 사람은 어느 쪽이든 답할 수 있습니다. 두 도시가 다르다면 셋째 지도는 많아야 한쪽과 맞으므로, 절반은 들통이 납니다.

두 물음에 모두 답할 수 있는 사람은 대응표를 아는 사람입니다. 첫째 지도에서 셋째 지도로 갔다가 둘째 지도로 돌아오면 두 도시의 대응표가 나오기 때문입니다. 특별 건전성은 이 생각에 이름을 붙인 것입니다.

(3)은 "안다"는 말에 뜻을 줍니다. 찍어서 될 확률보다 자주 성공하는 증명자가 있다면, 그를 첫말을 보낸 순간으로 되돌려 다른 도전을 주어 봅니다. 두 답이 모두 맞는 일이 적지 않게 일어나고, 그때마다 증거가 손에 들어옵니다. 그러니 그 증명자 안에는 증거가 들어 있었다고 말할 만합니다. 실제의 대화에서 검증자는 되감을 수 없습니다. 되감기는 증명 속의 생각입니다.

## 증명

:::idea
첫말을 정하면, 받아들여지는 답이 있는 도전이 둘 이상일 때 증거가 있다. 증거가 없으면 그런 도전은 많아야 하나이고 그것이 뽑힐 확률은 $1/|E|$이다.
:::

:::hint
(3)에서는 $\rho$를 고정했을 때의 성공 확률을 $\delta_\rho$라 하고 $\delta_\rho$와 $\delta_\rho^2$의 평균을 견주어라.
:::

:::proof
"고정하기"는 [[symmetric-encryption-scheme|대칭 암호 체계]]의 (1)이다. 세 걸음 규약은 검증자의 첫 말이 정해진 한 글자이고 둘째 말이 도전인 대화이다.

**(1)** [[interactive-proof|대화형 증명]]의 (1)에 의해 동전을 쓰지 않는 전략만 보면 된다. 그러면 첫말 $a$는 정해져 있다. 서로 다른 두 도전에서 받아들여지면 특별 건전성에 의해 $x$의 증거가 있으므로 가정에 어긋난다. 따라서 받아들여지는 도전은 많아야 하나이다.

**(2)** 서로 다른 두 도전 $(e_i)$, $(e'_i)$에서 답이 모두 받아들여졌다고 하자. $e_i \ne e'_i$인 가장 작은 $i$에 대하여 $\operatorname{Ext}(x, a_i, e_i, z_i, e'_i, z'_i)$가 증거이다. 도전의 수가 $|E|^t$이므로 (1)에 의해 뒷부분이 나온다.

**(3)** $\rho$를 고정했을 때 $z(\rho, e)$가 받아들여지는 $e$의 비율을 $\delta_\rho$라 하자. 고정하기의 (i)에 의해 $\delta_\rho$의 기댓값은 $\delta$이다. $\rho$를 고정하면 $e$와 $e'$이 독립이므로 두 답이 모두 받아들여질 확률은 $\delta_\rho^2$이고, 두 답이 모두 받아들여지고 $e = e'$일 확률은 $\delta_\rho/|E|$이다. 따라서 $e \ne e'$이고 둘 다 받아들여질 확률은 $\delta_\rho^2 - \delta_\rho/|E|$이다. 분산이 $0$ 이상이라는 것, 곧 $\mathbb{E}((\delta_\rho - \delta)^2) \ge 0$과 [[linearity-of-expectation|기댓값의 선형성]]의 (2)에 의해 $\mathbb{E}(\delta_\rho^2) \ge \delta^2$이므로, $\rho$에 대해 평균하면
$$
\begin{aligned}
&\mathbb{E}(\delta_\rho^2) - \frac{\mathbb{E}(\delta_\rho)}{|E|} \\
&\ge \delta^2 - \frac{\delta}{|E|}
\end{aligned}
$$
이다.

**(4)** $\psi \in S_X$일 때 $\psi(G_e) = H$인 것은 정확히 $\psi$가 $G_e$에서 $H$로의 동형사상일 때이다([[graph-isomorphism|그래프의 동형]]의 (5)).

(i) $e = 1$이면 $\pi(G_1) = H$이다. $\varphi(G_0) = G_1$이므로 $e = 0$이면 $(\pi \circ \varphi)(G_0) = \pi(G_1) = H$이다.

(ii) $\psi_0$은 $G_0$에서 $H$로, $\psi_1^{-1}$은 $H$에서 $G_1$로의 동형사상이므로 그래프의 동형의 (3)에 의해 합성은 $G_0$에서 $G_1$로의 동형사상이다. $\operatorname{Ext}$는 두 도전 가운데 $0$의 답을 $\psi_0$, $1$의 답을 $\psi_1$로 놓고 이것을 내고, 그 밖의 경우에는 $S_X$의 항등함수를 낸다. 여기서 $\mathcal{W} = S_X$이다.

(iii) (1), (2)와 (ii)에서 나온다.
:::

## 예시와 반례

:::example[꼭짓점이 셋인 그래프]
$X = \{1, 2, 3\}$, $G_0$의 변이 $\{1, 2\}$, $G_1$의 변이 $\{2, 3\}$이고 증거가 $\varphi(1) = 2$, $\varphi(2) = 3$, $\varphi(3) = 1$이라 합시다. 증명자가 $\pi(1) = 3$, $\pi(2) = 2$, $\pi(3) = 1$을 뽑으면 $H$의 변은 $\{2, 1\}$입니다. 도전이 $0$이면 $\pi \circ \varphi$, 곧 $1 \to 2$, $2 \to 1$, $3 \to 3$을 답합니다. 이것은 $\{1, 2\}$를 $\{2, 1\}$로 옮기므로 맞습니다.
:::

:::example[한계에 이르는 속임수]
동형이 아닌 두 그래프에서도 $H = G_0$을 보내고 항등함수를 답하면 도전이 $0$일 때, 곧 확률 $\tfrac{1}{2}$로 받아들여집니다. 그러므로 (iii)의 $\tfrac{1}{2}$은 줄일 수 없습니다.
:::

:::counterexample[도전을 미리 알려 주기]
증명자가 도전을 알고 첫말을 정한다면 건전성이 사라집니다. 도전이 $e$인 것을 알면 아무 $\pi$나 뽑아 $H = \pi(G_e)$를 보내고 $\pi$를 답하면 됩니다. 첫말이 도전보다 먼저 정해져야 합니다.
:::

:::counterexample[같은 첫말로 두 번 답하기]
증거를 가진 증명자가 새 $\pi$를 뽑지 않고 같은 $H$를 다시 보내면, 도전 $0$과 $1$의 답을 모두 받은 검증자는 (ii)에 의해 증거를 얻습니다. 건전성을 주는 바로 그 성질이 증명자에게는 동전을 되풀이해 쓰지 말라는 경고가 됩니다.
:::

## 확인 질문

:::check[(3)에서 $\delta = 1$이고 $|E| = 2$이면 증거를 얻을 확률의 하한은 얼마인가요? 실제 확률은요?]
하한은 $1 \cdot (1 - \tfrac{1}{2}) = \tfrac{1}{2}$입니다. 언제나 받아들여지는 증명자라면 $e \ne e'$이기만 하면 되므로 실제 확률도 꼭 $\tfrac{1}{2}$입니다.
:::

:::check[$\delta \le 1/|E|$이면 (3)은 무엇을 말하나요?]
하한이 $0$ 이하이므로 아무것도 말하지 않습니다. 실제로 도전 하나를 찍어 두고 그것에만 답하는 증명자는 증거 없이도 확률 $1/|E|$로 성공할 수 있습니다. 위의 '한계에 이르는 속임수'가 그런 예입니다.
:::

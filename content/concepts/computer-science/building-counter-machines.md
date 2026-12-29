---
title: 계수기 기계 이어 붙이기
title_en: Building Counter Machines from Smaller Ones
aliases: [계수기 기계의 조립, 계수기 옮기기, 되풀이, 계수기 비우기, 계수기 복사, composition of counter machines, loop of a counter machine, copying a counter]
kind: lemma
field: computer-science
msc: ["68Q04", "03D10"]
level: undergrad
summary: 계수기 기계의 결과 부분함수로 얻는 부분함수들은 계수기의 번호를 단사로 옮기는 것, 두 기계를 이어 하는 것, "계수기 하나가 0 이 될 때까지 하나 줄이고 몸통을 하는" 되풀이에 대해 닫혀 있다. 그래서 하나 늘리기와 줄이기에서 출발해 계수기 비우기, 다른 계수기들에 옮겨 더하기, 복사를 만들 수 있다.
requires: [counter-machine, string-of-symbols, partial-functions-of-several-variables, extension-order-on-partial-functions, function-composition, injective-surjective-bijective, finite-set, disjoint-union-count, image-of-finite-set, set-operations, prime-number, well-ordering-principle, mathematical-induction]
proof: full
sources:
  - ref: afp-formal-languages
    loc: "Minsky.thy:122–183 (map_minsky, map_step, map_steps), Minsky.thy:232–248 (mk_minsky_inc, mk_minsky_dec), Minsky.thy:257–319 (subsection Sequential composition: mk_minsky_seq_map, mk_minsky_seq, mk_minsky_map), Minsky.thy:342–379 (subsection Bounded loop: mk_minsky_loop), Minsky.thy:393–433 (subsection Copying values: mk_minsky_zero, mk_minsky_add1, mk_minsky_add2, mk_minsky_copy)"
    checked: original
    note: "출처의 보조정리들은 모든 입력에서 멈추는 기계에 관한 것이고, 기계가 만족시키는 처음 값과 끝 값의 관계로 적혀 있다. 이 항목은 멈추지 않을 수도 있는 기계의 결과 부분함수로 적고, 이어 하기와 되풀이에서 정의되지 않는 경우까지 정한다. 출처의 되풀이는 몸통이 세는 레지스터를 바꾸지 않는다고 가정하는데, 여기서는 그 가정을 두지 않는다. 출처의 mk_minsky_dec 는 값이 0 이면 그대로 두고 멈추고, 이 항목의 하나 줄이기는 값이 0 이면 멈추지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 단원을 끝까지 읽고, 부호와 한계의 식, 배치의 짝, 환원의 방향을 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
계수기 기계 $\mathcal{N} = (Q, q_0, h, I)$, 명령 $\operatorname{inc}$, $\operatorname{dec}$, 배치, $\to_{\mathcal{N}}^{n}$, 멈춘다, $x^{+i}$, $x^{-i}$, 결과 부분함수 $\Phi_{\mathcal{N}}$은 [[counter-machine|계수기 기계]]의 것이고, $W_r$는 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이다. 부분함수와 $\operatorname{dom}$, $\operatorname{Par}(X, Y)$는 [[extension-order-on-partial-functions|부분함수의 확장 순서]]의 것이다. $r, s \ge 1$은 정수이다.

계수기가 $r$개인 어떤 계수기 기계 $\mathcal{N}$에 대하여 $F = \Phi_{\mathcal{N}}$인 $F \in \operatorname{Par}(W_r, W_r)$ 전체의 집합을 $\mathrm{CM}_r$로 쓴다.

**품기.** $\mathcal{N}_1 = (Q_1, q_1, h_1, I_1)$은 계수기가 $r$개, $\mathcal{N} = (Q, q_0, h, I)$는 계수기가 $s$개인 계수기 기계이고, $\varphi : Q_1 \to Q$와 $\sigma : \{1, \dots, r\} \to \{1, \dots, s\}$가 단사라 하자. $\mathcal{N}$이 $(\varphi, \sigma)$로 $\mathcal{N}_1$을 **품는다**는 것은 모든 $p \in Q_1 - \{h_1\}$에서 $\varphi(p) \ne h$이고 다음이 성립한다는 것이다.
- $I_1(p) = \operatorname{inc}(i, p')$이면 $I(\varphi(p)) = \operatorname{inc}(\sigma(i), \varphi(p'))$이다.
- $I_1(p) = \operatorname{dec}(i, p', p'')$이면 $I(\varphi(p)) = \operatorname{dec}(\sigma(i), \varphi(p'), \varphi(p''))$이다.

**계수기 옮기기.** $F \in \operatorname{Par}(W_r, W_r)$이고 $\sigma : \{1, \dots, r\} \to \{1, \dots, s\}$가 단사일 때, $F^{\sigma} \in \operatorname{Par}(W_s, W_s)$를 다음과 같이 정한다. $x \in \operatorname{dom} F^{\sigma}$인 것은 정확히 $x \circ \sigma \in \operatorname{dom} F$일 때이고, 그때 $F^{\sigma}(x)$는 $1 \le i \le r$에서 $\sigma(i)$에서의 값이 $F(x \circ \sigma)(i)$이고 $\sigma$의 치역 밖의 $j$에서의 값이 $x(j)$인 $W_s$의 원소이다. $\sigma$가 단사이므로 이 값은 잘 정해진다.

**이어 하기.** $F, G \in \operatorname{Par}(W_r, W_r)$일 때, $G \circ F$는 정의역이 $\{x \in \operatorname{dom} F : F(x) \in \operatorname{dom} G\}$이고 거기서 값이 $G(F(x))$인 부분함수이다. $F$를 먼저 한다.

**되풀이.** $F \in \operatorname{Par}(W_r, W_r)$이고 $1 \le i \le r$일 때, $x, y \in W_r$에 대하여 $x(i) \ge 1$이고 $x^{-i} \in \operatorname{dom} F$이며 $F(x^{-i}) = y$인 것을 $x \rhd y$로 쓴다. $W_r$ 위의 길이 $m + 1$인 기호열 $z$로서 $z(1) = x$, $z(m + 1) = y$이고 $1 \le j \le m$에서 $z(j) \rhd z(j + 1)$인 것을 $x$에서 $y$로의 **길이 $m$인 사슬**이라 하자. $\operatorname{Lp}_i(F)$는 $x$에서 $y(i) = 0$인 $y$로의 사슬이 있는 $x$에서 정의되고 값이 그 $y$인 부분함수이다. 아래 (4)에 의해 그런 $y$는 많아야 하나이다.

다음이 성립한다.

1. (품은 기계의 계산) $\mathcal{N}$이 $(\varphi, \sigma)$로 $\mathcal{N}_1$을 품고 $F = \Phi_{\mathcal{N}_1}$, $x \in W_s$라 하자. $x \in \operatorname{dom} F^{\sigma}$이면 어떤 $n \ge 0$에서 $(\varphi(q_1), x) \to_{\mathcal{N}}^{n} (\varphi(h_1), F^{\sigma}(x))$이다. $x \notin \operatorname{dom} F^{\sigma}$이면 $\mathcal{N}$은 $(\varphi(q_1), x)$에서 멈추지 않는다.
2. (옮기기) $F \in \mathrm{CM}_r$이고 $\sigma : \{1, \dots, r\} \to \{1, \dots, s\}$가 단사이면 $F^{\sigma} \in \mathrm{CM}_s$이다.
3. (이어 하기) $F, G \in \mathrm{CM}_r$이면 $G \circ F \in \mathrm{CM}_r$이다.
4. (되풀이) $F \in \operatorname{Par}(W_r, W_r)$, $1 \le i \le r$이고 $x \in W_r$라 하자.
   - (i) $x$에서 $y(i) = 0$인 $y$로의 사슬이 있으면 그런 $y$는 하나뿐이다. $x(i) = 0$이면 $\operatorname{Lp}_i(F)(x) = x$이다.
   - (ii) $x \rhd z$이면, $x \in \operatorname{dom} \operatorname{Lp}_i(F)$인 것은 정확히 $z \in \operatorname{dom} \operatorname{Lp}_i(F)$일 때이고 그때 두 값은 같다.
   - (iii) $x(i) \ge 1$이고 $x^{-i} \notin \operatorname{dom} F$이면 $x \notin \operatorname{dom} \operatorname{Lp}_i(F)$이다. 모든 $m \ge 0$에서 $x$에서 시작하는 길이 $m$인 사슬이 있으면 $x \notin \operatorname{dom} \operatorname{Lp}_i(F)$이다.
   - (iv) $F \in \mathrm{CM}_r$이면 $\operatorname{Lp}_i(F) \in \mathrm{CM}_r$이다.
5. (기본 부품) $1 \le i \le r$이라 하자. 다음 셋은 $\mathrm{CM}_r$의 원소이다.
   - (i) 모든 $x \in W_r$를 $x$로 보내는 $\operatorname{Id}_r$.
   - (ii) 모든 $x \in W_r$를 $x^{+i}$로 보내는 $\operatorname{Up}_i$.
   - (iii) $x(i) \ge 1$인 $x$에서만 정의되고 $x$를 $x^{-i}$로 보내는 $\operatorname{Dn}_i$.
6. (옮겨 더하기) $1 \le i \le r$이고 $J \subseteq \{1, \dots, r\} - \{i\}$이면, 모든 $x \in W_r$에서 정의되고 다음 값을 갖는 $\operatorname{Mv}_{i, J}$는 $\mathrm{CM}_r$의 원소이다. $\operatorname{Mv}_{i, J}(x)$의 값은 $i$에서 $0$, $j \in J$에서 $x(j) + x(i)$, 나머지 $j$에서 $x(j)$이다. $J = \emptyset$이면 $i$번째 계수기만 $0$으로 바꾸는 **비우기**이다.
7. (복사) $i$, $j$, $t$가 $\{1, \dots, r\}$의 서로 다른 세 원소이면, $\operatorname{Cp}_{i,j,t} = \operatorname{Mv}_{t, \{i\}} \circ \operatorname{Mv}_{i, \{j, t\}}$는 $\mathrm{CM}_r$의 원소이다. $x(t) = 0$인 모든 $x \in W_r$에서 $\operatorname{Cp}_{i,j,t}(x)$의 값은 $j$에서 $x(j) + x(i)$, 나머지에서 $x$와 같다.
:::

:::english
Counter machines $\mathcal{N} = (Q, q_0, h, I)$, the instructions $\operatorname{inc}$ and $\operatorname{dec}$, configurations, $\to_{\mathcal{N}}^{n}$, halting, $x^{+i}$, $x^{-i}$ and the resulting partial function $\Phi_{\mathcal{N}}$ are as in "counter machine", and $W_r$ is as in "composition and primitive recursion of partial functions of several variables". Partial functions, $\operatorname{dom}$ and $\operatorname{Par}(X, Y)$ are as in "extension order on partial functions". $r, s \ge 1$ are integers.

The set of all $F \in \operatorname{Par}(W_r, W_r)$ such that $F = \Phi_{\mathcal{N}}$ for some counter machine $\mathcal{N}$ with $r$ counters is written $\mathrm{CM}_r$.

**Embedding.** Let $\mathcal{N}_1 = (Q_1, q_1, h_1, I_1)$ be a counter machine with $r$ counters, $\mathcal{N} = (Q, q_0, h, I)$ one with $s$ counters, and let $\varphi : Q_1 \to Q$ and $\sigma : \{1, \dots, r\} \to \{1, \dots, s\}$ be injective. $\mathcal{N}$ **contains** $\mathcal{N}_1$ via $(\varphi, \sigma)$ if for every $p \in Q_1 - \{h_1\}$ we have $\varphi(p) \ne h$ and: if $I_1(p) = \operatorname{inc}(i, p')$ then $I(\varphi(p)) = \operatorname{inc}(\sigma(i), \varphi(p'))$; if $I_1(p) = \operatorname{dec}(i, p', p'')$ then $I(\varphi(p)) = \operatorname{dec}(\sigma(i), \varphi(p'), \varphi(p''))$.

**Moving counters.** For $F \in \operatorname{Par}(W_r, W_r)$ and injective $\sigma : \{1, \dots, r\} \to \{1, \dots, s\}$, define $F^{\sigma} \in \operatorname{Par}(W_s, W_s)$ as follows: $x \in \operatorname{dom} F^{\sigma}$ exactly when $x \circ \sigma \in \operatorname{dom} F$, and then $F^{\sigma}(x)$ is the element of $W_s$ whose value at $\sigma(i)$ is $F(x \circ \sigma)(i)$ for $1 \le i \le r$ and whose value at each $j$ outside the range of $\sigma$ is $x(j)$. This is well defined because $\sigma$ is injective.

**Sequencing.** For $F, G \in \operatorname{Par}(W_r, W_r)$, $G \circ F$ is the partial function with domain $\{x \in \operatorname{dom} F : F(x) \in \operatorname{dom} G\}$ and value $G(F(x))$ there. $F$ is done first.

**Loops.** For $F \in \operatorname{Par}(W_r, W_r)$ and $1 \le i \le r$, write $x \rhd y$ for $x, y \in W_r$ if $x(i) \ge 1$, $x^{-i} \in \operatorname{dom} F$ and $F(x^{-i}) = y$. A string $z$ over $W_r$ of length $m + 1$ with $z(1) = x$, $z(m + 1) = y$ and $z(j) \rhd z(j + 1)$ for $1 \le j \le m$ is called a **chain of length $m$** from $x$ to $y$. $\operatorname{Lp}_i(F)$ is the partial function that is defined at those $x$ from which there is a chain to some $y$ with $y(i) = 0$, with this $y$ as value. By (4) below there is at most one such $y$.

The following hold.

1. (Computations of a contained machine) Let $\mathcal{N}$ contain $\mathcal{N}_1$ via $(\varphi, \sigma)$, $F = \Phi_{\mathcal{N}_1}$ and $x \in W_s$. If $x \in \operatorname{dom} F^{\sigma}$ then $(\varphi(q_1), x) \to_{\mathcal{N}}^{n} (\varphi(h_1), F^{\sigma}(x))$ for some $n \ge 0$. If $x \notin \operatorname{dom} F^{\sigma}$ then $\mathcal{N}$ does not halt from $(\varphi(q_1), x)$.
2. (Moving) If $F \in \mathrm{CM}_r$ and $\sigma : \{1, \dots, r\} \to \{1, \dots, s\}$ is injective then $F^{\sigma} \in \mathrm{CM}_s$.
3. (Sequencing) If $F, G \in \mathrm{CM}_r$ then $G \circ F \in \mathrm{CM}_r$.
4. (Loops) Let $F \in \operatorname{Par}(W_r, W_r)$, $1 \le i \le r$ and $x \in W_r$. (i) If there is a chain from $x$ to some $y$ with $y(i) = 0$, there is only one such $y$. If $x(i) = 0$ then $\operatorname{Lp}_i(F)(x) = x$. (ii) If $x \rhd z$ then $x \in \operatorname{dom} \operatorname{Lp}_i(F)$ exactly when $z \in \operatorname{dom} \operatorname{Lp}_i(F)$, and then the two values are equal. (iii) If $x(i) \ge 1$ and $x^{-i} \notin \operatorname{dom} F$ then $x \notin \operatorname{dom} \operatorname{Lp}_i(F)$. If for every $m \ge 0$ there is a chain of length $m$ starting from $x$ then $x \notin \operatorname{dom} \operatorname{Lp}_i(F)$. (iv) If $F \in \mathrm{CM}_r$ then $\operatorname{Lp}_i(F) \in \mathrm{CM}_r$.
5. (Basic parts) Let $1 \le i \le r$. The following three are elements of $\mathrm{CM}_r$: (i) $\operatorname{Id}_r$, sending every $x \in W_r$ to $x$; (ii) $\operatorname{Up}_i$, sending every $x \in W_r$ to $x^{+i}$; (iii) $\operatorname{Dn}_i$, defined only at those $x$ with $x(i) \ge 1$ and sending $x$ to $x^{-i}$.
6. (Moving and adding) If $1 \le i \le r$ and $J \subseteq \{1, \dots, r\} - \{i\}$, the following $\operatorname{Mv}_{i, J}$, defined at every $x \in W_r$, is an element of $\mathrm{CM}_r$: the value of $\operatorname{Mv}_{i, J}(x)$ is $0$ at $i$, $x(j) + x(i)$ at $j \in J$, and $x(j)$ at the other $j$. For $J = \emptyset$ it is **clearing**, which only changes the $i$-th counter to $0$.
7. (Copying) If $i$, $j$, $t$ are three distinct elements of $\{1, \dots, r\}$ then $\operatorname{Cp}_{i,j,t} = \operatorname{Mv}_{t, \{i\}} \circ \operatorname{Mv}_{i, \{j, t\}}$ is an element of $\mathrm{CM}_r$. For every $x \in W_r$ with $x(t) = 0$, the value of $\operatorname{Cp}_{i,j,t}(x)$ is $x(j) + x(i)$ at $j$ and agrees with $x$ elsewhere.
:::

## 직관

명령표를 처음부터 끝까지 한꺼번에 쓰면 금방 알아볼 수 없게 됩니다. 이 항목은 작은 기계를 부품으로 삼아 큰 기계를 조립하는 법을 정리하고, 그 뒤로는 상태를 들여다보지 않고 결과 부분함수만으로 이야기할 수 있게 합니다. $\mathrm{CM}_r$는 "계수기 $r$개로 할 수 있는 일"의 모임입니다.

조립하는 법은 셋입니다. 계수기의 번호를 바꾸어 다른 그릇들 위에서 같은 일을 시키고((2)), 한 기계의 멈춤 상태를 다음 기계의 시작 상태와 하나로 합쳐 이어서 시키고((3)), 그릇 하나를 횟수를 세는 데 써서 같은 일을 되풀이시킵니다((4)). 세 경우 모두 큰 기계의 명령표 안에 작은 기계의 명령표가 이름만 바뀐 채 그대로 들어 있습니다. 그것이 "품는다"는 말이고, (1)은 품은 기계가 그 부분에서 작은 기계와 똑같이 움직인다고 말합니다.

옮겨 더하기는 조약돌을 $i$번 그릇에서 하나 꺼낼 때마다 $J$의 그릇마다 하나씩 넣는 일입니다. 다 끝나면 $i$번 그릇은 비고 $J$의 그릇은 모두 처음의 $x(i)$만큼 늘어납니다. 값을 읽으려면 그릇을 비워야 하므로, 원래 값을 남기는 복사는 임시 그릇 $t$에도 함께 옮겨 두었다가 되돌려 놓는 두 단계로 합니다((7)).

## 증명

:::idea
작은 기계의 상태에 큰 기계의 상태를 하나씩 대응시키면 계산이 걸음마다 그대로 옮겨진다. 이어 하기에서는 첫 기계의 멈춤 상태를 둘째 기계의 시작 상태로, 되풀이에서는 몸통의 멈춤 상태를 되풀이의 첫 상태로 보낸다.
:::

:::hint
$(p, x \circ \sigma)$에서 $\mathcal{N}_1$의 한 걸음과 $(\varphi(p), x)$에서 $\mathcal{N}$의 한 걸음을 명령의 종류마다 견주어 보라.
:::

:::hint
되풀이하는 기계의 첫 상태에 빼기 명령을 하나 둔다. 값이 양수이면 몸통의 시작 상태로, $0$이면 새 멈춤 상태로 가게 한다. 몸통이 끝나면 첫 상태로 돌아온다.
:::

:::proof
[[counter-machine|계수기 기계]]를 "CM"으로 줄여 번호를 인용한다. 정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z7)로 다룬다. 아래에서 만드는 상태 집합은 유한집합의 상과 합집합이므로 [[image-of-finite-set|유한집합의 상]]의 1과 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 3에 의해 유한집합이다.

**(1)** $\sigma$의 치역을 $S$로 쓴다. 먼저 한 걸음을 본다. $p \in Q_1 - \{h_1\}$, $x \in W_s$이고 $(p, x \circ \sigma) \to_{\mathcal{N}_1} (p', u)$이면, $y \circ \sigma = u$이고 $j \notin S$에서 $y(j) = x(j)$인 하나뿐인 $y \in W_s$에 대하여 $(\varphi(p), x) \to_{\mathcal{N}} (\varphi(p'), y)$임을 보인다.
- $I_1(p) = \operatorname{inc}(i, p')$이고 $u = (x \circ \sigma)^{+i}$일 때: $I(\varphi(p)) = \operatorname{inc}(\sigma(i), \varphi(p'))$이므로 $(\varphi(p), x)$의 다음 배치는 $(\varphi(p'), x^{+\sigma(i)})$이다. $\sigma$가 단사이므로 $i' \ne i$이면 $\sigma(i') \ne \sigma(i)$이고, 따라서 $x^{+\sigma(i)} \circ \sigma = (x \circ \sigma)^{+i} = u$이다. $S$ 밖에서는 $x$와 같다.
- $I_1(p) = \operatorname{dec}(i, p', p'')$이고 $(x \circ \sigma)(i) \ge 1$, $u = (x \circ \sigma)^{-i}$일 때: $x(\sigma(i)) \ge 1$이고 $\varphi(p') \ne \varphi(p'')$이며 다음 배치는 $(\varphi(p'), x^{-\sigma(i)})$이다. 앞과 같은 까닭으로 $x^{-\sigma(i)} \circ \sigma = u$이고 $S$ 밖에서는 $x$와 같다.
- $I_1(p) = \operatorname{dec}(i, p'', p')$이고 $(x \circ \sigma)(i) = 0$, $u = x \circ \sigma$일 때: $x(\sigma(i)) = 0$이므로 다음 배치는 $(\varphi(p'), x)$이다. $x \circ \sigma = u$이다.

따라서 $n$에 대한 [[mathematical-induction|귀납법]]으로, $(q_1, x \circ \sigma) \to_{\mathcal{N}_1}^{n} (p', u)$이면 $y \circ \sigma = u$이고 $S$ 밖에서 $x$와 같은 $y$에 대하여 $(\varphi(q_1), x) \to_{\mathcal{N}}^{n} (\varphi(p'), y)$이다. $n = 0$이면 $y = x$이다. $n + 1$이면 CM (3)(iii)에 의해 마지막 걸음을 떼어 내 $n$의 경우를 쓰고, 이른 배치에 한 걸음의 경우를 쓴 뒤 CM (3)(ii)로 잇는다. $S$ 밖에서 값이 바뀌지 않는다는 것도 걸음마다 이어진다.

$x \in \operatorname{dom} F^{\sigma}$이면 $x \circ \sigma \in \operatorname{dom} F$이므로 어떤 $n$에서 $(q_1, x \circ \sigma) \to_{\mathcal{N}_1}^{n} (h_1, F(x \circ \sigma))$이고, 위에서 얻은 $y$는 $F^{\sigma}(x)$의 정의와 같다. $x \notin \operatorname{dom} F^{\sigma}$이면 $\mathcal{N}_1$은 $(q_1, x \circ \sigma)$에서 멈추지 않으므로 CM (5)에 의해 모든 $n$에서 $n$걸음 뒤의 배치가 있고, 옮기면 $\mathcal{N}$에서도 $(\varphi(q_1), x)$에서 $n$걸음 뒤의 배치가 있다. CM (5)에 의해 $\mathcal{N}$은 $(\varphi(q_1), x)$에서 멈추지 않는다.

**(2)** $F = \Phi_{\mathcal{N}_1}$, $\mathcal{N}_1 = (Q_1, q_1, h_1, I_1)$이라 하자. 계수기가 $s$개이고 상태 집합, 시작 상태, 멈춤 상태가 $\mathcal{N}_1$과 같으며, 명령표는 $I_1$의 명령마다 계수기의 번호 $i$를 $\sigma(i)$로 바꾼 것인 기계 $\mathcal{N}$은 $(i_{Q_1}, \sigma)$로 $\mathcal{N}_1$을 품는다($i_{Q_1}$은 항등함수). (1)에 의해 $\Phi_{\mathcal{N}} = F^{\sigma}$이다.

**(3)** $F = \Phi_{\mathcal{N}_1}$, $G = \Phi_{\mathcal{N}_2}$, $\mathcal{N}_a = (Q_a, q_a, h_a, I_a)$ ($a = 1, 2$)라 하자.
$$
\begin{aligned}
Q = {} & \{(1, p) : p \in Q_1,\ p \ne h_1\} \\
& \cup \{(2, p) : p \in Q_2\}
\end{aligned}
$$
로 두고, $\varphi_2(p) = (2, p)$, $p \ne h_1$에서 $\varphi_1(p) = (1, p)$, $\varphi_1(h_1) = (2, q_2)$로 $\varphi_a : Q_a \to Q$를 정한다. 첫 성분을 보면 둘 다 단사이다. 시작 상태를 $\varphi_1(q_1)$, 멈춤 상태를 $(2, h_2)$로 하고, $p \in Q_a - \{h_a\}$마다 상태 $(a, p)$의 명령을 $I_a(p)$의 상태들을 $\varphi_a$로 옮긴 것으로 정한다. $Q$에서 $(2, h_2)$가 아닌 상태는 이런 $(a, p)$뿐이고 $a$와 $p$는 하나로 정해지며, $\varphi_a$가 단사이므로 빼기 명령의 두 다음 상태는 서로 다르다. 그러므로 이것은 계수기가 $r$개인 계수기 기계 $\mathcal{N}$이고, $\mathcal{N}$은 $(\varphi_1, \sigma)$로 $\mathcal{N}_1$을, $(\varphi_2, \sigma)$로 $\mathcal{N}_2$를 품는다. 여기서 $\sigma$는 $\{1, \dots, r\}$의 항등함수이고, $F^{\sigma} = F$, $G^{\sigma} = G$이다.

$x \in W_r$라 하자. $x \notin \operatorname{dom} F$이면 (1)에 의해 $\mathcal{N}$은 $(\varphi_1(q_1), x)$에서 멈추지 않는다. $x \in \operatorname{dom} F$이면 (1)에 의해 $(\varphi_1(q_1), x)$에서 $(\varphi_1(h_1), F(x)) = (\varphi_2(q_2), F(x))$에 이른다. 여기서 $F(x) \in \operatorname{dom} G$이면 (1)에 의해 $(\varphi_2(h_2), G(F(x)))$, 곧 멈춤 배치에 이르고, 아니면 멈추지 않는다. CM (3)(ii)와 CM (4)(ii)에 의해 $\Phi_{\mathcal{N}} = G \circ F$이다.

**(4)** $\rhd$에 대하여 두 가지를 먼저 본다. $F$가 부분함수이므로 $x \rhd y$인 $y$는 많아야 하나이고, $x(i) = 0$이면 하나도 없다.

(i) $x$에서 $y$, $y'$으로의 길이 $m$, $m'$인 사슬 $z$, $z'$이 있고 $y(i) = y'(i) = 0$, $m \le m'$이라 하자. $j$에 대한 귀납법으로 $1 \le j \le m + 1$에서 $z(j) = z'(j)$이다. $m < m'$이면 $y = z(m + 1) = z'(m + 1) \rhd z'(m + 2)$인데 $y(i) = 0$이므로 모순이다. 따라서 $m = m'$이고 $y = y'$이다. $x(i) = 0$이면 $\langle x \rangle$가 $x$에서 $x$로의 길이 $0$인 사슬이다.

(ii) $x \rhd z$라 하자. $z$에서 $y$로의 사슬 $w$가 있으면 $\langle x \rangle \frown w$는 $x$에서 $y$로의 사슬이다. 거꾸로 $x$에서 $y(i) = 0$인 $y$로의 사슬이 있으면 $x(i) \ge 1$이므로 $y \ne x$이고 사슬의 길이는 $1$ 이상이다. 그 둘째 항은 $x \rhd z'$인 $z'$이므로 $z$이고, 첫 항을 떼면 $z$에서 $y$로의 사슬이다. (i)에 의해 두 값은 같다.

(iii) $x(i) \ge 1$이고 $x^{-i} \notin \operatorname{dom} F$이면 $x \rhd z$인 $z$가 없으므로 $x$에서 시작하는 사슬은 $\langle x \rangle$뿐이고 그 끝 $x$에서 $x(i) \ne 0$이다. 또 $x$에서 $y(i) = 0$인 $y$로의 길이 $m$인 사슬이 있으면, $x$에서 시작하는 길이 $m + 1$인 사슬은 (i)에서처럼 처음 $m + 1$개의 항이 같아 $y \rhd z$인 $z$를 주므로 있을 수 없다. 그러므로 모든 길이의 사슬이 있으면 $x \notin \operatorname{dom} \operatorname{Lp}_i(F)$이다.

(iv) $F = \Phi_{\mathcal{N}_1}$, $\mathcal{N}_1 = (Q_1, q_1, h_1, I_1)$이라 하자. $a = (0, 0)$, $b = (2, 0)$으로 두고
$$
Q = \{a, b\} \cup \{(1, p) : p \in Q_1,\ p \ne h_1\}
$$
으로 둔다. $p \ne h_1$에서 $\varphi(p) = (1, p)$, $\varphi(h_1) = a$인 $\varphi : Q_1 \to Q$는 단사이고 $b$를 값으로 갖지 않는다. 시작 상태를 $a$, 멈춤 상태를 $b$로 하고, $a$의 명령을 $\operatorname{dec}(i, \varphi(q_1), b)$로, $p \in Q_1 - \{h_1\}$마다 $(1, p)$의 명령을 $I_1(p)$의 상태들을 $\varphi$로 옮긴 것으로 정한다. $\varphi(q_1) \ne b$이고 $\varphi$가 단사이므로 이것은 계수기가 $r$개인 계수기 기계 $\mathcal{N}$이고, 항등함수 $\sigma$와 함께 $(\varphi, \sigma)$로 $\mathcal{N}_1$을 품는다. $q_1 = h_1$이면 $\varphi(q_1) = a$이고 이때에도 맞는다.

$x \rhd z$이면 $x(i) \ge 1$이므로 $(a, x) \to_{\mathcal{N}} (\varphi(q_1), x^{-i})$이고, (1)에 의해 $(\varphi(q_1), x^{-i})$에서 $(\varphi(h_1), F(x^{-i})) = (a, z)$에 이른다. 곧 $1$ 이상의 걸음으로 $(a, x)$에서 $(a, z)$에 이른다. 그러므로 $m$에 대한 귀납법과 CM (3)(ii)에 의해, $x$에서 $z$로의 길이 $m$인 사슬이 있으면 어떤 $n \ge m$에서 $(a, x) \to_{\mathcal{N}}^{n} (a, z)$이다. 이제 세 경우를 본다.
- $x$에서 $y(i) = 0$인 $y$로의 사슬이 있을 때: $(a, x)$에서 $(a, y)$에 이르고 $(a, y) \to_{\mathcal{N}} (b, y)$이다. 따라서 $\Phi_{\mathcal{N}}(x) = y = \operatorname{Lp}_i(F)(x)$이다.
- $x$에서 어떤 $z$로의 사슬이 있어 $z(i) \ge 1$이고 $z^{-i} \notin \operatorname{dom} F$일 때: $(a, x)$에서 $(a, z)$를 거쳐 $(\varphi(q_1), z^{-i})$에 이르고, (1)에 의해 거기서 멈추지 않는다. CM (4)(ii)에 의해 $\mathcal{N}$은 $(a, x)$에서 멈추지 않는다.
- 앞의 두 경우가 아닐 때: $x$에서 시작하는 사슬의 끝 $z$는 늘 $z(i) \ge 1$이고 $z^{-i} \in \operatorname{dom} F$이므로 $z \rhd F(z^{-i})$로 사슬을 하나 늘일 수 있다. 길이 $0$인 사슬 $\langle x \rangle$에서 시작해 귀납법으로 모든 $m$에서 길이 $m$인 사슬이 있다. 따라서 모든 $m$에서 $n \ge m$인 $n$과 $(a, x) \to_{\mathcal{N}}^{n} d$인 $d$가 있고, CM (5)에 의해 $\mathcal{N}$은 $(a, x)$에서 멈추지 않는다.

둘째와 셋째 경우에는 $x$에서 $y(i) = 0$인 $y$로의 사슬이 없다. 둘째 경우에 그런 사슬이 있으면 첫째 경우의 논증으로 $\mathcal{N}$이 $(a, x)$에서 멈추기 때문이다. 그러므로 $\Phi_{\mathcal{N}} = \operatorname{Lp}_i(F)$이다.

**(5)** (i) 상태가 $0$ 하나이고 $q_0 = h = 0$인 기계는 모든 배치가 멈춤 배치이므로 결과 부분함수가 $\operatorname{Id}_r$이다. (ii) 상태가 $0$, $1$이고 $q_0 = 0$, $h = 1$, $I(0) = \operatorname{inc}(i, 1)$인 기계는 $(0, x) \to (1, x^{+i})$이다. (iii) 상태가 $0$, $1$이고 $q_0 = 0$, $h = 1$, $I(0) = \operatorname{dec}(i, 1, 0)$인 기계는 $x(i) \ge 1$이면 $(0, x) \to (1, x^{-i})$이고, $x(i) = 0$이면 $(0, x) \to (0, x)$이므로 모든 $n$에서 $n$걸음 뒤의 배치가 있어 CM (5)에 의해 멈추지 않는다.

**(6)** 먼저 모든 $J \subseteq \{1, \dots, r\} - \{i\}$에서, $j \in J$에서 값을 $1$씩 늘리고 나머지는 그대로 두는 $U_J$가 $\mathrm{CM}_r$의 원소임을 $|J|$에 대한 귀납법으로 보인다. $J = \emptyset$이면 $U_J = \operatorname{Id}_r$이고 (5)(i)이다. $J \ne \emptyset$이면 $J$의 최대 원소 $j$에 대하여 $U_J = \operatorname{Up}_j \circ U_{J - \{j\}}$이므로 (3)과 (5)(ii)에 의한다.

$\operatorname{Lp}_i(U_J) = \operatorname{Mv}_{i, J}$임을 보이면 (4)(iv)에 의해 끝난다. $x(i)$에 대한 귀납법으로 모든 $x$에서 $\operatorname{Lp}_i(U_J)(x) = \operatorname{Mv}_{i, J}(x)$임을 보인다. $x(i) = 0$이면 (4)(i)에 의해 왼쪽은 $x$이고, 더하는 값이 $0$이므로 오른쪽도 $x$이다. $x(i) = a + 1$이면 $z = U_J(x^{-i})$에서 $x \rhd z$이다. $i \notin J$이므로 $z(i) = a$이고, $j \in J$에서 $z(j) = x(j) + 1$, 나머지에서 $z(j) = x(j)$이다. (4)(ii)와 귀납 가정에 의해 $\operatorname{Lp}_i(U_J)(x) = \operatorname{Mv}_{i, J}(z)$이고, 그 값은 $i$에서 $0$, $j \in J$에서 $x(j) + 1 + a = x(j) + x(i)$, 나머지에서 $x(j)$이다.

**(7)** (6)과 (3)에 의해 $\operatorname{Cp}_{i,j,t} \in \mathrm{CM}_r$이다. $x(t) = 0$이라 하고 $y = \operatorname{Mv}_{i, \{j, t\}}(x)$로 두면 $y(i) = 0$, $y(j) = x(j) + x(i)$, $y(t) = 0 + x(i) = x(i)$이고 나머지에서 $x$와 같다. $\operatorname{Mv}_{t, \{i\}}(y)$의 값은 $t$에서 $0 = x(t)$, $i$에서 $0 + x(i) = x(i)$이고, $j$와 나머지에서 $y$와 같다.
:::

## 예시와 반례

:::example[옮겨 더하기 기계의 명령표]
$r = 3$에서 $\operatorname{Mv}_{1, \{2, 3\}}$을 주는 기계를 (4)의 방법으로 만들고 상태의 이름을 짧게 고치면 다음과 같습니다. 시작 상태는 $a$, 멈춤 상태는 $b$입니다.

| 상태 | 명령 |
|---|---|
| $a$ | $\operatorname{dec}(1, u, b)$ |
| $u$ | $\operatorname{inc}(2, v)$ |
| $v$ | $\operatorname{inc}(3, a)$ |

$\langle 2, 0, 5 \rangle$에서 시작하면 $a$로 돌아올 때마다의 값이 $\langle 1, 1, 6 \rangle$, $\langle 0, 2, 7 \rangle$이고, 여기서 $b$로 가 멈춥니다. 모두 $3 + 3 + 1 = 7$걸음입니다.
:::

:::example[두 배를 만드는 되풀이]
$r = 2$이고 $F = \operatorname{Up}_2 \circ \operatorname{Up}_2$이면, $x \rhd z$는 $x(1) \ge 1$이고 $z = \langle x(1) - 1, x(2) + 2 \rangle$라는 것입니다. $\langle 3, 0 \rangle$에서 시작하는 사슬은 $\langle 3, 0 \rangle$, $\langle 2, 2 \rangle$, $\langle 1, 4 \rangle$, $\langle 0, 6 \rangle$이므로 $\operatorname{Lp}_1(F)(\langle 3, 0 \rangle) = \langle 0, 6 \rangle$입니다. 일반으로 $\operatorname{Lp}_1(F)(\langle a, 0 \rangle) = \langle 0, 2a \rangle$입니다.
:::

:::counterexample[임시 계수기 없이 옮기기만 하면]
$i$번째 계수기의 값을 $j$번째에 복사하려고 $\operatorname{Mv}_{i, \{j\}}$만 쓰면 원래 값을 잃습니다. $r = 2$에서 $\operatorname{Mv}_{1, \{2\}}(\langle 2, 0 \rangle) = \langle 0, 2 \rangle$이고, 바라던 것은 $\langle 2, 2 \rangle$입니다. (7)은 임시 계수기 $t$에 값을 하나 더 만들어 두었다가 $i$로 되돌립니다. $x(t) = 0$이라는 조건도 필요합니다. $r = 3$에서 $\operatorname{Cp}_{1,2,3}(\langle 2, 0, 1 \rangle)$을 계산하면 $\langle 0, 2, 3 \rangle$을 거쳐 $\langle 3, 2, 0 \rangle$이 되어 첫째 값이 $2$에서 $3$으로 바뀝니다.
:::

:::counterexample[번호를 겹치게 옮기면]
$F = \operatorname{Up}_1$, $r = 2$이고 $\sigma(1) = \sigma(2) = 1$이라 합시다. $x = \langle 4 \rangle$이면 $x \circ \sigma = \langle 4, 4 \rangle$이고 $F(x \circ \sigma) = \langle 5, 4 \rangle$입니다. $F^{\sigma}(x)$의 $1$에서의 값은 $i = 1$로 보면 $5$, $i = 2$로 보면 $4$여야 하므로 정할 수 없습니다. $\sigma$가 단사라는 조건은 이런 일을 막습니다.
:::

## 확인 질문

:::check[몸통이 세는 계수기를 다시 늘리는 되풀이 Lp₁(Up₁)은 어디서 정의되는가?]
$x(1) = 0$이면 (4)(i)에 의해 값이 $x$입니다. $x(1) \ge 1$이면 $x^{-1}$에서 첫째 값을 $1$ 늘린 것은 다시 $x$이므로 $x \rhd x$이고, $x$만 $m + 1$번 늘어놓은 것이 길이 $m$인 사슬입니다. (4)(iii)에 의해 $x$에서 정의되지 않습니다. 곧 정의역은 $x(1) = 0$인 $x$ 전체입니다. 몸통이 세는 계수기를 건드리면 되풀이가 끝나지 않을 수 있습니다.
:::

:::check[이어 하기의 순서를 바꾼 Up₁ ∘ Dn₁ 과 Dn₁ ∘ Up₁ 은 같은가?]
다릅니다. $\operatorname{Dn}_1 \circ \operatorname{Up}_1$은 먼저 늘리므로 모든 $x$에서 정의되고 값이 $x$입니다. $\operatorname{Up}_1 \circ \operatorname{Dn}_1$은 먼저 줄이므로 $x(1) \ge 1$인 $x$에서만 정의되고, 거기서 값이 $x$입니다.
:::

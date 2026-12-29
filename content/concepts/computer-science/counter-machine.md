---
title: 계수기 기계
title_en: Counter Machine
aliases: [민스키 기계, 레지스터 기계, 배치, 결과 부분함수, 깨끗하게 계산한다, counter machine, Minsky machine, register machine, configuration]
kind: definition
field: computer-science
msc: ["68Q04", "03D10"]
level: undergrad
summary: 0 이상인 정수를 하나씩 담는 계수기 r 개와 유한 개의 상태를 두고, 상태마다 "계수기 하나를 1 늘린다"나 "계수기 하나가 양수이면 1 줄이고 0 이면 그대로 두며, 두 경우에 서로 다른 상태로 간다"는 명령 하나를 준 것이 계수기 기계이다. 배치와 걸음, 멈춘다는 것, 기계가 주는 결과 부분함수, 여러 자리 부분함수를 깨끗하게 계산한다는 것을 정의한다.
requires: [string-of-symbols, partial-functions-of-several-variables, extension-order-on-partial-functions, primitive-recursive-function, number-of-functions, finite-set, set-operations, cartesian-product, function, prime-number, well-ordering-principle, mathematical-induction]
sources:
  - ref: afp-formal-languages
    loc: "Minsky.thy:63–115 (subsection Minsky machine definition: 자료형 Op, minsky, 귀납적 집합 step, 보조정리 deterministic_stepI, NF_stepI), Minsky.thy:185–226 (subsection Concrete Minsky machines: mk_minsky_wit, mk_minsky1–mk_minsky3)"
    checked: original
    note: "출처의 기계는 상태와 명령의 순서쌍의 집합이고 레지스터의 번호와 상태가 아무 형의 원소이다. 이 항목은 계수기의 개수 r, 유한한 상태 집합, 멈춤 상태 하나를 정하고, 멈춤 상태가 아닌 상태마다 명령을 꼭 하나 둔다. 출처의 명령 Dec 는 두 다음 상태가 같아도 되지만 여기서는 다르다고 정한다. 출처의 mk_minsky1 은 결과 레지스터의 값만 정하고, 이 항목의 '깨끗하게 계산한다'는 입력이 그대로 남고 나머지 계수기가 0 이며 값이 없는 입력에서 멈추지 않는다는 것까지 요구한다."
  - ref: coq-undecidability-context-free
    loc: "MM.v:20–81 (Minsky Machines, mm_instr, eval), MM.v:92–96 (MM_computable)"
    checked: original
    note: "출처의 기계는 명령의 목록이고, 줄이는 명령은 값이 양수이면 다음 줄로, 0 이면 적힌 줄로 간다. MM_computable 은 관계의 값이 m 인 것과 기계가 첫 레지스터에 m 을 두고 멈추는 것이 같다고 정한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 단원을 끝까지 읽고, 부호와 한계의 식, 배치의 짝, 환원의 방향을 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
기호열, $\langle \dots \rangle$, 이어 붙이기 $\frown$은 [[string-of-symbols|기호열]]의 것이고, 부분함수와 정의역 $\operatorname{dom}$은 [[extension-order-on-partial-functions|부분함수의 확장 순서]]의 것이다. $k$자리 부분함수와 $W_k = (\mathbb{Z}_{\ge 0})^{\{1, \dots, k\}}$은 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이다. $0$ 이상인 정수를 수라 한다. $m \ge 0$일 때 모든 값이 $0$인 길이 $m$인 기호열을 $\vec{0}_m$으로 쓴다. 아래에서 $r \ge 1$은 정수이다.

$x \in W_r$이고 $1 \le i \le r$일 때, $i$에서의 값이 $x(i) + 1$이고 다른 곳에서의 값이 $x$와 같은 $W_r$의 원소를 $x^{+i}$로 쓴다. $x(i) \ge 1$이면 $i$에서의 값이 $x(i) - 1$이고 다른 곳에서의 값이 $x$와 같은 $W_r$의 원소를 $x^{-i}$로 쓴다.

**명령.** $Q$가 집합일 때 다음 두 종류의 것을 $Q$ 위의 **명령**(instruction)이라 한다. 여기서 $1 \le i \le r$이다.
- (더하기 명령) $p \in Q$일 때 $\operatorname{inc}(i, p) = (0, (i, p))$.
- (빼기 명령) $p, p' \in Q$이고 $p \ne p'$일 때 $\operatorname{dec}(i, p, p') = (1, (i, (p, p')))$.

**계수기 기계.** 계수기가 $r$개인 **계수기 기계**(counter machine)는 다음 네 가지의 묶음 $\mathcal{N} = (Q, q_0, h, I)$이다.
- $Q$는 유한집합이고, 그 원소를 **상태**라 한다.
- $q_0 \in Q$는 **시작 상태**, $h \in Q$는 **멈춤 상태**이다. $q_0 = h$여도 된다.
- $I$는 $Q - \{h\}$에서 $Q$ 위의 명령 전체의 집합으로 가는 함수이고, **명령표**라 한다.

**배치와 걸음.** $Q \times W_r$의 원소 $(q, x)$를 $\mathcal{N}$의 **배치**(configuration)라 하고, $x(i)$를 $i$번째 계수기의 값이라 한다. $q = h$인 배치를 **멈춤 배치**라 한다. 배치 $c = (q, x)$와 $d$에 대하여 $c$에서 $d$로의 **걸음**이 있다는 것, 기호로 $c \to_{\mathcal{N}} d$는 $q \ne h$이고 다음 가운데 하나라는 것이다.
- $I(q) = \operatorname{inc}(i, p)$이고 $d = (p, x^{+i})$이다.
- $I(q) = \operatorname{dec}(i, p, p')$이고 $x(i) \ge 1$이며 $d = (p, x^{-i})$이다.
- $I(q) = \operatorname{dec}(i, p, p')$이고 $x(i) = 0$이며 $d = (p', x)$이다.

$n \ge 0$일 때 $c \to_{\mathcal{N}}^{n} d$는 배치의 길이 $n + 1$인 기호열 $\gamma$가 있어 $\gamma(1) = c$, $\gamma(n + 1) = d$이고 $1 \le j \le n$인 모든 $j$에서 $\gamma(j) \to_{\mathcal{N}} \gamma(j + 1)$이라는 것이다. $\mathcal{N}$이 배치 $c$에서 **멈춘다**(halts)는 것은 어떤 $n \ge 0$과 멈춤 배치 $d$에 대하여 $c \to_{\mathcal{N}}^{n} d$라는 것이다.

**결과 부분함수.** $\mathcal{N}$이 $(q_0, x)$에서 멈추는 $x \in W_r$ 전체를 정의역으로 하고, 거기서 값이 $(q_0, x) \to_{\mathcal{N}}^{n} (h, y)$인 $n$이 있는 $y$인 $W_r$에서 $W_r$로의 부분함수를 $\Phi_{\mathcal{N}}$으로 쓰고, $\mathcal{N}$의 **결과 부분함수**라 한다. 아래 (4)에 의해 그런 $y$는 하나뿐이다.

**깨끗하게 계산한다.** $k \ge 0$이고 $f$가 $k$자리 부분함수라 하자. $\mathcal{N}$이 $f$를 ($k$자리 부분함수로) **깨끗하게 계산한다**는 것은 $r \ge k + 1$이고 모든 $\vec{x} \in W_k$에서 다음 둘이 성립한다는 것이다.
- $\vec{x} \in \operatorname{dom} f$이면 $\Phi_{\mathcal{N}}(\vec{x} \frown \vec{0}_{r-k}) = \vec{x} \frown \langle f(\vec{x}) \rangle \frown \vec{0}_{r-k-1}$이다.
- $\vec{x} \notin \operatorname{dom} f$이면 $\mathcal{N}$은 $(q_0, \vec{x} \frown \vec{0}_{r-k})$에서 멈추지 않는다.

다음이 성립한다. 아래에서 $c$, $d$, $e$는 $\mathcal{N}$의 배치이고 $m, n \ge 0$이다.

1. (다음 배치) $c$가 멈춤 배치이면 $c \to_{\mathcal{N}} d$인 $d$가 없고, 아니면 그런 $d$가 정확히 하나 있다.
2. (상태의 쌍마다 한 종류) $q \in Q - \{h\}$이고 $p \in Q$라 하자. 다음 네 경우 가운데 정확히 하나가 성립한다.
   - (i) $I(q) = \operatorname{inc}(i, p)$인 $i$가 있다. 이때 $(q, x) \to_{\mathcal{N}} (p, y)$인 것은 정확히 $y = x^{+i}$일 때이다.
   - (ii) $I(q) = \operatorname{dec}(i, p, p')$인 $i$, $p'$이 있다. 이때 $(q, x) \to_{\mathcal{N}} (p, y)$인 것은 정확히 $x(i) \ge 1$이고 $y = x^{-i}$일 때이다.
   - (iii) $I(q) = \operatorname{dec}(i, p', p)$인 $i$, $p'$이 있다. 이때 $(q, x) \to_{\mathcal{N}} (p, y)$인 것은 정확히 $x(i) = 0$이고 $y = x$일 때이다.
   - (iv) 위의 셋이 모두 아니다. 이때 $(q, x) \to_{\mathcal{N}} (p, y)$인 $x$, $y$는 없다.
3. (계산은 하나뿐이다)
   - (i) $c \to_{\mathcal{N}}^{n} d$이고 $c \to_{\mathcal{N}}^{n} e$이면 $d = e$이다.
   - (ii) $c \to_{\mathcal{N}}^{m} d$이고 $d \to_{\mathcal{N}}^{n} e$이면 $c \to_{\mathcal{N}}^{m+n} e$이다.
   - (iii) $c \to_{\mathcal{N}}^{m} d$이고 $c \to_{\mathcal{N}}^{m+n} e$이면 $d \to_{\mathcal{N}}^{n} e$이다.
4. (멈추는 계산)
   - (i) $e$가 멈춤 배치이고 $c \to_{\mathcal{N}}^{n} e$이며 $c \to_{\mathcal{N}}^{m} d$이면 $m \le n$이고 $d \to_{\mathcal{N}}^{n-m} e$이다. 특히 $d$가 멈춤 배치이면 $m = n$이고 $d = e$이다.
   - (ii) $c \to_{\mathcal{N}}^{m} d$이면, $\mathcal{N}$이 $c$에서 멈추는 것과 $d$에서 멈추는 것은 같고 그때 이르는 멈춤 배치도 같다.
5. (멈추지 않는 계산) 다음 셋은 서로 같다.
   - (i) $\mathcal{N}$이 $c$에서 멈추지 않는다.
   - (ii) 모든 $n \ge 0$에서 $c \to_{\mathcal{N}}^{n} d$인 배치 $d$가 있다.
   - (iii) 모든 $n \ge 0$에서 $m \ge n$인 $m$과 $c \to_{\mathcal{N}}^{m} d$인 배치 $d$가 있다.
:::

:::english
Strings, $\langle \dots \rangle$ and concatenation $\frown$ are as in "string of symbols"; partial functions and $\operatorname{dom}$ are as in "extension order on partial functions"; $k$-place partial functions and $W_k = (\mathbb{Z}_{\ge 0})^{\{1, \dots, k\}}$ are as in "composition and primitive recursion of partial functions of several variables". Integers $\ge 0$ are called numbers. For $m \ge 0$ the string of length $m$ all of whose values are $0$ is written $\vec{0}_m$. Below, $r \ge 1$ is an integer.

For $x \in W_r$ and $1 \le i \le r$, $x^{+i}$ is the element of $W_r$ whose value at $i$ is $x(i) + 1$ and which agrees with $x$ elsewhere. If $x(i) \ge 1$, $x^{-i}$ is the element of $W_r$ whose value at $i$ is $x(i) - 1$ and which agrees with $x$ elsewhere.

**Instructions.** For a set $Q$, the **instructions** over $Q$ are of the following two kinds, where $1 \le i \le r$: (increment) $\operatorname{inc}(i, p) = (0, (i, p))$ for $p \in Q$; (decrement) $\operatorname{dec}(i, p, p') = (1, (i, (p, p')))$ for $p, p' \in Q$ with $p \ne p'$.

**Counter machines.** A **counter machine** with $r$ counters is a quadruple $\mathcal{N} = (Q, q_0, h, I)$ where $Q$ is a finite set, whose elements are called **states**; $q_0 \in Q$ is the **start state** and $h \in Q$ the **halting state** ($q_0 = h$ is allowed); and $I$ is a function from $Q - \{h\}$ to the set of instructions over $Q$, called the **instruction table**.

**Configurations and steps.** An element $(q, x)$ of $Q \times W_r$ is a **configuration** of $\mathcal{N}$, and $x(i)$ is the value of the $i$-th counter. A configuration with $q = h$ is a **halting configuration**. For configurations $c = (q, x)$ and $d$, there is a **step** from $c$ to $d$, written $c \to_{\mathcal{N}} d$, if $q \ne h$ and one of the following holds: $I(q) = \operatorname{inc}(i, p)$ and $d = (p, x^{+i})$; $I(q) = \operatorname{dec}(i, p, p')$, $x(i) \ge 1$ and $d = (p, x^{-i})$; $I(q) = \operatorname{dec}(i, p, p')$, $x(i) = 0$ and $d = (p', x)$. For $n \ge 0$, $c \to_{\mathcal{N}}^{n} d$ means that there is a string $\gamma$ of configurations of length $n + 1$ with $\gamma(1) = c$, $\gamma(n + 1) = d$ and $\gamma(j) \to_{\mathcal{N}} \gamma(j + 1)$ for all $1 \le j \le n$. $\mathcal{N}$ **halts** from $c$ if $c \to_{\mathcal{N}}^{n} d$ for some $n \ge 0$ and some halting configuration $d$.

**The resulting partial function.** The partial function from $W_r$ to $W_r$ whose domain is the set of $x \in W_r$ such that $\mathcal{N}$ halts from $(q_0, x)$, and whose value there is the $y$ with $(q_0, x) \to_{\mathcal{N}}^{n} (h, y)$ for some $n$, is written $\Phi_{\mathcal{N}}$ and called the **resulting partial function** of $\mathcal{N}$. By (4) below there is only one such $y$.

**Clean computation.** Let $k \ge 0$ and let $f$ be a $k$-place partial function. $\mathcal{N}$ **computes $f$ cleanly** (as a $k$-place partial function) if $r \ge k + 1$ and for every $\vec{x} \in W_k$: if $\vec{x} \in \operatorname{dom} f$ then $\Phi_{\mathcal{N}}(\vec{x} \frown \vec{0}_{r-k}) = \vec{x} \frown \langle f(\vec{x}) \rangle \frown \vec{0}_{r-k-1}$; if $\vec{x} \notin \operatorname{dom} f$ then $\mathcal{N}$ does not halt from $(q_0, \vec{x} \frown \vec{0}_{r-k})$.

The following hold, where $c$, $d$, $e$ are configurations of $\mathcal{N}$ and $m, n \ge 0$.

1. (Next configuration) If $c$ is a halting configuration there is no $d$ with $c \to_{\mathcal{N}} d$; otherwise there is exactly one.
2. (One kind for each pair of states) Let $q \in Q - \{h\}$ and $p \in Q$. Exactly one of the following four cases holds. (i) $I(q) = \operatorname{inc}(i, p)$ for some $i$; then $(q, x) \to_{\mathcal{N}} (p, y)$ exactly when $y = x^{+i}$. (ii) $I(q) = \operatorname{dec}(i, p, p')$ for some $i$, $p'$; then $(q, x) \to_{\mathcal{N}} (p, y)$ exactly when $x(i) \ge 1$ and $y = x^{-i}$. (iii) $I(q) = \operatorname{dec}(i, p', p)$ for some $i$, $p'$; then $(q, x) \to_{\mathcal{N}} (p, y)$ exactly when $x(i) = 0$ and $y = x$. (iv) None of these three; then there are no $x$, $y$ with $(q, x) \to_{\mathcal{N}} (p, y)$.
3. (Computations are unique) (i) If $c \to_{\mathcal{N}}^{n} d$ and $c \to_{\mathcal{N}}^{n} e$ then $d = e$. (ii) If $c \to_{\mathcal{N}}^{m} d$ and $d \to_{\mathcal{N}}^{n} e$ then $c \to_{\mathcal{N}}^{m+n} e$. (iii) If $c \to_{\mathcal{N}}^{m} d$ and $c \to_{\mathcal{N}}^{m+n} e$ then $d \to_{\mathcal{N}}^{n} e$.
4. (Halting computations) (i) If $e$ is a halting configuration, $c \to_{\mathcal{N}}^{n} e$ and $c \to_{\mathcal{N}}^{m} d$, then $m \le n$ and $d \to_{\mathcal{N}}^{n-m} e$. In particular, if $d$ is a halting configuration then $m = n$ and $d = e$. (ii) If $c \to_{\mathcal{N}}^{m} d$, then $\mathcal{N}$ halts from $c$ exactly when it halts from $d$, and the halting configurations reached are then the same.
5. (Computations that do not halt) The following are equivalent: (i) $\mathcal{N}$ does not halt from $c$; (ii) for every $n \ge 0$ there is a configuration $d$ with $c \to_{\mathcal{N}}^{n} d$; (iii) for every $n \ge 0$ there are $m \ge n$ and a configuration $d$ with $c \to_{\mathcal{N}}^{m} d$.
:::

## 직관

계수기를 조약돌이 든 그릇이라고 생각해 봅시다. 기계는 그릇 $r$개와 쪽지 몇 장을 갖고 있고, 쪽지마다 할 일이 하나 적혀 있습니다. "$i$번 그릇에 조약돌을 하나 넣고 쪽지 $p$로 가라"가 더하기 명령이고, "$i$번 그릇에서 조약돌을 하나 꺼내고 쪽지 $p$로 가라. 그릇이 비어 있으면 쪽지 $p'$으로 가라"가 빼기 명령입니다. 상태는 지금 들고 있는 쪽지이고, 배치는 들고 있는 쪽지와 그릇마다의 조약돌 수를 함께 적은 것입니다.

기계는 그릇에 조약돌이 몇 개 있는지 한눈에 보지 못합니다. 알 수 있는 것은 그릇이 비었는지 아닌지뿐이고, 그것도 빼기 명령으로 하나를 꺼내 보아야 압니다. 이렇게 단순해도 되는지 의심스러울 수 있지만, 명령표를 잘 짜면 덧셈은 물론 훨씬 복잡한 계산도 할 수 있습니다.

(1)은 기계가 할 일이 늘 정해져 있다는 것입니다. 그래서 한 배치에서 시작한 계산은 한 길로만 가고((3)), 멈춘다면 멈추는 때와 그때의 배치가 하나로 정해집니다((4)). 멈추지 않는다는 것은 계산이 얼마든지 길게 이어진다는 말과 같습니다((5)).

빼기 명령의 두 다음 상태가 다르다는 조건은 (2)를 위한 것입니다. 두 배치의 상태만 보면 그 사이에 어떤 종류의 걸음이 있을 수 있는지 하나로 정해집니다. 뒤의 '두 다음 상태를 같게 하면' 반례가 이 조건이 없을 때 무엇이 달라지는지 보여 줍니다.

"깨끗하게 계산한다"는 기계를 부품으로 쓰기 위한 약속입니다. 입력은 그대로 남기고, 답은 바로 다음 계수기에 두고, 쓰던 계수기는 모두 비워 놓습니다. 뒷정리가 되어 있으면 같은 계수기를 다음 부품이 다시 쓸 수 있습니다.

## 성질의 증명

:::proof
정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z7), (L1), (L3)으로 다룬다. $\mathcal{N}$을 고정하고 $\to_{\mathcal{N}}$을 $\to$로 줄여 쓴다.

**(1)** $c = (q, x)$라 하자. 걸음의 정의가 $q \ne h$를 요구하므로 $q = h$이면 $c \to d$인 $d$가 없다. $q \ne h$이면 $I(q)$는 하나의 명령이다. 순서쌍의 첫 성분이 $0$이면 더하기 명령, $1$이면 빼기 명령이고, 나머지 성분도 순서쌍의 같음에 의해 하나로 정해진다. $I(q) = \operatorname{inc}(i, p)$이면 $d = (p, x^{+i})$ 하나뿐이다. $I(q) = \operatorname{dec}(i, p, p')$이면 $x(i) \ge 0$이므로 $x(i) = 0$이거나 $x(i) \ge 1$이고((Z5)와 (Z1)) 둘 가운데 하나만 성립한다. 앞의 경우 $d = (p', x)$, 뒤의 경우 $d = (p, x^{-i})$ 하나뿐이다.

**(2)** (i), (ii), (iii)의 조건은 $I(q)$에 관한 것이다. $I(q)$가 더하기 명령이면 (ii)와 (iii)이 성립하지 않는다. $I(q) = \operatorname{dec}(i, p_1, p_2)$이면 (i)이 성립하지 않고, (ii)는 $p = p_1$, (iii)은 $p = p_2$라는 것인데 $p_1 \ne p_2$이므로 둘이 함께 성립하지 않는다. 따라서 (i)–(iii) 가운데 많아야 하나가 성립하고, 하나도 성립하지 않는 경우가 (iv)이다.

(i)이면 $(q, x)$의 다음 배치는 $(p, x^{+i})$ 하나이므로 진술이 맞다. (ii)이면 $x(i) \ge 1$일 때 다음 배치가 $(p, x^{-i})$이고, $x(i) = 0$일 때 다음 배치 $(p', x)$의 상태는 $p' \ne p$이므로 $(q, x) \to (p, y)$인 $y$가 없다. (iii)이면 $x(i) = 0$일 때 다음 배치가 $(p, x)$이고, $x(i) \ge 1$일 때 다음 배치의 상태는 $p' \ne p$이다. (iv)이면 $I(q)$는 $p_1 \ne p$인 $\operatorname{inc}(i, p_1)$이거나 $p_1 \ne p$, $p_2 \ne p$인 $\operatorname{dec}(i, p_1, p_2)$이므로 다음 배치의 상태가 $p$가 아니다.

**(3)** (i) $\gamma$, $\gamma'$이 $c \to^n d$, $c \to^n e$를 주는 기호열이라 하자. $1 \le j \le n + 1$인 $j$에 대한 [[mathematical-induction|귀납법]]으로 $\gamma(j) = \gamma'(j)$이다. $j = 1$이면 둘 다 $c$이고, $\gamma(j) = \gamma'(j)$이고 $j \le n$이면 (1)에 의해 이 배치의 다음 배치는 많아야 하나이므로 $\gamma(j + 1) = \gamma'(j + 1)$이다. $j = n + 1$에서 $d = e$이다.

(ii) $\gamma$가 $c \to^m d$를, $\delta$가 $d \to^n e$를 준다고 하자. $\gamma(m + 1) = d = \delta(1)$이다. $1 \le j \le m + 1$에서 $\gamma(j)$, $m + 1 \le j \le m + n + 1$에서 $\delta(j - m)$을 값으로 갖는 길이 $m + n + 1$인 기호열은 $j = m + 1$에서 두 값이 같으므로 잘 정해지고, 이웃한 항 사이에 걸음이 있다. 첫 항은 $c$, 마지막 항은 $e$이다.

(iii) $\gamma$가 $c \to^{m+n} e$를 준다고 하자. $\gamma$의 처음 $m + 1$개의 항은 $c \to^m \gamma(m + 1)$을 주므로 (i)에 의해 $\gamma(m + 1) = d$이다. $1 \le j \le n + 1$에서 값이 $\gamma(m + j)$인 기호열이 $d \to^n e$를 준다.

**(4)** (i) $m > n$이라 하자. $c \to^m d$를 주는 기호열 $\gamma$의 처음 $n + 1$개의 항은 $c \to^n \gamma(n + 1)$을 주므로 (3)(i)에 의해 $\gamma(n + 1) = e$이다. $n + 1 \le m$이므로 $e \to \gamma(n + 2)$인데, $e$가 멈춤 배치라는 것과 (1)에 어긋난다. 따라서 $m \le n$이고, $n = m + (n - m)$에 (3)(iii)을 쓰면 $d \to^{n-m} e$이다. $d$가 멈춤 배치이면 $n - m \ge 1$일 수 없으므로((1)) $m = n$이고, 길이 $1$인 기호열의 처음과 끝이 같으므로 $d = e$이다.

(ii) $\mathcal{N}$이 $c$에서 멈추면 $c \to^n e$인 $n$과 멈춤 배치 $e$가 있고, (i)에 의해 $d \to^{n-m} e$이다. 거꾸로 $d \to^l e$이고 $e$가 멈춤 배치이면 (3)(ii)에 의해 $c \to^{m+l} e$이다. (i)의 둘째 문장에 의해 $c$나 $d$에서 이르는 멈춤 배치는 하나뿐이므로 둘은 같다.

**(5)** (i)에서 (ii): $n$에 대한 귀납법이다. $c \to^0 c$이다. $c \to^n d$이면, $\mathcal{N}$이 $c$에서 멈추지 않으므로 $d$는 멈춤 배치가 아니고, (1)에 의해 $d \to d'$인 $d'$이 있으며 (3)(ii)에 의해 $c \to^{n+1} d'$이다. (ii)에서 (iii): $m = n$으로 둔다. (iii)에서 (i): $\mathcal{N}$이 $c$에서 멈춘다고 하고 $c \to^n e$, $e$를 멈춤 배치라 하자. (iii)을 $n + 1$에 쓰면 $m \ge n + 1$이고 $c \to^m d$인 $d$가 있는데, (4)(i)에 의해 $m \le n$이어야 하므로 모순이다((L1), (L3)).
:::

## 예시와 반례

:::example[두 수를 더하는 기계]
계수기가 $2$개이고 상태가 $q_0$, $p$, $h$인 기계를 생각합시다. 시작 상태는 $q_0$, 멈춤 상태는 $h$이고 명령표는 다음과 같습니다.

| 상태 | 명령 |
|---|---|
| $q_0$ | $\operatorname{dec}(2, p, h)$ |
| $p$ | $\operatorname{inc}(1, q_0)$ |

$\langle 2, 2 \rangle$에서 시작한 계산을 한 걸음씩 따라가면 다음과 같습니다.

| 걸음 | 상태 | 계수기 |
|---|---|---|
| $0$ | $q_0$ | $\langle 2, 2 \rangle$ |
| $1$ | $p$ | $\langle 2, 1 \rangle$ |
| $2$ | $q_0$ | $\langle 3, 1 \rangle$ |
| $3$ | $p$ | $\langle 3, 0 \rangle$ |
| $4$ | $q_0$ | $\langle 4, 0 \rangle$ |
| $5$ | $h$ | $\langle 4, 0 \rangle$ |

둘째 계수기의 조약돌을 하나씩 첫째 계수기로 옮기는 기계입니다. 일반으로 $(q_0, \langle a, b + 1 \rangle)$에서 두 걸음 뒤의 배치는 $(q_0, \langle a + 1, b \rangle)$이고 $(q_0, \langle a, 0 \rangle)$에서 한 걸음 뒤의 배치는 $(h, \langle a, 0 \rangle)$이므로, $b$에 대한 [[mathematical-induction|귀납법]]으로 $(q_0, \langle a, b \rangle)$에서 $2b + 1$걸음 뒤에 $(h, \langle a + b, 0 \rangle)$에 이릅니다. 곧 $\Phi_{\mathcal{N}}(\langle a, b \rangle) = \langle a + b, 0 \rangle$입니다.
:::

:::example[짝수에서만 멈추는 기계]
계수기가 $1$개이고 상태가 $q_0$, $p$, $s$, $h$이며 시작 상태가 $q_0$, 멈춤 상태가 $h$인 기계에 다음 명령표를 줍시다.

| 상태 | 명령 |
|---|---|
| $q_0$ | $\operatorname{dec}(1, p, h)$ |
| $p$ | $\operatorname{dec}(1, q_0, s)$ |
| $s$ | $\operatorname{inc}(1, s)$ |

$\langle 4 \rangle$에서 시작하면 상태가 $q_0, p, q_0, p, q_0, h$로 바뀌며 값이 $4, 3, 2, 1, 0, 0$이 되고 멈춥니다. $\langle 3 \rangle$에서 시작하면 $(q_0, \langle 3 \rangle)$, $(p, \langle 2 \rangle)$, $(q_0, \langle 1 \rangle)$, $(p, \langle 0 \rangle)$, $(s, \langle 0 \rangle)$으로 가고, 그 뒤로는 상태 $s$에서 값만 하나씩 늘어 멈추지 않습니다. $(q_0, \langle a + 2 \rangle)$에서 두 걸음 뒤가 $(q_0, \langle a \rangle)$이므로 이 기계는 정확히 짝수에서 멈추고, 결과 부분함수는 짝수 $a$에서 $\langle a \rangle$를 $\langle 0 \rangle$으로 보냅니다.
:::

:::counterexample[두 다음 상태를 같게 하면]
빼기 명령에서 $p \ne p'$이라는 조건을 없애고 $I(q) = \operatorname{dec}(1, p, p)$를 허락했다고 합시다. 계수기가 $1$개이면 $(q, \langle 1 \rangle)$의 다음 배치도 $(p, \langle 0 \rangle)$이고 $(q, \langle 0 \rangle)$의 다음 배치도 $(p, \langle 0 \rangle)$입니다. 상태가 $q$에서 $p$로 바뀌었다는 것만으로는 계수기가 하나 줄어야 하는지 그대로여야 하는지 알 수 없어서 (2)가 성립하지 않습니다. (1)은 이때에도 성립합니다.
:::

:::counterexample[값은 맞지만 깨끗하지 않은 계산]
계수기가 $3$개인 기계에 위의 '두 수를 더하는 기계'와 같은 상태와 명령표를 줍시다. $\langle a, b, 0 \rangle$에서 시작하면 $\langle a + b, 0, 0 \rangle$에서 멈추므로 합은 구했습니다. 그러나 $2$자리 함수 $a + b$를 깨끗하게 계산한다면 $\langle a, b, a + b \rangle$에서 멈추어야 합니다. $a = b = 1$이면 앞의 것은 $\langle 2, 0, 0 \rangle$, 뒤의 것은 $\langle 1, 1, 2 \rangle$이므로 이 기계는 덧셈을 깨끗하게 계산하지 않습니다.
:::

## 확인 질문

:::check[상태가 멈춤 상태 하나뿐인 기계의 결과 부분함수는 무엇이고, 이 기계는 어떤 함수를 깨끗하게 계산하는가?]
$Q = \{h\}$이고 $q_0 = h$이면 명령표는 빈 함수이고, 모든 배치가 멈춤 배치입니다. $(h, x) \to_{\mathcal{N}}^{0} (h, x)$이므로 $\Phi_{\mathcal{N}}(x) = x$입니다. $r \ge k + 1$이면 $\vec{x} \frown \vec{0}_{r-k} = \vec{x} \frown \langle 0 \rangle \frown \vec{0}_{r-k-1}$이므로, 이 기계는 값이 늘 $0$인 $k$자리 함수를 깨끗하게 계산합니다.
:::

:::check[멈추지 않는 계산에서는 계수기의 값이 한없이 커져야 하는가?]
아닙니다. 계수기가 $1$개이고 $I(q_0) = \operatorname{dec}(1, h, q_0)$인 기계를 $\langle 0 \rangle$에서 시작하면 다음 배치가 다시 $(q_0, \langle 0 \rangle)$입니다. 같은 배치가 되풀이되므로 모든 $n$에서 $n$걸음 뒤의 배치가 있고, (5)에 의해 멈추지 않습니다.
:::

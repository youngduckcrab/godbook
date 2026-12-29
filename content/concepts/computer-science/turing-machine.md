---
title: 튜링 기계
title_en: Turing Machine
aliases: [여러 테이프 튜링 기계, 배치, 멈춘 시각, 전이표, 처음 배치, 테이프, Turing machine, multitape Turing machine, configuration, halting time, transition table]
kind: definition
field: computer-science
msc: ["68Q04", "03D10"]
level: undergrad
summary: 유한 개의 상태와, 왼쪽 끝이 있고 오른쪽으로 끝없이 이어진 테이프 k 개를 갖고, 상태와 머리마다 읽은 글자만 보고 다음 상태, 쓸 글자, 머리의 움직임을 정하는 기계가 튜링 기계이다. 배치와 걸음, 멈춘 시각, 처음 배치와 테이프에서 읽는 단어를 정의하고, 이름을 바꾸거나 더 큰 기계 안에 넣어도 계산이 그대로라는 것을 증명한다.
requires: [string-of-symbols, formal-language, number-of-functions, function, set-operations, injective-surjective-bijective, function-composition, finite-set, image-of-finite-set, cartesian-product, prime-number, well-ordering-principle, mathematical-induction, recursion-theorem]
sources:
  - ref: afp-cook-levin
    loc: "Basics.thy:391 (turing_machine), 411 (act), 444 (exe), 451 (execute), 881 (contents), 900 (start_config), 1282 (halts), 1290 (running_time), 2043 (Enlarging the alphabet), 2210 (Increasing the number of tapes)"
    checked: original
    note: "출처의 기계는 테이프가 둘 이상이고, 첫 테이프에는 읽은 글자를 그대로 쓰며, 글자와 상태가 0 이상인 정수이고, 멈춤 상태가 하나이다. 빈칸이 0, 왼쪽 끝 기호가 1, 글자 0, 1 이 2, 3 이다. 이 항목은 테이프를 하나 이상으로 하고 모든 테이프에 쓸 수 있게 하며, 멈춤 상태의 집합 H 를 두고, 글자 0, 1 을 정수 0, 1 로 둔다. 출처의 머리는 칸 0 에서 왼쪽으로 가라고 하면 그대로 있다. 멈춤 상태에서 배치가 바뀌지 않는다는 것, 칸 0 에 왼쪽 끝 기호가 있고 단어가 칸 1 부터 적힌다는 것, 머리가 모두 칸 0 에서 시작한다는 것은 출처와 같다. 출처는 글자를 늘린 기계와, 테이프를 앞이나 뒤에 덧붙이고 거기에서는 아무 일도 하지 않는 기계를 만든다. (5)에서 글자의 집합과 테이프를 늘리는 부분과 같은 일이다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Machines/Turing/MultiTape/Map.lean:114 (step_map), 126 (runFrom_map_map); Machine/ExtendTapes.lean:67 (extendTapes), 114 (Config.step_embed); Deterministic.lean:73 (HaltsAt), 94 (runFrom_eq); Locality.lean:77 (abs_headPos_apply_sub_le)"
    checked: original
    note: "Machine/ExtendTapes.lean, Deterministic.lean, Locality.lean 도 Map.lean 이 있는 폴더 아래의 파일이다. (4)는 앞의 둘, (5)에서 테이프를 옮기는 부분은 extendTapes, (2)는 HaltsAt 과 runFrom_eq, (3)의 첫 문장은 abs_headPos_apply_sub_le 에 해당한다. 출처의 기계는 읽기만 하는 입력 테이프와 출력을 따로 두고 작업 테이프가 양쪽으로 끝없이 이어진다."
  - ref: valentin-berechenbarkeit-und-komplexitaet
    loc: "Grundlagen, Turingmaschinen, 01_berechenbarkeit.tex:9–72 (한 테이프와 여러 테이프의 기계), 74–103 (배치)"
    checked: original
    note: "출처는 전이관계로 비결정적 기계를 먼저 정의하고, 전이가 많아야 하나인 것을 결정적이라 한다. 이 항목은 결정적인 것만 정의한다."
  - ref: barak-introduction-tcs
    loc: "Turing machines: a formal definition, lec_06_loops.md:169, #TM-def"
    checked: original
    note: "출처는 한 테이프 기계이고, 멈춤을 상태가 아니라 머리의 움직임 가운데 하나로 둔다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "The Turing Machine Model, theory-of-computation-notes.tex:15405 (Turing machine), 15439 (Configuration), 15451 (The yields relation); Robustness: Multitape, Nondeterministic, and Enumerators, 16212 (Multitape Turing machine)"
    checked: original
    note: "한 테이프 기계를 먼저 정의하고 여러 테이프로 넓힌다. 테이프가 한쪽으로만 끝없이 이어지고 테이프마다 머리가 따로 움직이는 것이 이 항목과 같다. 출처에는 왼쪽 끝 기호가 없고, 멈춤 상태는 수용 상태와 거부 상태 둘이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
기호열과 $\varepsilon$은 [[string-of-symbols|기호열]]의 것이고, 알파벳, 글자, 단어와 그 길이 $|w|$는 [[formal-language|언어와 언어의 연산]]의 것이다. $0$ 이상인 정수를 수라 한다. $k \ge 1$이고 $X$가 집합일 때, $X$의 원소의 길이 $k$인 열 전체의 집합 $X^{\{1, \dots, k\}}$([[number-of-functions|함수의 개수]])을 이 강의에서 $X^k$로 줄여 쓰고, $a \in X^k$의 $i$번째 값을 $a_i$로 쓴다. 함수는 [[function]], 합성은 [[function-composition]], 단사는 [[injective-surjective-bijective|단사, 전사, 전단사]], 곱집합은 [[cartesian-product|곱집합]], 합집합과 차집합은 [[set-operations|집합 연산]], 유한집합은 [[finite-set|유한집합]]의 것이다.

**글자.** 이 강의에서 튜링 기계의 글자와 상태는 모두 정수로 한다. 따라서 알파벳은 $\mathbb{Z}$의 유한 부분집합이다. 다음 글자에 이름을 붙인다.

| 글자 | 정수 |
|---|---|
| ${\blacktriangleright}$ | $-2$ |
| $\square$ | $-1$ |
| $0$ | $0$ |
| $1$ | $1$ |
| $\#$ | $2$ |
| $\mathtt{,}$ | $3$ |
| $\mathtt{;}$ | $4$ |
| $\mathtt{+}$ | $5$ |
| $\mathtt{-}$ | $6$ |

${\blacktriangleright}$를 **왼쪽 끝 기호**(start symbol), $\square$를 **빈칸**(blank)이라 한다. 글자 $0$, $1$은 정수 $0$, $1$이다.

**튜링 기계.** 테이프가 $k$개인 **튜링 기계**(Turing machine)는 다음 여섯의 묶음 $M = (k, \Gamma, Q, q_0, H, \delta)$이다.
- $k \ge 1$은 정수이다. $\Gamma$는 $\square$와 ${\blacktriangleright}$를 원소로 갖는 알파벳이다. $\Gamma - \{\square, {\blacktriangleright}\}$의 원소를 **자료 글자**라 한다.
- $Q$는 정수의 유한집합이고 그 원소를 **상태**(state)라 한다. $q_0 \in Q$는 **처음 상태**이고, $H \subseteq Q$의 원소는 **멈춤 상태**(halting state)이다. $q_0 \in H$여도 되고 $H = \emptyset$이어도 된다.
- $\delta : Q \times \Gamma^k \to (Q \times \Gamma^k) \times \{-1, 0, 1\}^k$는 함수이고 **전이함수**라 한다. $\delta(q, a) = ((q', b), m)$을 $\delta(q, a) = (q', b, m)$으로 쓴다. 이때 다음이 성립해야 한다.
  - (가) $a_i = {\blacktriangleright}$이면 $b_i = {\blacktriangleright}$이고 $m_i \ge 0$이다.
  - (나) $a_i \ne {\blacktriangleright}$이면 $b_i \ne {\blacktriangleright}$이다.
  - (다) $q \in H$이면 $q' = q$, $b = a$이고 모든 $i$에서 $m_i = 0$이다.

$\delta(q, a) = (q', b, m)$은 "상태 $q$에서 테이프 $i$의 머리가 글자 $a_i$를 읽으면($1 \le i \le k$) 그 자리에 $b_i$를 쓰고 머리를 $m_i$칸 오른쪽으로 옮기고 상태를 $q'$으로 바꾼다"로 읽는다. $m_i = -1$은 왼쪽으로 한 칸이다. $\delta$의 값을 $(q, a)$마다 적은 표를 **전이표**라 하고, 멈춤 상태의 줄은 (다)로 정해지므로 적지 않는다.

**배치와 걸음.** 다음을 만족하는 함수 $\tau : \{j \in \mathbb{Z} : j \ge 0\} \to \Gamma$를 $\Gamma$의 글자를 적은 **테이프**(tape)라 하고 $\tau(j)$를 **칸** $j$의 글자라 한다. $\tau(0) = {\blacktriangleright}$이고, $j \ge 1$이면 $\tau(j) \ne {\blacktriangleright}$이며, $j \ge J$인 모든 $j$에서 $\tau(j) = \square$인 정수 $J$가 있다. $M$의 **배치**(configuration)는 상태 $q \in Q$, 테이프의 열 $\tau = (\tau_1, \dots, \tau_k)$, 수의 열 $p = (p_1, \dots, p_k)$의 묶음 $(q, \tau, p)$이다. $p_i$를 테이프 $i$의 **머리**(head)의 자리라 한다. $q \in H$인 배치를 **멈춤 배치**라 한다.

배치 $c = (q, \tau, p)$에서 $a_i = \tau_i(p_i)$이고 $\delta(q, a) = (q', b, m)$일 때, $c$의 **다음 배치** $M(c)$는 $(q', \tau', p')$이다. 여기서 $\tau'_i(p_i) = b_i$이고 $j \ne p_i$이면 $\tau'_i(j) = \tau_i(j)$이며, $p'_i = p_i + m_i$이다. $c$에서 $M(c)$로 가는 것을 한 **걸음**(step)이라 한다. $t \ge 0$일 때 $M^t(c)$는 $M^0(c) = c$, $M^{t+1}(c) = M(M^t(c))$로 정한다. $M$이 $c$에서 **멈춘다**(halts)는 것은 $M^t(c)$가 멈춤 배치인 $t \ge 0$이 있다는 것이고, 그런 $t$ 가운데 가장 작은 것을 **멈춘 시각**이라 한다. 멈춘 시각이 $t$ 이하라는 것을 "$t$걸음 안에 멈춘다"고 한다.

**단어와 테이프.** 자료 글자의 단어 $w$에 대하여, 칸 $0$에 ${\blacktriangleright}$, $1 \le j \le |w|$인 칸 $j$에 $w(j)$, 나머지 칸에 $\square$가 적힌 테이프를 $\operatorname{tape}(w)$로 쓴다. 테이프 $\tau$에 대하여, $\tau(j) = \square$인 가장 작은 $j \ge 1$을 $j_0$이라 할 때 단어 $\tau(1) \tau(2) \cdots \tau(j_0 - 1)$을 $\operatorname{out}(\tau)$로 쓰고 $\tau$에서 **읽는 단어**라 한다. $\operatorname{out}(\operatorname{tape}(w)) = w$이다.

**처음 배치.** $0 \le r \le k$이고 $x_1, \dots, x_r$가 자료 글자의 단어일 때, 상태가 $q_0$, 테이프 $i$가 $i \le r$이면 $\operatorname{tape}(x_i)$, $i > r$이면 $\operatorname{tape}(\varepsilon)$, 머리의 자리가 모두 $0$인 배치를 $I_M(x_1, \dots, x_r)$로 쓰고, 입력 $x_1, \dots, x_r$의 **처음 배치**라 한다.

다음이 성립한다. 아래에서 $M = (k, \Gamma, Q, q_0, H, \delta)$는 튜링 기계, $c = (q, \tau, p)$는 $M$의 배치이고 $s, t \ge 0$이다.

1. (걸음) $M(c)$는 $M$의 배치이고, $M^{s+t}(c) = M^t(M^s(c))$이다.
2. (멈춤)
   - (i) $c$가 멈춤 배치이면 모든 $t$에서 $M^t(c) = c$이다. 따라서 $M$이 $c$에서 시각 $h$에 멈추면 $t \ge h$인 모든 $t$에서 $M^t(c) = M^h(c)$이다.
   - (ii) $M$이 $c$에서 멈추는 것과 $M^s(c)$에서 멈추는 것은 같고, 그때 이르는 멈춤 배치도 같다. $c$에서의 멈춘 시각이 $h$이고 $s \le h$이면 $M^s(c)$에서의 멈춘 시각은 $h - s$이다.
3. (한 걸음에 한 칸) $M^t(c) = (q^t, \tau^t, p^t)$라 하고 $1 \le i \le k$라 하자. 여기서 $t$는 거듭제곱이 아니라 번호이다.
   - (i) $p_i^{t+1} - p_i^t \in \{-1, 0, 1\}$이고 $p_i^t \le p_i + t$이다. $j \ne p_i^t$이면 $\tau_i^{t+1}(j) = \tau_i^t(j)$이다.
   - (ii) $j \ge p_i + t$이면 $\tau_i^t(j) = \tau_i(j)$이다.
   - (iii) $c = I_M(x_1, \dots, x_r)$이고 $n_i$가 $i \le r$이면 $|x_i|$, $i > r$이면 $0$이라 하자. $j \ge t$이고 $j > n_i$이면 $\tau_i^t(j) = \square$이다. 따라서 $\operatorname{out}(\tau_i^t)$의 길이는 $n_i$와 $t$ 가운데 크거나 같은 쪽 이하이다.
4. (이름 바꾸기) $\varphi : Q \to \mathbb{Z}$와 $\psi : \Gamma \to \mathbb{Z}$가 단사이고 $\psi(\square) = \square$, $\psi({\blacktriangleright}) = {\blacktriangleright}$라 하자. $\delta(q, a) = (q', b, m)$일 때마다 $\delta^{\varphi, \psi}(\varphi(q), \psi \circ a) = (\varphi(q'), \psi \circ b, m)$으로 정하면
   $$
   \begin{aligned}
   M^{\varphi, \psi} = (&k, \psi(\Gamma), \varphi(Q), \\
   &\varphi(q_0), \varphi(H), \delta^{\varphi, \psi})
   \end{aligned}
   $$
   은 튜링 기계이다. 배치 $c = (q, \tau, p)$에 대하여 $\Psi(c) = (\varphi(q), (\psi \circ \tau_1, \dots, \psi \circ \tau_k), p)$라 하면 $\Psi(c)$는 $M^{\varphi, \psi}$의 배치이고 모든 $t$에서 $(M^{\varphi, \psi})^t(\Psi(c)) = \Psi(M^t(c))$이다. $c$가 멈춤 배치인 것과 $\Psi(c)$가 멈춤 배치인 것은 같다. 또 $\Psi(I_M(x_1, \dots, x_r))$은 입력 $\psi \circ x_1, \dots, \psi \circ x_r$의 처음 배치이고, $\operatorname{out}(\psi \circ \tau_i) = \psi \circ \operatorname{out}(\tau_i)$이다.
5. (큰 기계 안의 작은 기계) $M' = (k', \Gamma', Q', q'_0, H', \delta')$도 튜링 기계이고 $\Gamma \subseteq \Gamma'$이라 하자. $\varphi : Q \to Q'$는 함수, $\sigma : \{1, \dots, k\} \to \{1, \dots, k'\}$는 단사라 하자. $M'$이 $(\varphi, \sigma)$로 $M$을 **품는다**는 것은, 모든 $q \in Q - H$와 $a' \circ \sigma \in \Gamma^k$인 모든 $a' \in (\Gamma')^{k'}$에서 $\delta(q, a' \circ \sigma) = (q_1, b, m)$이라 할 때 $\delta'(\varphi(q), a') = (\varphi(q_1), b', m')$이고 다음이 성립한다는 것이다. $1 \le i \le k$이면 $b'_{\sigma(i)} = b_i$, $m'_{\sigma(i)} = m_i$이고, $j$가 $\sigma$의 치역에 없으면 $b'_j = a'_j$, $m'_j = 0$이다. $M'$의 배치 $c' = (q', \tau', p')$이 $c = (q, \tau, p)$ **위에 있다**는 것은 $q' = \varphi(q)$이고 $1 \le i \le k$인 모든 $i$에서 $\tau'_{\sigma(i)} = \tau_i$, $p'_{\sigma(i)} = p_i$라는 것이다.

   $M'$이 $(\varphi, \sigma)$로 $M$을 품고 $c'$이 $c$ 위에 있다고 하자.
   - (i) $s < t$인 모든 $s \ge 0$에서 $M^s(c)$가 멈춤 배치가 아니면, $(M')^t(c')$은 $M^t(c)$ 위에 있고, $\sigma$의 치역에 없는 $j$에서 테이프 $j$와 그 머리의 자리는 $c'$에서와 같다.
   - (ii) $M$이 $c$에서 시각 $h$에 멈추고 그때의 상태가 $q_1$이면, $(M')^h(c')$의 상태는 $\varphi(q_1)$이다.
   - (iii) $M$이 $c$에서 멈추지 않고 $q \in Q - H$이면 늘 $\varphi(q) \notin H'$이면, $M'$은 $c'$에서 멈추지 않는다.

**다른 이름의 글자와 상태.** 글자나 상태를 정수가 아닌 것(예: 글자의 열)으로 적어 기계를 정할 때는, 그 유한집합들에서 $\mathbb{Z}$로 가고 정수인 글자와 상태를 그대로 두는 단사를 하나 정해 옮긴 기계를 뜻한다. (4)에 의해 계산은 어느 단사로 옮기는지에 달려 있지 않다.
:::

:::english
Strings and $\varepsilon$ are as in "string of symbols"; alphabets, letters, words and the length $|w|$ are as in "languages and operations on languages". Integers $\ge 0$ are called numbers. For $k \ge 1$ and a set $X$, the set $X^{\{1, \dots, k\}}$ of all sequences of length $k$ in $X$ is abbreviated $X^k$ in this course, and the $i$-th value of $a \in X^k$ is written $a_i$. Functions, composition, injections, products, unions and differences of sets, and finite sets are as in their own items.

**Letters.** In this course the letters and states of Turing machines are always integers, so an alphabet is a finite subset of $\mathbb{Z}$. The following letters are given names.

| letter | integer |
|---|---|
| ${\blacktriangleright}$ | $-2$ |
| $\square$ | $-1$ |
| $0$ | $0$ |
| $1$ | $1$ |
| $\#$ | $2$ |
| $\mathtt{,}$ | $3$ |
| $\mathtt{;}$ | $4$ |
| $\mathtt{+}$ | $5$ |
| $\mathtt{-}$ | $6$ |

${\blacktriangleright}$ is the **start symbol** and $\square$ is the **blank**. The letters $0$ and $1$ are the integers $0$ and $1$.

**Turing machines.** A **Turing machine** with $k$ tapes is a sextuple $M = (k, \Gamma, Q, q_0, H, \delta)$ as follows.
- $k \ge 1$ is an integer. $\Gamma$ is an alphabet containing $\square$ and ${\blacktriangleright}$. The elements of $\Gamma - \{\square, {\blacktriangleright}\}$ are called **data letters**.
- $Q$ is a finite set of integers, whose elements are called **states**. $q_0 \in Q$ is the **initial state**, and the elements of $H \subseteq Q$ are the **halting states**. Both $q_0 \in H$ and $H = \emptyset$ are allowed.
- $\delta : Q \times \Gamma^k \to (Q \times \Gamma^k) \times \{-1, 0, 1\}^k$ is a function, called the **transition function**. We write $\delta(q, a) = (q', b, m)$ for $\delta(q, a) = ((q', b), m)$. The following must hold.
  - (a) If $a_i = {\blacktriangleright}$ then $b_i = {\blacktriangleright}$ and $m_i \ge 0$.
  - (b) If $a_i \ne {\blacktriangleright}$ then $b_i \ne {\blacktriangleright}$.
  - (c) If $q \in H$ then $q' = q$, $b = a$ and $m_i = 0$ for all $i$.

We read $\delta(q, a) = (q', b, m)$ as "in state $q$, if the head of tape $i$ reads the letter $a_i$ ($1 \le i \le k$), write $b_i$ in its place, move the head $m_i$ cells to the right, and change the state to $q'$". Here $m_i = -1$ means one cell to the left. A table listing the values of $\delta$ for the pairs $(q, a)$ is called a **transition table**; rows of halting states are determined by (c) and are omitted.

**Configurations and steps.** A function $\tau : \{j \in \mathbb{Z} : j \ge 0\} \to \Gamma$ is a **tape** with letters from $\Gamma$ if $\tau(0) = {\blacktriangleright}$, $\tau(j) \ne {\blacktriangleright}$ for $j \ge 1$, and there is an integer $J$ with $\tau(j) = \square$ for all $j \ge J$; $\tau(j)$ is the letter in **cell** $j$. A **configuration** of $M$ is a triple $(q, \tau, p)$ of a state $q \in Q$, a sequence of tapes $\tau = (\tau_1, \dots, \tau_k)$ and a sequence of numbers $p = (p_1, \dots, p_k)$. The number $p_i$ is the position of the **head** of tape $i$. A configuration with $q \in H$ is a **halting configuration**.

For a configuration $c = (q, \tau, p)$, let $a_i = \tau_i(p_i)$ and $\delta(q, a) = (q', b, m)$. The **next configuration** $M(c)$ of $c$ is $(q', \tau', p')$, where $\tau'_i(p_i) = b_i$, $\tau'_i(j) = \tau_i(j)$ for $j \ne p_i$, and $p'_i = p_i + m_i$. Passing from $c$ to $M(c)$ is one **step**. For $t \ge 0$, $M^t(c)$ is defined by $M^0(c) = c$ and $M^{t+1}(c) = M(M^t(c))$. $M$ **halts** from $c$ if $M^t(c)$ is a halting configuration for some $t \ge 0$; the least such $t$ is the **halting time**. If the halting time is at most $t$, we say that $M$ halts within $t$ steps.

**Words and tapes.** For a word $w$ of data letters, $\operatorname{tape}(w)$ is the tape with ${\blacktriangleright}$ in cell $0$, $w(j)$ in cell $j$ for $1 \le j \le |w|$, and $\square$ in all other cells. For a tape $\tau$, let $j_0$ be the least $j \ge 1$ with $\tau(j) = \square$; the word $\tau(1) \tau(2) \cdots \tau(j_0 - 1)$ is written $\operatorname{out}(\tau)$ and called the word **read** from $\tau$. We have $\operatorname{out}(\operatorname{tape}(w)) = w$.

**Initial configurations.** For $0 \le r \le k$ and words $x_1, \dots, x_r$ of data letters, $I_M(x_1, \dots, x_r)$ is the configuration with state $q_0$, with tape $i$ equal to $\operatorname{tape}(x_i)$ if $i \le r$ and to $\operatorname{tape}(\varepsilon)$ if $i > r$, and with all heads at position $0$. It is called the **initial configuration** for the input $x_1, \dots, x_r$.

The following hold, where $M = (k, \Gamma, Q, q_0, H, \delta)$ is a Turing machine, $c = (q, \tau, p)$ is a configuration of $M$, and $s, t \ge 0$.

1. (Steps) $M(c)$ is a configuration of $M$, and $M^{s+t}(c) = M^t(M^s(c))$.
2. (Halting) (i) If $c$ is a halting configuration then $M^t(c) = c$ for all $t$. Hence if $M$ halts from $c$ at time $h$, then $M^t(c) = M^h(c)$ for all $t \ge h$. (ii) $M$ halts from $c$ exactly when it halts from $M^s(c)$, and the halting configurations reached are then the same. If the halting time from $c$ is $h$ and $s \le h$, the halting time from $M^s(c)$ is $h - s$.
3. (One cell per step) Write $M^t(c) = (q^t, \tau^t, p^t)$, where $t$ is an index and not a power, and let $1 \le i \le k$. (i) $p_i^{t+1} - p_i^t \in \{-1, 0, 1\}$ and $p_i^t \le p_i + t$. If $j \ne p_i^t$ then $\tau_i^{t+1}(j) = \tau_i^t(j)$. (ii) If $j \ge p_i + t$ then $\tau_i^t(j) = \tau_i(j)$. (iii) Let $c = I_M(x_1, \dots, x_r)$, and let $n_i$ be $|x_i|$ if $i \le r$ and $0$ if $i > r$. If $j \ge t$ and $j > n_i$ then $\tau_i^t(j) = \square$. Hence the length of $\operatorname{out}(\tau_i^t)$ is at most the larger of $n_i$ and $t$.
4. (Renaming) Let $\varphi : Q \to \mathbb{Z}$ and $\psi : \Gamma \to \mathbb{Z}$ be injective with $\psi(\square) = \square$ and $\psi({\blacktriangleright}) = {\blacktriangleright}$. Putting $\delta^{\varphi, \psi}(\varphi(q), \psi \circ a) = (\varphi(q'), \psi \circ b, m)$ whenever $\delta(q, a) = (q', b, m)$,
   $$
   \begin{aligned}
   M^{\varphi, \psi} = (&k, \psi(\Gamma), \varphi(Q), \\
   &\varphi(q_0), \varphi(H), \delta^{\varphi, \psi})
   \end{aligned}
   $$
   is a Turing machine. For a configuration $c = (q, \tau, p)$ let $\Psi(c) = (\varphi(q), (\psi \circ \tau_1, \dots, \psi \circ \tau_k), p)$. Then $\Psi(c)$ is a configuration of $M^{\varphi, \psi}$ and $(M^{\varphi, \psi})^t(\Psi(c)) = \Psi(M^t(c))$ for all $t$. $c$ is a halting configuration exactly when $\Psi(c)$ is. Moreover $\Psi(I_M(x_1, \dots, x_r))$ is the initial configuration for the input $\psi \circ x_1, \dots, \psi \circ x_r$, and $\operatorname{out}(\psi \circ \tau_i) = \psi \circ \operatorname{out}(\tau_i)$.
5. (A small machine inside a large one) Let $M' = (k', \Gamma', Q', q'_0, H', \delta')$ also be a Turing machine, with $\Gamma \subseteq \Gamma'$. Let $\varphi : Q \to Q'$ be a function and $\sigma : \{1, \dots, k\} \to \{1, \dots, k'\}$ an injection. $M'$ **contains** $M$ via $(\varphi, \sigma)$ if for all $q \in Q - H$ and all $a' \in (\Gamma')^{k'}$ with $a' \circ \sigma \in \Gamma^k$, writing $\delta(q, a' \circ \sigma) = (q_1, b, m)$, we have $\delta'(\varphi(q), a') = (\varphi(q_1), b', m')$, where $b'_{\sigma(i)} = b_i$ and $m'_{\sigma(i)} = m_i$ for $1 \le i \le k$, and $b'_j = a'_j$ and $m'_j = 0$ for $j$ not in the range of $\sigma$. A configuration $c' = (q', \tau', p')$ of $M'$ **lies over** $c = (q, \tau, p)$ if $q' = \varphi(q)$ and $\tau'_{\sigma(i)} = \tau_i$, $p'_{\sigma(i)} = p_i$ for all $1 \le i \le k$.

   Let $M'$ contain $M$ via $(\varphi, \sigma)$ and let $c'$ lie over $c$. (i) If $M^s(c)$ is not a halting configuration for any $0 \le s < t$, then $(M')^t(c')$ lies over $M^t(c)$, and for $j$ not in the range of $\sigma$ tape $j$ and the position of its head are the same as in $c'$. (ii) If $M$ halts from $c$ at time $h$ in state $q_1$, then the state of $(M')^h(c')$ is $\varphi(q_1)$. (iii) If $M$ does not halt from $c$ and $\varphi(q) \notin H'$ for all $q \in Q - H$, then $M'$ does not halt from $c'$.

**Letters and states with other names.** When a machine is given with letters or states that are not integers (for example sequences of letters), we mean the machine obtained by fixing injections from those finite sets to $\mathbb{Z}$ that leave the letters and states that are integers unchanged, and renaming along them. By (4) the computation does not depend on the choice of the injections.
:::

## 직관

연필과 지우개를 들고 칸이 그려진 긴 종이 띠에 계산하는 사람을 생각해 봅시다. 이 사람은 한 번에 한 칸만 봅니다. 손에는 할 일을 적은 쪽지가 한 장 있고, 쪽지에는 "이 글자가 보이면 저 글자로 고치고, 옆 칸으로 옮기고, 다음에는 이 쪽지를 들어라"라고 적혀 있습니다. 종이 띠가 테이프, 보고 있는 칸이 머리의 자리, 들고 있는 쪽지가 상태입니다. 쪽지는 유한 장이고 종이는 끝없이 깁니다.

[[deterministic-finite-automaton|결정적 유한 오토마톤]]도 상태와 읽은 글자로 다음 상태를 정했습니다. 다른 점은 둘입니다. 튜링 기계는 왔던 길을 되돌아갈 수 있고, 읽은 자리에 새로 쓸 수 있습니다. 그래서 상태로는 다 기억할 수 없는 것을 테이프에 적어 둡니다. 테이프를 여러 개 두는 것은 계산을 편하게 하려는 것입니다.

왼쪽 끝 기호 ${\blacktriangleright}$는 벽입니다. (가)는 벽을 지우거나 벽 너머로 갈 수 없다는 것이고, (나)는 벽을 다른 곳에 세울 수 없다는 것입니다. 그래서 머리가 ${\blacktriangleright}$를 읽는 것은 정확히 칸 $0$에 있을 때이고, 기계는 이것으로 자기가 왼쪽 끝에 왔다는 것을 압니다.

(1)과 (2)는 계산이 한 길로만 간다는 것과, 멈춘 뒤에는 아무 일도 일어나지 않는다는 것입니다. (3)은 기계가 멀리 있는 칸을 바로 건드리지 못한다는 것입니다. $t$걸음 안에 바꿀 수 있는 것은 처음 머리의 자리에서 $t$칸보다 가까운 곳뿐입니다. (4)는 상태와 글자를 무엇이라 부르든 상관없다는 것입니다.

(5)는 기계를 부품으로 쓰는 데 필요한 것입니다. 큰 기계의 쪽지 묶음 속에 작은 기계의 쪽지가 들어 있으면, 작은 기계가 멈출 때까지 큰 기계는 작은 기계와 똑같이 움직이고 다른 테이프는 건드리지 않습니다. 작은 기계가 멈춘 뒤에 무엇을 할지는 큰 기계가 정합니다.

## 성질의 증명

:::proof
정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다.

먼저 정의한 것들이 뜻을 갖는지 본다. $M^t(c)$는 배치 전체의 집합 위에서 [[recursion-theorem|재귀 정리]]를 $x(1) = c$, $x(n+1) = M(x(n))$에 쓰고 $M^t(c) = x(t + 1)$로 둔 것이다. 이때 $M(c)$가 배치라는 것이 필요하고, 이것은 바로 아래 (1)의 첫 부분에서 보인다. 멈춘 시각은 [[well-ordering-principle|정렬 원리]]의 (3)이 주는 최소 원소이다. 테이프 $\tau$에는 $\tau(j) = \square$인 $j \ge 1$이 있으므로 $j_0$도 같은 까닭으로 있고, $1 \le j < j_0$에서 $\tau(j)$는 $\square$도 ${\blacktriangleright}$도 아니므로 $\operatorname{out}(\tau)$는 자료 글자의 단어이다. $\operatorname{tape}(w)$에서 $\square$가 적힌 가장 작은 칸 $j \ge 1$은 $|w| + 1$이므로 $\operatorname{out}(\operatorname{tape}(w)) = w$이다.

**(1)** $M(c) = (q', \tau', p')$이라 하자. $1 \le i \le k$라 하자. $p_i = 0$이면 $a_i = \tau_i(0) = {\blacktriangleright}$이므로 (가)에 의해 $m_i \ge 0$이고 $p'_i \ge 0$이다. $p_i \ge 1$이면 $m_i \ge -1$이므로 $p'_i \ge 0$이다. $\tau'_i$는 $\tau_i$와 칸 $p_i$에서만 다를 수 있다. $p_i = 0$이면 $b_i = {\blacktriangleright}$이므로 $\tau'_i = \tau_i$이다. $p_i \ge 1$이면 $a_i = \tau_i(p_i) \ne {\blacktriangleright}$이므로 (나)에 의해 $b_i \ne {\blacktriangleright}$이다. 두 경우 모두 $\tau'_i(0) = {\blacktriangleright}$이고 $j \ge 1$에서 $\tau'_i(j) \ne {\blacktriangleright}$이다. $j \ge J$에서 $\tau_i(j) = \square$이면 $J$와 $p_i + 1$ 이상인 모든 $j$에서 $\tau'_i(j) = \square$이다. 따라서 $M(c)$는 배치이다.

둘째 식은 $t$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $t = 0$이면 양변이 $M^s(c)$이다. $t$에서 성립하면 $M^{s+t+1}(c) = M(M^{s+t}(c)) = M(M^t(M^s(c))) = M^{t+1}(M^s(c))$이다.

**(2)** (i) $q \in H$이면 (다)에 의해 $q' = q$이고 $\tau'_i(p_i) = a_i = \tau_i(p_i)$, $p'_i = p_i$이므로 $M(c) = c$이다. $t$에 대한 귀납법으로 $M^t(c) = c$이다. $M^h(c)$가 멈춤 배치이고 $t \ge h$이면 (1)에 의해 $M^t(c) = M^{t-h}(M^h(c)) = M^h(c)$이다.

(ii) $M^s(c)$에서 $t$걸음 뒤의 배치는 (1)에 의해 $M^{s+t}(c)$이다. 이것이 멈춤 배치인 $t$가 있으면 $M$은 $c$에서 멈춘다. 거꾸로 $M$이 $c$에서 시각 $h$에 멈춘다고 하자. (i)에 의해 $s + h \ge h$에서 $M^{s+h}(c) = M^h(c)$는 멈춤 배치이므로 $M$은 $M^s(c)$에서 멈춘다. $c$에서 시작한 계산에 나타나는 멈춤 배치는 (i)에 의해 모두 $M^h(c)$이므로 두 곳에서 이르는 멈춤 배치가 같다. $s \le h$일 때 $M^{s+t}(c)$가 멈춤 배치인 것은 정확히 $s + t \ge h$일 때이므로(멈춘 시각이 가장 작은 것이라는 것과 (i)), 그런 가장 작은 $t \ge 0$은 $h - s$이다.

**(3)** (i) 첫 문장의 앞부분과 둘째 문장은 $M(c)$의 정의를 배치 $M^t(c)$에 쓴 것이다. $p_i^t \le p_i + t$는 $t$에 대한 귀납법으로 나온다. $p_i^0 = p_i$이고 $p_i^{t+1} \le p_i^t + 1 \le p_i + (t + 1)$이다.

(ii) $j \ge p_i + t$라 하자. $s < t$인 모든 $s \ge 0$에서 (i)에 의해 $p_i^s \le p_i + s < p_i + t \le j$이므로 $j \ne p_i^s$이고 $\tau_i^{s+1}(j) = \tau_i^s(j)$이다. $s = 0, 1, \dots, t - 1$에서 차례로 쓰면 $\tau_i^t(j) = \tau_i^0(j) = \tau_i(j)$이다.

(iii) $p_i = 0$이므로 $j \ge t$이면 (ii)에 의해 $\tau_i^t(j) = \tau_i(j)$이고, $j > n_i$이면 $\tau_i(j) = \square$이다. $N$을 $n_i$와 $t$ 가운데 크거나 같은 쪽이라 하면 $j = N + 1$은 $j \ge t$, $j > n_i$, $j \ge 1$을 만족하므로 $\operatorname{out}(\tau_i^t)$를 정하는 $j_0$은 $N + 1$ 이하이다. 그 길이 $j_0 - 1$은 $N$ 이하이다.

**(4)** $\varphi$와 $\psi$가 단사이므로, $\varphi(Q) \times \psi(\Gamma)^k$의 원소는 $(\varphi(q), \psi \circ a)$의 꼴로 정확히 한 가지로 쓰인다. 곧 $\delta^{\varphi, \psi}$는 함수로 정해진다. $\varphi(Q)$와 $\psi(\Gamma)$는 [[image-of-finite-set|유한집합의 상]]이므로 유한집합이고, $\psi(\Gamma)$는 $\square$와 ${\blacktriangleright}$를 원소로 갖는다. $\psi$가 단사이고 ${\blacktriangleright}$를 그대로 두므로 글자 $g \in \Gamma$에서 $\psi(g) = {\blacktriangleright}$인 것은 정확히 $g = {\blacktriangleright}$일 때이다. 따라서 $\delta$의 (가), (나)에서 $\delta^{\varphi, \psi}$의 (가), (나)가 나온다. $\varphi(q) \in \varphi(H)$인 것은 $\varphi$가 단사이므로 정확히 $q \in H$일 때이고, 그래서 (다)도 성립한다.

$\psi$가 $\square$도 그대로 두고 단사이므로 $\psi(g) = \square$인 것은 정확히 $g = \square$일 때이다. 따라서 $\psi \circ \tau_i$는 테이프이고, $\operatorname{out}$을 정하는 $j_0$이 $\tau_i$와 $\psi \circ \tau_i$에서 같아 $\operatorname{out}(\psi \circ \tau_i) = \psi \circ \operatorname{out}(\tau_i)$이다. $\psi \circ \operatorname{tape}(w) = \operatorname{tape}(\psi \circ w)$이므로 처음 배치에 관한 말도 성립한다.

$\Psi(c)$에서 머리가 읽는 글자의 열은 $\psi \circ a$이다. 다음 배치는 상태가 $\varphi(q')$, 칸 $p_i$에 적히는 글자가 $\psi(b_i)$, 머리의 자리가 $p_i + m_i$이므로 $\Psi(M(c))$이다. 곧 $M^{\varphi, \psi}(\Psi(c)) = \Psi(M(c))$이고, $t$에 대한 귀납법으로 $t$걸음의 식이 나온다. 멈춤 배치에 관한 말은 $\varphi(q) \in \varphi(H)$와 $q \in H$가 같다는 것이다.

**(5)** 먼저 한 걸음을 본다. $c'$이 $c$ 위에 있고 $c$가 멈춤 배치가 아니라 하자. $c'$에서 머리가 읽는 글자의 열을 $a'$이라 하면 $a'_{\sigma(i)} = \tau'_{\sigma(i)}(p'_{\sigma(i)}) = \tau_i(p_i) = a_i$이므로 $a' \circ \sigma = a \in \Gamma^k$이다. $q \in Q - H$이므로 품는다는 것의 정의에 의해 $M'(c')$의 상태는 $\varphi(q_1)$이고, $M(c)$의 상태는 $q_1$이다. 테이프 $\sigma(i)$와 테이프 $i$에서는 같은 칸 $p_i$에 같은 글자 $b_i$를 쓰고 머리가 똑같이 $m_i$만큼 움직인다. 따라서 $M'(c')$은 $M(c)$ 위에 있다. $j$가 $\sigma$의 치역에 없으면 읽은 글자를 그대로 쓰고 머리가 움직이지 않으므로 테이프 $j$와 그 머리의 자리가 그대로이다.

(i) $t$에 대한 귀납법이다. $t = 0$이면 가정이다. $t$에서 성립하고, $s < t + 1$인 모든 $s$에서 $M^s(c)$가 멈춤 배치가 아니라 하자. $(M')^t(c')$은 $M^t(c)$ 위에 있고 $M^t(c)$는 멈춤 배치가 아니므로, 앞 문단에 의해 $(M')^{t+1}(c')$은 $M^{t+1}(c)$ 위에 있고 다른 테이프와 머리는 그대로이다.

(ii) $s < h$이면 $M^s(c)$는 멈춤 배치가 아니므로 (i)을 $t = h$에 쓴다.

(iii) 모든 $t$에서 (i)에 의해 $(M')^t(c')$의 상태는 $M^t(c)$의 상태 $q^t \in Q - H$의 상 $\varphi(q^t)$이고, 이것은 $H'$의 원소가 아니다.
:::

## 예시와 반례

:::example[0 과 1 을 맞바꾸는 기계]
테이프가 $1$개이고 $\Gamma = \{\square, {\blacktriangleright}, 0, 1\}$, $Q = \{q_0, h\}$($q_0 \ne h$), $H = \{h\}$인 기계에 다음 전이표를 줍시다.

| 상태 | 읽은 글자 | 다음 상태 | 쓰는 글자 | 움직임 |
|---|---|---|---|---|
| $q_0$ | ${\blacktriangleright}$ | $q_0$ | ${\blacktriangleright}$ | $1$ |
| $q_0$ | $0$ | $q_0$ | $1$ | $1$ |
| $q_0$ | $1$ | $q_0$ | $0$ | $1$ |
| $q_0$ | $\square$ | $h$ | $\square$ | $0$ |

입력 $011$의 처음 배치에서 시작한 계산은 다음과 같습니다. 테이프는 칸 $0$부터 적었습니다.

| 걸음 | 상태 | 테이프 | 머리의 자리 |
|---|---|---|---|
| $0$ | $q_0$ | ${\blacktriangleright} 0\,1\,1\,\square$ | $0$ |
| $1$ | $q_0$ | ${\blacktriangleright} 0\,1\,1\,\square$ | $1$ |
| $2$ | $q_0$ | ${\blacktriangleright} 1\,1\,1\,\square$ | $2$ |
| $3$ | $q_0$ | ${\blacktriangleright} 1\,0\,1\,\square$ | $3$ |
| $4$ | $q_0$ | ${\blacktriangleright} 1\,0\,0\,\square$ | $4$ |
| $5$ | $h$ | ${\blacktriangleright} 1\,0\,0\,\square$ | $4$ |

멈춘 시각은 $5$이고 테이프에서 읽는 단어는 $100$입니다. 길이가 $n$인 입력이면 칸 $0$부터 칸 $n + 1$까지 한 칸에 한 걸음씩 읽으므로 멈춘 시각이 $n + 2$입니다. 빈 단어에서도 $2$걸음이 듭니다.
:::

:::example[둘째 테이프에서만 일하는 큰 기계]
앞의 기계를 $M$이라 하고, 테이프가 $2$개이고 상태와 글자가 같은 기계 $M'$을 생각합시다. $M'$은 상태 $q_0$에서 테이프 $2$에 대해 $M$과 똑같이 하고, 테이프 $1$에서는 읽은 글자를 그대로 쓰며 머리를 움직이지 않습니다. $\sigma(1) = 2$이고 $\varphi$가 항등함수이면 $M'$은 $(\varphi, \sigma)$로 $M$을 품습니다. $M'$을 입력 $x_1 = 11$, $x_2 = 011$로 시작하면 처음 배치가 $M$의 입력 $011$의 처음 배치 위에 있으므로, (5)에 의해 $5$걸음 뒤에 테이프 $2$에서 읽는 단어는 $100$이고 테이프 $1$은 처음 그대로입니다.
:::

:::counterexample[빈칸 뒤에 남은 글자]
$\operatorname{out}(\tau)$는 첫 빈칸 앞에서 끊깁니다. 칸 $0, 1, 2, 3$에 ${\blacktriangleright}, 1, \square, 1$이 있고 나머지 칸이 $\square$인 테이프에서 읽는 단어는 $1$이고, 칸 $3$의 글자는 빠집니다. 그래서 $\operatorname{out}(\tau) = w$라고 해서 $\tau = \operatorname{tape}(w)$인 것은 아닙니다. 기계의 테이프를 다른 기계의 입력으로 넘기려면 이런 찌꺼기를 지워야 합니다.
:::

:::counterexample[작은 기계가 멈춘 뒤의 큰 기계]
(5)의 (i)은 $M$이 멈추기 전까지만 말합니다. 첫 예의 기계 $M$과, $M$의 전이표에 상태 $h$의 줄 "무엇을 읽든 그대로 쓰고 $0$칸 움직이고 $h'$으로"를 더한 기계 $M'$을 봅시다($Q' = \{q_0, h, h'\}$, $H' = \{h'\}$). $\varphi$와 $\sigma$를 $q_0$, $h$와 $1$을 그대로 보내는 것으로 두면 $M'$은 $M$을 품습니다. $M$은 입력 $\varepsilon$에서 시각 $2$에 상태 $h$로 멈추고 $3$걸음 뒤에도 상태가 $h$이지만, $M'$의 $3$걸음 뒤의 상태는 $h'$입니다.
:::

## 확인 질문

:::check[테이프가 1개이고 자료 글자가 1 하나뿐이며 상태가 멈춤 상태 하나와 멈춤 상태가 아닌 것 하나인 기계의 전이함수는 몇 가지일까요?]
멈춤 상태의 줄은 (다)로 정해집니다. 멈춤 상태가 아닌 상태에서 ${\blacktriangleright}$를 읽으면 쓰는 글자는 ${\blacktriangleright}$뿐이고, 움직임은 $0$과 $1$의 $2$가지, 다음 상태는 $2$가지여서 $4$가지입니다. $\square$나 $1$을 읽으면 쓰는 글자가 $\square$와 $1$의 $2$가지, 움직임이 $3$가지, 다음 상태가 $2$가지여서 각각 $12$가지입니다. 모두 $4 \cdot 12 \cdot 12 = 576$가지입니다.
:::

:::check[처음 상태가 멈춤 상태인 기계를 입력 x 로 시작하면 멈춘 시각과 테이프 1 에서 읽는 단어는 무엇일까요?]
처음 배치가 이미 멈춤 배치이므로 멈춘 시각은 $0$입니다. 테이프 $1$은 $\operatorname{tape}(x)$ 그대로이므로 읽는 단어는 $x$입니다.
:::

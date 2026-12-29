---
title: 결정적 유한 오토마톤
title_en: Deterministic Finite Automaton
aliases: [유한 오토마톤, 정규언어, 상태, 전이함수, 끝 상태, 도달 가능한 상태, DFA, regular language, transition function, accepting state, reachable state]
kind: definition
field: computer-science
msc: ["68Q45", "68Q70"]
level: undergrad
summary: 상태가 유한 개이고, 글자를 하나 읽을 때마다 지금 상태와 그 글자만으로 다음 상태를 정하는 기계가 결정적 유한 오토마톤이다. 단어를 다 읽은 뒤 끝 상태에 있으면 받아들이고, 이렇게 받아들여지는 단어 전체로 나타나는 언어를 정규언어라 한다.
requires: [formal-language, string-of-symbols, function, cartesian-product, finite-set, subset-of-finite-set, injective-surjective-bijective, inverse-function, image-and-preimage, mathematical-induction]
sources:
  - ref: moore-automata-languages-grammars
    loc: "1절, p.2 (오토마톤의 정의, δ* 와 L(M)), p.3, Definition 1; 3절, p.8, Proposition 3; 7절, p.15, Exercise 26"
    checked: original
    note: "출처는 상태의 집합을 S, 받아들이는 상태의 집합을 S^yes, 늘린 전이함수를 δ* 로 쓴다. 이 항목은 Q, F, δ̂ 로 쓴다. (1)의 등식은 출처가 귀납법으로 쉽게 나온다고만 적은 것(p.2)을 증명한 것이다. 출처는 비결정적 오토마톤을 정의하기 전의 이 언어들을 DFA-regular 라 부르고 뒤에 regular 로 줄인다. 반례 '상태가 유한 개라는 조건을 빼면'은 상태가 무한히 많아도 되면 아무 언어나 알아볼 수 있다는 Exercise 26 과 같은 사실이다. 확인 질문 '두 단어 u 와 v 가 오토마톤을 처음 상태에서 같은 상태로 옮기면, 뒤에 같은 단어 x 를 붙인 ux 와 vx 가운데 하나만 받아들여질 수 있을까요?'는 Proposition 3 의 증명에 쓰이는 사실이다."
  - ref: mathlib4-formal-languages
    loc: "Mathlib/Computability/DFA.lean:59 (DFA), 75 (evalFrom), 111 (evalFrom_of_append), 124 (accepts), 253 (accepts_reindex), 346 (IsRegular)"
    checked: original
    note: "(1)은 evalFrom_of_append, (4)는 accepts_reindex 에 해당한다. 형식화의 구조체 DFA 는 상태의 유한성을 요구하지 않고 IsRegular 에서 요구한다."
  - ref: wingbrant-regular-languages-derivatives
    loc: "4.1절, Definition 23, p.30, Definition 24, p.31; 4.2절, Definition 25–26, p.32, p.33 (전이함수가 모든 곳에서 정해진다는 설명과 Example 13)"
    checked: original
    note: "출처의 다섯 성분(4.1절)과 받아들인다는 말의 정의(4.2절)가 이 항목과 같은 내용이다. 반례 '빈칸이 있는 전이표'처럼 갈 곳이 없는 칸을 새 상태로 채우는 것은 p.33 의 설명과 Example 13 의 오류 상태에 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음. 보완: 정규표현식 재귀의 정의역, 별의 예의 화살표 방향, 아덴의 급수 조건"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
알파벳, 단어, 언어는 [[formal-language|언어와 언어의 연산]]의 것이고, [[function|함수]], [[cartesian-product|곱집합]], [[finite-set|유한집합]], [[injective-surjective-bijective|전단사]]는 각 항목의 것이다.

**오토마톤.** $\Sigma$가 알파벳이라 하자. 다음 다섯을 묶은 $\mathcal{A} = (Q, \Sigma, \delta, q_0, F)$를 $\Sigma$ 위의 **결정적 유한 오토마톤**(deterministic finite automaton)이라 한다. $Q$는 유한집합이고 그 원소를 **상태**(state)라 한다. $\delta : Q \times \Sigma \to Q$는 함수이고 **전이함수**(transition function)라 한다. $q_0 \in Q$는 **처음 상태**(initial state)이고, $F \subseteq Q$의 원소는 **끝 상태**(accepting state)이다.

**단어 읽기.** $q \in Q$마다 [[string-of-symbols|기호열]]의 (7)을 처음 값 $q$와 함수 $\delta$에 써서, 모든 $w \in \Sigma^*$와 $a \in \Sigma$에서
$$
\begin{aligned}
\hat{\delta}(q, \varepsilon) &= q, \\
\hat{\delta}(q, wa) &= \delta(\hat{\delta}(q, w), a)
\end{aligned}
$$
인 함수 $\hat{\delta} : Q \times \Sigma^* \to Q$를 정한다. $\hat{\delta}(q, w)$는 상태 $q$에서 $w$를 왼쪽부터 한 글자씩 읽은 뒤의 상태이다.

**언어.** $\hat{\delta}(q_0, w) \in F$이면 $\mathcal{A}$가 $w$를 **받아들인다**(accept)고 하고,
$$
L(\mathcal{A}) = \{w \in \Sigma^* : \hat{\delta}(q_0, w) \in F\}
$$
를 $\mathcal{A}$의 언어라 한다. $\Sigma$ 위의 언어 $L$이 $\Sigma$ 위의 어떤 결정적 유한 오토마톤 $\mathcal{A}$에서 $L = L(\mathcal{A})$이면 $L$을 $\Sigma$ 위의 **정규언어**(regular language)라 한다. 상태 $q$가 어떤 $w \in \Sigma^*$에서 $q = \hat{\delta}(q_0, w)$이면 $q$는 **도달 가능하다**(reachable)고 한다.

다음이 성립한다. 아래에서 $\mathcal{A} = (Q, \Sigma, \delta, q_0, F)$는 결정적 유한 오토마톤이다.

1. (이어 읽기) $q \in Q$이고 $u, v \in \Sigma^*$이면 $\hat{\delta}(q, uv) = \hat{\delta}(\hat{\delta}(q, u), v)$이다.
2. (첫 글자부터 읽기) $q \in Q$, $a \in \Sigma$, $u \in \Sigma^*$이면 $\hat{\delta}(q, a) = \delta(q, a)$이고 $\hat{\delta}(q, au) = \hat{\delta}(\delta(q, a), u)$이다.
3. (달림) $q \in Q$이고 $w = a_1 a_2 \cdots a_n$($a_i \in \Sigma$, $n \ge 0$)이라 하자. $p_0 = q$이고 $1 \le i \le n$인 모든 $i$에서 $p_i = \delta(p_{i-1}, a_i)$인 상태의 열 $p_0, p_1, \dots, p_n$은 하나뿐이고, $p_i = \hat{\delta}(q, a_1 \cdots a_i)$이다. 이 열을 $w$에서 $q$부터의 **달림**(run)이라 한다.
4. (상태의 이름 바꾸기) $h : Q \to Q'$이 집합 $Q'$으로 가는 전단사이고 $q' \in Q'$, $a \in \Sigma$에서 $\delta'(q', a) = h(\delta(h^{-1}(q'), a))$이면 $\mathcal{A}' = (Q', \Sigma, \delta', h(q_0), h(F))$은 결정적 유한 오토마톤이고 $L(\mathcal{A}') = L(\mathcal{A})$이다. 따라서 상태가 $n$개인 오토마톤의 언어는 상태의 집합이 $\{1, 2, \dots, n\}$인 오토마톤의 언어이다($n \ge 1$).
5. (상태의 뜻) 함수 $s : \Sigma^* \to Q$가 $s(\varepsilon) = q_0$이고 모든 $w \in \Sigma^*$와 $a \in \Sigma$에서 $s(wa) = \delta(s(w), a)$이면, 모든 $w \in \Sigma^*$에서 $\hat{\delta}(q_0, w) = s(w)$이고 $L(\mathcal{A}) = \{w \in \Sigma^* : s(w) \in F\}$이다.
6. (끝 상태) $\varepsilon \in L(\mathcal{A})$인 것은 정확히 $q_0 \in F$일 때이다. $F = \emptyset$이면 $L(\mathcal{A}) = \emptyset$이고 $F = Q$이면 $L(\mathcal{A}) = \Sigma^*$이다. 따라서 $\emptyset$과 $\Sigma^*$는 $\Sigma$ 위의 정규언어이다.
7. (상태를 줄이기) $R \subseteq Q$가 $q_0 \in R$이고 모든 $q \in R$, $a \in \Sigma$에서 $\delta(q, a) \in R$이면, $\delta$를 $R \times \Sigma$로 제한한 함수를 전이함수로 갖는 $(R, \Sigma, \delta, q_0, F \cap R)$은 결정적 유한 오토마톤이고 그 언어는 $L(\mathcal{A})$이다. 도달 가능한 상태 전체의 집합은 이런 $R$이다.
8. (알파벳을 늘리기) $\Sigma$가 알파벳 $\Gamma$의 부분집합이고 $L \subseteq \Sigma^*$이면, $L$이 $\Sigma$ 위의 정규언어인 것은 정확히 $L$이 $\Gamma$ 위의 정규언어일 때이다.
:::

:::english
Alphabets, words and languages are as in "languages and operations on languages", and functions, Cartesian products, finite sets and bijections are as in their entries.

**Automata.** Let $\Sigma$ be an alphabet. A **deterministic finite automaton** over $\Sigma$ is a five-tuple $\mathcal{A} = (Q, \Sigma, \delta, q_0, F)$ of the following. $Q$ is a finite set, whose elements are called **states**. $\delta : Q \times \Sigma \to Q$ is a function, called the **transition function**. $q_0 \in Q$ is the **initial state**, and the elements of $F \subseteq Q$ are the **accepting states**.

**Reading words.** For each $q \in Q$, applying (7) of "string of symbols" to the initial value $q$ and the function $\delta$, we define the function $\hat{\delta} : Q \times \Sigma^* \to Q$ such that for all $w \in \Sigma^*$ and $a \in \Sigma$
$$
\begin{aligned}
\hat{\delta}(q, \varepsilon) &= q, \\
\hat{\delta}(q, wa) &= \delta(\hat{\delta}(q, w), a).
\end{aligned}
$$
The state $\hat{\delta}(q, w)$ is the one reached from $q$ after reading $w$ letter by letter from the left.

**Languages.** If $\hat{\delta}(q_0, w) \in F$, we say that $\mathcal{A}$ **accepts** $w$, and
$$
L(\mathcal{A}) = \{w \in \Sigma^* : \hat{\delta}(q_0, w) \in F\}
$$
is called the language of $\mathcal{A}$. A language $L$ over $\Sigma$ is called a **regular language** over $\Sigma$ if $L = L(\mathcal{A})$ for some deterministic finite automaton $\mathcal{A}$ over $\Sigma$. A state $q$ is **reachable** if $q = \hat{\delta}(q_0, w)$ for some $w \in \Sigma^*$.

The following hold. Below, $\mathcal{A} = (Q, \Sigma, \delta, q_0, F)$ is a deterministic finite automaton.

1. (Reading in two parts) If $q \in Q$ and $u, v \in \Sigma^*$, then $\hat{\delta}(q, uv) = \hat{\delta}(\hat{\delta}(q, u), v)$.
2. (Reading from the first letter) If $q \in Q$, $a \in \Sigma$ and $u \in \Sigma^*$, then $\hat{\delta}(q, a) = \delta(q, a)$ and $\hat{\delta}(q, au) = \hat{\delta}(\delta(q, a), u)$.
3. (Runs) Let $q \in Q$ and $w = a_1 a_2 \cdots a_n$ ($a_i \in \Sigma$, $n \ge 0$). There is exactly one sequence of states $p_0, p_1, \dots, p_n$ with $p_0 = q$ and $p_i = \delta(p_{i-1}, a_i)$ for all $1 \le i \le n$, and $p_i = \hat{\delta}(q, a_1 \cdots a_i)$. It is called the **run** on $w$ from $q$.
4. (Renaming states) If $h : Q \to Q'$ is a bijection onto a set $Q'$ and $\delta'(q', a) = h(\delta(h^{-1}(q'), a))$ for $q' \in Q'$, $a \in \Sigma$, then $\mathcal{A}' = (Q', \Sigma, \delta', h(q_0), h(F))$ is a deterministic finite automaton and $L(\mathcal{A}') = L(\mathcal{A})$. Hence the language of an automaton with $n$ states is the language of an automaton whose set of states is $\{1, 2, \dots, n\}$ ($n \ge 1$).
5. (The meaning of states) If a function $s : \Sigma^* \to Q$ satisfies $s(\varepsilon) = q_0$ and $s(wa) = \delta(s(w), a)$ for all $w \in \Sigma^*$ and $a \in \Sigma$, then $\hat{\delta}(q_0, w) = s(w)$ for all $w \in \Sigma^*$, and $L(\mathcal{A}) = \{w \in \Sigma^* : s(w) \in F\}$.
6. (Accepting states) $\varepsilon \in L(\mathcal{A})$ exactly when $q_0 \in F$. If $F = \emptyset$ then $L(\mathcal{A}) = \emptyset$, and if $F = Q$ then $L(\mathcal{A}) = \Sigma^*$. Hence $\emptyset$ and $\Sigma^*$ are regular languages over $\Sigma$.
7. (Discarding states) If $R \subseteq Q$ satisfies $q_0 \in R$ and $\delta(q, a) \in R$ for all $q \in R$, $a \in \Sigma$, then $(R, \Sigma, \delta, q_0, F \cap R)$, whose transition function is the restriction of $\delta$ to $R \times \Sigma$, is a deterministic finite automaton with language $L(\mathcal{A})$. The set of all reachable states is such an $R$.
8. (Enlarging the alphabet) If $\Sigma$ is a subset of an alphabet $\Gamma$ and $L \subseteq \Sigma^*$, then $L$ is a regular language over $\Sigma$ exactly when $L$ is a regular language over $\Gamma$.
:::

## 직관

지하철 개찰구를 떠올려 봅시다. 개찰구는 "잠김"과 "열림" 두 상태 가운데 하나에 있고, 카드를 찍으면 열리며 사람이 지나가면 잠깁니다. 지금까지 몇 명이 지나갔는지는 기억하지 않습니다. 다음에 할 일은 지금 상태와 방금 일어난 일만으로 정해집니다. 유한 오토마톤은 이런 기계를 수학으로 적은 것입니다. 일어나는 일이 글자이고, 일의 순서가 단어입니다.

오토마톤을 적는 가장 쉬운 방법은 **전이표**입니다. 행에 상태를, 열에 글자를 두고 칸에 다음 상태를 적습니다. 예를 들어 $\Sigma = \{a, b\}$이고 $Q = \{0, 1\}$, $q_0 = 0$, $F = \{1\}$인 다음 오토마톤을 봅시다.

| 상태 | $a$ | $b$ |
|---|---|---|
| $0$ (처음) | $0$ | $1$ |
| $1$ (끝) | $0$ | $1$ |

단어 $abb$를 읽어 봅시다. $0$에서 시작해 $a$를 읽으면 $0$행 $a$열을 보아 $0$, $b$를 읽으면 $1$, 다시 $b$를 읽으면 $1$입니다. 다 읽고 $1$에 있으므로 받아들입니다. $ba$는 $0$, $1$, $0$으로 가서 받아들이지 않습니다. 이 기계는 방금 읽은 글자가 $b$였는지만 기억합니다. 그래서 언어는 $b$로 끝나는 단어 전체입니다.

"결정적"이라는 말은 표의 칸마다 다음 상태가 정확히 하나 적혀 있다는 뜻입니다. 그래서 단어마다 지나는 상태의 열이 하나뿐입니다. (5)는 오토마톤이 무슨 언어를 받아들이는지 증명할 때 쓰는 방법입니다. 상태마다 "지금까지 읽은 단어가 이러하다"는 뜻을 붙이고, 글자 하나를 더 읽을 때 뜻이 표와 맞는지만 확인합니다.

## 성질의 증명

:::proof
길이에 관한 귀납법은 [[string-of-symbols|기호열]]의 (7)의 것이다. 곧 $\varepsilon$에서 성립하고, $v$에서 성립하면 모든 $a \in \Sigma$에서 $va$에서도 성립하는 성질은 모든 단어에서 성립한다.

**(1)** $v$에 대한 귀납법으로 보인다. $v = \varepsilon$이면 두 쪽이 $\hat{\delta}(q, u)$이다. $v$에서 성립하면 기호열의 (3)(iii)에 의해 $u(va) = (uv)a$이므로
$$
\begin{aligned}
\hat{\delta}(q, u(va)) &= \delta(\hat{\delta}(q, uv), a) \\
&= \delta(\hat{\delta}(\hat{\delta}(q, u), v), a) \\
&= \hat{\delta}(\hat{\delta}(q, u), va)
\end{aligned}
$$
이다.

**(2)** $a = \varepsilon a$이므로 $\hat{\delta}(q, a) = \delta(\hat{\delta}(q, \varepsilon), a) = \delta(q, a)$이다. 둘째 식은 (1)에서 $u$ 자리에 $a$를, $v$ 자리에 $u$를 넣은 것이다.

**(3)** $p_i = \hat{\delta}(q, a_1 \cdots a_i)$로 두면 $p_0 = q$이고 $a_1 \cdots a_i = (a_1 \cdots a_{i-1})a_i$이므로 $p_i = \delta(p_{i-1}, a_i)$이다. 조건을 만족하는 열 $p_0, \dots, p_n$과 $p_0', \dots, p_n'$이 있으면 $p_0 = q = p_0'$이고, $p_{i-1} = p_{i-1}'$이면 $p_i = \delta(p_{i-1}, a_i) = p_i'$이므로 [[mathematical-induction|수학적 귀납법]]에 의해 두 열은 같다.

**(4)** $h$가 전단사이므로 $Q'$은 유한집합이고 [[inverse-function|역함수]] $h^{-1}$가 있어 $\delta'$은 함수이다. $q \in Q$이면 $\delta'(h(q), a) = h(\delta(q, a))$이다. 모든 $w$에서 $\hat{\delta}'(h(q_0), w) = h(\hat{\delta}(q_0, w))$임을 귀납법으로 보인다. $w = \varepsilon$이면 두 쪽이 $h(q_0)$이다. $w$에서 성립하면
$$
\begin{aligned}
\hat{\delta}'(h(q_0), wa) &= \delta'\bigl(h(\hat{\delta}(q_0, w)), a\bigr) \\
&= h\bigl(\delta(\hat{\delta}(q_0, w), a)\bigr) \\
&= h(\hat{\delta}(q_0, wa))
\end{aligned}
$$
이다. $h$가 단사이므로 $h(q) \in h(F)$인 것은 정확히 $q \in F$일 때이고, 두 언어가 같다. $Q$의 원소가 $n$개이면 $q_0 \in Q$이므로 $n \ge 1$이고, 유한집합의 뜻에 의해 전단사 $Q \to \{1, \dots, n\}$이 있다.

**(5)** $\hat{\delta}(q_0, \cdot)$과 $s$는 $\varepsilon$에서 $q_0$이고 $wa$에서의 값을 $w$에서의 값과 $a$로 같은 $\delta$로 정한다. 기호열의 (7)에 의해 그런 함수는 하나뿐이다. 언어에 관한 문장은 $L(\mathcal{A})$의 정의이다.

**(6)** $\hat{\delta}(q_0, \varepsilon) = q_0$이고, $\hat{\delta}(q_0, w)$는 늘 $Q$의 원소이고 $\emptyset$의 원소가 아니다. $\emptyset$과 $\Sigma^*$는 상태가 하나인 오토마톤에서 $F$를 $\emptyset$과 $Q$로 잡아 얻는다.

**(7)** $R$은 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이고, 조건에 의해 제한한 함수의 값은 $R$에 든다. $\hat{\delta}(q_0, w)$는 $w$에 대한 귀납법으로 모두 $R$의 원소이므로, 제한한 함수로 읽은 상태는 (5)에 의해 $\hat{\delta}(q_0, w)$와 같다. 이것이 $F \cap R$에 드는 것은 정확히 $F$에 드는 것이다. 도달 가능한 상태 전체를 $R$이라 하면 $q_0 = \hat{\delta}(q_0, \varepsilon) \in R$이고, $q = \hat{\delta}(q_0, w)$이면 $\delta(q, a) = \hat{\delta}(q_0, wa) \in R$이다.

**(8)** 기호열의 (9)에 의해 $\Sigma^* \subseteq \Gamma^*$이다. $L = L(\mathcal{A})$이고 $\mathcal{A} = (Q, \Sigma, \delta, q_0, F)$라 하자. (4)에 의해 $Q = \{1, \dots, n\}$이라 해도 된다. $Q_1 = \{0, 1, \dots, n\}$, 처음 상태 $q_0$, 끝 상태의 집합 $F$로 두고
$$
\delta_1(q, c) =
\begin{cases}
\delta(q, c) & (q \in Q,\ c \in \Sigma), \\
0 & (\text{그 밖})
\end{cases}
$$
로 정한다. $w \in \Sigma^*$이면 귀납법에 의해 $\hat{\delta}_1(q_0, w) = \hat{\delta}(q_0, w)$이다. $\delta_1(0, c) = 0$이므로 (1)에 의해, $\Sigma$에 들지 않는 글자를 하나라도 읽으면 그 뒤로 상태는 $0$이고 $0 \notin F$이다. 따라서 이 오토마톤의 언어는 $L$이다. 거꾸로 $\Gamma$ 위의 오토마톤 $(Q, \Gamma, \delta, q_0, F)$의 언어가 $L \subseteq \Sigma^*$이면, $\delta$를 $Q \times \Sigma$로 제한한 $\Sigma$ 위의 오토마톤은 $\Sigma^*$의 단어를 같은 상태로 읽으므로 그 언어는 $L \cap \Sigma^* = L$이다.
:::

## 예시와 반례

:::example[길이가 홀수인 단어]
$\Sigma = \{a, b\}$, $Q = \{0, 1\}$, $q_0 = 0$, $F = \{1\}$이고 $\delta(0, a) = \delta(0, b) = 1$, $\delta(1, a) = \delta(1, b) = 0$이라 합시다. $s(w)$를 $|w|$를 $2$로 나눈 나머지로 두면 $s(\varepsilon) = 0$이고, 글자 하나를 더 읽으면 나머지가 바뀌므로 $s(wa) = \delta(s(w), a)$이고 $s(wb) = \delta(s(w), b)$입니다. (5)에 의해 언어는 길이가 홀수인 단어 전체입니다. 단어 $aba$의 달림은 $0, 1, 0, 1$입니다.
:::

:::example[알파벳이 비어 있는 경우]
$\Sigma = \emptyset$이면 단어는 $\varepsilon$뿐이고 전이표에는 열이 없습니다. 오토마톤은 처음 상태에서 멈추므로, $q_0 \in F$이면 언어가 $\{\varepsilon\}$이고 아니면 $\emptyset$입니다.
:::

:::counterexample[상태가 유한 개라는 조건을 빼면]
아무 언어 $L \subseteq \Sigma^*$에 대해 $Q = \Sigma^*$, $q_0 = \varepsilon$, $\delta(w, a) = wa$, $F = L$로 둡시다. 읽은 단어를 통째로 상태로 삼는 것이므로 $\hat{\delta}(\varepsilon, w) = w$이고, 받아들이는 단어 전체는 $L$입니다. 상태가 무한히 많아도 된다면 모든 언어가 받아들여지므로 구별할 것이 없습니다. $\Sigma \ne \emptyset$이면 $\Sigma^*$가 무한집합이므로 이것은 유한 오토마톤이 아닙니다.
:::

:::counterexample[빈칸이 있는 전이표]
$\Sigma = \{a, b\}$에서 단어 $ab$ 하나만 받아들이려고 $\delta(0, a) = 1$, $\delta(1, b) = 2$만 적고 나머지 칸을 비우면 $\delta$가 $Q \times \Sigma$ 전체에서 정해지지 않으므로 결정적 유한 오토마톤이 아닙니다. 상태 $3$을 더해 빈칸과 $2$행, $3$행을 모두 $3$으로 채우면 됩니다. 한 번 들어가면 나올 수 없고 끝 상태도 아닌 상태입니다.
:::

## 확인 질문

:::check[끝 상태의 집합 F 가 한 원소만 가질 필요가 있을까요?]
없습니다. $F$는 $Q$의 아무 부분집합이어도 됩니다. 실제로 $\{\varepsilon, a\}$를 받아들이는 $\{a\}$ 위의 오토마톤에서 $\hat{\delta}(q_0, \varepsilon) = q_0$과 $\hat{\delta}(q_0, a)$는 끝 상태입니다. 두 상태가 같으면 $a^n$을 읽은 상태가 모두 $q_0$이어서 $aa$도 받아들이게 되므로, 끝 상태가 적어도 둘 있어야 합니다.
:::

:::check[두 단어 u 와 v 가 오토마톤을 처음 상태에서 같은 상태로 옮기면, 뒤에 같은 단어 x 를 붙인 ux 와 vx 가운데 하나만 받아들여질 수 있을까요?]
없습니다. (1)에 의해 $\hat{\delta}(q_0, ux) = \hat{\delta}(\hat{\delta}(q_0, u), x) = \hat{\delta}(\hat{\delta}(q_0, v), x) = \hat{\delta}(q_0, vx)$이므로 둘 다 받아들여지거나 둘 다 받아들여지지 않습니다. 오토마톤은 $u$와 $v$의 차이를 잊은 것입니다.
:::

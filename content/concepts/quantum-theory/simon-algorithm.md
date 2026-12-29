---
title: 사이먼 알고리즘
title_en: Simon's algorithm
aliases: [사이먼 문제, 사이몬 알고리즘, 사이몬 문제, 숨은 비트열, 양자 알고리즘의 되풀이, "Simon's algorithm", "Simon's problem", hidden string]
kind: theorem
field: quantum-theory
msc: ["81P68", "68Q12"]
level: undergrad
summary: "두 점에서 값이 같은 것이 정확히 그 합이 0 이거나 s 일 때인 함수에서 s 를 찾는 양자 알고리즘입니다. 한 번 물을 때마다 s 와 직교하는 비트열이 고르게 나오고, n+r 번 물으면 2^{−r} 보다 작은 오류로 s 를 얻습니다. s 가 0 인 경우도 함께 다룹니다."
requires: [quantum-query-algorithm, hadamard-transform-on-qubits, quantum-register, joint-register, partial-measurement-of-a-joint-register, projective-measurement, bell-basis, discrete-probability-space, uniform-distribution, standard-bilinear-form-on-fn, linear-code, dual-code, span-and-independence-over-a-field, dimension-over-a-field, number-of-functions, counting-by-fibres]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 5, 5.4 Simon's algorithm, pp.146–154"
    checked: original
    note: "p.147 이 문제를 적는다. s 가 0 인 경우도 받아들인다. pp.148–149 가 회로, pp.150–152 가 한 번 잴 때의 확률이고 (1)과 같은 내용이다. pp.152–154 가 후처리이다. 출처는 비트열 k 개를 행으로 하는 행렬의 핵을 계산하고, k = n + r 이면 1 − 2^{−r} 이상의 확률로 s 를 정할 수 있다고 증명 없이 적는다. 이 항목의 (3)이 그 어림을 증명한다. p.148 의 예는 세 비트의 함수이다. p.152 는 k = n + 10 으로 잡는 것을 예로 들고, '열 비트일 때의 물음의 수'가 n = 10 에서 같은 k 를 쓴다."
  - ref: de-wolf-quantum-computing
    loc: "3장 Simon's Algorithm, 3.1–3.2절, pp.23–24; 3장 연습문제 2–4, pp.26–27; 7장 연습문제 13, p.62"
    checked: original
    note: "같은 회로이고, 문제는 s ≠ 0 인 경우로 적는다. 3장의 연습문제 2 는 s = 0 일 때 무엇이 나오는지를 묻고, 4 는 부분공간 전체가 숨은 경우이다. p.24 는 둘째 레지스터를 먼저 재고 분석하면서 그 측정이 필요하지 않다고 적는다. 둘째 확인 질문과 같은 내용이다. '합이 2 비트 부분공간에 속할 때'는 4 와 같은 발상이다. 7장의 연습문제 13 은 사이먼 문제를 오류 없이 푸는 것을 다룬다. 이 항목의 증명은 스스로 쓴 것이다."
  - ref: sqir-verified-quantum-algorithms
    loc: "examples/Simon.v:165, simon_zero; 486, simon_nonzero_A; 550, simon_nonzero_B"
    checked: original
    note: "한 번 돌릴 때의 확률의 형식 증명이다. 차례로 s = 0 인 경우, s ≠ 0 이고 s·y = 0 인 경우, s ≠ 0 이고 s·y = 1 인 경우이고 (1)의 (ii)와 같은 내용이다. m = n 인 경우를 다룬다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
물음 작용소 $O_f$, $T$번 묻는 양자 알고리즘 $\mathcal{Q}$와 작업 레지스터, 확률 $p_{\mathcal{Q}}(a \mid f)$, 물음 문제와 약속은 [[quantum-query-algorithm|물음 알고리즘]]의 것이고, $\mathsf{H}^{\otimes n}$은 [[hadamard-transform-on-qubits|n 큐비트의 아다마르 변환]], $e_x$와 $\mathbb{Z}_2^n$은 [[quantum-register|레지스터와 상태공간]], $\otimes$는 [[joint-register|합친 레지스터와 텐서곱]], $(-1)^c$는 [[bell-basis|벨 상태벡터]]의 것이다. $x \cdot y$는 [[standard-bilinear-form-on-fn|Fⁿ 의 표준 쌍선형 형식]], $\mathbb{Z}_2^n$의 부분공간은 [[linear-code|선형 부호]], 쌍대 부호 $C^\perp$는 [[dual-code|쌍대 부호]], 생성 $\operatorname{span}$은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], 차원은 [[dimension-over-a-field|체 위의 차원]]의 것이다. 이산 확률공간은 [[discrete-probability-space|이산 확률공간]], 균등 분포는 [[uniform-distribution|균등 분포]]의 것이다.

$n$, $m$은 $m \ge n$인 자연수이다.

**사이먼 문제.** 함수 $f : \mathbb{Z}_2^n \to \mathbb{Z}_2^m$에 대하여 다음을 만족하는 $s \in \mathbb{Z}_2^n$이 있다고 하자. 모든 $x, y \in \mathbb{Z}_2^n$에서
$$
\begin{aligned}
&f(x) = f(y)\text{인 것은} \\
&\quad \text{정확히 } x + y \in \{0, s\}\text{일 때이다.}
\end{aligned}
$$
아래 (1)의 (i)에 의해 이런 $s$는 $f$마다 하나뿐이고, 이것을 $s_f$로 쓴다. $s_f = 0$이어도 된다. 이런 $s$가 있는 함수 전체를 $\mathcal{F}$라 할 때, $f \in \mathcal{F}$라는 약속 아래에서 $s_f$가 맞는 결과인 물음 문제를 **사이먼 문제**(Simon's problem)라 한다.

$f \in \mathcal{F}$이면 $C_f = \{y \in \mathbb{Z}_2^n : s_f \cdot y = 0\}$으로 쓴다.

**사이먼 회로.** $\mathbb{Z}_2^n \times \mathbb{Z}_2^m$에서 $e_0 \otimes e_0$으로 시작하여 $\mathsf{H}^{\otimes n} \otimes \mathsf{I}$, $O_f$, $\mathsf{H}^{\otimes n} \otimes \mathsf{I}$를 차례로 쓰고 처음 $n$ 큐비트를 기준 측정으로 재는 것을 **사이먼 회로**라 한다. 결과가 $\mathbb{Z}_2^n$의 원소이고 한 번 묻는 양자 알고리즘이다.

**사이먼 알고리즘.** 자연수 $k$를 정한다. 사이먼 회로를 $k$번 되풀이하여 $y_1, \dots, y_k \in \mathbb{Z}_2^n$을 얻고
$$
\begin{aligned}
L = \{z \in \mathbb{Z}_2^n :{} & \text{모든 } i \in \{1, \dots, k\} \\
& \text{에서 } z \cdot y_i = 0\}
\end{aligned}
$$
을 계산한다. $|L| = 2$이면 $L$의 $0$이 아닌 원소를, $|L| \ne 2$이면 $0$을 결과로 한다. 이 계산에서는 $f$에 더 묻지 않는다.

다음이 성립한다.

1. (한 번 물을 때) $f \in \mathcal{F}$라 하자.
   - (i) $s_f$는 하나뿐이다. $s_f = 0$인 것은 정확히 $f$가 단사일 때이다. $s_f \ne 0$이면 $s_f$는 $f(s) = f(0)$인 단 하나의 $0$이 아닌 $s$이다. $\mathbb{Z}_2^n$의 모든 원소는 어떤 $f \in \mathcal{F}$의 $s_f$이다.
   - (ii) $C_f$는 부분공간이고, 그 차원 $d_f$는 $s_f \ne 0$이면 $n - 1$, $s_f = 0$이면 $n$이다. 사이먼 회로의 결과가 $y$일 확률은 $y \in C_f$이면 $2^{-d_f}$이고 $y \notin C_f$이면 $0$이다. 곧 결과는 $C_f$에서 고르게 나온다.
2. (되풀이하기) $\mathcal{Q}$가 레지스터 $X$와 자연수 $m$에 대한 $T$번 묻는 양자 알고리즘이고 그 결과의 집합이 $A$라 하자. 여기서 $f$는 $X$에서 $\mathbb{Z}_2^m$으로의 아무 함수이다.
   - (i) $k$가 자연수이면, $kT$번 묻고 결과의 집합이 $A^k$인 양자 알고리즘 $\mathcal{Q}^{(k)}$로서 모든 $f$와 $(a_1, \dots, a_k) \in A^k$에서
     $$
     \begin{aligned}
     &p_{\mathcal{Q}^{(k)}}\bigl((a_1, \dots, a_k) \mid f\bigr) \\
     &\quad = p_{\mathcal{Q}}(a_1 \mid f) \cdots p_{\mathcal{Q}}(a_k \mid f)
     \end{aligned}
     $$
     인 것이 있다.
   - (ii) $A'$이 공집합이 아닌 유한집합이고 $g : A \to A'$이 함수이면, $T$번 묻는 양자 알고리즘 $\mathcal{Q}'$으로서 모든 $f$와 $c \in A'$에서
     $$
     p_{\mathcal{Q}'}(c \mid f) = \sum_{a \in A,\, g(a) = c} p_{\mathcal{Q}}(a \mid f)
     $$
     인 것이 있다.
3. (생성할 확률) $C$가 $\mathbb{Z}_2^n$의 부분공간이고 그 차원이 $d$이며 $k$가 자연수라 하자. $C^k$ 위의 균등 분포에서
   $$
   \begin{aligned}
   &P\bigl(\operatorname{span}(y_1, \dots, y_k) \ne C\bigr) \\
   &\quad \le \frac{2^d - 1}{2^k}
   \end{aligned}
   $$
   이다.
4. (맞힐 확률) 사이먼 알고리즘은 $k$번 묻는 양자 알고리즘이고, $f \in \mathcal{F}$에서 결과가 $s_f$일 확률은 $1 - (2^{d_f} - 1)2^{-k}$ 이상이다. 따라서 사이먼 문제를 확률 $1 - (2^n - 1)2^{-k}$ 이상으로 푼다. 특히 $r \ge 0$이 정수이고 $k = n + r$이면 그 확률은 $1 - 2^{-r}$보다 크고, $n + 1$번 물으면 $\tfrac{1}{2}$보다 크다.
:::

:::english
The query operator $O_f$, quantum algorithms $\mathcal{Q}$ making $T$ queries and their workspace registers, the probability $p_{\mathcal{Q}}(a \mid f)$, query problems and promises are as in the item on query algorithms; $\mathsf{H}^{\otimes n}$ is the Hadamard transform on $n$ qubits; $e_x$, $\mathbb{Z}_2^n$, $\otimes$, $(-1)^c$, $x \cdot y$, subspaces of $\mathbb{Z}_2^n$ (linear codes), the dual code $C^\perp$, the span, the dimension, discrete probability spaces and uniform distributions are as in the items of those names.

Let $n$ and $m$ be positive integers with $m \ge n$.

**Simon's problem.** Suppose that for a function $f : \mathbb{Z}_2^n \to \mathbb{Z}_2^m$ there is an $s \in \mathbb{Z}_2^n$ such that, for all $x, y \in \mathbb{Z}_2^n$, we have $f(x) = f(y)$ if and only if $x + y \in \{0, s\}$. By (1)(i) below there is only one such $s$ for each $f$; it is written $s_f$. It may happen that $s_f = 0$. Let $\mathcal{F}$ be the set of all functions having such an $s$. The query problem with the promise $f \in \mathcal{F}$ in which $s_f$ is the correct result is called **Simon's problem**.

For $f \in \mathcal{F}$ write $C_f = \{y \in \mathbb{Z}_2^n : s_f \cdot y = 0\}$.

**Simon's circuit.** On $\mathbb{Z}_2^n \times \mathbb{Z}_2^m$, start with $e_0 \otimes e_0$, apply $\mathsf{H}^{\otimes n} \otimes \mathsf{I}$, $O_f$, $\mathsf{H}^{\otimes n} \otimes \mathsf{I}$ in this order, and measure the first $n$ qubits with the standard basis measurement. This is called **Simon's circuit**. It is a quantum algorithm making one query whose results are elements of $\mathbb{Z}_2^n$.

**Simon's algorithm.** Fix a positive integer $k$. Repeat Simon's circuit $k$ times to obtain $y_1, \dots, y_k \in \mathbb{Z}_2^n$ and compute
$$
\begin{aligned}
L = \{z \in \mathbb{Z}_2^n :{} & z \cdot y_i = 0 \\
& \text{for all } i \in \{1, \dots, k\}\} .
\end{aligned}
$$
If $|L| = 2$, the result is the nonzero element of $L$; if $|L| \ne 2$, the result is $0$. No further queries to $f$ are made in this computation.

The following hold.

1. (One query) Let $f \in \mathcal{F}$.
   - (i) There is only one $s_f$. We have $s_f = 0$ if and only if $f$ is injective. If $s_f \ne 0$, then $s_f$ is the only nonzero $s$ with $f(s) = f(0)$. Every element of $\mathbb{Z}_2^n$ is $s_f$ for some $f \in \mathcal{F}$.
   - (ii) $C_f$ is a subspace, and its dimension $d_f$ is $n - 1$ if $s_f \ne 0$ and $n$ if $s_f = 0$. The probability that the result of Simon's circuit is $y$ is $2^{-d_f}$ if $y \in C_f$ and $0$ if $y \notin C_f$. That is, the result is uniformly distributed on $C_f$.
2. (Repetition) Let $\mathcal{Q}$ be a quantum algorithm making $T$ queries for a register $X$ and a positive integer $m$, with set of results $A$. Here $f$ is any function from $X$ to $\mathbb{Z}_2^m$.
   - (i) If $k$ is a positive integer, there is a quantum algorithm $\mathcal{Q}^{(k)}$ making $kT$ queries, with set of results $A^k$, such that for all $f$ and all $(a_1, \dots, a_k) \in A^k$
     $$
     \begin{aligned}
     &p_{\mathcal{Q}^{(k)}}\bigl((a_1, \dots, a_k) \mid f\bigr) \\
     &\quad = p_{\mathcal{Q}}(a_1 \mid f) \cdots p_{\mathcal{Q}}(a_k \mid f) .
     \end{aligned}
     $$
   - (ii) If $A'$ is a nonempty finite set and $g : A \to A'$ is a function, there is a quantum algorithm $\mathcal{Q}'$ making $T$ queries such that for all $f$ and all $c \in A'$
     $$
     p_{\mathcal{Q}'}(c \mid f) = \sum_{a \in A,\, g(a) = c} p_{\mathcal{Q}}(a \mid f) .
     $$
3. (Probability of generating) Let $C$ be a subspace of $\mathbb{Z}_2^n$ of dimension $d$ and let $k$ be a positive integer. For the uniform distribution on $C^k$,
   $$
   \begin{aligned}
   &P\bigl(\operatorname{span}(y_1, \dots, y_k) \ne C\bigr) \\
   &\quad \le \frac{2^d - 1}{2^k} .
   \end{aligned}
   $$
4. (Probability of success) Simon's algorithm is a quantum algorithm making $k$ queries, and for $f \in \mathcal{F}$ the probability that its result is $s_f$ is at least $1 - (2^{d_f} - 1)2^{-k}$. Hence it solves Simon's problem with probability at least $1 - (2^n - 1)2^{-k}$. In particular, if $r \ge 0$ is an integer and $k = n + r$, this probability is greater than $1 - 2^{-r}$, and with $n + 1$ queries it is greater than $\tfrac{1}{2}$.
:::

## 직관

$s \ne 0$이면 $f$는 $x$와 $x + s$를 같은 값으로 보내고, 그 밖에는 값이 겹치지 않습니다. 모든 $x$를 고르게 더한 상태벡터로 한 번 물으면 값마다 $e_z + e_{z+s}$ 꼴의 벡터가 붙습니다. 이것을 그대로 재면 $z$나 $z + s$ 가운데 하나가 나올 뿐이고, 어느 $z$였는지는 고르게 섞여 있으므로 $s$에 관해 아무것도 알 수 없습니다. 재기 전에 아다마르 변환을 쓰면 사정이 바뀝니다. $z$는 부호 $(-1)^{z \cdot y}$로 물러나고, $s \cdot y = 1$인 $y$에서는 두 항이 서로 지워집니다. 그래서 언제나 $s$와 직교하는 $y$만 나옵니다.

이런 $y$ 하나는 $s$의 좌표에 관한 일차방정식 $s \cdot y = 0$ 하나입니다. 방정식을 충분히 모으면 풀이가 $0$과 $s$만 남습니다. 필요한 것은 나온 $y$들이 $C_f$를 생성하는 것이고, (3)은 차원보다 몇 번 더 뽑으면 거의 틀림없이 그렇게 된다는 것을 말합니다.

$s = 0$이면 모든 $y$가 고르게 나오고, 충분히 모으면 풀이가 $0$만 남습니다. 풀이가 둘이면 $s$를, 하나이면 $0$을 답하는 규칙이 두 경우를 함께 처리합니다. 다만 알고리즘은 나온 $y$들이 $C_f$를 생성했는지 스스로 알 수 없습니다. $|L| = 2$일 때 $s$가 $0$인데 아직 덜 모은 것일 수도 있기 때문입니다. 여기서는 더 묻지 않고, 이런 일을 틀릴 확률에 넣어 셉니다. 확인하는 방법은 아래의 비고에 있습니다.

## 증명

:::idea
(1)에서는 물은 뒤의 상태벡터를 $f$의 값으로 묶어, 둘째 레지스터의 서로 다른 $e_b$마다 첫째 레지스터에 무엇이 붙는지 봅니다. (3)에서는 생성하지 못한 열마다 그것을 알려 주는 $z$, 곧 모든 $y_i$와 직교하면서 $C^\perp$에 속하지 않는 $z$가 많다는 것을 써서 쌍을 두 번 셉니다. (2)는 사본 $k$개를 나란히 놓고, 물을 차례가 된 사본을 물음 작용소가 있는 자리로 옮겨 가며 쓰는 것입니다.
:::

:::hint
$f$의 값 $b$를 갖는 점이 $z$와 $z + s$이면, 물은 뒤 $e_b$에 붙어 있는 벡터는 무엇입니까? 거기에 $\mathsf{H}^{\otimes n}$을 쓰면 어떻게 됩니까?
:::

:::hint
$y_1, \dots, y_k \in C$가 생성하는 부분공간이 $C$보다 작으면 그 쌍대 부호는 $C^\perp$보다 적어도 두 배 큽니다.
:::

:::hint
$z \notin C^\perp$이면 $C$의 원소 가운데 $z$와 직교하는 것은 정확히 절반입니다. $k$개가 모두 그럴 확률은 $2^{-k}$입니다.
:::

:::proof
$X = \mathbb{Z}_2^n$, $N = 2^n$으로 쓴다. $\mathbb{Z}_2^n$에서는 $x + x = 0$이다.

**(1)의 증명.** (i) $s$가 $f$에 대하여 조건을 만족하면, $y = 0$으로 두어 $\{x : f(x) = f(0)\} = \{0, s\}$이다. 이 집합은 $f$가 정하므로 $s$는 하나뿐이고, $s \ne 0$이면 $f(s) = f(0)$인 $0$이 아닌 원소는 $s$ 하나이다. $s = 0$이면 조건은 $f(x) = f(y)$인 것이 정확히 $x = y$일 때라는 것, 곧 $f$가 단사라는 것이다. 거꾸로 $f$가 단사이면 $s = 0$이 조건을 만족한다.

$s \in X$가 주어졌다고 하자. $x$와 $x'$이 $x + x' \in \{0, s\}$일 때 같은 묶음에 넣으면 $X$는 $\{x, x + s\}$ 꼴의 묶음으로 나뉜다. 묶음은 많아야 $N$개이고 $N \le 2^m$이므로 묶음마다 서로 다른 $\mathbb{Z}_2^m$의 원소를 줄 수 있다. $x$를 자기 묶음에 준 원소로 보내는 $f$가 $s_f = s$인 함수이다.

(ii) $s = s_f$로 쓴다. $\{0, s\}$는 덧셈에 닫혀 있으므로 [[linear-code|선형 부호]]의 (5)에 의해 부분공간이고, $C_f = \{0, s\}^\perp$이다. 그래서 [[dual-code|쌍대 부호]]의 (1)과 (3)에 의해 $C_f$는 부분공간이고 $|C_f| = 2^n/|\{0, s\}|$이다. 이 수는 $s \ne 0$이면 $2^{n-1}$, $s = 0$이면 $2^n$이고, 선형 부호의 (1)의 (iii)에 의해 $|C_f| = 2^{d_f}$이므로 $d_f$는 진술과 같다.

[[hadamard-transform-on-qubits|n 큐비트의 아다마르 변환]]의 (1)에 의해 물은 뒤의 상태벡터는
$$
\tfrac{1}{\sqrt{N}} \sum_{x \in X} e_x \otimes e_{f(x)} = \sum_{b \in f(X)} w_b \otimes e_b
$$
이다. 여기서 $w_b$는 $f(x) = b$인 $x$에 대한 $N^{-1/2}e_x$의 합이다. 마지막으로 $\mathsf{H}^{\otimes n} \otimes \mathsf{I}$를 쓰면 $\sum_{b \in f(X)} \mathsf{H}^{\otimes n}w_b \otimes e_b$이다. $(e_b)_{b \in f(X)}$는 정규직교 족이므로 [[partial-measurement-of-a-joint-register|일부 레지스터의 측정]]의 (4)의 (i)에 의해, 처음 $n$ 큐비트를 재어 $y$가 나올 확률은
$$
\sum_{b \in f(X)} \bigl|(\mathsf{H}^{\otimes n}w_b)(y)\bigr|^2
$$
이다.

- $s = 0$이면 $f$는 단사이고 $f(X)$의 원소는 $N$개이다. $f(z) = b$이면 $w_b = N^{-1/2}e_z$이므로 $|(\mathsf{H}^{\otimes n}w_b)(y)|^2 = N^{-2}$이다. 따라서 모든 $y$에서 확률은 $N^{-1} = 2^{-n}$이다.
- $s \ne 0$이면 $f(X)$의 원소는 $N/2$개이고, $f(z) = b$이면 $w_b = N^{-1/2}(e_z + e_{z+s}) = (N/2)^{-1/2} \cdot \tfrac{1}{\sqrt{2}}(e_z + e_{z+s})$이다. 아다마르 변환의 (4)의 (ii)에 의해 $|(\mathsf{H}^{\otimes n}w_b)(y)|^2$은 $s \cdot y = 0$이면 $(N/2)^{-2}$, 아니면 $0$이다. 따라서 확률은 $y \in C_f$이면 $(N/2)^{-1} = 2^{-(n-1)}$, 아니면 $0$이다.

**(2)의 증명.** (i) $\mathcal{Q}$의 작업 레지스터를 $W$, 처음 상태벡터를 $v_0$, 유니터리 작용소를 $U_0, \dots, U_T$, 측정을 $(P_a)_{a \in A}$라 하고, $B = \mathbb{Z}_2^m$, $Y = X \times B \times W$로 두자. $Y$에서 $F_f = U_T(O_f)_{(1,2)}U_{T-1} \cdots U_1(O_f)_{(1,2)}U_0$으로 쓰면 $\mathcal{Q}$의 끝 상태벡터는 $v_f = F_fv_0$이다.

$\mathcal{Q}^{(k)}$의 작업 레지스터를 $W \times Y^{k-1}$로 둔다($Y^{k-1}$은 $k - 1$개의 $Y$의 묶음이고, $k = 1$이면 $\mathcal{Q}^{(1)} = \mathcal{Q}$로 둔다). [[joint-register|합친 레지스터와 텐서곱]]의 (5)의 (iv)에 의해 $X \times B \times (W \times Y^{k-1})$을 $k$개의 $Y$의 묶음 $Y^k$로 본다. 처음 상태벡터는 $v_0 \otimes \cdots \otimes v_0$($k$개)이고, 측정은 $(P_{a_1} \otimes \cdots \otimes P_{a_k})_{(a_1, \dots, a_k) \in A^k}$이다. 합친 레지스터와 텐서곱의 (7)의 (iv)에 의해 앞의 것은 상태벡터이고 $P_{a_1} \otimes \cdots \otimes P_{a_k}$는 직교사영이며, (7)의 (i)과 (ii)에 의해 이들의 합은 $\mathsf{I} \otimes \cdots \otimes \mathsf{I} = \mathsf{I}$이므로 이것은 사영 측정이다.

$i \in \{1, \dots, k\}$일 때 첫째 사본과 $i$번째 사본을 맞바꾸는 $Y^k$의 유니터리 작용소를 $R_i$라 하자(합친 레지스터와 텐서곱의 (6)의 (ii). $R_1 = \mathsf{I}$이다). $i$번째 자리에 $F_f$가 있고 나머지 자리에 $\mathsf{I}$가 있는 텐서곱을 $F_f^{[i]}$로 쓰면 그 항목에 의해
$$
F_f^{[i]} = R_i\,(F_f \otimes \mathsf{I} \otimes \cdots \otimes \mathsf{I})\,R_i^*
$$
이다. [[quantum-query-algorithm|물음 알고리즘]]의 (1)의 (ii)에 의해 $Y^k$의 처음 두 자리에 놓은 물음 작용소는 $Y$의 $(O_f)_{(1,2)}$에 $\mathsf{I} \otimes \cdots \otimes \mathsf{I}$를 텐서곱한 것이다. 그래서 $F_f \otimes \mathsf{I} \otimes \cdots \otimes \mathsf{I}$는 $U_t \otimes \mathsf{I} \otimes \cdots \otimes \mathsf{I}$($0 \le t \le T$)들 사이에 $f$에 $T$번 묻는 것이다. $F_f^{[k]} \cdots F_f^{[1]}$은 $f$에 $kT$번 묻고, 이웃한 두 물음 사이와 처음과 끝에 있는 작용소는 $R_i$, $R_i^*$, $U_t \otimes \mathsf{I} \otimes \cdots \otimes \mathsf{I}$들의 합성이므로 $f$에 달려 있지 않은 유니터리 작용소이다. 이것이 $\mathcal{Q}^{(k)}$이다.

합친 레지스터와 텐서곱의 (7)의 (ii)에 의해 $F_f^{[k]} \cdots F_f^{[1]} = F_f \otimes \cdots \otimes F_f$이고 끝 상태벡터는 $v_f \otimes \cdots \otimes v_f$이다. 같은 (ii)와 (iii)에 의해 결과 $(a_1, \dots, a_k)$의 확률은
$$
\begin{aligned}
&\lVert P_{a_1}v_f \otimes \cdots \otimes P_{a_k}v_f \rVert^2 \\
&\quad = \lVert P_{a_1}v_f \rVert^2 \cdots \lVert P_{a_k}v_f \rVert^2
\end{aligned}
$$
이고, 이것이 구하는 곱이다.

(ii) $c \in A'$에 대하여 $P'_c$를 $g(a) = c$인 $a \in A$에 대한 $P_a$의 합이라 하자. [[projective-measurement|사영 측정]]의 (1)에 의해 $P'_c$는 직교사영이고, $c$에 대한 합은 $\sum_{a \in A} P_a = \mathsf{I}$이다. $\mathcal{Q}$의 측정을 $(P'_c)_{c \in A'}$으로 바꾼 것을 $\mathcal{Q}'$이라 하면, 사영 측정의 (2)에 의해 결과 $c$의 확률은 $g(a) = c$인 $a$의 확률의 합이다.

**(3)의 증명.** $y = (y_1, \dots, y_k) \in C^k$에 대하여 $D_y = \operatorname{span}(y_1, \dots, y_k)$로 두면 $D_y \subseteq C$이고, 쌍대 부호의 (2)의 (i)에 의해 $D_y^\perp$는 모든 $i$에서 $z \cdot y_i = 0$인 $z$ 전체의 집합이다. 쌍대 부호의 (5)에 의해 $C^\perp \subseteq D_y^\perp$이다. $D_y \ne C$이면 $|D_y| < |C|$이고 두 수는 선형 부호의 (1)의 (iii)에 의해 $2$의 거듭제곱이므로 $2|D_y| \le |C|$이다. 쌍대 부호의 (3)에 의해 $|D_y^\perp| = 2^n/|D_y| \ge 2|C^\perp|$이고 $D_y^\perp - C^\perp$의 원소는 $|C^\perp|$개 이상이다.

한편 $z \notin C^\perp$이면 $z \cdot y = 0$인 $y \in C$는 $|C|/2$개이다. 아다마르 변환의 (3)과 $C = (C^\perp)^\perp$에 의해 $C$에서 $(-1)^{z \cdot y}$의 합이 $0$이기 때문이다.

$D_y \ne C$인 $y \in C^k$의 개수를 $J$라 하고, $z \in D_y^\perp - C^\perp$인 쌍 $(z, y)$를 센다. $y$부터 세면 적어도 $J|C^\perp|$개이고, $z$부터 세면 $z \notin C^\perp$마다 $(|C|/2)^k$개이다([[counting-by-fibres|섬유로 나누어 세기]]의 (2), [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)). 따라서
$$
J\,|C^\perp| \le (2^n - |C^\perp|)\, \frac{|C|^k}{2^k}
$$
이다. $|C^\perp| = 2^{n-d}$이므로 양변을 $|C^\perp|\,|C|^k$로 나누면 $J/|C|^k \le (2^d - 1)2^{-k}$이다. [[uniform-distribution|균등 분포]]의 (2)에 의해 왼쪽이 구하는 확률이다.

**(4)의 증명.** 사이먼 회로는 $T = 1$인 양자 알고리즘이다(작업 레지스터의 원소는 하나이다). (2)의 (i)로 $k$번 되풀이하고, $(y_1, \dots, y_k)$에서 결과를 정하는 함수를 (2)의 (ii)의 $g$로 두면 사이먼 알고리즘은 $k$번 묻는 양자 알고리즘이다. (1)의 (ii)와 (2)의 (i)에 의해 $(y_1, \dots, y_k)$의 확률은 $C_f^k$에서 $|C_f|^{-k}$이고 그 밖에서 $0$이므로, $(y_1, \dots, y_k)$는 $C_f^k$에서 고르게 나온다.

$\operatorname{span}(y_1, \dots, y_k) = C_f$라 하자. 쌍대 부호의 (2)의 (i)과 (4)에 의해 $L = C_f^\perp = \{0, s_f\}$이다. $s_f \ne 0$이면 $|L| = 2$이고 결과는 $s_f$이다. $s_f = 0$이면 $|L| = 1$이고 결과는 $0 = s_f$이다. 곧 $y_1, \dots, y_k$가 $C_f$를 생성하면 결과는 맞다. (3)에 의해 그 확률은 $1 - (2^{d_f} - 1)2^{-k}$ 이상이다. $d_f \le n$이므로 이 수는 $1 - (2^n - 1)2^{-k}$ 이상이고, $k = n + r$이면
$$
1 - \frac{2^n - 1}{2^{n+r}} > 1 - 2^{-r}
$$
이다. $n + 1$번은 $r = 1$인 경우이다.
:::

## 예시와 반례

:::example[두 비트에서 $s = 10$인 함수]
$n = m = 2$이고 $f(00) = f(10) = 11$, $f(01) = f(11) = 00$이라 합시다. $s_f = 10$이고 $C_f = \{00, 01\}$입니다. 물은 뒤의 상태벡터는
$$
\begin{aligned}
&\tfrac{1}{2}(e_{00} + e_{10}) \otimes e_{11} \\
&\quad + \tfrac{1}{2}(e_{01} + e_{11}) \otimes e_{00}
\end{aligned}
$$
입니다. 첫째 레지스터에 $\mathsf{H}^{\otimes 2}$를 쓰면 $\tfrac{1}{2}(e_{00} + e_{10})$은 $\tfrac{1}{2}(e_{00} + e_{01})$로, $\tfrac{1}{2}(e_{01} + e_{11})$은 $\tfrac{1}{2}(e_{00} - e_{01})$로 갑니다. 그래서 $00$과 $01$이 확률 $\tfrac{1}{2}$씩으로 나옵니다. $k$번 가운데 $01$이 한 번이라도 나오면 $L = \{00, 10\}$이고 결과는 $10$입니다. 한 번도 나오지 않으면 $L$은 원소가 네 개이고 결과는 $00$이어서 틀립니다. 그 확률은 $2^{-k}$이고, 이것은 (4)의 $(2^{d_f} - 1)2^{-k}$와 같습니다.
:::

:::example[열 비트일 때의 물음의 수]
$n = 10$이면 (4)에 의해 $20$번 물어 얻는 답이 틀릴 확률은 $1023/2^{20}$ 이하이고, 이것은 $\tfrac{1}{1000}$보다 작습니다. 이 어림은 $s_f$가 $0$이든 아니든 모든 $f \in \mathcal{F}$에서 성립합니다.
:::

:::counterexample[단사인 함수에서 덜 모은 경우]
$n = 2$이고 $f$가 단사이면 $s_f = 0$이고 네 $y$가 고르게 나옵니다. $k = 2$번 물어 $01$이 두 번 나왔다고 합시다. 그러면 $L = \{00, 10\}$이고 알고리즘은 $10$이라고 틀리게 답합니다. 앞의 예의 함수에서도 $01$이 두 번 나올 수 있으므로, 나온 $y$만 보고는 두 경우를 가를 수 없습니다.
:::

:::counterexample[합이 2 비트 부분공간에 속할 때]
$f : \mathbb{Z}_2^3 \to \mathbb{Z}_2^3$이 $f(x) = (0, 0, x_3)$이면, $f(x) = f(y)$인 것은 정확히 $x + y$가 $\{000, 100, 010, 110\}$에 속할 때입니다. 이 집합은 $\{0, s\}$ 꼴이 아니므로 $f$는 약속을 만족하지 않습니다. 사이먼 회로에서는 $000$과 $001$만 나오고, $L$의 원소는 $4$개보다 적어지지 않습니다. 그래서 알고리즘은 언제나 $000$이라고 답하지만, $f$는 단사가 아닙니다.
:::

:::remark[두 번 더 물어 확인하기]
$|L| = 2$이고 $L = \{0, z\}$일 때 $f(0)$과 $f(z)$를 더 물으면 답을 확실히 할 수 있습니다. $(y_1, \dots, y_k)$는 언제나 $C_f$에 속하므로 $s_f \in L$, 곧 $s_f$는 $0$이거나 $z$입니다. $f(z) = f(0)$이면 $s_f = z$이고, 아니면 $s_f = 0$입니다. $|L| = 1$이면 더 묻지 않아도 $s_f = 0$이 확실합니다. $|L| \ge 4$이면 아직 모른다고 답하거나 더 되풀이해야 합니다. 이렇게 하면 두 번을 더 묻는 대신, 답을 낼 때는 언제나 맞습니다.
:::

## 확인 질문

:::check[마지막의 $\mathsf{H}^{\otimes n}$을 쓰지 않고 처음 $n$ 큐비트를 재면 무엇이 나옵니까?]
모든 $x \in \mathbb{Z}_2^n$이 확률 $2^{-n}$씩으로 나옵니다. 물은 뒤의 상태벡터 $2^{-n/2}\sum_x e_x \otimes e_{f(x)}$에서 $x$의 확률은 $f$가 무엇이든 $2^{-n}$이기 때문입니다([[partial-measurement-of-a-joint-register|일부 레지스터의 측정]]의 (1)의 (ii)). 그래서 $s_f$에 관해 아무것도 알 수 없습니다.
:::

:::check[둘째 레지스터를 먼저 재고 그 결과 $b$를 본 다음 나머지를 하면 $y$의 확률이 달라집니까?]
달라지지 않습니다. 둘째 레지스터를 재는 것과 첫째 레지스터에 $\mathsf{H}^{\otimes n}$을 쓰고 재는 것은 서로 다른 쪽에서 하는 일입니다. [[partial-measurement-of-a-joint-register|일부 레지스터의 측정]]의 (3)에 의해, 결과 $b$를 잊으면 $y$의 확률은 둘째 레지스터를 재지 않을 때와 같습니다. 이 계산에서는 $b$마다 나오는 $y$의 확률까지 모두 같으므로 $b$를 알아도 $y$를 맞히는 데 도움이 되지 않습니다.
:::
